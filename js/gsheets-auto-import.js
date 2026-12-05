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
  let _pendingRowsForReview = null;
  let _pendingReviewSummary = null;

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

    const idCandidates = new Set();
    const nameCandidates = new Set();
    if (parsed.hemisId) list.filter(s => s.hemisId && String(s.hemisId).trim() === String(parsed.hemisId).trim()).forEach(s => idCandidates.add(s));
    if (parsed.pinfl) list.filter(s => s.pinfl && String(s.pinfl).trim() === String(parsed.pinfl).trim()).forEach(s => idCandidates.add(s));
    if (parsed.name) {
      list.filter(s => normKeyStr(s.name) === normKeyStr(parsed.name) &&
        (typeof normalizeGroupCode === "function"
          ? normalizeGroupCode(s.group) === grpNorm
          : String(s.group || "").trim().toUpperCase() === grpNorm)
      ).forEach(s => nameCandidates.add(s));
    }
    const hasStrongIds = Boolean(parsed.hemisId || parsed.pinfl);
    if (hasStrongIds && !idCandidates.size && nameCandidates.size) return { student: null, ambiguous: true };
    const candidates = new Set([...idCandidates, ...nameCandidates]);
    if (!hasStrongIds && !idCandidates.size) nameCandidates.forEach(s => candidates.add(s));
    return { student: candidates.size === 1 ? [...candidates][0] : null, ambiguous: candidates.size > 1 };
  }

  const IMPORT_FIELD_LABELS = {
    name: "Ф.И.О.", group: "Группа", course: "Курс", gender: "Пол", phone: "Телефон", email: "E-mail",
    birthDate: "Дата рождения", tutorId: "Тьютор", studyForm: "Форма обучения", contractAmount: "Контракт",
    passport: "Паспорт", passportExpiry: "Срок паспорта", foreignPassport: "Загранпаспорт",
    foreignPassportExpiry: "Срок загранпаспорта", pinfl: "ПИНФЛ", hemisId: "HEMIS ID", region: "Регион",
    homeAddress: "Адрес регистрации", housingType: "Тип проживания", room: "Комната", address: "Адрес",
    landlord: "Арендодатель", relativeHost: "Родственник", family: "Родственники", languages: "Языки",
    volunteer: "Волонтёрство", social: "Соцреестр", photo: "Фото", employed: "Занятость", empOrg: "Организация",
    empPosition: "Должность", maritalStatus: "Семейное положение"
  };

  function hasIncomingValue(value) {
    if (Array.isArray(value)) return value.length > 0;
    if (typeof value === "boolean") return value;
    return value !== undefined && value !== null && String(value).trim() !== "";
  }

  function isExistingValueEmpty(value) {
    if (Array.isArray(value)) return value.length === 0;
    return value === undefined || value === null || String(value).trim() === "";
  }

  function getNewImportedOptionLabels(parsed) {
    const groups = [
      [parsed.social, "customSocialCategories", typeof SOCIAL_CATEGORIES !== "undefined" ? SOCIAL_CATEGORIES : [], "Соцреестр"],
      [parsed.volunteer, "customVolunteers", typeof VOLUNTEER_DIRECTIONS !== "undefined" ? VOLUNTEER_DIRECTIONS : [], "Волонтёрство"],
      [parsed.languages, "customLanguages", typeof VOLUNTEER_LANGUAGES !== "undefined" ? VOLUNTEER_LANGUAGES : [], "Язык"]
    ];
    return groups.flatMap(([values, key, defaults, label]) => (Array.isArray(values) ? values : [])
      .filter(value => !(defaults || []).some(item => normKeyStr(item.value) === normKeyStr(value)) &&
        !((appState && Array.isArray(appState[key]) ? appState[key] : []).some(item => normKeyStr(item) === normKeyStr(value))) &&
        !((appState && Array.isArray(appState[`deleted${key.charAt(0).toUpperCase()}${key.slice(1)}`]) ? appState[`deleted${key.charAt(0).toUpperCase()}${key.slice(1)}`] : []).some(item => normKeyStr(item) === normKeyStr(value))))
      .map(value => `${tr("Новое значение", "Yangi qiymat")} ${label}: ${value}`));
  }

  function buildAutoImportReview(rows) {
    const fillableFields = ["phone", "email", "birthDate", "pinfl", "hemisId", "passport", "passportExpiry",
      "foreignPassport", "foreignPassportExpiry", "region", "homeAddress", "tutorId", "family", "languages", "volunteer"];
    const reviewRows = [];
    const preparedRows = (rows || []).map(rawRow => ({
      rawRow,
      parsed: typeof parseRowToImportedStudent === "function" ? parseRowToImportedStudent(rawRow, { registerCustom: false }) : null
    })).filter(item => item.parsed && item.parsed.name);
    const importKeyCounts = new Map();
    preparedRows.forEach(({ parsed }) => {
      const key = parsed.hemisId ? `h:${parsed.hemisId}` : (parsed.pinfl ? `p:${parsed.pinfl}` : `n:${normKeyStr(parsed.name)}|${normKeyStr(parsed.group)}`);
      importKeyCounts.set(key, (importKeyCounts.get(key) || 0) + 1);
    });
    preparedRows.forEach(({ rawRow, parsed }) => {
      const importKey = parsed.hemisId ? `h:${parsed.hemisId}` : (parsed.pinfl ? `p:${parsed.pinfl}` : `n:${normKeyStr(parsed.name)}|${normKeyStr(parsed.group)}`);
      if (importKeyCounts.get(importKey) > 1) {
        reviewRows.push({ name: parsed.name, group: parsed.group || "", type: "ambiguous", fields: [], reason: tr("В таблице найдено несколько строк для одной карточки", "Jadvalda bitta karta uçun bir neçta qator topildi") });
        return;
      }
      const match = findExistingStudentMatch(parsed);
      if (match.ambiguous) {
        reviewRows.push({ name: parsed.name, group: parsed.group || "", type: "ambiguous", fields: [], reason: tr("Несколько карточек подходят по HEMIS ID / PINFL", "HEMIS ID / PINFL böyiça bir neçta karta mos keldi") });
        return;
      }
      const fields = match.student
        ? fillableFields.filter(field => isExistingValueEmpty(match.student[field]) && hasIncomingValue(parsed[field]) &&
            !(Array.isArray(match.student.googleSheetClearedFields) && match.student.googleSheetClearedFields.includes(field)))
        : Object.keys(IMPORT_FIELD_LABELS).filter(field => hasIncomingValue(parsed[field]) || (field === "photo" && rawRow.__resolvedPhotoUrl));
      const labeledFields = fields.map(field => IMPORT_FIELD_LABELS[field] || field);
      labeledFields.push(...getNewImportedOptionLabels(parsed));
      if (rawRow.__resolvedPhotoUrl && !match.student?.photo && !fields.includes("photo") &&
        !(Array.isArray(match.student?.googleSheetClearedFields) && match.student.googleSheetClearedFields.includes("photo"))) labeledFields.push(IMPORT_FIELD_LABELS.photo);
      if (!labeledFields.length) return;
      reviewRows.push({
        name: parsed.name,
        group: parsed.group || "",
        type: match.student ? "update" : "new",
        fields: labeledFields
      });
    });
    return {
      rows: reviewRows,
      added: reviewRows.filter(row => row.type === "new").length,
      updated: reviewRows.filter(row => row.type === "update").length,
      ambiguous: reviewRows.filter(row => row.type === "ambiguous").length
    };
  }

  // Основная функция фоновой синхронизации
  async function runBackgroundGoogleSheetSync(options = {}) {
    const silent = options.silent !== false;
    if (_autoImportInFlight) return { ok: false, reason: "busy" };
    if (_pendingRowsForReview && options.approved !== true) return { ok: true, reason: "pending_review" };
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
      const mergedRows = options.approved === true && Array.isArray(options.rows)
        ? options.rows
        : await fetchMergedRowsWithPhotos(sheetUrl);
      if (!mergedRows.length) return { ok: true, added: 0, photosUpdated: 0 };

      if (options.approved !== true) {
        const review = buildAutoImportReview(mergedRows);
        try { localStorage.setItem(LAST_SYNC_KEY, new Date().toISOString()); } catch (_) {}
        if (review.rows.length) {
          _pendingRowsForReview = mergedRows;
          _pendingReviewSummary = review;
          if (silent && typeof window.queueGoogleSheetAutoImportReview === "function") {
            // Фоновая проверка только запоминает предпросмотр; интерфейс откроется
            // по явному действию пользователя из окна импорта.
            window.queueGoogleSheetAutoImportReview(review);
          } else if (typeof window.renderGoogleSheetAutoImportReview === "function") {
            window.renderGoogleSheetAutoImportReview(review);
          }
          if (!silent && typeof showToast === "function") {
            showToast(tr("Найдены изменения в таблице — проверьте предпросмотр", "Jadvalda o‘zgarishlar topildi — oldindan körişni tekşiring"));
          }
          return { ok: true, pendingReview: true, added: review.added, updated: review.updated, ambiguous: review.ambiguous };
        }
        return { ok: true, added: 0, updated: 0, ambiguous: 0 };
      }

      let addedCount = 0;
      let updatedFieldsCount = 0;
      let photosUploadedCount = 0;
      const touchedTutorIds = new Set();
      const customCategoriesBefore = new Set(appState.customSocialCategories || []);
      const parsedRowsForDuplicateCheck = mergedRows.map(rawRow => ({
        rawRow,
        parsed: typeof parseRowToImportedStudent === "function" ? parseRowToImportedStudent(rawRow, { registerCustom: false }) : null
      }));
      const importKeyCounts = new Map();
      parsedRowsForDuplicateCheck.forEach(({ parsed }) => {
        if (!parsed || !parsed.name) return;
        const key = parsed.hemisId ? `h:${parsed.hemisId}` : (parsed.pinfl ? `p:${parsed.pinfl}` : `n:${normKeyStr(parsed.name)}|${normKeyStr(parsed.group)}`);
        importKeyCounts.set(key, (importKeyCounts.get(key) || 0) + 1);
      });

      for (let i = 0; i < parsedRowsForDuplicateCheck.length; i++) {
        const { rawRow, parsed: previewParsed } = parsedRowsForDuplicateCheck[i];
        if (!previewParsed || !previewParsed.name) continue;
        const importKey = previewParsed.hemisId ? `h:${previewParsed.hemisId}` : (previewParsed.pinfl ? `p:${previewParsed.pinfl}` : `n:${normKeyStr(previewParsed.name)}|${normKeyStr(previewParsed.group)}`);
        if (importKeyCounts.get(importKey) > 1) continue;
        const parsed = typeof parseRowToImportedStudent === "function" ? parseRowToImportedStudent(rawRow) : null;
        if (!parsed || !parsed.name) continue;

        const photoDriveUrl = rawRow.__resolvedPhotoUrl || "";
        const match = findExistingStudentMatch(parsed);
        if (match.ambiguous) continue;
        const existing = match.student;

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
  window.confirmGoogleSheetAutoImportReview = async function() {
    if (!_pendingRowsForReview) return { ok: false, reason: "no_pending_review" };
    const rows = _pendingRowsForReview;
    const result = await runBackgroundGoogleSheetSync({ silent: false, approved: true, rows });
    if (result && result.ok) {
      _pendingRowsForReview = null;
      if (_pendingReviewSummary && _pendingReviewSummary.ambiguous > 0 && typeof window.showGoogleSheetAutoImportAmbiguities === "function") {
        window.showGoogleSheetAutoImportAmbiguities(_pendingReviewSummary);
      } else if (typeof window.clearGoogleSheetAutoImportReview === "function") {
        window.clearGoogleSheetAutoImportReview();
      }
      _pendingReviewSummary = null;
    }
    return result;
  };
  window.retryGoogleSheetAutoImportReview = async function() {
    _pendingRowsForReview = null;
    _pendingReviewSummary = null;
    if (typeof window.clearGoogleSheetAutoImportReview === "function") window.clearGoogleSheetAutoImportReview();
    return runBackgroundGoogleSheetSync({ silent: false });
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", startAutoImportScheduler);
  } else {
    startAutoImportScheduler();
  }
})();
