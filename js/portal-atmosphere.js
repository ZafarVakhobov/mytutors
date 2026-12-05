// ==================== MYTUTORS ATMOSPHERE & COMFORT PACK (js/portal-atmosphere.js) ====================
// Независимый модуль: подключается в index.html сразу после <script src="js/enhancements.js"></script>
// Содержит 4 блока:
//   1. Живая шапка дашборда (аура по времени суток) + векторная погода в Самарканде (Open-Meteo)
//   2. Мини-лента «Мой день» на дашборде (дни рождения, дедлайны, обходы, непрочитанные)
//   3. Опциональные микро-звуки интерфейса (Web Audio API, выкл. по умолчанию, тумблер в профиле)
//   4. Тихая геймификация и векторные бейджи достижений в профиле
//   5. Динамичный информер курса валют (свайп каждые 7 сек) + конвертер ЦБ РУз
//   6. Бегущая строка новостей (RSS-сайты + Telegram-каналы) с управлением и hover-предпросмотром

(function initPortalAtmospherePack() {
  if (window.__portalAtmosphereLoaded) return;
  window.__portalAtmosphereLoaded = true;

  // ---------- 0. БЕЗОПАСНЫЕ ХЕЛПЕРЫ И УТИЛИТЫ ----------
  const BOOT_TS = Date.now();
  const SOUND_KEY = "mytutors_ui_sounds_v1";
  const WEATHER_CACHE_KEY = "mytutors_samarkand_weather_v1";
  const MYDAY_COLLAPSED_KEY = "mytutors_myday_collapsed_v1";
  const BADGES_KEY_PREFIX = "mytutors_badges_v1_";
  const SAMARKAND_LAT = 39.6542;
  const SAMARKAND_LON = 66.9597;

  function tr(ru, oz) {
    if (typeof window.t === "function") {
      try { return window.t(ru, oz); } catch (_) {}
    }
    return (typeof currentLang !== "undefined" && currentLang === "oz") ? oz : ru;
  }

  function isOzLang() {
    return typeof currentLang !== "undefined" && currentLang === "oz";
  }

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getMe() {
    try { return typeof currentUser !== "undefined" ? currentUser : null; } catch (_) { return null; }
  }

  function getState() {
    try { return (typeof appState !== "undefined" && appState) ? appState : {}; } catch (_) { return {}; }
  }

  function getScopedStudents() {
    try {
      if (typeof getRoleScopedStudents === "function") return getRoleScopedStudents() || [];
    } catch (_) {}
    const st = getState();
    return Array.isArray(st.students) ? st.students : [];
  }

  function isLeader() {
    try { return typeof isLeadershipRole === "function" ? Boolean(isLeadershipRole()) : false; } catch (_) { return false; }
  }

  function parseDateSafe(val) {
    if (!val) return null;
    const s = String(val).trim();
    if (!s) return null;
    const iso = s.match(/^(\d{4})-(\d{2})-(\d{2})/);
    if (iso) {
      const d = new Date(Number(iso[1]), Number(iso[2]) - 1, Number(iso[3]));
      return isNaN(d.getTime()) ? null : d;
    }
    const dot = s.match(/^(\d{2})\.(\d{2})\.(\d{4})/);
    if (dot) {
      const d = new Date(Number(dot[3]), Number(dot[2]) - 1, Number(dot[1]));
      return isNaN(d.getTime()) ? null : d;
    }
    const fallback = new Date(s);
    return isNaN(fallback.getTime()) ? null : fallback;
  }

  function startOfToday() {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), now.getDate());
  }

  function daysBetweenDates(dateObj, refDate = startOfToday()) {
    if (!dateObj) return null;
    const clean = new Date(dateObj.getFullYear(), dateObj.getMonth(), dateObj.getDate());
    return Math.round((clean.getTime() - refDate.getTime()) / 86400000);
  }

  function getDaysUntilBirthdaySafe(birthDateStr) {
    if (!birthDateStr) return null;
    try {
      if (typeof getDaysUntilBirthday === "function") {
        const v = getDaysUntilBirthday(birthDateStr);
        if (typeof v === "number" && !isNaN(v)) return v;
      }
    } catch (_) {}
    const parsed = parseDateSafe(birthDateStr);
    if (!parsed) return null;
    const today = startOfToday();
    let next = new Date(today.getFullYear(), parsed.getMonth(), parsed.getDate());
    if (next.getTime() < today.getTime()) {
      next = new Date(today.getFullYear() + 1, parsed.getMonth(), parsed.getDate());
    }
    return Math.round((next.getTime() - today.getTime()) / 86400000);
  }

  function hasStudentParents(s) {
    return Array.isArray(s && s.family) && s.family.some(m => m && (String(m.phone || "").trim() || String(m.name || "").trim()));
  }

  function hasStudentHousingAddr(s) {
    if (!s) return false;
    if (s.housingType === "dorm") return Boolean(String(s.room || "").trim());
    return Boolean(String(s.address || "").trim());
  }

  function isStudentFull(s) {
    if (!s) return false;
    let missingText = 0;
    try {
      if (typeof getMissingStudentTextFields === "function") {
        missingText = (getMissingStudentTextFields(s) || []).length;
      }
    } catch (_) {}
    return Boolean(s.photo) && Boolean(s.birthDate) && hasStudentParents(s) && hasStudentHousingAddr(s) && missingText === 0;
  }

  function parseCoordsQuick(raw) {
    const s = String(raw || "").trim();
    if (!s) return null;
    const yx = s.match(/[?&](?:ll|pt)=(-?\d+\.\d+)(?:%2C|,)(-?\d+\.\d+)/i);
    if (yx) return { lat: parseFloat(yx[2]), lng: parseFloat(yx[1]) };
    const osm = s.match(/mlat=(-?\d+\.\d+).*?mlon=(-?\d+\.\d+)/i);
    if (osm) return { lat: parseFloat(osm[1]), lng: parseFloat(osm[2]) };
    const pair = s.match(/(-?\d{1,2}\.\d{3,})\s*[,; ]\s*(-?\d{1,3}\.\d{3,})/);
    if (pair) return { lat: parseFloat(pair[1]), lng: parseFloat(pair[2]) };
    return null;
  }

  function hasStudentRentCoords(s) {
    if (!s) return false;
    if (typeof s.lat === "number" && typeof s.lng === "number" && !isNaN(s.lat) && !isNaN(s.lng) && s.lat !== 0 && s.lng !== 0) {
      return true;
    }
    const keys = ["mapUrl", "rentMapUrl", "locationUrl", "geoUrl", "mapsUrl", "mapLink", "location", "coords"];
    for (let i = 0; i < keys.length; i++) {
      if (s[keys[i]] && parseCoordsQuick(s[keys[i]])) return true;
    }
    return false;
  }

  function normSimpleName(str) {
    return String(str || "")
      .toLowerCase()
      .replace(/[öo]['`‘’ʻʼ]?/g, "o")
      .replace(/[ğg]['`‘’ʻʼ]?/g, "g")
      .replace(/ş/g, "sh")
      .replace(/ç/g, "ch")
      .replace(/['`‘’ʻʼ]/g, "")
      .replace(/\s+/g, " ")
      .trim();
  }

  function getLatestEntryTimestamp(rec) {
    if (!rec) return 0;
    let best = 0;
    const checkDate = (dStr) => {
      const d = parseDateSafe(dStr);
      if (d && d.getTime() > best) best = d.getTime();
    };
    if (Array.isArray(rec.entries) && rec.entries.length) {
      rec.entries.forEach(e => { if (e && e.date) checkDate(e.date); });
    }
    if (rec.date) checkDate(rec.date);
    if (rec.updatedAt) checkDate(rec.updatedAt);
    return best;
  }

  function buildRentLastVisitIndex(rentLogs) {
    const byId = new Map();
    const byName = new Map();
    const aptByStudentId = new Map();

    const putId = (id, ts) => {
      const k = String(id || "").trim();
      if (k && ts > (byId.get(k) || 0)) byId.set(k, ts);
    };
    const putName = (rawName, ts) => {
      const nn = normSimpleName(rawName || "");
      if (nn && ts > (byName.get(nn) || 0)) byName.set(nn, ts);
    };

    (rentLogs || []).forEach(log => {
      if (!log) return;
      const logTs = getLatestEntryTimestamp(log);
      const currentResIds = new Set();

      if (log.studentId) {
        currentResIds.add(String(log.studentId).trim());
        putId(log.studentId, logTs);
      }
      if (Array.isArray(log.studentIds)) {
        log.studentIds.forEach(sid => {
          const cleanId = String(sid || "").trim();
          if (cleanId) {
            currentResIds.add(cleanId);
            putId(cleanId, logTs);
          }
        });
      }
      if (Array.isArray(log.residents)) {
        log.residents.forEach(res => {
          if (!res) return;
          if (res.id) {
            const cleanId = String(res.id).trim();
            if (cleanId) {
              currentResIds.add(cleanId);
              putId(cleanId, logTs);
            }
          }
          if (res.name) putName(res.name, logTs);
        });
      }
      if (log.studentName) {
        const rawStr = String(log.studentName);
        if (rawStr.includes(",")) {
          rawStr.split(",").forEach(part => putName(part, logTs));
        }
        putName(rawStr, logTs);
      }

      // Учитываем также целевых жильцов внутри конкретных записей (включая прошлые записи до выезда)
      if (Array.isArray(log.entries)) {
        log.entries.forEach(ent => {
          if (!ent) return;
          const d = parseDateSafe(ent.date);
          const eTs = d ? d.getTime() : 0;
          if (!eTs) return;
          if (Array.isArray(ent.targetStudentIds)) {
            ent.targetStudentIds.forEach(sid => putId(sid, eTs));
          }
          if (Array.isArray(ent.targetStudents)) {
            ent.targetStudents.forEach(tsObj => {
              if (!tsObj) return;
              if (tsObj.id) putId(tsObj.id, eTs);
              if (tsObj.name) putName(tsObj.name, eTs);
            });
          }
        });
      }

      if (currentResIds.size > 1 || log.isApartmentCard === true) {
        const aptInfo = {
          logId: log.id || "",
          address: String(log.address || "").trim(),
          count: currentResIds.size,
          ts: logTs
        };
        currentResIds.forEach(sid => {
          const prev = aptByStudentId.get(sid);
          if (!prev || aptInfo.ts >= prev.ts) {
            aptByStudentId.set(sid, aptInfo);
          }
        });
      }
    });

    return { byId, byName, aptByStudentId };
  }

  function isDormRoomGoodSafe(roomNum, dormLogs) {
    const rStr = String(roomNum || "").trim();
    if (!rStr) return false;
    if (typeof window.isDormRoomMarkedGood === "function") {
      try { if (window.isDormRoomMarkedGood(rStr)) return true; } catch (_) {}
    }
    return (dormLogs || []).some(d => d && String(d.room || "").trim() === rStr && d.isGood === true);
  }

  function isStudentRentGoodSafe(student, rentLogs) {
    if (!student) return false;
    if (typeof window.isStudentRentMarkedGood === "function") {
      try { if (window.isStudentRentMarkedGood(student)) return true; } catch (_) {}
    }
    const stId = String(student.id || "").trim();
    const stNameNorm = normSimpleName(student.name || "");
    return (rentLogs || []).some(log => {
      if (!log || log.isGood !== true) return false;
      if (stId && log.studentId === stId) return true;
      if (stId && Array.isArray(log.studentIds) && log.studentIds.includes(stId)) return true;
      if (Array.isArray(log.residents) && log.residents.some(res => res && ((stId && res.id === stId) || (stNameNorm && normSimpleName(res.name || "") === stNameNorm)))) return true;
      if (stNameNorm && log.studentName && normSimpleName(log.studentName).includes(stNameNorm)) return true;
      return false;
    });
  }

  function getUnreadMessagesSummary() {
    const me = getMe();
    const st = getState();
    const res = { totalMsgs: 0, totalNotifs: 0, chats: [], notifs: [] };
    if (!me) return res;

    const notifs = (st.notifications || []).filter(n => n && n.userId === me.id && !n.read);
    res.notifs = notifs;
    res.totalNotifs = notifs.length;

    let visibleChats = [];
    try {
      visibleChats = typeof getVisibleChatsForMe === "function" ? (getVisibleChatsForMe() || []) : (st.chats || []);
    } catch (_) {
      visibleChats = st.chats || [];
    }

    visibleChats.forEach(c => {
      if (!c) return;
      let cnt = 0;
      if (typeof window.getChatUnreadCount === "function") {
        cnt = window.getChatUnreadCount(c);
      } else {
        const msgs = Array.isArray(c.messages) ? c.messages : [];
        const lastRead = Number(c.readReceipts && c.readReceipts[me.id]) || 0;
        cnt = msgs.filter(m => m && m.senderId !== me.id && (Number(m.ts) || 0) > lastRead).length;
      }
      if (cnt > 0) {
        const label = typeof getChatDisplayName === "function" ? getChatDisplayName(c) : (c.name || tr("Чат", "Çat"));
        res.totalMsgs += cnt;
        res.chats.push({ id: c.id, name: label, count: cnt, type: c.type || "direct" });
      }
    });
    res.chats.sort((a, b) => b.count - a.count);
    return res;
  }

  function openChatDrawerTabSafe(tabId) {
    try {
      const drawer = document.getElementById("chatDrawer");
      const isClosed = !drawer || drawer.classList.contains("hidden") || (typeof chatDrawerOpen !== "undefined" && !chatDrawerOpen);
      if (isClosed) {
        const launcher = document.getElementById("chatLauncherBtn") || document.getElementById("mobileChatBtn");
        if (launcher) launcher.click();
      }
      if (tabId && typeof selectChatTab === "function") {
        setTimeout(() => {
          try { selectChatTab(tabId); } catch (_) {}
        }, 60);
      }
    } catch (_) {}
  }

  function navigateToDiarySubtabSafe(subtabKey) {
    try {
      if (typeof activeDiarySubtab !== "undefined") {
        activeDiarySubtab = subtabKey;
      }
      if (typeof switchTab === "function") {
        switchTab("diaries");
      }
      setTimeout(() => {
        if (typeof renderDiariesSection === "function") renderDiariesSection();
      }, 60);
    } catch (_) {}
  }

  // ---------- 1. СТИЛИ МОДУЛЯ ----------
  function ensureAtmosphereStyles() {
    if (document.getElementById("portalAtmosphereStyles")) return;
    const style = document.createElement("style");
    style.id = "portalAtmosphereStyles";
    style.textContent = `
      /* ===== 1. ЖИВАЯ ШАПКА ДАШБОРДА + ПОГОДА В САМАРКАНДЕ ===== */
      #view-dashboard .atm-living-header {
        position: relative;
        z-index: 30;
        overflow: visible !important;
        padding: 16px 20px;
        margin-bottom: 14px;
        border-radius: 18px;
        background: var(--surface);
        border: 1px solid var(--border);
        isolation: isolate;
        transition: border-color 0.35s ease, box-shadow 0.35s ease;
      }
      #view-dashboard .atm-living-header::before {
        content: "";
        position: absolute;
        inset: 0;
        border-radius: inherit;
        z-index: -1;
        pointer-events: none;
        opacity: 1;
        transition: background 0.8s ease, opacity 0.5s ease;
      }
      #view-dashboard .atm-header-video-bg {
        position: absolute;
        z-index: 0;
        top: 0;
        left: auto;
        right: 0;
        width: min(52%, 720px);
        height: 100%;
        overflow: hidden;
        border-radius: inherit;
        opacity: 0;
        pointer-events: none;
        transition: opacity 900ms ease;
        -webkit-mask-image: linear-gradient(90deg, transparent 0%, #000 100%);
        mask-image: linear-gradient(90deg, transparent 0%, #000 100%);
      }
      #view-dashboard .atm-header-video-bg.is-playing { opacity: 0.45; }
      #view-dashboard .atm-header-video-bg iframe {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        border: 0;
        pointer-events: none;
        transform: scale(var(--atm-video-cover-scale, 1));
        /* Масштабируем относительно центра содержимого: иначе внутренняя
           боковая полоса YouTube сдвигается и оставляет пустой край справа. */
        transform-origin: 50% 50%;
      }
      #view-dashboard .atm-living-header > :not(.atm-header-video-bg) {
        position: relative;
        z-index: 1;
      }
      #view-dashboard .atm-living-header.atm-phase-morning::before {
        background:
          radial-gradient(62% 130% at 8% 0%, rgba(251, 146, 60, 0.16) 0%, rgba(251, 146, 60, 0) 68%),
          radial-gradient(50% 120% at 92% 100%, rgba(250, 204, 21, 0.12) 0%, rgba(250, 204, 21, 0) 70%);
      }
      #view-dashboard .atm-living-header.atm-phase-day::before {
        background:
          radial-gradient(62% 130% at 8% 0%, rgba(56, 189, 248, 0.14) 0%, rgba(56, 189, 248, 0) 68%),
          radial-gradient(48% 120% at 92% 100%, rgba(37, 99, 235, 0.09) 0%, rgba(37, 99, 235, 0) 70%);
      }
      #view-dashboard .atm-living-header.atm-phase-sunset::before {
        background:
          radial-gradient(62% 130% at 8% 0%, rgba(255, 107, 61, 0.16) 0%, rgba(255, 107, 61, 0) 68%),
          radial-gradient(52% 120% at 90% 100%, rgba(168, 85, 247, 0.13) 0%, rgba(168, 85, 247, 0) 72%);
      }
      #view-dashboard .atm-living-header.atm-phase-night::before {
        background:
          radial-gradient(64% 140% at 10% 0%, rgba(99, 102, 241, 0.15) 0%, rgba(99, 102, 241, 0) 68%),
          radial-gradient(52% 120% at 90% 100%, rgba(14, 165, 233, 0.11) 0%, rgba(14, 165, 233, 0) 72%);
      }
      body.dark #view-dashboard .atm-living-header.atm-phase-morning::before {
        background:
          radial-gradient(62% 130% at 8% 0%, rgba(251, 146, 60, 0.2) 0%, rgba(251, 146, 60, 0) 68%),
          radial-gradient(50% 120% at 92% 100%, rgba(250, 204, 21, 0.11) 0%, rgba(250, 204, 21, 0) 70%);
      }
      body.dark #view-dashboard .atm-living-header.atm-phase-night::before {
        background:
          radial-gradient(64% 140% at 10% 0%, rgba(129, 140, 248, 0.22) 0%, rgba(129, 140, 248, 0) 68%),
          radial-gradient(52% 120% at 90% 100%, rgba(56, 189, 248, 0.14) 0%, rgba(56, 189, 248, 0) 72%);
      }

      .atm-greeting-meta-row {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 8px;
        margin-top: 8px;
      }
      .atm-weather-pill {
        display: inline-flex;
        align-items: center;
        gap: 7px;
        height: 30px;
        padding: 0 11px;
        border-radius: 999px;
        border: 1px solid var(--border);
        background: rgba(255, 255, 255, 0.72);
        backdrop-filter: blur(8px);
        -webkit-backdrop-filter: blur(8px);
        color: var(--text);
        font-family: inherit;
        font-size: 12px;
        font-weight: 600;
        cursor: pointer;
        white-space: nowrap;
        transition: border-color 0.16s ease, background-color 0.16s ease, transform 0.15s ease;
      }
      body.dark .atm-weather-pill {
        background: rgba(30, 35, 48, 0.76);
      }
      .atm-weather-pill:hover {
        border-color: var(--accent, #ff6b3d);
        transform: translateY(-1px);
      }
      .atm-weather-ico {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        color: var(--accent, #ff6b3d);
        flex-shrink: 0;
      }
      .atm-weather-temp {
        font-weight: 800;
        color: var(--text);
      }
      .atm-weather-sep {
        opacity: 0.38;
      }
      .atm-weather-city {
        color: var(--text-muted);
        font-weight: 600;
      }
      .atm-weather-alert {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        padding: 2px 7px;
        border-radius: 999px;
        font-size: 11px;
        font-weight: 700;
        background: rgba(56, 189, 248, 0.14);
        color: #0284c7;
      }
      .atm-weather-alert.warn {
        background: rgba(245, 158, 11, 0.16);
        color: #d97706;
      }
      body.dark .atm-weather-alert {
        background: rgba(56, 189, 248, 0.2);
        color: #38bdf8;
      }
      body.dark .atm-weather-alert.warn {
        background: rgba(245, 158, 11, 0.22);
        color: #fbbf24;
      }

      .atm-weather-popover {
        position: fixed;
        z-index: 1560;
        width: 300px;
        max-width: calc(100vw - 24px);
        padding: 14px 16px;
        border-radius: 16px;
        background: rgba(255, 255, 255, 0.96);
        backdrop-filter: blur(18px) saturate(170%);
        -webkit-backdrop-filter: blur(18px) saturate(170%);
        border: 1px solid var(--border);
        box-shadow: 0 18px 46px rgba(15, 23, 42, 0.18);
        color: var(--text);
        animation: atmPopIn 0.15s ease-out;
      }
      body.dark .atm-weather-popover {
        background: rgba(24, 27, 35, 0.96);
        box-shadow: 0 20px 50px rgba(0, 0, 0, 0.55);
      }
      @keyframes atmPopIn {
        from { opacity: 0; transform: translateY(-5px) scale(0.98); }
        to { opacity: 1; transform: translateY(0) scale(1); }
      }
      .atm-wp-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        margin-bottom: 10px;
      }
      .atm-wp-main {
        display: flex;
        align-items: center;
        gap: 12px;
        margin-bottom: 11px;
      }
      .atm-wp-big-ico {
        width: 46px;
        height: 46px;
        border-radius: 13px;
        background: var(--surface-alt);
        border: 1px solid var(--border);
        color: var(--accent, #ff6b3d);
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
      }
      .atm-wp-big-temp {
        font-size: 24px;
        font-weight: 800;
        line-height: 1.1;
      }
      .atm-wp-desc {
        font-size: 12.5px;
        color: var(--text-muted);
        margin-top: 2px;
      }
      .atm-wp-grid {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 6px;
        margin-bottom: 10px;
      }
      .atm-wp-cell {
        padding: 7px 8px;
        border-radius: 10px;
        background: var(--surface-alt);
        border: 1px solid var(--border);
        text-align: center;
      }
      .atm-wp-cell-lbl {
        font-size: 10px;
        color: var(--text-muted);
        font-weight: 600;
      }
      .atm-wp-cell-val {
        font-size: 12.5px;
        font-weight: 800;
        color: var(--text);
        margin-top: 2px;
      }
      .atm-wp-tip {
        display: flex;
        align-items: flex-start;
        gap: 7px;
        padding: 8px 10px;
        border-radius: 10px;
        background: rgba(var(--accent-rgb, 255, 107, 61), 0.08);
        border: 1px solid rgba(var(--accent-rgb, 255, 107, 61), 0.2);
        font-size: 11.5px;
        line-height: 1.4;
        color: var(--text);
      }
      .atm-wp-tip svg {
        flex-shrink: 0;
        margin-top: 1px;
        color: var(--accent, #ff6b3d);
      }

      /* ===== 2. МИНИ-ЛЕНТА «МОЙ ДЕНЬ» НА ДАШБОРДЕ ===== */
      .atm-myday-card {
        position: relative;
        z-index: 1;
        margin-bottom: 16px;
        padding: 13px 16px;
        border-radius: 18px;
        background: var(--surface);
        border: 1px solid var(--border);
      }
      .atm-myday-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        flex-wrap: wrap;
      }
      .atm-myday-title-group {
        display: flex;
        align-items: center;
        gap: 9px;
        flex-wrap: wrap;
      }
      .atm-myday-ico {
        width: 30px;
        height: 30px;
        border-radius: 9px;
        background: rgba(var(--accent-rgb, 255, 107, 61), 0.12);
        color: var(--accent, #ff6b3d);
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
      }
      .atm-myday-title {
        font-size: 14px;
        font-weight: 800;
        color: var(--text);
      }
      .atm-myday-date {
        font-size: 12px;
        font-weight: 600;
        color: var(--text-muted);
      }
      .atm-myday-head-right {
        display: flex;
        align-items: center;
        gap: 6px;
        flex-wrap: wrap;
      }
      .atm-myday-summary-chip {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        height: 24px;
        padding: 0 9px;
        border-radius: 999px;
        font-size: 11px;
        font-weight: 700;
        background: var(--surface-alt);
        border: 1px solid var(--border);
        color: var(--text-muted);
      }
      .atm-myday-summary-chip.hot {
        background: rgba(var(--accent-rgb, 255, 107, 61), 0.12);
        border-color: rgba(var(--accent-rgb, 255, 107, 61), 0.3);
        color: var(--accent, #ff6b3d);
      }
      .atm-myday-toggle-btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 28px;
        height: 28px;
        border-radius: 8px;
        border: 1px solid var(--border);
        background: var(--surface-alt);
        color: var(--text-muted);
        cursor: pointer;
        transition: all 0.15s ease;
      }
      .atm-myday-toggle-btn:hover {
        border-color: var(--accent, #ff6b3d);
        color: var(--accent, #ff6b3d);
      }
      .atm-myday-toggle-btn svg {
        transition: transform 0.2s ease;
      }
      .atm-myday-card.collapsed .atm-myday-toggle-btn svg {
        transform: rotate(180deg);
      }
      .atm-myday-grid {
        display: grid;
        grid-template-columns: repeat(4, minmax(0, 1fr));
        gap: 10px;
        margin-top: 12px;
      }
      .atm-myday-card.collapsed .atm-myday-grid {
        display: none;
      }
      @media (max-width: 1120px) {
        .atm-myday-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
      }
      @media (max-width: 620px) {
        .atm-myday-grid { grid-template-columns: 1fr; }
      }
      .atm-md-col {
        padding: 11px 12px;
        border-radius: 13px;
        background: var(--surface-alt);
        border: 1px solid var(--border);
        display: flex;
        flex-direction: column;
        gap: 7px;
        min-width: 0;
      }
      .atm-md-col-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 6px;
      }
      .atm-md-col-label {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        font-size: 11.5px;
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 0.03em;
        color: var(--text-muted);
      }
      .atm-md-col-cnt {
        min-width: 20px;
        height: 20px;
        padding: 0 6px;
        border-radius: 999px;
        font-size: 11px;
        font-weight: 800;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        background: var(--surface);
        border: 1px solid var(--border);
        color: var(--text);
      }
      .atm-md-col-cnt.alert {
        background: rgba(239, 68, 68, 0.14);
        border-color: rgba(239, 68, 68, 0.3);
        color: #ef4444;
      }
      .atm-md-col-cnt.ok {
        background: rgba(16, 185, 129, 0.14);
        border-color: rgba(16, 185, 129, 0.3);
        color: #10b981;
      }
      .atm-md-list {
        display: flex;
        flex-direction: column;
        gap: 5px;
        max-height: 108px;
        overflow-y: auto;
        overflow-x: hidden;
        padding-right: 4px;
        margin-right: -4px;
        overscroll-behavior: contain;
        scrollbar-width: thin;
      }
      .atm-md-list::-webkit-scrollbar {
        width: 4px;
      }
      .atm-md-list::-webkit-scrollbar-thumb {
        background: rgba(148, 163, 184, 0.36);
        border-radius: 999px;
      }
      .atm-md-list::-webkit-scrollbar-thumb:hover {
        background: rgba(var(--accent-rgb, 255, 107, 61), 0.65);
      }
      .atm-md-item {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        width: 100%;
        flex-shrink: 0;
        box-sizing: border-box;
        padding: 6px 8px;
        border-radius: 9px;
        border: 1px solid transparent;
        background: var(--surface);
        color: var(--text);
        font-family: inherit;
        font-size: 12px;
        font-weight: 600;
        text-align: left;
        cursor: pointer;
        transition: border-color 0.14s ease, background-color 0.14s ease, color 0.14s ease;
      }
      .atm-md-item:hover {
        border-color: var(--accent, #ff6b3d);
        color: var(--accent, #ff6b3d);
      }
      .atm-md-item-txt {
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        flex: 1;
      }
      .atm-md-tag {
        flex-shrink: 0;
        padding: 1.5px 6px;
        border-radius: 999px;
        font-size: 10.5px;
        font-weight: 700;
        background: var(--surface-alt);
        color: var(--text-muted);
      }
      .atm-md-tag.today {
        background: rgba(var(--accent-rgb, 255, 107, 61), 0.16);
        color: var(--accent, #ff6b3d);
      }
      .atm-md-tag.danger {
        background: rgba(239, 68, 68, 0.15);
        color: #ef4444;
      }
      .atm-md-tag.warn {
        background: rgba(245, 158, 11, 0.16);
        color: #d97706;
      }
      .atm-md-empty {
        display: flex;
        align-items: center;
        gap: 6px;
        padding: 8px 6px;
        font-size: 12px;
        color: var(--text-muted);
      }
      .atm-md-empty svg {
        color: #10b981;
        flex-shrink: 0;
      }

      /* ===== 3. ПЕРЕКЛЮЧАТЕЛЬ ЗВУКОВ И ПУНКТ ДОСТИЖЕНИЙ В ПРОФИЛЕ ===== */
      .atm-profile-row-btn {
        display: flex;
        align-items: center;
        gap: 10px;
        width: 100%;
      }
      .atm-profile-row-label {
        flex: 1;
        text-align: left;
      }
      .atm-switch-track {
        position: relative;
        width: 34px;
        height: 19px;
        border-radius: 999px;
        background: var(--border);
        flex-shrink: 0;
        transition: background-color 0.2s ease;
      }
      .atm-switch-track::after {
        content: "";
        position: absolute;
        top: 2.5px;
        left: 2.5px;
        width: 14px;
        height: 14px;
        border-radius: 50%;
        background: #ffffff;
        box-shadow: 0 1px 3px rgba(15, 23, 42, 0.25);
        transition: transform 0.2s cubic-bezier(0.22, 1, 0.36, 1);
      }
      .atm-switch-track.on {
        background: var(--accent, #ff6b3d);
      }
      .atm-switch-track.on::after {
        transform: translateX(15px);
      }
      .atm-ach-pill-cnt {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        height: 20px;
        padding: 0 7px;
        border-radius: 999px;
        font-size: 11px;
        font-weight: 800;
        background: rgba(var(--accent-rgb, 255, 107, 61), 0.14);
        color: var(--accent, #ff6b3d);
        flex-shrink: 0;
      }

      /* Блок достижений и звука внутри модалки профиля */
      .atm-profile-inline-card {
        margin-top: 14px;
        padding: 12px 14px;
        border-radius: 14px;
        background: var(--surface-alt);
        border: 1px solid var(--border);
        display: flex;
        flex-direction: column;
        gap: 10px;
      }
      .atm-profile-inline-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        flex-wrap: wrap;
      }
      .atm-profile-inline-title {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        font-size: 12px;
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 0.04em;
        color: var(--text-muted);
      }
      .atm-mini-badges-row {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 6px;
      }
      .atm-mini-badge-chip {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        padding: 4px 10px;
        border-radius: 999px;
        font-size: 11.5px;
        font-weight: 700;
        border: 1px solid var(--border);
        background: var(--surface);
        color: var(--text);
        cursor: pointer;
        transition: border-color 0.15s ease, transform 0.14s ease;
      }
      .atm-mini-badge-chip:hover {
        border-color: var(--accent, #ff6b3d);
        transform: translateY(-1px);
      }
      .atm-mini-badge-chip.locked {
        opacity: 0.52;
        filter: grayscale(0.8);
      }

      /* ===== 4. МОДАЛКА ВИТРИНЫ ДОСТИЖЕНИЙ ===== */
      #atmAchievementsModal .modal-box {
        max-width: 720px;
      }
      .atm-ach-summary {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 14px;
        flex-wrap: wrap;
        padding: 14px 16px;
        border-radius: 14px;
        background: var(--surface-alt);
        border: 1px solid var(--border);
        margin-bottom: 14px;
      }
      .atm-ach-summary-left {
        display: flex;
        align-items: center;
        gap: 13px;
      }
      .atm-ach-grid {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 10px;
      }
      @media (max-width: 640px) {
        .atm-ach-grid { grid-template-columns: 1fr; }
      }
      .atm-ach-card {
        padding: 13px 14px;
        border-radius: 14px;
        background: var(--surface);
        border: 1px solid var(--border);
        display: flex;
        align-items: flex-start;
        gap: 12px;
        transition: border-color 0.16s ease, transform 0.16s ease;
      }
      .atm-ach-card.unlocked {
        background: var(--surface);
        border-color: rgba(var(--accent-rgb, 255, 107, 61), 0.36);
      }
      .atm-ach-card.locked {
        background: var(--surface-alt);
        opacity: 0.82;
      }
      .atm-ach-medal {
        width: 42px;
        height: 42px;
        border-radius: 13px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        border: 1px solid transparent;
      }
      .atm-ach-card.locked .atm-ach-medal {
        background: var(--surface) !important;
        color: var(--text-muted) !important;
        border-color: var(--border) !important;
      }
      .atm-ach-info {
        flex: 1;
        min-width: 0;
      }
      .atm-ach-name-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 6px;
      }
      .atm-ach-name {
        font-size: 13.5px;
        font-weight: 800;
        color: var(--text);
        line-height: 1.25;
      }
      .atm-ach-status {
        font-size: 10.5px;
        font-weight: 700;
        padding: 2px 7px;
        border-radius: 999px;
        white-space: nowrap;
      }
      .atm-ach-status.done {
        background: rgba(16, 185, 129, 0.14);
        color: #059669;
      }
      body.dark .atm-ach-status.done {
        background: rgba(16, 185, 129, 0.2);
        color: #34d399;
      }
      .atm-ach-status.prog {
        background: var(--surface);
        border: 1px solid var(--border);
        color: var(--text-muted);
      }
      .atm-ach-desc {
        font-size: 12px;
        color: var(--text-muted);
        line-height: 1.4;
        margin-top: 4px;
      }
      .atm-ach-bar-wrap {
        margin-top: 8px;
        display: flex;
        align-items: center;
        gap: 8px;
      }
      .atm-ach-bar-track {
        flex: 1;
        height: 6px;
        border-radius: 999px;
        background: var(--surface-alt);
        border: 1px solid var(--border);
        overflow: hidden;
      }
      .atm-ach-card.locked .atm-ach-bar-track {
        background: var(--surface);
      }
      .atm-ach-bar-fill {
        height: 100%;
        border-radius: 999px;
        transition: width 0.35s ease;
      }
      .atm-ach-meta-txt {
        font-size: 11px;
        font-weight: 700;
        color: var(--text-muted);
        white-space: nowrap;
      }

      /* ===== 5. ДИНАМИЧНЫЙ ИНФОРМЕР КУРСА ВАЛЮТ (СВАЙП КАЖДЫЕ 7 СЕК) + КОНВЕРТЕР ===== */
      .atm-fx-pill {
        display: inline-flex;
        align-items: center;
        gap: 7px;
        height: 30px;
        padding: 0 12px 0 11px;
        border-radius: 999px;
        border: 1px solid var(--border);
        background: rgba(255, 255, 255, 0.72);
        backdrop-filter: blur(8px);
        -webkit-backdrop-filter: blur(8px);
        color: var(--text);
        font-family: inherit;
        font-size: 12px;
        font-weight: 600;
        cursor: pointer;
        white-space: nowrap;
        transition: border-color 0.16s ease, background-color 0.16s ease, transform 0.15s ease;
      }
      body.dark .atm-fx-pill {
        background: rgba(30, 35, 48, 0.76);
      }
      .atm-fx-pill:hover {
        border-color: var(--accent, #ff6b3d);
        transform: translateY(-1px);
      }
      .atm-fx-ico {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        color: #10b981;
        flex-shrink: 0;
      }
      .atm-fx-viewport {
        position: relative;
        height: 22px;
        min-width: 172px;
        overflow: hidden;
        display: inline-flex;
        align-items: center;
      }
      .atm-fx-slide {
        position: relative;
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding-right: 3px;
        white-space: nowrap;
        will-change: transform, opacity;
      }
      .atm-fx-slide.enter {
        animation: atmFxSwipeIn 0.44s cubic-bezier(0.22, 1, 0.36, 1) forwards;
      }
      .atm-fx-slide.leave {
        position: absolute;
        top: 0;
        left: 0;
        height: 100%;
        animation: atmFxSwipeOut 0.44s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        pointer-events: none;
      }
      @keyframes atmFxSwipeIn {
        from { transform: translateY(115%); opacity: 0; }
        to   { transform: translateY(0%); opacity: 1; }
      }
      @keyframes atmFxSwipeOut {
        from { transform: translateY(0%); opacity: 1; }
        to   { transform: translateY(-115%); opacity: 0; }
      }
      .atm-fx-code {
        font-weight: 800;
        color: var(--text);
        letter-spacing: 0.01em;
      }
      .atm-fx-val {
        font-weight: 700;
        color: var(--text);
        font-variant-numeric: tabular-nums;
      }
      .atm-fx-diff {
        flex-shrink: 0;
        font-size: 10.5px;
        font-weight: 800;
        line-height: 1.3;
        padding: 1px 6px;
        border-radius: 999px;
        font-variant-numeric: tabular-nums;
      }
      .atm-fx-diff.up {
        background: rgba(16, 185, 129, 0.14);
        color: #059669;
      }
      .atm-fx-diff.down {
        background: rgba(239, 68, 68, 0.14);
        color: #dc2626;
      }
      body.dark .atm-fx-diff.up {
        background: rgba(16, 185, 129, 0.22);
        color: #34d399;
      }
      body.dark .atm-fx-diff.down {
        background: rgba(239, 68, 68, 0.22);
        color: #f87171;
      }
      .atm-fx-popover {
        position: fixed;
        z-index: 1570;
        width: 348px;
        max-width: calc(100vw - 24px);
        padding: 15px 16px;
        border-radius: 16px;
        background: rgba(255, 255, 255, 0.97);
        backdrop-filter: blur(18px) saturate(170%);
        -webkit-backdrop-filter: blur(18px) saturate(170%);
        border: 1px solid var(--border);
        box-shadow: 0 18px 46px rgba(15, 23, 42, 0.2);
        color: var(--text);
        animation: atmPopIn 0.15s ease-out;
      }
      body.dark .atm-fx-popover {
        background: rgba(24, 27, 35, 0.97);
        box-shadow: 0 20px 52px rgba(0, 0, 0, 0.56);
      }
      .atm-fx-conv-box {
        display: flex;
        flex-direction: column;
        gap: 9px;
      }
      .atm-fx-input-group {
        display: flex;
        align-items: center;
        gap: 8px;
      }
      .atm-fx-num-input {
        flex: 1;
        min-width: 0;
        height: 40px;
        padding: 0 12px;
        border-radius: 11px;
        border: 1px solid var(--border);
        background: var(--surface-alt);
        color: var(--text);
        font-family: inherit;
        font-size: 15px;
        font-weight: 800;
        font-variant-numeric: tabular-nums;
        outline: none;
        transition: border-color 0.16s ease, box-shadow 0.16s ease, background-color 0.16s ease;
      }
      .atm-fx-num-input:focus {
        border-color: var(--accent, #ff6b3d);
        background: var(--surface);
        box-shadow: 0 0 0 3px rgba(var(--accent-rgb, 255, 107, 61), 0.14);
      }
      .atm-fx-cur-dd {
        position: relative;
        flex-shrink: 0;
      }
      .atm-fx-cur-trigger {
        display: inline-flex;
        align-items: center;
        justify-content: space-between;
        gap: 6px;
        min-width: 90px;
        height: 40px;
        padding: 0 10px;
        border-radius: 11px;
        border: 1px solid var(--border);
        background: var(--surface-alt);
        color: var(--text);
        font-family: inherit;
        font-size: 13px;
        font-weight: 800;
        cursor: pointer;
        transition: border-color 0.15s ease, color 0.15s ease;
      }
      .atm-fx-cur-trigger:hover,
      .atm-fx-cur-trigger.open {
        border-color: var(--accent, #ff6b3d);
        color: var(--accent, #ff6b3d);
      }
      .atm-fx-cur-menu {
        position: absolute;
        right: 0;
        top: calc(100% + 5px);
        z-index: 40;
        width: 196px;
        max-height: 224px;
        overflow-y: auto;
        padding: 5px;
        border-radius: 12px;
        background: var(--surface);
        border: 1px solid var(--border);
        box-shadow: 0 14px 34px rgba(15, 23, 42, 0.22);
        display: flex;
        flex-direction: column;
        gap: 2px;
      }
      .atm-fx-cur-menu.hidden {
        display: none !important;
      }
      .atm-fx-cur-opt {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        width: 100%;
        padding: 7px 9px;
        border: none;
        border-radius: 8px;
        background: transparent;
        color: var(--text);
        font-family: inherit;
        font-size: 12px;
        font-weight: 600;
        cursor: pointer;
        text-align: left;
      }
      .atm-fx-cur-opt:hover {
        background: var(--surface-alt);
        color: var(--accent, #ff6b3d);
      }
      .atm-fx-cur-opt.active {
        background: rgba(var(--accent-rgb, 255, 107, 61), 0.12);
        color: var(--accent, #ff6b3d);
        font-weight: 800;
      }
      .atm-fx-cur-opt-sub {
        font-size: 10.5px;
        color: var(--text-muted);
        font-weight: 500;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .atm-fx-mid-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
      }
      .atm-fx-presets {
        display: flex;
        align-items: center;
        gap: 4px;
        flex-wrap: wrap;
      }
      .atm-fx-preset-chip {
        height: 24px;
        padding: 0 8px;
        border-radius: 999px;
        border: 1px solid var(--border);
        background: var(--surface-alt);
        color: var(--text-muted);
        font-family: inherit;
        font-size: 11px;
        font-weight: 700;
        cursor: pointer;
        transition: all 0.14s ease;
      }
      .atm-fx-preset-chip:hover {
        border-color: var(--accent, #ff6b3d);
        color: var(--accent, #ff6b3d);
      }
      .atm-fx-swap-btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 30px;
        height: 30px;
        border-radius: 9px;
        border: 1px solid var(--border);
        background: var(--surface-alt);
        color: var(--text);
        cursor: pointer;
        flex-shrink: 0;
        transition: all 0.16s ease;
      }
      .atm-fx-swap-btn:hover {
        border-color: var(--accent, #ff6b3d);
        color: var(--accent, #ff6b3d);
        transform: rotate(180deg);
      }
      .atm-fx-result-box {
        padding: 10px 12px;
        border-radius: 12px;
        background: rgba(16, 185, 129, 0.08);
        border: 1px solid rgba(16, 185, 129, 0.24);
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
      }
      .atm-fx-result-val {
        font-size: 17px;
        font-weight: 800;
        color: var(--text);
        font-variant-numeric: tabular-nums;
        line-height: 1.2;
        word-break: break-word;
      }
      .atm-fx-result-rate {
        font-size: 11px;
        color: var(--text-muted);
        margin-top: 2px;
      }
      .atm-fx-mini-grid {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 6px;
        margin-top: 10px;
        padding-top: 10px;
        border-top: 1px solid var(--border);
      }
      .atm-fx-mini-card {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 6px;
        padding: 6px 8px;
        border-radius: 9px;
        background: var(--surface-alt);
        border: 1px solid var(--border);
        font-size: 11.5px;
        cursor: pointer;
        transition: border-color 0.14s ease;
      }
      .atm-fx-mini-card:hover {
        border-color: var(--accent, #ff6b3d);
      }

      /* ===== 6. БЕГУЩАЯ СТРОКА НОВОСТЕЙ (RSS) + HOVER-ПРЕДПРОСМОТР + МЕНЕДЖЕР RSS ===== */
      .atm-news-ticker-bar {
        position: relative;
        z-index: 2;
        display: flex;
        align-items: center;
        gap: 10px;
        height: 44px;
        padding: 0 10px 0 12px;
        margin-bottom: 14px;
        border-radius: 14px;
        background: var(--surface);
        border: 1px solid var(--border);
      }
      .atm-news-badge {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        height: 26px;
        padding: 0 10px;
        border-radius: 999px;
        background: rgba(var(--accent-rgb, 255, 107, 61), 0.12);
        color: var(--accent, #ff6b3d);
        font-size: 11px;
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 0.04em;
        white-space: nowrap;
        flex-shrink: 0;
      }
      .atm-news-live-dot {
        width: 7px;
        height: 7px;
        border-radius: 50%;
        background: var(--accent, #ff6b3d);
        box-shadow: 0 0 0 3px rgba(var(--accent-rgb, 255, 107, 61), 0.22);
        animation: atmNewsPulse 2s ease-in-out infinite;
      }
      @keyframes atmNewsPulse {
        0%, 100% { opacity: 1; transform: scale(1); }
        50% { opacity: 0.45; transform: scale(0.82); }
      }
      .atm-news-marquee-wrap {
        position: relative;
        flex: 1;
        min-width: 0;
        height: 100%;
        overflow: hidden;
        display: flex;
        align-items: center;
        cursor: grab;
        user-select: none;
        -webkit-user-select: none;
        touch-action: pan-y;
        -webkit-mask-image: linear-gradient(90deg, transparent 0%, #000 3%, #000 97%, transparent 100%);
        mask-image: linear-gradient(90deg, transparent 0%, #000 3%, #000 97%, transparent 100%);
      }
      .atm-news-marquee-wrap.is-dragging,
      .atm-news-marquee-wrap.is-dragging * {
        cursor: grabbing !important;
      }
      .atm-news-track {
        display: inline-flex;
        align-items: center;
        gap: 0;
        white-space: nowrap;
        will-change: transform;
      }
      .atm-news-item {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        padding: 4px 12px;
        margin-right: 12px;
        border-radius: 999px;
        color: var(--text);
        text-decoration: none;
        font-size: 12.5px;
        font-weight: 600;
        cursor: pointer;
        -webkit-user-drag: none;
        transition: background-color 0.14s ease, color 0.14s ease;
      }
      .atm-news-item:hover {
        background: var(--surface-alt);
        color: var(--accent, #ff6b3d);
      }
      .atm-news-src-pill {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        height: 20px;
        padding: 0 7px;
        border-radius: 999px;
        background: var(--surface-alt);
        border: 1px solid var(--border);
        color: var(--text-muted);
        font-size: 10.5px;
        font-weight: 800;
        flex-shrink: 0;
      }
      .atm-news-src-pill.is-tg {
        background: rgba(42, 171, 238, 0.12);
        border-color: rgba(42, 171, 238, 0.34);
        color: #0284c7;
      }
      body.dark .atm-news-src-pill.is-tg {
        background: rgba(42, 171, 238, 0.18);
        border-color: rgba(56, 189, 248, 0.36);
        color: #38bdf8;
      }
      .atm-news-time {
        font-size: 11px;
        font-weight: 600;
        color: var(--text-muted);
        opacity: 0.85;
      }
      .atm-news-sep {
        display: inline-block;
        width: 4px;
        height: 4px;
        border-radius: 50%;
        background: var(--border);
        margin-right: 12px;
        flex-shrink: 0;
      }
      .atm-news-controls {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        flex-shrink: 0;
      }
      .atm-news-ctrl-btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 28px;
        height: 28px;
        border-radius: 8px;
        border: 1px solid var(--border);
        background: var(--surface-alt);
        color: var(--text-muted);
        cursor: pointer;
        transition: border-color 0.15s ease, color 0.15s ease, background-color 0.15s ease;
      }
      .atm-news-ctrl-btn:hover,
      .atm-news-ctrl-btn.active {
        border-color: var(--accent, #ff6b3d);
        color: var(--accent, #ff6b3d);
      }
      .atm-news-ctrl-btn.spinning svg {
        animation: atmNewsSpin 0.85s linear infinite;
      }
      @keyframes atmNewsSpin {
        from { transform: rotate(0deg); }
        to   { transform: rotate(360deg); }
      }

      /* Всплывающее окно предпросмотра статьи при наведении */
      .atm-news-preview-card {
        position: fixed;
        z-index: 1590;
        width: 400px;
        max-width: calc(100vw - 24px);
        border-radius: 16px;
        overflow: hidden;
        background: rgba(255, 255, 255, 0.98);
        backdrop-filter: blur(18px) saturate(170%);
        -webkit-backdrop-filter: blur(18px) saturate(170%);
        border: 1px solid var(--border);
        box-shadow: 0 22px 54px rgba(15, 23, 42, 0.24);
        color: var(--text);
        animation: atmPopIn 0.15s ease-out;
      }
      body.dark .atm-news-preview-card {
        background: rgba(24, 27, 35, 0.98);
        box-shadow: 0 24px 58px rgba(0, 0, 0, 0.62);
      }
      .atm-news-preview-card.hidden {
        display: none !important;
      }
      .atm-np-img-wrap {
        position: relative;
        width: 100%;
        height: 176px;
        background: var(--surface-alt);
        overflow: hidden;
        border-bottom: 1px solid var(--border);
      }
      .atm-np-img-wrap img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
      }
      .atm-np-img-wrap.hidden {
        display: none;
      }
      .atm-np-body {
        padding: 13px 15px 14px;
        display: flex;
        flex-direction: column;
        gap: 8px;
      }
      .atm-np-meta {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        font-size: 11px;
        color: var(--text-muted);
        font-weight: 600;
      }
      .atm-np-title {
        font-size: 14px;
        font-weight: 800;
        line-height: 1.35;
        color: var(--text);
        margin: 0;
      }
      .atm-news-preview-card.is-tg-card {
        width: 432px;
      }
      .atm-np-excerpt {
        font-size: 12.5px;
        line-height: 1.5;
        color: var(--text-muted);
        max-height: 158px;
        overflow-y: auto;
        padding-right: 4px;
        white-space: pre-line;
      }
      .atm-np-excerpt.is-tg-rich {
        font-size: 13px;
        line-height: 1.54;
        color: var(--text);
        max-height: 248px;
        white-space: normal;
        word-break: break-word;
      }
      .atm-np-excerpt.is-tg-rich strong {
        font-weight: 700;
        color: var(--text);
      }
      .atm-np-excerpt.is-tg-rich em {
        font-style: italic;
      }
      .atm-np-excerpt.is-tg-rich u {
        text-decoration: underline;
        text-underline-offset: 2px;
      }
      .atm-np-excerpt.is-tg-rich s {
        text-decoration: line-through;
        opacity: 0.72;
      }
      .atm-np-excerpt.is-tg-rich code {
        font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
        font-size: 11.5px;
        padding: 1px 5px;
        border-radius: 5px;
        background: var(--surface-alt);
        border: 1px solid var(--border);
      }
      .atm-np-excerpt.is-tg-rich pre {
        margin: 8px 0;
        padding: 8px 10px;
        border-radius: 9px;
        background: var(--surface-alt);
        border: 1px solid var(--border);
        overflow-x: auto;
        font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
        font-size: 11.5px;
        line-height: 1.45;
      }
      .atm-tg-quote {
        position: relative;
        margin: 9px 0;
        padding: 9px 26px 9px 12px;
        border-left: 3.5px solid #2AABEE;
        border-radius: 5px 11px 11px 5px;
        background: rgba(42, 171, 238, 0.085);
        color: var(--text);
        font-size: 12.5px;
        line-height: 1.5;
      }
      body.dark .atm-tg-quote {
        background: rgba(42, 171, 238, 0.14);
        border-left-color: #38bdf8;
      }
      .atm-tg-quote::after {
        content: "”";
        position: absolute;
        top: 3px;
        right: 9px;
        font-size: 20px;
        line-height: 1;
        font-weight: 800;
        color: rgba(42, 171, 238, 0.5);
        pointer-events: none;
      }
      .atm-tg-link {
        color: #0284c7;
        font-weight: 600;
        text-decoration: none;
        border-bottom: 1px solid rgba(2, 132, 199, 0.28);
        transition: color 0.14s ease, border-color 0.14s ease;
      }
      .atm-tg-link:hover {
        color: #0369a1;
        border-bottom-color: #0369a1;
      }
      body.dark .atm-tg-link {
        color: #38bdf8;
        border-bottom-color: rgba(56, 189, 248, 0.36);
      }
      .atm-tg-spoiler {
        display: inline;
        padding: 0 4px;
        border-radius: 5px;
        background: rgba(148, 163, 184, 0.28);
        color: transparent;
        text-shadow: 0 0 7px rgba(100, 116, 139, 0.7);
        cursor: pointer;
        user-select: none;
        transition: all 0.18s ease;
      }
      .atm-tg-spoiler.revealed {
        background: rgba(42, 171, 238, 0.1);
        color: inherit;
        text-shadow: none;
        user-select: auto;
      }
      .atm-np-loading {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        font-size: 11.5px;
        color: var(--accent, #ff6b3d);
        font-weight: 600;
      }
      .atm-np-foot {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        padding-top: 8px;
        border-top: 1px solid var(--border);
      }
      .atm-np-open-link {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        height: 32px;
        padding: 0 12px;
        border-radius: 10px;
        background: var(--accent, #ff6b3d);
        color: #ffffff !important;
        text-decoration: none;
        font-size: 12px;
        font-weight: 700;
        transition: opacity 0.15s ease, transform 0.14s ease;
      }
      .atm-np-open-link:hover {
        opacity: 0.92;
        transform: translateY(-1px);
      }
      .atm-np-tg-actions {
        display: flex;
        align-items: center;
        gap: 7px;
        width: 100%;
      }
      .atm-np-tg-copy-btn {
        flex: 1;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
        height: 34px;
        padding: 0 11px;
        border-radius: 10px;
        border: 1px solid rgba(42, 171, 238, 0.38);
        background: rgba(42, 171, 238, 0.1);
        color: #0284c7;
        font-family: inherit;
        font-size: 12px;
        font-weight: 700;
        cursor: pointer;
        white-space: nowrap;
        transition: background-color 0.15s ease, border-color 0.15s ease, color 0.15s ease, transform 0.14s ease;
      }
      body.dark .atm-np-tg-copy-btn {
        background: rgba(42, 171, 238, 0.15);
        border-color: rgba(56, 189, 248, 0.4);
        color: #38bdf8;
      }
      .atm-np-tg-copy-btn:hover {
        background: rgba(42, 171, 238, 0.2);
        border-color: #2AABEE;
        transform: translateY(-1px);
      }
      .atm-np-tg-copy-btn.copied {
        background: rgba(16, 185, 129, 0.16);
        border-color: rgba(16, 185, 129, 0.45);
        color: #059669;
      }
      body.dark .atm-np-tg-copy-btn.copied {
        color: #34d399;
      }
      .atm-np-tg-open-link {
        flex: 1;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
        height: 34px;
        padding: 0 12px;
        border-radius: 10px;
        background: linear-gradient(135deg, #2AABEE 0%, #229ED9 100%);
        color: #ffffff !important;
        text-decoration: none;
        font-size: 12px;
        font-weight: 700;
        white-space: nowrap;
        box-shadow: 0 4px 12px rgba(42, 171, 238, 0.26);
        transition: opacity 0.15s ease, transform 0.14s ease, box-shadow 0.15s ease;
      }
      .atm-np-tg-open-link:hover {
        opacity: 0.94;
        transform: translateY(-1px);
        box-shadow: 0 6px 16px rgba(42, 171, 238, 0.34);
      }
      .atm-rss-tabs {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 6px;
        padding: 4px;
        margin-bottom: 13px;
        border-radius: 12px;
        background: var(--surface-alt);
        border: 1px solid var(--border);
      }
      .atm-rss-tab-btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 7px;
        height: 36px;
        padding: 0 12px;
        border: 1px solid transparent;
        border-radius: 9px;
        background: transparent;
        color: var(--text-muted);
        font-family: inherit;
        font-size: 12.5px;
        font-weight: 700;
        cursor: pointer;
        transition: all 0.16s ease;
      }
      .atm-rss-tab-btn:hover {
        color: var(--text);
      }
      .atm-rss-tab-btn.active {
        background: var(--surface);
        border-color: var(--border);
        color: var(--text);
        box-shadow: 0 2px 8px rgba(15, 23, 42, 0.06);
      }
      .atm-rss-tab-btn.active.is-tg {
        color: #0284c7;
        border-color: rgba(42, 171, 238, 0.36);
      }
      body.dark .atm-rss-tab-btn.active.is-tg {
        color: #38bdf8;
      }
      .atm-rss-tab-cnt {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-width: 20px;
        height: 19px;
        padding: 0 6px;
        border-radius: 999px;
        font-size: 10.5px;
        font-weight: 800;
        background: var(--surface-alt);
        border: 1px solid var(--border);
        color: var(--text-muted);
      }
      .atm-rss-tab-btn.active.is-tg .atm-rss-tab-cnt {
        background: rgba(42, 171, 238, 0.14);
        border-color: rgba(42, 171, 238, 0.32);
        color: #0284c7;
      }
      body.dark .atm-rss-tab-btn.active.is-tg .atm-rss-tab-cnt {
        color: #38bdf8;
      }

      /* Модалка управления RSS-лентами */
      #atmRssManagerModal .modal-box {
        max-width: 680px;
      }
      .atm-rss-speed-box {
        padding: 11px 13px;
        margin-bottom: 14px;
        border-radius: 12px;
        background: var(--surface-alt);
        border: 1px solid var(--border);
        display: flex;
        flex-direction: column;
        gap: 9px;
      }
      .atm-rss-speed-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        flex-wrap: wrap;
      }
      .atm-rss-speed-title {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        font-size: 12px;
        font-weight: 800;
        color: var(--text);
      }
      .atm-rss-speed-val {
        font-size: 11.5px;
        font-weight: 700;
        padding: 2px 8px;
        border-radius: 999px;
        background: rgba(var(--accent-rgb, 255, 107, 61), 0.12);
        color: var(--accent, #ff6b3d);
        font-variant-numeric: tabular-nums;
      }
      .atm-rss-speed-row {
        display: flex;
        align-items: center;
        gap: 10px;
      }
      .atm-rss-speed-slider {
        flex: 1;
        height: 5px;
        accent-color: var(--accent, #ff6b3d);
        cursor: pointer;
      }
      .atm-rss-speed-presets {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 5px;
      }
      .atm-rss-speed-chip {
        height: 26px;
        padding: 0 9px;
        border-radius: 999px;
        border: 1px solid var(--border);
        background: var(--surface);
        color: var(--text-muted);
        font-family: inherit;
        font-size: 11px;
        font-weight: 700;
        cursor: pointer;
        transition: all 0.14s ease;
      }
      .atm-rss-speed-chip:hover {
        border-color: var(--accent, #ff6b3d);
        color: var(--accent, #ff6b3d);
      }
      .atm-rss-speed-chip.active {
        background: var(--accent, #ff6b3d);
        border-color: var(--accent, #ff6b3d);
        color: #ffffff;
      }
      .atm-rss-add-form {
        display: grid;
        grid-template-columns: 165px 1fr auto;
        gap: 8px;
        margin-bottom: 14px;
      }
      @media (max-width: 620px) {
        .atm-rss-add-form { grid-template-columns: 1fr; }
      }
      .atm-rss-input {
        height: 38px;
        padding: 0 12px;
        border-radius: 10px;
        border: 1px solid var(--border);
        background: var(--surface-alt);
        color: var(--text);
        font-family: inherit;
        font-size: 13px;
        outline: none;
        width: 100%;
        box-sizing: border-box;
      }
      .atm-rss-input:focus {
        border-color: var(--accent, #ff6b3d);
        background: var(--surface);
      }
      .atm-rss-list {
        display: flex;
        flex-direction: column;
        gap: 8px;
        max-height: 50vh;
        overflow-y: auto;
      }
      .atm-rss-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        padding: 10px 12px;
        border-radius: 12px;
        background: var(--surface-alt);
        border: 1px solid var(--border);
      }
      .atm-rss-row.disabled {
        opacity: 0.58;
      }
      .atm-rss-row-info {
        flex: 1;
        min-width: 0;
      }
      .atm-rss-row-name {
        font-size: 13px;
        font-weight: 800;
        color: var(--text);
        display: flex;
        align-items: center;
        gap: 7px;
        flex-wrap: wrap;
      }
      .atm-rss-row-url {
        font-size: 11.5px;
        color: var(--text-muted);
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        margin-top: 2px;
      }
      .atm-rss-row-actions {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        flex-shrink: 0;
      }
      .atm-rss-edit-grid {
        display: grid;
        grid-template-columns: 145px 1fr auto auto;
        gap: 6px;
        width: 100%;
        align-items: center;
      }
      @media (max-width: 600px) {
        .atm-rss-edit-grid { grid-template-columns: 1fr; }
      }
    `;
    document.head.appendChild(style);
  }

  // ---------- 2. ОПЦИОНАЛЬНЫЕ МИКРО-ЗВУКИ ИНТЕРФЕЙСА (WEB AUDIO API) ----------
  let _audioCtx = null;
  let _lastSoundAt = 0;

  function isUiSoundsEnabled() {
    try { return localStorage.getItem(SOUND_KEY) === "1"; } catch (_) { return false; }
  }

  function setUiSoundsEnabled(flag) {
    try { localStorage.setItem(SOUND_KEY, flag ? "1" : "0"); } catch (_) {}
  }

  function getAudioCtx() {
    if (_audioCtx) {
      if (_audioCtx.state === "suspended") {
        _audioCtx.resume().catch(() => {});
      }
      return _audioCtx;
    }
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    try {
      _audioCtx = new Ctx();
      return _audioCtx;
    } catch (_) {
      return null;
    }
  }

  function playTone(ctx, { freq = 560, endFreq = null, startOffset = 0, duration = 0.06, gain = 0.04, type = "sine" }) {
    const now = ctx.currentTime + startOffset;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq && endFreq !== freq) {
      osc.frequency.exponentialRampToValueAtTime(endFreq, now + duration);
    }
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(gain, now + Math.min(0.012, duration * 0.3));
    g.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.015);
  }

  window.portalUiSounds = {
    isEnabled: isUiSoundsEnabled,
    play(kind = "tap", force = false) {
      if (!force && !isUiSoundsEnabled()) return;
      const nowMs = Date.now();
      if (!force && (nowMs - _lastSoundAt) < 220) return;
      _lastSoundAt = nowMs;

      const ctx = getAudioCtx();
      if (!ctx) return;
      try {
        if (kind === "save") {
          playTone(ctx, { freq: 520, endFreq: 660, startOffset: 0, duration: 0.055, gain: 0.045, type: "sine" });
          playTone(ctx, { freq: 720, endFreq: 860, startOffset: 0.05, duration: 0.065, gain: 0.038, type: "sine" });
        } else if (kind === "complete") {
          playTone(ctx, { freq: 587.33, startOffset: 0, duration: 0.075, gain: 0.042, type: "triangle" });
          playTone(ctx, { freq: 739.99, startOffset: 0.055, duration: 0.085, gain: 0.04, type: "triangle" });
          playTone(ctx, { freq: 880.0, startOffset: 0.11, duration: 0.12, gain: 0.036, type: "sine" });
        } else if (kind === "message") {
          playTone(ctx, { freq: 660, endFreq: 930, startOffset: 0, duration: 0.085, gain: 0.042, type: "sine" });
        } else if (kind === "badge") {
          playTone(ctx, { freq: 659.25, startOffset: 0, duration: 0.1, gain: 0.04, type: "sine" });
          playTone(ctx, { freq: 880.0, startOffset: 0.075, duration: 0.11, gain: 0.04, type: "sine" });
          playTone(ctx, { freq: 1174.66, startOffset: 0.15, duration: 0.18, gain: 0.035, type: "sine" });
        } else {
          playTone(ctx, { freq: 740, endFreq: 620, startOffset: 0, duration: 0.03, gain: 0.025, type: "sine" });
        }
      } catch (_) {}
    }
  };

  window.togglePortalUiSounds = function(e) {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    const next = !isUiSoundsEnabled();
    setUiSoundsEnabled(next);
    syncProfileAtmosphereControls();
    if (next) {
      window.portalUiSounds.play("save", true);
      if (typeof showToast === "function") {
        showToast(tr("Микро-звуки интерфейса включены", "Interfeys mikro-tovuşlari yoqildi"));
      }
    } else if (typeof showToast === "function") {
      showToast(tr("Микро-звуки интерфейса выключены", "Interfeys mikro-tovuşlari öçirildi"));
    }
  };

  // ---------- 3. ЖИВАЯ ШАПКА ДАШБОРДА + ПОГОДА В САМАРКАНДЕ ----------
  const WEATHER_SVGS = {
    sun: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 12m-4 0a4 4 0 1 0 8 0a4 4 0 1 0 -8 0"/><path d="M3 12h1m8 -9v1m8 8h1m-9 8v1m-6.4 -15.4l.7 .7m12.1 -.7l-.7 .7m0 11.4l.7 .7m-12.1 -.7l-.7 .7"/></svg>`,
    moon: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3c.132 0 .263 0 .393 0a7.5 7.5 0 0 0 7.92 12.446a9 9 0 1 1 -8.313 -12.454z"/></svg>`,
    partly: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 18a4.6 4.4 0 0 1 0 -9a5 4.5 0 0 1 11 2h1a3.5 3.5 0 0 1 0 7h-12"/><path d="M11 4v-1"/><path d="M16 5l.7 -.7"/><path d="M6 5l-.7 -.7"/></svg>`,
    cloud: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6.657 18c-2.572 0 -4.657 -2.007 -4.657 -4.483c0 -2.475 2.085 -4.482 4.657 -4.482c.393 -1.762 1.794 -3.2 3.675 -3.773c1.88 -.572 3.956 -.193 5.444 1c1.488 1.19 2.162 3.007 1.77 4.769h.99c1.913 0 3.464 1.56 3.464 3.486c0 1.927 -1.551 3.487 -3.465 3.487h-11.878"/></svg>`,
    fog: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 16a4.6 4.4 0 0 1 0 -9a5 4.5 0 0 1 11 2h1a3.5 3.5 0 0 1 0 7h-12"/><path d="M5 20l14 0"/></svg>`,
    rain: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 18a4.6 4.4 0 0 1 0 -9a5 4.5 0 0 1 11 2h1a3.5 3.5 0 0 1 0 7"/><path d="M11 13v2m0 3v2m4 -5v2m0 3v2"/></svg>`,
    snow: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 18a4.6 4.4 0 0 1 0 -9a5 4.5 0 0 1 11 2h1a3.5 3.5 0 0 1 0 7"/><path d="M11 15v.01m0 3v.01m0 3v.01m4 -4v.01m0 3v.01"/></svg>`,
    storm: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 18a4.6 4.4 0 0 1 0 -9a5 4.5 0 0 1 11 2h1a3.5 3.5 0 0 1 0 7h-1"/><path d="M13 14l-2 4l3 0l-2 4"/></svg>`,
    umbrella: `<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12a8 8 0 0 1 16 0z"/><path d="M12 12v6a2 2 0 0 0 4 0"/></svg>`
  };

  let _weatherData = null;
  let _weatherFetching = false;

  function getTimeOfDayPhase() {
    const h = new Date().getHours();
    if (h >= 5 && h < 12) return { key: "morning", ru: "Утро", oz: "Tong" };
    if (h >= 12 && h < 17) return { key: "day", ru: "День", oz: "Kunduz" };
    if (h >= 17 && h < 21) return { key: "sunset", ru: "Закат", oz: "Oqşom" };
    return { key: "night", ru: "Ночь", oz: "Tun" };
  }

  function decodeWmoWeather(code, isDay) {
    const c = Number(code);
    if (c === 0) return { icon: isDay ? "sun" : "moon", ru: "Ясно", oz: "Oçiq", wet: false };
    if (c === 1 || c === 2) return { icon: isDay ? "partly" : "cloud", ru: "Малооблачно", oz: "Kam bulutli", wet: false };
    if (c === 3) return { icon: "cloud", ru: "Облачно", oz: "Bulutli", wet: false };
    if (c === 45 || c === 48) return { icon: "fog", ru: "Туман", oz: "Tuman", wet: false };
    if ((c >= 51 && c <= 67) || (c >= 80 && c <= 82)) return { icon: "rain", ru: "Дождь", oz: "Yomğir", wet: true };
    if ((c >= 71 && c <= 77) || c === 85 || c === 86) return { icon: "snow", ru: "Снег", oz: "Qor", wet: true };
    if (c >= 95) return { icon: "storm", ru: "Гроза", oz: "Momaqaldiroq", wet: true };
    return { icon: isDay ? "partly" : "cloud", ru: "Переменно", oz: "Özgaruvçan", wet: false };
  }

  function getWeatherVisitAdvice(w) {
    if (!w) return { short: "", long: tr("Данные погоды обновляются...", "Ob-havo ma’lumoti yangilanmoqda..."), warn: false };
    const info = decodeWmoWeather(w.code, w.isDay);
    if (info.wet) {
      return {
        short: tr("Зонт на обход", "Soyabon oling"),
        long: tr("В Самарканде осадки — на выездной обход съёмных квартир лучше взять зонт.", "Samarqandda yoğingarchilik — ijara xonadonlar obxodiga soyabon olib çiqing."),
        warn: false
      };
    }
    if (w.temp <= 2) {
      return {
        short: tr("Холодно", "Sovuq"),
        long: tr("На улице прохладно — одевайтесь теплее перед вечерним обходом.", "Tashqarida sovuq — keçki obxodga issiqroq kiyining."),
        warn: true
      };
    }
    if (w.temp >= 34) {
      return {
        short: tr("Жарко", "Issiq"),
        long: tr("Высокая температура — планируйте выезды по аренде на утро или вечер и берите воду.", "Harorat yuqori — obxodlarni ertalab yoki keçga rejalang va suv oling."),
        warn: true
      };
    }
    if (w.wind >= 28) {
      return {
        short: tr("Ветрено", "Şamolli"),
        long: tr("Усиление ветра в Самарканде — учитывайте при планировании пеших обходов.", "Samarqandda şamol kuçli — piyoda obxodlarda hisobga oling."),
        warn: true
      };
    }
    return {
      short: "",
      long: tr("Комфортная погода для обхода общежития и съёмных квартир в Самарканде.", "Samarqandda yotoqxona va ijara xonadonlarni örganiş uçun qulay ob-havo."),
      warn: false
    };
  }

  function loadCachedWeather() {
    try {
      const raw = JSON.parse(localStorage.getItem(WEATHER_CACHE_KEY) || "null");
      if (raw && raw.ts && (Date.now() - raw.ts) < 20 * 60 * 1000 && typeof raw.temp === "number") {
        return raw;
      }
    } catch (_) {}
    return null;
  }

  async function fetchSamarkandWeather(force = false) {
    if (_weatherFetching) return;
    if (!force) {
      const cached = loadCachedWeather();
      if (cached) {
        _weatherData = cached;
        renderSamarkandWeatherPill();
        return;
      }
    }
    _weatherFetching = true;
    try {
      const url = `https://api.open-meteo.com/v1/forecast?latitude=${SAMARKAND_LAT}&longitude=${SAMARKAND_LON}&current=temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,wind_speed_10m,is_day&timezone=Asia%2FTashkent`;
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 8000);
      const res = await fetch(url, { signal: ctrl.signal });
      clearTimeout(timer);
      if (res.ok) {
        const json = await res.json();
        const cur = json && json.current;
        if (cur && typeof cur.temperature_2m === "number") {
          _weatherData = {
            temp: Math.round(cur.temperature_2m),
            feels: Math.round(cur.apparent_temperature ?? cur.temperature_2m),
            humidity: Math.round(cur.relative_humidity_2m ?? 0),
            wind: Math.round(cur.wind_speed_10m ?? 0),
            code: Number(cur.weather_code ?? 0),
            isDay: cur.is_day === 1,
            ts: Date.now()
          };
          try { localStorage.setItem(WEATHER_CACHE_KEY, JSON.stringify(_weatherData)); } catch (_) {}
        }
      }
    } catch (_) {
      // Тихий фолбэк без ошибок в интерфейсе
    } finally {
      _weatherFetching = false;
      renderSamarkandWeatherPill();
      const pop = document.getElementById("atmWeatherPopover");
      if (pop && !pop.classList.contains("hidden")) {
        renderWeatherPopoverBody(pop);
      }
    }
  }

  function closeWeatherPopover() {
    const pop = document.getElementById("atmWeatherPopover");
    if (pop) pop.classList.add("hidden");
  }

  function renderWeatherPopoverBody(pop) {
    const phase = getTimeOfDayPhase();
    const w = _weatherData;
    const info = w ? decodeWmoWeather(w.code, w.isDay) : { icon: "partly", ru: "Обновляется...", oz: "Yangilanmoqda...", wet: false };
    const advice = getWeatherVisitAdvice(w);
    const tempTxt = w ? `${w.temp > 0 ? "+" : ""}${w.temp}°C` : "—";
    const feelsTxt = w ? `${w.feels > 0 ? "+" : ""}${w.feels}°` : "—";
    const updTime = w && w.ts ? new Date(w.ts).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) : "—";

    pop.innerHTML = `
      <div class="atm-wp-head">
        <div>
          <div style="font-size:13px; font-weight:800;">${tr("Самарканд, Узбекистан", "Samarqand, Özbekiston")}</div>
          <div style="font-size:11px; color:var(--text-muted);">${tr(phase.ru, phase.oz)} • ${tr("обновлено в", "yangilandi")}: ${updTime}</div>
        </div>
        <button type="button" class="atm-myday-toggle-btn" id="atmWeatherRefreshBtn" title="${tr("Обновить погоду", "Ob-havoni yangilaş")}">
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><path d="M20 11a8.1 8.1 0 0 0 -15.5 -2m-.5 -4v4h4"/><path d="M4 13a8.1 8.1 0 0 0 15.5 2m.5 4v-4h-4"/></svg>
        </button>
      </div>
      <div class="atm-wp-main">
        <div class="atm-wp-big-ico">${(WEATHER_SVGS[info.icon] || WEATHER_SVGS.partly).replace('width="16" height="16"', 'width="24" height="24"')}</div>
        <div>
          <div class="atm-wp-big-temp">${tempTxt}</div>
          <div class="atm-wp-desc">${tr(info.ru, info.oz)}</div>
        </div>
      </div>
      <div class="atm-wp-grid">
        <div class="atm-wp-cell">
          <div class="atm-wp-cell-lbl">${tr("Ощущается", "His etiladi")}</div>
          <div class="atm-wp-cell-val">${feelsTxt}</div>
        </div>
        <div class="atm-wp-cell">
          <div class="atm-wp-cell-lbl">${tr("Влажность", "Namlik")}</div>
          <div class="atm-wp-cell-val">${w ? `${w.humidity}%` : "—"}</div>
        </div>
        <div class="atm-wp-cell">
          <div class="atm-wp-cell-lbl">${tr("Ветер", "Şamol")}</div>
          <div class="atm-wp-cell-val">${w ? `${w.wind} ${tr("км/ч", "km/s")}` : "—"}</div>
        </div>
      </div>
      <div class="atm-wp-tip">
        <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 11a3 3 0 1 0 6 0a3 3 0 0 0 -6 0"/><path d="M17.657 16.657l-4.243 4.243a2 2 0 0 1 -2.827 0l-4.244 -4.243a8 8 0 1 1 11.314 0z"/></svg>
        <span>${esc(advice.long)}</span>
      </div>
    `;

    const refBtn = document.getElementById("atmWeatherRefreshBtn");
    if (refBtn) {
      refBtn.onclick = (e) => {
        e.stopPropagation();
        window.portalUiSounds.play("tap");
        fetchSamarkandWeather(true);
      };
    }
  }

  function toggleWeatherPopover(anchorEl) {
    closeYtSearchPopover();
    closeYtMoreMenu();
    let pop = document.getElementById("atmWeatherPopover");
    if (!pop) {
      pop = document.createElement("div");
      pop.id = "atmWeatherPopover";
      pop.className = "atm-weather-popover hidden";
      pop.addEventListener("click", (e) => e.stopPropagation());
      document.body.appendChild(pop);
      document.addEventListener("click", (e) => {
        if (!e.target.closest("#atmWeatherPopover") && !e.target.closest("#dashSamarkandWeatherPill")) {
          closeWeatherPopover();
        }
      });
      window.addEventListener("scroll", (e) => {
        if (e.target && e.target !== document && e.target !== window && pop.contains(e.target)) return;
        closeWeatherPopover();
      }, true);
      window.addEventListener("resize", closeWeatherPopover);
      document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeWeatherPopover(); });
    }

    if (!pop.classList.contains("hidden")) {
      closeWeatherPopover();
      return;
    }

    renderWeatherPopoverBody(pop);
    pop.classList.remove("hidden");

    const r = anchorEl.getBoundingClientRect();
    const pw = pop.offsetWidth || 300;
    const ph = pop.offsetHeight || 220;
    let left = r.left;
    if (left + pw + 12 > window.innerWidth) left = Math.max(12, window.innerWidth - pw - 12);
    let top = r.bottom + 8;
    if (top + ph + 12 > window.innerHeight && r.top - ph - 8 > 12) top = r.top - ph - 8;
    pop.style.left = `${Math.round(left)}px`;
    pop.style.top = `${Math.round(top)}px`;
  }

  function renderSamarkandWeatherPill() {
    const dash = document.getElementById("view-dashboard");
    if (!dash) return;
    const head = dash.querySelector(".page-header, .dash-header, .section-header");
    if (!head) return;

    // Применяем живую ауру времени суток к шапке дашборда
    const phase = getTimeOfDayPhase();
    head.classList.add("atm-living-header");
    head.classList.remove("atm-phase-morning", "atm-phase-day", "atm-phase-sunset", "atm-phase-night");
    head.classList.add(`atm-phase-${phase.key}`);

    // Находим левый блок с приветствием
    const titleBlock = head.firstElementChild;
    if (!titleBlock) return;

    let metaRow = head.querySelector(".atm-greeting-meta-row");
    if (!metaRow) {
      metaRow = document.createElement("div");
      metaRow.className = "atm-greeting-meta-row";
      titleBlock.appendChild(metaRow);
    }

    let pill = document.getElementById("dashSamarkandWeatherPill");
    if (!pill) {
      pill = document.createElement("button");
      pill.type = "button";
      pill.id = "dashSamarkandWeatherPill";
      pill.className = "atm-weather-pill";
      pill.addEventListener("click", (e) => {
        e.stopPropagation();
        window.portalUiSounds.play("tap");
        toggleWeatherPopover(pill);
      });
      metaRow.appendChild(pill);
    }

    const w = _weatherData;
    const info = w ? decodeWmoWeather(w.code, w.isDay) : { icon: phase.key === "night" ? "moon" : "partly", ru: "Самарканд", oz: "Samarqand", wet: false };
    const advice = getWeatherVisitAdvice(w);
    const tempHtml = w ? `<span class="atm-weather-temp">${w.temp > 0 ? "+" : ""}${w.temp}°</span>` : `<span class="atm-weather-temp">...</span>`;
    const condHtml = w ? `<span class="atm-weather-sep">•</span><span>${esc(tr(info.ru, info.oz))}</span>` : "";
    const alertHtml = advice.short
      ? `<span class="atm-weather-alert ${advice.warn ? "warn" : ""}">${info.wet ? WEATHER_SVGS.umbrella : ""}<span>${esc(advice.short)}</span></span>`
      : "";

    pill.innerHTML = `
      <span class="atm-weather-ico">${WEATHER_SVGS[info.icon] || WEATHER_SVGS.partly}</span>
      ${tempHtml}
      <span class="atm-weather-city">${tr("Самарканд", "Samarqand")}</span>
      ${condHtml}
      ${alertHtml}
    `;
    pill.setAttribute(
      pill.hasAttribute("data-smart-title") ? "data-smart-title" : "title",
      tr("Погода в Самарканде — нажмите для подробностей", "Samarqand ob-havosi — batafsil köriş uçun bosing")
    );
  }

  // ---------- 4. МИНИ-ЛЕНТА «МОЙ ДЕНЬ» НА ДАШБОРДЕ ----------
  function formatTodayPretty() {
    const d = new Date();
    if (isOzLang()) {
      const daysOz = ["Yakşanba", "Duşanba", "Seşanba", "Çorşanba", "Payşanba", "Juma", "Şanba"];
      const monthsOz = ["yanvar", "fevral", "mart", "aprel", "may", "iyun", "iyul", "avgust", "sentyabr", "oktyabr", "noyabr", "dekabr"];
      return `${daysOz[d.getDay()]}, ${d.getDate()}-${monthsOz[d.getMonth()]}`;
    }
    const daysRu = ["Воскресенье", "Понедельник", "Вторник", "Среда", "Четверг", "Пятница", "Суббота"];
    const monthsRu = ["января", "февраля", "марта", "апреля", "мая", "июня", "июля", "августа", "сентября", "октября", "ноября", "декабря"];
    return `${daysRu[d.getDay()]}, ${d.getDate()} ${monthsRu[d.getMonth()]}`;
  }

  function collectMyDayData() {
    const me = getMe();
    const st = getState();
    const students = getScopedStudents();

    // 1. Ближайшие дни рождения (0..7 дней)
    const birthdays = [];
    students.forEach(s => {
      if (!s || !s.birthDate) return;
      const days = getDaysUntilBirthdaySafe(s.birthDate);
      if (days !== null && days >= 0 && days <= 7) {
        birthdays.push({ id: s.id, name: s.name || "—", sub: s.group || "", days, kind: "student" });
      }
    });
    (st.users || []).forEach(u => {
      if (!u || !u.birthDate) return;
      const days = getDaysUntilBirthdaySafe(u.birthDate);
      if (days !== null && days >= 0 && days <= 7) {
        birthdays.push({ id: u.id, name: u.name || "—", sub: tr("Коллега", "Hamkasb"), days, kind: "user" });
      }
    });
    birthdays.sort((a, b) => a.days - b.days);

    // 2. Дедлайны активных заданий
    let activeTasks = [];
    try {
      if (typeof getMyActiveAssignedTasks === "function") {
        activeTasks = getMyActiveAssignedTasks() || [];
      }
    } catch (_) {}
    const tasks = activeTasks.map(tk => {
      const rawD = tk.deadline || tk.dueDate || tk.date || "";
      const parsed = parseDateSafe(rawD);
      const diff = parsed ? daysBetweenDates(parsed) : 999;
      return {
        id: tk.id || "",
        title: tk.title || tk.text || tk.description || tr("Задание", "Vazifa"),
        diff,
        dateLabel: rawD ? String(rawD).slice(0, 10) : ""
      };
    }).sort((a, b) => a.diff - b.diff);

    // 3. Обходы жилья (комнаты и аренда без проверки >= 14 дней или без единой проверки)
    const nowMs = Date.now();
    const dormLogs = Array.isArray(st.dormLogs) ? st.dormLogs : [];
    const rentLogs = Array.isArray(st.rentLogs) ? st.rentLogs : [];

    const roomLastMap = new Map();
    dormLogs.forEach(log => {
      const r = String(log && log.room || "").trim();
      if (!r) return;
      const ts = getLatestEntryTimestamp(log);
      if (ts > (roomLastMap.get(r) || 0)) roomLastMap.set(r, ts);
    });

    const rentIdx = buildRentLastVisitIndex(rentLogs);

    const pendingRounds = [];
    const dormRooms = [...new Set(students.filter(s => s.housingType === "dorm" && String(s.room || "").trim()).map(s => String(s.room).trim()))];
    dormRooms.forEach(room => {
      if (isDormRoomGoodSafe(room, dormLogs)) return;
      const lastTs = roomLastMap.get(room) || 0;
      const daysAgo = lastTs ? Math.floor((nowMs - lastTs) / 86400000) : 999;
      if (daysAgo >= 14) {
        pendingRounds.push({
          kind: "dorm",
          label: `${tr("Комн. №", "Xona №")} ${room}`,
          daysAgo
        });
      }
    });

    const seenSharedAptIds = new Set();
    students.filter(s => s.housingType === "rent").forEach(s => {
      if (isStudentRentGoodSafe(s, rentLogs)) return;
      const lastTs = Math.max(rentIdx.byId.get(s.id) || 0, rentIdx.byName.get(normSimpleName(s.name)) || 0);
      const daysAgo = lastTs ? Math.floor((nowMs - lastTs) / 86400000) : 999;
      if (daysAgo >= 14) {
        const sharedApt = rentIdx.aptByStudentId.get(s.id);
        if (sharedApt && sharedApt.logId) {
          if (seenSharedAptIds.has(sharedApt.logId)) return;
          seenSharedAptIds.add(sharedApt.logId);
          const aptLabel = sharedApt.address
            ? (sharedApt.address.length > 32 ? sharedApt.address.slice(0, 30) + "…" : sharedApt.address)
            : String(s.name || "—").split(" ").slice(0, 2).join(" ");
          pendingRounds.push({
            kind: "rent",
            label: `${tr("Аренда", "Ijara")}: ${aptLabel} (${sharedApt.count})`,
            daysAgo
          });
        } else {
          const shortName = String(s.name || "—").split(" ").slice(0, 2).join(" ");
          pendingRounds.push({
            kind: "rent",
            label: `${tr("Аренда", "Ijara")}: ${shortName}`,
            daysAgo
          });
        }
      }
    });
    pendingRounds.sort((a, b) => b.daysAgo - a.daysAgo);

    // 4. Непрочитанные сообщения и уведомления
    const unread = getUnreadMessagesSummary();

    return { birthdays, tasks, pendingRounds, unread };
  }

  window.toggleMyDayCollapsed = function() {
    const card = document.getElementById("atmMyDaySection");
    if (!card) return;
    const willCollapse = !card.classList.contains("collapsed");
    card.classList.toggle("collapsed", willCollapse);
    try { localStorage.setItem(MYDAY_COLLAPSED_KEY, willCollapse ? "1" : "0"); } catch (_) {}
    window.portalUiSounds.play("tap");
  };

  window.renderMyDayDashboardWidget = function() {
    const me = getMe();
    const dash = document.getElementById("view-dashboard");
    if (!me || !dash) return;

    const head = dash.querySelector(".page-header, .dash-header, .section-header");
    let card = document.getElementById("atmMyDaySection");
    if (!card) {
      card = document.createElement("section");
      card.id = "atmMyDaySection";
      card.className = "atm-myday-card";
      const newsBar = document.getElementById("atmNewsTickerBar");
      if (newsBar && newsBar.parentElement) {
        newsBar.insertAdjacentElement("afterend", card);
      } else if (head && head.parentElement) {
        head.insertAdjacentElement("afterend", card);
      } else {
        dash.insertBefore(card, dash.firstChild);
      }
    }

    let isCollapsed = false;
    try { isCollapsed = localStorage.getItem(MYDAY_COLLAPSED_KEY) === "1"; } catch (_) {}
    card.classList.toggle("collapsed", isCollapsed);

    const d = collectMyDayData();
    const totalUnreadAll = d.unread.totalMsgs + d.unread.totalNotifs;
    const okIcon = `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M5 12l5 5l10 -10"/></svg>`;

    const bdayRows = d.birthdays.length
      ? d.birthdays.map(b => {
          const tagCls = b.days === 0 ? "today" : "";
          const tagTxt = b.days === 0
            ? tr("Сегодня", "Bugun")
            : (b.days === 1 ? tr("Завтра", "Ertaga") : `${b.days} ${tr("дн.", "kun")}`);
          const onClickAttr = b.kind === "student"
            ? `onclick="if(typeof openStudentModal==='function') openStudentModal('${esc(b.id)}')"`
            : "";
          return `
            <button type="button" class="atm-md-item" ${onClickAttr}>
              <span class="atm-md-item-txt">${esc(b.name)}</span>
              <span class="atm-md-tag ${tagCls}">${tagTxt}</span>
            </button>
          `;
        }).join("")
      : `<div class="atm-md-empty">${okIcon}<span>${tr("В ближайшие 7 дней нет", "Yaqin 7 kunda yöq")}</span></div>`;

    const taskRows = d.tasks.length
      ? d.tasks.map(tk => {
          let tagCls = "";
          let tagTxt = tk.dateLabel || tr("Активно", "Faol");
          if (tk.diff < 0) { tagCls = "danger"; tagTxt = tr("Просрочено", "Keçikkan"); }
          else if (tk.diff === 0) { tagCls = "today"; tagTxt = tr("Сегодня", "Bugun"); }
          else if (tk.diff === 1) { tagCls = "warn"; tagTxt = tr("Завтра", "Ertaga"); }
          return `
            <button type="button" class="atm-md-item" onclick="window.__atmOpenChat('tasks')">
              <span class="atm-md-item-txt">${esc(tk.title)}</span>
              <span class="atm-md-tag ${tagCls}">${esc(tagTxt)}</span>
            </button>
          `;
        }).join("")
      : `<div class="atm-md-empty">${okIcon}<span>${tr("Активных заданий нет", "Faol vazifalar yöq")}</span></div>`;

    const roundRows = d.pendingRounds.length
      ? d.pendingRounds.map(r => {
          const tagCls = r.daysAgo >= 30 ? "danger" : "warn";
          const tagTxt = r.daysAgo >= 900
            ? tr("Не проверен", "Tekşirilmagan")
            : `${r.daysAgo} ${tr("дн.", "kun")}`;
          return `
            <button type="button" class="atm-md-item" onclick="window.__atmGoDiary('${r.kind}')">
              <span class="atm-md-item-txt">${esc(r.label)}</span>
              <span class="atm-md-tag ${tagCls}">${tagTxt}</span>
            </button>
          `;
        }).join("")
      : `<div class="atm-md-empty">${okIcon}<span>${tr("Все обходы актуальны", "Barça obxodlar dolzarb")}</span></div>`;

    let msgRows = "";
    if (d.unread.chats.length) {
      msgRows = d.unread.chats.map(c => `
        <button type="button" class="atm-md-item" onclick="window.__atmOpenChat('${esc(c.id)}')">
          <span class="atm-md-item-txt">${esc(c.name)}</span>
          <span class="atm-md-tag today">+${c.count}</span>
        </button>
      `).join("");
    } else if (d.unread.notifs.length) {
      msgRows = `
        <button type="button" class="atm-md-item" onclick="window.__atmOpenChat('tasks')">
          <span class="atm-md-item-txt">${tr("Новые уведомления портала", "Yangi portal bildirişnomalari")}</span>
          <span class="atm-md-tag today">+${d.unread.notifs.length}</span>
        </button>
      `;
    } else {
      msgRows = `<div class="atm-md-empty">${okIcon}<span>${tr("Всё прочитано", "Barçasi öqilgan")}</span></div>`;
    }

    const totalAttention = d.tasks.length + d.pendingRounds.length + totalUnreadAll;

    card.innerHTML = `
      <div class="atm-myday-head">
        <div class="atm-myday-title-group">
          <span class="atm-myday-ico">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5m0 2a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2z"/><path d="M16 3l0 4"/><path d="M8 3l0 4"/><path d="M4 11l16 0"/><path d="M8 15h2v2h-2z"/></svg>
          </span>
          <span class="atm-myday-title">${tr("Мой день", "Mening kunim")}</span>
          <span class="atm-myday-date">• ${esc(formatTodayPretty())}</span>
        </div>
        <div class="atm-myday-head-right">
          ${d.birthdays.length ? `<span class="atm-myday-summary-chip ${d.birthdays.some(b => b.days === 0) ? "hot" : ""}">${tr("ДР", "TK")}: ${d.birthdays.length}</span>` : ""}
          ${d.tasks.length ? `<span class="atm-myday-summary-chip hot">${tr("Задачи", "Vazifalar")}: ${d.tasks.length}</span>` : ""}
          ${d.pendingRounds.length ? `<span class="atm-myday-summary-chip">${tr("Обходы", "Obxodlar")}: ${d.pendingRounds.length}</span>` : ""}
          ${totalUnreadAll ? `<span class="atm-myday-summary-chip hot">${tr("Чат", "Çat")}: +${totalUnreadAll}</span>` : ""}
          ${totalAttention === 0 && d.birthdays.length === 0 ? `<span class="atm-myday-summary-chip">${tr("Спокойный день", "Tinch kun")}</span>` : ""}
          <button type="button" class="atm-myday-toggle-btn" onclick="toggleMyDayCollapsed()" title="${tr("Свернуть / развернуть", "Yiğish / oçiş")}">
            <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M6 15l6 -6l6 6"/></svg>
          </button>
        </div>
      </div>

      <div class="atm-myday-grid">
        <div class="atm-md-col">
          <div class="atm-md-col-head">
            <span class="atm-md-col-label">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 8m0 1a1 1 0 0 1 1 -1h16a1 1 0 0 1 1 1v2a1 1 0 0 1 -1 1h-16a1 1 0 0 1 -1 -1z"/><path d="M12 8l0 13"/><path d="M19 12v7a2 2 0 0 1 -2 2h-10a2 2 0 0 1 -2 -2v-7"/><path d="M7.5 8a2.5 2.5 0 0 1 0 -5a4.8 8 0 0 1 4.5 5a4.8 8 0 0 1 4.5 -5a2.5 2.5 0 0 1 0 5"/></svg>
              <span>${tr("Дни рождения", "Tuğilgan kunlar")}</span>
            </span>
            <span class="atm-md-col-cnt ${d.birthdays.length ? "" : "ok"}">${d.birthdays.length}</span>
          </div>
          <div class="atm-md-list">${bdayRows}</div>
        </div>

        <div class="atm-md-col">
          <div class="atm-md-col-head">
            <span class="atm-md-col-label">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 5h-2a2 2 0 0 0 -2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-12a2 2 0 0 0 -2 -2h-2"/><path d="M9 3m0 2a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2v0a2 2 0 0 1 -2 2h-2a2 2 0 0 1 -2 -2z"/><path d="M9 12l2 2l4 -4"/></svg>
              <span>${tr("Дедлайны заданий", "Vazifa muddatlari")}</span>
            </span>
            <span class="atm-md-col-cnt ${d.tasks.some(x => x.diff <= 0) ? "alert" : (d.tasks.length ? "" : "ok")}">${d.tasks.length}</span>
          </div>
          <div class="atm-md-list">${taskRows}</div>
        </div>

        <div class="atm-md-col">
          <div class="atm-md-col-head">
            <span class="atm-md-col-label">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12l-2 0l9 -9l9 9l-2 0"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-7"/><path d="M9 21v-6a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2v6"/></svg>
              <span>${tr("Обходы жилья", "Turar joy obxodi")}</span>
            </span>
            <span class="atm-md-col-cnt ${d.pendingRounds.length ? "alert" : "ok"}">${d.pendingRounds.length}</span>
          </div>
          <div class="atm-md-list">${roundRows}</div>
        </div>

        <div class="atm-md-col">
          <div class="atm-md-col-head">
            <span class="atm-md-col-label">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M8 9h8"/><path d="M8 13h6"/><path d="M18 4a3 3 0 0 1 3 3v8a3 3 0 0 1 -3 3h-5l-5 3v-3h-2a3 3 0 0 1 -3 -3v-8a3 3 0 0 1 3 -3h12z"/></svg>
              <span>${tr("Непрочитанные", "Öqilmagan xabarlar")}</span>
            </span>
            <span class="atm-md-col-cnt ${totalUnreadAll ? "alert" : "ok"}">${totalUnreadAll}</span>
          </div>
          <div class="atm-md-list">${msgRows}</div>
        </div>
      </div>
    `;
  };

  window.__atmOpenChat = function(tabId) {
    window.portalUiSounds.play("tap");
    openChatDrawerTabSafe(tabId);
  };

  window.__atmGoDiary = function(subtab) {
    window.portalUiSounds.play("tap");
    navigateToDiarySubtabSafe(subtab);
  };

  // ---------- 5. ТИХАЯ ГЕЙМИФИКАЦИЯ И БЕЙДЖИ ДОСТИЖЕНИЙ В ПРОФИЛЕ ----------
  const BADGE_ICONS = {
    shieldCheck: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a12 12 0 0 0 8.5 3a12 12 0 0 1 -8.5 15a12 12 0 0 1 -8.5 -15a12 12 0 0 0 8.5 -3"/><path d="M9 12l2 2l4 -4"/></svg>`,
    mapPin: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11a3 3 0 1 0 6 0a3 3 0 0 0 -6 0"/><path d="M17.657 16.657l-4.243 4.243a2 2 0 0 1 -2.827 0l-4.244 -4.243a8 8 0 1 1 11.314 0z"/></svg>`,
    moonStars: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3c.132 0 .263 0 .393 0a7.5 7.5 0 0 0 7.92 12.446a9 9 0 1 1 -8.313 -12.454z"/><path d="M17 4a2 2 0 0 0 2 2a2 2 0 0 0 -2 2a2 2 0 0 0 -2 -2a2 2 0 0 0 2 -2"/><path d="M19 11h2m-1 -1v2"/></svg>`,
    calendarCheck: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11.5 21h-5.5a2 2 0 0 1 -2 -2v-12a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v6"/><path d="M16 3v4"/><path d="M8 3v4"/><path d="M4 11h16"/><path d="M15 19l2 2l4 -4"/></svg>`,
    brandTg: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 10l-4 4l6 6l4 -16l-18 7l4 2l2 6l3 -4"/></svg>`,
    compass: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 16l2 -6l6 -2l-2 6l-6 2"/><path d="M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0"/></svg>`,
    award: `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round"><path d="M12 9m-6 0a6 6 0 1 0 12 0a6 6 0 1 0 -12 0"/><path d="M12 15l3.4 5.89l1.598 -3.233l3.598 .232l-3.4 -5.889"/><path d="M6.802 12l-3.4 5.89l3.598 -.233l1.598 3.232l3.4 -5.889"/></svg>`,
    volumeOn: `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round"><path d="M15 8a5 5 0 0 1 0 8"/><path d="M17.7 5a9 9 0 0 1 0 14"/><path d="M6 15h-2a1 1 0 0 1 -1 -1v-4a1 1 0 0 1 1 -1h2l3.5 -4.5a.8 .8 0 0 1 1.5 .5v14a.8 .8 0 0 1 -1.5 .5l-3.5 -4.5"/></svg>`,
    volumeOff: `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round"><path d="M15 8a5 5 0 0 1 1.912 4.934m-1.377 2.602a5 5 0 0 1 -.535 .464"/><path d="M17.7 5a9 9 0 0 1 2.362 11.086m-1.676 2.299a9 9 0 0 1 -.686 .615"/><path d="M9.069 5.054l.431 -.554a.8 .8 0 0 1 1.5 .5v2m0 4v8a.8 .8 0 0 1 -1.5 .5l-3.5 -4.5h-2a1 1 0 0 1 -1 -1v-4a1 1 0 0 1 1 -1h2l1.294 -1.664"/><path d="M3 3l18 18"/></svg>`
  };

  let _announcedBadgesThisSession = new Set();

  function loadStoredBadgeMeta(userId) {
    if (!userId) return {};
    try {
      return JSON.parse(localStorage.getItem(BADGES_KEY_PREFIX + userId) || "{}") || {};
    } catch (_) {
      return {};
    }
  }

  function saveStoredBadgeMeta(userId, meta) {
    if (!userId) return;
    try {
      localStorage.setItem(BADGES_KEY_PREFIX + userId, JSON.stringify(meta));
    } catch (_) {}
  }

  function computeUserAchievements(silent = true) {
    const me = getMe();
    const st = getState();
    const students = getScopedStudents();
    const stored = me ? loadStoredBadgeMeta(me.id) : {};
    const todayIso = new Date().toISOString().slice(0, 10);

    // 1. 100% Data Health в группе
    const byGroup = new Map();
    students.forEach(s => {
      const g = String(s && s.group || "").trim();
      if (!g) return;
      if (!byGroup.has(g)) byGroup.set(g, []);
      byGroup.get(g).push(s);
    });
    let bestGrpName = "";
    let bestGrpPct = 0;
    let perfectGroups = [];
    byGroup.forEach((arr, gName) => {
      if (!arr.length) return;
      const fullCnt = arr.filter(isStudentFull).length;
      const pct = Math.round((fullCnt / arr.length) * 100);
      if (pct === 100) perfectGroups.push(gName);
      if (pct > bestGrpPct || (pct === bestGrpPct && arr.length > (byGroup.get(bestGrpName)?.length || 0))) {
        bestGrpPct = pct;
        bestGrpName = gName;
      }
    });
    const b1Unlocked = perfectGroups.length > 0;
    const b1Meta = b1Unlocked
      ? `${tr("Группы", "Guruhlar")}: ${perfectGroups.slice(0, 2).join(", ")}${perfectGroups.length > 2 ? ` +${perfectGroups.length - 2}` : ""}`
      : (bestGrpName ? `${bestGrpName}: ${bestGrpPct}%` : "0%");

    // 2. Картограф Самарканда (все съёмные квартиры на карте)
    const rentStudents = students.filter(s => s.housingType === "rent");
    const rentWithGeo = rentStudents.filter(hasStudentRentCoords).length;
    const b2Pct = rentStudents.length ? Math.round((rentWithGeo / rentStudents.length) * 100) : 0;
    const b2Unlocked = rentStudents.length > 0 && rentWithGeo === rentStudents.length;
    const b2Meta = rentStudents.length
      ? `${rentWithGeo} / ${rentStudents.length} ${tr("кв. на карте", "xonadon xaritada")}`
      : tr("Нет студентов в аренде", "Ijaradagi talabalar yöq");

    // 3. Ночной страж (активность после полуночи 00:00 – 04:59)
    const curHour = new Date().getHours();
    const isNightNow = curHour >= 0 && curHour < 5;
    const b3Unlocked = Boolean(stored.night_watch) || isNightNow;
    const b3Meta = b3Unlocked
      ? tr("Зафиксирована ночная смена", "Tungi faollik qayd etildi")
      : tr("Зайдите после 00:00", "00:00 dan keyin kiring");

    // 4. 30 дней без просроченных обходов
    const nowMs = Date.now();
    const dormLogs = Array.isArray(st.dormLogs) ? st.dormLogs : [];
    const rentLogs = Array.isArray(st.rentLogs) ? st.rentLogs : [];
    const roomLast = new Map();
    dormLogs.forEach(l => {
      const r = String(l && l.room || "").trim();
      if (!r) return;
      const ts = getLatestEntryTimestamp(l);
      if (ts > (roomLast.get(r) || 0)) roomLast.set(r, ts);
    });
    const rentIdx = buildRentLastVisitIndex(rentLogs);
    const dormRooms = [...new Set(students.filter(s => s.housingType === "dorm" && String(s.room || "").trim()).map(s => String(s.room).trim()))];
    let totalHousingTargets = dormRooms.length + rentStudents.length;
    let freshHousingTargets = 0;
    dormRooms.forEach(r => {
      if (isDormRoomGoodSafe(r, dormLogs)) { freshHousingTargets++; return; }
      const ts = roomLast.get(r) || 0;
      if (ts && (nowMs - ts) <= 30 * 86400000) freshHousingTargets++;
    });
    rentStudents.forEach(s => {
      if (isStudentRentGoodSafe(s, rentLogs)) { freshHousingTargets++; return; }
      const ts = Math.max(rentIdx.byId.get(s.id) || 0, rentIdx.byName.get(normSimpleName(s.name)) || 0);
      if (ts && (nowMs - ts) <= 30 * 86400000) freshHousingTargets++;
    });
    const b4Pct = totalHousingTargets ? Math.round((freshHousingTargets / totalHousingTargets) * 100) : 0;
    const b4Unlocked = totalHousingTargets > 0 && freshHousingTargets === totalHousingTargets;
    const b4Meta = totalHousingTargets
      ? `${freshHousingTargets} / ${totalHousingTargets} ${tr("за 30 дн.", "30 kunda")}`
      : tr("Нет объектов обхода", "Obxod obyektlari yöq");

    // 5. Голос кампуса (10+ публикаций в Telegram)
    const myPostsCnt = me
      ? (st.tgPosts || []).filter(p => p && (
          isLeader() || p.authorId === me.id ||
          (Array.isArray(p.collaborators) && p.collaborators.some(c => c && c.id === me.id))
        )).length
      : 0;
    const b5Pct = Math.min(100, Math.round((myPostsCnt / 10) * 100));
    const b5Unlocked = myPostsCnt >= 10;

    // 6. Наставник в полях (10+ проверок жилья)
    const countMyEntries = (list) => {
      let c = 0;
      (list || []).forEach(rec => {
        if (!rec) return;
        const involved = isLeader() || (typeof isUserInvolvedInLog === "function" ? isUserInvolvedInLog(rec, me?.id) : (rec.tutorId === me?.id || (Array.isArray(rec.tutorIds) && rec.tutorIds.includes(me?.id))));
        if (!involved) return;
        c += (Array.isArray(rec.entries) && rec.entries.length) ? rec.entries.length : 1;
      });
      return c;
    };
    const myVisitsCnt = me ? (countMyEntries(dormLogs) + countMyEntries(rentLogs)) : 0;
    const b6Pct = Math.min(100, Math.round((myVisitsCnt / 10) * 100));
    const b6Unlocked = myVisitsCnt >= 10;

    const badges = [
      {
        key: "group_100_health",
        title: tr("100% Data Health в группе", "Guruhda 100% Data Health"),
        desc: tr("Все анкеты хотя бы в одной учебной группе заполнены полностью.", "Kamida bitta öquv guruhidagi barça anketalar töliq töldirilgan."),
        icon: "shieldCheck",
        bg: "rgba(16, 185, 129, 0.14)",
        color: "#10b981",
        unlocked: b1Unlocked,
        pct: b1Unlocked ? 100 : bestGrpPct,
        meta: b1Meta
      },
      {
        key: "samarkand_cartographer",
        title: tr("Картограф Самарканда", "Samarqand kartografi"),
        desc: tr("Все съёмные квартиры студентов отмечены точками на карте Самарканда.", "Talabalarning barça ijara xonadonlari Samarqand xaritasida belgilangan."),
        icon: "mapPin",
        bg: "rgba(249, 115, 22, 0.14)",
        color: "#f97316",
        unlocked: b2Unlocked,
        pct: b2Pct,
        meta: b2Meta
      },
      {
        key: "night_watch",
        title: tr("Ночной страж", "Tungi qorovul"),
        desc: tr("Рабочая активность на портале после полуночи (00:00 – 05:00).", "Yarim tundan keyin (00:00 – 05:00) portaldagi faol iş jarayoni."),
        icon: "moonStars",
        bg: "rgba(99, 102, 241, 0.15)",
        color: "#6366f1",
        unlocked: b3Unlocked,
        pct: b3Unlocked ? 100 : 0,
        meta: b3Meta
      },
      {
        key: "clean_30_days",
        title: tr("30 дней без просрочек", "30 kun keçikmasdan obxod"),
        desc: tr("Все комнаты общежития и съёмные квартиры проверены за последние 30 дней.", "Barça yotoqxona xonalari va ijara xonadonlar oxirgi 30 kunda tekşirilgan."),
        icon: "calendarCheck",
        bg: "rgba(37, 99, 235, 0.14)",
        color: "#2563eb",
        unlocked: b4Unlocked,
        pct: b4Pct,
        meta: b4Meta
      },
      {
        key: "social_voice",
        title: tr("Голос кампуса", "Kampus ovozi"),
        desc: tr("Опубликовано 10 и более материалов в ленте Telegram.", "Telegram lentasida 10 va undan ortiq maqola naşr etilgan."),
        icon: "brandTg",
        bg: "rgba(14, 165, 233, 0.14)",
        color: "#0284c7",
        unlocked: b5Unlocked,
        pct: b5Pct,
        meta: `${myPostsCnt} / 10`
      },
      {
        key: "field_mentor",
        title: tr("Наставник в полях", "Maydon murabbiyi"),
        desc: tr("Зафиксировано 10 и более выездных проверок общежития и аренды.", "Yotoqxona va ijara böyiça 10 dan ortiq tekşiruv qayd etilgan."),
        icon: "compass",
        bg: "rgba(168, 85, 247, 0.14)",
        color: "#9333ea",
        unlocked: b6Unlocked,
        pct: b6Pct,
        meta: `${myVisitsCnt} / 10`
      }
    ];

    let storageChanged = false;
    badges.forEach(b => {
      if (b.unlocked) {
        if (!stored[b.key]) {
          stored[b.key] = todayIso;
          storageChanged = true;
          if (!silent && (Date.now() - BOOT_TS) > 4000 && !_announcedBadgesThisSession.has(b.key)) {
            _announcedBadgesThisSession.add(b.key);
            window.portalUiSounds.play("badge");
            if (typeof showToast === "function") {
              showToast(`${tr("Новое достижение", "Yangi yutuq")}: «${b.title}»`);
            }
          }
        }
        b.earnedDate = stored[b.key];
      } else if (stored[b.key] && b.key === "night_watch") {
        b.unlocked = true;
        b.pct = 100;
        b.earnedDate = stored[b.key];
      }
    });

    if (storageChanged && me) {
      saveStoredBadgeMeta(me.id, stored);
    }

    return badges;
  }

  window.openAchievementsModal = function() {
    window.portalUiSounds.play("tap");
    let modal = document.getElementById("atmAchievementsModal");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "atmAchievementsModal";
      modal.className = "modal-backdrop hidden";
      modal.style.zIndex = "1530";
      modal.addEventListener("click", () => {
        if (typeof closeModal === "function") closeModal("atmAchievementsModal");
        else modal.classList.add("hidden");
      });
      document.body.appendChild(modal);
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && !modal.classList.contains("hidden")) {
          modal.classList.add("hidden");
        }
      });
    }

    const me = getMe();
    const badges = computeUserAchievements(true);
    const unlockedCnt = badges.filter(b => b.unlocked).length;
    const totalCnt = badges.length;
    const pct = totalCnt ? Math.round((unlockedCnt / totalCnt) * 100) : 0;
    const ringR = 22;
    const ringC = 2 * Math.PI * ringR;
    const dashOff = (ringC * (1 - pct / 100)).toFixed(2);

    modal.innerHTML = `
      <div class="modal-box" onclick="event.stopPropagation()">
        <div class="modal-head">
          <div>
            <h3 class="modal-title">${tr("Значки достижений", "Yutuq nişonlari")}</h3>
            <div class="st-meta">${esc(me ? (me.name || "") : "")} • ${tr("Мои достижения в портале", "Portaldagi şaxsiy yutuqlarim")}</div>
          </div>
          <button type="button" class="icon-circle-btn sm" onclick="document.getElementById('atmAchievementsModal')?.classList.add('hidden')">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6l-12 12"/><path d="M6 6l12 12"/></svg>
          </button>
        </div>
        <div class="modal-body">
          <div class="atm-ach-summary">
            <div class="atm-ach-summary-left">
              <svg width="54" height="54" viewBox="0 0 54 54" style="flex-shrink:0;">
                <circle cx="27" cy="27" r="${ringR}" fill="none" stroke="var(--border)" stroke-width="5"></circle>
                <circle cx="27" cy="27" r="${ringR}" fill="none" stroke="var(--accent, #ff6b3d)" stroke-width="5" stroke-linecap="round" stroke-dasharray="${ringC.toFixed(2)}" stroke-dashoffset="${dashOff}" transform="rotate(-90 27 27)"></circle>
                <text x="27" y="31" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--text)">${unlockedCnt}/${totalCnt}</text>
              </svg>
              <div>
                <div style="font-size:14.5px; font-weight:800; color:var(--text);">${tr("Открыто вех", "Oçilgan yutuqlar")}: ${unlockedCnt} ${tr("из", "dan")} ${totalCnt}</div>
                <div class="st-meta">${tr("Бейджи обновляются автоматически на основе вашей базы, обходов и карты Самарканда.", "Nişonlar bazangiz, obxodlar va Samarqand xaritasi asosida avtomatik yangilanadi.")}</div>
              </div>
            </div>
          </div>

          <div class="atm-ach-grid">
            ${badges.map(b => `
              <div class="atm-ach-card ${b.unlocked ? "unlocked" : "locked"}">
                <div class="atm-ach-medal" style="background:${b.bg}; color:${b.color}; border-color:${b.color}33;">
                  ${BADGE_ICONS[b.icon] || BADGE_ICONS.award}
                </div>
                <div class="atm-ach-info">
                  <div class="atm-ach-name-row">
                    <span class="atm-ach-name">${esc(b.title)}</span>
                    <span class="atm-ach-status ${b.unlocked ? "done" : "prog"}">
                      ${b.unlocked ? tr("Получено", "Olingan") : `${b.pct}%`}
                    </span>
                  </div>
                  <div class="atm-ach-desc">${esc(b.desc)}</div>
                  <div class="atm-ach-bar-wrap">
                    <div class="atm-ach-bar-track">
                      <div class="atm-ach-bar-fill" style="width:${b.pct}%; background:${b.unlocked ? b.color : "var(--text-muted)"};"></div>
                    </div>
                    <span class="atm-ach-meta-txt">${esc(b.unlocked && b.earnedDate ? `${b.meta} • ${b.earnedDate}` : b.meta)}</span>
                  </div>
                </div>
              </div>
            `).join("")}
          </div>
        </div>
        <div class="modal-foot">
          <button type="button" class="btn-export" onclick="document.getElementById('atmAchievementsModal')?.classList.add('hidden')">${tr("Закрыть", "Yopiş")}</button>
        </div>
      </div>
    `;
    modal.classList.remove("hidden");
  };

  // ---------- 6. ИНТЕГРАЦИЯ В МЕНЮ ПРОФИЛЯ И МОДАЛКУ ПРОФИЛЯ ----------
  function isEditProfileBtn(el) {
    if (!el || el.classList.contains("profile-mindmap-menu-item") || el.classList.contains("atm-profile-menu-item")) return false;
    const txt = String(el.textContent || "").trim();
    const oc = String(el.getAttribute("onclick") || "");
    if (/cv/i.test(txt) && /профил|profil/i.test(txt)) return true;
    if (/openProfile|editProfile|openMyProfile|openProfileModal/i.test(oc)) return true;
    return false;
  }

  function isLogoutBtn(el) {
    if (!el) return false;
    const oc = String(el.getAttribute("onclick") || "");
    const txt = String(el.textContent || "").trim();
    const idCls = `${el.id || ""} ${typeof el.className === "string" ? el.className : ""}`;
    return /logout|signout/i.test(oc) || /logout/i.test(idCls) || /выйти|выход|çiqiş|chiqish|profildan\s+çiq/i.test(txt);
  }

  window.syncProfileAtmosphereControls = function() {
    const me = getMe();
    if (!me) return;

    const badges = computeUserAchievements(true);
    const unlockedCnt = badges.filter(b => b.unlocked).length;
    const soundsOn = isUiSoundsEnabled();

    const scopeRoot = document.getElementById("appShell") || document;
    const editButtons = Array.from(scopeRoot.querySelectorAll("button, a, [role='button']")).filter(isEditProfileBtn);

    const achLabel = tr("Достижения", "Yutuqlar");
    const sndLabel = tr("Звуки интерфейса", "Interfeys tovuşlari");

    editButtons.forEach((editBtn) => {
      let menuEl = null;
      let cur = editBtn.parentElement;
      for (let depth = 0; depth < 5 && cur && cur !== document.body; depth++) {
        if (cur.tagName === "HEADER" || cur.id === "appShell") break;
        if (Array.from(cur.querySelectorAll("button, a, [role='button']")).some(isLogoutBtn)) {
          menuEl = cur;
          break;
        }
        cur = cur.parentElement;
      }
      if (!menuEl) return;

      const parent = editBtn.parentElement;
      if (!parent) return;

      const refSvg = editBtn.querySelector("svg");
      const iconW = refSvg ? (refSvg.getAttribute("width") || "18") : "18";
      const iconH = refSvg ? (refSvg.getAttribute("height") || "18") : "18";
      const sizeSvg = (svgStr) => svgStr.replace('width="18" height="18"', `width="${iconW}" height="${iconH}"`);

      // 1. Пункт «Достижения» в меню профиля
      let achBtn = parent.querySelector(".atm-ach-menu-item");
      if (!achBtn) {
        achBtn = document.createElement("button");
        achBtn.type = "button";
        achBtn.className = `${editBtn.className || ""} atm-profile-menu-item atm-ach-menu-item`.trim();
        achBtn.addEventListener("click", (e) => {
          e.preventDefault();
          e.stopPropagation();
          try { document.body.click(); } catch (_) {}
          openAchievementsModal();
        });
        editBtn.insertAdjacentElement("afterend", achBtn);
      }
      const nextAchHtml = `${sizeSvg(BADGE_ICONS.award)}<span class="atm-profile-row-label">${esc(achLabel)}</span><span class="atm-ach-pill-cnt">${unlockedCnt}/${badges.length}</span>`;
      if (achBtn.dataset.lastState !== `${achLabel}_${unlockedCnt}`) {
        achBtn.dataset.lastState = `${achLabel}_${unlockedCnt}`;
        achBtn.innerHTML = nextAchHtml;
      }

      // 2. Пункт-переключатель «Звуки интерфейса» в меню профиля
      let sndBtn = parent.querySelector(".atm-sound-menu-item");
      if (!sndBtn) {
        sndBtn = document.createElement("button");
        sndBtn.type = "button";
        sndBtn.className = `${editBtn.className || ""} atm-profile-menu-item atm-sound-menu-item`.trim();
        sndBtn.addEventListener("click", togglePortalUiSounds);
        achBtn.insertAdjacentElement("afterend", sndBtn);
      }
      const sndStateKey = `${sndLabel}_${soundsOn ? "1" : "0"}`;
      if (sndBtn.dataset.lastState !== sndStateKey) {
        sndBtn.dataset.lastState = sndStateKey;
        sndBtn.innerHTML = `${sizeSvg(soundsOn ? BADGE_ICONS.volumeOn : BADGE_ICONS.volumeOff)}<span class="atm-profile-row-label">${esc(sndLabel)}</span><span class="atm-switch-track ${soundsOn ? "on" : ""}"></span>`;
      }
    });

    // 3. Если открыта модалка редактирования профиля — показываем там компактную ленту бейджей и тумблер звука
    const profModal = document.getElementById("profileModal");
    if (profModal && !profModal.classList.contains("hidden")) {
      const body = profModal.querySelector(".modal-body");
      if (body) {
        let box = document.getElementById("atmProfileInlineBadges");
        if (!box) {
          box = document.createElement("div");
          box.id = "atmProfileInlineBadges";
          box.className = "atm-profile-inline-card";
          body.appendChild(box);
        }
        const inlineKey = `${isOzLang() ? "oz" : "ru"}_${unlockedCnt}_${soundsOn ? "1" : "0"}`;
        if (box.dataset.lastKey !== inlineKey) {
          box.dataset.lastKey = inlineKey;
          box.innerHTML = `
            <div class="atm-profile-inline-head">
              <span class="atm-profile-inline-title">${BADGE_ICONS.award}<span>${tr("Достижения профиля", "Profil yutuqlari")} (${unlockedCnt}/${badges.length})</span></span>
              <button type="button" class="btn-export sm" style="height:28px; padding:0 10px; font-size:11.5px;" onclick="togglePortalUiSounds(event)">
                <span>${soundsOn ? tr("Звуки: ВКЛ", "Tovuş: YONIQ") : tr("Звуки: ВЫКЛ", "Tovuş: ÖÇIQ")}</span>
              </button>
            </div>
            <div class="atm-mini-badges-row">
              ${badges.map(b => `
                <button type="button" class="atm-mini-badge-chip ${b.unlocked ? "" : "locked"}" onclick="openAchievementsModal()" title="${esc(b.desc)}">
                  <span style="display:inline-flex; color:${b.unlocked ? b.color : "var(--text-muted)"};">${(BADGE_ICONS[b.icon] || BADGE_ICONS.award).replace('width="20" height="20"', 'width="14" height="14"')}</span>
                  <span>${esc(b.title)}</span>
                </button>
              `).join("")}
            </div>
          `;
        }
      }
    }
  };


  // ---------- 5B. ДИНАМИЧНЫЙ ИНФОРМЕР КУРСА ВАЛЮТ (СВАЙП КАЖДЫЕ 7 СЕК) + КОНВЕРТЕР ----------
  const FX_CACHE_KEY = "mytutors_fx_rates_v1";
  const FX_ROTATE_CODES = ["USD", "EUR", "RUB", "CNY"];
  const FX_CURRENCY_CATALOG = [
    { code: "UZS", ru: "Узбекский сум", oz: "Özbek sömi" },
    { code: "USD", ru: "Доллар США", oz: "AQŞ dollari" },
    { code: "EUR", ru: "Евро", oz: "Yevro" },
    { code: "RUB", ru: "Российский рубль", oz: "Rossiya rubli" },
    { code: "CNY", ru: "Китайский юань", oz: "Xitoy yuani" },
    { code: "GBP", ru: "Фунт стерлингов", oz: "Funt sterling" },
    { code: "KZT", ru: "Казахский тенге", oz: "Qozoğiston tengesi" },
    { code: "TRY", ru: "Турецкая лира", oz: "Turk lirasi" },
    { code: "AED", ru: "Дирхам ОАЭ", oz: "BAA dirhami" },
    { code: "JPY", ru: "Японская иена", oz: "Yaponiya iyenasi" },
    { code: "KRW", ru: "Корейская вона", oz: "Koreya voni" },
    { code: "CHF", ru: "Швейцарский франк", oz: "Şveysariya franki" }
  ];

  let _fxState = null; // { date, source, ts, rates: { USD: { rate, diff }, ... } } (rate = UZS per 1 unit)
  let _fxFetching = false;
  let _fxRotateIdx = 0;
  let _fxRotateTimer = null;
  let _fxPillHovering = false;
  const _fxConv = { amount: "100", from: "USD", to: "UZS", openMenu: "" };

  function getWorkerOriginSafe() {
    try {
      if (typeof TELEGRAM_WORKER_URL === "string" && TELEGRAM_WORKER_URL.startsWith("http")) {
        return TELEGRAM_WORKER_URL.replace(/\/+$/, "");
      }
    } catch (_) {}
    return "";
  }

  function formatFxNumber(num, maxFrac = 2) {
    if (!Number.isFinite(num)) return "—";
    try {
      return new Intl.NumberFormat("ru-RU", {
        minimumFractionDigits: maxFrac === 0 ? 0 : (Math.abs(num) < 10 ? 2 : 2),
        maximumFractionDigits: Math.abs(num) < 1 ? 4 : maxFrac
      }).format(num);
    } catch (_) {
      return String(Math.round(num * 100) / 100);
    }
  }

  function parseCbuJsonToFxState(arr) {
    if (!Array.isArray(arr) || !arr.length) return null;
    const rates = { UZS: { rate: 1, diff: 0 } };
    let dateStr = "";
    arr.forEach(item => {
      if (!item || !item.Ccy) return;
      const code = String(item.Ccy).toUpperCase();
      const nominal = parseFloat(item.Nominal) || 1;
      const rateVal = parseFloat(item.Rate);
      const diffVal = parseFloat(item.Diff) || 0;
      if (!isNaN(rateVal) && rateVal > 0) {
        rates[code] = { rate: rateVal / nominal, diff: diffVal / nominal };
      }
      if (!dateStr && item.Date) dateStr = String(item.Date);
    });
    if (!rates.USD) return null;
    return { date: dateStr || new Date().toLocaleDateString("ru-RU"), source: "cbu.uz", ts: Date.now(), rates };
  }

  function loadCachedFxRates() {
    try {
      const raw = JSON.parse(localStorage.getItem(FX_CACHE_KEY) || "null");
      if (raw && raw.ts && (Date.now() - raw.ts) < 60 * 60 * 1000 && raw.rates && raw.rates.USD) {
        return raw;
      }
    } catch (_) {}
    return null;
  }

  async function fetchCurrencyRates(force = false) {
    if (_fxFetching) return;
    if (!force) {
      const cached = loadCachedFxRates();
      if (cached) {
        _fxState = cached;
        renderFxTickerPill(false);
        return;
      }
    }
    _fxFetching = true;
    try {
      let parsed = null;
      const workerBase = getWorkerOriginSafe();

      // 1. Попытка через наш Cloudflare Worker /cbu (если обновлён до v6)
      if (workerBase) {
        try {
          const ctrl = new AbortController();
          const tmr = setTimeout(() => ctrl.abort(), 5000);
          const r = await fetch(`${workerBase}/cbu`, { signal: ctrl.signal });
          clearTimeout(tmr);
          if (r.ok) {
            const j = await r.json();
            if (j && j.ok && Array.isArray(j.rates)) {
              parsed = parseCbuJsonToFxState(j.rates);
            }
          }
        } catch (_) {}
      }

      // 2. Прямой официальный JSON ЦБ РУз (cbu.uz)
      if (!parsed) {
        try {
          const ctrl = new AbortController();
          const tmr = setTimeout(() => ctrl.abort(), 6000);
          const r = await fetch("https://cbu.uz/ru/arkhiv-kursov-valyut/json/", { signal: ctrl.signal });
          clearTimeout(tmr);
          if (r.ok) {
            const arr = await r.json();
            parsed = parseCbuJsonToFxState(arr);
          }
        } catch (_) {}
      }

      // 3. Резервный открытый CORS API (open.er-api.com)
      if (!parsed) {
        try {
          const ctrl = new AbortController();
          const tmr = setTimeout(() => ctrl.abort(), 7000);
          const r = await fetch("https://open.er-api.com/v6/latest/USD", { signal: ctrl.signal });
          clearTimeout(tmr);
          if (r.ok) {
            const j = await r.json();
            if (j && j.rates && j.rates.UZS) {
              const uzsPerUsd = Number(j.rates.UZS);
              const rates = { UZS: { rate: 1, diff: 0 }, USD: { rate: uzsPerUsd, diff: 0 } };
              FX_CURRENCY_CATALOG.forEach(c => {
                if (c.code !== "UZS" && c.code !== "USD" && j.rates[c.code]) {
                  rates[c.code] = { rate: uzsPerUsd / Number(j.rates[c.code]), diff: 0 };
                }
              });
              parsed = {
                date: new Date().toLocaleDateString("ru-RU"),
                source: "er-api",
                ts: Date.now(),
                rates
              };
            }
          }
        } catch (_) {}
      }

      if (parsed) {
        _fxState = parsed;
        try { localStorage.setItem(FX_CACHE_KEY, JSON.stringify(parsed)); } catch (_) {}
      }
    } finally {
      _fxFetching = false;
      renderFxTickerPill(false);
      const pop = document.getElementById("atmFxPopover");
      if (pop && !pop.classList.contains("hidden")) {
        renderFxPopoverBody(pop);
      }
    }
  }

  function buildFxSlideInnerHtml(code) {
    const entry = _fxState && _fxState.rates ? _fxState.rates[code] : null;
    if (!entry) {
      return `<span class="atm-fx-code">${esc(code)}/UZS</span><span class="atm-fx-val">...</span>`;
    }
    const valStr = formatFxNumber(entry.rate, 2);
    let diffHtml = "";
    if (entry.diff && Math.abs(entry.diff) >= 0.01) {
      const isUp = entry.diff > 0;
      const sign = isUp ? "+" : "";
      diffHtml = `<span class="atm-fx-diff ${isUp ? "up" : "down"}">${sign}${formatFxNumber(entry.diff, 2)}</span>`;
    }
    return `<span class="atm-fx-code">${esc(code)}/UZS</span><span class="atm-fx-val">${valStr}</span>${diffHtml}`;
  }

  function renderFxTickerPill(animateSwipe = false) {
    const dash = document.getElementById("view-dashboard");
    if (!dash) return;
    const head = dash.querySelector(".page-header, .dash-header, .section-header");
    if (!head) return;
    const metaRow = head.querySelector(".atm-greeting-meta-row");
    if (!metaRow) return;

    let pill = document.getElementById("dashCurrencyTickerPill");
    if (!pill) {
      pill = document.createElement("button");
      pill.type = "button";
      pill.id = "dashCurrencyTickerPill";
      pill.className = "atm-fx-pill";
      pill.innerHTML = `
        <span class="atm-fx-ico">
          <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0"/><path d="M14.8 9a2 2 0 0 0 -1.8 -1h-2a2 2 0 1 0 0 4h2a2 2 0 1 1 0 4h-2a2 2 0 0 1 -1.8 -1"/><path d="M12 7v10"/></svg>
        </span>
        <span class="atm-fx-viewport" id="dashFxViewport">
          <span class="atm-fx-slide"></span>
        </span>
      `;
      pill.addEventListener("mouseenter", () => { _fxPillHovering = true; });
      pill.addEventListener("mouseleave", () => { _fxPillHovering = false; });
      pill.addEventListener("click", (e) => {
        e.stopPropagation();
        window.portalUiSounds.play("tap");
        toggleFxPopover(pill);
      });
      metaRow.appendChild(pill);
    }

    pill.setAttribute(
      pill.hasAttribute("data-smart-title") ? "data-smart-title" : "title",
      tr("Курс валют ЦБ РУз — нажмите для конвертера", "ÖZ MB valyuta kursi — konverter uçun bosing")
    );

    const vp = document.getElementById("dashFxViewport");
    if (!vp) return;
    const code = FX_ROTATE_CODES[_fxRotateIdx % FX_ROTATE_CODES.length];
    const nextHtml = buildFxSlideInnerHtml(code);
    const prevSlide = vp.querySelector(".atm-fx-slide:not(.leave)");

    if (!animateSwipe || !prevSlide || !prevSlide.innerHTML) {
      vp.innerHTML = `<span class="atm-fx-slide">${nextHtml}</span>`;
      return;
    }

    // Плавный свайп снизу вверх
    prevSlide.classList.remove("enter");
    prevSlide.classList.add("leave");
    const newSlide = document.createElement("span");
    newSlide.className = "atm-fx-slide enter";
    newSlide.innerHTML = nextHtml;
    vp.appendChild(newSlide);

    setTimeout(() => {
      if (prevSlide && prevSlide.parentElement === vp) prevSlide.remove();
      newSlide.classList.remove("enter");
    }, 460);
  }

  function startFxRotationTimer() {
    if (_fxRotateTimer) return;
    _fxRotateTimer = setInterval(() => {
      if (_fxPillHovering || document.hidden) return;
      const pill = document.getElementById("dashCurrencyTickerPill");
      if (!pill || !document.body.contains(pill)) return;
      const dash = document.getElementById("view-dashboard");
      if (!dash || dash.classList.contains("hidden")) return;
      _fxRotateIdx = (_fxRotateIdx + 1) % FX_ROTATE_CODES.length;
      renderFxTickerPill(true);
    }, 7000);
  }

  function closeFxPopover() {
    _fxConv.openMenu = "";
    const pop = document.getElementById("atmFxPopover");
    if (pop) pop.classList.add("hidden");
  }

  function computeFxConversion(amountVal, fromCode, toCode) {
    const rates = (_fxState && _fxState.rates) || { UZS: { rate: 1 } };
    const rFrom = rates[fromCode] ? rates[fromCode].rate : null;
    const rTo = rates[toCode] ? rates[toCode].rate : null;
    if (!rFrom || !rTo) return { result: NaN, unitRate: NaN };
    const unitRate = rFrom / rTo;
    const num = parseFloat(String(amountVal || "").replace(/\s+/g, "").replace(",", "."));
    return { result: isNaN(num) ? 0 : num * unitRate, unitRate };
  }

  function updateFxResultDisplayOnly() {
    const { result, unitRate } = computeFxConversion(_fxConv.amount, _fxConv.from, _fxConv.to);
    const valEl = document.getElementById("atmFxResVal");
    const rateEl = document.getElementById("atmFxResRate");
    if (valEl) {
      valEl.textContent = Number.isFinite(result)
        ? `${formatFxNumber(result, 2)} ${_fxConv.to}`
        : "—";
    }
    if (rateEl) {
      rateEl.textContent = Number.isFinite(unitRate)
        ? `1 ${_fxConv.from} = ${formatFxNumber(unitRate, unitRate < 1 ? 4 : 2)} ${_fxConv.to}`
        : tr("Загрузка курсов...", "Kurslar yuklanmoqda...");
    }
  }

  function renderFxPopoverBody(pop) {
    const availableCodes = FX_CURRENCY_CATALOG.filter(c => c.code === "UZS" || (_fxState && _fxState.rates && _fxState.rates[c.code]) || FX_ROTATE_CODES.includes(c.code));
    const dateLbl = _fxState && _fxState.date ? _fxState.date : "—";
    const srcLbl = _fxState && _fxState.source === "cbu.uz" ? tr("ЦБ РУз", "ÖzR MB") : (_fxState ? _fxState.source : "—");

    const renderCurMenu = (slot) => {
      const selectedCode = slot === "from" ? _fxConv.from : _fxConv.to;
      const isOpen = _fxConv.openMenu === slot;
      return `
        <div class="atm-fx-cur-dd">
          <button type="button" class="atm-fx-cur-trigger ${isOpen ? "open" : ""}" data-fx-dd="${slot}">
            <span>${esc(selectedCode)}</span>
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M6 9l6 6l6 -6"/></svg>
          </button>
          <div class="atm-fx-cur-menu ${isOpen ? "" : "hidden"}">
            ${availableCodes.map(c => `
              <button type="button" class="atm-fx-cur-opt ${c.code === selectedCode ? "active" : ""}" data-fx-pick-slot="${slot}" data-fx-pick-code="${c.code}">
                <span>${esc(c.code)}</span>
                <span class="atm-fx-cur-opt-sub">${esc(tr(c.ru, c.oz))}</span>
              </button>
            `).join("")}
          </div>
        </div>
      `;
    };

    const miniCardsHtml = FX_ROTATE_CODES.map(code => {
      const e = _fxState && _fxState.rates ? _fxState.rates[code] : null;
      const val = e ? formatFxNumber(e.rate, 2) : "—";
      const diffCls = e && e.diff > 0 ? "up" : (e && e.diff < 0 ? "down" : "");
      const diffStr = e && e.diff && Math.abs(e.diff) >= 0.01 ? `${e.diff > 0 ? "+" : ""}${formatFxNumber(e.diff, 2)}` : "";
      return `
        <div class="atm-fx-mini-card" data-fx-quick-code="${code}" title="${tr("Подставить в конвертер", "Konverterga qöyiş")}">
          <strong style="color:var(--text);">${code}</strong>
          <span style="display:inline-flex; align-items:center; gap:4px;">
            <span style="font-weight:700; font-variant-numeric:tabular-nums;">${val}</span>
            ${diffStr ? `<span class="atm-fx-diff ${diffCls}">${diffStr}</span>` : ""}
          </span>
        </div>
      `;
    }).join("");

    pop.innerHTML = `
      <div class="atm-wp-head">
        <div>
          <div style="font-size:13px; font-weight:800;">${tr("Конвертер валют", "Valyuta konverteri")}</div>
          <div style="font-size:11px; color:var(--text-muted);">${esc(srcLbl)} • ${esc(dateLbl)}</div>
        </div>
        <button type="button" class="atm-myday-toggle-btn" id="atmFxRefreshBtn" title="${tr("Обновить курсы", "Kurslarni yangilaş")}">
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><path d="M20 11a8.1 8.1 0 0 0 -15.5 -2m-.5 -4v4h4"/><path d="M4 13a8.1 8.1 0 0 0 15.5 2m.5 4v-4h-4"/></svg>
        </button>
      </div>

      <div class="atm-fx-conv-box">
        <div class="atm-fx-input-group">
          <input type="text" inputmode="decimal" id="atmFxAmountInput" class="atm-fx-num-input" value="${esc(_fxConv.amount)}" placeholder="0" autocomplete="off" />
          ${renderCurMenu("from")}
        </div>

        <div class="atm-fx-mid-row">
          <div class="atm-fx-presets">
            <button type="button" class="atm-fx-preset-chip" data-fx-amt="100">100</button>
            <button type="button" class="atm-fx-preset-chip" data-fx-amt="500">500</button>
            <button type="button" class="atm-fx-preset-chip" data-fx-amt="1000">1 000</button>
            <button type="button" class="atm-fx-preset-chip" data-fx-amt="100000">100 000</button>
          </div>
          <button type="button" class="atm-fx-swap-btn" id="atmFxSwapBtn" title="${tr("Поменять валюты местами", "Valyutalarni almaştiriş")}">
            <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><path d="M7 10l14 0l-4 -4"/><path d="M17 14l-14 0l4 4"/></svg>
          </button>
        </div>

        <div class="atm-fx-input-group">
          <div class="atm-fx-result-box" style="flex:1; min-width:0;">
            <div style="min-width:0;">
              <div class="atm-fx-result-val" id="atmFxResVal">—</div>
              <div class="atm-fx-result-rate" id="atmFxResRate">—</div>
            </div>
            <button type="button" class="atm-myday-toggle-btn" id="atmFxCopyBtn" title="${tr("Копировать результат", "Natijani nusxalaş")}">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M8 8m0 2a2 2 0 0 1 2 -2h8a2 2 0 0 1 2 2v8a2 2 0 0 1 -2 2h-8a2 2 0 0 1 -2 -2z"/><path d="M16 8v-2a2 2 0 0 0 -2 -2h-8a2 2 0 0 0 -2 2v8a2 2 0 0 0 2 2h2"/></svg>
            </button>
          </div>
          ${renderCurMenu("to")}
        </div>
      </div>

      <div class="atm-fx-mini-grid">${miniCardsHtml}</div>
    `;

    updateFxResultDisplayOnly();

    const amtInp = document.getElementById("atmFxAmountInput");
    if (amtInp) {
      amtInp.addEventListener("input", () => {
        const cleaned = amtInp.value.replace(/[^0-9.,\s]/g, "");
        if (cleaned !== amtInp.value) amtInp.value = cleaned;
        _fxConv.amount = cleaned;
        updateFxResultDisplayOnly();
      });
    }

    pop.querySelectorAll("[data-fx-amt]").forEach(btn => {
      btn.onclick = (e) => {
        e.stopPropagation();
        window.portalUiSounds.play("tap");
        _fxConv.amount = btn.dataset.fxAmt;
        if (amtInp) amtInp.value = _fxConv.amount;
        updateFxResultDisplayOnly();
      };
    });

    const swapBtn = document.getElementById("atmFxSwapBtn");
    if (swapBtn) {
      swapBtn.onclick = (e) => {
        e.stopPropagation();
        window.portalUiSounds.play("tap");
        const tmp = _fxConv.from;
        _fxConv.from = _fxConv.to;
        _fxConv.to = tmp;
        _fxConv.openMenu = "";
        renderFxPopoverBody(pop);
      };
    }

    const refBtn = document.getElementById("atmFxRefreshBtn");
    if (refBtn) {
      refBtn.onclick = (e) => {
        e.stopPropagation();
        window.portalUiSounds.play("tap");
        fetchCurrencyRates(true);
      };
    }

    const copyBtn = document.getElementById("atmFxCopyBtn");
    if (copyBtn) {
      copyBtn.onclick = (e) => {
        e.stopPropagation();
        const txt = document.getElementById("atmFxResVal")?.textContent || "";
        if (!txt || txt === "—") return;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(txt).catch(() => {});
        }
        window.portalUiSounds.play("tap");
        if (typeof showToast === "function") {
          showToast(`${tr("Скопировано", "Nusxalandi")}: ${txt}`);
        }
      };
    }

    pop.querySelectorAll(".atm-fx-cur-menu").forEach(menuEl => {
      menuEl.addEventListener("wheel", (e) => e.stopPropagation(), { passive: true });
      menuEl.addEventListener("scroll", (e) => e.stopPropagation());
    });

    pop.querySelectorAll("[data-fx-dd]").forEach(trBtn => {
      trBtn.onclick = (e) => {
        e.preventDefault();
        e.stopPropagation();
        const slot = trBtn.dataset.fxDd;
        _fxConv.openMenu = (_fxConv.openMenu === slot) ? "" : slot;
        renderFxPopoverBody(pop);
      };
    });

    pop.querySelectorAll("[data-fx-pick-code]").forEach(optBtn => {
      optBtn.onclick = (e) => {
        e.preventDefault();
        e.stopPropagation();
        const slot = optBtn.dataset.fxPickSlot;
        const code = optBtn.dataset.fxPickCode;
        if (slot === "from") _fxConv.from = code;
        else _fxConv.to = code;
        _fxConv.openMenu = "";
        window.portalUiSounds.play("tap");
        renderFxPopoverBody(pop);
      };
    });

    pop.querySelectorAll("[data-fx-quick-code]").forEach(card => {
      card.onclick = (e) => {
        e.preventDefault();
        e.stopPropagation();
        _fxConv.from = card.dataset.fxQuickCode;
        _fxConv.to = "UZS";
        _fxConv.openMenu = "";
        window.portalUiSounds.play("tap");
        renderFxPopoverBody(pop);
      };
    });
  }

  function toggleFxPopover(anchorEl) {
    closeWeatherPopover();
    closeYtSearchPopover();
    closeYtMoreMenu();
    let pop = document.getElementById("atmFxPopover");
    if (!pop) {
      pop = document.createElement("div");
      pop.id = "atmFxPopover";
      pop.className = "atm-fx-popover hidden";
      pop.addEventListener("mousedown", (e) => e.stopPropagation());
      pop.addEventListener("click", (e) => {
        e.stopPropagation();
        if (_fxConv.openMenu && (!e.target || !e.target.closest || !e.target.closest(".atm-fx-cur-dd"))) {
          _fxConv.openMenu = "";
          renderFxPopoverBody(pop);
        }
      });
      document.body.appendChild(pop);

      document.addEventListener("click", (e) => {
        if (pop.classList.contains("hidden")) return;
        const path = typeof e.composedPath === "function" ? e.composedPath() : [];
        if (path.includes(pop)) return;
        const triggerPill = document.getElementById("dashCurrencyTickerPill");
        if (triggerPill && path.includes(triggerPill)) return;
        if (e.target && e.target.closest && (e.target.closest("#atmFxPopover") || e.target.closest("#dashCurrencyTickerPill"))) {
          return;
        }
        closeFxPopover();
      });
      window.addEventListener("scroll", (e) => {
        if (pop.classList.contains("hidden")) return;
        // Скролл внутри списка валют или самого окна конвертера не закрывает информер
        if (e.target && e.target !== document && e.target !== window && pop.contains(e.target)) {
          return;
        }
        closeFxPopover();
      }, true);
      window.addEventListener("resize", closeFxPopover);
      document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeFxPopover(); });
    }

    if (!pop.classList.contains("hidden")) {
      closeFxPopover();
      return;
    }

    _fxConv.openMenu = "";
    renderFxPopoverBody(pop);
    pop.classList.remove("hidden");

    const r = anchorEl.getBoundingClientRect();
    const pw = pop.offsetWidth || 348;
    const ph = pop.offsetHeight || 290;
    let left = r.left;
    if (left + pw + 12 > window.innerWidth) left = Math.max(12, window.innerWidth - pw - 12);
    let top = r.bottom + 8;
    if (top + ph + 12 > window.innerHeight && r.top - ph - 8 > 12) top = r.top - ph - 8;
    pop.style.left = `${Math.round(left)}px`;
    pop.style.top = `${Math.round(top)}px`;
  }

  // ---------- 6B. БЕГУЩАЯ СТРОКА НОВОСТЕЙ (RSS) + ПРЕДПРОСМОТР СТАТЕЙ + УПРАВЛЕНИЕ RSS ----------
  const RSS_FEEDS_KEY = "mytutors_rss_feeds_v1";
  const RSS_ITEMS_CACHE_KEY = "mytutors_rss_items_cache_v1";
  const RSS_SPEED_KEY = "mytutors_rss_speed_v1";
  const RSS_DEFAULT_SPEED = 38; // px/sec — спокойная комфортная скорость чтения
  const RSS_SPEED_PRESETS = [
    { val: 22, ru: "Очень медленно", oz: "Juda sekin" },
    { val: 38, ru: "Спокойно",       oz: "Sokin" },
    { val: 58, ru: "Средне",         oz: "Örtaça" },
    { val: 85, ru: "Быстро",         oz: "Tez" }
  ];

  function loadRssMarqueeSpeed() {
    try {
      const n = parseInt(localStorage.getItem(RSS_SPEED_KEY) || "", 10);
      if (Number.isFinite(n) && n >= 16 && n <= 110) return n;
    } catch (_) {}
    return RSS_DEFAULT_SPEED;
  }

  function saveRssMarqueeSpeed(pxPerSec) {
    const clamped = Math.max(16, Math.min(110, Math.round(Number(pxPerSec) || RSS_DEFAULT_SPEED)));
    try { localStorage.setItem(RSS_SPEED_KEY, String(clamped)); } catch (_) {}
    return clamped;
  }

  function getRssSpeedLabel(pxPerSec) {
    if (pxPerSec <= 28) return tr("Очень медленно", "Juda sekin");
    if (pxPerSec <= 48) return tr("Спокойно", "Sokin");
    if (pxPerSec <= 70) return tr("Средне", "Örtaça");
    return tr("Быстро", "Tez");
  }

  const _marquee = {
    offset: 0,
    rafId: 0,
    lastTs: 0,
    hovering: false,
    previewHovering: false,
    dragging: false,
    dragMoved: false,
    startX: 0,
    startOffset: 0,
    suppressClickUntil: 0,
    globalBound: false
  };

  function getMarqueeTrackEl() {
    return document.querySelector("#atmNewsTickerBar .atm-news-track");
  }

  function wrapMarqueeOffset(val, halfW) {
    if (!halfW || halfW <= 0) return 0;
    return ((val % halfW) + halfW) % halfW;
  }

  function applyMarqueeTransform(trackEl) {
    const track = trackEl || getMarqueeTrackEl();
    if (!track) return;
    const halfW = track.scrollWidth / 2;
    if (halfW > 20) {
      _marquee.offset = wrapMarqueeOffset(_marquee.offset, halfW);
    }
    track.style.transform = `translate3d(${-_marquee.offset.toFixed(2)}px, 0, 0)`;
  }

  function stepNewsMarqueeRaf(now) {
    _marquee.rafId = requestAnimationFrame(stepNewsMarqueeRaf);
    if (!_marquee.lastTs) {
      _marquee.lastTs = now;
      return;
    }
    const dt = Math.min(0.08, Math.max(0, (now - _marquee.lastTs) / 1000));
    _marquee.lastTs = now;

    if (
      document.hidden ||
      _rssManualPaused ||
      _marquee.hovering ||
      _marquee.previewHovering ||
      _marquee.dragging
    ) {
      return;
    }

    const dash = document.getElementById("view-dashboard");
    if (!dash || dash.classList.contains("hidden")) return;
    const track = getMarqueeTrackEl();
    if (!track) return;
    const halfW = track.scrollWidth / 2;
    if (halfW <= 40) return;

    _marquee.offset = wrapMarqueeOffset(_marquee.offset + loadRssMarqueeSpeed() * dt, halfW);
    track.style.transform = `translate3d(${-_marquee.offset.toFixed(2)}px, 0, 0)`;
  }

  function ensureMarqueeRafRunning() {
    if (_marquee.rafId) return;
    _marquee.lastTs = performance.now();
    _marquee.rafId = requestAnimationFrame(stepNewsMarqueeRaf);
  }

  function ensureMarqueeGlobalDragListeners() {
    if (_marquee.globalBound) return;
    _marquee.globalBound = true;

    const handleMove = (clientX) => {
      if (!_marquee.dragging) return;
      const dx = clientX - _marquee.startX;
      if (!_marquee.dragMoved && Math.abs(dx) >= 5) {
        _marquee.dragMoved = true;
        hideNewsPreviewNow();
        const wrap = document.getElementById("atmNewsMarqueeWrap");
        if (wrap) wrap.classList.add("is-dragging");
        document.body.style.userSelect = "none";
      }
      if (_marquee.dragMoved) {
        const track = getMarqueeTrackEl();
        if (!track) return;
        const halfW = track.scrollWidth / 2;
        if (halfW > 20) {
          _marquee.offset = wrapMarqueeOffset(_marquee.startOffset - dx, halfW);
          track.style.transform = `translate3d(${-_marquee.offset.toFixed(2)}px, 0, 0)`;
        }
      }
    };

    const handleEnd = () => {
      if (!_marquee.dragging) return;
      const wasMoved = _marquee.dragMoved;
      _marquee.dragging = false;
      _marquee.dragMoved = false;
      const wrap = document.getElementById("atmNewsMarqueeWrap");
      if (wrap) wrap.classList.remove("is-dragging");
      document.body.style.userSelect = "";
      if (wasMoved) {
        _marquee.suppressClickUntil = Date.now() + 260;
      }
    };

    window.addEventListener("mousemove", (e) => handleMove(e.clientX));
    window.addEventListener("mouseup", handleEnd);
    window.addEventListener("blur", handleEnd);
    window.addEventListener("touchmove", (e) => {
      if (!_marquee.dragging || !e.touches || e.touches.length !== 1) return;
      handleMove(e.touches[0].clientX);
    }, { passive: true });
    window.addEventListener("touchend", handleEnd);
    window.addEventListener("touchcancel", handleEnd);
  }

  function applyRssMarqueeSpeedToTrack() {
    applyMarqueeTransform();
    ensureMarqueeRafRunning();
  }

  window.setRssMarqueeSpeed = function(newSpeed, fromSlider = false) {
    const val = saveRssMarqueeSpeed(newSpeed);
    applyRssMarqueeSpeedToTrack();

    const lblEl = document.getElementById("atmRssSpeedValBadge");
    if (lblEl) lblEl.textContent = `${getRssSpeedLabel(val)} (${val} px/s)`;
    const slEl = document.getElementById("atmRssSpeedSlider");
    if (slEl && !fromSlider) slEl.value = String(val);

    document.querySelectorAll("#atmRssManagerBody .atm-rss-speed-chip").forEach(ch => {
      ch.classList.toggle("active", Number(ch.dataset.speedVal) === val);
    });
    if (!fromSlider) window.portalUiSounds.play("tap");
  };
  const TG_CHANNELS_KEY = "mytutors_tg_news_channels_v1";
  const DEFAULT_RSS_FEEDS = [
    { id: "rss_kun",      name: "Kun.uz",      url: "https://kun.uz/news/rss?lang=uz",  enabled: true },
    { id: "rss_uza",      name: "UzA.uz",      url: "http://uza.uz/uz/rss",             enabled: true },
    { id: "rss_nuz",      name: "NUZ.uz",      url: "https://nuz.uz/feed",              enabled: true },
    { id: "rss_batafsil", name: "Batafsil.uz", url: "https://batafsil.uz/rss/",         enabled: true },
    { id: "rss_gazeta",   name: "Gazeta.uz",   url: "https://www.gazeta.uz/oz/feeds/",  enabled: true }
  ];

  const NEWS_TG_SVG_SM = `<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 10l-4 4l6 6l4 -16l-18 7l4 2l2 6l3 -4"/></svg>`;
  const NEWS_TG_SVG_MD = `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M15 10l-4 4l6 6l4 -16l-18 7l4 2l2 6l3 -4"/></svg>`;
  const NEWS_WEB_SVG_MD = `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0"/><path d="M3.6 9h16.8"/><path d="M3.6 15h16.8"/><path d="M11.5 3a17 17 0 0 0 0 18"/><path d="M12.5 3a17 17 0 0 1 0 18"/></svg>`;
  const NEWS_COPY_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M8 8m0 2a2 2 0 0 1 2 -2h8a2 2 0 0 1 2 2v8a2 2 0 0 1 -2 2h-8a2 2 0 0 1 -2 -2z"/><path d="M16 8v-2a2 2 0 0 0 -2 -2h-8a2 2 0 0 0 -2 2v8a2 2 0 0 0 2 2h2"/></svg>`;

  let _rssItems = [];
  let _rssFeedStats = {}; // sourceId -> { count, ok }
  let _rssFetching = false;
  let _rssManualPaused = false;
  let _rssEditingId = "";
  let _rssManagerTab = "web"; // "web" | "tg"
  const _articlePreviewCache = new Map();
  let _npShowTimer = null;
  let _npHideTimer = null;
  let _npActiveItem = null;

  function loadRssFeedsConfig() {
    try {
      const raw = JSON.parse(localStorage.getItem(RSS_FEEDS_KEY) || "null");
      if (Array.isArray(raw)) {
        return raw.filter(f => f && f.url).map((f, i) => ({
          id: f.id || `rss_u_${i}_${Date.now()}`,
          name: String(f.name || extractHostLabel(f.url)),
          url: String(f.url).trim(),
          enabled: f.enabled !== false
        }));
      }
    } catch (_) {}
    return DEFAULT_RSS_FEEDS.map(f => ({ ...f }));
  }

  function saveRssFeedsConfig(list) {
    try {
      localStorage.setItem(RSS_FEEDS_KEY, JSON.stringify(list));
    } catch (_) {}
  }

  function parseTgChannelInput(raw) {
    const s = String(raw || "").trim();
    if (!s) return null;
    const urlM = s.match(/(?:https?:\/\/)?(?:t\.me|telegram\.me)\/(?:s\/)?([a-zA-Z0-9_]{3,64})/i);
    const username = urlM ? urlM[1] : ((s.match(/^@?([a-zA-Z0-9_]{3,64})$/) || [])[1] || "");
    if (!username) return null;
    return { username, url: `https://t.me/${username}` };
  }

  function loadTgChannelsConfig() {
    try {
      const raw = JSON.parse(localStorage.getItem(TG_CHANNELS_KEY) || "null");
      if (Array.isArray(raw)) {
        return raw.filter(c => c && (c.username || c.url)).map((c, i) => {
          const parsed = parseTgChannelInput(c.username || c.url);
          if (!parsed) return null;
          return {
            id: c.id || `tg_c_${i}_${Date.now()}`,
            name: String(c.name || `@${parsed.username}`),
            username: parsed.username,
            url: parsed.url,
            enabled: c.enabled !== false
          };
        }).filter(Boolean);
      }
    } catch (_) {}
    return [];
  }

  function saveTgChannelsConfig(list) {
    try {
      localStorage.setItem(TG_CHANNELS_KEY, JSON.stringify(list));
    } catch (_) {}
  }

  function extractHostLabel(rawUrl) {
    try {
      return new URL(rawUrl).hostname.replace(/^www\./i, "");
    } catch (_) {
      return "RSS";
    }
  }

  function decodeHtmlClient(str) {
    const ta = document.createElement("textarea");
    ta.innerHTML = String(str || "");
    return ta.value;
  }

  function stripHtmlClient(html) {
    return decodeHtmlClient(
      String(html || "")
        .replace(/<script[\s\S]*?<\/script>/gi, " ")
        .replace(/<style[\s\S]*?<\/style>/gi, " ")
        .replace(/<br\s*\/?>/gi, "\n")
        .replace(/<\/(p|div|li)>/gi, "\n")
        .replace(/<[^>]+>/g, " ")
    )
      .replace(/[ \t\r]+/g, " ")
      .replace(/\n{3,}/g, "\n\n")
      .trim();
  }

  function stripAllEmojisClient(str) {
    let s = String(str || "");
    s = s.replace(/[0-9#*]\uFE0F?\u20E3/g, "");
    try {
      s = s.replace(/[\u{1F1E6}-\u{1F1FF}]/gu, "");
      s = s.replace(/\p{Extended_Pictographic}/gu, "");
    } catch (_) {
      s = s.replace(/[\uD83C-\uDBFF][\uDC00-\uDFFF]/g, "");
    }
    s = s.replace(/[\u2600-\u27BF\u200D\uFE0E\uFE0F]/g, "");
    return s;
  }

  function resolveSafeTgHref(rawHref) {
    const h = String(rawHref || "").trim();
    if (!h) return "";
    if (/^https?:\/\//i.test(h)) return h;
    if (h.startsWith("//")) return "https:" + h;
    if (h.startsWith("/") || h.startsWith("?")) {
      try { return new URL(h, "https://t.me/").href; } catch (_) { return ""; }
    }
    return "";
  }

  function normCompareHeadline(str) {
    return stripAllEmojisClient(String(str || ""))
      .replace(/[«»"“”„'’‘`]/g, "")
      .replace(/…|\.{3}$/g, "")
      .replace(/\s+/g, " ")
      .trim()
      .toLowerCase();
  }

  function sanitizeTelegramPostHtml(rawHtml, titleToStrip = "") {
    if (!rawHtml) return "";
    const doc = new DOMParser().parseFromString(`<div>${rawHtml}</div>`, "text/html");
    const root = doc.body.firstElementChild;
    if (!root) return "";

    const walk = (node) => {
      if (node.nodeType === 3) {
        const cleaned = stripAllEmojisClient(node.nodeValue || "");
        return esc(cleaned);
      }
      if (node.nodeType !== 1) return "";
      const tag = node.tagName.toLowerCase();
      const cls = String(node.getAttribute("class") || "").toLowerCase();

      // Полностью вырезаем все эмодзи-теги и опасные элементы
      if (
        tag === "tg-emoji" ||
        tag === "script" ||
        tag === "style" ||
        tag === "iframe" ||
        tag === "object" ||
        tag === "embed" ||
        tag === "svg" ||
        tag === "img" ||
        (tag === "i" && cls.includes("emoji"))
      ) {
        return "";
      }

      if (tag === "br") return "<br/>";

      const inner = Array.from(node.childNodes).map(walk).join("");

      if (tag === "b" || tag === "strong") {
        return inner.trim() ? `<strong>${inner}</strong>` : "";
      }
      if (tag === "i" || tag === "em") {
        return inner.trim() ? `<em>${inner}</em>` : "";
      }
      if (tag === "u" || tag === "ins") {
        return inner.trim() ? `<u>${inner}</u>` : "";
      }
      if (tag === "s" || tag === "del" || tag === "strike") {
        return inner.trim() ? `<s>${inner}</s>` : "";
      }
      if (tag === "code") {
        return inner.trim() ? `<code>${inner}</code>` : "";
      }
      if (tag === "pre") {
        return inner.trim() ? `<pre>${inner}</pre>` : "";
      }
      if (tag === "tg-spoiler" || (tag === "span" && cls.includes("spoiler"))) {
        return inner.trim()
          ? `<span class="atm-tg-spoiler" onclick="this.classList.toggle('revealed')" title="${esc(tr("Нажмите, чтобы показать", "Köriş uçun bosing"))}">${inner}</span>`
          : "";
      }
      if (tag === "blockquote" || (tag === "div" && cls.includes("quote"))) {
        const trimmedQ = inner
          .replace(/^(?:\s|<br\/?>)+/gi, "")
          .replace(/(?:\s|<br\/?>)+$/gi, "")
          .replace(/(<br\/?>)[ \t]+/gi, "$1");
        return trimmedQ ? `<blockquote class="atm-tg-quote">${trimmedQ}</blockquote>` : "";
      }
      if (tag === "a") {
        const href = resolveSafeTgHref(node.getAttribute("href") || "");
        if (!href) return inner;
        return inner.trim()
          ? `<a href="${esc(href)}" target="_blank" rel="noopener noreferrer" class="atm-tg-link">${inner}</a>`
          : "";
      }
      if (tag === "p" || tag === "div") {
        return inner ? `${inner}<br/>` : "";
      }
      return inner;
    };

    let out = Array.from(root.childNodes).map(walk).join("");
    out = out
      .replace(/^(?:\s|<br\/?>)+/gi, "")
      .replace(/(?:\s|<br\/?>)+$/gi, "")
      .replace(/(<br\/?>)[ \t]+/gi, "$1")
      .replace(/(?:<br\/?>\s*){3,}/gi, "<br/><br/>")
      .replace(/(?:<br\/?>\s*)+(<blockquote\b)/gi, "$1")
      .replace(/(<\/blockquote>)(?:\s*<br\/?>)+/gi, "$1");

    // Убираем дублирование первого заголовка, если он уже выведен в шапке карточки (.atm-np-title)
    const normTitle = normCompareHeadline(titleToStrip);
    if (normTitle && normTitle.length >= 6) {
      const firstBreakIdx = out.search(/<br\/?>|<blockquote\b/i);
      if (firstBreakIdx > 0) {
        const firstSeg = out.slice(0, firstBreakIdx);
        const firstPlain = stripHtmlClient(firstSeg);
        const normFirst = normCompareHeadline(firstPlain);
        if (normFirst && (normFirst === normTitle || normFirst.startsWith(normTitle) || normTitle.startsWith(normFirst))) {
          const rest = out.slice(firstBreakIdx).replace(/^(?:\s|<br\/?>)+/gi, "");
          if (rest.trim()) out = rest;
        }
      }
    }

    return out;
  }

  function extractTgHeadlineClient(fullText) {
    const lines = stripAllEmojisClient(fullText)
      .split(/\n+/)
      .map(l => l.replace(/\s+/g, " ").trim())
      .filter(Boolean);
    if (!lines.length) return "";
    let picked = lines[0];
    if (lines.length > 1 && (/^(?:#[^\s]+\s*)+$/.test(picked) || picked.length < 8)) {
      const better = lines.find(l => !/^(?:#[^\s]+\s*)+$/.test(l) && l.length >= 8);
      if (better) picked = better;
    }
    if (picked.length > 120) {
      const cut = picked.slice(0, 118);
      const sp = cut.lastIndexOf(" ");
      picked = (sp > 65 ? cut.slice(0, sp) : cut).replace(/[.,;:!?-]+$/, "") + "…";
    }
    return picked;
  }

  function parseRssXmlClient(xmlText, feed) {
    const out = [];
    try {
      const doc = new DOMParser().parseFromString(xmlText, "text/xml");
      const entries = Array.from(doc.querySelectorAll("item, entry")).slice(0, 14);
      entries.forEach(node => {
        const title = stripHtmlClient(node.querySelector("title")?.textContent || "").replace(/\s+/g, " ").trim();
        if (!title) return;
        let link = "";
        const linkEl = node.querySelector("link");
        if (linkEl) {
          link = (linkEl.getAttribute("href") || linkEl.textContent || "").trim();
        }
        if (!link) {
          const guid = (node.querySelector("guid")?.textContent || "").trim();
          if (/^https?:\/\//i.test(guid)) link = guid;
        }
        const pubDate = (
          node.querySelector("pubDate")?.textContent ||
          node.querySelector("published")?.textContent ||
          node.querySelector("updated")?.textContent ||
          ""
        ).trim();
        const rawDesc =
          node.getElementsByTagNameNS("*", "encoded")[0]?.textContent ||
          node.querySelector("description")?.textContent ||
          node.querySelector("summary")?.textContent ||
          node.querySelector("content")?.textContent ||
          "";
        const description = stripHtmlClient(rawDesc).slice(0, 700);

        let image = "";
        const enc = node.querySelector("enclosure[url]");
        if (enc && (!enc.getAttribute("type") || enc.getAttribute("type").startsWith("image"))) {
          image = enc.getAttribute("url") || "";
        }
        if (!image) {
          const med = node.getElementsByTagNameNS("*", "content")[0] || node.getElementsByTagNameNS("*", "thumbnail")[0];
          if (med && med.getAttribute("url")) image = med.getAttribute("url");
        }
        if (!image) {
          const im = rawDesc.match(/<img[^>]+src=["']([^"']+)["']/i);
          if (im) image = im[1];
        }
        out.push({
          kind: "web",
          title,
          link,
          pubDate,
          description,
          image,
          sourceName: feed.name,
          feedId: feed.id
        });
      });
    } catch (_) {}
    return out;
  }

  function parseTgChannelHtmlClient(html, ch) {
    const out = [];
    try {
      const doc = new DOMParser().parseFromString(html, "text/html");
      const wraps = Array.from(doc.querySelectorAll(".tgme_widget_message_wrap")).reverse().slice(0, 15);
      const isEmojiUrl = (u) => {
        if (!u) return true;
        const low = u.toLowerCase();
        return low.includes("/emoji/") || low.includes("telegram.org/img/emoji") || low.includes("t.me/i/");
      };
      wraps.forEach(wrap => {
        const msgEl = wrap.querySelector("[data-post]");
        const dataPost = msgEl ? (msgEl.getAttribute("data-post") || "") : "";
        if (!dataPost || !dataPost.includes("/")) return;
        const link = `https://t.me/${dataPost}`;

        const textNodes = Array.from(wrap.querySelectorAll(".tgme_widget_message_text, .tgme_widget_message_caption"));
        const cloneParts = textNodes.map(n => {
          const cl = n.cloneNode(true);
          cl.querySelectorAll("tg-emoji, i.emoji, img.emoji").forEach(e => e.remove());
          return cl.innerHTML;
        });
        const rawRichHtml = cloneParts.join("<br><br>");
        const fullText = stripAllEmojisClient(stripHtmlClient(rawRichHtml)).replace(/[ \t]+/g, " ").trim();
        if (!fullText || fullText.length < 4) return;
        const title = extractTgHeadlineClient(fullText);
        if (!title) return;

        const timeEl = wrap.querySelector("time[datetime]");
        const pubDate = timeEl ? (timeEl.getAttribute("datetime") || "") : "";

        let image = "";
        const bgEl = wrap.querySelector(".tgme_widget_message_photo_wrap, .tgme_widget_message_video_thumb, .link_preview_image");
        if (bgEl) {
          const st = bgEl.getAttribute("style") || "";
          const m = st.match(/background-image:\s*url\(['"]?([^'")]+)['"]?\)/i);
          if (m && m[1] && !isEmojiUrl(m[1])) image = m[1];
        }
        if (!image) {
          const imEl = wrap.querySelector("img.tgme_widget_message_photo");
          const s = imEl ? (imEl.getAttribute("src") || "") : "";
          if (s && !isEmojiUrl(s)) image = s;
        }

        out.push({
          kind: "tg",
          channel: ch.username,
          title,
          link,
          pubDate,
          description: fullText.slice(0, 2200),
          html: rawRichHtml.slice(0, 6500),
          image,
          sourceName: ch.name,
          feedId: ch.id
        });
      });
    } catch (_) {}
    return out;
  }

  async function fetchSingleRssFeed(feed) {
    const workerBase = getWorkerOriginSafe();

    // 1. Сначала пробуем наш Cloudflare Worker /rss
    if (workerBase) {
      try {
        const ctrl = new AbortController();
        const tmr = setTimeout(() => ctrl.abort(), 7000);
        const res = await fetch(`${workerBase}/rss?url=${encodeURIComponent(feed.url)}`, { signal: ctrl.signal });
        clearTimeout(tmr);
        if (res.ok) {
          const j = await res.json();
          if (j && j.ok && Array.isArray(j.items)) {
            return j.items.map(it => ({
              kind: "web",
              title: String(it.title || "").trim(),
              link: String(it.link || "").trim(),
              pubDate: String(it.pubDate || "").trim(),
              description: String(it.description || "").trim(),
              image: String(it.image || "").trim(),
              sourceName: feed.name,
              feedId: feed.id
            })).filter(it => it.title);
          }
        }
      } catch (_) {}
    }

    // 2. Фолбэк: публичный rss2json API
    try {
      const ctrl = new AbortController();
      const tmr = setTimeout(() => ctrl.abort(), 7500);
      const res = await fetch(`https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(feed.url)}`, { signal: ctrl.signal });
      clearTimeout(tmr);
      if (res.ok) {
        const j = await res.json();
        if (j && j.status === "ok" && Array.isArray(j.items)) {
          return j.items.slice(0, 14).map(it => {
            const rawDesc = it.content || it.description || "";
            let img = it.thumbnail || (it.enclosure && it.enclosure.link) || "";
            if (!img) {
              const im = rawDesc.match(/<img[^>]+src=["']([^"']+)["']/i);
              if (im) img = im[1];
            }
            return {
              kind: "web",
              title: stripHtmlClient(it.title || "").replace(/\s+/g, " ").trim(),
              link: String(it.link || "").trim(),
              pubDate: String(it.pubDate || "").trim(),
              description: stripHtmlClient(rawDesc).slice(0, 700),
              image: String(img || "").trim(),
              sourceName: feed.name,
              feedId: feed.id
            };
          }).filter(it => it.title);
        }
      }
    } catch (_) {}

    // 3. Резервный CORS-прокси AllOrigins -> XML parse
    try {
      const ctrl = new AbortController();
      const tmr = setTimeout(() => ctrl.abort(), 8000);
      const res = await fetch(`https://api.allorigins.win/raw?url=${encodeURIComponent(feed.url)}`, { signal: ctrl.signal });
      clearTimeout(tmr);
      if (res.ok) {
        const xml = await res.text();
        if (xml && xml.includes("<")) {
          return parseRssXmlClient(xml, feed);
        }
      }
    } catch (_) {}

    return [];
  }

  async function fetchSingleTgChannel(ch) {
    const workerBase = getWorkerOriginSafe();

    // 1. Через наш Cloudflare Worker v7 (/tg-channel?channel=...)
    if (workerBase) {
      try {
        const ctrl = new AbortController();
        const tmr = setTimeout(() => ctrl.abort(), 7500);
        const res = await fetch(`${workerBase}/tg-channel?channel=${encodeURIComponent(ch.username)}`, { signal: ctrl.signal });
        clearTimeout(tmr);
        if (res.ok) {
          const j = await res.json();
          if (j && j.ok && Array.isArray(j.items)) {
            return j.items.map(it => ({
              kind: "tg",
              channel: it.channel || ch.username,
              title: stripAllEmojisClient(it.title || "").replace(/\s+/g, " ").trim(),
              link: String(it.link || "").trim(),
              pubDate: String(it.pubDate || "").trim(),
              description: stripAllEmojisClient(it.description || "").trim(),
              html: String(it.html || "").trim(),
              image: String(it.image || "").trim(),
              sourceName: ch.name || stripAllEmojisClient(j.channelTitle || "").trim() || `@${ch.username}`,
              feedId: ch.id
            })).filter(it => it.title);
          }
        }
      } catch (_) {}
    }

    // 2. Фолбэк через AllOrigins (работает даже до деплоя Worker v7)
    try {
      const ctrl = new AbortController();
      const tmr = setTimeout(() => ctrl.abort(), 8500);
      const res = await fetch(`https://api.allorigins.win/raw?url=${encodeURIComponent(`https://t.me/s/${ch.username}`)}`, { signal: ctrl.signal });
      clearTimeout(tmr);
      if (res.ok) {
        const html = await res.text();
        if (html && html.includes("tgme_widget_message")) {
          return parseTgChannelHtmlClient(html, ch);
        }
      }
    } catch (_) {}

    return [];
  }

  function buildSourcesSignature(webFeeds, tgChannels) {
    const wSig = webFeeds.filter(f => f.enabled).map(f => f.url).join("|");
    const tSig = tgChannels.filter(c => c.enabled).map(c => c.username.toLowerCase()).join("|");
    return `v3:${wSig}||${tSig}`;
  }

  function loadCachedRssItems(webFeeds, tgChannels) {
    try {
      const raw = JSON.parse(localStorage.getItem(RSS_ITEMS_CACHE_KEY) || "null");
      if (!raw || !raw.ts || (Date.now() - raw.ts) > 15 * 60 * 1000) return null;
      const sig = buildSourcesSignature(webFeeds, tgChannels);
      if (raw.sig !== sig || !Array.isArray(raw.items) || !raw.items.length) return null;
      return raw;
    } catch (_) {
      return null;
    }
  }

  async function refreshAllRssFeeds(force = false) {
    if (_rssFetching) return;
    const webFeeds = loadRssFeedsConfig();
    const tgChannels = loadTgChannelsConfig();
    const activeWeb = webFeeds.filter(f => f.enabled);
    const activeTg = tgChannels.filter(c => c.enabled);

    if (!activeWeb.length && !activeTg.length) {
      _rssItems = [];
      _rssFeedStats = {};
      renderNewsTickerBar();
      return;
    }

    if (!force) {
      const cached = loadCachedRssItems(webFeeds, tgChannels);
      if (cached) {
        _rssItems = cached.items;
        _rssFeedStats = cached.stats || {};
        renderNewsTickerBar();
        return;
      }
    }

    _rssFetching = true;
    const refBtn = document.getElementById("atmNewsRefreshBtn");
    if (refBtn) refBtn.classList.add("spinning");

    try {
      const webJobs = activeWeb.map(async (f) => ({ id: f.id, items: await fetchSingleRssFeed(f) }));
      const tgJobs = activeTg.map(async (c) => ({ id: c.id, items: await fetchSingleTgChannel(c) }));
      const results = await Promise.all([...webJobs, ...tgJobs]);

      const stats = {};
      const merged = [];
      results.forEach(({ id, items }) => {
        stats[id] = { count: items.length, ok: items.length > 0 };
        items.forEach(it => {
          const ts = it.pubDate ? Date.parse(it.pubDate) : 0;
          merged.push({ ...it, ts: isNaN(ts) ? 0 : ts });
        });
      });

      merged.sort((a, b) => (b.ts || 0) - (a.ts || 0));

      const seen = new Set();
      const unique = [];
      for (let i = 0; i < merged.length && unique.length < 44; i++) {
        const key = (merged[i].link || merged[i].title).toLowerCase();
        if (seen.has(key)) continue;
        seen.add(key);
        unique.push({ ...merged[i], uid: `ni_${unique.length}` });
      }

      _rssItems = unique;
      _rssFeedStats = stats;

      if (unique.length) {
        const sig = buildSourcesSignature(webFeeds, tgChannels);
        try {
          localStorage.setItem(RSS_ITEMS_CACHE_KEY, JSON.stringify({ ts: Date.now(), sig, items: unique, stats }));
        } catch (_) {}
      }
    } finally {
      _rssFetching = false;
      const btn = document.getElementById("atmNewsRefreshBtn");
      if (btn) btn.classList.remove("spinning");
      renderNewsTickerBar();
      const mgr = document.getElementById("atmRssManagerModal");
      if (mgr && !mgr.classList.contains("hidden")) renderRssManagerModalBody();
    }
  }

  function formatNewsShortTime(pubDateStr, ts) {
    const d = ts ? new Date(ts) : parseDateSafe(pubDateStr);
    if (!d || isNaN(d.getTime())) return "";
    const today = startOfToday();
    const diff = daysBetweenDates(d, today);
    const hhmm = d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    if (diff === 0) return hhmm;
    return `${String(d.getDate()).padStart(2, "0")}.${String(d.getMonth() + 1).padStart(2, "0")} ${hhmm}`;
  }

  function ensureNewsPreviewCardEl() {
    let card = document.getElementById("atmNewsPreviewCard");
    if (card) return card;
    card = document.createElement("div");
    card.id = "atmNewsPreviewCard";
    card.className = "atm-news-preview-card hidden";
    card.addEventListener("mouseenter", () => {
      clearTimeout(_npHideTimer);
      _marquee.previewHovering = true;
      const bar = document.getElementById("atmNewsTickerBar");
      if (bar) bar.classList.add("is-paused");
    });
    card.addEventListener("mouseleave", () => {
      _marquee.previewHovering = false;
      scheduleHideNewsPreview();
    });
    document.body.appendChild(card);

    window.addEventListener("scroll", (e) => {
      if (e.target && e.target !== document && e.target !== window && card.contains(e.target)) return;
      hideNewsPreviewNow();
    }, true);
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") hideNewsPreviewNow(); });
    document.addEventListener("mousedown", (e) => {
      if (!e.target.closest("#atmNewsPreviewCard") && !e.target.closest(".atm-news-item")) {
        hideNewsPreviewNow();
      }
    });
    return card;
  }

  function hideNewsPreviewNow() {
    clearTimeout(_npShowTimer);
    clearTimeout(_npHideTimer);
    _npActiveItem = null;
    _marquee.previewHovering = false;
    const card = document.getElementById("atmNewsPreviewCard");
    if (card) card.classList.add("hidden");
    const bar = document.getElementById("atmNewsTickerBar");
    if (bar && !_rssManualPaused) bar.classList.remove("is-paused");
  }

  function scheduleHideNewsPreview() {
    clearTimeout(_npShowTimer);
    clearTimeout(_npHideTimer);
    _npHideTimer = setTimeout(() => {
      hideNewsPreviewNow();
    }, 240);
  }

  window.atmCopyNewsPostLink = function(btnEl, urlStr) {
    if (!urlStr || urlStr === "#") return;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(urlStr).catch(() => {});
    }
    window.portalUiSounds.play("tap");
    if (btnEl) {
      btnEl.classList.add("copied");
      const sp = btnEl.querySelector("span");
      const origTxt = sp ? sp.textContent : "";
      if (sp) sp.textContent = tr("Скопировано", "Nusxalandi");
      setTimeout(() => {
        if (btnEl) btnEl.classList.remove("copied");
        if (sp && origTxt) sp.textContent = origTxt;
      }, 1600);
    }
    if (typeof showToast === "function") {
      showToast(tr("Ссылка на пост скопирована", "Post havolasi nusxalandi"));
    }
  };

  window.atmHandleNewsImgError = function(imgEl) {
    if (!imgEl) return;
    const rawUrl = imgEl.getAttribute("data-orig-src") || "";
    const workerBase = getWorkerOriginSafe();
    if (rawUrl && workerBase && imgEl.dataset.proxyTried !== "1" && /(?:telesco\.pe|telegram\.org|cdn-telegram\.org|t\.me)/i.test(rawUrl)) {
      imgEl.dataset.proxyTried = "1";
      imgEl.src = `${workerBase}/img?url=${encodeURIComponent(rawUrl)}`;
      return;
    }
    if (imgEl.parentElement) imgEl.parentElement.classList.add("hidden");
  };

  async function fetchFullArticlePreview(articleUrl) {
    if (!articleUrl) return null;
    if (_articlePreviewCache.has(articleUrl)) return _articlePreviewCache.get(articleUrl);

    const workerBase = getWorkerOriginSafe();
    // 1. Через наш Cloudflare Worker /article
    if (workerBase) {
      try {
        const ctrl = new AbortController();
        const tmr = setTimeout(() => ctrl.abort(), 7000);
        const res = await fetch(`${workerBase}/article?url=${encodeURIComponent(articleUrl)}`, { signal: ctrl.signal });
        clearTimeout(tmr);
        if (res.ok) {
          const j = await res.json();
          if (j && j.ok && (j.excerpt || j.image || j.description)) {
            const data = {
              image: j.image || "",
              excerpt: j.excerpt || j.description || ""
            };
            _articlePreviewCache.set(articleUrl, data);
            return data;
          }
        }
      } catch (_) {}
    }

    // 2. Фолбэк через AllOrigins HTML parser
    try {
      const ctrl = new AbortController();
      const tmr = setTimeout(() => ctrl.abort(), 8000);
      const res = await fetch(`https://api.allorigins.win/raw?url=${encodeURIComponent(articleUrl)}`, { signal: ctrl.signal });
      clearTimeout(tmr);
      if (res.ok) {
        const html = await res.text();
        if (html && html.length > 200) {
          const doc = new DOMParser().parseFromString(html, "text/html");
          const ogImg = doc.querySelector('meta[property="og:image"], meta[name="twitter:image"]')?.getAttribute("content") || "";
          const ogDesc = doc.querySelector('meta[property="og:description"], meta[name="description"]')?.getAttribute("content") || "";
          doc.querySelectorAll("script, style, nav, header, footer, aside").forEach(n => n.remove());
          const scope = doc.querySelector("article, main") || doc.body;
          const ps = Array.from(scope ? scope.querySelectorAll("p") : [])
            .map(p => (p.textContent || "").replace(/\s+/g, " ").trim())
            .filter(t => t.length >= 45 && !/cookie|©|telegram|obuna/i.test(t))
            .slice(0, 4);
          let absImg = "";
          if (ogImg) {
            try { absImg = new URL(ogImg, articleUrl).href; } catch (_) { absImg = ogImg; }
          }
          const data = {
            image: absImg,
            excerpt: ps.length ? ps.join("\n\n").slice(0, 1100) : ogDesc
          };
          _articlePreviewCache.set(articleUrl, data);
          return data;
        }
      }
    } catch (_) {}

    return null;
  }

  async function fetchTelegramPostRichPreview(postUrl) {
    if (!postUrl) return null;
    if (_articlePreviewCache.has(postUrl)) return _articlePreviewCache.get(postUrl);
    const workerBase = getWorkerOriginSafe();
    if (!workerBase) return null;
    try {
      const ctrl = new AbortController();
      const tmr = setTimeout(() => ctrl.abort(), 6500);
      const res = await fetch(`${workerBase}/tg?url=${encodeURIComponent(postUrl)}`, { signal: ctrl.signal });
      clearTimeout(tmr);
      if (res.ok) {
        const j = await res.json();
        if (j && j.ok && (j.html || j.text)) {
          const data = {
            html: j.html || "",
            excerpt: j.text || "",
            image: Array.isArray(j.images) && j.images.length ? j.images[0] : ""
          };
          _articlePreviewCache.set(postUrl, data);
          return data;
        }
      }
    } catch (_) {}
    return null;
  }

  function renderNewsPreviewContent(card, item, enriched = null, isLoading = false) {
    const isTg = item.kind === "tg";
    card.classList.toggle("is-tg-card", isTg);

    const imgUrl = (enriched && enriched.image) || item.image || "";
    const cleanTitle = stripAllEmojisClient(item.title || "").replace(/\s+/g, " ").trim();
    const rawTgHtml = isTg ? ((enriched && enriched.html) || item.html || "") : "";
    const tgRichHtml = rawTgHtml ? sanitizeTelegramPostHtml(rawTgHtml, cleanTitle) : "";

    let plainBody = (enriched && enriched.excerpt) || item.description || tr("Откройте источник для просмотра полного содержания.", "Töliq matnni köriş uçun manbani oçing.");
    if (isTg) {
      plainBody = stripAllEmojisClient(plainBody).replace(/[ \t]+/g, " ").trim();
      // Убираем дублирование заголовка в обычном текстовом фолбэке
      const lines = plainBody.split(/\n+/);
      if (lines.length > 1 && normCompareHeadline(lines[0]) === normCompareHeadline(cleanTitle)) {
        plainBody = lines.slice(1).join("\n").trim();
      }
    }

    const timeStr = formatNewsShortTime(item.pubDate, item.ts);
    const safeLink = item.link || "#";

    const footHtml = isTg
      ? `
        <div class="atm-np-tg-actions">
          <button type="button" class="atm-np-tg-copy-btn" onclick="atmCopyNewsPostLink(this, '${esc(safeLink).replace(/'/g, "\\'")}')">
            ${NEWS_COPY_SVG}
            <span>${tr("Скопировать ссылку", "Havolani nusxalaş")}</span>
          </button>
          <a href="${esc(safeLink)}" target="_blank" rel="noopener noreferrer" class="atm-np-tg-open-link">
            ${NEWS_TG_SVG_MD}
            <span>${tr("Открыть источник", "Manbani oçiş")}</span>
          </a>
        </div>
      `
      : `
        <span style="font-size:11px; color:var(--text-muted); overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${esc(extractHostLabel(safeLink))}</span>
        <a href="${esc(safeLink)}" target="_blank" rel="noopener noreferrer" class="atm-np-open-link">
          <span>${tr("Открыть оригинал", "Asl maqolani oçiş")}</span>
          <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 6h-6a2 2 0 0 0 -2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-6"/><path d="M11 13l9 -9"/><path d="M15 4h5v5"/></svg>
        </a>
      `;

    const bodyBlockHtml = (isTg && tgRichHtml)
      ? `<div class="atm-np-excerpt is-tg-rich">${tgRichHtml}</div>`
      : `<div class="atm-np-excerpt">${esc(plainBody)}</div>`;

    card.innerHTML = `
      <div class="atm-np-img-wrap ${imgUrl ? "" : "hidden"}" id="atmNpImgWrap">
        ${imgUrl ? `<img src="${esc(imgUrl)}" data-orig-src="${esc(imgUrl)}" alt="${esc(cleanTitle)}" referrerpolicy="no-referrer" onerror="atmHandleNewsImgError(this)" />` : ""}
      </div>
      <div class="atm-np-body">
        <div class="atm-np-meta">
          <span class="atm-news-src-pill ${isTg ? "is-tg" : ""}">${isTg ? NEWS_TG_SVG_SM : ""}<span>${esc(item.sourceName)}</span></span>
          <span>${esc(timeStr)}</span>
        </div>
        <h4 class="atm-np-title">${esc(cleanTitle)}</h4>
        ${bodyBlockHtml}
        ${isLoading ? `<div class="atm-np-loading">${isTg ? tr("Загрузка оформления поста...", "Post formati yuklanmoqda...") : tr("Загрузка текста с сайта...", "Saytdan matn yuklanmoqda...")}</div>` : ""}
        <div class="atm-np-foot">${footHtml}</div>
      </div>
    `;
  }

  function positionNewsPreviewCard(card, anchorEl) {
    const r = anchorEl.getBoundingClientRect();
    const cw = card.offsetWidth || 420;
    const ch = card.offsetHeight || 360;
    const pad = 12;
    let left = r.left + r.width / 2 - cw / 2;
    if (left < pad) left = pad;
    if (left + cw + pad > window.innerWidth) left = window.innerWidth - cw - pad;
    let top = r.bottom + 8;
    if (top + ch + pad > window.innerHeight && r.top - ch - 8 > pad) {
      top = r.top - ch - 8;
    }
    if (top < pad) top = pad;
    card.style.left = `${Math.round(left)}px`;
    card.style.top = `${Math.round(top)}px`;
  }

  function showNewsPreviewFor(anchorEl, item) {
    if (!anchorEl || !item) return;
    _npActiveItem = item;
    const card = ensureNewsPreviewCardEl();
    const isTg = item.kind === "tg";
    const cached = item.link ? _articlePreviewCache.get(item.link) : null;

    if (isTg) {
      const needTgRich = Boolean(!item.html && item.link && !cached);
      renderNewsPreviewContent(card, item, cached, needTgRich);
      card.classList.remove("hidden");
      positionNewsPreviewCard(card, anchorEl);

      if (needTgRich) {
        fetchTelegramPostRichPreview(item.link).then((enriched) => {
          if (_npActiveItem !== item || card.classList.contains("hidden")) return;
          if (enriched && enriched.html) item.html = enriched.html;
          renderNewsPreviewContent(card, item, enriched, false);
          positionNewsPreviewCard(card, anchorEl);
        });
      }
      return;
    }

    const needFetch = Boolean(item.link && !cached);
    renderNewsPreviewContent(card, item, cached, needFetch);
    card.classList.remove("hidden");
    positionNewsPreviewCard(card, anchorEl);

    if (needFetch) {
      fetchFullArticlePreview(item.link).then((enriched) => {
        if (_npActiveItem !== item || card.classList.contains("hidden")) return;
        renderNewsPreviewContent(card, item, enriched, false);
        positionNewsPreviewCard(card, anchorEl);
      });
    }
  }

  window.renderNewsTickerBar = function() {
    const me = getMe();
    const dash = document.getElementById("view-dashboard");
    if (!me || !dash) return;

    const head = dash.querySelector(".page-header, .dash-header, .section-header");
    let bar = document.getElementById("atmNewsTickerBar");
    if (!bar) {
      bar = document.createElement("div");
      bar.id = "atmNewsTickerBar";
      bar.className = "atm-news-ticker-bar";
      if (head && head.parentElement) {
        head.insertAdjacentElement("afterend", bar);
      } else {
        dash.insertBefore(bar, dash.firstChild);
      }
    }

    bar.classList.toggle("is-paused", _rssManualPaused);

    const playSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><path d="M7 4v16l13 -8z"/></svg>`;
    const pauseSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><path d="M6 5m0 1a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v12a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1z"/><path d="M14 5m0 1a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v12a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1z"/></svg>`;
    const refSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><path d="M20 11a8.1 8.1 0 0 0 -15.5 -2m-.5 -4v4h4"/><path d="M4 13a8.1 8.1 0 0 0 15.5 2m.5 4v-4h-4"/></svg>`;
    const gearSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.325 4.317c.426 -1.756 2.924 -1.756 3.35 0a1.724 1.724 0 0 0 2.573 1.066c1.543 -.94 3.31 .826 2.37 2.37a1.724 1.724 0 0 0 1.065 2.572c1.756 .426 1.756 2.924 0 3.35a1.724 1.724 0 0 0 -1.066 2.573c.94 1.543 -.826 3.31 -2.37 2.37a1.724 1.724 0 0 0 -2.572 1.065c-.426 1.756 -2.924 1.756 -3.35 0a1.724 1.724 0 0 0 -2.573 -1.066c-1.543 .94 -3.31 -.826 -2.37 -2.37a1.724 1.724 0 0 0 -1.065 -2.572c-1.756 -.426 -1.756 -2.924 0 -3.35a1.724 1.724 0 0 0 1.066 -2.573c-.94 -1.543 .826 -3.31 2.37 -2.37c1 .608 2.296 .07 2.572 -1.065z"/><path d="M9 12a3 3 0 1 0 6 0a3 3 0 0 0 -6 0"/></svg>`;

    let marqueeInner = "";
    if (_rssItems.length) {
      const renderChunk = () => _rssItems.map((it, idx) => {
        const tm = formatNewsShortTime(it.pubDate, it.ts);
        const isTg = it.kind === "tg";
        return `
          <a href="${esc(it.link || "#")}" target="_blank" rel="noopener noreferrer" draggable="false" class="atm-news-item" data-rss-idx="${idx}">
            <span class="atm-news-src-pill ${isTg ? "is-tg" : ""}">${isTg ? NEWS_TG_SVG_SM : ""}<span>${esc(it.sourceName)}</span></span>
            <span>${esc(it.title)}</span>
            ${tm ? `<span class="atm-news-time">${esc(tm)}</span>` : ""}
          </a>
          <span class="atm-news-sep" aria-hidden="true"></span>
        `;
      }).join("");
      marqueeInner = `<div class="atm-news-track" style="transform:translate3d(${-_marquee.offset.toFixed(2)}px, 0, 0);">${renderChunk()}${renderChunk()}</div>`;
    } else if (_rssFetching) {
      marqueeInner = `<span style="font-size:12.5px; color:var(--text-muted); padding-left:6px;">${tr("Загрузка новостных лент и Telegram-каналов...", "Yangiliklar lentasi va Telegram-kanallar yuklanmoqda...")}</span>`;
    } else {
      marqueeInner = `<span style="font-size:12.5px; color:var(--text-muted); padding-left:6px;">${tr("Нет активных новостей. Проверьте источники в настройках.", "Faol yangiliklar yöq. Sozlamalarda manbalarni tekşiring.")}</span>`;
    }

    bar.innerHTML = `
      <span class="atm-news-badge">
        <span class="atm-news-live-dot"></span>
        <span>${tr("Новости", "Yangiliklar")}</span>
      </span>
      <div class="atm-news-marquee-wrap" id="atmNewsMarqueeWrap">${marqueeInner}</div>
      <div class="atm-news-controls">
        <button type="button" class="atm-news-ctrl-btn ${_rssManualPaused ? "active" : ""}" id="atmNewsPauseBtn" title="${_rssManualPaused ? tr("Продолжить ленту", "Lentani davom ettiriş") : tr("Пауза ленты", "Lentani töxtatiş")}">
          ${_rssManualPaused ? playSvg : pauseSvg}
        </button>
        <button type="button" class="atm-news-ctrl-btn ${_rssFetching ? "spinning" : ""}" id="atmNewsRefreshBtn" title="${tr("Обновить новости", "Yangiliklarni yangilaş")}">
          ${refSvg}
        </button>
        <button type="button" class="atm-news-ctrl-btn" id="atmNewsSettingsBtn" title="${tr("Управление источниками новостей (RSS и Telegram)", "Yangiliklar manbalarini boşqariş (RSS va Telegram)")}">
          ${gearSvg}
        </button>
      </div>
    `;

    requestAnimationFrame(applyRssMarqueeSpeedToTrack);

    const pauseBtn = document.getElementById("atmNewsPauseBtn");
    if (pauseBtn) {
      pauseBtn.onclick = () => {
        _rssManualPaused = !_rssManualPaused;
        window.portalUiSounds.play("tap");
        renderNewsTickerBar();
      };
    }
    const refBtn = document.getElementById("atmNewsRefreshBtn");
    if (refBtn) {
      refBtn.onclick = () => {
        window.portalUiSounds.play("tap");
        refreshAllRssFeeds(true);
      };
    }
    const setBtn = document.getElementById("atmNewsSettingsBtn");
    if (setBtn) {
      setBtn.onclick = () => {
        window.portalUiSounds.play("tap");
        openRssManagerModal();
      };
    }

    // Ручная прокрутка ленты новостей зажатой ЛКМ (и свайпом / горизонтальным колёсиком)
    ensureMarqueeGlobalDragListeners();
    const wrapEl = document.getElementById("atmNewsMarqueeWrap");
    if (wrapEl) {
      wrapEl.addEventListener("mouseenter", () => { _marquee.hovering = true; });
      wrapEl.addEventListener("mouseleave", () => { _marquee.hovering = false; });
      wrapEl.addEventListener("dragstart", (e) => e.preventDefault());
      wrapEl.addEventListener("mousedown", (e) => {
        if (e.button !== 0 || !_rssItems.length) return;
        e.preventDefault();
        _marquee.dragging = true;
        _marquee.dragMoved = false;
        _marquee.startX = e.clientX;
        _marquee.startOffset = _marquee.offset;
      });
      wrapEl.addEventListener("touchstart", (e) => {
        if (!_rssItems.length || !e.touches || e.touches.length !== 1) return;
        _marquee.dragging = true;
        _marquee.dragMoved = false;
        _marquee.startX = e.touches[0].clientX;
        _marquee.startOffset = _marquee.offset;
      }, { passive: true });
      wrapEl.addEventListener("wheel", (e) => {
        if (!_rssItems.length) return;
        if (Math.abs(e.deltaX) > 0 || e.shiftKey) {
          e.preventDefault();
          hideNewsPreviewNow();
          const track = getMarqueeTrackEl();
          if (!track) return;
          const halfW = track.scrollWidth / 2;
          const delta = Math.abs(e.deltaX) > 0 ? e.deltaX : e.deltaY;
          if (halfW > 20) {
            _marquee.offset = wrapMarqueeOffset(_marquee.offset + delta, halfW);
            track.style.transform = `translate3d(${-_marquee.offset.toFixed(2)}px, 0, 0)`;
          }
        }
      }, { passive: false });
      wrapEl.addEventListener("click", (e) => {
        if (Date.now() < _marquee.suppressClickUntil) {
          e.preventDefault();
          e.stopPropagation();
        }
      }, true);
    }

    // Привязываем hover-предпросмотр к заголовкам статей и постов
    bar.querySelectorAll(".atm-news-item").forEach(aEl => {
      aEl.addEventListener("mouseenter", () => {
        if (_marquee.dragging) return;
        const idx = Number(aEl.dataset.rssIdx);
        const item = _rssItems[idx];
        if (!item) return;
        clearTimeout(_npHideTimer);
        clearTimeout(_npShowTimer);
        _npShowTimer = setTimeout(() => {
          if (_marquee.dragging) return;
          showNewsPreviewFor(aEl, item);
        }, 230);
      });
      aEl.addEventListener("mouseleave", () => {
        scheduleHideNewsPreview();
      });
    });
  };

  // Модалка управления источниками новостей (2 вкладки: Веб-сайты / Телеграм-каналы)
  window.setRssManagerTab = function(tab) {
    _rssManagerTab = (tab === "tg") ? "tg" : "web";
    _rssEditingId = "";
    window.portalUiSounds.play("tap");
    renderRssManagerModalBody();
    const resetBtn = document.getElementById("atmRssResetDefaultsBtn");
    if (resetBtn) {
      resetBtn.style.visibility = _rssManagerTab === "web" ? "visible" : "hidden";
    }
  };

  function renderRssManagerModalBody() {
    const body = document.getElementById("atmRssManagerBody");
    if (!body) return;
    const webFeeds = loadRssFeedsConfig();
    const tgChannels = loadTgChannelsConfig();
    const isTgTab = _rssManagerTab === "tg";

    const curSpeed = loadRssMarqueeSpeed();
    const speedBoxHtml = `
      <div class="atm-rss-speed-box">
        <div class="atm-rss-speed-head">
          <span class="atm-rss-speed-title">
            <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0"/><path d="M12 12l3 -2"/><path d="M12 7v-2"/></svg>
            <span>${tr("Скорость бегущей строки", "Yuguruvçi satr tezligi")}</span>
          </span>
          <span class="atm-rss-speed-val" id="atmRssSpeedValBadge">${esc(getRssSpeedLabel(curSpeed))} (${curSpeed} px/s)</span>
        </div>
        <div class="atm-rss-speed-row">
          <span style="font-size:11px; color:var(--text-muted); font-weight:600;">${tr("Медленно", "Sekin")}</span>
          <input type="range" id="atmRssSpeedSlider" class="atm-rss-speed-slider" min="18" max="100" step="2" value="${curSpeed}" oninput="setRssMarqueeSpeed(this.value, true)" />
          <span style="font-size:11px; color:var(--text-muted); font-weight:600;">${tr("Быстро", "Tez")}</span>
        </div>
        <div class="atm-rss-speed-presets">
          ${RSS_SPEED_PRESETS.map(p => `
            <button type="button" class="atm-rss-speed-chip ${curSpeed === p.val ? "active" : ""}" data-speed-val="${p.val}" onclick="setRssMarqueeSpeed(${p.val}, false)">${esc(tr(p.ru, p.oz))}</button>
          `).join("")}
        </div>
      </div>
    `;

    const tabsHtml = `
      <div class="atm-rss-tabs">
        <button type="button" class="atm-rss-tab-btn ${!isTgTab ? "active" : ""}" onclick="setRssManagerTab('web')">
          ${NEWS_WEB_SVG_MD}
          <span>${tr("Веб-сайты", "Veb-saytlar")}</span>
          <span class="atm-rss-tab-cnt">${webFeeds.length}</span>
        </button>
        <button type="button" class="atm-rss-tab-btn is-tg ${isTgTab ? "active" : ""}" onclick="setRssManagerTab('tg')">
          ${NEWS_TG_SVG_MD}
          <span>${tr("Телеграм-каналы", "Telegram-kanallar")}</span>
          <span class="atm-rss-tab-cnt">${tgChannels.length}</span>
        </button>
      </div>
    `;

    let addFormHtml = "";
    let rowsHtml = "";

    if (!isTgTab) {
      addFormHtml = `
        <div class="atm-rss-add-form">
          <input type="text" id="atmRssNewName" class="atm-rss-input" placeholder="${tr("Название (напр. Daryo.uz)", "Nomi (mas. Daryo.uz)")}" maxlength="32" />
          <input type="url" id="atmRssNewUrl" class="atm-rss-input" placeholder="https://example.uz/rss" />
          <button type="button" class="btn-orange sm" style="height:38px; white-space:nowrap;" onclick="addCustomRssFeed()">+ ${tr("Добавить", "Qöşiş")}</button>
        </div>
      `;

      rowsHtml = webFeeds.map(f => {
        const stat = _rssFeedStats[f.id];
        const badgeTxt = !f.enabled
          ? tr("Выкл.", "Öçiq")
          : (stat ? (stat.ok ? `${stat.count} ${tr("шт.", "ta")}` : tr("Нет ответа", "Javob yöq")) : "—");
        const safeId = esc(f.id);

        if (_rssEditingId === f.id) {
          return `
            <div class="atm-rss-row">
              <div class="atm-rss-edit-grid">
                <input type="text" class="atm-rss-input" id="atmRssEditName" value="${esc(f.name)}" placeholder="${tr("Название", "Nomi")}" />
                <input type="url" class="atm-rss-input" id="atmRssEditUrl" value="${esc(f.url)}" placeholder="https://.../rss" />
                <button type="button" class="btn-orange sm" style="height:36px;" onclick="saveEditedRssFeed('${safeId}')">${tr("Сохранить", "Saqlaş")}</button>
                <button type="button" class="btn-export sm" style="height:36px;" onclick="cancelEditRssFeed()">${tr("Отмена", "Bekor")}</button>
              </div>
            </div>
          `;
        }

        return `
          <div class="atm-rss-row ${f.enabled ? "" : "disabled"}">
            <div class="atm-rss-row-info">
              <div class="atm-rss-row-name">
                <span>${esc(f.name)}</span>
                <span class="atm-news-src-pill">${esc(badgeTxt)}</span>
              </div>
              <div class="atm-rss-row-url" title="${esc(f.url)}">${esc(f.url)}</div>
            </div>
            <div class="atm-rss-row-actions">
              <button type="button" class="atm-news-ctrl-btn" onclick="toggleRssFeedEnabled('${safeId}')" title="${f.enabled ? tr("Отключить ленту", "Lentani öçiriş") : tr("Включить ленту", "Lentani yoqiş")}">
                <span class="atm-switch-track ${f.enabled ? "on" : ""}" style="transform:scale(0.75);"></span>
              </button>
              <button type="button" class="atm-news-ctrl-btn" onclick="startEditRssFeed('${safeId}')" title="${tr("Изменить", "Tahrirlaş")}">
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 20h4l10.5 -10.5a2.828 2.828 0 1 0 -4 -4l-10.5 10.5v4"/><path d="M13.5 6.5l4 4"/></svg>
              </button>
              <button type="button" class="atm-news-ctrl-btn" onclick="deleteRssFeedById('${safeId}')" title="${tr("Удалить", "Öçiriş")}">
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 7l16 0"/><path d="M10 11l0 6"/><path d="M14 11l0 6"/><path d="M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2 -2l1 -12"/><path d="M9 7v-3a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v3"/></svg>
              </button>
            </div>
          </div>
        `;
      }).join("");
    } else {
      addFormHtml = `
        <div class="atm-rss-add-form">
          <input type="text" id="atmTgNewName" class="atm-rss-input" placeholder="${tr("Название (необяз.)", "Nomi (ixtiyoriy)")}" maxlength="32" />
          <input type="text" id="atmTgNewUrl" class="atm-rss-input" placeholder="https://t.me/channel ${tr("или", "yoki")} @channel" />
          <button type="button" class="btn-orange sm" style="height:38px; white-space:nowrap; background:#229ED9; border-color:#229ED9;" onclick="addCustomTgChannel()">+ ${tr("Добавить", "Qöşiş")}</button>
        </div>
      `;

      rowsHtml = tgChannels.map(c => {
        const stat = _rssFeedStats[c.id];
        const badgeTxt = !c.enabled
          ? tr("Выкл.", "Öçiq")
          : (stat ? (stat.ok ? `${stat.count} ${tr("пост.", "post")}` : tr("Нет ответа", "Javob yöq")) : "—");
        const safeId = esc(c.id);

        if (_rssEditingId === c.id) {
          return `
            <div class="atm-rss-row">
              <div class="atm-rss-edit-grid">
                <input type="text" class="atm-rss-input" id="atmTgEditName" value="${esc(c.name)}" placeholder="${tr("Название", "Nomi")}" />
                <input type="text" class="atm-rss-input" id="atmTgEditUrl" value="${esc(c.url)}" placeholder="https://t.me/channel" />
                <button type="button" class="btn-orange sm" style="height:36px;" onclick="saveEditedTgChannel('${safeId}')">${tr("Сохранить", "Saqlaş")}</button>
                <button type="button" class="btn-export sm" style="height:36px;" onclick="cancelEditRssFeed()">${tr("Отмена", "Bekor")}</button>
              </div>
            </div>
          `;
        }

        return `
          <div class="atm-rss-row ${c.enabled ? "" : "disabled"}">
            <div class="atm-rss-row-info">
              <div class="atm-rss-row-name">
                <span class="atm-news-src-pill is-tg">${NEWS_TG_SVG_SM}<span>@${esc(c.username)}</span></span>
                <span>${esc(c.name)}</span>
                <span class="atm-news-src-pill">${esc(badgeTxt)}</span>
              </div>
              <div class="atm-rss-row-url" title="${esc(c.url)}">${esc(c.url)}</div>
            </div>
            <div class="atm-rss-row-actions">
              <button type="button" class="atm-news-ctrl-btn" onclick="toggleTgChannelEnabled('${safeId}')" title="${c.enabled ? tr("Отключить канал", "Kanalni öçiriş") : tr("Включить канал", "Kanalni yoqiş")}">
                <span class="atm-switch-track ${c.enabled ? "on" : ""}" style="transform:scale(0.75);"></span>
              </button>
              <button type="button" class="atm-news-ctrl-btn" onclick="startEditRssFeed('${safeId}')" title="${tr("Изменить", "Tahrirlaş")}">
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 20h4l10.5 -10.5a2.828 2.828 0 1 0 -4 -4l-10.5 10.5v4"/><path d="M13.5 6.5l4 4"/></svg>
              </button>
              <button type="button" class="atm-news-ctrl-btn" onclick="deleteTgChannelById('${safeId}')" title="${tr("Удалить", "Öçiriş")}">
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 7l16 0"/><path d="M10 11l0 6"/><path d="M14 11l0 6"/><path d="M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2 -2l1 -12"/><path d="M9 7v-3a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v3"/></svg>
              </button>
            </div>
          </div>
        `;
      }).join("");
    }

    const emptyMsg = isTgTab
      ? tr("Добавьте публичный Telegram-канал (например, https://t.me/channel или @username) — последние посты появятся в бегущей строке.", "Oçiq Telegram-kanal qöşing (masalan, https://t.me/channel yoki @username) — sönggi postlar yuguruvçi satrda çiqadi.")
      : tr("Список RSS пуст", "RSS röyxati böş");

    body.innerHTML = `
      ${speedBoxHtml}
      ${tabsHtml}
      ${addFormHtml}
      <div class="atm-rss-list">${rowsHtml || `<div class="st-meta" style="text-align:center; padding:18px; line-height:1.45;">${emptyMsg}</div>`}</div>
    `;

    const urlInp = document.getElementById(isTgTab ? "atmTgNewUrl" : "atmRssNewUrl");
    if (urlInp) {
      urlInp.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          if (isTgTab) addCustomTgChannel();
          else addCustomRssFeed();
        }
      });
    }
  }

  window.openRssManagerModal = function() {
    _rssEditingId = "";
    let modal = document.getElementById("atmRssManagerModal");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "atmRssManagerModal";
      modal.className = "modal-backdrop hidden";
      modal.style.zIndex = "1550";
      modal.addEventListener("click", () => modal.classList.add("hidden"));
      document.body.appendChild(modal);
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && !modal.classList.contains("hidden")) modal.classList.add("hidden");
      });
    }

    modal.innerHTML = `
      <div class="modal-box" onclick="event.stopPropagation()">
        <div class="modal-head">
          <div>
            <h3 class="modal-title">${tr("Настройка источников новостей", "Yangiliklar manbalarini sozlaş")}</h3>
            <div class="st-meta">${tr("RSS-ленты веб-сайтов и публичные Telegram-каналы для бегущей строки", "Yuguruvçi satr uçun veb-saytlar RSS va oçiq Telegram-kanallar")}</div>
          </div>
          <button type="button" class="icon-circle-btn sm" onclick="document.getElementById('atmRssManagerModal')?.classList.add('hidden')">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6l-12 12"/><path d="M6 6l12 12"/></svg>
          </button>
        </div>
        <div class="modal-body" id="atmRssManagerBody"></div>
        <div class="modal-foot" style="justify-content:space-between;">
          <button type="button" id="atmRssResetDefaultsBtn" class="btn-export sm" style="visibility:${_rssManagerTab === "web" ? "visible" : "hidden"};" onclick="resetDefaultRssFeeds()">${tr("Сбросить по умолчанию", "Standart lentalarga qaytariş")}</button>
          <button type="button" class="btn-export" onclick="document.getElementById('atmRssManagerModal')?.classList.add('hidden')">${tr("Закрыть", "Yopiş")}</button>
        </div>
      </div>
    `;
    renderRssManagerModalBody();
    modal.classList.remove("hidden");
  };

  window.addCustomRssFeed = function() {
    const nameInp = document.getElementById("atmRssNewName");
    const urlInp = document.getElementById("atmRssNewUrl");
    const rawUrl = String(urlInp ? urlInp.value : "").trim();
    if (!/^https?:\/\/.+/i.test(rawUrl)) {
      if (typeof showToast === "function") showToast(tr("Введите корректную RSS-ссылку (http:// или https://)", "Töğri RSS havolasini kiriting (http:// yoki https://)"), { type: "warning" });
      return;
    }
    const name = String(nameInp ? nameInp.value : "").trim() || extractHostLabel(rawUrl);
    const list = loadRssFeedsConfig();
    list.push({ id: `rss_${Date.now()}`, name, url: rawUrl, enabled: true });
    saveRssFeedsConfig(list);
    window.portalUiSounds.play("save");
    renderRssManagerModalBody();
    refreshAllRssFeeds(true);
    if (typeof showToast === "function") showToast(`${tr("RSS-лента добавлена", "RSS lenta qöşildi")}: ${name}`);
  };

  window.addCustomTgChannel = function() {
    const nameInp = document.getElementById("atmTgNewName");
    const urlInp = document.getElementById("atmTgNewUrl");
    const parsed = parseTgChannelInput(urlInp ? urlInp.value : "");
    if (!parsed) {
      if (typeof showToast === "function") showToast(tr("Введите ссылку t.me/канал или @username публичного канала", "Oçiq kanalning t.me/kanal havolasini yoki @username ni kiriting"), { type: "warning" });
      return;
    }
    const list = loadTgChannelsConfig();
    if (list.some(c => c.username.toLowerCase() === parsed.username.toLowerCase())) {
      if (typeof showToast === "function") showToast(tr("Этот Telegram-канал уже добавлен", "Bu Telegram-kanal allaqaçon qöşilgan"), { type: "warning" });
      return;
    }
    const name = String(nameInp ? nameInp.value : "").trim() || `@${parsed.username}`;
    list.push({ id: `tg_${Date.now()}`, name, username: parsed.username, url: parsed.url, enabled: true });
    saveTgChannelsConfig(list);
    window.portalUiSounds.play("save");
    renderRssManagerModalBody();
    refreshAllRssFeeds(true);
    if (typeof showToast === "function") showToast(`${tr("Telegram-канал добавлен", "Telegram-kanal qöşildi")}: ${name}`);
  };

  window.startEditRssFeed = function(feedId) {
    _rssEditingId = feedId;
    renderRssManagerModalBody();
  };

  window.cancelEditRssFeed = function() {
    _rssEditingId = "";
    renderRssManagerModalBody();
  };

  window.saveEditedRssFeed = function(feedId) {
    const newName = String(document.getElementById("atmRssEditName")?.value || "").trim();
    const newUrl = String(document.getElementById("atmRssEditUrl")?.value || "").trim();
    if (!/^https?:\/\/.+/i.test(newUrl)) {
      if (typeof showToast === "function") showToast(tr("Введите корректную RSS-ссылку", "Töğri RSS havolasini kiriting"), { type: "warning" });
      return;
    }
    const list = loadRssFeedsConfig().map(f => (
      f.id === feedId ? { ...f, name: newName || extractHostLabel(newUrl), url: newUrl } : f
    ));
    saveRssFeedsConfig(list);
    _rssEditingId = "";
    window.portalUiSounds.play("save");
    renderRssManagerModalBody();
    refreshAllRssFeeds(true);
    if (typeof showToast === "function") showToast(tr("RSS-лента обновлена", "RSS lenta yangilandi"));
  };

  window.saveEditedTgChannel = function(channelId) {
    const newName = String(document.getElementById("atmTgEditName")?.value || "").trim();
    const parsed = parseTgChannelInput(document.getElementById("atmTgEditUrl")?.value || "");
    if (!parsed) {
      if (typeof showToast === "function") showToast(tr("Введите корректную ссылку t.me/канал или @username", "Töğri t.me/kanal havolasini yoki @username ni kiriting"), { type: "warning" });
      return;
    }
    const list = loadTgChannelsConfig().map(c => (
      c.id === channelId ? { ...c, name: newName || `@${parsed.username}`, username: parsed.username, url: parsed.url } : c
    ));
    saveTgChannelsConfig(list);
    _rssEditingId = "";
    window.portalUiSounds.play("save");
    renderRssManagerModalBody();
    refreshAllRssFeeds(true);
    if (typeof showToast === "function") showToast(tr("Telegram-канал обновлён", "Telegram-kanal yangilandi"));
  };

  window.toggleRssFeedEnabled = function(feedId) {
    const list = loadRssFeedsConfig().map(f => (f.id === feedId ? { ...f, enabled: !f.enabled } : f));
    saveRssFeedsConfig(list);
    window.portalUiSounds.play("tap");
    renderRssManagerModalBody();
    refreshAllRssFeeds(true);
  };

  window.toggleTgChannelEnabled = function(channelId) {
    const list = loadTgChannelsConfig().map(c => (c.id === channelId ? { ...c, enabled: !c.enabled } : c));
    saveTgChannelsConfig(list);
    window.portalUiSounds.play("tap");
    renderRssManagerModalBody();
    refreshAllRssFeeds(true);
  };

  window.deleteRssFeedById = function(feedId) {
    const list = loadRssFeedsConfig().filter(f => f.id !== feedId);
    saveRssFeedsConfig(list);
    if (_rssEditingId === feedId) _rssEditingId = "";
    window.portalUiSounds.play("tap");
    renderRssManagerModalBody();
    refreshAllRssFeeds(true);
    if (typeof showToast === "function") showToast(tr("RSS-лента удалена", "RSS lenta öçirildi"));
  };

  window.deleteTgChannelById = function(channelId) {
    const list = loadTgChannelsConfig().filter(c => c.id !== channelId);
    saveTgChannelsConfig(list);
    if (_rssEditingId === channelId) _rssEditingId = "";
    window.portalUiSounds.play("tap");
    renderRssManagerModalBody();
    refreshAllRssFeeds(true);
    if (typeof showToast === "function") showToast(tr("Telegram-канал удалён", "Telegram-kanal öçirildi"));
  };

  window.resetDefaultRssFeeds = function() {
    saveRssFeedsConfig(DEFAULT_RSS_FEEDS.map(f => ({ ...f })));
    _rssEditingId = "";
    window.portalUiSounds.play("save");
    renderRssManagerModalBody();
    refreshAllRssFeeds(true);
    if (typeof showToast === "function") showToast(tr("Восстановлены стандартные RSS-ленты", "Standart RSS lentalar tiklandi"));
  };



  // ---------- 6B. СКВОЗНОЙ АУДИО / ВИДЕО ПЛЕЕР YOUTUBE С ПЛЕЙЛИСТОМ (ДАШБОРД + ВСЕ ВКЛАДКИ) ----------
  const YTP_STORAGE_KEY = "mytutors_yt_player_v1";

  const _ytp = {
    playlist: [],
    currentTrack: null, // { videoId, title, channel, channelAvatar, thumbnail, durationText }
    isPlaying: false,
    isBuffering: false,
    isVideoModalOpen: false,
    dockMinimized: false,
    dockVisible: false,
    lastPopoverAnchor: null,
    currentTime: 0,
    duration: 0,
    volume: 75,
    muted: false,
    prevVolume: 75,
    searchQuery: "",
    searchResults: [],
    searchLoading: false,
    searchError: "",
    popoverTab: "search", // "search" | "playlist"
    isSeeking: false,
    seekPreviewPct: 0,
    ytApiReady: false,
    ytApiLoading: false,
    ytPlayer: null,
    ytPlayerReady: false,
    pendingLoadId: null,
    tickTimer: null,
    searchDebounce: null,
    scrollRaf: 0
  };

  function loadYtPlayerPersisted() {
    try {
      const raw = JSON.parse(localStorage.getItem(YTP_STORAGE_KEY) || "null");
      if (raw && typeof raw === "object") {
        if (Array.isArray(raw.playlist)) {
          _ytp.playlist = raw.playlist.filter(x => x && x.videoId).slice(0, 100);
        }
        if (typeof raw.volume === "number" && raw.volume >= 0 && raw.volume <= 100) {
          _ytp.volume = Math.round(raw.volume);
          _ytp.prevVolume = _ytp.volume || 75;
        }
        if (typeof raw.muted === "boolean") _ytp.muted = raw.muted;
        if (typeof raw.dockMinimized === "boolean") _ytp.dockMinimized = raw.dockMinimized;
      }
    } catch (_) {}
  }

  function saveYtPlayerPersisted() {
    try {
      localStorage.setItem(YTP_STORAGE_KEY, JSON.stringify({
        playlist: _ytp.playlist.slice(0, 100),
        volume: _ytp.volume,
        muted: _ytp.muted,
        dockMinimized: _ytp.dockMinimized
      }));
    } catch (_) {}
  }

  loadYtPlayerPersisted();

  const YTP_ICONS = {
    music: `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M3 17a3 3 0 1 0 6 0a3 3 0 0 0 -6 0"/><path d="M13 17a3 3 0 1 0 6 0a3 3 0 0 0 -6 0"/><path d="M9 17v-13h10v13"/><path d="M9 8h10"/></svg>`,
    prev: `<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M6 5a1 1 0 0 1 1 1v12a1 1 0 1 1 -2 0v-12a1 1 0 0 1 1 -1z"/><path d="M18.49 5.13a1 1 0 0 1 1.51 .86v12.02a1 1 0 0 1 -1.51 .86l-9.98 -6.01a1 1 0 0 1 0 -1.72l9.98 -6.01z"/></svg>`,
    next: `<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M18 5a1 1 0 0 1 1 1v12a1 1 0 1 1 -2 0v-12a1 1 0 0 1 1 -1z"/><path d="M5.51 5.13a1 1 0 0 0 -1.51 .86v12.02a1 1 0 0 0 1.51 .86l9.98 -6.01a1 1 0 0 0 0 -1.72l-9.98 -6.01z"/></svg>`,
    play: `<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M6 4v16a1 1 0 0 0 1.524 .852l13 -8a1 1 0 0 0 0 -1.704l-13 -8a1 1 0 0 0 -1.524 .852z"/></svg>`,
    pause: `<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M9 4h-2a2 2 0 0 0 -2 2v12a2 2 0 0 0 2 2h2a2 2 0 0 0 2 -2v-12a2 2 0 0 0 -2 -2z"/><path d="M17 4h-2a2 2 0 0 0 -2 2v12a2 2 0 0 0 2 2h2a2 2 0 0 0 2 -2v-12a2 2 0 0 0 -2 -2z"/></svg>`,
    spinner: `<svg class="ytp-spin" xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 3a9 9 0 1 0 9 9"/></svg>`,
    plus: `<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 5l0 14"/><path d="M5 12l14 0"/></svg>`,
    check: `<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5l10 -10"/></svg>`,
    dots: `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><circle cx="5" cy="12" r="1.75"/><circle cx="12" cy="12" r="1.75"/><circle cx="19" cy="12" r="1.75"/></svg>`,
    video: `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M15 10l4.553 -2.276a1 1 0 0 1 1.447 .894v6.764a1 1 0 0 1 -1.447 .894l-4.553 -2.276v-4z"/><path d="M3 6m0 2a2 2 0 0 1 2 -2h8a2 2 0 0 1 2 2v8a2 2 0 0 1 -2 2h-8a2 2 0 0 1 -2 -2z"/></svg>`,
    volHigh: `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M13 4.88c0 -.85 -1.03 -1.28 -1.64 -.68l-3.79 3.8h-2.57a2 2 0 0 0 -2 2v4a2 2 0 0 0 2 2h2.57l3.79 3.8c.61 .6 1.64 .17 1.64 -.68v-14.24z"/><path d="M16.5 8.5a1 1 0 0 1 1.41 0a5 5 0 0 1 0 7a1 1 0 0 1 -1.41 -1.42a3 3 0 0 0 0 -4.16a1 1 0 0 1 0 -1.42z"/></svg>`,
    volMute: `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M15 8a5 5 0 0 1 1.912 4.934m-1.377 2.602a5 5 0 0 1 -.535 .464"/><path d="M6 15h-2a1 1 0 0 1 -1 -1v-4a1 1 0 0 1 1 -1h2l3.5 -4.5a.8 .8 0 0 1 1.5 .5v14a.8 .8 0 0 1 -1.5 .5l-3.5 -4.5"/><path d="M3 3l18 18"/></svg>`,
    search: `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M10 10m-7 0a7 7 0 1 0 14 0a7 7 0 1 0 -14 0"/><path d="M21 21l-6 -6"/></svg>`,
    playlist: `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 17m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"/><path d="M17 17v-13h4"/><path d="M13 5h-10"/><path d="M3 9l10 0"/><path d="M9 13h-6"/></svg>`,
    trash: `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7l16 0"/><path d="M10 11l0 6"/><path d="M14 11l0 6"/><path d="M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2 -2l1 -12"/><path d="M9 7v-3a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v3"/></svg>`,
    stop: `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M5 5m0 2a2 2 0 0 1 2 -2h10a2 2 0 0 1 2 2v10a2 2 0 0 1 -2 2h-10a2 2 0 0 1 -2 -2z"/></svg>`,
    minimize: `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6l6 -6"/></svg>`,
    expand: `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 15l6 -6l6 6"/></svg>`,
    close: `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6l-12 12"/><path d="M6 6l12 12"/></svg>`
  };

  function ensureYtPlayerStyles() {
    if (document.getElementById("portalYtPlayerStyles")) return;
    const st = document.createElement("style");
    st.id = "portalYtPlayerStyles";
    st.textContent = `
      /* ===== 6B. СКВОЗНОЙ YOUTUBE АУДИО / ВИДЕО ПЛЕЕР ===== */
      #dashYtPlayerWrap {
        display: inline-flex;
        align-items: center;
        max-width: 100%;
      }
      /* Неактивное ("серое") состояние — в точном стиле информеров погоды и валют */
      .ytp-idle-pill {
        display: inline-flex;
        align-items: center;
        gap: 7px;
        height: 30px;
        padding: 0 12px 0 10px;
        border-radius: 999px;
        border: 1px solid var(--border);
        background: rgba(241, 245, 249, 0.82);
        backdrop-filter: blur(8px);
        -webkit-backdrop-filter: blur(8px);
        color: var(--text-muted);
        font-family: inherit;
        font-size: 12px;
        font-weight: 600;
        cursor: pointer;
        white-space: nowrap;
        transition: border-color 0.16s ease, background-color 0.16s ease, color 0.16s ease, transform 0.15s ease;
      }
      body.dark .ytp-idle-pill {
        background: rgba(30, 35, 48, 0.72);
        color: #94a3b8;
      }
      .ytp-idle-pill:hover {
        border-color: var(--accent, #ff6b3d);
        color: var(--text);
        transform: translateY(-1px);
      }
      .ytp-idle-ico {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        opacity: 0.78;
      }
      .ytp-idle-badge {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-width: 18px;
        height: 18px;
        padding: 0 5px;
        border-radius: 999px;
        background: rgba(100, 116, 139, 0.16);
        color: var(--text-muted);
        font-size: 10.5px;
        font-weight: 700;
      }
      .ytp-idle-pill.is-video-minimized {
        border-color: rgba(var(--accent-rgb, 255, 107, 61), 0.45);
        color: var(--accent, #ff6b3d);
        background: rgba(var(--accent-rgb, 255, 107, 61), 0.1);
      }

      /* Активный плеер (гармоничная адаптация под светлую и тёмную темы + синхронизация акцента) */
      .ytp-active-bar {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        height: 34px;
        padding: 3px 5px;
        border-radius: 999px;
        border: 1px solid var(--border);
        background: rgba(255, 255, 255, 0.88);
        backdrop-filter: blur(12px) saturate(165%);
        -webkit-backdrop-filter: blur(12px) saturate(165%);
        box-shadow: 0 4px 16px rgba(15, 23, 42, 0.06);
        color: var(--text);
        max-width: 100%;
        transition: border-color 0.2s ease, background-color 0.2s ease, box-shadow 0.2s ease;
      }
      body.dark .ytp-active-bar {
        background: rgba(20, 23, 31, 0.94);
        border-color: rgba(255, 255, 255, 0.11);
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.45);
      }
      .ytp-active-bar:hover {
        border-color: rgba(var(--accent-rgb, 255, 107, 61), 0.42);
      }

      /* Сквозная плавающая капсула для всех вкладок (и при скролле ниже шапки дашборда) */
      .ytp-global-dock {
        position: fixed;
        left: 50%;
        bottom: 18px;
        z-index: 920;
        max-width: calc(100vw - 24px);
        transform: translate3d(-50%, 16px, 0) scale(0.97);
        opacity: 0;
        pointer-events: none;
        transition: transform 0.24s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.2s ease, bottom 0.2s ease;
      }
      .ytp-global-dock.is-visible {
        transform: translate3d(-50%, 0, 0) scale(1);
        opacity: 1;
        pointer-events: auto;
      }
      .ytp-global-dock .ytp-active-bar {
        height: 40px;
        padding: 4px 7px;
        gap: 6px;
        background: rgba(255, 255, 255, 0.94);
        backdrop-filter: blur(18px) saturate(180%);
        -webkit-backdrop-filter: blur(18px) saturate(180%);
        border-color: rgba(var(--accent-rgb, 255, 107, 61), 0.28);
        box-shadow: 0 14px 36px rgba(15, 23, 42, 0.16), 0 2px 8px rgba(15, 23, 42, 0.06);
      }
      body.dark .ytp-global-dock .ytp-active-bar {
        background: rgba(18, 21, 29, 0.95);
        border-color: rgba(var(--accent-rgb, 255, 107, 61), 0.34);
        box-shadow: 0 16px 42px rgba(0, 0, 0, 0.62);
      }
      .ytp-global-dock .ytp-cluster {
        height: 30px;
        padding: 0 4px;
      }
      .ytp-global-dock .ytp-ico-btn {
        width: 26px;
        height: 24px;
      }
      .ytp-global-dock .ytp-avatar-box {
        width: 28px;
        height: 28px;
        border-radius: 8px;
      }
      .ytp-global-dock .ytp-seek-bar {
        height: 30px;
        width: clamp(200px, 26vw, 350px);
      }
      .ytp-global-dock .ytp-video-btn,
      .ytp-global-dock .ytp-vol-bar {
        height: 30px;
      }

      /* Свёрнутый компактный режим сквозного дока */
      .ytp-dock-compact {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        height: 38px;
        padding: 4px 6px 4px 5px;
        border-radius: 999px;
        border: 1px solid rgba(var(--accent-rgb, 255, 107, 61), 0.32);
        background: rgba(255, 255, 255, 0.94);
        backdrop-filter: blur(18px) saturate(180%);
        -webkit-backdrop-filter: blur(18px) saturate(180%);
        box-shadow: 0 12px 32px rgba(15, 23, 42, 0.16);
        color: var(--text);
        max-width: min(92vw, 320px);
      }
      body.dark .ytp-dock-compact {
        background: rgba(18, 21, 29, 0.95);
        box-shadow: 0 14px 36px rgba(0, 0, 0, 0.58);
      }
      .ytp-eq-bars {
        display: inline-flex;
        align-items: flex-end;
        gap: 2px;
        height: 12px;
        padding: 0 2px;
        flex-shrink: 0;
      }
      .ytp-eq-bars i {
        display: block;
        width: 2.5px;
        border-radius: 2px;
        background: var(--accent, #ff6b3d);
        height: 4px;
      }
      .ytp-eq-bars.is-playing i:nth-child(1) { animation: ytpEq 0.72s ease-in-out infinite alternate; }
      .ytp-eq-bars.is-playing i:nth-child(2) { animation: ytpEq 0.54s ease-in-out 0.15s infinite alternate; }
      .ytp-eq-bars.is-playing i:nth-child(3) { animation: ytpEq 0.66s ease-in-out 0.3s infinite alternate; }
      @keyframes ytpEq {
        from { height: 3px; }
        to   { height: 12px; }
      }
      .ytp-dock-compact-title {
        font-size: 12px;
        font-weight: 700;
        color: var(--text);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        max-width: 155px;
        cursor: pointer;
      }

      /* Адаптивная высота дока на средних и узких экранах (чтобы не пересекаться с floating-controls и кнопкой чата) */
      @media (max-width: 1280px) {
        .ytp-global-dock {
          bottom: 72px;
        }
      }

      .ytp-cluster {
        display: inline-flex;
        align-items: center;
        gap: 1px;
        height: 26px;
        padding: 0 3px;
        border-radius: 999px;
        background: rgba(15, 23, 42, 0.055);
        flex-shrink: 0;
      }
      body.dark .ytp-cluster {
        background: rgba(255, 255, 255, 0.08);
      }
      .ytp-ico-btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 24px;
        height: 22px;
        padding: 0;
        border: none;
        border-radius: 999px;
        background: transparent;
        color: var(--text);
        cursor: pointer;
        transition: background-color 0.14s ease, color 0.14s ease, opacity 0.14s ease, transform 0.12s ease;
      }
      .ytp-ico-btn:hover:not(:disabled) {
        background: rgba(var(--accent-rgb, 255, 107, 61), 0.14);
        color: var(--accent, #ff6b3d);
      }
      .ytp-ico-btn:active:not(:disabled) {
        transform: scale(0.92);
      }
      .ytp-ico-btn:disabled {
        opacity: 0.3;
        cursor: default;
      }
      .ytp-ico-btn.is-saved {
        color: var(--accent, #ff6b3d);
      }
      @keyframes ytpSpin {
        from { transform: rotate(0deg); }
        to { transform: rotate(360deg); }
      }
      .ytp-spin {
        animation: ytpSpin 0.85s linear infinite;
      }

      /* Аватарка канала */
      .ytp-avatar-box {
        width: 24px;
        height: 24px;
        border-radius: 7px;
        overflow: hidden;
        flex-shrink: 0;
        background: rgba(var(--accent-rgb, 255, 107, 61), 0.12);
        color: var(--accent, #ff6b3d);
        border: 1px solid var(--border);
        display: inline-flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        padding: 0;
      }
      .ytp-avatar-box img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
      }

      /* Центральная шкала времени с двойным контрастным слоем и ping-pong бегущей строкой */
      .ytp-seek-bar {
        position: relative;
        width: clamp(210px, 24vw, 340px);
        height: 26px;
        border-radius: 999px;
        overflow: hidden;
        background: rgba(15, 23, 42, 0.075);
        cursor: pointer;
        user-select: none;
        touch-action: none;
        flex-shrink: 1;
        min-width: 165px;
      }
      body.dark .ytp-seek-bar {
        background: rgba(255, 255, 255, 0.1);
      }
      .ytp-seek-fill {
        position: absolute;
        top: 0;
        bottom: 0;
        left: 0;
        width: var(--ytp-pct, 0%);
        background: var(--accent, #ff6b3d);
        pointer-events: none;
        transition: width 0.12s linear;
      }
      .ytp-seek-bar.is-dragging .ytp-seek-fill {
        transition: none;
      }
      .ytp-seek-layer {
        position: absolute;
        inset: 0;
        display: flex;
        align-items: center;
        gap: 7px;
        padding: 0 9px;
        pointer-events: none;
        font-size: 11.5px;
        font-weight: 700;
        line-height: 1;
      }
      .ytp-seek-layer.base {
        color: var(--text);
      }
      .ytp-seek-layer.base .ytp-time-cur,
      .ytp-seek-layer.base .ytp-time-rem {
        color: var(--text-muted);
      }
      .ytp-seek-layer.overlay {
        color: #ffffff;
        clip-path: inset(0 calc(100% - var(--ytp-pct, 0%)) 0 0);
        -webkit-clip-path: inset(0 calc(100% - var(--ytp-pct, 0%)) 0 0);
        transition: clip-path 0.12s linear, -webkit-clip-path 0.12s linear;
      }
      .ytp-seek-bar.is-dragging .ytp-seek-layer.overlay {
        transition: none;
      }
      .ytp-seek-layer.overlay .ytp-time-cur,
      .ytp-seek-layer.overlay .ytp-time-rem {
        color: rgba(255, 255, 255, 0.9);
      }
      .ytp-time-cur,
      .ytp-time-rem {
        font-size: 10.5px;
        font-weight: 700;
        font-variant-numeric: tabular-nums;
        flex-shrink: 0;
      }
      .ytp-title-viewport {
        flex: 1 1 auto;
        min-width: 0;
        overflow: hidden;
        white-space: nowrap;
        text-align: center;
      }
      .ytp-title-viewport.has-overflow {
        text-align: left;
      }
      .ytp-title-track {
        display: inline-block;
        white-space: nowrap;
        will-change: transform;
      }
      @keyframes ytpPingPong {
        0%, 14%   { transform: translate3d(0, 0, 0); }
        45%, 56%  { transform: translate3d(var(--ytp-shift, 0px), 0, 0); }
        88%, 100% { transform: translate3d(0, 0, 0); }
      }
      .ytp-title-track.is-marquee {
        animation: ytpPingPong var(--ytp-dur, 10s) ease-in-out infinite;
      }

      /* Кнопка Video (слева от громкости) */
      .ytp-video-btn {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        height: 26px;
        padding: 0 10px;
        border: none;
        border-radius: 999px;
        background: rgba(15, 23, 42, 0.055);
        color: var(--text);
        font-family: inherit;
        font-size: 11.5px;
        font-weight: 700;
        cursor: pointer;
        white-space: nowrap;
        flex-shrink: 0;
        transition: background-color 0.15s ease, color 0.15s ease, transform 0.12s ease;
      }
      body.dark .ytp-video-btn {
        background: rgba(255, 255, 255, 0.08);
      }
      .ytp-video-btn:hover {
        background: var(--accent, #ff6b3d);
        color: #ffffff;
      }
      .ytp-video-btn:active {
        transform: scale(0.95);
      }

      /* Панель громкости (синхронизирована с цветом акцента) */
      .ytp-vol-bar {
        position: relative;
        width: 68px;
        height: 26px;
        border-radius: 999px;
        overflow: hidden;
        background: rgba(15, 23, 42, 0.075);
        cursor: pointer;
        user-select: none;
        touch-action: none;
        flex-shrink: 0;
      }
      body.dark .ytp-vol-bar {
        background: rgba(255, 255, 255, 0.1);
      }
      .ytp-vol-fill {
        position: absolute;
        top: 0;
        bottom: 0;
        left: 0;
        width: var(--ytp-vol, 75%);
        background: var(--accent, #ff6b3d);
        pointer-events: none;
      }
      .ytp-vol-ico-layer {
        position: absolute;
        inset: 0;
        display: flex;
        align-items: center;
        padding-left: 7px;
        pointer-events: none;
      }
      .ytp-vol-ico-layer.base {
        color: var(--text);
      }
      .ytp-vol-ico-layer.overlay {
        color: #ffffff;
        clip-path: inset(0 calc(100% - var(--ytp-vol, 75%)) 0 0);
        -webkit-clip-path: inset(0 calc(100% - var(--ytp-vol, 75%)) 0 0);
      }
      .ytp-vol-mute-hit {
        position: absolute;
        left: 0;
        top: 0;
        bottom: 0;
        width: 24px;
        z-index: 3;
        background: transparent;
        border: none;
        cursor: pointer;
        padding: 0;
      }

      /* Поповер поиска YouTube и плейлиста (под/над плеером) */
      .ytp-popover {
        position: fixed;
        z-index: 1510;
        width: min(94vw, 410px);
        padding: 12px;
        border-radius: 18px;
        background: rgba(255, 255, 255, 0.96);
        backdrop-filter: blur(18px) saturate(170%);
        -webkit-backdrop-filter: blur(18px) saturate(170%);
        border: 1px solid var(--border);
        box-shadow: 0 20px 52px rgba(15, 23, 42, 0.2);
        color: var(--text);
        display: flex;
        flex-direction: column;
        gap: 10px;
      }
      body.dark .ytp-popover {
        background: rgba(22, 26, 36, 0.96);
        box-shadow: 0 22px 54px rgba(0, 0, 0, 0.56);
      }
      .ytp-popover.hidden {
        display: none !important;
      }
      .ytp-pop-tabs {
        display: flex;
        align-items: center;
        gap: 6px;
      }
      .ytp-pop-tab {
        flex: 1;
        height: 32px;
        border-radius: 10px;
        border: 1px solid var(--border);
        background: var(--surface-alt);
        color: var(--text-muted);
        font-family: inherit;
        font-size: 12px;
        font-weight: 700;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
        cursor: pointer;
        transition: all 0.15s ease;
      }
      .ytp-pop-tab.active {
        background: rgba(var(--accent-rgb, 255, 107, 61), 0.13);
        border-color: var(--accent, #ff6b3d);
        color: var(--accent, #ff6b3d);
      }
      .ytp-search-row {
        display: flex;
        align-items: center;
        gap: 6px;
      }
      .ytp-search-inp-wrap {
        position: relative;
        flex: 1;
        display: flex;
        align-items: center;
      }
      .ytp-search-inp-wrap > svg {
        position: absolute;
        left: 10px;
        color: var(--text-muted);
        pointer-events: none;
      }
      .ytp-search-inp {
        width: 100%;
        height: 38px;
        padding: 0 12px 0 33px;
        border-radius: 11px;
        border: 1px solid var(--border);
        background: var(--surface-alt);
        color: var(--text);
        font-family: inherit;
        font-size: 12.5px;
        outline: none;
        transition: border-color 0.16s ease, box-shadow 0.16s ease;
      }
      .ytp-search-inp:focus {
        border-color: var(--accent, #ff6b3d);
        background: var(--surface);
        box-shadow: 0 0 0 3px rgba(var(--accent-rgb, 255, 107, 61), 0.14);
      }
      .ytp-search-go {
        height: 38px;
        padding: 0 13px;
        border-radius: 11px;
        border: none;
        background: var(--accent, #ff6b3d);
        color: #ffffff;
        font-family: inherit;
        font-size: 12.5px;
        font-weight: 700;
        cursor: pointer;
        white-space: nowrap;
        transition: opacity 0.15s ease, transform 0.12s ease;
      }
      .ytp-search-go:hover { opacity: 0.92; }
      .ytp-search-go:active { transform: scale(0.96); }

      .ytp-results-list {
        display: flex;
        flex-direction: column;
        gap: 5px;
        max-height: 310px;
        overflow-y: auto;
        padding-right: 2px;
      }
      .ytp-res-item {
        display: flex;
        align-items: center;
        gap: 9px;
        padding: 7px 8px;
        border-radius: 12px;
        border: 1px solid var(--border);
        background: var(--surface-alt);
        cursor: pointer;
        transition: border-color 0.14s ease, background-color 0.14s ease;
      }
      .ytp-res-item:hover {
        border-color: var(--accent, #ff6b3d);
        background: rgba(var(--accent-rgb, 255, 107, 61), 0.06);
      }
      .ytp-res-item.is-current {
        border-color: var(--accent, #ff6b3d);
        background: rgba(var(--accent-rgb, 255, 107, 61), 0.11);
      }
      .ytp-res-thumb {
        width: 38px;
        height: 38px;
        border-radius: 9px;
        overflow: hidden;
        flex-shrink: 0;
        background: var(--surface);
        border: 1px solid var(--border);
        display: flex;
        align-items: center;
        justify-content: center;
        color: var(--text-muted);
      }
      .ytp-res-thumb img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
      }
      .ytp-res-meta {
        flex: 1;
        min-width: 0;
      }
      .ytp-res-title {
        font-size: 12.5px;
        font-weight: 700;
        color: var(--text);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        line-height: 1.3;
      }
      .ytp-res-sub {
        font-size: 11px;
        color: var(--text-muted);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        margin-top: 2px;
      }
      .ytp-res-dur {
        font-size: 10.5px;
        font-weight: 700;
        color: var(--text-muted);
        padding: 2px 6px;
        border-radius: 6px;
        background: var(--surface);
        border: 1px solid var(--border);
        flex-shrink: 0;
      }
      .ytp-res-act-btn {
        width: 28px;
        height: 28px;
        border-radius: 8px;
        border: 1px solid var(--border);
        background: var(--surface);
        color: var(--text-muted);
        display: inline-flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        flex-shrink: 0;
        transition: all 0.14s ease;
      }
      .ytp-res-act-btn:hover {
        border-color: var(--accent, #ff6b3d);
        color: var(--accent, #ff6b3d);
      }
      .ytp-res-act-btn.danger:hover {
        border-color: #ef4444;
        color: #ef4444;
        background: rgba(239, 68, 68, 0.1);
      }
      .ytp-res-act-btn.saved {
        border-color: rgba(var(--accent-rgb, 255, 107, 61), 0.45);
        color: var(--accent, #ff6b3d);
        background: rgba(var(--accent-rgb, 255, 107, 61), 0.1);
      }
      .ytp-pop-empty {
        text-align: center;
        padding: 18px 10px;
        font-size: 12px;
        color: var(--text-muted);
        line-height: 1.45;
      }
      .ytp-pop-foot {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        padding-top: 8px;
        border-top: 1px solid var(--border);
      }

      /* Контекстное меню кнопки «...» */
      .ytp-more-menu {
        position: fixed;
        z-index: 1525;
        min-width: 210px;
        padding: 6px;
        border-radius: 14px;
        background: rgba(255, 255, 255, 0.96);
        backdrop-filter: blur(16px) saturate(165%);
        -webkit-backdrop-filter: blur(16px) saturate(165%);
        border: 1px solid var(--border);
        box-shadow: 0 16px 40px rgba(15, 23, 42, 0.2);
        display: flex;
        flex-direction: column;
        gap: 2px;
      }
      body.dark .ytp-more-menu {
        background: rgba(22, 26, 36, 0.96);
        box-shadow: 0 18px 44px rgba(0, 0, 0, 0.52);
      }
      .ytp-more-menu.hidden {
        display: none !important;
      }
      .ytp-more-item {
        display: flex;
        align-items: center;
        gap: 8px;
        width: 100%;
        padding: 8px 10px;
        border: none;
        border-radius: 9px;
        background: transparent;
        color: var(--text);
        font-family: inherit;
        font-size: 12.5px;
        font-weight: 600;
        text-align: left;
        cursor: pointer;
        transition: background-color 0.13s ease, color 0.13s ease;
      }
      .ytp-more-item:hover:not(:disabled) {
        background: var(--surface-alt);
        color: var(--accent, #ff6b3d);
      }
      .ytp-more-item.danger {
        color: #dc2626;
      }
      body.dark .ytp-more-item.danger {
        color: #f87171;
      }
      .ytp-more-item.danger:hover:not(:disabled) {
        background: rgba(239, 68, 68, 0.12);
        color: #dc2626;
      }
      .ytp-more-item:disabled {
        opacity: 0.4;
        cursor: default;
      }
      .ytp-more-sep {
        height: 1px;
        background: var(--border);
        margin: 3px 6px;
      }

      /* Lightbox-модалка видео-просмотра */
      .ytp-video-modal {
        position: fixed;
        inset: 0;
        z-index: 2040;
        background: rgba(8, 11, 18, 0.84);
        backdrop-filter: blur(10px);
        -webkit-backdrop-filter: blur(10px);
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 20px;
      }
      .ytp-video-modal.hidden {
        display: none !important;
      }
      .ytp-video-box {
        width: min(94vw, 900px);
        background: #11151d;
        border: 1px solid #343b49;
        border-radius: 20px;
        box-shadow: 0 28px 70px rgba(0, 0, 0, 0.55);
        overflow: hidden;
        display: flex;
        flex-direction: column;
      }
      .ytp-video-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        padding: 13px 16px;
        color: #eef2f8;
        background: #181d27;
        border-bottom: 1px solid #343b49;
      }
      .ytp-video-head-left {
        display: flex;
        align-items: center;
        gap: 10px;
        min-width: 0;
        flex: 1;
      }
      .ytp-video-head-title {
        font-size: 14px;
        font-weight: 800;
        color: #eef2f8;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      #ytpVideoModal .icon-circle-btn {
        color: #eef2f8;
        background: #202633;
        border-color: #3b4352;
      }
      .ytp-video-stage-wrap {
        padding: 14px;
        background: #0b0e14;
      }
      .ytp-video-stage-placeholder {
        width: 100%;
        aspect-ratio: 16 / 9;
        border-radius: 12px;
        background: #000000;
      }

      /* Единый постоянный контейнер YouTube IFrame (никогда не перезагружается при переключении Аудио ↔ Видео и смене вкладок!) */
      #ytpPersistentHost {
        position: fixed;
        left: -9999px;
        top: -9999px;
        width: 320px;
        height: 180px;
        opacity: 0.001;
        pointer-events: none;
        z-index: -1;
        overflow: hidden;
        background: #000000;
      }
      #ytpPersistentHost.in-video-modal {
        z-index: 2060;
        opacity: 1;
        pointer-events: auto;
        border-radius: 12px;
        box-shadow: 0 8px 28px rgba(0, 0, 0, 0.35);
      }
      #ytpPersistentHost iframe {
        width: 100% !important;
        height: 100% !important;
        border: 0 !important;
        display: block;
      }

      @media (max-width: 780px) {
        .ytp-active-bar {
          height: auto !important;
          flex-wrap: wrap;
          border-radius: 16px;
          padding: 5px 6px !important;
        }
        .ytp-seek-bar {
          width: 100% !important;
          order: 10;
        }
        .ytp-global-dock {
          bottom: 14px;
          width: calc(100vw - 20px);
          max-width: 440px;
        }
        .ytp-global-dock .ytp-active-bar {
          width: 100%;
          justify-content: space-between;
        }
      }
    `;
    document.head.appendChild(st);
  }

  function formatYtpTime(sec) {
    const s = Math.max(0, Math.floor(Number(sec) || 0));
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const r = s % 60;
    if (h > 0) return `${h}:${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
    return `${m}:${String(r).padStart(2, "0")}`;
  }

  function formatTrackDisplayTitle(track) {
    if (!track) return "";
    const ch = String(track.channel || "").trim();
    const ti = String(track.title || "").trim();
    if (ch && ti) {
      if (ti.toLowerCase().includes(ch.toLowerCase())) return ti;
      return `${ch} — ${ti}`;
    }
    return ti || ch || track.videoId || "";
  }

  function isTrackInPlaylist(videoId) {
    return Boolean(videoId && _ytp.playlist.some(t => t && t.videoId === videoId));
  }

  function extractYouTubeVideoId(rawStr) {
    const s = String(rawStr || "").trim();
    if (!s) return "";
    const patterns = [
      /(?:youtube\.com\/watch\?.*v=|youtu\.be\/|youtube\.com\/embed\/|youtube\.com\/shorts\/|music\.youtube\.com\/watch\?.*v=)([A-Za-z0-9_-]{11})/,
      /^([A-Za-z0-9_-]{11})$/
    ];
    for (const pat of patterns) {
      const m = s.match(pat);
      if (m && m[1]) return m[1];
    }
    return "";
  }

  function updateMediaSessionMetadata() {
    if (typeof navigator === "undefined" || !("mediaSession" in navigator)) return;
    try {
      if (!_ytp.currentTrack) {
        navigator.mediaSession.metadata = null;
        navigator.mediaSession.playbackState = "none";
        return;
      }
      const trk = _ytp.currentTrack;
      if (typeof MediaMetadata !== "undefined") {
        const art = [];
        if (trk.channelAvatar) art.push({ src: trk.channelAvatar, sizes: "176x176", type: "image/jpeg" });
        if (trk.thumbnail) art.push({ src: trk.thumbnail, sizes: "480x360", type: "image/jpeg" });
        navigator.mediaSession.metadata = new MediaMetadata({
          title: trk.title || trk.videoId,
          artist: trk.channel || "YouTube",
          album: "MyTutors Portal",
          artwork: art
        });
      }
      navigator.mediaSession.playbackState = _ytp.isPlaying ? "playing" : "paused";
      navigator.mediaSession.setActionHandler("play", () => { if (!_ytp.isPlaying) toggleYtpPlayPause(); });
      navigator.mediaSession.setActionHandler("pause", () => { if (_ytp.isPlaying) toggleYtpPlayPause(); });
      navigator.mediaSession.setActionHandler("previoustrack", _ytp.playlist.length ? () => playPrevInPlaylist() : null);
      navigator.mediaSession.setActionHandler("nexttrack", _ytp.playlist.length ? () => playNextInPlaylist() : null);
    } catch (_) {}
  }

  function ensurePersistentYtHost() {
    let host = document.getElementById("ytpPersistentHost");
    if (!host) {
      host = document.createElement("div");
      host.id = "ytpPersistentHost";
      host.innerHTML = `<div id="ytpIframeMount"></div>`;
      document.body.appendChild(host);
    }
    return host;
  }

  function loadYouTubeIframeApi() {
    if (window.YT && window.YT.Player) {
      _ytp.ytApiReady = true;
      initYouTubePlayerInstance();
      return;
    }
    if (_ytp.ytApiLoading) return;
    _ytp.ytApiLoading = true;

    const prevCb = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = function() {
      _ytp.ytApiReady = true;
      _ytp.ytApiLoading = false;
      if (typeof prevCb === "function") {
        try { prevCb(); } catch (_) {}
      }
      initYouTubePlayerInstance();
    };

    const tag = document.createElement("script");
    tag.src = "https://www.youtube.com/iframe_api";
    tag.async = true;
    document.head.appendChild(tag);
  }

  function initYouTubePlayerInstance() {
    if (_ytp.ytPlayer || !(window.YT && window.YT.Player)) return;
    ensurePersistentYtHost();
    const initialId = _ytp.pendingLoadId || (_ytp.currentTrack ? _ytp.currentTrack.videoId : "");
    if (!initialId) return;

    _ytp.ytPlayer = new window.YT.Player("ytpIframeMount", {
      width: "100%",
      height: "100%",
      videoId: initialId,
      playerVars: {
        autoplay: 1,
        controls: 1,
        rel: 0,
        modestbranding: 1,
        playsinline: 1,
        enablejsapi: 1,
        origin: window.location.origin
      },
      events: {
        onReady: (ev) => {
          _ytp.ytPlayerReady = true;
          try {
            if (_ytp.muted) ev.target.mute();
            else {
              ev.target.unMute();
              ev.target.setVolume(_ytp.volume);
            }
            if (_ytp.pendingLoadId && _ytp.pendingLoadId !== initialId) {
              ev.target.loadVideoById(_ytp.pendingLoadId);
            } else {
              ev.target.playVideo();
            }
          } catch (_) {}
          _ytp.pendingLoadId = null;
          startYtpProgressTick();
        },
        onStateChange: (ev) => {
          const YTState = window.YT && window.YT.PlayerState ? window.YT.PlayerState : {};
          if (ev.data === YTState.PLAYING) {
            _ytp.isPlaying = true;
            _ytp.isBuffering = false;
            try {
              const d = ev.target.getDuration();
              if (d > 0) _ytp.duration = d;
            } catch (_) {}
            startYtpProgressTick();
            updateYtPlayerBarDom(false);
            updateMediaSessionMetadata();
          } else if (ev.data === YTState.PAUSED) {
            _ytp.isPlaying = false;
            _ytp.isBuffering = false;
            updateYtPlayerBarDom(false);
            updateMediaSessionMetadata();
          } else if (ev.data === YTState.BUFFERING) {
            _ytp.isBuffering = true;
            updateYtPlayerBarDom(false);
          } else if (ev.data === YTState.ENDED) {
            _ytp.isPlaying = false;
            _ytp.isBuffering = false;
            handleYtpTrackEnded();
          }
        },
        onError: () => {
          _ytp.isPlaying = false;
          _ytp.isBuffering = false;
          updateYtPlayerBarDom(false);
          if (typeof showToast === "function") {
            showToast(tr(
              "Автор видео запретил воспроизведение на внешних сайтах. Выберите другой ролик.",
              "Video muallifi taşqi saytlarda ijroni çeklagan. Boşqa rolik tanlang."
            ));
          }
          if (_ytp.playlist.length > 1 && _ytp.currentTrack && isTrackInPlaylist(_ytp.currentTrack.videoId)) {
            setTimeout(() => playNextInPlaylist(), 900);
          }
        }
      }
    });
  }

  function startYtpProgressTick() {
    if (_ytp.tickTimer) return;
    _ytp.tickTimer = setInterval(() => {
      if (!_ytp.ytPlayer || !_ytp.ytPlayerReady || !_ytp.currentTrack) return;
      try {
        const cur = Number(_ytp.ytPlayer.getCurrentTime()) || 0;
        const dur = Number(_ytp.ytPlayer.getDuration()) || 0;
        if (dur > 0) _ytp.duration = dur;
        if (!_ytp.isSeeking) {
          _ytp.currentTime = cur;
          syncYtpSeekBarVisuals();
        }
      } catch (_) {}
    }, 250);
  }

  function stopYtpProgressTick() {
    if (_ytp.tickTimer) {
      clearInterval(_ytp.tickTimer);
      _ytp.tickTimer = null;
    }
  }

  function playTrackObject(track) {
    if (!track || !track.videoId) return;
    _ytp.currentTrack = {
      videoId: track.videoId,
      title: track.title || track.videoId,
      channel: track.channel || "YouTube",
      channelAvatar: track.channelAvatar || "",
      thumbnail: track.thumbnail || `https://i.ytimg.com/vi/${track.videoId}/hqdefault.jpg`,
      durationText: track.durationText || ""
    };
    _ytp.currentTime = 0;
    _ytp.duration = 0;
    _ytp.isPlaying = true;
    _ytp.isBuffering = true;

    renderAllYtPlayerSurfaces(true);
    updateMediaSessionMetadata();
    if (_ytp.isVideoModalOpen) {
      syncVideoModalHeaderAndStage();
    }

    if (_ytp.ytPlayer && _ytp.ytPlayerReady) {
      try {
        _ytp.ytPlayer.loadVideoById(_ytp.currentTrack.videoId);
        if (_ytp.muted) _ytp.ytPlayer.mute();
        else {
          _ytp.ytPlayer.unMute();
          _ytp.ytPlayer.setVolume(_ytp.volume);
        }
      } catch (_) {}
      startYtpProgressTick();
    } else {
      _ytp.pendingLoadId = _ytp.currentTrack.videoId;
      loadYouTubeIframeApi();
    }

    // Если аватарка канала отсутствует — догружаем через воркер /yt-info
    if (!_ytp.currentTrack.channelAvatar) {
      enrichTrackAvatarAsync(_ytp.currentTrack.videoId);
    }
  }

  async function enrichTrackAvatarAsync(videoId) {
    const workerBase = getWorkerOriginSafe();
    if (!workerBase || !videoId) return;
    try {
      const ctrl = new AbortController();
      const tmr = setTimeout(() => ctrl.abort(), 5000);
      const res = await fetch(`${workerBase}/yt-info?id=${encodeURIComponent(videoId)}`, { signal: ctrl.signal });
      clearTimeout(tmr);
      if (!res.ok) return;
      const json = await res.json();
      if (json && json.ok && json.channelAvatar) {
        if (_ytp.currentTrack && _ytp.currentTrack.videoId === videoId) {
          _ytp.currentTrack.channelAvatar = json.channelAvatar;
          if (json.channel && _ytp.currentTrack.channel === "YouTube") _ytp.currentTrack.channel = json.channel;
          if (json.title && _ytp.currentTrack.title === videoId) _ytp.currentTrack.title = json.title;
          renderAllYtPlayerSurfaces(true);
          updateMediaSessionMetadata();
        }
        const plItem = _ytp.playlist.find(x => x.videoId === videoId);
        if (plItem) {
          plItem.channelAvatar = json.channelAvatar;
          saveYtPlayerPersisted();
        }
      }
    } catch (_) {}
  }

  function handleYtpTrackEnded() {
    if (_ytp.playlist.length > 0) {
      const curId = _ytp.currentTrack ? _ytp.currentTrack.videoId : "";
      const idx = _ytp.playlist.findIndex(x => x.videoId === curId);
      const nextIdx = (idx === -1) ? 0 : ((idx + 1) % _ytp.playlist.length);
      playTrackObject(_ytp.playlist[nextIdx]);
    } else {
      _ytp.currentTime = _ytp.duration;
      syncYtpSeekBarVisuals();
      updateYtPlayerBarDom(false);
      updateMediaSessionMetadata();
    }
  }

  function toggleYtpPlayPause() {
    if (!_ytp.currentTrack) {
      if (_ytp.playlist.length > 0) {
        playTrackObject(_ytp.playlist[0]);
      } else {
        toggleYtSearchPopover(getActiveYtPopoverAnchor(), "search");
      }
      return;
    }
    if (!_ytp.ytPlayer || !_ytp.ytPlayerReady) {
      playTrackObject(_ytp.currentTrack);
      return;
    }
    try {
      if (_ytp.isPlaying) {
        _ytp.ytPlayer.pauseVideo();
      } else {
        _ytp.ytPlayer.playVideo();
      }
    } catch (_) {}
  }

  function playPrevInPlaylist() {
    if (!_ytp.playlist.length) return;
    const curId = _ytp.currentTrack ? _ytp.currentTrack.videoId : "";
    const idx = _ytp.playlist.findIndex(x => x.videoId === curId);
    const prevIdx = idx <= 0 ? (_ytp.playlist.length - 1) : (idx - 1);
    playTrackObject(_ytp.playlist[prevIdx]);
  }

  function playNextInPlaylist() {
    if (!_ytp.playlist.length) return;
    const curId = _ytp.currentTrack ? _ytp.currentTrack.videoId : "";
    const idx = _ytp.playlist.findIndex(x => x.videoId === curId);
    const nextIdx = (idx === -1) ? 0 : ((idx + 1) % _ytp.playlist.length);
    playTrackObject(_ytp.playlist[nextIdx]);
  }

  function toggleTrackInPlaylist(track) {
    if (!track || !track.videoId) return;
    const idx = _ytp.playlist.findIndex(x => x.videoId === track.videoId);
    if (idx !== -1) {
      _ytp.playlist.splice(idx, 1);
      saveYtPlayerPersisted();
      if (typeof showToast === "function") {
        showToast(tr("Трек удалён из плейлиста", "Trek pleylistdan öçirildi"));
      }
    } else {
      _ytp.playlist.push({
        videoId: track.videoId,
        title: track.title || track.videoId,
        channel: track.channel || "YouTube",
        channelAvatar: track.channelAvatar || "",
        thumbnail: track.thumbnail || `https://i.ytimg.com/vi/${track.videoId}/hqdefault.jpg`,
        durationText: track.durationText || ""
      });
      saveYtPlayerPersisted();
      if (typeof showToast === "function") {
        showToast(tr("Трек сохранён в плейлист", "Trek pleylistga saqlandi"));
      }
    }
    updateYtPlayerBarDom(false);
    updateMediaSessionMetadata();
    const pop = document.getElementById("ytpSearchPopover");
    if (pop && !pop.classList.contains("hidden")) renderYtPopoverBody(pop);
  }

  function clearYtPlaylist() {
    if (!_ytp.playlist.length) return;
    _ytp.playlist = [];
    saveYtPlayerPersisted();
    updateYtPlayerBarDom(false);
    updateMediaSessionMetadata();
    const pop = document.getElementById("ytpSearchPopover");
    if (pop && !pop.classList.contains("hidden")) renderYtPopoverBody(pop);
    if (typeof showToast === "function") {
      showToast(tr("Плейлист очищен", "Pleylist tozalandi"));
    }
  }

  function stopAndResetYtPlayer() {
    closeYtVideoModal(false);
    closeYtMoreMenu();
    closeYtSearchPopover();
    if (_ytp.ytPlayer && _ytp.ytPlayerReady) {
      try { _ytp.ytPlayer.stopVideo(); } catch (_) {}
    }
    stopYtpProgressTick();
    _ytp.currentTrack = null;
    _ytp.isPlaying = false;
    _ytp.isBuffering = false;
    _ytp.currentTime = 0;
    _ytp.duration = 0;
    renderAllYtPlayerSurfaces(true);
    updateMediaSessionMetadata();
  }

  function setYtpVolumeValue(volPct) {
    const v = Math.max(0, Math.min(100, Math.round(volPct)));
    _ytp.volume = v;
    _ytp.muted = (v === 0);
    if (v > 0) _ytp.prevVolume = v;
    saveYtPlayerPersisted();
    if (_ytp.ytPlayer && _ytp.ytPlayerReady) {
      try {
        if (_ytp.muted) _ytp.ytPlayer.mute();
        else {
          _ytp.ytPlayer.unMute();
          _ytp.ytPlayer.setVolume(v);
        }
      } catch (_) {}
    }
    syncYtpVolumeVisuals();
  }

  function toggleYtpMute() {
    if (_ytp.muted || _ytp.volume === 0) {
      setYtpVolumeValue(_ytp.prevVolume > 0 ? _ytp.prevVolume : 70);
    } else {
      _ytp.prevVolume = _ytp.volume;
      setYtpVolumeValue(0);
    }
  }

  function toggleYtpDockMinimized() {
    _ytp.dockMinimized = !_ytp.dockMinimized;
    saveYtPlayerPersisted();
    closeYtMoreMenu();
    closeYtSearchPopover();
    renderYtGlobalDock(true);
  }

  function syncYtpSeekBarVisuals() {
    const bars = document.querySelectorAll(".ytp-seek-bar");
    if (!bars.length) return;
    const dur = _ytp.duration > 0 ? _ytp.duration : 0;
    const pct = _ytp.isSeeking
      ? _ytp.seekPreviewPct
      : (dur > 0 ? Math.max(0, Math.min(100, (_ytp.currentTime / dur) * 100)) : 0);
    const pctCss = `${pct.toFixed(2)}%`;

    const curSec = _ytp.isSeeking && dur > 0 ? (dur * pct / 100) : _ytp.currentTime;
    const curTxt = formatYtpTime(curSec);
    const remTxt = dur > 0
      ? `-${formatYtpTime(Math.max(0, dur - curSec))}`
      : (_ytp.currentTrack && _ytp.currentTrack.durationText ? _ytp.currentTrack.durationText : "0:00");

    bars.forEach(bar => {
      bar.style.setProperty("--ytp-pct", pctCss);
      bar.querySelectorAll(".ytp-time-cur").forEach(el => { el.textContent = curTxt; });
      bar.querySelectorAll(".ytp-time-rem").forEach(el => { el.textContent = remTxt; });
    });
  }

  function syncYtpVolumeVisuals() {
    const volBars = document.querySelectorAll(".ytp-vol-bar");
    if (!volBars.length) return;
    const effVol = _ytp.muted ? 0 : _ytp.volume;
    const volCss = `${effVol}%`;
    const icoHtml = effVol === 0 ? YTP_ICONS.volMute : YTP_ICONS.volHigh;
    volBars.forEach(volBar => {
      volBar.style.setProperty("--ytp-vol", volCss);
      volBar.querySelectorAll(".ytp-vol-ico-layer").forEach(el => { el.innerHTML = icoHtml; });
    });
  }

  function updateYtpMarqueeMeasurement() {
    const bars = document.querySelectorAll(".ytp-seek-bar");
    if (!bars.length) return;
    bars.forEach(bar => {
      const vps = bar.querySelectorAll(".ytp-title-viewport");
      const tracks = bar.querySelectorAll(".ytp-title-track");
      if (!vps.length || !tracks.length) return;

      tracks.forEach(tEl => { tEl.classList.remove("is-marquee"); });
      vps.forEach(vp => { vp.classList.remove("has-overflow"); });

      const vpW = vps[0].clientWidth || 0;
      const textW = tracks[0].scrollWidth || 0;
      if (vpW > 0 && textW > vpW + 4) {
        const overflowPx = Math.ceil(textW - vpW + 6);
        const durSec = Math.max(7, Math.min(24, (overflowPx / 24) + 4.5));
        vps.forEach(vp => vp.classList.add("has-overflow"));
        tracks.forEach(tEl => {
          tEl.style.setProperty("--ytp-shift", `-${overflowPx}px`);
          tEl.style.setProperty("--ytp-dur", `${durSec.toFixed(1)}s`);
        });
        requestAnimationFrame(() => {
          tracks.forEach(tEl => tEl.classList.add("is-marquee"));
        });
      }
    });
  }

  // ---------- ПОИСК ПО YOUTUBE (CLOUDFLARE WORKER -> PIPED / INVIDIOUS FALLBACK -> DIRECT LINK) ----------
  function parseDurationSecToText(sec) {
    const n = Number(sec);
    if (!Number.isFinite(n) || n <= 0) return "";
    return formatYtpTime(n);
  }

  async function searchYouTubeVideos(rawQuery) {
    const q = String(rawQuery || "").trim();
    if (!q) return [];

    // 0. Если вставлена прямая ссылка YouTube или 11-символьный ID
    const directId = extractYouTubeVideoId(q);
    if (directId) {
      const workerBase = getWorkerOriginSafe();
      if (workerBase) {
        try {
          const ctrl = new AbortController();
          const tmr = setTimeout(() => ctrl.abort(), 6000);
          const r = await fetch(`${workerBase}/yt-info?id=${encodeURIComponent(directId)}`, { signal: ctrl.signal });
          clearTimeout(tmr);
          if (r.ok) {
            const j = await r.json();
            if (j && j.ok && j.videoId) {
              return [{
                videoId: j.videoId,
                title: j.title || directId,
                channel: j.channel || "YouTube",
                channelAvatar: j.channelAvatar || "",
                thumbnail: j.thumbnail || `https://i.ytimg.com/vi/${directId}/hqdefault.jpg`,
                durationText: j.duration || ""
              }];
            }
          }
        } catch (_) {}
      }
      try {
        const oe = await fetch(`https://www.youtube.com/oembed?url=${encodeURIComponent(`https://www.youtube.com/watch?v=${directId}`)}&format=json`);
        if (oe.ok) {
          const j = await oe.json();
          return [{
            videoId: directId,
            title: j.title || directId,
            channel: j.author_name || "YouTube",
            channelAvatar: "",
            thumbnail: j.thumbnail_url || `https://i.ytimg.com/vi/${directId}/hqdefault.jpg`,
            durationText: ""
          }];
        }
      } catch (_) {}
      return [{
        videoId: directId,
        title: `YouTube (${directId})`,
        channel: "YouTube",
        channelAvatar: "",
        thumbnail: `https://i.ytimg.com/vi/${directId}/hqdefault.jpg`,
        durationText: ""
      }];
    }

    // 1. Основной быстрый поиск через наш Cloudflare Worker (/yt-search?q=...)
    const workerBase = getWorkerOriginSafe();
    if (workerBase) {
      try {
        const ctrl = new AbortController();
        const tmr = setTimeout(() => ctrl.abort(), 7500);
        const res = await fetch(`${workerBase}/yt-search?q=${encodeURIComponent(q)}`, { signal: ctrl.signal });
        clearTimeout(tmr);
        if (res.ok) {
          const json = await res.json();
          if (json && json.ok && Array.isArray(json.items) && json.items.length) {
            return json.items.map(it => ({
              videoId: it.videoId,
              title: it.title || it.videoId,
              channel: it.channel || "YouTube",
              channelAvatar: it.channelAvatar || "",
              thumbnail: it.thumbnail || `https://i.ytimg.com/vi/${it.videoId}/hqdefault.jpg`,
              durationText: it.duration || ""
            })).filter(it => it.videoId);
          }
        }
      } catch (_) {}
    }

    // 2. Резервные публичные CORS-зеркала Piped API
    const pipedMirrors = [
      "https://pipedapi.kavin.rocks",
      "https://api.piped.private.coffee",
      "https://pipedapi.adminforge.de"
    ];
    for (const host of pipedMirrors) {
      try {
        const ctrl = new AbortController();
        const tmr = setTimeout(() => ctrl.abort(), 5500);
        const res = await fetch(`${host}/search?q=${encodeURIComponent(q)}&filter=videos`, { signal: ctrl.signal });
        clearTimeout(tmr);
        if (!res.ok) continue;
        const json = await res.json();
        const rawItems = Array.isArray(json && json.items) ? json.items : (Array.isArray(json) ? json : []);
        const mapped = rawItems
          .filter(it => it && (it.url || it.videoId))
          .map(it => {
            const vid = it.videoId || extractYouTubeVideoId(`https://youtube.com${it.url || ""}`);
            return {
              videoId: vid,
              title: it.title || vid,
              channel: it.uploaderName || it.author || "YouTube",
              channelAvatar: it.uploaderAvatar || "",
              thumbnail: it.thumbnail || `https://i.ytimg.com/vi/${vid}/hqdefault.jpg`,
              durationText: parseDurationSecToText(it.duration)
            };
          })
          .filter(it => it.videoId)
          .slice(0, 12);
        if (mapped.length) return mapped;
      } catch (_) {}
    }

    // 3. Резервные Invidious API
    const invMirrors = [
      "https://inv.nadeko.net",
      "https://yewtu.be"
    ];
    for (const host of invMirrors) {
      try {
        const ctrl = new AbortController();
        const tmr = setTimeout(() => ctrl.abort(), 5500);
        const res = await fetch(`${host}/api/v1/search?q=${encodeURIComponent(q)}&type=video`, { signal: ctrl.signal });
        clearTimeout(tmr);
        if (!res.ok) continue;
        const arr = await res.json();
        if (!Array.isArray(arr) || !arr.length) continue;
        const mapped = arr
          .filter(it => it && it.videoId)
          .map(it => ({
            videoId: it.videoId,
            title: it.title || it.videoId,
            channel: it.author || "YouTube",
            channelAvatar: "",
            thumbnail: `https://i.ytimg.com/vi/${it.videoId}/hqdefault.jpg`,
            durationText: parseDurationSecToText(it.lengthSeconds)
          }))
          .slice(0, 12);
        if (mapped.length) return mapped;
      } catch (_) {}
    }

    throw new Error("SEARCH_UNAVAILABLE");
  }

  async function runYtSearchFromPopover() {
    const inp = document.getElementById("ytpSearchInput");
    const q = (inp ? inp.value : _ytp.searchQuery).trim();
    _ytp.searchQuery = q;
    if (!q) {
      _ytp.searchResults = [];
      _ytp.searchError = "";
      renderYtPopoverResultsOnly();
      return;
    }

    _ytp.searchLoading = true;
    _ytp.searchError = "";
    renderYtPopoverResultsOnly();

    try {
      const items = await searchYouTubeVideos(q);
      if (_ytp.searchQuery !== q) return;
      _ytp.searchResults = items;
      _ytp.searchLoading = false;
      if (!items.length) {
        _ytp.searchError = tr("По вашему запросу ничего не найдено", "Sörovingiz böyiça heç narsa topilmadi");
      }
    } catch (_) {
      if (_ytp.searchQuery !== q) return;
      _ytp.searchLoading = false;
      _ytp.searchResults = [];
      _ytp.searchError = tr(
        "Сервис поиска временно недоступен. Обновите Cloudflare Worker до v9 или вставьте прямую ссылку YouTube.",
        "Qidiruv xizmati vaqtinça mavjud emas. Cloudflare Worker ni v9 ga yangilang yoki YouTube havolasini kiriting."
      );
    }
    renderYtPopoverResultsOnly();
    repositionOpenYtSearchPopover();
  }

  // ---------- ПОПОВЕР ПОИСКА / ПЛЕЙЛИСТА И КОНТЕКСТНОЕ МЕНЮ «...» ----------
  function closeYtSearchPopover() {
    const pop = document.getElementById("ytpSearchPopover");
    if (pop) pop.classList.add("hidden");
  }

  function closeYtMoreMenu() {
    const menu = document.getElementById("ytpMoreMenu");
    if (menu) menu.classList.add("hidden");
  }

  function getActiveYtPopoverAnchor() {
    if (_ytp.dockVisible) {
      const dock = document.getElementById("ytpGlobalDock");
      if (dock) return dock;
    }
    return document.getElementById("dashYtPlayerWrap") || document.getElementById("ytpGlobalDock");
  }

  function positionFixedPopoverSmart(popEl, anchorEl) {
    if (!popEl || !anchorEl) return;
    const rect = anchorEl.getBoundingClientRect();
    const pw = popEl.offsetWidth || 380;
    const ph = popEl.offsetHeight || 280;
    const pad = 12;

    const isBottomDocked = rect.top > window.innerHeight * 0.55;
    let left = isBottomDocked ? (rect.left + rect.width / 2 - pw / 2) : rect.left;
    if (left + pw + pad > window.innerWidth) {
      left = Math.max(pad, window.innerWidth - pw - pad);
    }
    if (left < pad) left = pad;

    let top;
    if (isBottomDocked) {
      top = Math.max(pad, rect.top - ph - 10);
    } else {
      top = rect.bottom + 8;
      if (top + ph + pad > window.innerHeight && rect.top - ph - 8 > pad) {
        top = rect.top - ph - 8;
      }
    }
    popEl.style.left = `${Math.round(left)}px`;
    popEl.style.top = `${Math.round(top)}px`;
  }

  function repositionOpenYtSearchPopover() {
    const pop = document.getElementById("ytpSearchPopover");
    if (!pop || pop.classList.contains("hidden")) return;
    const anchor = (_ytp.lastPopoverAnchor && document.body.contains(_ytp.lastPopoverAnchor))
      ? _ytp.lastPopoverAnchor
      : getActiveYtPopoverAnchor();
    if (anchor) {
      requestAnimationFrame(() => positionFixedPopoverSmart(pop, anchor));
    }
  }

  function renderYtPopoverResultsOnly() {
    const listBox = document.getElementById("ytpPopoverResultsHost");
    if (!listBox) return;

    if (_ytp.popoverTab === "playlist") {
      if (!_ytp.playlist.length) {
        listBox.innerHTML = `<div class="ytp-pop-empty">${tr("Плейлист пока пуст. Найдите трек в YouTube и нажмите «+», чтобы сохранить его сюда.", "Pleylist hozirça böş. YouTube’dan trek topib, saqlaş uçun «+» tugmasini bosing.")}</div>`;
        return;
      }
      const curId = _ytp.currentTrack ? _ytp.currentTrack.videoId : "";
      listBox.innerHTML = _ytp.playlist.map((item, idx) => {
        const thumbSrc = item.channelAvatar || item.thumbnail || "";
        const isCur = curId === item.videoId;
        return `
          <div class="ytp-res-item ${isCur ? "is-current" : ""}" data-pl-idx="${idx}">
            <div class="ytp-res-thumb">
              ${thumbSrc ? `<img src="${esc(thumbSrc)}" alt="" loading="lazy" onerror="this.style.display='none'" />` : YTP_ICONS.music}
            </div>
            <div class="ytp-res-meta">
              <div class="ytp-res-title">${esc(item.title || item.videoId)}</div>
              <div class="ytp-res-sub">${esc(item.channel || "YouTube")}</div>
            </div>
            ${item.durationText ? `<span class="ytp-res-dur">${esc(item.durationText)}</span>` : ""}
            <button type="button" class="ytp-res-act-btn danger" data-pl-del="${idx}" title="${tr("Удалить из плейлиста", "Pleylistdan öçiriş")}">${YTP_ICONS.trash}</button>
          </div>
        `;
      }).join("");

      listBox.querySelectorAll(".ytp-res-item[data-pl-idx]").forEach(row => {
        row.addEventListener("click", (e) => {
          if (e.target.closest("[data-pl-del]")) return;
          const idx = Number(row.dataset.plIdx);
          const item = _ytp.playlist[idx];
          if (item) {
            closeYtSearchPopover();
            playTrackObject(item);
          }
        });
      });
      listBox.querySelectorAll("[data-pl-del]").forEach(btn => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          const idx = Number(btn.dataset.plDel);
          const item = _ytp.playlist[idx];
          if (item) toggleTrackInPlaylist(item);
        });
      });
      return;
    }

    // Вкладка поиска YouTube
    if (_ytp.searchLoading) {
      listBox.innerHTML = `<div class="ytp-pop-empty" style="display:flex; align-items:center; justify-content:center; gap:8px;">${YTP_ICONS.spinner}<span>${tr("Поиск роликов в YouTube...", "YouTube’dan roliklar qidirilmoqda...")}</span></div>`;
      return;
    }
    if (_ytp.searchError) {
      listBox.innerHTML = `<div class="ytp-pop-empty">${esc(_ytp.searchError)}</div>`;
      return;
    }
    if (!_ytp.searchResults.length) {
      listBox.innerHTML = `<div class="ytp-pop-empty">${tr("Введите название песни, исполнителя или вставьте ссылку на YouTube — ролик запустится в аудио-режиме.", "Qöşiq nomi, ijroçi yoki YouTube havolasini kiriting — rolik audio rejimida işga tuşadi.")}</div>`;
      return;
    }

    const curId = _ytp.currentTrack ? _ytp.currentTrack.videoId : "";
    listBox.innerHTML = _ytp.searchResults.map((item, idx) => {
      const thumbSrc = item.channelAvatar || item.thumbnail || "";
      const saved = isTrackInPlaylist(item.videoId);
      const isCur = curId === item.videoId;
      return `
        <div class="ytp-res-item ${isCur ? "is-current" : ""}" data-sr-idx="${idx}">
          <div class="ytp-res-thumb">
            ${thumbSrc ? `<img src="${esc(thumbSrc)}" alt="" loading="lazy" onerror="this.onerror=null; this.src='${esc(item.thumbnail || "")}';" />` : YTP_ICONS.music}
          </div>
          <div class="ytp-res-meta">
            <div class="ytp-res-title">${esc(item.title)}</div>
            <div class="ytp-res-sub">${esc(item.channel)}</div>
          </div>
          ${item.durationText ? `<span class="ytp-res-dur">${esc(item.durationText)}</span>` : ""}
          <button type="button" class="ytp-res-act-btn ${saved ? "saved" : ""}" data-sr-add="${idx}" title="${saved ? tr("Убрать из плейлиста", "Pleylistdan öçiriş") : tr("Добавить в плейлист", "Pleylistga qöşiş")}">
            ${saved ? YTP_ICONS.check : YTP_ICONS.plus}
          </button>
        </div>
      `;
    }).join("");

    listBox.querySelectorAll(".ytp-res-item[data-sr-idx]").forEach(row => {
      row.addEventListener("click", (e) => {
        if (e.target.closest("[data-sr-add]")) return;
        const idx = Number(row.dataset.srIdx);
        const item = _ytp.searchResults[idx];
        if (item) {
          closeYtSearchPopover();
          playTrackObject(item);
        }
      });
    });
    listBox.querySelectorAll("[data-sr-add]").forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const idx = Number(btn.dataset.srAdd);
        const item = _ytp.searchResults[idx];
        if (item) toggleTrackInPlaylist(item);
      });
    });
  }

  function renderYtPopoverBody(pop) {
    const isPl = _ytp.popoverTab === "playlist";
    pop.innerHTML = `
      <div class="ytp-pop-tabs">
        <button type="button" class="ytp-pop-tab ${!isPl ? "active" : ""}" data-ytp-tab="search">
          ${YTP_ICONS.search}
          <span>${tr("Поиск YouTube", "YouTube qidiruv")}</span>
        </button>
        <button type="button" class="ytp-pop-tab ${isPl ? "active" : ""}" data-ytp-tab="playlist">
          ${YTP_ICONS.playlist}
          <span>${tr("Плейлист", "Pleylist")} (${_ytp.playlist.length})</span>
        </button>
      </div>
      ${!isPl ? `
        <div class="ytp-search-row">
          <div class="ytp-search-inp-wrap">
            ${YTP_ICONS.search}
            <input type="text" id="ytpSearchInput" class="ytp-search-inp" value="${esc(_ytp.searchQuery)}" placeholder="${tr("Найти трек или вставить ссылку YouTube...", "Trek qidiriş yoki YouTube havolasi...")}" autocomplete="off" />
          </div>
          <button type="button" id="ytpSearchGoBtn" class="ytp-search-go">${tr("Найти", "Qidiriş")}</button>
        </div>
      ` : ""}
      <div class="ytp-results-list" id="ytpPopoverResultsHost"></div>
      ${isPl && _ytp.playlist.length ? `
        <div class="ytp-pop-foot">
          <span class="st-meta">${tr("Зацикливание плейлиста включено", "Pleylist takrorlanişi yoqilgan")}</span>
          <button type="button" id="ytpClearPlPopBtn" class="btn-export sm" style="color:#ef4444; border-color:rgba(239,68,68,0.3);">${tr("Очистить плейлист", "Pleylistni tozalaş")}</button>
        </div>
      ` : ""}
    `;

    pop.querySelectorAll("[data-ytp-tab]").forEach(btn => {
      btn.addEventListener("click", () => {
        _ytp.popoverTab = btn.dataset.ytpTab;
        renderYtPopoverBody(pop);
        repositionOpenYtSearchPopover();
        if (_ytp.popoverTab === "search") {
          const inp = document.getElementById("ytpSearchInput");
          if (inp) inp.focus();
        }
      });
    });

    const inp = document.getElementById("ytpSearchInput");
    const goBtn = document.getElementById("ytpSearchGoBtn");
    if (inp) {
      inp.addEventListener("input", () => {
        _ytp.searchQuery = inp.value;
        if (extractYouTubeVideoId(inp.value.trim())) {
          clearTimeout(_ytp.searchDebounce);
          runYtSearchFromPopover();
        }
      });
      inp.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          runYtSearchFromPopover();
        }
      });
    }
    if (goBtn) {
      goBtn.addEventListener("click", runYtSearchFromPopover);
    }
    const clrBtn = document.getElementById("ytpClearPlPopBtn");
    if (clrBtn) {
      clrBtn.addEventListener("click", clearYtPlaylist);
    }

    renderYtPopoverResultsOnly();
  }

  function toggleYtSearchPopover(anchorEl, forceTab = null, forceOpen = false) {
    closeWeatherPopover();
    closeFxPopover();
    closeYtMoreMenu();

    let pop = document.getElementById("ytpSearchPopover");
    if (!pop) {
      pop = document.createElement("div");
      pop.id = "ytpSearchPopover";
      pop.className = "ytp-popover hidden";
      pop.addEventListener("mousedown", (e) => e.stopPropagation());
      pop.addEventListener("click", (e) => e.stopPropagation());
      document.body.appendChild(pop);

      document.addEventListener("click", (e) => {
        if (pop.classList.contains("hidden")) return;
        if (e.target && e.target.closest && (
          e.target.closest("#ytpSearchPopover") ||
          e.target.closest("#dashYtPlayerWrap") ||
          e.target.closest("#ytpGlobalDock") ||
          e.target.closest("#ytpMoreMenu")
        )) {
          return;
        }
        closeYtSearchPopover();
      });
      window.addEventListener("resize", closeYtSearchPopover);
      document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeYtSearchPopover(); });
    }

    const wasOpen = !pop.classList.contains("hidden");
    if (wasOpen && !forceOpen && (!forceTab || forceTab === _ytp.popoverTab)) {
      closeYtSearchPopover();
      return;
    }

    if (forceTab) _ytp.popoverTab = forceTab;
    const targetAnchor = anchorEl || getActiveYtPopoverAnchor();
    _ytp.lastPopoverAnchor = targetAnchor;

    renderYtPopoverBody(pop);
    pop.classList.remove("hidden");
    positionFixedPopoverSmart(pop, targetAnchor);

    if (_ytp.popoverTab === "search") {
      setTimeout(() => {
        const inp = document.getElementById("ytpSearchInput");
        if (inp) { inp.focus(); inp.select(); }
      }, 30);
    }
  }

  function toggleYtMoreMenu(anchorBtn) {
    closeYtSearchPopover();
    closeWeatherPopover();
    closeFxPopover();

    let menu = document.getElementById("ytpMoreMenu");
    if (!menu) {
      menu = document.createElement("div");
      menu.id = "ytpMoreMenu";
      menu.className = "ytp-more-menu hidden";
      menu.addEventListener("mousedown", (e) => e.stopPropagation());
      menu.addEventListener("click", (e) => e.stopPropagation());
      document.body.appendChild(menu);

      document.addEventListener("click", (e) => {
        if (menu.classList.contains("hidden")) return;
        if (e.target && e.target.closest && (e.target.closest("#ytpMoreMenu") || e.target.closest(".ytp-more-btn"))) {
          return;
        }
        closeYtMoreMenu();
      });
      window.addEventListener("resize", closeYtMoreMenu);
      document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeYtMoreMenu(); });
    }

    if (!menu.classList.contains("hidden")) {
      closeYtMoreMenu();
      return;
    }

    const popoverAnchor = anchorBtn && anchorBtn.closest("#ytpGlobalDock")
      ? document.getElementById("ytpGlobalDock")
      : getActiveYtPopoverAnchor();

    menu.innerHTML = `
      <button type="button" class="ytp-more-item" data-ytm="search">
        ${YTP_ICONS.search}
        <span>${tr("Найти другой трек", "Boşqa trek qidiriş")}</span>
      </button>
      <button type="button" class="ytp-more-item" data-ytm="playlist">
        ${YTP_ICONS.playlist}
        <span>${tr("Плейлист", "Pleylist")} (${_ytp.playlist.length})</span>
      </button>
      <div class="ytp-more-sep"></div>
      <button type="button" class="ytp-more-item danger" data-ytm="clear" ${_ytp.playlist.length ? "" : "disabled"}>
        ${YTP_ICONS.trash}
        <span>${tr("Очистить плейлист", "Pleylistni tozalaş")}</span>
      </button>
      <button type="button" class="ytp-more-item" data-ytm="stop">
        ${YTP_ICONS.stop}
        <span>${tr("Остановить и свернуть", "Töxtatiş va yopiş")}</span>
      </button>
    `;

    menu.querySelector('[data-ytm="search"]').onclick = () => {
      closeYtMoreMenu();
      toggleYtSearchPopover(popoverAnchor, "search", true);
    };
    menu.querySelector('[data-ytm="playlist"]').onclick = () => {
      closeYtMoreMenu();
      toggleYtSearchPopover(popoverAnchor, "playlist", true);
    };
    const clearBtn = menu.querySelector('[data-ytm="clear"]');
    if (clearBtn) {
      clearBtn.onclick = () => {
        closeYtMoreMenu();
        clearYtPlaylist();
      };
    }
    menu.querySelector('[data-ytm="stop"]').onclick = () => {
      stopAndResetYtPlayer();
    };

    menu.classList.remove("hidden");
    positionFixedPopoverSmart(menu, anchorBtn);
  }

  // ---------- LIGHTBOX-МОДАЛКА ВИДЕОПРОСМОТРА (БЕСШОВНОЕ ПЕРЕКЛЮЧЕНИЕ АУДИО ↔ ВИДЕО) ----------
  function syncVideoModalHeaderAndStage() {
    const titleEl = document.getElementById("ytpVideoModalTitle");
    const avEl = document.getElementById("ytpVideoModalAvatar");
    if (titleEl) titleEl.textContent = formatTrackDisplayTitle(_ytp.currentTrack) || "YouTube";
    if (avEl && _ytp.currentTrack) {
      const src = _ytp.currentTrack.channelAvatar || _ytp.currentTrack.thumbnail || "";
      avEl.innerHTML = src
        ? `<img src="${esc(src)}" alt="" onerror="this.style.display='none'" />`
        : YTP_ICONS.music;
    }
    syncPersistentHostPosition();
  }

  function syncPersistentHostPosition() {
    const host = document.getElementById("ytpPersistentHost");
    if (!host) return;
    if (!_ytp.isVideoModalOpen) {
      host.classList.remove("in-video-modal");
      host.style.left = "-9999px";
      host.style.top = "-9999px";
      host.style.width = "320px";
      host.style.height = "180px";
      return;
    }
    const stage = document.getElementById("ytpVideoStagePlaceholder");
    if (!stage) return;
    const rect = stage.getBoundingClientRect();
    host.classList.add("in-video-modal");
    host.style.left = `${Math.round(rect.left)}px`;
    host.style.top = `${Math.round(rect.top)}px`;
    host.style.width = `${Math.round(rect.width)}px`;
    host.style.height = `${Math.round(rect.height)}px`;
  }

  function openYtVideoModal() {
    if (!_ytp.currentTrack) return;
    closeYtSearchPopover();
    closeYtMoreMenu();

    let modal = document.getElementById("ytpVideoModal");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "ytpVideoModal";
      modal.className = "ytp-video-modal hidden";
      modal.innerHTML = `
        <div class="ytp-video-box" id="ytpVideoModalBox">
          <div class="ytp-video-head">
            <div class="ytp-video-head-left">
              <div class="ytp-avatar-box" id="ytpVideoModalAvatar" style="cursor:default;"></div>
              <div class="ytp-video-head-title" id="ytpVideoModalTitle"></div>
            </div>
            <button type="button" class="icon-circle-btn sm" id="ytpVideoCloseBtn" title="${tr("Закрыть видео (аудио продолжится)", "Videoni yopiş (audio davom etadi)")}">
              ${YTP_ICONS.close}
            </button>
          </div>
          <div class="ytp-video-stage-wrap">
            <div class="ytp-video-stage-placeholder" id="ytpVideoStagePlaceholder"></div>
          </div>
        </div>
      `;
      modal.addEventListener("click", (e) => {
        if (e.target === modal) closeYtVideoModal(true);
      });
      modal.querySelector("#ytpVideoCloseBtn").addEventListener("click", () => closeYtVideoModal(true));
      document.body.appendChild(modal);

      window.addEventListener("resize", () => {
        if (_ytp.isVideoModalOpen) syncPersistentHostPosition();
      });
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && _ytp.isVideoModalOpen) closeYtVideoModal(true);
      });
    }

    _ytp.isVideoModalOpen = true;
    modal.classList.remove("hidden");
    renderAllYtPlayerSurfaces(true); // Сворачиваем мини-плеер и док, пока открыто видео
    ensurePersistentYtHost();
    requestAnimationFrame(() => {
      syncVideoModalHeaderAndStage();
      setTimeout(syncPersistentHostPosition, 60);
    });
  }

  function closeYtVideoModal(rerenderSurfaces = true) {
    if (!_ytp.isVideoModalOpen) return;
    _ytp.isVideoModalOpen = false;
    const modal = document.getElementById("ytpVideoModal");
    if (modal) modal.classList.add("hidden");
    syncPersistentHostPosition(); // Возвращаем iframe за экран без перезагрузки — аудио продолжает играть!
    if (rerenderSurfaces) renderAllYtPlayerSurfaces(true);
  }

  // ---------- ЕДИНЫЙ РЕНДЕРЕР ПАНЕЛИ ПЛЕЕРА (ИНЛАЙН НА ДАШБОРДЕ + СКВОЗНОЙ ДОК НА ВСЕХ ВКЛАДКАХ) ----------
  function bindSeekBarInteraction(seekBar) {
    if (!seekBar || seekBar.dataset.seekBound === "1") return;
    seekBar.dataset.seekBound = "1";

    const calcPct = (clientX) => {
      const rect = seekBar.getBoundingClientRect();
      if (!rect.width) return 0;
      return Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100));
    };

    const commitSeek = (pct) => {
      if (!_ytp.ytPlayer || !_ytp.ytPlayerReady || !_ytp.duration) return;
      const targetSec = (_ytp.duration * pct) / 100;
      _ytp.currentTime = targetSec;
      try { _ytp.ytPlayer.seekTo(targetSec, true); } catch (_) {}
      syncYtpSeekBarVisuals();
    };

    seekBar.addEventListener("pointerdown", (e) => {
      if (e.button !== 0) return;
      e.preventDefault();
      e.stopPropagation();
      _ytp.isSeeking = true;
      document.querySelectorAll(".ytp-seek-bar").forEach(el => el.classList.add("is-dragging"));
      _ytp.seekPreviewPct = calcPct(e.clientX);
      syncYtpSeekBarVisuals();

      const onMove = (me) => {
        if (!_ytp.isSeeking) return;
        _ytp.seekPreviewPct = calcPct(me.clientX);
        syncYtpSeekBarVisuals();
      };
      const onUp = (ue) => {
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("pointerup", onUp);
        if (!_ytp.isSeeking) return;
        const finalPct = calcPct(ue.clientX);
        _ytp.isSeeking = false;
        document.querySelectorAll(".ytp-seek-bar").forEach(el => el.classList.remove("is-dragging"));
        commitSeek(finalPct);
      };
      window.addEventListener("pointermove", onMove);
      window.addEventListener("pointerup", onUp);
    });
  }

  function bindVolumeBarInteraction(volBar) {
    if (!volBar || volBar.dataset.volBound === "1") return;
    volBar.dataset.volBound = "1";

    const calcVol = (clientX) => {
      const rect = volBar.getBoundingClientRect();
      if (!rect.width) return _ytp.volume;
      return Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100));
    };

    volBar.addEventListener("pointerdown", (e) => {
      if (e.button !== 0 || (e.target && e.target.closest && e.target.closest(".ytp-vol-mute-hit"))) return;
      e.preventDefault();
      e.stopPropagation();
      setYtpVolumeValue(calcVol(e.clientX));

      const onMove = (me) => setYtpVolumeValue(calcVol(me.clientX));
      const onUp = () => {
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("pointerup", onUp);
      };
      window.addEventListener("pointermove", onMove);
      window.addEventListener("pointerup", onUp);
    });
  }

  function buildActiveYtPlayerBarHtml(isFloatingDock = false) {
    const trk = _ytp.currentTrack;
    const fullTitle = formatTrackDisplayTitle(trk);
    const avSrc = trk.channelAvatar || trk.thumbnail || "";
    const canNav = _ytp.playlist.length > 0;
    const saved = isTrackInPlaylist(trk.videoId);

    return `
      <div class="ytp-active-bar">
        <div class="ytp-cluster">
          <button type="button" class="ytp-ico-btn ytp-prev-btn" ${canNav ? "" : "disabled"} title="${tr("Предыдущий трек", "Oldingi trek")}">${YTP_ICONS.prev}</button>
          <button type="button" class="ytp-ico-btn ytp-play-btn" title="${_ytp.isPlaying ? tr("Пауза", "Pauza") : tr("Воспроизвести", "Ijro etiş")}">${_ytp.isBuffering ? YTP_ICONS.spinner : (_ytp.isPlaying ? YTP_ICONS.pause : YTP_ICONS.play)}</button>
          <button type="button" class="ytp-ico-btn ytp-next-btn" ${canNav ? "" : "disabled"} title="${tr("Следующий трек", "Keyingi trek")}">${YTP_ICONS.next}</button>
        </div>

        <button type="button" class="ytp-avatar-box ytp-avatar-btn" title="${esc(fullTitle)}">
          ${avSrc ? `<img src="${esc(avSrc)}" alt="" onerror="this.onerror=null; this.src='${esc(trk.thumbnail || "")}';" />` : YTP_ICONS.music}
        </button>

        <div class="ytp-cluster">
          <button type="button" class="ytp-ico-btn ytp-add-btn ${saved ? "is-saved" : ""}" title="${saved ? tr("В плейлисте (нажмите, чтобы удалить)", "Pleylistda (öçiriş uçun bosing)") : tr("Сохранить в плейлист", "Pleylistga saqlaş")}">${saved ? YTP_ICONS.check : YTP_ICONS.plus}</button>
          <button type="button" class="ytp-ico-btn ytp-more-btn" title="${tr("Меню плеера", "Pleyer menyusi")}">${YTP_ICONS.dots}</button>
        </div>

        <div class="ytp-seek-bar" title="${esc(fullTitle)}">
          <div class="ytp-seek-fill"></div>
          <div class="ytp-seek-layer base">
            <span class="ytp-time-cur">0:00</span>
            <div class="ytp-title-viewport"><span class="ytp-title-track">${esc(fullTitle)}</span></div>
            <span class="ytp-time-rem">-0:00</span>
          </div>
          <div class="ytp-seek-layer overlay" aria-hidden="true">
            <span class="ytp-time-cur">0:00</span>
            <div class="ytp-title-viewport"><span class="ytp-title-track">${esc(fullTitle)}</span></div>
            <span class="ytp-time-rem">-0:00</span>
          </div>
        </div>

        <button type="button" class="ytp-video-btn" title="${tr("Открыть видео в окне", "Videoni oynada oçiş")}">
          ${YTP_ICONS.video}
          <span>${tr("Видео", "Video")}</span>
        </button>

        <div class="ytp-vol-bar" title="${tr("Громкость", "Ovoz balandligi")}">
          <div class="ytp-vol-fill"></div>
          <div class="ytp-vol-ico-layer base"></div>
          <div class="ytp-vol-ico-layer overlay" aria-hidden="true"></div>
          <button type="button" class="ytp-vol-mute-hit ytp-mute-btn" aria-label="${tr("Выключить / включить звук", "Ovozni öçiriş / yoqiş")}"></button>
        </div>

        ${isFloatingDock ? `
          <button type="button" class="ytp-ico-btn ytp-dock-min-btn" title="${tr("Свернуть мини-плеер", "Mini-pleyerni yiğish")}">${YTP_ICONS.minimize}</button>
        ` : ""}
      </div>
    `;
  }

  function bindActiveYtPlayerBarEvents(rootEl) {
    if (!rootEl) return;
    rootEl.querySelector(".ytp-prev-btn")?.addEventListener("click", (e) => { e.stopPropagation(); playPrevInPlaylist(); });
    rootEl.querySelector(".ytp-play-btn")?.addEventListener("click", (e) => { e.stopPropagation(); toggleYtpPlayPause(); });
    rootEl.querySelector(".ytp-next-btn")?.addEventListener("click", (e) => { e.stopPropagation(); playNextInPlaylist(); });
    rootEl.querySelector(".ytp-avatar-btn")?.addEventListener("click", (e) => { e.stopPropagation(); openYtVideoModal(); });
    rootEl.querySelector(".ytp-add-btn")?.addEventListener("click", (e) => { e.stopPropagation(); toggleTrackInPlaylist(_ytp.currentTrack); });
    rootEl.querySelector(".ytp-more-btn")?.addEventListener("click", (e) => { e.stopPropagation(); toggleYtMoreMenu(e.currentTarget); });
    rootEl.querySelector(".ytp-video-btn")?.addEventListener("click", (e) => { e.stopPropagation(); openYtVideoModal(); });
    rootEl.querySelector(".ytp-mute-btn")?.addEventListener("click", (e) => { e.stopPropagation(); toggleYtpMute(); });
    rootEl.querySelector(".ytp-dock-min-btn")?.addEventListener("click", (e) => { e.stopPropagation(); toggleYtpDockMinimized(); });

    bindSeekBarInteraction(rootEl.querySelector(".ytp-seek-bar"));
    bindVolumeBarInteraction(rootEl.querySelector(".ytp-vol-bar"));
  }

  function updateYtPlayerBarDom(forceMarquee = false) {
    const playIcon = _ytp.isBuffering ? YTP_ICONS.spinner : (_ytp.isPlaying ? YTP_ICONS.pause : YTP_ICONS.play);
    const playTip = _ytp.isPlaying ? tr("Пауза", "Pauza") : tr("Воспроизвести", "Ijro etiş");
    document.querySelectorAll(".ytp-play-btn").forEach(btn => {
      btn.innerHTML = playIcon;
      btn.setAttribute(btn.hasAttribute("data-smart-title") ? "data-smart-title" : "title", playTip);
    });

    const canNav = _ytp.playlist.length > 0;
    document.querySelectorAll(".ytp-prev-btn, .ytp-next-btn").forEach(btn => {
      btn.disabled = !canNav;
    });

    if (_ytp.currentTrack) {
      const saved = isTrackInPlaylist(_ytp.currentTrack.videoId);
      const saveTip = saved
        ? tr("Сохранено в плейлист (нажмите, чтобы удалить)", "Pleylistga saqlangan (öçiriş uçun bosing)")
        : tr("Сохранить в плейлист", "Pleylistga saqlaş");
      document.querySelectorAll(".ytp-add-btn").forEach(btn => {
        btn.classList.toggle("is-saved", saved);
        btn.innerHTML = saved ? YTP_ICONS.check : YTP_ICONS.plus;
        btn.setAttribute(btn.hasAttribute("data-smart-title") ? "data-smart-title" : "title", saveTip);
      });
    }

    document.querySelectorAll(".ytp-eq-bars").forEach(eq => {
      eq.classList.toggle("is-playing", _ytp.isPlaying && !_ytp.isBuffering);
    });

    syncYtpSeekBarVisuals();
    syncYtpVolumeVisuals();
    if (forceMarquee) {
      requestAnimationFrame(updateYtpMarqueeMeasurement);
    }
  }

  function isInlineDashPlayerVisibleInViewport() {
    const dash = document.getElementById("view-dashboard");
    if (!dash || !dash.classList.contains("active") || dash.classList.contains("hidden")) {
      return false;
    }
    const wrap = document.getElementById("dashYtPlayerWrap");
    if (!wrap || !document.body.contains(wrap)) return false;
    const rect = wrap.getBoundingClientRect();
    return rect.width > 0 && rect.height > 0 && rect.bottom > 16 && rect.top < window.innerHeight;
  }

  function shouldShowYtGlobalDock() {
    if (!getMe()) return false;
    const shell = document.getElementById("appShell");
    if (shell && shell.classList.contains("hidden")) return false;
    if (!_ytp.currentTrack || _ytp.isVideoModalOpen) return false;
    return !isInlineDashPlayerVisibleInViewport();
  }

  function renderYtGlobalDock(forceRebuild = false) {
    let dock = document.getElementById("ytpGlobalDock");
    const show = shouldShowYtGlobalDock();

    if (!show) {
      _ytp.dockVisible = false;
      if (dock) {
        dock.classList.remove("is-visible");
      }
      return;
    }

    if (!dock) {
      dock = document.createElement("div");
      dock.id = "ytpGlobalDock";
      dock.className = "ytp-global-dock";
      document.body.appendChild(dock);
    }

    const trk = _ytp.currentTrack;
    const dockModeKey = _ytp.dockMinimized
      ? `min_${trk.videoId}_${trk.channelAvatar || ""}_${isOzLang() ? "oz" : "ru"}`
      : `full_${trk.videoId}_${trk.channelAvatar || ""}_${isOzLang() ? "oz" : "ru"}`;

    if (forceRebuild || dock.dataset.dockMode !== dockModeKey) {
      dock.dataset.dockMode = dockModeKey;
      if (_ytp.dockMinimized) {
        const fullTitle = formatTrackDisplayTitle(trk);
        const avSrc = trk.channelAvatar || trk.thumbnail || "";
        dock.innerHTML = `
          <div class="ytp-dock-compact">
            <button type="button" class="ytp-avatar-box ytp-avatar-btn" title="${esc(fullTitle)}">
              ${avSrc ? `<img src="${esc(avSrc)}" alt="" onerror="this.onerror=null; this.src='${esc(trk.thumbnail || "")}';" />` : YTP_ICONS.music}
            </button>
            <button type="button" class="ytp-ico-btn ytp-play-btn" title="${_ytp.isPlaying ? tr("Пауза", "Pauza") : tr("Воспроизвести", "Ijro etiş")}">${_ytp.isBuffering ? YTP_ICONS.spinner : (_ytp.isPlaying ? YTP_ICONS.pause : YTP_ICONS.play)}</button>
            <span class="ytp-eq-bars ${_ytp.isPlaying && !_ytp.isBuffering ? "is-playing" : ""}" aria-hidden="true"><i></i><i></i><i></i></span>
            <span class="ytp-dock-compact-title ytp-dock-expand-hit" title="${esc(fullTitle)}">${esc(fullTitle)}</span>
            <button type="button" class="ytp-ico-btn ytp-dock-expand-btn" title="${tr("Развернуть плеер", "Pleyerni kengaytiriş")}">${YTP_ICONS.expand}</button>
          </div>
        `;
        dock.querySelector(".ytp-avatar-btn")?.addEventListener("click", (e) => { e.stopPropagation(); openYtVideoModal(); });
        dock.querySelector(".ytp-play-btn")?.addEventListener("click", (e) => { e.stopPropagation(); toggleYtpPlayPause(); });
        dock.querySelector(".ytp-dock-expand-hit")?.addEventListener("click", (e) => { e.stopPropagation(); toggleYtpDockMinimized(); });
        dock.querySelector(".ytp-dock-expand-btn")?.addEventListener("click", (e) => { e.stopPropagation(); toggleYtpDockMinimized(); });
      } else {
        dock.innerHTML = buildActiveYtPlayerBarHtml(true);
        bindActiveYtPlayerBarEvents(dock);
      }
    }

    const wasVisible = _ytp.dockVisible;
    _ytp.dockVisible = true;
    requestAnimationFrame(() => {
      dock.classList.add("is-visible");
      updateYtPlayerBarDom(!wasVisible || forceRebuild);
    });
  }

  function renderYtPlayerPill(forceRebuild = false) {
    const dash = document.getElementById("view-dashboard");
    if (!dash) {
      renderYtGlobalDock(forceRebuild);
      return;
    }
    const head = dash.querySelector(".page-header, .dash-header, .section-header");
    if (!head) {
      renderYtGlobalDock(forceRebuild);
      return;
    }
    const metaRow = head.querySelector(".atm-greeting-meta-row");
    if (!metaRow) {
      renderYtGlobalDock(forceRebuild);
      return;
    }

    syncDashboardVideoBackdrop();

    let wrap = document.getElementById("dashYtPlayerWrap");
    if (!wrap) {
      wrap = document.createElement("div");
      wrap.id = "dashYtPlayerWrap";
      metaRow.appendChild(wrap);
    } else if (wrap.parentElement !== metaRow) {
      metaRow.appendChild(wrap);
    }

    // Всегда держим плеер строго правее информера курса валют
    const fxPill = document.getElementById("dashCurrencyTickerPill");
    if (fxPill && fxPill.parentElement === metaRow && fxPill.nextElementSibling !== wrap) {
      fxPill.insertAdjacentElement("afterend", wrap);
    }

    const modeKey = !_ytp.currentTrack
      ? `idle_${_ytp.playlist.length}_${isOzLang() ? "oz" : "ru"}`
      : (_ytp.isVideoModalOpen
          ? `video_${_ytp.currentTrack.videoId}_${isOzLang() ? "oz" : "ru"}`
          : `active_${_ytp.currentTrack.videoId}_${_ytp.currentTrack.channelAvatar || ""}_${isOzLang() ? "oz" : "ru"}`);

    if (!forceRebuild && wrap.dataset.ytpMode === modeKey) {
      updateYtPlayerBarDom(false);
      renderYtGlobalDock(false);
      return;
    }
    wrap.dataset.ytpMode = modeKey;

    // 1. Неактивный ("серый") информер
    if (!_ytp.currentTrack) {
      wrap.innerHTML = `
        <button type="button" class="ytp-idle-pill" id="ytpIdleTriggerBtn" title="${tr("Открыть поиск музыки и видео YouTube", "YouTube musiqa va video qidiruvini oçiş")}">
          <span class="ytp-idle-ico">${YTP_ICONS.music}</span>
          <span>${tr("Музыка • YouTube", "Musiqa • YouTube")}</span>
          ${_ytp.playlist.length ? `<span class="ytp-idle-badge">${_ytp.playlist.length}</span>` : ""}
        </button>
      `;
      const btn = document.getElementById("ytpIdleTriggerBtn");
      if (btn) {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          window.portalUiSounds.play("tap");
          toggleYtSearchPopover(btn, "search");
        });
      }
      renderYtGlobalDock(true);
      return;
    }

    // 2. Свёрнутый статус, пока открыто модальное окно Video
    if (_ytp.isVideoModalOpen) {
      wrap.innerHTML = `
        <button type="button" class="ytp-idle-pill is-video-minimized" id="ytpVideoBackBtn" title="${tr("Вернуться к окну видео", "Video oynasiga qaytiş")}">
          <span class="ytp-idle-ico">${YTP_ICONS.video}</span>
          <span>${tr("Видео открыто", "Video oçiq")}</span>
        </button>
      `;
      const vBtn = document.getElementById("ytpVideoBackBtn");
      if (vBtn) {
        vBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          openYtVideoModal();
        });
      }
      renderYtGlobalDock(true);
      return;
    }

    // 3. Активный аудиоплеер на дашборде
    wrap.innerHTML = buildActiveYtPlayerBarHtml(false);
    bindActiveYtPlayerBarEvents(wrap);
    updateYtPlayerBarDom(true);
    renderYtGlobalDock(forceRebuild);
  }

  function renderAllYtPlayerSurfaces(forceRebuild = false) {
    syncDashboardVideoBackdrop();
    renderYtPlayerPill(forceRebuild);
    renderYtGlobalDock(forceRebuild);
  }

  function syncDashboardVideoBackdrop() {
    const dash = document.getElementById("view-dashboard");
    const head = dash && dash.querySelector(".atm-living-header");
    if (!head) return;
    let bg = head.querySelector(":scope > .atm-header-video-bg");
    if (!bg) {
      bg = document.createElement("div");
      bg.className = "atm-header-video-bg";
      bg.setAttribute("aria-hidden", "true");
      head.prepend(bg);
    }
    const track = _ytp.currentTrack;
    if (!track || !track.videoId) {
      bg.classList.remove("is-playing");
      bg.innerHTML = "";
      delete bg.dataset.videoId;
      return;
    }
    if (bg.dataset.videoId !== track.videoId) {
      const params = new URLSearchParams({
        autoplay: "1", mute: "1", controls: "0", disablekb: "1", playsinline: "1",
        rel: "0", loop: "1", playlist: track.videoId, start: String(Math.max(0, Math.floor(_ytp.currentTime || 0))),
        enablejsapi: "1", origin: window.location.origin
      });
      bg.innerHTML = `<iframe title="${tr("Текущее видео", "Joriy video")}" src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(track.videoId)}?${params.toString()}" allow="autoplay; encrypted-media; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
      bg.dataset.videoId = track.videoId;
    }
    bg.classList.toggle("is-playing", Boolean(_ytp.isPlaying && !_ytp.isVideoModalOpen));
    const iframe = bg.querySelector("iframe");
    if (iframe && iframe.contentWindow) {
      const rect = bg.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        const ratio = rect.width / rect.height;
        const coverScale = Math.max(ratio / (16 / 9), (16 / 9) / ratio);
        bg.style.setProperty("--atm-video-cover-scale", coverScale.toFixed(3));
      }
      try {
        // YouTube может перенаправить nocookie iframe на youtube.com; wildcard
        // здесь нужен только для команды нашему собственному iframe и избегает
        // ошибок несоответствия origin после такого перенаправления.
        iframe.contentWindow.postMessage(JSON.stringify({ event: "command", func: _ytp.isPlaying ? "playVideo" : "pauseVideo", args: [] }), "*");
      } catch (_) {}
    }
  }

  function scheduleYtDockScrollSync() {
    if (!_ytp.currentTrack || _ytp.scrollRaf) return;
    _ytp.scrollRaf = requestAnimationFrame(() => {
      _ytp.scrollRaf = 0;
      renderYtGlobalDock(false);
    });
  }

  window.addEventListener("scroll", scheduleYtDockScrollSync, { passive: true });
  window.addEventListener("resize", () => {
    syncDashboardVideoBackdrop();
    if (_ytp.currentTrack && !_ytp.isVideoModalOpen) {
      renderYtGlobalDock(false);
      updateYtpMarqueeMeasurement();
    }
  });

  // ---------- 7. БЕЗОПАСНЫЕ ХУКИ И ЖИЗНЕННЫЙ ЦИКЛ ----------
  let _prevUnreadCount = null;

  function syncDashboardAtmosphere() {
    if (!getMe()) return;
    renderSamarkandWeatherPill();
    renderFxTickerPill(false);
    renderYtPlayerPill(false);
    renderNewsTickerBar();
    renderMyDayDashboardWidget();
    syncProfileAtmosphereControls();
  }

  function installHooks() {
    // Хук на switchTab (мгновенный показ / скрытие сквозного мини-плеера при смене вкладки)
    const origSwitchTab = window.switchTab;
    if (typeof origSwitchTab === "function" && !origSwitchTab.__atmWrapped) {
      const w = function() {
        const res = origSwitchTab.apply(this, arguments);
        closeYtSearchPopover();
        closeYtMoreMenu();
        requestAnimationFrame(() => renderYtGlobalDock(false));
        return res;
      };
      w.__atmWrapped = true;
      window.switchTab = w;
    }

    // Хук на logout (останавливаем плеер и скрываем док при выходе из аккаунта)
    const origLogout = window.logout;
    if (typeof origLogout === "function" && !origLogout.__atmWrapped) {
      const w = function() {
        stopAndResetYtPlayer();
        return origLogout.apply(this, arguments);
      };
      w.__atmWrapped = true;
      window.logout = w;
    }

    // Хук на renderDashboard
    const origDash = window.renderDashboard;
    if (typeof origDash === "function" && !origDash.__atmWrapped) {
      const w = function() {
        const res = origDash.apply(this, arguments);
        syncDashboardAtmosphere();
        return res;
      };
      w.__atmWrapped = true;
      window.renderDashboard = w;
    }

    // Хук на renderAllViews
    const origAll = window.renderAllViews;
    if (typeof origAll === "function" && !origAll.__atmWrapped) {
      const w = function() {
        const res = origAll.apply(this, arguments);
        syncDashboardAtmosphere();
        computeUserAchievements(false);
        return res;
      };
      w.__atmWrapped = true;
      window.renderAllViews = w;
    }

    // Хук на setLanguage
    const origLang = window.setLanguage;
    if (typeof origLang === "function" && !origLang.__atmWrapped) {
      const w = function() {
        const res = origLang.apply(this, arguments);
        syncDashboardAtmosphere();
        const achModal = document.getElementById("atmAchievementsModal");
        if (achModal && !achModal.classList.contains("hidden")) openAchievementsModal();
        const wPop = document.getElementById("atmWeatherPopover");
        if (wPop && !wPop.classList.contains("hidden")) renderWeatherPopoverBody(wPop);
        const fxPop = document.getElementById("atmFxPopover");
        if (fxPop && !fxPop.classList.contains("hidden")) renderFxPopoverBody(fxPop);
        const ytPop = document.getElementById("ytpSearchPopover");
        if (ytPop && !ytPop.classList.contains("hidden")) renderYtPopoverBody(ytPop);
        renderYtPlayerPill(true);
        const rssMod = document.getElementById("atmRssManagerModal");
        if (rssMod && !rssMod.classList.contains("hidden")) openRssManagerModal();
        return res;
      };
      w.__atmWrapped = true;
      window.setLanguage = w;
    }

    // Хук на saveStudent (звук сохранения + проверка ачивок)
    const origSaveSt = window.saveStudent;
    if (typeof origSaveSt === "function" && !origSaveSt.__atmWrapped) {
      const w = function() {
        const res = origSaveSt.apply(this, arguments);
        window.portalUiSounds.play("save");
        setTimeout(() => {
          computeUserAchievements(false);
          syncDashboardAtmosphere();
        }, 120);
        return res;
      };
      w.__atmWrapped = true;
      window.saveStudent = w;
    }

    // Хуки на сохранение и обновление записей обходов жилья (обновляют «Мой день» и достижения)
    ["saveRentLog", "addRentQuickEntry", "addResidentToRentCard", "removeResidentFromRentCard", "deleteRentLog", "saveDormLog", "addDormQuickEntry", "toggleDormLogGoodStatus", "toggleDormRoomGoodByRoom", "toggleRentLogGoodStatus", "toggleStudentRentGoodByStudent"].forEach(fnName => {
      const origFn = window[fnName];
      if (typeof origFn === "function" && !origFn.__atmWrapped) {
        const w = function() {
          const res = origFn.apply(this, arguments);
          setTimeout(() => {
            computeUserAchievements(false);
            renderMyDayDashboardWidget();
          }, 120);
          return res;
        };
        w.__atmWrapped = true;
        window[fnName] = w;
      }
    });

    // Хук на updateChatIndicators (звук нового входящего сообщения + обновление ленты «Мой день»)
    const origChatInd = window.updateChatIndicators;
    if (typeof origChatInd === "function" && !origChatInd.__atmWrapped) {
      const w = function() {
        const res = origChatInd.apply(this, arguments);
        const unread = getUnreadMessagesSummary();
        if (_prevUnreadCount !== null && unread.totalMsgs > _prevUnreadCount && (Date.now() - BOOT_TS) > 4000) {
          window.portalUiSounds.play("message");
        }
        _prevUnreadCount = unread.totalMsgs;
        renderMyDayDashboardWidget();
        return res;
      };
      w.__atmWrapped = true;
      window.updateChatIndicators = w;
    }

    // Хук на showToast (аккуратный звук на сохранение/завершение/копирование)
    const origToast = window.showToast;
    if (typeof origToast === "function" && !origToast.__atmWrapped) {
      const w = function(msg, opts) {
        const res = origToast.apply(this, arguments);
        if (isUiSoundsEnabled() && typeof msg === "string") {
          const low = msg.toLowerCase();
          if (/выполнен|завершен|bajarildi|yakunlandi/.test(low)) {
            window.portalUiSounds.play("complete");
          } else if (/сохранен|обновлен|добавлен|saqlandi|yangilandi|qöşildi/.test(low)) {
            window.portalUiSounds.play("save");
          } else if (/скопирован|nusxalandi/.test(low)) {
            window.portalUiSounds.play("tap");
          }
        }
        return res;
      };
      w.__atmWrapped = true;
      window.showToast = w;
    }

    // Клик по шапке профиля / завершению задач
    document.addEventListener("click", (e) => {
      if (!e.target || !e.target.closest) return;
      if (e.target.closest("header.topbar")) {
        setTimeout(() => syncProfileAtmosphereControls(), 20);
      }
      const taskBtn = e.target.closest("[onclick*='completeTask'], [onclick*='toggleTask'], [onclick*='markTask'], .task-done-btn");
      if (taskBtn) {
        window.portalUiSounds.play("complete");
        setTimeout(() => renderMyDayDashboardWidget(), 120);
      }
    });
  }

  // ---------- 8. ИНИЦИАЛИЗАЦИЯ ----------
  ensureAtmosphereStyles();
  ensureYtPlayerStyles();
  installHooks();
  fetchSamarkandWeather(false);
  fetchCurrencyRates(false);
  startFxRotationTimer();
  refreshAllRssFeeds(false);

  if (getMe()) {
    syncDashboardAtmosphere();
    const initUnread = getUnreadMessagesSummary();
    _prevUnreadCount = initUnread.totalMsgs;
  }

  // Наблюдатель за открытием модалки профиля и переключением на дашборд
  if (typeof MutationObserver !== "undefined") {
    let obsTimer = null;
    const atmObs = new MutationObserver(() => {
      if (obsTimer) return;
      obsTimer = setTimeout(() => {
        obsTimer = null;
        if (!getMe()) return;
        const dash = document.getElementById("view-dashboard");
        if (dash && !dash.classList.contains("hidden")) {
          if (!document.getElementById("dashSamarkandWeatherPill")) renderSamarkandWeatherPill();
          if (!document.getElementById("dashCurrencyTickerPill")) renderFxTickerPill(false);
          if (!document.getElementById("dashYtPlayerWrap")) renderYtPlayerPill(false);
          if (!document.getElementById("atmNewsTickerBar")) renderNewsTickerBar();
          if (!document.getElementById("atmMyDaySection")) renderMyDayDashboardWidget();
        }
        if (_ytp.currentTrack) renderYtGlobalDock(false);
        syncProfileAtmosphereControls();
      }, 80);
    });
    atmObs.observe(document.body, { childList: true, subtree: true });
  }

  // Периодическое обновление фазы времени суток и погоды каждые 15 минут
  setInterval(() => {
    if (!getMe()) return;
    renderSamarkandWeatherPill();
    fetchSamarkandWeather(false);
    fetchCurrencyRates(false);
    refreshAllRssFeeds(false);
    computeUserAchievements(false);
  }, 15 * 60 * 1000);
})();
