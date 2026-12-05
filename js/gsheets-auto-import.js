// ==================== ФОНОВЫЙ АВТОИМПОРТ ИЗ GOOGLE SHEETS + ФОТО 3x4 В R2 ====================
(function initGoogleSheetsAutoImportSuite() {
  if (window.__mtGsheetsAutoImportLoaded) return;
  window.__mtGsheetsAutoImportLoaded = true;

  const DEFAULT_SHEET_URL =
    "https://docs.google.com/spreadsheets/d/1hMK0TDS-sQFB92yQM2o3kWQSmXXGNysKAqx8f8HK-1Q/edit?usp=sharing";
  const URL_STORAGE_KEY =
    typeof GSHEET_IMPORT_URL_KEY !== "undefined"
      ? GSHEET_IMPORT_URL_KEY
      : "mytutors_gsheet_import_url_v1";
  const PHOTO_CACHE_KEY = "mytutors_gsheet_r2_photo_cache_v1";
  const LAST_SYNC_KEY = "mytutors_gsheet_last_auto_sync_v1";
  const POLL_INTERVAL_MS = 5 * 60 * 1000; // Проверка каждые 5 минут

  let _autoImportInFlight = false;
  let _pollTimerId = null;

  function tr(ru, oz) {
    if (typeof window.t === "function") {
      try { return window.t(ru, oz); } catch (_) {}
    }
    return typeof currentLang !== "undefined" && currentLang === "oz" ? oz : ru;
  }

  function getWorkerBase() {
    if (typeof TELEGRAM_WORKER_URL === "string" && TELEGRAM_WORKER_URL.trim()) {
      return TELEGRAM_WORKER_URL.trim().replace(/\/+$/, "");
    }
    return "https://mytutors-parser.lanigirodesigner.workers.dev";
  }

  function getConfiguredSheetUrl() {
    try {
      const saved = (localStorage.getItem(URL_STORAGE_KEY) || "").trim();
      if (saved && saved.includes("docs.google.com/spreadsheets/")) return saved;
    } catch (_) {}
    return DEFAULT_SHEET_URL;
  }

  function loadPhotoCache() {
    try {
      const raw = localStorage.getItem(PHOTO_CACHE_KEY);
      const parsed = raw ? JSON.parse(raw) : {};
      return parsed && typeof parsed === "object" ? parsed : {};
    } catch (_) {
      return {};
    }
  }

  function savePhotoCache(cacheObj) {
    try {
      localStorage.setItem(PHOTO_CACHE_KEY, JSON.stringify(cacheObj));
    } catch (_) {}
  }

  // Извлечение Google Drive File ID из любых форматов ссылок Google Форм
  function extractGoogleDriveFileId(rawUrl) {
    const s = String(rawUrl || "").trim();
    if (!s) return "";
    const patterns = [
      /[?&]id=([a-zA-Z0-9_-]{15,})/i,
      /\/file\/d\/([a-zA-Z0-9_-]{15,})/i,
      /\/d\/([a-zA-Z0-9_-]{15,})(?:[=/]|$)/i,
      /googleusercontent\.com\/d\/([a-zA-Z0-9_-]{15,})/i
    ];
    for (const re of patterns) {
      const m = s.match(re);
      if (m && m[1]) return m[1];
    }
    return "";
  }

  function pickPhotoUrlFromRow(row) {
    if (!row || typeof row !== "object") return "";
    const keys = Object.keys(row);
    const photoKey = keys.find(k => /rasm|фото|photo|image|avatar|surat/i.test(String(k)));
    if (!photoKey) return "";
    const val = String(row[photoKey] || "").trim();
    if (!val) return "";
    // Если в ячейке несколько ссылок через запятую — берём первую
    const firstUrl = val.split(/[\s,;]+/).find(part => /^https?:\/\//i.test(part)) || val;
    return /^https?:\/\//i.test(firstUrl) ? firstUrl : "";
  }

  function normKeyStr(val) {
    if (typeof normalizeTutorMatchKey === "function") {
      return normalizeTutorMatchKey(val);
    }
    return String(val || "")
      .toLowerCase()
      .replace(/[’'`ʻʼ]/g, "")
      .replace(/\s+/g, " ")
      .trim();
  }

  function normDigits(val, maxLen = 20) {
    const s = typeof val === "number" ? String(Math.round(val)) : String(val || "");
    return s.replace(/\D/g, "").slice(0, maxLen);
  }

  function extractRowIdentifiers(row) {
    const keys = Object.keys(row || {});
    const findVal = (re, excludeRe = null) => {
      const k = keys.find(key => {
        const low = String(key).toLowerCase();
        if (!re.test(low)) return false;
        if (excludeRe && excludeRe.test(low)) return false;
        return String(row[key] ?? "").trim() !== "";
      });
      return k ? row[k] : "";
    };

    const hemis = normDigits(findVal(/hemis|id_number|student_id/), 16);
    const pinfl = normDigits(findVal(/пинфл|pinfl|jshshir|jşşir/), 14);
    const name = normKeyStr(
      findVal(
        /talabaning\s*f\.?i\.?[şs]|ф\.?и\.?о|^f\.?i\.?[şs]|fish|фиш|full\s*name/,
        /руковод|rahbar|супруг|örtoğ|ortog|мать|onasi|отец|otasi|родств|qarind|владел|uy egasi/
      )
    );
    return { hemis, pinfl, name };
  }

  function pickEmailFromRow(row) {
    const key = Object.keys(row || {}).find(k => /(?:адрес\s*электронной\s*почты|e[ -]?mail|электронн.*почт)/i.test(String(k)));
    const value = key ? String(row[key] || "").trim() : "";
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? value : "";
  }

  function uniqueEmailIndex(rows, keyName) {
    const candidates = new Map();
    (rows || []).forEach(row => {
      const email = pickEmailFromRow(row);
      const key = extractRowIdentifiers(row)[keyName];
      if (!key || !email) return;
      if (!candidates.has(key)) candidates.set(key, new Set());
      candidates.get(key).add(email.toLowerCase());
    });
    const result = new Map();
    candidates.forEach((emails, key) => {
      if (emails.size === 1) result.set(key, [...emails][0]);
    });
    return result;
  }

  // Чтение обоих листов (Talabalar + Ответы на форму (1)) и склейка анкет с фото
  async function fetchMergedRowsWithPhotos(rawUrl) {
    const info =
      typeof parseGoogleSheetsUrlInfo === "function"
        ? parseGoogleSheetsUrlInfo(rawUrl)
        : null;
    if (!info || !info.sheetId) {
      throw new Error("INVALID_GSHEET_URL");
    }

    let cleanRows = [];
    let formRows = [];

    if (typeof fetchGoogleSheetViaJsonp === "function") {
      try {
        cleanRows = await fetchGoogleSheetViaJsonp(info.sheetId, "", "Talabalar");
      } catch (_) {}
      try {
        formRows = await fetchGoogleSheetViaJsonp(info.sheetId, info.gid || "0", "");
      } catch (_) {}
    }

    if (!cleanRows.length && typeof fetchGoogleSheetRows === "function") {
      cleanRows = await fetchGoogleSheetRows(rawUrl);
    }

    // Сопоставляем данные формы без привязки к порядку строк: HEMIS, PINFL, затем однозначное Ф.И.О.
    const photoByHemis = new Map();
    const photoByPinfl = new Map();
    const photoByName = new Map();
    const emailByHemis = uniqueEmailIndex(formRows, "hemis");
    const emailByPinfl = uniqueEmailIndex(formRows, "pinfl");
    const emailByName = uniqueEmailIndex(formRows, "name");
    const cleanNameCounts = new Map();
    (cleanRows || []).forEach(row => {
      const name = extractRowIdentifiers(row).name;
      if (name) cleanNameCounts.set(name, (cleanNameCounts.get(name) || 0) + 1);
    });

    (formRows || []).forEach(r => {
      const photoUrl = pickPhotoUrlFromRow(r);
      if (!photoUrl) return;
      const ids = extractRowIdentifiers(r);
      if (ids.hemis) photoByHemis.set(ids.hemis, photoUrl);
      if (ids.pinfl) photoByPinfl.set(ids.pinfl, photoUrl);
      if (ids.name) photoByName.set(ids.name, photoUrl);
    });

    const sourceRows = cleanRows.length ? cleanRows : formRows;
    return sourceRows.map(r => {
      const directPhoto = pickPhotoUrlFromRow(r);
      const ids = extractRowIdentifiers(r);
      const matchedPhoto =
        directPhoto ||
        (ids.hemis && photoByHemis.get(ids.hemis)) ||
        (ids.pinfl && photoByPinfl.get(ids.pinfl)) ||
        (ids.name && photoByName.get(ids.name)) ||
        "";
      const emailCandidates = [
        ids.hemis && emailByHemis.get(ids.hemis),
        ids.pinfl && emailByPinfl.get(ids.pinfl),
        ids.name && cleanNameCounts.get(ids.name) === 1 && emailByName.get(ids.name)
      ].filter(Boolean);
      const uniqueEmails = [...new Set(emailCandidates)];

      return {
        ...r,
        __resolvedPhotoUrl: matchedPhoto,
        __studentEmail: pickEmailFromRow(r) || (uniqueEmails.length === 1 ? uniqueEmails[0] : "")
      };
    });
  }

  function blobToDataUrl(blob) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result || ""));
      reader.onerror = () => reject(new Error("FILE_READER_ERROR"));
      reader.readAsDataURL(blob);
    });
  }

  // Скачивание фото с Google Drive через CORS-прокси воркера + обрезка 3x4 + загрузка в R2
  async function downloadCropAndUploadPhotoToR2(rawPhotoUrl) {
    const cleanUrl = String(rawPhotoUrl || "").trim();
    if (!cleanUrl) return "";

    const driveId = extractGoogleDriveFileId(cleanUrl);
    const cacheKey = driveId ? `gdrive:${driveId}` : `url:${cleanUrl}`;
    const cache = loadPhotoCache();
    if (cache[cacheKey] && cache[cacheKey].startsWith("http")) {
      return cache[cacheKey];
    }

    const workerBase = getWorkerBase();
    const candidates = driveId
      ? [
          `${workerBase}/img?url=${encodeURIComponent(`https://lh3.googleusercontent.com/d/${driveId}=w1000`)}`,
          `${workerBase}/img?url=${encodeURIComponent(`https://drive.google.com/uc?export=view&id=${driveId}`)}`
        ]
      : [`${workerBase}/img?url=${encodeURIComponent(cleanUrl)}`];

    let rawDataUrl = "";
    for (const proxyUrl of candidates) {
      try {
        const ctrl = new AbortController();
        const timer = setTimeout(() => ctrl.abort(), 18000);
        const res = await fetch(proxyUrl, { method: "GET", signal: ctrl.signal });
        clearTimeout(timer);
        if (!res.ok) continue;

        const ct = (res.headers.get("content-type") || "").toLowerCase();
        if (!ct.startsWith("image/")) continue;

        const blob = await res.blob();
        if (!blob || blob.size < 1024) continue;
        rawDataUrl = await blobToDataUrl(blob);
        if (rawDataUrl.startsWith("data:image/")) break;
      } catch (_) {}
    }

    if (!rawDataUrl) return "";

    // Умное кадрирование 3x4 (360x480) с центрированием по лицу
    let cropped3x4 = rawDataUrl;
    if (typeof processStudentPhoto3x4 === "function") {
      try {
        cropped3x4 = await processStudentPhoto3x4(rawDataUrl, 360, 480);
      } catch (_) {}
    }

    // Загрузка обработанного фото 3x4 в Cloudflare R2 (папка students)
    let finalUrl = "";
    if (typeof window.uploadImageToR2 === "function") {
      finalUrl = await window.uploadImageToR2(cropped3x4, "students");
    } else {
      try {
        const upRes = await fetch(`${workerBase}/upload`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ dataUrl: cropped3x4, folder: "students" })
        });
        if (upRes.ok) {
          const upJson = await upRes.json();
          if (upJson && upJson.ok && upJson.url) finalUrl = upJson.url;
        }
      } catch (_) {}
    }

    if (finalUrl && finalUrl.startsWith("http")) {
      cache[cacheKey] = finalUrl;
      savePhotoCache(cache);
      return finalUrl;
    }
    return "";
  }

  function findExistingStudentMatch(parsed) {
    const list = (typeof appState !== "undefined" && Array.isArray(appState.students))
      ? appState.students
      : [];
    const grpNorm =
      typeof normalizeGroupCode === "function"
        ? normalizeGroupCode(parsed.group)
        : String(parsed.group || "").trim().toUpperCase();

    return list.find(s =>
      (parsed.hemisId && s.hemisId && String(s.hemisId).trim() === String(parsed.hemisId).trim()) ||
      (parsed.pinfl && s.pinfl && String(s.pinfl).trim() === String(parsed.pinfl).trim()) ||
      (normKeyStr(s.name) === normKeyStr(parsed.name) &&
        (typeof normalizeGroupCode === "function"
          ? normalizeGroupCode(s.group) === grpNorm
          : String(s.group || "").trim().toUpperCase() === grpNorm))
    );
  }

  // Основная функция фоновой синхронизации
  async function runBackgroundGoogleSheetSync(options = {}) {
    const silent = options.silent !== false;
    if (_autoImportInFlight) return { ok: false, reason: "busy" };
    if (typeof appState === "undefined" || !Array.isArray(appState.students)) {
      return { ok: false, reason: "state_not_ready" };
    }
    if (typeof currentUser === "undefined" || !currentUser) {
      return { ok: false, reason: "not_logged_in" };
    }

    const sheetUrl = options.url || getConfiguredSheetUrl();
    if (!sheetUrl) return { ok: false, reason: "no_url" };

    _autoImportInFlight = true;
    try {
      const mergedRows = await fetchMergedRowsWithPhotos(sheetUrl);
      if (!mergedRows.length) return { ok: true, added: 0, photosUpdated: 0 };

      let addedCount = 0;
      let updatedFieldsCount = 0;
      let photosUploadedCount = 0;
      const touchedTutorIds = new Set();
      const customCategoriesBefore = new Set(appState.customSocialCategories || []);

      for (let i = 0; i < mergedRows.length; i++) {
        const rawRow = mergedRows[i];
        const parsed =
          typeof parseRowToImportedStudent === "function"
            ? parseRowToImportedStudent(rawRow)
            : null;
        if (!parsed || !parsed.name) continue;

        const photoDriveUrl = rawRow.__resolvedPhotoUrl || "";
        const existing = findExistingStudentMatch(parsed);

        if (!existing) {
          // Новый студент из Google Формы
          let r2PhotoUrl = "";
          if (photoDriveUrl) {
            r2PhotoUrl = await downloadCropAndUploadPhotoToR2(photoDriveUrl);
            if (r2PhotoUrl) photosUploadedCount++;
          }

          const hType = parsed.housingType || "own";
          const newRecord = {
            id: `gform_${Date.now()}_${i}_${Math.random().toString(36).slice(2, 5)}`,
            name: parsed.name,
            group: parsed.group || "TR-101",
            isLeader: parsed.isLeader === true,
            isQalqon: hType === "dorm" && parsed.isQalqon === true,
            course: parsed.course || "1",
            gender: parsed.gender || "М",
            studyForm: parsed.studyForm || "contract",
            contractAmount: parsed.contractAmount || "",
            passport: parsed.passport || "",
            passportExpiry: parsed.passportExpiry || "",
            foreignPassport: parsed.foreignPassport || "",
            foreignPassportExpiry: parsed.foreignPassportExpiry || "",
            pinfl: parsed.pinfl || "",
            hemisId: parsed.hemisId || "",
            region: parsed.region || "",
            homeAddress: parsed.region ? (parsed.homeAddress || "") : "",
            phone: parsed.phone || "",
            email: parsed.email || "",
            birthDate: parsed.birthDate || "",
            tutorId: parsed.tutorId || "",
            housingType: hType,
            room: hType === "dorm" ? (parsed.room || "") : "",
            address: hType !== "dorm" ? (parsed.address || "") : "",
            landlord: hType === "rent" ? (parsed.landlord || "") : "",
            mapLink: hType === "rent" ? (parsed.mapLink || "") : "",
            relativeHost: hType === "relatives" ? (parsed.relativeHost || "") : "",
            employed: Boolean(parsed.employed),
            empOrg: parsed.employed ? (parsed.empOrg || "") : "",
            empPosition: parsed.employed ? (parsed.empPosition || "") : "",
            empAddress: parsed.employed ? (parsed.empAddress || "") : "",
            empBossName: parsed.employed ? (parsed.empBossName || "") : "",
            empBossPhone: parsed.employed ? (parsed.empBossPhone || "") : "",
            empTimeFrom: parsed.employed ? (parsed.empTimeFrom || "") : "",
            empTimeTo: parsed.employed ? (parsed.empTimeTo || "") : "",
            empSalary: parsed.employed ? (parsed.empSalary || "") : "",
            photo: r2PhotoUrl,
            maritalStatus: parsed.maritalStatus || "single",
            spouseName: parsed.maritalStatus === "married" ? (parsed.spouseName || "") : "",
            spouseBirth: parsed.maritalStatus === "married" ? (parsed.spouseBirth || "") : "",
            childrenCount: parsed.maritalStatus === "married" ? (parsed.childrenCount || "") : "",
            family: Array.isArray(parsed.family) ? parsed.family : [],
            achievements: Array.isArray(parsed.achievements) ? parsed.achievements : [],
            social: Array.isArray(parsed.social) ? parsed.social : [],
            volunteer: Array.isArray(parsed.volunteer) ? parsed.volunteer : [],
            languages: Array.isArray(parsed.languages) ? parsed.languages : []
          };

          appState.students.unshift(newRecord);
          addedCount++;
          if (newRecord.tutorId) touchedTutorIds.add(newRecord.tutorId);
        } else {
          // Существующий студент: бережно заполняем только пустые поля и отсутствующее фото
          let changed = false;
          const protectedFields = new Set(Array.isArray(existing.googleSheetClearedFields)
            ? existing.googleSheetClearedFields
            : []);

          if (!protectedFields.has("photo") && !existing.photo && photoDriveUrl) {
            const r2PhotoUrl = await downloadCropAndUploadPhotoToR2(photoDriveUrl);
            if (r2PhotoUrl) {
              existing.photo = r2PhotoUrl;
              photosUploadedCount++;
              changed = true;
            }
          }

          const fillIfEmpty = (field, val) => {
            if (!protectedFields.has(field) && !existing[field] && val) {
              existing[field] = val;
              changed = true;
            }
          };

          fillIfEmpty("phone", parsed.phone);
          fillIfEmpty("email", parsed.email);
          fillIfEmpty("birthDate", parsed.birthDate);
          fillIfEmpty("pinfl", parsed.pinfl);
          fillIfEmpty("hemisId", parsed.hemisId);
          fillIfEmpty("passport", parsed.passport);
          fillIfEmpty("passportExpiry", parsed.passportExpiry);
          fillIfEmpty("foreignPassport", parsed.foreignPassport);
          fillIfEmpty("foreignPassportExpiry", parsed.foreignPassportExpiry);
          fillIfEmpty("region", parsed.region);
          fillIfEmpty("homeAddress", parsed.homeAddress);
          fillIfEmpty("tutorId", parsed.tutorId);

          if (!protectedFields.has("family") && (!existing.family || !existing.family.length) && Array.isArray(parsed.family) && parsed.family.length) {
            existing.family = parsed.family;
            changed = true;
          }
          if (!protectedFields.has("languages") && (!existing.languages || !existing.languages.length) && Array.isArray(parsed.languages) && parsed.languages.length) {
            existing.languages = parsed.languages;
            changed = true;
          }
          if (!protectedFields.has("volunteer") && (!existing.volunteer || !existing.volunteer.length) && Array.isArray(parsed.volunteer) && parsed.volunteer.length) {
            existing.volunteer = parsed.volunteer;
            changed = true;
          }

          if (changed) {
            updatedFieldsCount++;
            if (existing.tutorId) touchedTutorIds.add(existing.tutorId);
          }
        }
      }

      const customCategoriesAddedCount = (appState.customSocialCategories || [])
        .filter(category => !customCategoriesBefore.has(category)).length;

      try {
        localStorage.setItem(LAST_SYNC_KEY, new Date().toISOString());
      } catch (_) {}

      if (addedCount > 0 || updatedFieldsCount > 0 || photosUploadedCount > 0 || customCategoriesAddedCount > 0) {
        if (typeof saveState === "function") saveState();
        if (typeof syncSpecificTutorFolder === "function") {
          touchedTutorIds.forEach(tid => syncSpecificTutorFolder(tid));
        }
        if (typeof renderAllViews === "function") renderAllViews();

        if (typeof showToast === "function") {
          const parts = [];
          if (addedCount > 0) {
            parts.push(`${tr("новых студентов", "yangi talabalar")}: +${addedCount}`);
          }
          if (photosUploadedCount > 0) {
            parts.push(`${tr("фото 3×4 в R2", "R2 ga 3×4 rasm")}: +${photosUploadedCount}`);
          }
          if (customCategoriesAddedCount > 0) {
            parts.push(`${tr("новых категорий", "yangi toifalar")}: +${customCategoriesAddedCount}`);
          }
          if (!parts.length && updatedFieldsCount > 0) {
            parts.push(`${tr("обновлено анкет", "yangilangan anketalar")}: ${updatedFieldsCount}`);
          }
          showToast(
            `${tr("Автоимпорт Google Forms", "Google Forms avtoimporti")}: ${parts.join(", ")}`
          );
        }
      } else if (!silent && typeof showToast === "function") {
        showToast(tr("Новых записей в таблице пока нет", "Jadvalda hozircha yangi yozuvlar yöq"));
      }

      return {
        ok: true,
        added: addedCount,
        updated: updatedFieldsCount,
        photosUpdated: photosUploadedCount
      };
    } catch (err) {
      console.warn("[GSheets AutoImport] Sync warning:", err);
      if (!silent && typeof showToast === "function") {
        showToast(tr("Не удалось проверить таблицу Google Sheets", "Google Sheets jadvalini tekşirib bölmadi"));
      }
      return { ok: false, error: err && err.message ? err.message : "sync_error" };
    } finally {
      _autoImportInFlight = false;
    }
  }

  // Сохраняем ссылку по умолчанию, если пользователь ещё не задавал свою
  try {
    if (!localStorage.getItem(URL_STORAGE_KEY)) {
      localStorage.setItem(URL_STORAGE_KEY, DEFAULT_SHEET_URL);
    }
  } catch (_) {}

  // Запуск при входе в систему + периодический фоновый опрос
  function startAutoImportScheduler() {
    if (_pollTimerId) return;

    // Первый проход через 6 секунд после загрузки портала (когда данные пользователя уже подтянулись из облака)
    setTimeout(() => {
      if (typeof currentUser !== "undefined" && currentUser) {
        runBackgroundGoogleSheetSync({ silent: true });
      }
    }, 6000);

    // Периодическая проверка каждые 5 минут (только когда вкладка активна)
    _pollTimerId = setInterval(() => {
      if (document.visibilityState === "visible" && typeof currentUser !== "undefined" && currentUser) {
        runBackgroundGoogleSheetSync({ silent: true });
      }
    }, POLL_INTERVAL_MS);

    // Также проверяем при возврате на вкладку портала, если прошло > 3 минут
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState !== "visible") return;
      if (typeof currentUser === "undefined" || !currentUser) return;
      try {
        const lastIso = localStorage.getItem(LAST_SYNC_KEY);
        const lastMs = lastIso ? Date.parse(lastIso) : 0;
        if (!lastMs || Date.now() - lastMs > 3 * 60 * 1000) {
          runBackgroundGoogleSheetSync({ silent: true });
        }
      } catch (_) {}
    });
  }

  // Экспортируем в window для ручного запуска или вызова из модального окна
  window.runBackgroundGoogleSheetSync = runBackgroundGoogleSheetSync;

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", startAutoImportScheduler);
  } else {
    startAutoImportScheduler();
  }
})();
