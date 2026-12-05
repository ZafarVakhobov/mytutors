// ==================== MYTUTORS INNOVATION SUITE (js/portal_new_features.js) ====================
// Единый независимый модуль: подключается в index.html после <script src="js/portal-ops-tools.js"></script>
// Содержит 7 модулей:
//   1. Интерактивная карта землячеств Узбекистана (SVG, 14 регионов + наставники-земляки)
//   2. Таймлайн-биография студента (визуальная ось + экспорт характеристики-инфографики в PNG / PDF)
//   3. Мастер расселения в ТТЖ (алгоритм совместимости по курсу, полу, региону, волонтёрству и отсутствию конфликтов)
//   4. Студия открыток и афиш для t.me/studlifeuniv (1080x1350 Canvas + национальный орнамент -> PNG)
//   5. Живой климат Самарканда (Ambient Canvas в шапке дашборда и на экране входа + тумблер в меню профиля)
//   6. Выдвижная «Полка утилит» тютора (Кириллица <-> Ö/Ğ/Ş/Ç, декодер ПИНФЛ, плавающие стикеры)
//   7. Пульс-опросник группы по QR-коду (встроенный QR-генератор + live-график через Cloudflare Worker v10)

(function initPortalNewFeaturesSuite() {
  if (window.__portalNewFeaturesLoaded) return;
  window.__portalNewFeaturesLoaded = true;

  // ---------- 0. ОБЩИЕ ХЕЛПЕРЫ ----------
  const CLIMATE_PREF_KEY = "mytutors_ambient_climate_v1";
  const STICKERS_KEY = "mytutors_utility_stickers_v1";
  const POLLS_HISTORY_KEY = "mytutors_pulse_polls_v1";
  const WEATHER_CACHE_KEY = "mytutors_samarkand_weather_v1";

  function tr(ru, oz) {
    if (typeof window.t === "function") {
      try { return window.t(ru, oz); } catch (_) {}
    }
    return (typeof currentLang !== "undefined" && currentLang === "oz") ? oz : ru;
  }

  function isOz() {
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

  function getScopedStudentsSafe() {
    try {
      if (typeof getRoleScopedStudents === "function") return getRoleScopedStudents() || [];
    } catch (_) {}
    const st = getState();
    return Array.isArray(st.students) ? st.students : [];
  }

  function getAllStudentsSafe() {
    const st = getState();
    return Array.isArray(st.students) ? st.students : [];
  }

  function getWorkerOriginSafe() {
    try {
      if (typeof TELEGRAM_WORKER_URL === "string" && TELEGRAM_WORKER_URL.startsWith("http")) {
        return TELEGRAM_WORKER_URL.replace(/\/+$/, "");
      }
    } catch (_) {}
    return "https://mytutors-parser.lanigirodesigner.workers.dev";
  }

  function getAccentHex() {
    try {
      const val = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim();
      if (/^#[0-9a-fA-F]{3,8}$/.test(val)) return val;
    } catch (_) {}
    return "#ff6b3d";
  }

  function getInitials(name) {
    const parts = String(name || "").trim().split(/\s+/).filter(Boolean);
    if (!parts.length) return "MT";
    return parts.slice(0, 2).map(p => p[0].toUpperCase()).join("");
  }

  function getTutorName(tid) {
    const st = getState();
    const u = (st.users || []).find(x => x && x.id === tid);
    return u ? (u.name || "—") : "—";
  }

  function getStudentVol(s) {
    if (!s) return "";
    if (typeof s.volunteer === "string") return s.volunteer.trim();
    if (Array.isArray(s.volunteers) && s.volunteers.length) return String(s.volunteers[0] || "").trim();
    return "";
  }

  function getDormEntriesSafe(log) {
    if (!log) return [];
    if (typeof getDormLogEntries === "function") {
      try { return getDormLogEntries(log) || []; } catch (_) {}
    }
    return Array.isArray(log.entries) && log.entries.length ? log.entries : [log];
  }

  function toast(msg) {
    if (typeof showToast === "function") showToast(msg);
  }

  const NF_ICONS = {
    map: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7l6 -3l6 3l6 -3v13l-6 3l-6 -3l-6 3v-13"/><path d="M9 4v13"/><path d="M15 7v13"/></svg>`,
    timeline: `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19l16 0"/><path d="M4 15l4 -6l4 2l4 -5l4 4"/></svg>`,
    bed: `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 9m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/><path d="M22 17v-3h-20"/><path d="M2 8v9"/><path d="M12 14h10v-2a3 3 0 0 0 -3 -3h-7v5z"/></svg>`,
    palette: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21a9 9 0 0 1 0 -18c4.97 0 9 3.582 9 8c0 1.06 -.474 2.078 -1.318 2.828c-.844 .75 -1.989 1.172 -3.182 1.172h-2.5a2 2 0 0 0 -1 3.75a1.3 1.3 0 0 1 -1 2.25"/><path d="M8.5 10.5m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"/><path d="M12.5 7.5m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"/><path d="M16.5 10.5m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"/></svg>`,
    cloud: `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round"><path d="M7 18a4.6 4.4 0 0 1 0 -9a5 4.5 0 0 1 11 2h1a3.5 3.5 0 0 1 0 7h-12"/><path d="M12 13v2m-3 -1v2m6 -2v2"/></svg>`,
    tools: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h4l13 -13a1.5 1.5 0 0 0 -4 -4l-13 13v4"/><path d="M14.5 5.5l4 4"/><path d="M12 8l-5 -5l-4 4l5 5"/><path d="M7 8l-1.5 1.5"/><path d="M16 12l5 5l-4 4l-5 -5"/><path d="M16 17l-1.5 1.5"/></svg>`,
    qr: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4m0 1a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v4a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1z"/><path d="M7 17l0 .01"/><path d="M14 4m0 1a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v4a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1z"/><path d="M7 7l0 .01"/><path d="M4 14m0 1a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v4a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1z"/><path d="M17 7l0 .01"/><path d="M14 14l3 0"/><path d="M20 14l0 .01"/><path d="M14 14l0 3"/><path d="M14 20l3 0"/><path d="M17 17l3 0"/><path d="M20 17l0 3"/></svg>`,
    close: `<svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6l-12 12"/><path d="M6 6l12 12"/></svg>`,
    copy: `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 8m0 2a2 2 0 0 1 2 -2h8a2 2 0 0 1 2 2v8a2 2 0 0 1 -2 2h-8a2 2 0 0 1 -2 -2z"/><path d="M16 8v-2a2 2 0 0 0 -2 -2h-8a2 2 0 0 0 -2 2v8a2 2 0 0 0 2 2h2"/></svg>`,
    download: `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2 -2v-2"/><path d="M7 11l5 5l5 -5"/><path d="M12 4l0 12"/></svg>`,
    print: `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 17h2a2 2 0 0 0 2 -2v-4a2 2 0 0 0 -2 -2h-14a2 2 0 0 0 -2 2v4a2 2 0 0 0 2 2h2"/><path d="M17 9v-4a2 2 0 0 0 -2 -2h-6a2 2 0 0 0 -2 2v4"/><path d="M7 13m0 2a2 2 0 0 1 2 -2h6a2 2 0 0 1 2 2v4a2 2 0 0 1 -2 2h-6a2 2 0 0 1 -2 -2z"/></svg>`,
    pin: `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 4.5l-4 4l-4 1.5l-1.5 1.5l7 7l1.5 -1.5l1.5 -4l4 -4"/><path d="M9 15l-4.5 4.5"/><path d="M14.5 4l5.5 5.5"/></svg>`,
    trash: `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7l16 0"/><path d="M10 11l0 6"/><path d="M14 11l0 6"/><path d="M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2 -2l1 -12"/><path d="M9 7v-3a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v3"/></svg>`,
    check: `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5l10 -10"/></svg>`,
    idCard: `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 4m0 3a3 3 0 0 1 3 -3h12a3 3 0 0 1 3 3v10a3 3 0 0 1 -3 3h-12a3 3 0 0 1 -3 -3z"/><path d="M9 10m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/><path d="M15 8l2 0"/><path d="M15 12l2 0"/><path d="M7 16l10 0"/></svg>`,
    lang: `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5h7"/><path d="M9 3v2c0 4.418 -2.239 8 -5 8"/><path d="M5 9c0 2.144 2.952 3.908 6.7 4"/><path d="M12 20l4 -9l4 9"/><path d="M19.1 18h-6.2"/></svg>`,
    note: `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 20l7 -7"/><path d="M13 20v-6a1 1 0 0 1 1 -1h6v-7a2 2 0 0 0 -2 -2h-12a2 2 0 0 0 -2 2v12a2 2 0 0 0 2 2h7"/></svg>`,
    refresh: `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M20 11a8.1 8.1 0 0 0 -15.5 -2m-.5 -4v4h4"/><path d="M4 13a8.1 8.1 0 0 0 15.5 2m.5 4v-4h-4"/></svg>`
  };

  function ensureNewFeaturesStyles() {
    if (document.getElementById("portalNewFeaturesStyles")) return;
    const st = document.createElement("style");
    st.id = "portalNewFeaturesStyles";
    st.textContent = `
      /* ===== 1. КАРТА ЗЕМЛЯЧЕСТВ УЗБЕКИСТАНА (SVG) ===== */
      .nf-uz-grid {
        display: grid;
        grid-template-columns: minmax(0, 1.35fr) minmax(300px, 0.9fr);
        gap: 14px;
        align-items: start;
      }
      @media (max-width: 1020px) {
        .nf-uz-grid { grid-template-columns: 1fr; }
      }
      .nf-uz-map-card, .nf-uz-side-card {
        padding: 16px;
        border-radius: 18px;
        background: var(--surface);
        border: 1px solid var(--border);
      }
      .nf-uz-stage {
        position: relative;
        width: 100%;
        padding: 12px;
        border-radius: 14px;
        background: var(--surface-alt);
        border: 1px solid var(--border);
        overflow: hidden;
      }
      body.dark .nf-uz-stage {
        background: #101622;
      }
      .nf-uz-region {
        cursor: pointer;
        transition: filter 0.16s ease, stroke-width 0.16s ease, opacity 0.16s ease;
      }
      .nf-uz-region:hover {
        filter: brightness(1.1);
        stroke-width: 2.4;
      }
      .nf-uz-region.selected {
        stroke: var(--accent, #ff6b3d) !important;
        stroke-width: 3 !important;
        filter: drop-shadow(0 0 8px rgba(var(--accent-rgb, 255, 107, 61), 0.45));
      }
      .nf-uz-region.selected path, .nf-uz-region.selected polygon {
        stroke: var(--accent, #ff6b3d) !important;
        stroke-width: 3 !important;
      }
      .nf-uz-bar-row {
        display: flex;
        flex-direction: column;
        gap: 4px;
        margin-bottom: 8px;
      }
      .nf-uz-bar-top {
        display: flex;
        justify-content: space-between;
        font-size: 12px;
        font-weight: 700;
      }
      .nf-uz-bar-track {
        height: 7px;
        border-radius: 999px;
        background: var(--surface-alt);
        border: 1px solid var(--border);
        overflow: hidden;
      }
      .nf-uz-bar-fill {
        height: 100%;
        border-radius: 999px;
      }
      .nf-person-row {
        display: flex;
        align-items: center;
        gap: 9px;
        padding: 8px 10px;
        border-radius: 12px;
        background: var(--surface-alt);
        border: 1px solid var(--border);
        cursor: pointer;
        transition: border-color 0.15s ease;
      }
      .nf-person-row:hover {
        border-color: var(--accent, #ff6b3d);
      }
      .nf-av-sm {
        width: 34px;
        height: 34px;
        border-radius: 9px;
        background: rgba(var(--accent-rgb, 255, 107, 61), 0.14);
        color: var(--accent, #ff6b3d);
        font-size: 11.5px;
        font-weight: 800;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        overflow: hidden;
        flex-shrink: 0;
      }
      .nf-av-sm img { width: 100%; height: 100%; object-fit: cover; display: block; }

      /* ===== 2. ТАЙМЛАЙН-БИОГРАФИЯ СТУДЕНТА ===== */
      #nfBioModal .modal-box { max-width: 820px; }
      .nf-bio-hero {
        display: flex;
        align-items: center;
        gap: 14px;
        padding: 14px 16px;
        border-radius: 15px;
        background: var(--surface-alt);
        border: 1px solid var(--border);
        margin-bottom: 16px;
        flex-wrap: wrap;
      }
      .nf-bio-av {
        width: 64px;
        height: 64px;
        border-radius: 16px;
        background: rgba(var(--accent-rgb, 255, 107, 61), 0.14);
        color: var(--accent, #ff6b3d);
        font-size: 20px;
        font-weight: 800;
        display: flex;
        align-items: center;
        justify-content: center;
        overflow: hidden;
        flex-shrink: 0;
        border: 2px solid var(--accent, #ff6b3d);
      }
      .nf-bio-av img { width: 100%; height: 100%; object-fit: cover; }
      .nf-bio-axis {
        position: relative;
        padding-left: 26px;
        display: flex;
        flex-direction: column;
        gap: 12px;
      }
      .nf-bio-axis::before {
        content: "";
        position: absolute;
        left: 9px;
        top: 6px;
        bottom: 6px;
        width: 2.5px;
        border-radius: 2px;
        background: var(--border);
      }
      .nf-bio-node {
        position: relative;
        padding: 11px 13px;
        border-radius: 13px;
        background: var(--surface-alt);
        border: 1px solid var(--border);
      }
      .nf-bio-node::before {
        content: "";
        position: absolute;
        left: -22px;
        top: 15px;
        width: 11px;
        height: 11px;
        border-radius: 50%;
        background: var(--node-col, #ff6b3d);
        box-shadow: 0 0 0 3px var(--surface);
      }

      /* ===== 3. МАСТЕР РАССЕЛЕНИЯ В ТТЖ ===== */
      #nfHousingWizardModal .modal-box { max-width: 780px; }
      .nf-wiz-grid {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 10px;
        margin-top: 12px;
      }
      @media (max-width: 760px) { .nf-wiz-grid { grid-template-columns: 1fr; } }
      .nf-wiz-room-card {
        padding: 14px;
        border-radius: 15px;
        background: var(--surface-alt);
        border: 1.5px solid var(--border);
        display: flex;
        flex-direction: column;
        gap: 8px;
      }
      .nf-wiz-room-card.best {
        border-color: #10b981;
        background: rgba(16, 185, 129, 0.06);
      }
      .nf-score-ring {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        padding: 4px 10px;
        border-radius: 999px;
        font-size: 13px;
        font-weight: 800;
        background: rgba(16, 185, 129, 0.16);
        color: #059669;
      }
      body.dark .nf-score-ring { color: #34d399; }

      /* ===== 4. СТУДИЯ ОТКРЫТОК И АФИШ (1080x1350) ===== */
      #nfCardStudioModal .modal-box { max-width: 980px; }
      .nf-studio-layout {
        display: grid;
        grid-template-columns: minmax(290px, 1fr) 360px;
        gap: 16px;
        align-items: start;
      }
      @media (max-width: 860px) { .nf-studio-layout { grid-template-columns: 1fr; } }
      .nf-studio-preview-wrap {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 10px;
        padding: 12px;
        border-radius: 16px;
        background: var(--surface-alt);
        border: 1px solid var(--border);
      }
      .nf-studio-canvas {
        width: 100%;
        max-width: 336px;
        aspect-ratio: 4 / 5;
        border-radius: 14px;
        box-shadow: 0 16px 40px rgba(15, 23, 42, 0.22);
        background: #0f172a;
      }
      .nf-chips-row {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
      }
      .nf-chip-btn {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        height: 30px;
        padding: 0 11px;
        border-radius: 999px;
        border: 1px solid var(--border);
        background: var(--surface-alt);
        color: var(--text-muted);
        font-family: inherit;
        font-size: 12px;
        font-weight: 700;
        cursor: pointer;
        transition: all 0.14s ease;
      }
      .nf-chip-btn:hover { border-color: var(--accent, #ff6b3d); color: var(--text); }
      .nf-chip-btn.active {
        background: rgba(var(--accent-rgb, 255, 107, 61), 0.14);
        border-color: var(--accent, #ff6b3d);
        color: var(--accent, #ff6b3d);
      }

      /* ===== 5. ЖИВОЙ КЛИМАТ САМАРКАНДА (AMBIENT CANVAS) ===== */
      #authScreen > canvas.nf-climate-canvas,
      #view-dashboard .page-header > canvas.nf-climate-canvas,
      canvas.nf-climate-canvas {
        position: absolute !important;
        inset: 0 !important;
        width: 100% !important;
        height: 100% !important;
        pointer-events: none !important;
        z-index: 0 !important;
        border-radius: inherit;
        margin: 0 !important;
      }
      #authScreen {
        position: relative;
        overflow: hidden;
      }
      #authScreen .auth-card {
        position: relative;
        z-index: 2;
      }

      /* ===== 6. ПОЛКА ИНСТРУМЕНТОВ ТЮТОРА (КНОПКА В НИЖНЕЙ ПАНЕЛИ ВМЕСТО ACCENT PICKER) + СТИКЕРЫ ===== */
      #accentPickerWrap {
        display: none !important;
      }
      .nf-floating-tools-btn {
        transition: border-color 0.16s ease, color 0.16s ease, background-color 0.16s ease, transform 0.15s ease;
      }
      .nf-floating-tools-btn:hover,
      .nf-floating-tools-btn.active {
        border-color: var(--accent, #ff6b3d) !important;
        color: var(--accent, #ff6b3d) !important;
        background: rgba(var(--accent-rgb, 255, 107, 61), 0.12) !important;
      }
      .nf-floating-tools-btn:active {
        transform: scale(0.94);
      }
      .nf-shelf-drawer {
        position: fixed;
        top: 74px;
        left: 16px;
        bottom: 76px;
        width: min(92vw, 390px);
        z-index: 1580;
        border-radius: 20px;
        background: rgba(255, 255, 255, 0.97);
        backdrop-filter: blur(18px) saturate(175%);
        -webkit-backdrop-filter: blur(18px) saturate(175%);
        border: 1px solid var(--border);
        box-shadow: 0 24px 60px rgba(15, 23, 42, 0.24);
        display: flex;
        flex-direction: column;
        overflow: hidden;
        transform: translateX(-115%);
        pointer-events: none;
        transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1);
      }
      .nf-shelf-drawer.open {
        pointer-events: auto;
      }
      body.dark .nf-shelf-drawer {
        background: rgba(20, 24, 34, 0.97);
        box-shadow: 0 26px 64px rgba(0, 0, 0, 0.62);
      }
      .nf-shelf-drawer.open {
        transform: translateX(0);
      }
      .nf-shelf-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 13px 15px;
        border-bottom: 1px solid var(--border);
      }
      .nf-shelf-tabs {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 5px;
        padding: 9px 12px;
        border-bottom: 1px solid var(--border);
        background: var(--surface-alt);
      }
      .nf-shelf-tab-btn {
        height: 33px;
        border-radius: 10px;
        border: 1px solid transparent;
        background: transparent;
        color: var(--text-muted);
        font-family: inherit;
        font-size: 11.5px;
        font-weight: 700;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 5px;
        cursor: pointer;
      }
      .nf-shelf-tab-btn.active {
        background: var(--surface);
        border-color: var(--border);
        color: var(--accent, #ff6b3d);
      }
      .nf-shelf-body {
        flex: 1;
        overflow-y: auto;
        padding: 13px 14px;
        display: flex;
        flex-direction: column;
        gap: 10px;
      }
      .nf-sticker-card {
        padding: 10px 11px;
        border-radius: 13px;
        border: 1px solid rgba(15, 23, 42, 0.12);
        color: #1e293b;
        display: flex;
        flex-direction: column;
        gap: 7px;
      }
      .nf-floating-sticker {
        position: fixed;
        z-index: 955;
        width: 220px;
        padding: 10px 11px;
        border-radius: 14px;
        box-shadow: 0 14px 32px rgba(15, 23, 42, 0.2);
        border: 1px solid rgba(15, 23, 42, 0.14);
        color: #1e293b;
        display: flex;
        flex-direction: column;
        gap: 6px;
      }
      .nf-floating-sticker-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        cursor: move;
        font-size: 11px;
        font-weight: 800;
        opacity: 0.72;
        user-select: none;
      }
      .nf-floating-sticker textarea {
        width: 100%;
        border: none;
        background: transparent;
        color: #0f172a;
        font-family: inherit;
        font-size: 12.5px;
        line-height: 1.4;
        resize: vertical;
        min-height: 58px;
        outline: none;
      }

      /* ===== 7. ПУЛЬС-ОПРОСНИК ПО QR-КОДУ ===== */
      #nfPulsePollModal .modal-box { max-width: 860px; }
      .nf-poll-live-grid {
        display: grid;
        grid-template-columns: 270px minmax(0, 1fr);
        gap: 16px;
        align-items: start;
      }
      @media (max-width: 780px) { .nf-poll-live-grid { grid-template-columns: 1fr; } }
      .nf-qr-box {
        padding: 16px;
        border-radius: 16px;
        background: var(--surface-alt);
        border: 1px solid var(--border);
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 10px;
        text-align: center;
      }
      .nf-qr-canvas {
        width: 210px;
        height: 210px;
        border-radius: 12px;
        background: #ffffff;
        padding: 8px;
        box-shadow: 0 8px 22px rgba(15, 23, 42, 0.1);
      }
      .nf-poll-bar-wrap {
        padding: 10px 12px;
        border-radius: 12px;
        background: var(--surface-alt);
        border: 1px solid var(--border);
      }
    `;
    document.head.appendChild(st);
  }


  // ============================================================================================
  // 1. ИНТЕРАКТИВНАЯ КАРТА ЗЕМЛЯЧЕСТВ УЗБЕКИСТАНА (SVG, 14 РЕГИОНОВ + НАСТАВНИКИ-ЗЕМЛЯКИ)
  // ============================================================================================
  const UZ_MAP_REGIONS = [
    {
      id: "karakalpakstan",
      ru: "Республика Каракалпакстан",
      oz: "Qoraqalpoğiston Respublikasi",
      short: "QR",
      match: ["qoraqalp", "каракалп", "nukus", "нукус"],
      path: "M 22 44 L 106 34 L 178 46 L 236 74 L 252 132 L 222 184 L 182 192 L 154 166 L 116 172 L 66 154 L 28 112 Z",
      cx: 132, cy: 112
    },
    {
      id: "khorezm",
      ru: "Хорезмская область",
      oz: "Xorazm viloyati",
      short: "XOR",
      match: ["xorazm", "хорезм", "urgench", "ургенч", "urganch"],
      path: "M 182 192 L 222 184 L 254 214 L 246 254 L 194 258 L 166 226 Z",
      cx: 210, cy: 224
    },
    {
      id: "navoiy",
      ru: "Навоийская область",
      oz: "Navoiy viloyati",
      short: "NAV",
      match: ["navoi", "навои"],
      path: "M 252 132 L 348 110 L 424 142 L 434 216 L 392 252 L 336 248 L 282 222 L 254 214 L 222 184 Z",
      cx: 338, cy: 184
    },
    {
      id: "bukhara",
      ru: "Бухарская область",
      oz: "Buxoro viloyati",
      short: "BUX",
      match: ["buxor", "бухар", "bukhar"],
      path: "M 246 254 L 282 222 L 336 248 L 368 278 L 354 334 L 296 342 L 244 304 Z",
      cx: 306, cy: 288
    },
    {
      id: "samarkand",
      ru: "Самаркандская область и г. Самарканд",
      oz: "Samarqand viloyati va şahri",
      short: "SAM",
      match: ["samarq", "самарк", "samark"],
      path: "M 368 278 L 392 252 L 468 250 L 496 294 L 464 332 L 398 326 Z",
      cx: 432, cy: 290
    },
    {
      id: "jizzakh",
      ru: "Джизакская область",
      oz: "Jizzax viloyati",
      short: "JIZ",
      match: ["jizzax", "джизак", "jizzak"],
      path: "M 434 216 L 498 206 L 542 238 L 528 286 L 496 294 L 468 250 Z",
      cx: 486, cy: 248
    },
    {
      id: "sirdaryo",
      ru: "Сырдарьинская область",
      oz: "Sirdaryo viloyati",
      short: "SIR",
      match: ["sirdar", "сырдар", "gulist", "гулист"],
      path: "M 542 238 L 584 226 L 602 268 L 566 296 L 528 286 Z",
      cx: 564, cy: 262
    },
    {
      id: "tashkent_region",
      ru: "Ташкентская область",
      oz: "Toşkent viloyati",
      short: "TV",
      match: ["toşkent vil", "toshkent vil", "ташкентская", "chirchiq", "чирчик", "olmaliq"],
      path: "M 560 176 L 638 148 L 692 174 L 680 236 L 630 264 L 602 268 L 584 226 Z",
      cx: 638, cy: 204
    },
    {
      id: "tashkent_city",
      ru: "г. Ташкент",
      oz: "Toşkent şahri",
      short: "TŞ",
      match: ["toşkent ş", "toshkent sh", "г. ташкент", "ташкент город", "tashkent city"],
      path: "M 604 198 L 628 192 L 636 212 L 614 222 Z",
      cx: 620, cy: 207
    },
    {
      id: "kashkadarya",
      ru: "Кашкадарьинская область",
      oz: "Qaşqadaryo viloyati",
      short: "QAŞ",
      match: ["qaşqad", "qashqad", "кашкад", "qarshi", "карши"],
      path: "M 354 334 L 398 326 L 464 332 L 496 364 L 456 408 L 380 402 L 344 370 Z",
      cx: 418, cy: 368
    },
    {
      id: "surkhandarya",
      ru: "Сурхандарьинская область",
      oz: "Surxondaryo viloyati",
      short: "SUR",
      match: ["surxon", "сурхан", "surkhan", "termez", "термез", "termiz"],
      path: "M 456 408 L 496 364 L 548 378 L 552 454 L 494 472 L 448 446 Z",
      cx: 502, cy: 424
    },
    {
      id: "namangan",
      ru: "Наманганская область",
      oz: "Namangan viloyati",
      short: "NAM",
      match: ["namang", "наманг"],
      path: "M 692 174 L 774 170 L 798 214 L 748 232 L 680 236 Z",
      cx: 740, cy: 202
    },
    {
      id: "andijan",
      ru: "Андижанская область",
      oz: "Andijon viloyati",
      short: "AND",
      match: ["andij", "андиж"],
      path: "M 798 214 L 866 218 L 876 260 L 814 274 L 778 248 Z",
      cx: 828, cy: 244
    },
    {
      id: "fergana",
      ru: "Ферганская область",
      oz: "Farğona viloyati",
      short: "FAR",
      match: ["farğon", "fargon", "ферган", "fergan", "qöqon", "коканд"],
      path: "M 680 236 L 748 232 L 778 248 L 814 274 L 780 304 L 704 294 L 664 268 Z",
      cx: 736, cy: 268
    }
  ];

  const _uzMapState = { selectedRegionId: "samarkand" };
  let _uzMapSvgMarkup = "";
  let _uzMapSvgPromise = null;
  const UZ_MAP_SVG_REGION_IDS = {
    UZQR: "karakalpakstan", UZXO: "khorezm", UZNW: "navoiy", UZBU: "bukhara",
    UZSA: "samarkand", UZJI: "jizzakh", UZSI: "sirdaryo", UZTO: "tashkent_region",
    UZTK: "tashkent_city", UZNG: "namangan", UZAN: "andijan", UZFA: "fergana",
    UZQA: "kashkadarya", UZSU: "surkhandarya"
  };

  function loadUzbekistanMapSvg() {
    if (_uzMapSvgMarkup) return Promise.resolve(_uzMapSvgMarkup);
    if (_uzMapSvgPromise) return _uzMapSvgPromise;
    const mapUrl = new URL("map.svg", document.baseURI).href;
    _uzMapSvgPromise = fetch(mapUrl, { cache: "force-cache" })
      .then(response => {
        if (!response.ok) throw new Error(`Map request failed: ${response.status}`);
        return response.text();
      })
      .then(markup => {
        const parsed = new DOMParser().parseFromString(markup, "image/svg+xml");
        if (parsed.querySelector("parsererror") || parsed.documentElement.localName !== "svg") {
          throw new Error("Invalid Uzbekistan map SVG");
        }
        _uzMapSvgMarkup = markup;
        return markup;
      })
      .catch(error => {
        _uzMapSvgPromise = null;
        throw error;
      });
    return _uzMapSvgPromise;
  }

  function detectStudentRegionId(student) {
    const raw = String((student && (student.region || student.originRegion || student.address)) || "").toLowerCase().trim();
    if (!raw) return "";
    // Сначала проверяем точное попадание г. Ташкент vs Ташкентская область
    if (/(?:toşkent|toshkent|ташкент|tashkent)/.test(raw)) {
      if (/(?:şahr|shahr|город|г\.|city)/.test(raw) && !/(?:viloyat|област)/.test(raw)) {
        return "tashkent_city";
      }
      if (/(?:viloyat|област|region)/.test(raw)) {
        return "tashkent_region";
      }
      return "tashkent_city";
    }
    for (let i = 0; i < UZ_MAP_REGIONS.length; i++) {
      const reg = UZ_MAP_REGIONS[i];
      if (reg.match.some(m => raw.includes(m))) return reg.id;
    }
    return "";
  }

  function renderUzbekistanMapWorkspace(area) {
    if (!_uzMapSvgMarkup) {
      area.innerHTML = `<div class="nf-uz-map-card"><div class="nf-uz-stage" style="min-height:260px;display:grid;place-items:center;"><span class="st-meta">${tr("Загрузка карты Узбекистана...", "Özbekiston xaritasi yuklanmoqda...")}</span></div></div>`;
      loadUzbekistanMapSvg()
        .then(() => { if (area.isConnected) renderUzbekistanMapWorkspace(area); })
        .catch(() => {
          if (area.isConnected) area.innerHTML = `<div class="nf-uz-map-card"><div class="nf-uz-stage" style="min-height:260px;display:grid;place-items:center;"><span class="st-meta">${tr("Не удалось загрузить map.svg. Проверьте, что файл находится в корне сайта.", "map.svg yuklanmadi. Fayl saytning asosiy papkasida ekanini tekshiring.")}</span></div></div>`;
        });
      return;
    }

    const students = getScopedStudentsSafe();
    const byRegion = new Map();
    UZ_MAP_REGIONS.forEach(r => byRegion.set(r.id, []));
    const foreignOrUnset = [];

    students.forEach(s => {
      const rid = detectStudentRegionId(s);
      if (rid && byRegion.has(rid)) byRegion.get(rid).push(s);
      else foreignOrUnset.push(s);
    });

    const maxCnt = Math.max(1, ...[...byRegion.values()].map(arr => arr.length));
    const selReg = UZ_MAP_REGIONS.find(r => r.id === _uzMapState.selectedRegionId) || UZ_MAP_REGIONS[4];
    const selList = byRegion.get(selReg.id) || [];

    const isDark = document.body.classList.contains("dark");
    const accentHex = getAccentHex();

    const mapDoc = new DOMParser().parseFromString(_uzMapSvgMarkup, "image/svg+xml");
    const svgNamespace = "http://www.w3.org/2000/svg";
    const sourceRoot = mapDoc.documentElement;
    const sourceFeatures = mapDoc.getElementById("features") || sourceRoot;
    const mapViewBox = sourceRoot.getAttribute("viewBox") || "0 0 1000 652";
    const regionShapes = [...sourceFeatures.querySelectorAll("path[id], polygon[id]")];
    const regionsSvg = regionShapes.map(shape => {
      const regionId = UZ_MAP_SVG_REGION_IDS[shape.getAttribute("id")];
      const region = UZ_MAP_REGIONS.find(item => item.id === regionId);
      if (!region) return "";
      const cnt = (byRegion.get(region.id) || []).length;
      const ratio = cnt / maxCnt;
      const fill = cnt === 0
        ? (isDark ? "#1e293b" : "#e2e8f0")
        : `rgba(var(--accent-rgb, 255, 107, 61), ${(0.18 + ratio * 0.68).toFixed(2)})`;
      const regionGroup = mapDoc.createElementNS(svgNamespace, "g");
      regionGroup.setAttribute("class", `nf-uz-region ${region.id === selReg.id ? "selected" : ""}`);
      regionGroup.setAttribute("data-uz-reg", region.id);
      const shapeClone = shape.cloneNode(true);
      shapeClone.setAttribute("style", `fill:${fill};stroke:${isDark ? "#334155" : "#ffffff"};stroke-width:2;stroke-linejoin:round;stroke-linecap:round;vector-effect:non-scaling-stroke;`);
      shapeClone.setAttribute("pointer-events", "visiblePainted");
      regionGroup.appendChild(shapeClone);
      return new XMLSerializer().serializeToString(regionGroup);
    }).join("");

    // Статистика выбранного региона
    const dormCnt = selList.filter(s => s.housingType === "dorm").length;
    const rentCnt = selList.filter(s => s.housingType === "rent").length;
    const relCnt = selList.filter(s => s.housingType === "relatives").length;
    const ownCnt = selList.filter(s => s.housingType === "own").length;
    const totalSel = selList.length || 1;

    // Наставники-земляки (старшекурсники 3-4 курса, старосты, волонтёры, Qalqon)
    const mentors = selList
      .filter(s => Number(s.course) >= 3 || s.isLeader || s.isQalqon || getStudentVol(s))
      .sort((a, b) => {
        const scA = (Number(a.course) >= 3 ? 4 : 0) + (a.isLeader ? 3 : 0) + (a.isQalqon ? 2 : 0) + (getStudentVol(a) ? 2 : 0);
        const scB = (Number(b.course) >= 3 ? 4 : 0) + (b.isLeader ? 3 : 0) + (b.isQalqon ? 2 : 0) + (getStudentVol(b) ? 2 : 0);
        return scB - scA;
      })
      .slice(0, 6);

    const freshmen = selList.filter(s => Number(s.course) === 1).slice(0, 8);

    const barItem = (lbl, val, color) => {
      const pct = selList.length ? Math.round((val / totalSel) * 100) : 0;
      return `
        <div class="nf-uz-bar-row">
          <div class="nf-uz-bar-top">
            <span style="color:var(--text);">${esc(lbl)}</span>
            <span style="color:var(--text-muted);">${val} (${pct}%)</span>
          </div>
          <div class="nf-uz-bar-track"><div class="nf-uz-bar-fill" style="width:${pct}%; background:${color};"></div></div>
        </div>
      `;
    };

    const renderPerson = (s, tag) => {
      const av = s.photo ? `<img src="${esc(s.photo)}" alt="" />` : esc(getInitials(s.name));
      return `
        <div class="nf-person-row" data-uz-open-st="${esc(s.id)}">
          <div class="nf-av-sm">${av}</div>
          <div style="flex:1; min-width:0;">
            <div style="font-size:12.5px; font-weight:700; color:var(--text); white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${esc(s.name)}</div>
            <div class="st-meta">${esc(s.group || "—")} • ${esc(s.course || "—")} ${tr("курс", "kurs")}${s.housingType === "dorm" && s.room ? ` • ТТЖ №${esc(s.room)}` : ""}</div>
          </div>
          <span style="font-size:10.5px; font-weight:800; padding:2px 7px; border-radius:999px; background:rgba(var(--accent-rgb,255,107,61),0.12); color:${accentHex}; flex-shrink:0;">${esc(tag)}</span>
        </div>
      `;
    };

    const regionQuickPills = UZ_MAP_REGIONS.map(r => {
      const c = (byRegion.get(r.id) || []).length;
      return `<button type="button" class="nf-chip-btn ${r.id === selReg.id ? "active" : ""}" data-uz-reg="${r.id}">${esc(r.short)} (${c})</button>`;
    }).join("");

    area.innerHTML = `
      <div class="nf-uz-grid">
        <div class="nf-uz-map-card">
          <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; flex-wrap:wrap; margin-bottom:12px;">
            <div>
              <h3 style="margin:0; font-size:15.5px; font-weight:800; color:var(--text);">${tr("Интерактивная карта землячеств Узбекистана", "Özbekiston hududlari xaritasi")}</h3>
              <div class="st-meta">${tr("Кликните по любому из 14 регионов для просмотра расселения и подбора наставников-земляков", "Joylaşuv va hamşahar murabbiylarni köriş uçun 14 hududdan birini bosing")}</div>
            </div>
            <span class="st-meta">${tr("Всего с регионом", "Hududi kiritilgan")}: <strong>${students.length - foreignOrUnset.length}</strong> / ${students.length}</span>
          </div>

          <div class="nf-uz-stage">
            <svg id="nfUzbekistanMapSvg" viewBox="${esc(mapViewBox)}" width="100%" style="display:block; width:100%; height:auto; max-width:100%; max-height:430px; margin:auto;" xmlns="http://www.w3.org/2000/svg">
              ${regionsSvg}
            </svg>
          </div>

          <div class="nf-chips-row" style="margin-top:12px;">${regionQuickPills}</div>
        </div>

        <aside class="nf-uz-side-card">
          <div style="margin-bottom:12px;">
            <div style="font-size:11px; font-weight:800; text-transform:uppercase; color:var(--accent,#ff6b3d);">${tr("Выбранный регион", "Tanlangan hudud")}</div>
            <h3 style="margin:3px 0 2px; font-size:16px; font-weight:800; color:var(--text);">${esc(tr(selReg.ru, selReg.oz))}</h3>
            <div class="st-meta">${tr("Студентов из региона", "Hududdan kelgan talabalar")}: <strong>${selList.length}</strong></div>
          </div>

          <div style="margin-bottom:14px;">
            <div style="font-size:11.5px; font-weight:800; text-transform:uppercase; color:var(--text-muted); margin-bottom:7px;">${tr("Где живут в Самарканде", "Samarqandda qayerda yaşaşadi")}</div>
            ${barItem(tr("Общежитие (ТТЖ)", "Yotoqxona (TTJ)"), dormCnt, "#06b6d4")}
            ${barItem(tr("Съёмная квартира", "Ijara xonadon"), rentCnt, "#10b981")}
            ${barItem(tr("У родственников", "Qarindoşinikida"), relCnt, "#a855f7")}
            ${barItem(tr("Свой дом", "Öz uyidan"), ownCnt, "#64748b")}
          </div>

          <div style="margin-bottom:14px;">
            <div style="font-size:11.5px; font-weight:800; text-transform:uppercase; color:var(--text-muted); margin-bottom:7px;">${tr("Наставники-земляки (старшекурсники и актив)", "Hamşahar murabbiylar (yuqori kurs va faollar)")} (${mentors.length})</div>
            <div style="display:flex; flex-direction:column; gap:6px;">
              ${mentors.length
                ? mentors.map(m => renderPerson(m, m.isLeader ? tr("Староста", "Sardor") : (m.isQalqon ? "Qalqon" : `${m.course} ${tr("курс", "kurs")}`))).join("")
                : `<div class="st-meta">${tr("В этом регионе пока нет старшекурсников в базе.", "Bu hududda yuqori kurs talabalari hali yöq.")}</div>`}
            </div>
          </div>

          <div>
            <div style="font-size:11.5px; font-weight:800; text-transform:uppercase; color:var(--text-muted); margin-bottom:7px;">${tr("Первокурсники из этого региона", "Uşbu hududdan 1-kurs talabalari")} (${freshmen.length})</div>
            <div style="display:flex; flex-direction:column; gap:6px;">
              ${freshmen.length
                ? freshmen.map(f => renderPerson(f, tr("1 курс", "1-kurs"))).join("")
                : `<div class="st-meta">${tr("Первокурсников из выбранного региона нет.", "Tanlangan hududdan 1-kurs talabalari yöq.")}</div>`}
            </div>
          </div>
        </aside>
      </div>
    `;

    const mapSvg = area.querySelector("#nfUzbekistanMapSvg");
    mapSvg?.querySelectorAll(".nf-uz-region").forEach(group => {
      const region = UZ_MAP_REGIONS.find(item => item.id === group.getAttribute("data-uz-reg"));
      const shape = group.querySelector("path, polygon");
      if (!region || !shape) return;
      let bounds;
      try { bounds = shape.getBBox(); } catch (e) { return; }
      const count = (byRegion.get(region.id) || []).length;
      const labelSize = Math.max(8, Math.min(15, Math.min(bounds.width / 4.2, bounds.height / 3.1)));
      const text = mapDoc.createElementNS(svgNamespace, "text");
      text.setAttribute("x", String(bounds.x + bounds.width / 2));
      text.setAttribute("y", String(bounds.y + bounds.height / 2 - labelSize * 0.12));
      text.setAttribute("text-anchor", "middle");
      text.setAttribute("font-family", "Onest, system-ui, sans-serif");
      text.setAttribute("font-size", String(labelSize));
      text.setAttribute("font-weight", "800");
      text.setAttribute("fill", (count / maxCnt) > 0.45 ? "#ffffff" : (isDark ? "#e2e8f0" : "#1e293b"));
      text.setAttribute("pointer-events", "none");
      const shortLabel = mapDoc.createElementNS(svgNamespace, "tspan");
      shortLabel.textContent = region.short;
      shortLabel.setAttribute("x", String(bounds.x + bounds.width / 2));
      text.appendChild(shortLabel);
      const countLabel = mapDoc.createElementNS(svgNamespace, "tspan");
      countLabel.textContent = String(count);
      countLabel.setAttribute("x", String(bounds.x + bounds.width / 2));
      countLabel.setAttribute("dy", String(labelSize * 1.15));
      text.appendChild(countLabel);
      // Move the label into the live SVG namespace/document after using the parsed map for geometry.
      mapSvg.appendChild(document.importNode(text, true));
    });

    area.querySelectorAll("[data-uz-reg]").forEach(el => {
      el.addEventListener("click", () => {
        _uzMapState.selectedRegionId = el.getAttribute("data-uz-reg");
        renderUzbekistanMapWorkspace(area);
      });
    });

    area.querySelectorAll("[data-uz-open-st]").forEach(row => {
      row.addEventListener("click", () => {
        if (typeof openStudentModal === "function") openStudentModal(row.getAttribute("data-uz-open-st"));
      });
    });
  }

  // ============================================================================================
  // 2. ТАЙМЛАЙН-БИОГРАФИЯ СТУДЕНТА (ВИЗУАЛЬНАЯ ОСЬ + ЭКСПОРТ PNG / PDF)
  // ============================================================================================
  function collectStudentBiographyMilestones(student) {
    if (!student) return [];
    const st = getState();
    const list = [];

    // 1. Старт обучения и происхождение
    const courseNum = Number(student.course) || 1;
    const estStartYear = new Date().getFullYear() - Math.max(0, courseNum - 1);
    list.push({
      date: `${estStartYear}-09-01`,
      color: "#2563eb",
      category: tr("Поступление и профиль", "Qabul va profil"),
      title: `${tr("Зачислен в группу", "Guruhga qabul qilindi")} ${student.group || "—"} (${courseNum} ${tr("курс", "kurs")})`,
      detail: `${tr("Регион", "Hudud")}: ${student.region || "—"} • ${tr("Форма", "Şakl")}: ${student.studyForm || "contract"}`
    });

    // 2. Заселение / проживание
    const hLabel = student.housingType === "dorm"
      ? `${tr("Заселение в общежитие (ТТЖ), комната №", "Yotoqxonaga (TTJ) joylaşiş, xona №")}${student.room || "—"}`
      : (student.housingType === "rent"
          ? `${tr("Проживание на съёмной квартире", "Ijara xonadonda yaşaş")}: ${student.address || "—"}`
          : (student.housingType === "relatives" ? tr("Проживание у родственников", "Qarindoşlarinikida yaşaş") : tr("Проживание в собственном доме", "Öz uyidan qatnab öqiş")));
    list.push({
      date: `${estStartYear}-09-10`,
      color: "#06b6d4",
      category: tr("Проживание", "Turar joy"),
      title: hLabel,
      detail: student.isQalqon ? tr("Участник студенческого отряда Qalqon", "Qalqon talabalar guruhi a’zosi") : ""
    });

    // 3. Волонтёрство и лидерство
    const vol = getStudentVol(student);
    if (student.isLeader || (vol && vol !== "Нет" && vol !== "none")) {
      list.push({
        date: `${estStartYear}-10-15`,
        color: "#a855f7",
        category: tr("Общественная активность", "Ijtimoiy faollik"),
        title: [student.isLeader ? tr("Староста учебной группы", "Guruh sardori") : "", vol ? `${tr("Волонтёр", "Volontyor")}: ${vol}` : ""].filter(Boolean).join(" • "),
        detail: Array.isArray(student.languages) && student.languages.length ? `${tr("Языки", "Tillar")}: ${student.languages.join(", ")}` : ""
      });
    }

    // 4. Достижения, сертификаты и стипендии
    (student.achievements || []).forEach(ach => {
      if (!ach) return;
      list.push({
        date: ach.date || new Date().toISOString().slice(0, 10),
        color: "#f59e0b",
        category: tr("Достижение / Сертификат", "Yutuq / Sertifikat"),
        title: ach.title || ach.name || tr("Награда", "Mukofot"),
        detail: [ach.type || "", ach.level || "", ach.note || ""].filter(Boolean).join(" • ")
      });
    });

    // 5. Трудоустройство
    if (student.employed) {
      list.push({
        date: new Date().toISOString().slice(0, 10),
        color: "#10b981",
        category: tr("Трудоустройство", "Bandlik"),
        title: `${student.empOrg || tr("Место работы", "Iş joyi")} — ${student.empPosition || tr("Сотрудник", "Xodim")}`,
        detail: [student.empTimeFrom && student.empTimeTo ? `${student.empTimeFrom}–${student.empTimeTo}` : "", student.empAddress || ""].filter(Boolean).join(" • ")
      });
    }

    // 6. Мониторинг и снятие с мониторинга
    (st.monitoring || []).filter(m => m && m.studentId === student.id).forEach(m => {
      const ents = Array.isArray(m.entries) ? m.entries : [];
      const firstDate = (ents[ents.length - 1] && ents[ents.length - 1].date) || m.createdAt || new Date().toISOString().slice(0, 10);
      list.push({
        date: String(firstDate).slice(0, 10),
        color: m.status === "archived" ? "#10b981" : "#ef4444",
        category: m.status === "archived" ? tr("Снят с мониторинга", "Monitoringdan çiqarilgan") : tr("Индивидуальный мониторинг", "Individual monitoring"),
        title: m.category || tr("Мониторинг", "Monitoring"),
        detail: (ents[0] && ents[0].text) || (m.status === "archived" ? tr("Воспитательная работа успешно завершена", "Tarbiyaviy iş muvaffaqiyatli yakunlandi") : "")
      });
    });

    // 7. Записи обходов общежития / аренды (последние 3)
    if (student.housingType === "dorm" && student.room) {
      const roomLogs = (st.dormLogs || []).filter(d => d && String(d.room || "").trim() === String(student.room).trim());
      const flat = [];
      roomLogs.forEach(d => getDormEntriesSafe(d).forEach(e => flat.push(e)));
      flat.sort((a, b) => String(b.date || "").localeCompare(String(a.date || "")));
      flat.slice(0, 3).forEach(e => {
        list.push({
          date: String(e.date || "").slice(0, 10) || new Date().toISOString().slice(0, 10),
          color: "#0ea5e9",
          category: tr("Обход общежития", "Yotoqxona obxodi"),
          title: e.category || tr("Плановая проверка", "Rejali tekşiruv"),
          detail: String(e.notes || "").slice(0, 140)
        });
      });
    }

    list.sort((a, b) => String(a.date || "").localeCompare(String(b.date || "")));
    return list;
  }

  function exportBiographyToPng(student, milestones) {
    const W = 1200;
    const itemH = 112;
    const H = Math.max(920, 340 + milestones.length * itemH + 90);
    const canvas = document.createElement("canvas");
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext("2d");
    const accent = getAccentHex();

    // Фон
    ctx.fillStyle = "#f8fafc";
    ctx.fillRect(0, 0, W, H);

    // Шапка характеристики
    const grad = ctx.createLinearGradient(0, 0, W, 240);
    grad.addColorStop(0, "#0f172a");
    grad.addColorStop(1, "#1e293b");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, 235);

    ctx.fillStyle = accent;
    ctx.fillRect(0, 231, W, 5);

    // Заголовок вуза
    ctx.fillStyle = "rgba(255,255,255,0.68)";
    ctx.font = "700 18px Onest, system-ui, sans-serif";
    ctx.fillText("SRIUTCH • MYTUTORS STUDENT BIOGRAPHY", 64, 54);

    // Аватар-кружок с инициалами
    ctx.fillStyle = accent;
    ctx.beginPath();
    ctx.arc(110, 142, 46, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.font = "800 30px Onest, system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(getInitials(student.name), 110, 153);
    ctx.textAlign = "left";

    // Ф.И.О. и метаданные
    ctx.fillStyle = "#ffffff";
    ctx.font = "800 34px Onest, system-ui, sans-serif";
    ctx.fillText(String(student.name || "—").slice(0, 42), 180, 132);

    ctx.fillStyle = "rgba(226,232,240,0.9)";
    ctx.font = "600 20px Onest, system-ui, sans-serif";
    const metaLine = `${student.group || "—"}  •  ${student.course || "—"} ${tr("курс", "kurs")}  •  ${student.region || "Uzbekistan"}  •  ${tr("Тютор", "Tyutor")}: ${getTutorName(student.tutorId)}`;
    ctx.fillText(metaLine.slice(0, 74), 180, 170);

    // Вертикальная ось
    const axisX = 110;
    ctx.strokeStyle = "#cbd5e1";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(axisX, 285);
    ctx.lineTo(axisX, H - 85);
    ctx.stroke();

    milestones.forEach((m, i) => {
      const y = 290 + i * itemH;
      ctx.fillStyle = m.color || accent;
      ctx.beginPath();
      ctx.arc(axisX, y + 32, 11, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#f8fafc";
      ctx.lineWidth = 4;
      ctx.stroke();

      // Карточка события
      ctx.fillStyle = "#ffffff";
      ctx.strokeStyle = "#e2e8f0";
      ctx.lineWidth = 2;
      roundRectPath(ctx, 152, y, W - 210, 92, 16);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = m.color || accent;
      ctx.font = "800 15px Onest, system-ui, sans-serif";
      ctx.fillText(`${m.date || "—"}   •   ${String(m.category || "").toUpperCase()}`, 176, y + 28);

      ctx.fillStyle = "#0f172a";
      ctx.font = "800 20px Onest, system-ui, sans-serif";
      ctx.fillText(String(m.title || "").slice(0, 68), 176, y + 56);

      if (m.detail) {
        ctx.fillStyle = "#64748b";
        ctx.font = "500 15px Onest, system-ui, sans-serif";
        ctx.fillText(String(m.detail).slice(0, 88), 176, y + 80);
      }
    });

    // Подвал
    ctx.fillStyle = "#94a3b8";
    ctx.font = "600 15px Onest, system-ui, sans-serif";
    ctx.fillText(`${tr("Сформировано в портале MyTutors", "MyTutors portalida yaratildi")} • ${new Date().toLocaleDateString("ru-RU")}`, 64, H - 32);

    const a = document.createElement("a");
    a.download = `Biography_${String(student.name || "student").replace(/\s+/g, "_")}.png`;
    a.href = canvas.toDataURL("image/png");
    a.click();
    toast(tr("Инфографика-биография сохранена (PNG)", "Biografiya infografikasi saqlandi (PNG)"));
  }

  function exportBiographyToPdfPrint(student, milestones) {
    const win = window.open("", "_blank", "width=900,height=750");
    if (!win) {
      toast(tr("Разрешите всплывающие окна для печати PDF", "PDF çop etiş uçun oyna oçişga ruxsat bering"));
      return;
    }
    const accent = getAccentHex();
    const rowsHtml = milestones.map(m => `
      <div class="row">
        <div class="dot" style="background:${m.color || accent};"></div>
        <div class="box">
          <div class="cat" style="color:${m.color || accent};">${esc(m.date)} • ${esc(m.category)}</div>
          <div class="ttl">${esc(m.title)}</div>
          ${m.detail ? `<div class="dtl">${esc(m.detail)}</div>` : ""}
        </div>
      </div>
    `).join("");

    win.document.write(`<!DOCTYPE html><html><head><meta charset="UTF-8"/><title>${esc(student.name)} — Biography</title>
      <style>
        body{font-family:system-ui,-apple-system,sans-serif;margin:0;padding:28px;color:#0f172a;background:#fff}
        .hero{background:#0f172a;color:#fff;padding:22px 24px;border-radius:16px;border-bottom:4px solid ${accent};margin-bottom:22px}
        .hero h1{margin:6px 0 4px;font-size:24px}
        .hero .sub{font-size:13px;opacity:.85}
        .axis{border-left:3px solid #cbd5e1;margin-left:12px;padding-left:20px;display:flex;flex-direction:column;gap:12px}
        .row{position:relative}
        .dot{position:absolute;left:-28px;top:14px;width:12px;height:12px;border-radius:50%;border:2px solid #fff}
        .box{border:1px solid #e2e8f0;border-radius:12px;padding:11px 14px;background:#f8fafc}
        .cat{font-size:11px;font-weight:800;text-transform:uppercase;margin-bottom:3px}
        .ttl{font-size:15px;font-weight:700}
        .dtl{font-size:12.5px;color:#475569;margin-top:3px}
        @media print { body { padding: 0; } }
      </style>
    </head><body>
      <div class="hero">
        <div style="font-size:11px;letter-spacing:1.4px;opacity:.7;font-weight:700;">SRIUTCH • MYTUTORS ХАРАКТЕРИСТИКА-БИОГРАФИЯ</div>
        <h1>${esc(student.name)}</h1>
        <div class="sub">${esc(student.group || "—")} • ${esc(student.course || "—")} ${tr("курс", "kurs")} • ${esc(student.region || "—")} • ${tr("Тютор", "Tyutor")}: ${esc(getTutorName(student.tutorId))}</div>
      </div>
      <div class="axis">${rowsHtml}</div>
      <script>window.onload=function(){setTimeout(function(){window.print();},260);};<\/script>
    </body></html>`);
    win.document.close();
  }

  window.openStudentBiographyModal = function(studentId) {
    const sid = studentId || document.getElementById("editStudentId")?.value || "";
    const student = getAllStudentsSafe().find(s => s && s.id === sid);
    if (!student) {
      toast(tr("Сначала откройте существующую карточку студента", "Avval mavjud talaba kartasini oçing"));
      return;
    }

    const milestones = collectStudentBiographyMilestones(student);
    let modal = document.getElementById("nfBioModal");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "nfBioModal";
      modal.className = "modal-backdrop hidden";
      modal.style.zIndex = "1630";
      modal.addEventListener("click", (e) => { if (e.target === modal) modal.classList.add("hidden"); });
      document.body.appendChild(modal);
    }

    const avHtml = student.photo ? `<img src="${esc(student.photo)}" alt="" />` : esc(getInitials(student.name));
    modal.innerHTML = `
      <div class="modal-box" onclick="event.stopPropagation()">
        <div class="modal-head">
          <div>
            <h3 class="modal-title">${tr("Таймлайн-биография студента", "Talabaning taymlayn-biografiyasi")}</h3>
            <div class="st-meta">${tr("Визуальная история пути обучения и характеристика-инфографика", "Öqiş yölini aks ettiruvçi vizual tarix va tavsifnoma-infografika")}</div>
          </div>
          <button type="button" class="icon-circle-btn sm" id="nfBioCloseBtn">${NF_ICONS.close}</button>
        </div>
        <div class="modal-body">
          <div class="nf-bio-hero">
            <div class="nf-bio-av">${avHtml}</div>
            <div style="flex:1; min-width:200px;">
              <div style="font-size:17px; font-weight:800; color:var(--text);">${esc(student.name)}</div>
              <div class="st-meta">${esc(student.group || "—")} • ${esc(student.course || "—")} ${tr("курс", "kurs")} • ${esc(student.region || "—")}</div>
              <div class="st-meta">${tr("Тютор", "Tyutor")}: <strong>${esc(getTutorName(student.tutorId))}</strong> • ${tr("Событий на оси", "Öqdagi voqealar")}: <strong>${milestones.length}</strong></div>
            </div>
            <div style="display:flex; gap:6px; flex-wrap:wrap;">
              <button type="button" class="btn-orange sm" id="nfBioPngBtn">${NF_ICONS.download}<span>PNG</span></button>
              <button type="button" class="btn-export sm" id="nfBioPdfBtn">${NF_ICONS.print}<span>PDF</span></button>
            </div>
          </div>

          <div class="nf-bio-axis">
            ${milestones.map(m => `
              <div class="nf-bio-node" style="--node-col:${m.color || "#ff6b3d"};">
                <div style="font-size:11px; font-weight:800; color:${m.color || "var(--accent)"}; text-transform:uppercase; margin-bottom:2px;">${esc(m.date)} • ${esc(m.category)}</div>
                <div style="font-size:13.5px; font-weight:800; color:var(--text);">${esc(m.title)}</div>
                ${m.detail ? `<div class="st-meta" style="margin-top:3px; line-height:1.4;">${esc(m.detail)}</div>` : ""}
              </div>
            `).join("")}
          </div>
        </div>
      </div>
    `;

    modal.querySelector("#nfBioCloseBtn").onclick = () => modal.classList.add("hidden");
    modal.querySelector("#nfBioPngBtn").onclick = () => exportBiographyToPng(student, milestones);
    modal.querySelector("#nfBioPdfBtn").onclick = () => exportBiographyToPdfPrint(student, milestones);
    modal.classList.remove("hidden");
  };

  // ============================================================================================
  // 3. МАСТЕР РАССЕЛЕНИЯ В ТТЖ (ТОП-3 КОМНАТЫ С % СОВМЕСТИМОСТИ)
  // ============================================================================================
  const _wiz = {
    studentId: "",
    search: "",
    capacity: 4
  };

  function computeRoomCompatibilityForStudent(candidate, maxCap = 4) {
    const allSt = getAllStudentsSafe();
    const st = getState();
    const roomMap = new Map();

    allSt.forEach(s => {
      if (!s || s.housingType !== "dorm") return;
      const r = String(s.room || "").trim();
      if (!r) return;
      if (!roomMap.has(r)) roomMap.set(r, []);
      roomMap.get(r).push(s);
    });

    const candGender = candidate.gender || "М";
    const candCourse = String(candidate.course || "1");
    const candReg = detectStudentRegionId(candidate);
    const candVol = getStudentVol(candidate);
    const candGroup = String(candidate.group || "");

    const badCats = new Set(["Конфликт с...", "Проблема с конкретными жильцами", "Коммунальные проблемы"]);
    const scored = [];

    roomMap.forEach((mates, roomNum) => {
      const others = mates.filter(m => m.id !== candidate.id);
      if (others.length >= maxCap) return; // Нет свободных мест
      // Жёсткое правило разделения по полу
      if (others.length > 0 && others.some(m => m.gender && m.gender !== candGender)) return;

      let score = 52;
      const pros = [];
      const notes = [];

      const freeSlots = maxCap - others.length;
      score += Math.min(8, freeSlots * 3);
      pros.push(`${tr("Свободно мест", "Böş örinlar")}: ${freeSlots}/${maxCap}`);

      if (others.some(m => String(m.course || "") === candCourse)) {
        score += 14;
        pros.push(tr("Совпадает курс", "Kursi mos"));
      }
      if (candReg && others.some(m => detectStudentRegionId(m) === candReg)) {
        score += 14;
        pros.push(tr("Есть земляки из региона", "Hamşaharlar bor"));
      }
      if (candVol && candVol !== "Нет" && others.some(m => getStudentVol(m) === candVol)) {
        score += 8;
        pros.push(`${tr("Общее волонтёрство", "Umumiy volontyorlik")}: ${candVol}`);
      }
      if (candGroup && others.some(m => String(m.group || "") === candGroup)) {
        score += 7;
        pros.push(tr("Одногруппники", "Guruhdoşlar"));
      }

      const logs = (st.dormLogs || []).filter(d => d && String(d.room || "").trim() === roomNum);
      const isGood = logs.some(d => d.isGood === true);
      if (isGood) {
        score += 9;
        pros.push(tr("Статус «Хорошая комната»", "«Yaxşi xona» holati"));
      }

      let hasConflict = false;
      logs.forEach(d => {
        getDormEntriesSafe(d).forEach(e => {
          if (e && badCats.has(e.category)) hasConflict = true;
        });
      });
      const resIds = new Set(others.map(x => x.id));
      const hasMon = (st.monitoring || []).some(m => m && m.status === "active" && resIds.has(m.studentId));

      if (hasConflict) {
        score -= 26;
        notes.push(tr("Были конфликтные записи в дневнике", "Kundalikda nizo qayd etilgan"));
      } else {
        score += 6;
        pros.push(tr("Без конфликтов в дневнике", "Kundalikda nizolarsiz"));
      }
      if (hasMon) {
        score -= 10;
        notes.push(tr("Есть жилец на мониторинге", "Monitoringdagi yaşovçi bor"));
      }

      const pct = Math.max(12, Math.min(99, Math.round(score)));
      scored.push({ room: roomNum, mates: others, freeSlots, pct, pros, notes });
    });

    scored.sort((a, b) => b.pct - a.pct);
    return scored.slice(0, 3);
  }

  window.openDormPlacementWizardModal = function(preselectStudentId = "") {
    if (preselectStudentId) _wiz.studentId = preselectStudentId;
    let modal = document.getElementById("nfHousingWizardModal");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "nfHousingWizardModal";
      modal.className = "modal-backdrop hidden";
      modal.style.zIndex = "1625";
      modal.addEventListener("click", (e) => { if (e.target === modal) modal.classList.add("hidden"); });
      document.body.appendChild(modal);
    }
    renderHousingWizardBody(modal);
    modal.classList.remove("hidden");
  };

  function renderHousingWizardBody(modal) {
    const scoped = getScopedStudentsSafe();
    const q = _wiz.search.trim().toLowerCase();
    const filteredSt = scoped
      .filter(s => !q || String(s.name || "").toLowerCase().includes(q) || String(s.group || "").toLowerCase().includes(q))
      .slice(0, 12);

    const picked = scoped.find(s => s.id === _wiz.studentId) || scoped.find(s => s.housingType !== "dorm") || scoped[0] || null;
    if (picked && !_wiz.studentId) _wiz.studentId = picked.id;

    const top3 = picked ? computeRoomCompatibilityForStudent(picked, _wiz.capacity) : [];

    modal.innerHTML = `
      <div class="modal-box" onclick="event.stopPropagation()">
        <div class="modal-head">
          <div>
            <h3 class="modal-title">${tr("Мастер расселения в ТТЖ", "TTJ ga joylaştiriş ustasi")}</h3>
            <div class="st-meta">${tr("Подбор Топ-3 комнат по свободным местам, полу, курсу, землячеству, волонтёрству и отсутствию конфликтов", "Böş örin, jins, kurs, hudud, volontyorlik va nizosizlik böyiça Top-3 xona tanlaş")}</div>
          </div>
          <button type="button" class="icon-circle-btn sm" id="nfWizCloseBtn">${NF_ICONS.close}</button>
        </div>
        <div class="modal-body">
          <div style="display:flex; gap:10px; flex-wrap:wrap; align-items:center; margin-bottom:10px;">
            <input type="text" id="nfWizSearchInp" class="form-input" style="flex:1; min-width:210px;" value="${esc(_wiz.search)}" placeholder="${tr("Поиск студента для заселения...", "Joylaştiriş uçun talaba qidiriş...")}" />
            <div style="display:inline-flex; align-items:center; gap:5px;">
              <span class="st-meta">${tr("Мест в комнате", "Xona sigimi")}:</span>
              ${[3, 4, 6].map(cap => `
                <button type="button" class="nf-chip-btn ${_wiz.capacity === cap ? "active" : ""}" data-wiz-cap="${cap}">${cap}</button>
              `).join("")}
            </div>
          </div>

          <div class="nf-chips-row" style="max-height:84px; overflow-y:auto; margin-bottom:12px;">
            ${filteredSt.map(s => `
              <button type="button" class="nf-chip-btn ${picked && picked.id === s.id ? "active" : ""}" data-wiz-st="${esc(s.id)}">
                <span>${esc(String(s.name || "").split(" ").slice(0, 2).join(" "))} (${esc(s.group || "—")})</span>
              </button>
            `).join("")}
          </div>

          ${picked ? `
            <div style="padding:10px 12px; border-radius:12px; background:var(--surface-alt); border:1px solid var(--border); font-size:12.5px;">
              <strong>${esc(picked.name)}</strong> • ${esc(picked.group || "—")} • ${esc(picked.course || "1")} ${tr("курс", "kurs")} • ${picked.gender === "Ж" ? tr("Жен.", "Ayol") : tr("Муж.", "Erkak")} • ${esc(picked.region || tr("Регион не указан", "Hudud kiritilmagan"))}
            </div>
          ` : ""}

          <div class="nf-wiz-grid">
            ${top3.length ? top3.map((rm, idx) => `
              <div class="nf-wiz-room-card ${idx === 0 ? "best" : ""}">
                <div style="display:flex; align-items:center; justify-content:space-between; gap:8px;">
                  <strong style="font-size:16px; color:var(--text);">${tr("Комната №", "Xona №")}${esc(rm.room)}</strong>
                  <span class="nf-score-ring">${rm.pct}%</span>
                </div>
                <div style="display:flex; flex-direction:column; gap:4px; font-size:12px; color:var(--text);">
                  ${rm.pros.map(p => `<div style="display:flex; align-items:center; gap:5px;"><span style="color:#10b981;">${NF_ICONS.check}</span><span>${esc(p)}</span></div>`).join("")}
                  ${rm.notes.map(n => `<div style="color:#d97706; font-size:11.5px;">• ${esc(n)}</div>`).join("")}
                </div>
                <div class="st-meta" style="margin-top:auto; padding-top:6px; border-top:1px solid var(--border);">
                  ${tr("Соседи", "Xonadoşlar")}: ${rm.mates.map(m => esc(String(m.name || "").split(" ")[0])).join(", ") || tr("пока пусто", "hozirça böş")}
                </div>
                <button type="button" class="btn-orange sm" style="width:100%; justify-content:center;" data-wiz-assign="${esc(rm.room)}">${tr("Заселить в №", "Joylaştiriş: №")}${esc(rm.room)}</button>
              </div>
            `).join("") : `<div class="st-meta" style="grid-column:1/-1; padding:16px; text-align:center;">${tr("Подходящих комнат со свободными местами не найдено. Попробуйте увеличить вместимость комнаты.", "Böş örinli mos xonalar topilmadi. Xona sigimini oşirib köring.")}</div>`}
          </div>
        </div>
      </div>
    `;

    modal.querySelector("#nfWizCloseBtn").onclick = () => modal.classList.add("hidden");
    const inp = modal.querySelector("#nfWizSearchInp");
    if (inp) {
      inp.oninput = () => {
        _wiz.search = inp.value;
        renderHousingWizardBody(modal);
        const reInp = document.getElementById("nfWizSearchInp");
        if (reInp) { reInp.focus(); reInp.setSelectionRange(reInp.value.length, reInp.value.length); }
      };
    }
    modal.querySelectorAll("[data-wiz-cap]").forEach(b => {
      b.onclick = () => { _wiz.capacity = Number(b.dataset.wizCap); renderHousingWizardBody(modal); };
    });
    modal.querySelectorAll("[data-wiz-st]").forEach(b => {
      b.onclick = () => { _wiz.studentId = b.dataset.wizSt; renderHousingWizardBody(modal); };
    });
    modal.querySelectorAll("[data-wiz-assign]").forEach(b => {
      b.onclick = () => {
        if (!picked) return;
        const targetRoom = b.dataset.wizAssign;
        picked.housingType = "dorm";
        picked.room = targetRoom;
        if (typeof saveState === "function") saveState();
        if (typeof syncSpecificTutorFolder === "function") {
          try { syncSpecificTutorFolder(picked.tutorId || getMe()?.id); } catch (_) {}
        }
        toast(`${esc(picked.name)} → ${tr("заселён в комнату №", "xonaga joylaştırildi №")}${targetRoom}`);
        modal.classList.add("hidden");
        if (typeof renderStudentsSection === "function") renderStudentsSection();
      };
    });
  }


  // ============================================================================================
  // 4. СТУДИЯ ОТКРЫТОК И АФИШ ДЛЯ t.me/studlifeuniv (1080×1350 CANVAS + НАЦИОНАЛЬНЫЙ ОРНАМЕНТ)
  // ============================================================================================
  const STUDIO_PRESETS = [
    {
      id: "birthday",
      ru: "День рождения",
      oz: "Tuğilgan kun",
      kickerRu: "ПОЗДРАВЛЯЕМ С ДНЁМ РОЖДЕНИЯ!",
      kickerOz: "TUĞILGAN KUNINGIZ MUBORAK BÖLSIN!",
      bodyRu: "Желаем крепкого здоровья, ярких побед, вдохновения и успехов в учёбе и жизни!",
      bodyOz: "Mustahkam soğliq, yorqin ğalabalar, ilhom va öqişlaringizda ulkan zafarlar tilaymiz!"
    },
    {
      id: "zakovat",
      ru: "Победа / Zakovat",
      oz: "Ğalaba / Zakovat",
      kickerRu: "ПОЗДРАВЛЯЕМ С ПОБЕДОЙ!",
      kickerOz: "ĞALABA MUBORAK BÖLSIN!",
      bodyRu: "Гордимся вашим интеллектом, командным духом и достойным представлением университета!",
      bodyOz: "Intellektingiz, jamoaviy ruhingiz va universitetimiz şarafini munosib himoya qilganingiz bilan faxrlanamiz!"
    },
    {
      id: "thanks",
      ru: "Благодарность",
      oz: "Minnatdorçilik",
      kickerRu: "БЛАГОДАРНОСТЬ ЗА АКТИВНОСТЬ",
      kickerOz: "FAOL IŞTIROK UÇUN MINNATDORÇILIK",
      bodyRu: "Выражаем искреннюю признательность за вклад в студенческую жизнь и волонтёрское движение!",
      bodyOz: "Talabalar hayoti va volontyorlik harakatiga qöşgan munosib hissangiz uçun samimiy minnatdorçilik bildiramiz!"
    },
    {
      id: "poster",
      ru: "Афиша / Анонс",
      oz: "E’lon / Afişa",
      kickerRu: "АНОНС МЕРОПРИЯТИЯ",
      kickerOz: "TADBIR E’LONI",
      bodyRu: "Приглашаем всех студентов принять участие! Ждём вас в главном корпусе университета.",
      bodyOz: "Barça talabalarni faol iştirok etişga taklif etamiz! Universitet bosh binosida kutib qolamiz."
    }
  ];

  const STUDIO_THEMES = [
    { id: "emerald", ru: "Изумруд Самарканда", oz: "Samarqand zumradi", bg1: "#064e3b", bg2: "#022c22", gold: "#fbbf24", text: "#ffffff" },
    { id: "registan", ru: "Закат Регистана",   oz: "Registon şafaği",   bg1: "#7c2d12", bg2: "#1e1b4b", gold: "#fb923c", text: "#ffffff" },
    { id: "silk",     ru: "Лазурь Шёлкового пути", oz: "Ipak yöli moviysi", bg1: "#0c4a6e", bg2: "#0f172a", gold: "#38bdf8", text: "#ffffff" },
    { id: "royal",    ru: "Тёмный премиум",    oz: "Tungi premium",     bg1: "#18181b", bg2: "#09090b", gold: "#f59e0b", text: "#ffffff" }
  ];

  const _studio = {
    preset: "birthday",
    theme: "emerald",
    search: "",
    personName: "Зафар Вахобов",
    personSub: "SRIUTCH • Samarkand",
    kicker: STUDIO_PRESETS[0].kickerRu,
    body: STUDIO_PRESETS[0].bodyRu,
    photoSrc: "",
    loadedImg: null
  };

  function roundRectPath(ctx, x, y, w, h, r) {
    const rad = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.arcTo(x + w, y, x + w, y + h, rad);
    ctx.arcTo(x + w, y + h, x, y + h, rad);
    ctx.arcTo(x, y + h, x, y, rad);
    ctx.arcTo(x, y, x + w, y, rad);
    ctx.closePath();
  }

  function drawWrappedCanvasText(ctx, text, cx, startY, maxWidth, lineHeight, maxLines = 4) {
    const words = String(text || "").split(/\s+/).filter(Boolean);
    const lines = [];
    let cur = "";
    for (let i = 0; i < words.length; i++) {
      const test = cur ? `${cur} ${words[i]}` : words[i];
      if (ctx.measureText(test).width > maxWidth && cur) {
        lines.push(cur);
        cur = words[i];
        if (lines.length >= maxLines - 1) break;
      } else {
        cur = test;
      }
    }
    if (cur) lines.push(cur);
    lines.slice(0, maxLines).forEach((ln, idx) => {
      ctx.fillText(ln, cx, startY + idx * lineHeight);
    });
    return startY + lines.length * lineHeight;
  }

  function drawUzbekOrnamentCorner(ctx, cx, cy, size, color, rotRad) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(rotRad);
    ctx.strokeStyle = color;
    ctx.lineWidth = 3;
    ctx.globalAlpha = 0.72;
    // Восьмиконечная звезда-гирих + угловой абровый ромб
    ctx.beginPath();
    ctx.moveTo(0, 0); ctx.lineTo(size, 0);
    ctx.moveTo(0, 0); ctx.lineTo(0, size);
    ctx.moveTo(14, 14); ctx.lineTo(size * 0.78, 14);
    ctx.moveTo(14, 14); ctx.lineTo(14, size * 0.78);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(30, 14); ctx.lineTo(46, 30); ctx.lineTo(30, 46); ctx.lineTo(14, 30); ctx.closePath();
    ctx.stroke();
    ctx.fillStyle = color;
    ctx.globalAlpha = 0.32;
    ctx.fill();
    ctx.restore();
  }

  function renderStudioCardCanvas() {
    const canvas = document.getElementById("nfStudioCanvas");
    if (!canvas) return;
    const W = 1080, H = 1350;
    if (canvas.width !== W || canvas.height !== H) {
      canvas.width = W;
      canvas.height = H;
    }
    const ctx = canvas.getContext("2d");
    const th = STUDIO_THEMES.find(x => x.id === _studio.theme) || STUDIO_THEMES[0];

    // 1. Богатый градиентный фон
    const bg = ctx.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, th.bg1);
    bg.addColorStop(1, th.bg2);
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // Мягкие световые пятна
    const glow1 = ctx.createRadialGradient(W * 0.5, 390, 40, W * 0.5, 390, 460);
    glow1.addColorStop(0, th.gold + "38");
    glow1.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = glow1;
    ctx.fillRect(0, 0, W, H);

    // 2. Тонкий геометрический фоновый узор-решётка
    ctx.save();
    ctx.strokeStyle = th.gold;
    ctx.globalAlpha = 0.07;
    ctx.lineWidth = 2;
    for (let x = 60; x < W; x += 90) {
      for (let y = 60; y < H; y += 90) {
        ctx.beginPath();
        ctx.moveTo(x, y - 22); ctx.lineTo(x + 22, y); ctx.lineTo(x, y + 22); ctx.lineTo(x - 22, y); ctx.closePath();
        ctx.stroke();
      }
    }
    ctx.restore();

    // 3. Национальная орнаментальная рамка
    ctx.save();
    ctx.strokeStyle = th.gold;
    ctx.globalAlpha = 0.55;
    ctx.lineWidth = 4;
    roundRectPath(ctx, 46, 46, W - 92, H - 92, 34);
    ctx.stroke();
    ctx.globalAlpha = 0.25;
    ctx.lineWidth = 2;
    roundRectPath(ctx, 62, 62, W - 124, H - 124, 26);
    ctx.stroke();
    ctx.restore();

    drawUzbekOrnamentCorner(ctx, 74, 74, 88, th.gold, 0);
    drawUzbekOrnamentCorner(ctx, W - 74, 74, 88, th.gold, Math.PI / 2);
    drawUzbekOrnamentCorner(ctx, W - 74, H - 74, 88, th.gold, Math.PI);
    drawUzbekOrnamentCorner(ctx, 74, H - 74, 88, th.gold, -Math.PI / 2);

    // 4. Верхний бренд-бейдж университета
    ctx.fillStyle = "rgba(255,255,255,0.12)";
    roundRectPath(ctx, W / 2 - 230, 108, 460, 52, 26);
    ctx.fill();
    ctx.fillStyle = th.gold;
    ctx.font = "800 21px Onest, system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("SRIUTCH  •  STUDENT LIFE HUB", W / 2, 142);

    // 5. Портрет в восточной арке / медальоне
    const picCx = W / 2;
    const picCy = 415;
    const picR = 188;

    ctx.save();
    ctx.strokeStyle = th.gold;
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.arc(picCx, picCy, picR + 12, 0, Math.PI * 2);
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(picCx, picCy, picR, 0, Math.PI * 2);
    ctx.closePath();
    ctx.clip();

    if (_studio.loadedImg && _studio.loadedImg.naturalWidth > 0) {
      const im = _studio.loadedImg;
      const scale = Math.max((picR * 2) / im.naturalWidth, (picR * 2) / im.naturalHeight);
      const dw = im.naturalWidth * scale;
      const dh = im.naturalHeight * scale;
      ctx.drawImage(im, picCx - dw / 2, picCy - dh / 2, dw, dh);
    } else {
      ctx.fillStyle = "rgba(255,255,255,0.12)";
      ctx.fillRect(picCx - picR, picCy - picR, picR * 2, picR * 2);
      ctx.fillStyle = th.gold;
      ctx.font = "800 116px Onest, system-ui, sans-serif";
      ctx.fillText(getInitials(_studio.personName), picCx, picCy + 42);
    }
    ctx.restore();

    // 6. Повод (kicker)
    ctx.fillStyle = th.gold;
    ctx.font = "800 28px Onest, system-ui, sans-serif";
    ctx.textAlign = "center";
    drawWrappedCanvasText(ctx, String(_studio.kicker || "").toUpperCase(), W / 2, 690, W - 180, 38, 2);

    // 7. Имя героя карточки
    ctx.fillStyle = th.text;
    ctx.font = "800 56px Onest, system-ui, sans-serif";
    const afterNameY = drawWrappedCanvasText(ctx, _studio.personName || "—", W / 2, 795, W - 170, 66, 2);

    // 8. Группа / должность
    ctx.fillStyle = "rgba(255,255,255,0.82)";
    ctx.font = "700 28px Onest, system-ui, sans-serif";
    ctx.fillText(String(_studio.personSub || "").slice(0, 48), W / 2, afterNameY + 12);

    // Разделитель-ромб
    ctx.strokeStyle = th.gold;
    ctx.lineWidth = 3;
    ctx.globalAlpha = 0.65;
    ctx.beginPath();
    ctx.moveTo(W / 2 - 180, afterNameY + 52);
    ctx.lineTo(W / 2 + 180, afterNameY + 52);
    ctx.stroke();
    ctx.globalAlpha = 1;

    // 9. Текст поздравления / анонса
    ctx.fillStyle = "rgba(255,255,255,0.92)";
    ctx.font = "500 31px Onest, system-ui, sans-serif";
    drawWrappedCanvasText(ctx, _studio.body || "", W / 2, afterNameY + 112, W - 200, 46, 4);

    // 10. Подвал с каналом
    ctx.fillStyle = th.gold;
    ctx.font = "800 24px Onest, system-ui, sans-serif";
    ctx.fillText("t.me/studlifeuniv   •   SAMARKAND", W / 2, H - 104);
  }

  function loadStudioPhotoUrl(rawUrl) {
    _studio.photoSrc = rawUrl || "";
    _studio.loadedImg = null;
    if (!rawUrl) {
      renderStudioCardCanvas();
      return;
    }
    const tryLoad = (urlToLoad, allowProxyFallback) => {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = () => {
        _studio.loadedImg = img;
        renderStudioCardCanvas();
      };
      img.onerror = () => {
        if (allowProxyFallback && /^https?:\/\//i.test(rawUrl)) {
          const wb = getWorkerOriginSafe();
          if (wb) {
            tryLoad(`${wb}/img?url=${encodeURIComponent(rawUrl)}`, false);
            return;
          }
        }
        _studio.loadedImg = null;
        renderStudioCardCanvas();
      };
      img.src = urlToLoad;
    };
    tryLoad(rawUrl, !rawUrl.startsWith("data:"));
  }

  window.openCardStudioModal = function(opts = {}) {
    const presetObj = STUDIO_PRESETS.find(p => p.id === (opts.preset || _studio.preset)) || STUDIO_PRESETS[0];
    _studio.preset = presetObj.id;
    if (opts.name) _studio.personName = opts.name;
    if (opts.sub) _studio.personSub = opts.sub;
    if (opts.preset) {
      _studio.kicker = isOz() ? presetObj.kickerOz : presetObj.kickerRu;
      _studio.body = isOz() ? presetObj.bodyOz : presetObj.bodyRu;
    }
    if (opts.photo !== undefined) {
      loadStudioPhotoUrl(opts.photo);
    }

    let modal = document.getElementById("nfCardStudioModal");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "nfCardStudioModal";
      modal.className = "modal-backdrop hidden";
      modal.style.zIndex = "1640";
      modal.addEventListener("click", (e) => { if (e.target === modal) modal.classList.add("hidden"); });
      document.body.appendChild(modal);
    }
    renderCardStudioBody(modal);
    modal.classList.remove("hidden");
    requestAnimationFrame(renderStudioCardCanvas);
  };

  function renderCardStudioBody(modal) {
    const st = getState();
    const q = _studio.search.trim().toLowerCase();
    const people = [
      ...getScopedStudentsSafe().map(s => ({ id: s.id, name: s.name, sub: `${s.group || "—"} • ${s.course || "—"} ${tr("курс", "kurs")}`, photo: s.photo || "" })),
      ...(st.users || []).map(u => ({ id: u.id, name: u.name, sub: u.roleTitle || tr("Сотрудник", "Xodim"), photo: u.photo || "" }))
    ].filter(p => !q || String(p.name || "").toLowerCase().includes(q) || String(p.sub || "").toLowerCase().includes(q)).slice(0, 8);

    modal.innerHTML = `
      <div class="modal-box" onclick="event.stopPropagation()">
        <div class="modal-head">
          <div>
            <h3 class="modal-title">${tr("Студия открыток и афиш (1080×1350)", "Tabriknoma va afişa studiyasi (1080×1350)")}</h3>
            <div class="st-meta">t.me/studlifeuniv • ${tr("Готовый PNG с национальным орнаментом в 2 клика", "Milliy naqşli tayyor PNG 2 bosishda")}</div>
          </div>
          <button type="button" class="icon-circle-btn sm" id="nfStCloseBtn">${NF_ICONS.close}</button>
        </div>
        <div class="modal-body">
          <div class="nf-studio-layout">
            <div style="display:flex; flex-direction:column; gap:10px;">
              <div>
                <div class="form-label">${tr("Пресет повода", "Mavzu şabloni")}</div>
                <div class="nf-chips-row">
                  ${STUDIO_PRESETS.map(p => `<button type="button" class="nf-chip-btn ${_studio.preset === p.id ? "active" : ""}" data-st-preset="${p.id}">${esc(tr(p.ru, p.oz))}</button>`).join("")}
                </div>
              </div>

              <div>
                <div class="form-label">${tr("Цветовая тема", "Rang mavzusi")}</div>
                <div class="nf-chips-row">
                  ${STUDIO_THEMES.map(th => `<button type="button" class="nf-chip-btn ${_studio.theme === th.id ? "active" : ""}" data-st-theme="${th.id}"><span style="width:9px;height:9px;border-radius:50%;background:${th.bg1};border:1px solid ${th.gold};"></span><span>${esc(tr(th.ru, th.oz))}</span></button>`).join("")}
                </div>
              </div>

              <div>
                <div class="form-label">${tr("Подставить из базы (студент или коллега)", "Bazadan tanlaş (talaba yoki hamkasb)")}</div>
                <input type="text" id="nfStSearchInp" class="form-input" value="${esc(_studio.search)}" placeholder="${tr("Введите имя для быстрого поиска...", "Tez qidiriş uçun ism kiriting...")}" />
                <div class="nf-chips-row" style="margin-top:6px;">
                  ${people.map((p, idx) => `<button type="button" class="nf-chip-btn" data-st-pick="${idx}">${esc(String(p.name || "").split(" ").slice(0, 2).join(" "))}</button>`).join("")}
                </div>
              </div>

              <div class="form-grid-2">
                <div class="form-group" style="margin-bottom:0;">
                  <label class="form-label">${tr("Ф.И.О. / Заголовок", "F.I.Ş. / Sarlavha")}</label>
                  <input type="text" id="nfStNameInp" class="form-input" value="${esc(_studio.personName)}" />
                </div>
                <div class="form-group" style="margin-bottom:0;">
                  <label class="form-label">${tr("Группа / Должность", "Guruh / Lavozim")}</label>
                  <input type="text" id="nfStSubInp" class="form-input" value="${esc(_studio.personSub)}" />
                </div>
              </div>

              <div class="form-group" style="margin-bottom:0;">
                <label class="form-label">${tr("Верхняя надпись (повод)", "Yuqori yozuv (sabab)")}</label>
                <input type="text" id="nfStKickerInp" class="form-input" value="${esc(_studio.kicker)}" />
              </div>

              <div class="form-group" style="margin-bottom:0;">
                <label class="form-label">${tr("Текст открытки / анонса", "Tabrik / e’lon matni")}</label>
                <textarea id="nfStBodyInp" class="form-textarea" rows="3">${esc(_studio.body)}</textarea>
              </div>

              <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                <label class="btn-export sm cursor-pointer">
                  <span>${tr("Загрузить своё фото", "Öz rasmingizni yuklaş")}</span>
                  <input type="file" id="nfStPhotoFile" accept="image/*" class="hidden" />
                </label>
                ${_studio.photoSrc ? `<button type="button" class="btn-export sm" id="nfStClearPhotoBtn">${tr("Убрать фото", "Rasmni olib taşlaş")}</button>` : ""}
              </div>
            </div>

            <div class="nf-studio-preview-wrap">
              <canvas id="nfStudioCanvas" class="nf-studio-canvas"></canvas>
              <button type="button" class="btn-orange" style="width:100%; justify-content:center;" id="nfStDownloadBtn">
                ${NF_ICONS.download}
                <span>${tr("Скачать PNG (1080×1350)", "PNG yuklab oliş (1080×1350)")}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    `;

    modal.querySelector("#nfStCloseBtn").onclick = () => modal.classList.add("hidden");
    modal.querySelectorAll("[data-st-preset]").forEach(b => {
      b.onclick = () => {
        const p = STUDIO_PRESETS.find(x => x.id === b.dataset.stPreset);
        if (!p) return;
        _studio.preset = p.id;
        _studio.kicker = isOz() ? p.kickerOz : p.kickerRu;
        _studio.body = isOz() ? p.bodyOz : p.bodyRu;
        renderCardStudioBody(modal);
        renderStudioCardCanvas();
      };
    });
    modal.querySelectorAll("[data-st-theme]").forEach(b => {
      b.onclick = () => {
        _studio.theme = b.dataset.stTheme;
        renderCardStudioBody(modal);
        renderStudioCardCanvas();
      };
    });
    const sInp = modal.querySelector("#nfStSearchInp");
    if (sInp) {
      sInp.oninput = () => {
        _studio.search = sInp.value;
        renderCardStudioBody(modal);
        renderStudioCardCanvas();
        const r = document.getElementById("nfStSearchInp");
        if (r) { r.focus(); r.setSelectionRange(r.value.length, r.value.length); }
      };
    }
    modal.querySelectorAll("[data-st-pick]").forEach(b => {
      b.onclick = () => {
        const p = people[Number(b.dataset.stPick)];
        if (!p) return;
        _studio.personName = p.name;
        _studio.personSub = p.sub;
        renderCardStudioBody(modal);
        loadStudioPhotoUrl(p.photo);
      };
    });

    const bindLive = (id, key) => {
      const el = modal.querySelector(id);
      if (el) el.oninput = () => { _studio[key] = el.value; renderStudioCardCanvas(); };
    };
    bindLive("#nfStNameInp", "personName");
    bindLive("#nfStSubInp", "personSub");
    bindLive("#nfStKickerInp", "kicker");
    bindLive("#nfStBodyInp", "body");

    const fileInp = modal.querySelector("#nfStPhotoFile");
    if (fileInp) {
      fileInp.onchange = (ev) => {
        const f = ev.target.files && ev.target.files[0];
        if (!f) return;
        const rd = new FileReader();
        rd.onload = () => loadStudioPhotoUrl(rd.result);
        rd.readAsDataURL(f);
      };
    }
    const clrBtn = modal.querySelector("#nfStClearPhotoBtn");
    if (clrBtn) {
      clrBtn.onclick = () => {
        loadStudioPhotoUrl("");
        renderCardStudioBody(modal);
      };
    }
    modal.querySelector("#nfStDownloadBtn").onclick = () => {
      const c = document.getElementById("nfStudioCanvas");
      if (!c) return;
      try {
        const a = document.createElement("a");
        a.download = `SRIUTCH_Card_${_studio.preset}_${Date.now()}.png`;
        a.href = c.toDataURL("image/png");
        a.click();
        toast(tr("Открытка 1080×1350 сохранена в PNG", "1080×1350 tabriknoma PNG formatida saqlandi"));
      } catch (_) {
        toast(tr("Фото заблокировано CORS — загрузите фото локально кнопкой «Загрузить своё фото»", "Rasm CORS bilan çeklangan — «Öz rasmingizni yuklaş» orqali tanlang"));
      }
    };
  }

  // ============================================================================================
  // 5. ЖИВОЙ КЛИМАТ САМАРКАНДА (AMBIENT CANVAS В ШАПКЕ ДАШБОРДА И НА ЭКРАНЕ ВХОДА)
  // ============================================================================================
  const _climate = {
    rafId: 0,
    particles: [],
    mode: "clear",
    lastModeCheck: 0
  };

  function isAmbientClimateEnabled() {
    try {
      if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
      const v = localStorage.getItem(CLIMATE_PREF_KEY);
      return v === null ? true : v === "1";
    } catch (_) { return true; }
  }

  window.toggleSamarkandAmbientClimate = function(e) {
    if (e) { e.preventDefault(); e.stopPropagation(); }
    const next = !isAmbientClimateEnabled();
    try { localStorage.setItem(CLIMATE_PREF_KEY, next ? "1" : "0"); } catch (_) {}
    syncAmbientClimateCanvases();
    syncProfileClimateToggle();
    toast(next
      ? tr("Живой климат Самарканда включён", "Samarqand jonli iqlimi yoqildi")
      : tr("Живой климат Самарканда выключен", "Samarqand jonli iqlimi öçirildi"));
  };

  function detectSamarkandClimateMode() {
    let w = null;
    try { w = JSON.parse(localStorage.getItem(WEATHER_CACHE_KEY) || "null"); } catch (_) {}
    const h = new Date().getHours();
    const isNight = w ? (w.isDay === false) : (h >= 21 || h < 5);
    const code = w ? Number(w.code) : -1;
    if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82) || code >= 95) return "rain";
    if ((code >= 71 && code <= 77) || code === 85 || code === 86) return "snow";
    if (isNight) return "stars";
    return "breeze";
  }

  function ensureClimateCanvasIn(hostEl, id) {
    if (!hostEl) return null;
    let c = hostEl.querySelector(`#${id}`);
    if (!c) {
      c = document.createElement("canvas");
      c.id = id;
      c.className = "nf-climate-canvas";
      c.setAttribute("aria-hidden", "true");
      hostEl.appendChild(c);
    }
    return c;
  }

  function buildClimateParticles(mode, count = 42) {
    const arr = [];
    for (let i = 0; i < count; i++) {
      arr.push({
        x: Math.random(),
        y: Math.random(),
        vx: mode === "rain" ? -0.0016 : (Math.random() - 0.5) * 0.0005,
        vy: mode === "rain" ? (0.012 + Math.random() * 0.009) : (mode === "snow" ? (0.0012 + Math.random() * 0.0016) : (Math.random() - 0.5) * 0.00025),
        r: mode === "rain" ? (9 + Math.random() * 8) : (mode === "snow" ? (1.4 + Math.random() * 2.2) : (1.1 + Math.random() * 2.1)),
        ph: Math.random() * Math.PI * 2
      });
    }
    return arr;
  }

  function syncAmbientClimateCanvases() {
    const enabled = isAmbientClimateEnabled();
    const authHost = document.getElementById("authScreen");
    const dashHost = document.querySelector("#view-dashboard .page-header, #view-dashboard .atm-living-header");

    if (!enabled) {
      if (_climate.rafId) { cancelAnimationFrame(_climate.rafId); _climate.rafId = 0; }
      document.querySelectorAll(".nf-climate-canvas").forEach(c => c.remove());
      return;
    }

    if (authHost) ensureClimateCanvasIn(authHost, "nfClimateAuthCanvas");
    if (dashHost) ensureClimateCanvasIn(dashHost, "nfClimateDashCanvas");

    const mode = detectSamarkandClimateMode();
    if (_climate.mode !== mode || !_climate.particles.length) {
      _climate.mode = mode;
      _climate.particles = buildClimateParticles(mode, 38);
    }

    if (_climate.rafId) return;
    let lastTs = 0;
    const step = (ts) => {
      if (!isAmbientClimateEnabled()) { _climate.rafId = 0; return; }
      _climate.rafId = requestAnimationFrame(step);
      if (document.hidden || ts - lastTs < 34) return; // ~30 fps для сверхнизкой нагрузки
      lastTs = ts;

      if (ts - _climate.lastModeCheck > 30000) {
        _climate.lastModeCheck = ts;
        const nextM = detectSamarkandClimateMode();
        if (nextM !== _climate.mode) {
          _climate.mode = nextM;
          _climate.particles = buildClimateParticles(nextM, 38);
        }
      }

      const targets = [
        document.getElementById("nfClimateAuthCanvas"),
        document.getElementById("nfClimateDashCanvas")
      ].filter(c => c && c.offsetWidth > 0 && c.offsetHeight > 0);

      if (!targets.length) return;
      const isDark = document.body.classList.contains("dark");
      const modeNow = _climate.mode;

      _climate.particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        p.ph += 0.04;
        if (p.y > 1.05) { p.y = -0.04; p.x = Math.random(); }
        if (p.y < -0.05) p.y = 1.04;
        if (p.x > 1.05) p.x = -0.04;
        if (p.x < -0.05) p.x = 1.04;
      });

      targets.forEach(c => {
        const w = c.offsetWidth, h = c.offsetHeight;
        if (c.width !== w || c.height !== h) { c.width = w; c.height = h; }
        const ctx = c.getContext("2d");
        ctx.clearRect(0, 0, w, h);

        _climate.particles.forEach(p => {
          const px = p.x * w;
          const py = p.y * h;
          if (modeNow === "rain") {
            ctx.strokeStyle = isDark ? "rgba(125,211,252,0.38)" : "rgba(14,165,233,0.32)";
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            ctx.moveTo(px, py);
            ctx.lineTo(px - 3, py + p.r);
            ctx.stroke();
          } else if (modeNow === "snow") {
            ctx.fillStyle = isDark ? "rgba(241,245,249,0.58)" : "rgba(148,163,184,0.48)";
            ctx.beginPath();
            ctx.arc(px + Math.sin(p.ph) * 4, py, p.r, 0, Math.PI * 2);
            ctx.fill();
          } else if (modeNow === "stars") {
            const a = 0.2 + 0.5 * (0.5 + 0.5 * Math.sin(p.ph));
            ctx.fillStyle = isDark ? `rgba(226,232,240,${a.toFixed(2)})` : `rgba(99,102,241,${(a * 0.48).toFixed(2)})`;
            ctx.beginPath();
            ctx.arc(px, py, p.r, 0, Math.PI * 2);
            ctx.fill();
          } else {
            const a = 0.14 + 0.22 * (0.5 + 0.5 * Math.sin(p.ph));
            ctx.fillStyle = isDark ? `rgba(251,191,36,${a.toFixed(2)})` : `rgba(255,107,61,${a.toFixed(2)})`;
            ctx.beginPath();
            ctx.arc(px, py, p.r * 1.4, 0, Math.PI * 2);
            ctx.fill();
          }
        });
      });
    };
    _climate.rafId = requestAnimationFrame(step);
  }

  function syncProfileClimateToggle() {
    const on = isAmbientClimateEnabled();
    const label = tr("Живой климат Самарканда", "Samarqand jonli iqlimi");
    document.querySelectorAll(".atm-sound-menu-item").forEach(sndBtn => {
      const parent = sndBtn.parentElement;
      if (!parent) return;
      let btn = parent.querySelector(".nf-climate-menu-item");
      if (!btn) {
        btn = document.createElement("button");
        btn.type = "button";
        btn.className = sndBtn.className.replace("atm-sound-menu-item", "nf-climate-menu-item");
        btn.addEventListener("click", window.toggleSamarkandAmbientClimate);
        sndBtn.insertAdjacentElement("afterend", btn);
      }
      const key = `${label}_${on ? "1" : "0"}`;
      if (btn.dataset.lastState !== key) {
        btn.dataset.lastState = key;
        btn.innerHTML = `${NF_ICONS.cloud}<span class="atm-profile-row-label">${esc(label)}</span><span class="atm-switch-track ${on ? "on" : ""}"></span>`;
      }
    });
  }

  // ============================================================================================
  // 6. ВЫДВИЖНАЯ «ПОЛКА УТИЛИТ» ТЮТОРА (КИРИЛЛИЦА <-> Ö/Ğ/Ş/Ç, ПИНФЛ, ПЛАВАЮЩИЕ СТИКЕРЫ)
  // ============================================================================================
  const _shelf = {
    open: false,
    tab: "translit", // "translit" | "pinfl" | "stickers"
    convDir: "toNewLat", // "toNewLat" | "toCyr"
    convIn: "",
    pinflIn: "",
    stickers: []
  };

  function loadStickers() {
    try {
      const arr = JSON.parse(localStorage.getItem(STICKERS_KEY) || "[]");
      _shelf.stickers = Array.isArray(arr) ? arr : [];
    } catch (_) { _shelf.stickers = []; }
  }
  function saveStickers() {
    try { localStorage.setItem(STICKERS_KEY, JSON.stringify(_shelf.stickers)); } catch (_) {}
  }
  loadStickers();

  function convertToNewUzbekLatin(text) {
    let s = String(text || "");
    // 1. Сначала переводим старый узбекский латинский (O', G', Sh, Ch) -> новый (Ö, Ğ, Ş, Ç)
    s = s
      .replace(/O['`‘’ʻʼ]/g, "Ö").replace(/o['`‘’ʻʼ]/g, "ö")
      .replace(/G['`‘’ʻʼ]/g, "Ğ").replace(/g['`‘’ʻʼ]/g, "ğ")
      .replace(/SH(?=[A-ZÖĞŞÇ])/g, "Ş").replace(/Sh/g, "Ş").replace(/sh/g, "ş")
      .replace(/CH(?=[A-ZÖĞŞÇ])/g, "Ç").replace(/Ch/g, "Ç").replace(/ch/g, "ç");

    // 2. Переводим узбекскую кириллицу -> новый латинский (Ö, Ğ, Ş, Ç)
    const map = {
      "А":"A","а":"a","Б":"B","б":"b","В":"V","в":"v","Г":"G","г":"g","Д":"D","д":"d",
      "Е":"E","е":"e","Ё":"Yo","ё":"yo","Ж":"J","ж":"j","З":"Z","з":"z","И":"I","и":"i",
      "Й":"Y","й":"y","К":"K","к":"k","Л":"L","л":"l","М":"M","м":"m","Н":"N","н":"n",
      "О":"O","о":"o","П":"P","п":"p","Р":"R","р":"r","С":"S","с":"s","Т":"T","т":"t",
      "У":"U","у":"u","Ф":"F","ф":"f","Х":"X","х":"x","Ц":"Ts","ц":"ts","Ч":"Ç","ч":"ç",
      "Ш":"Ş","ш":"ş","Щ":"Ş","щ":"ş","Ъ":"’","ъ":"’","Ы":"I","ы":"i","Ь":"","ь":"",
      "Э":"E","э":"e","Ю":"Yu","ю":"yu","Я":"Ya","я":"ya",
      "Ў":"Ö","ў":"ö","Қ":"Q","қ":"q","Ғ":"Ğ","ғ":"ğ","Ҳ":"H","ҳ":"h"
    };
    let out = "";
    for (let i = 0; i < s.length; i++) {
      const ch = s[i];
      if ((ch === "Е" || ch === "е") && (i === 0 || /[\s\n.,!?;:()\-«"']/.test(s[i - 1]))) {
        out += (ch === "Е" ? "Ye" : "ye");
      } else {
        out += map[ch] !== undefined ? map[ch] : ch;
      }
    }
    return out;
  }

  function convertUzbekLatinToCyrillic(text) {
    let s = String(text || "")
      .replace(/O['`‘’ʻʼ]/g, "Ў").replace(/o['`‘’ʻʼ]/g, "ў")
      .replace(/G['`‘’ʻʼ]/g, "Ғ").replace(/g['`‘’ʻʼ]/g, "ғ")
      .replace(/SH/g, "Ш").replace(/Sh/g, "Ш").replace(/sh/g, "ш")
      .replace(/CH/g, "Ч").replace(/Ch/g, "Ч").replace(/ch/g, "ч")
      .replace(/YA/g, "Я").replace(/Ya/g, "Я").replace(/ya/g, "я")
      .replace(/YO/g, "Ё").replace(/Yo/g, "Ё").replace(/yo/g, "ё")
      .replace(/YU/g, "Ю").replace(/Yu/g, "Ю").replace(/yu/g, "ю")
      .replace(/YE/g, "Е").replace(/Ye/g, "Е").replace(/ye/g, "е")
      .replace(/TS/g, "Ц").replace(/Ts/g, "Ц").replace(/ts/g, "ц");
    const map = {
      "A":"А","a":"а","B":"Б","b":"б","D":"Д","d":"д","E":"Э","e":"е","F":"Ф","f":"ф",
      "G":"Г","g":"г","H":"Ҳ","h":"ҳ","I":"И","i":"и","J":"Ж","j":"ж","K":"К","k":"к",
      "L":"Л","l":"л","M":"М","m":"м","N":"Н","n":"н","O":"О","o":"о","P":"П","p":"п",
      "Q":"Қ","q":"қ","R":"Р","r":"р","S":"С","s":"с","T":"Т","t":"т","U":"У","u":"у",
      "V":"В","v":"в","X":"Х","x":"х","Y":"Й","y":"й","Z":"З","z":"з",
      "Ö":"Ў","ö":"ў","Ğ":"Ғ","ğ":"ғ","Ş":"Ш","ş":"ш","Ç":"Ч","ç":"ч","'":"ъ","’":"ъ"
    };
    let out = "";
    for (let i = 0; i < s.length; i++) {
      out += map[s[i]] !== undefined ? map[s[i]] : s[i];
    }
    return out;
  }

  function decodeUzbekPinfl(raw) {
    const d = String(raw || "").replace(/\D/g, "");
    if (d.length !== 14) return null;
    const gCode = Number(d[0]);
    const day = Number(d.slice(1, 3));
    const mon = Number(d.slice(3, 5));
    const yy = Number(d.slice(5, 7));

    let century = null;
    let gender = "";
    if (gCode === 1 || gCode === 2) century = 1800;
    else if (gCode === 3 || gCode === 4) century = 1900;
    else if (gCode === 5 || gCode === 6) century = 2000;
    if (!century) return { valid: false, error: tr("Первая цифра ПИНФЛ должна быть от 1 до 6", "JŞŞIR birinçi raqami 1 dan 6 gaça bölişi kerak") };
    gender = (gCode % 2 === 1) ? tr("Мужской", "Erkak") : tr("Женский", "Ayol");

    const year = century + yy;
    const birthDate = new Date(year, mon - 1, day);
    if (birthDate.getFullYear() !== year || birthDate.getMonth() !== mon - 1 || birthDate.getDate() !== day) {
      return { valid: false, error: tr("Некорректная дата рождения в ПИНФЛ", "JŞŞIR da tuğilgan sana notöğri") };
    }

    // Проверка контрольной 14-й цифры (веса 7,3,1)
    const weights = [7, 3, 1];
    let sum = 0;
    for (let i = 0; i < 13; i++) sum += Number(d[i]) * weights[i % 3];
    const checksumOk = (sum % 10) === Number(d[13]);

    const today = new Date();
    let age = today.getFullYear() - year;
    if (today.getMonth() < mon - 1 || (today.getMonth() === mon - 1 && today.getDate() < day)) age--;

    const iso = `${year}-${String(mon).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    const pretty = `${String(day).padStart(2, "0")}.${String(mon).padStart(2, "0")}.${year}`;
    const matchedStudent = getAllStudentsSafe().find(s => s && String(s.pinfl || "").replace(/\D/g, "") === d) || null;

    return { valid: true, gender, iso, pretty, age, checksumOk, matchedStudent, regionCode: d.slice(7, 10) };
  }

  let _lastStickersSig = "";

  function renderFloatingStickersOnScreen(force = false) {
    const loggedIn = Boolean(getMe());
    const pinnedList = loggedIn ? _shelf.stickers.filter(s => s && s.pinned) : [];
    const sig = `${loggedIn ? "1" : "0"}|${isOz() ? "oz" : "ru"}|${pinnedList.map(s => `${s.id}:${s.color}`).join(",")}`;

    if (!force && sig === _lastStickersSig) {
      // Синхронизируем только текст, если пользователь не печатает прямо в этом стикере
      pinnedList.forEach(stObj => {
        const ta = document.querySelector(`.nf-floating-sticker textarea[data-edit-st="${stObj.id}"]`);
        if (ta && document.activeElement !== ta && ta.value !== (stObj.text || "")) {
          ta.value = stObj.text || "";
        }
      });
      return;
    }
    _lastStickersSig = sig;

    document.querySelectorAll(".nf-floating-sticker").forEach(el => el.remove());
    if (!loggedIn) return;
    pinnedList.forEach(stObj => {
      const el = document.createElement("div");
      el.className = "nf-floating-sticker";
      el.style.background = stObj.color || "#fef3c7";
      el.style.left = `${stObj.x ?? 80}px`;
      el.style.top = `${stObj.y ?? 140}px`;
      el.innerHTML = `
        <div class="nf-floating-sticker-head">
          <span>${tr("Стикер", "Stiker")}</span>
          <button type="button" style="border:none;background:transparent;cursor:pointer;color:#1e293b;padding:0;" data-unpin="${esc(stObj.id)}" title="${tr("Свернуть в полку", "Javonga yiğish")}">${NF_ICONS.close}</button>
        </div>
        <textarea data-edit-st="${esc(stObj.id)}" placeholder="${tr("Заметка...", "Eslatma...")}">${esc(stObj.text || "")}</textarea>
      `;

      const head = el.querySelector(".nf-floating-sticker-head");
      head.addEventListener("pointerdown", (e) => {
        if (e.target.closest("button")) return;
        e.preventDefault();
        const startX = e.clientX, startY = e.clientY;
        const origX = el.offsetLeft, origY = el.offsetTop;
        const onMove = (me) => {
          const nx = Math.max(8, Math.min(window.innerWidth - 230, origX + me.clientX - startX));
          const ny = Math.max(64, Math.min(window.innerHeight - 120, origY + me.clientY - startY));
          el.style.left = `${nx}px`;
          el.style.top = `${ny}px`;
          stObj.x = nx; stObj.y = ny;
        };
        const onUp = () => {
          window.removeEventListener("pointermove", onMove);
          window.removeEventListener("pointerup", onUp);
          saveStickers();
        };
        window.addEventListener("pointermove", onMove);
        window.addEventListener("pointerup", onUp);
      });

      el.querySelector("[data-unpin]").onclick = () => {
        stObj.pinned = false;
        saveStickers();
        renderFloatingStickersOnScreen(true);
        if (_shelf.open) renderUtilityShelfBody();
      };
      el.querySelector("textarea").oninput = (ev) => {
        stObj.text = ev.target.value;
        saveStickers();
        const shelfTa = document.querySelector(`#nfUtilityShelfDrawer textarea[data-sh-edit="${stObj.id}"]`);
        if (shelfTa && shelfTa.value !== stObj.text) shelfTa.value = stObj.text;
      };

      document.body.appendChild(el);
    });
  }

  function ensureUtilityShelfUi() {
    // Убираем прежнюю боковую кнопку справа, если оставалась в DOM
    document.getElementById("nfUtilityShelfTab")?.remove();

    const loggedIn = Boolean(getMe());
    const tipText = tr("Инструменты тютора", "Tyutor asboblari");
    const toolsSvg18 = NF_ICONS.tools.replace('width="16" height="16"', 'width="18" height="18"');

    // 1. Кнопка с иконкой инструментов в нижней левой панели (вместо кнопки акцентного цвета)
    const fc = document.getElementById("floatingControls");
    if (fc) {
      let btn = document.getElementById("nfFloatingToolsBtn");
      if (!btn) {
        btn = document.createElement("button");
        btn.type = "button";
        btn.id = "nfFloatingToolsBtn";
        btn.className = "icon-circle-btn nf-floating-tools-btn";
        btn.innerHTML = toolsSvg18;
        btn.onclick = (e) => {
          e.stopPropagation();
          _shelf.open = !_shelf.open;
          renderUtilityShelfState(true);
        };
        const themeBtn = document.getElementById("themeToggleBtn");
        if (themeBtn && themeBtn.parentElement === fc) {
          themeBtn.insertAdjacentElement("afterend", btn);
        } else {
          fc.appendChild(btn);
        }
      }
      if (btn.classList.contains("hidden") === loggedIn) btn.classList.toggle("hidden", !loggedIn);
      const tAttr = btn.hasAttribute("data-smart-title") ? "data-smart-title" : "title";
      if (btn.getAttribute(tAttr) !== tipText) {
        btn.setAttribute(tAttr, tipText);
        btn.setAttribute("aria-label", tipText);
      }

      // Значок чата находится сразу после кнопки инструментов в той же пилюле.
      let chatBtn = document.getElementById("chatLauncherBtn");
      if (!chatBtn) {
        chatBtn = document.createElement("button");
        chatBtn.type = "button";
        chatBtn.id = "chatLauncherBtn";
        chatBtn.className = "icon-circle-btn nf-chat-icon-btn";
        chatBtn.setAttribute("data-i18n-title", "chat_btn_title");
        chatBtn.innerHTML = `<span class="chat-pulse-dot hidden" id="chatLauncherPulse"></span><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 14l-3 -3h-7a1 1 0 0 1 -1 -1v-6a1 1 0 0 1 1 -1h9a1 1 0 0 1 1 1v10"/><path d="M14 15v2a1 1 0 0 1 -1 1h-7l-3 3v-10a1 1 0 0 1 1 -1h2"/></svg>`;
        chatBtn.onclick = (e) => {
          e.stopPropagation();
          if (typeof toggleChatDrawer === "function") toggleChatDrawer(true);
        };
      }
      if (chatBtn.classList.contains("hidden") === loggedIn) chatBtn.classList.toggle("hidden", !loggedIn);
      const chatTitleAttr = chatBtn.hasAttribute("data-smart-title") ? "data-smart-title" : "title";
      const chatTitle = tr("Чаты и задания", "Çat va vazifalar");
      if (chatBtn.getAttribute(chatTitleAttr) !== chatTitle) chatBtn.setAttribute(chatTitleAttr, chatTitle);
      chatBtn.setAttribute("aria-label", chatTitle);
      if (chatBtn.parentElement !== fc || chatBtn.previousElementSibling !== btn) btn.insertAdjacentElement("afterend", chatBtn);
    }

    // 2. Аналогичная кнопка в нижней панели мобильного меню
    const mobControls = document.querySelector(".mobile-footer-controls");
    if (mobControls) {
      let mBtn = document.getElementById("nfMobileToolsBtn");
      if (!mBtn) {
        mBtn = document.createElement("button");
        mBtn.type = "button";
        mBtn.id = "nfMobileToolsBtn";
        mBtn.className = "icon-circle-btn nf-floating-tools-btn";
        mBtn.innerHTML = toolsSvg18;
        mBtn.onclick = (e) => {
          e.stopPropagation();
          if (typeof toggleMobileMenu === "function") toggleMobileMenu(false);
          _shelf.open = !_shelf.open;
          renderUtilityShelfState(true);
        };
        mobControls.appendChild(mBtn);
      }
      if (mBtn.classList.contains("hidden") === loggedIn) mBtn.classList.toggle("hidden", !loggedIn);
      const mtAttr = mBtn.hasAttribute("data-smart-title") ? "data-smart-title" : "title";
      if (mBtn.getAttribute(mtAttr) !== tipText) {
        mBtn.setAttribute(mtAttr, tipText);
        mBtn.setAttribute("aria-label", tipText);
      }

      let mobileChatBtn = document.getElementById("nfMobileChatBtn");
      if (!mobileChatBtn) {
        mobileChatBtn = document.createElement("button");
        mobileChatBtn.type = "button";
        mobileChatBtn.id = "nfMobileChatBtn";
        mobileChatBtn.className = "icon-circle-btn nf-chat-icon-btn";
        mobileChatBtn.innerHTML = `<span class="chat-pulse-dot hidden" id="mobileChatLauncherPulse"></span><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 14l-3 -3h-7a1 1 0 0 1 -1 -1v-6a1 1 0 0 1 1 -1h9a1 1 0 0 1 1 1v10"/><path d="M14 15v2a1 1 0 0 1 -1 1h-7l-3 3v-10a1 1 0 0 1 1 -1h2"/></svg>`;
        mobileChatBtn.onclick = (e) => {
          e.stopPropagation();
          if (typeof toggleMobileMenu === "function") toggleMobileMenu(false);
          if (typeof toggleChatDrawer === "function") toggleChatDrawer(true);
        };
      }
      if (mobileChatBtn.classList.contains("hidden") === loggedIn) mobileChatBtn.classList.toggle("hidden", !loggedIn);
      const chatTitle = tr("Чаты и задания", "Çat va vazifalar");
      mobileChatBtn.setAttribute("title", chatTitle);
      mobileChatBtn.setAttribute("aria-label", chatTitle);
      if (mobileChatBtn.parentElement !== mobControls || mobileChatBtn.previousElementSibling !== mBtn) mBtn.insertAdjacentElement("afterend", mobileChatBtn);
    }

    if (loggedIn && typeof updateChatIndicators === "function") updateChatIndicators();

    if (!loggedIn) return;

    let drawer = document.getElementById("nfUtilityShelfDrawer");
    if (!drawer) {
      drawer = document.createElement("aside");
      drawer.id = "nfUtilityShelfDrawer";
      drawer.className = "nf-shelf-drawer";
      drawer.addEventListener("click", (e) => e.stopPropagation());
      document.body.appendChild(drawer);
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && _shelf.open) {
          _shelf.open = false;
          renderUtilityShelfState(false);
        }
      });
    }
    // Синхронизируем только классы открытости — содержимое панели НЕ перерисовываем в фоновых циклах!
    renderUtilityShelfState(false);
  }

  function renderUtilityShelfState(shouldRenderBody = true) {
    const drawer = document.getElementById("nfUtilityShelfDrawer");
    if (drawer) {
      if (drawer.classList.contains("open") !== _shelf.open) {
        drawer.classList.toggle("open", _shelf.open);
      }
    }
    document.querySelectorAll(".nf-floating-tools-btn").forEach(b => {
      if (b.classList.contains("active") !== _shelf.open) {
        b.classList.toggle("active", _shelf.open);
      }
    });
    if (_shelf.open && shouldRenderBody) {
      renderUtilityShelfBody();
    }
  }

  function renderUtilityShelfBody() {
    const drawer = document.getElementById("nfUtilityShelfDrawer");
    if (!drawer) return;

    let bodyHtml = "";
    if (_shelf.tab === "translit") {
      const converted = _shelf.convDir === "toNewLat"
        ? convertToNewUzbekLatin(_shelf.convIn)
        : convertUzbekLatinToCyrillic(_shelf.convIn);
      bodyHtml = `
        <div class="nf-chips-row">
          <button type="button" class="nf-chip-btn ${_shelf.convDir === "toNewLat" ? "active" : ""}" data-conv-dir="toNewLat">${tr("Кир/Лат → Ö, Ğ, Ş, Ç", "Kir/Lot → Ö, Ğ, Ş, Ç")}</button>
          <button type="button" class="nf-chip-btn ${_shelf.convDir === "toCyr" ? "active" : ""}" data-conv-dir="toCyr">${tr("Латинский → Кириллица", "Lotin → Kirill")}</button>
        </div>
        <textarea id="nfConvInput" class="form-textarea" rows="4" placeholder="${tr("Вставьте текст для мгновенной конвертации...", "Tezkor konvertatsiya uçun matn kiriting...")}">${esc(_shelf.convIn)}</textarea>
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <span class="form-label" style="margin:0;">${tr("Результат", "Natija")}</span>
          <button type="button" class="btn-export sm" id="nfConvCopyBtn">${NF_ICONS.copy}<span>${tr("Копировать", "Nusxalaş")}</span></button>
        </div>
        <textarea id="nfConvOutput" class="form-textarea" rows="4" readonly>${esc(converted)}</textarea>
      `;
    } else if (_shelf.tab === "pinfl") {
      bodyHtml = `
        <input type="text" id="nfPinflInp" class="form-input" maxlength="14" inputmode="numeric" value="${esc(_shelf.pinflIn)}" placeholder="30101051234567" autocomplete="off" />
        <div id="nfPinflResultHost"></div>
      `;
    } else {
      const colors = ["#fef3c7", "#dcfce7", "#dbeafe", "#fce7f3"];
      bodyHtml = `
        <div style="display:flex; gap:6px; flex-wrap:wrap;">
          ${colors.map(col => `<button type="button" class="nf-chip-btn" style="background:${col}; color:#0f172a; border-color:rgba(0,0,0,0.12);" data-add-sticker="${col}">+ ${tr("Стикер", "Stiker")}</button>`).join("")}
        </div>
        <div style="display:flex; flex-direction:column; gap:8px;">
          ${_shelf.stickers.length ? _shelf.stickers.map(s => `
            <div class="nf-sticker-card" style="background:${esc(s.color || "#fef3c7")};">
              <textarea style="border:none;background:transparent;font-family:inherit;font-size:12.5px;resize:vertical;min-height:48px;outline:none;color:#0f172a;" data-sh-edit="${esc(s.id)}" placeholder="${tr("Текст напоминания...", "Eslatma matni...")}">${esc(s.text || "")}</textarea>
              <div style="display:flex; justify-content:space-between; align-items:center;">
                <button type="button" class="nf-chip-btn" style="height:25px; font-size:11px; background:rgba(255,255,255,0.7); color:#0f172a;" data-sh-pin="${esc(s.id)}">${NF_ICONS.pin}<span>${s.pinned ? tr("На экране", "Ekranda") : tr("Поверх экрана", "Ekranga qadaş")}</span></button>
                <button type="button" style="border:none;background:transparent;cursor:pointer;color:#dc2626;" data-sh-del="${esc(s.id)}">${NF_ICONS.trash}</button>
              </div>
            </div>
          `).join("") : `<div class="st-meta">${tr("Создайте цветной стикер — его можно закрепить поверх любой вкладки портала.", "Rangli stiker yarating — uni istalgan bölim ustiga qadab qöyiş mumkin.")}</div>`}
        </div>
      `;
    }

    drawer.innerHTML = `
      <div class="nf-shelf-head">
        <div style="display:flex; align-items:center; gap:7px; font-size:14px; font-weight:800; color:var(--text);">
          <span style="color:var(--accent,#ff6b3d); display:inline-flex;">${NF_ICONS.tools}</span>
          <span>${tr("Полка утилит тютора", "Tyutor asboblar javoni")}</span>
        </div>
        <button type="button" class="icon-circle-btn sm" id="nfShelfCloseBtn">${NF_ICONS.close}</button>
      </div>
      <div class="nf-shelf-tabs">
        <button type="button" class="nf-shelf-tab-btn ${_shelf.tab === "translit" ? "active" : ""}" data-sh-tab="translit">${NF_ICONS.lang}<span>Ö/Ğ/Ş/Ç</span></button>
        <button type="button" class="nf-shelf-tab-btn ${_shelf.tab === "pinfl" ? "active" : ""}" data-sh-tab="pinfl">${NF_ICONS.idCard}<span>${tr("ПИНФЛ", "JŞŞIR")}</span></button>
        <button type="button" class="nf-shelf-tab-btn ${_shelf.tab === "stickers" ? "active" : ""}" data-sh-tab="stickers">${NF_ICONS.note}<span>${tr("Стикеры", "Stikerlar")}</span></button>
      </div>
      <div class="nf-shelf-body">${bodyHtml}</div>
      <div style="padding:10px 14px; border-top:1px solid var(--border); display:flex; gap:6px;">
        <button type="button" class="btn-export sm" style="flex:1; justify-content:center;" id="nfShelfQrBtn">${NF_ICONS.qr}<span>${tr("QR-Опрос", "QR-Sörovnoma")}</span></button>
        <button type="button" class="btn-export sm" style="flex:1; justify-content:center;" id="nfShelfStudioBtn">${NF_ICONS.palette}<span>${tr("Открытка", "Tabriknoma")}</span></button>
      </div>
    `;

    drawer.querySelector("#nfShelfCloseBtn").onclick = () => { _shelf.open = false; renderUtilityShelfState(); };
    drawer.querySelectorAll("[data-sh-tab]").forEach(b => {
      b.onclick = () => { _shelf.tab = b.dataset.shTab; renderUtilityShelfBody(); };
    });
    drawer.querySelector("#nfShelfQrBtn").onclick = () => { _shelf.open = false; renderUtilityShelfState(); window.openPulsePollModal(); };
    drawer.querySelector("#nfShelfStudioBtn").onclick = () => { _shelf.open = false; renderUtilityShelfState(); window.openCardStudioModal(); };

    // Привязка обработчиков активной вкладки
    drawer.querySelectorAll("[data-conv-dir]").forEach(b => {
      b.onclick = () => { _shelf.convDir = b.dataset.convDir; renderUtilityShelfBody(); };
    });
    const convIn = drawer.querySelector("#nfConvInput");
    if (convIn) {
      convIn.oninput = () => {
        _shelf.convIn = convIn.value;
        const outEl = document.getElementById("nfConvOutput");
        if (outEl) {
          outEl.value = _shelf.convDir === "toNewLat" ? convertToNewUzbekLatin(_shelf.convIn) : convertUzbekLatinToCyrillic(_shelf.convIn);
        }
      };
    }
    const copyBtn = drawer.querySelector("#nfConvCopyBtn");
    if (copyBtn) {
      copyBtn.onclick = () => {
        const val = document.getElementById("nfConvOutput")?.value || "";
        if (!val) return;
        navigator.clipboard?.writeText(val).catch(() => {});
        toast(tr("Результат скопирован", "Natija nusxalandi"));
      };
    }
    const updatePinflResultOnly = () => {
      const host = drawer.querySelector("#nfPinflResultHost");
      if (!host) return;
      const dec = decodeUzbekPinfl(_shelf.pinflIn);
      if (!dec) {
        const left = Math.max(0, 14 - _shelf.pinflIn.length);
        host.innerHTML = `<div class="st-meta">${
          _shelf.pinflIn.length
            ? `${tr("Введено цифр", "Kiritilgan raqamlar")}: <strong>${_shelf.pinflIn.length}/14</strong> (${tr("осталось", "qoldi")}: ${left})`
            : tr("Введите 14 цифр ПИНФЛ (JŞŞIR) для автоматической расшифровки даты рождения, пола и поиска в базе.", "Tuğilgan sana, jins va bazadan qidiriş uçun 14 raqamli JŞŞIR kiriting.")
        }</div>`;
        return;
      }
      if (!dec.valid) {
        host.innerHTML = `<div style="padding:10px; border-radius:11px; background:rgba(239,68,68,0.12); color:#dc2626; font-size:12.5px; font-weight:700;">${esc(dec.error)}</div>`;
        return;
      }
      host.innerHTML = `
        <div style="padding:12px; border-radius:13px; background:var(--surface-alt); border:1px solid var(--border); display:flex; flex-direction:column; gap:6px; font-size:12.5px;">
          <div><strong>${tr("Дата рождения", "Tuğilgan sana")}:</strong> ${esc(dec.pretty)} (${dec.age} ${tr("лет", "yoş")})</div>
          <div><strong>${tr("Пол", "Jinsi")}:</strong> ${esc(dec.gender)}</div>
          <div><strong>${tr("Контрольная сумма", "Nazorat raqami")}:</strong> <span style="color:${dec.checksumOk ? "#10b981" : "#f59e0b"}; font-weight:700;">${dec.checksumOk ? tr("Корректна", "Töğri") : tr("Не совпадает", "Mos emas")}</span></div>
          ${dec.matchedStudent ? `
            <div style="margin-top:4px; padding-top:8px; border-top:1px solid var(--border);">
              <div class="st-meta">${tr("Найден в базе портала", "Portal bazasida topildi")}:</div>
              <button type="button" class="btn-orange sm" style="margin-top:5px; width:100%; justify-content:center;" id="nfPinflOpenStBtn">${esc(dec.matchedStudent.name)} (${esc(dec.matchedStudent.group || "")})</button>
            </div>
          ` : `<div class="st-meta">${tr("Студент с таким ПИНФЛ в базе не найден.", "Uşbu JŞŞIR bilan talaba topilmadi.")}</div>`}
        </div>
      `;
      const openStBtn = host.querySelector("#nfPinflOpenStBtn");
      if (openStBtn && dec.matchedStudent) {
        openStBtn.onclick = () => {
          if (typeof openStudentModal === "function") openStudentModal(dec.matchedStudent.id);
        };
      }
    };

    const pinflInp = drawer.querySelector("#nfPinflInp");
    if (pinflInp) {
      updatePinflResultOnly();
      pinflInp.oninput = () => {
        const clean = pinflInp.value.replace(/\D/g, "").slice(0, 14);
        if (pinflInp.value !== clean) pinflInp.value = clean;
        _shelf.pinflIn = clean;
        updatePinflResultOnly();
      };
    }
    drawer.querySelectorAll("[data-add-sticker]").forEach(b => {
      b.onclick = () => {
        _shelf.stickers.unshift({
          id: `stk_${Date.now()}`,
          color: b.dataset.addSticker,
          text: "",
          pinned: false,
          x: 90 + (_shelf.stickers.length % 4) * 24,
          y: 120 + (_shelf.stickers.length % 4) * 24
        });
        saveStickers();
        renderUtilityShelfBody();
      };
    });
    drawer.querySelectorAll("[data-sh-edit]").forEach(ta => {
      ta.oninput = () => {
        const item = _shelf.stickers.find(x => x.id === ta.dataset.shEdit);
        if (item) { item.text = ta.value; saveStickers(); renderFloatingStickersOnScreen(); }
      };
    });
    drawer.querySelectorAll("[data-sh-pin]").forEach(b => {
      b.onclick = () => {
        const item = _shelf.stickers.find(x => x.id === b.dataset.shPin);
        if (item) { item.pinned = !item.pinned; saveStickers(); renderFloatingStickersOnScreen(true); renderUtilityShelfBody(); }
      };
    });
    drawer.querySelectorAll("[data-sh-del]").forEach(b => {
      b.onclick = () => {
        _shelf.stickers = _shelf.stickers.filter(x => x.id !== b.dataset.shDel);
        saveStickers();
        renderFloatingStickersOnScreen(true);
        renderUtilityShelfBody();
      };
    });
  }


  // ============================================================================================
  // 7. ПУЛЬС-ОПРОСНИК ГРУППЫ ПО QR-КОДУ (ВСТРОЕННЫЙ QR-ГЕНЕРАТОР + LIVE-ГРАФИК ЧЕРЕЗ WORKER v10)
  // ============================================================================================
  // Компактный самодостаточный энкодер QR-кодов ISO/IEC 18004 (Byte Mode, ECC Level L, Version 1–8)
  const QR_VER_TABLE = [
    null,
    { size: 21, dataCw: 19,  ecCw: 7,  blocks: [19],             align: [] },
    { size: 25, dataCw: 34,  ecCw: 10, blocks: [34],             align: [6, 18] },
    { size: 29, dataCw: 55,  ecCw: 15, blocks: [55],             align: [6, 22] },
    { size: 33, dataCw: 80,  ecCw: 20, blocks: [80],             align: [6, 26] },
    { size: 37, dataCw: 108, ecCw: 26, blocks: [108],            align: [6, 30] },
    { size: 41, dataCw: 136, ecCw: 18, blocks: [68, 68],         align: [6, 34] },
    { size: 45, dataCw: 156, ecCw: 20, blocks: [78, 78],         align: [6, 22, 38] },
    { size: 49, dataCw: 194, ecCw: 24, blocks: [97, 97],         align: [6, 24, 42] }
  ];

  function qrGfMul(a, b) {
    let r = 0;
    for (let i = 0; i < 8; i++) {
      if (b & 1) r ^= a;
      const hi = a & 0x80;
      a = (a << 1) & 0xff;
      if (hi) a ^= 0x1d;
      b >>= 1;
    }
    return r;
  }

  function qrRsCompute(data, ecLen) {
    let gen = [1];
    let root = 1;
    for (let i = 0; i < ecLen; i++) {
      const next = new Array(gen.length + 1).fill(0);
      for (let j = 0; j < gen.length; j++) {
        next[j] ^= gen[j];
        next[j + 1] ^= qrGfMul(gen[j], root);
      }
      gen = next;
      root = qrGfMul(root, 2);
    }
    const rem = new Array(ecLen).fill(0);
    for (let i = 0; i < data.length; i++) {
      const factor = data[i] ^ rem.shift();
      rem.push(0);
      for (let j = 0; j < ecLen; j++) {
        rem[j] ^= qrGfMul(gen[j + 1], factor);
      }
    }
    return rem;
  }

  function generateQrMatrix(text) {
    const bytes = Array.from(new TextEncoder().encode(String(text || "")));
    let ver = 1;
    while (ver <= 8 && (bytes.length + 3) > QR_VER_TABLE[ver].dataCw) ver++;
    if (ver > 8) return null;

    const spec = QR_VER_TABLE[ver];
    const bits = [];
    const pushBits = (val, len) => {
      for (let i = len - 1; i >= 0; i--) bits.push((val >> i) & 1);
    };
    pushBits(0b0100, 4); // Byte mode
    pushBits(bytes.length, 8);
    bytes.forEach(b => pushBits(b, 8));
    pushBits(0, Math.min(4, spec.dataCw * 8 - bits.length));
    while (bits.length % 8 !== 0) bits.push(0);

    const dataCw = [];
    for (let i = 0; i < bits.length; i += 8) {
      let v = 0;
      for (let b = 0; b < 8; b++) v = (v << 1) | bits[i + b];
      dataCw.push(v);
    }
    const padBytes = [0xec, 0x11];
    let pi = 0;
    while (dataCw.length < spec.dataCw) {
      dataCw.push(padBytes[pi % 2]);
      pi++;
    }

    // Блоки + Reed-Solomon ECC
    const dBlocks = [];
    const eBlocks = [];
    let offset = 0;
    spec.blocks.forEach(bLen => {
      const blk = dataCw.slice(offset, offset + bLen);
      offset += bLen;
      dBlocks.push(blk);
      eBlocks.push(qrRsCompute(blk, spec.ecCw));
    });

    const finalCw = [];
    const maxD = Math.max(...dBlocks.map(b => b.length));
    for (let i = 0; i < maxD; i++) dBlocks.forEach(b => { if (i < b.length) finalCw.push(b[i]); });
    for (let i = 0; i < spec.ecCw; i++) eBlocks.forEach(b => { if (i < b.length) finalCw.push(b[i]); });

    const N = spec.size;
    const mat = Array.from({ length: N }, () => new Array(N).fill(0));
    const isFunc = Array.from({ length: N }, () => new Array(N).fill(false));

    const setMod = (r, c, val, fn = true) => {
      if (r < 0 || r >= N || c < 0 || c >= N) return;
      mat[r][c] = val ? 1 : 0;
      if (fn) isFunc[r][c] = true;
    };

    const drawFinder = (r0, c0) => {
      for (let dr = -1; dr <= 7; dr++) {
        for (let dc = -1; dc <= 7; dc++) {
          const r = r0 + dr, c = c0 + dc;
          if (r < 0 || r >= N || c < 0 || c >= N) continue;
          const dist = Math.max(Math.abs(dr - 3), Math.abs(dc - 3));
          setMod(r, c, dist !== 2 && dist !== 4, true);
        }
      }
    };
    drawFinder(0, 0);
    drawFinder(0, N - 7);
    drawFinder(N - 7, 0);

    // Alignment patterns
    const al = spec.align;
    for (let i = 0; i < al.length; i++) {
      for (let j = 0; j < al.length; j++) {
        if ((i === 0 && j === 0) || (i === 0 && j === al.length - 1) || (i === al.length - 1 && j === 0)) continue;
        const r0 = al[i], c0 = al[j];
        for (let dr = -2; dr <= 2; dr++) {
          for (let dc = -2; dc <= 2; dc++) {
            setMod(r0 + dr, c0 + dc, Math.max(Math.abs(dr), Math.abs(dc)) !== 1, true);
          }
        }
      }
    }

    // Timing patterns
    for (let i = 8; i < N - 8; i++) {
      setMod(6, i, i % 2 === 0, true);
      setMod(i, 6, i % 2 === 0, true);
    }

    // Reserve format areas + dark module
    for (let i = 0; i < 9; i++) {
      isFunc[8][i] = true;
      isFunc[i][8] = true;
    }
    for (let i = 0; i < 8; i++) {
      isFunc[8][N - 1 - i] = true;
      isFunc[N - 1 - i][8] = true;
    }
    setMod(N - 8, 8, 1, true);

    // Version info for Version >= 7
    if (ver >= 7) {
      let vRem = ver;
      for (let i = 0; i < 12; i++) vRem = (vRem << 1) ^ ((vRem >> 11) * 0x1f25);
      const vBits = (ver << 12) | vRem;
      for (let i = 0; i < 18; i++) {
        const bit = (vBits >> i) & 1;
        const a = N - 11 + (i % 3);
        const b = Math.floor(i / 3);
        setMod(a, b, bit, true);
        setMod(b, a, bit, true);
      }
    }

    // Place data bits (zigzag) + mask 0 ((r + c) % 2 === 0)
    const allBits = [];
    finalCw.forEach(cw => { for (let b = 7; b >= 0; b--) allBits.push((cw >> b) & 1); });
    let bi = 0;
    let upward = true;
    for (let right = N - 1; right >= 1; right -= 2) {
      if (right === 6) right = 5;
      for (let step = 0; step < N; step++) {
        const r = upward ? (N - 1 - step) : step;
        for (let k = 0; k < 2; k++) {
          const c = right - k;
          if (!isFunc[r][c]) {
            const bit = bi < allBits.length ? allBits[bi++] : 0;
            const masked = ((r + c) % 2 === 0) ? (bit ^ 1) : bit;
            mat[r][c] = masked;
          }
        }
      }
      upward = !upward;
    }

    // Format info for ECC-L (01) + Mask 0 (000) -> 0b01000 -> BCH(15,5) ^ 0x5412 = 0x77c4
    const fmt = 0x77c4;
    for (let i = 0; i <= 5; i++) setMod(8, i, (fmt >> (14 - i)) & 1, true);
    setMod(8, 7, (fmt >> 8) & 1, true);
    setMod(8, 8, (fmt >> 7) & 1, true);
    setMod(7, 8, (fmt >> 6) & 1, true);
    for (let i = 9; i < 15; i++) setMod(14 - i, 8, (fmt >> (14 - i)) & 1, true);
    for (let i = 0; i < 8; i++) setMod(8, N - 1 - i, (fmt >> i) & 1, true);
    for (let i = 0; i < 7; i++) setMod(N - 1 - i, 8, (fmt >> (14 - i)) & 1, true);

    return mat;
  }

  function drawQrToCanvas(canvas, text) {
    if (!canvas) return;
    const mat = generateQrMatrix(text);
    const size = 240;
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, size, size);
    if (!mat) return;

    const N = mat.length;
    const quiet = 3;
    const cell = Math.floor(size / (N + quiet * 2));
    const pad = Math.floor((size - cell * N) / 2);
    ctx.fillStyle = "#0f172a";
    for (let r = 0; r < N; r++) {
      for (let c = 0; c < N; c++) {
        if (mat[r][c]) {
          ctx.fillRect(pad + c * cell, pad + r * cell, cell, cell);
        }
      }
    }
  }

  const PULSE_TEMPLATES = [
    {
      id: "dorm_cond",
      ru: "Условия в общежитии",
      oz: "Yotoqxona şaroitlari",
      qRu: "Как вы оцениваете бытовые условия в общежитии в этом месяце?",
      qOz: "Uşbu oyda yotoqxonadagi maişiy şaroitlarni qanday baholaysiz?",
      oRu: ["Отлично, всё устраивает", "Хорошо, но есть мелкие замечания", "Есть бытовые проблемы (вода/свет/тепло)", "Нужна срочная встреча с тютором"],
      oOz: ["A’lo, barçasi qoniqarli", "Yaxşi, lekin kiçik kamçiliklar bor", "Maişiy muammolar bor (suv/elektr/issiqlik)", "Tyutor bilan zudlik bilan uçraşuv kerak"]
    },
    {
      id: "adapt",
      ru: "Адаптация группы",
      oz: "Guruh moslaşuvi",
      qRu: "Как проходит ваша адаптация к учёбе и жизни в Самарканде?",
      qOz: "Samarqandda öqiş va hayotga moslaşiş jarayoni qanday ketmoqda?",
      oRu: ["Полностью адаптировался(ась)", "В целом хорошо", "Сложно с расписанием / предметами", "Нужна поддержка психолога или тютора"],
      oOz: ["Töliq moslaşdim", "Umuman yaxşi", "Jadval va fanlarda qiynalyapman", "Psixolog yoki tyutor yordami kerak"]
    },
    {
      id: "events",
      ru: "Идеи мероприятий",
      oz: "Tadbirlar ğoyalari",
      qRu: "Какое мероприятие проведём в группе на следующей неделе?",
      qOz: "Kelasi hafta guruhda qanday tadbir ötkazaylik?",
      oRu: ["Интеллектуальная игра Zakovat", "Спортивный турнир / волейбол", "Экскурсия по музеям Самарканда", "Киновечер и свободное общение"],
      oOz: ["Zakovat intellektual öyini", "Sport turniri / voleybol", "Samarqand muzeylariga sayohat", "Kino-keça va erkin muloqot"]
    }
  ];

  const _pollUi = {
    view: "create", // "create" | "live"
    title: PULSE_TEMPLATES[0].qRu,
    group: "",
    options: [...PULSE_TEMPLATES[0].oRu],
    allowComment: true,
    creating: false,
    activePoll: null, // { id, url, poll }
    liveTimer: null,
    history: []
  };

  function loadPollsHistory() {
    try {
      const h = JSON.parse(localStorage.getItem(POLLS_HISTORY_KEY) || "[]");
      _pollUi.history = Array.isArray(h) ? h.slice(0, 15) : [];
    } catch (_) { _pollUi.history = []; }
  }
  function savePollsHistory() {
    try { localStorage.setItem(POLLS_HISTORY_KEY, JSON.stringify(_pollUi.history.slice(0, 15))); } catch (_) {}
  }
  loadPollsHistory();

  function stopPollLiveRefresh() {
    if (_pollUi.liveTimer) {
      clearInterval(_pollUi.liveTimer);
      _pollUi.liveTimer = null;
    }
  }

  async function refreshActivePollFromWorker() {
    if (!_pollUi.activePoll || !_pollUi.activePoll.id) return;
    const wb = getWorkerOriginSafe();
    if (!wb) return;
    try {
      const res = await fetch(`${wb}/poll/results?id=${encodeURIComponent(_pollUi.activePoll.id)}`);
      if (!res.ok) return;
      const j = await res.json();
      if (j && j.ok && j.poll) {
        _pollUi.activePoll.poll = j.poll;
        const modal = document.getElementById("nfPulsePollModal");
        if (modal && !modal.classList.contains("hidden") && _pollUi.view === "live") {
          renderPulsePollLiveBarsOnly();
        }
      }
    } catch (_) {}
  }

  function renderPulsePollLiveBarsOnly() {
    const host = document.getElementById("nfPollLiveResultsHost");
    if (!host || !_pollUi.activePoll || !_pollUi.activePoll.poll) return;
    const p = _pollUi.activePoll.poll;
    const total = p.totalVotes || 0;
    const accent = getAccentHex();

    const barsHtml = (p.options || []).map((opt, idx) => {
      const cnt = Number(p.counts && p.counts[idx]) || 0;
      const pct = total ? Math.round((cnt / total) * 100) : 0;
      return `
        <div class="nf-poll-bar-wrap">
          <div style="display:flex; justify-content:space-between; gap:8px; font-size:13px; font-weight:700; margin-bottom:5px;">
            <span style="color:var(--text);">${esc(opt)}</span>
            <span style="color:${accent}; white-space:nowrap;">${pct}% (${cnt})</span>
          </div>
          <div class="nf-uz-bar-track" style="height:9px;">
            <div class="nf-uz-bar-fill" style="width:${pct}%; background:${accent}; transition:width 0.35s ease;"></div>
          </div>
        </div>
      `;
    }).join("");

    const cmtsHtml = Array.isArray(p.comments) && p.comments.length
      ? `
        <div style="margin-top:12px;">
          <div class="form-label">${tr("Анонимные комментарии студентов", "Talabalarning anonim izohlari")} (${p.comments.length})</div>
          <div style="display:flex; flex-direction:column; gap:6px; max-height:150px; overflow-y:auto;">
            ${p.comments.map(c => `
              <div style="padding:8px 10px; border-radius:10px; background:var(--surface-alt); border:1px solid var(--border); font-size:12px; color:var(--text);">
                ${esc(c.text)}
              </div>
            `).join("")}
          </div>
        </div>
      `
      : "";

    host.innerHTML = `
      <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:8px;">
        <span style="font-size:13px; font-weight:800; color:var(--text);">${tr("Ответов получено", "Olingan javoblar")}: <span style="color:${accent};">${total}</span></span>
        <span class="st-meta">${p.closed ? tr("Голосование закрыто", "Ovoz beriş yopilgan") : tr("Обновляется каждые 4 сек...", "Har 4 soniyada yangilanadi...")}</span>
      </div>
      <div style="display:flex; flex-direction:column; gap:8px;">${barsHtml}</div>
      ${cmtsHtml}
    `;
  }

  window.openPulsePollModal = function() {
    let modal = document.getElementById("nfPulsePollModal");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "nfPulsePollModal";
      modal.className = "modal-backdrop hidden";
      modal.style.zIndex = "1645";
      modal.addEventListener("click", (e) => {
        if (e.target === modal) {
          stopPollLiveRefresh();
          modal.classList.add("hidden");
        }
      });
      document.body.appendChild(modal);
    }
    renderPulsePollModalBody(modal);
    modal.classList.remove("hidden");
  };

  function renderPulsePollModalBody(modal) {
    stopPollLiveRefresh();

    if (_pollUi.view === "live" && _pollUi.activePoll) {
      const { id, url, poll } = _pollUi.activePoll;
      modal.innerHTML = `
        <div class="modal-box" onclick="event.stopPropagation()">
          <div class="modal-head">
            <div>
              <h3 class="modal-title">${tr("Пульс-опросник (Live QR)", "Puls-sörovnoma (Live QR)")}</h3>
              <div class="st-meta">${esc(poll.title)}</div>
            </div>
            <button type="button" class="icon-circle-btn sm" id="nfPollCloseBtn">${NF_ICONS.close}</button>
          </div>
          <div class="modal-body">
            <div class="nf-poll-live-grid">
              <div class="nf-qr-box">
                <canvas id="nfPollQrCanvas" class="nf-qr-canvas"></canvas>
                <div style="font-size:12px; font-weight:700; color:var(--text);">${tr("Покажите QR-код группе", "QR-kodni guruhga körsating")}</div>
                <div style="font-size:11px; color:var(--text-muted); word-break:break-all;">${esc(url)}</div>
                <div style="display:flex; gap:6px; width:100%;">
                  <button type="button" class="btn-export sm" style="flex:1; justify-content:center;" id="nfPollCopyUrlBtn">${NF_ICONS.copy}<span>${tr("Ссылка", "Havola")}</span></button>
                  <button type="button" class="btn-export sm" style="flex:1; justify-content:center;" id="nfPollDlQrBtn">${NF_ICONS.download}<span>QR PNG</span></button>
                </div>
                <button type="button" class="btn-export sm" style="width:100%; justify-content:center;" id="nfPollToggleCloseBtn">
                  ${poll.closed ? tr("Открыть опрос снова", "Sörovnomani qayta oçiş") : tr("Завершить голосование", "Ovoz berişni yakunlaş")}
                </button>
              </div>
              <div>
                <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:10px;">
                  <button type="button" class="btn-export sm" id="nfPollBackCreateBtn">← ${tr("Новый опрос", "Yangi sörovnoma")}</button>
                  <button type="button" class="btn-export sm" id="nfPollManualRefBtn">${NF_ICONS.refresh}<span>${tr("Обновить", "Yangilaş")}</span></button>
                </div>
                <div id="nfPollLiveResultsHost"></div>
              </div>
            </div>
          </div>
        </div>
      `;

      requestAnimationFrame(() => drawQrToCanvas(document.getElementById("nfPollQrCanvas"), url));
      renderPulsePollLiveBarsOnly();

      modal.querySelector("#nfPollCloseBtn").onclick = () => { stopPollLiveRefresh(); modal.classList.add("hidden"); };
      modal.querySelector("#nfPollBackCreateBtn").onclick = () => { _pollUi.view = "create"; renderPulsePollModalBody(modal); };
      modal.querySelector("#nfPollManualRefBtn").onclick = () => refreshActivePollFromWorker();
      modal.querySelector("#nfPollCopyUrlBtn").onclick = () => {
        navigator.clipboard?.writeText(url).catch(() => {});
        toast(tr("Ссылка опроса скопирована", "Sörovnoma havolasi nusxalandi"));
      };
      modal.querySelector("#nfPollDlQrBtn").onclick = () => {
        const c = document.getElementById("nfPollQrCanvas");
        if (!c) return;
        const a = document.createElement("a");
        a.download = `QR_Poll_${id}.png`;
        a.href = c.toDataURL("image/png");
        a.click();
      };
      modal.querySelector("#nfPollToggleCloseBtn").onclick = async () => {
        const wb = getWorkerOriginSafe();
        try {
          const r = await fetch(`${wb}/poll/toggle`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ id, closed: !poll.closed })
          });
          const j = await r.json();
          if (j && j.ok && j.poll) {
            _pollUi.activePoll.poll = j.poll;
            renderPulsePollModalBody(modal);
          }
        } catch (_) {}
      };

      if (!poll.closed) {
        _pollUi.liveTimer = setInterval(refreshActivePollFromWorker, 4000);
      }
      return;
    }

    // Экран создания нового опроса
    modal.innerHTML = `
      <div class="modal-box" onclick="event.stopPropagation()">
        <div class="modal-head">
          <div>
            <h3 class="modal-title">${tr("Пульс-опросник группы по QR-коду", "QR-kod orqali guruh puls-sörovnomasi")}</h3>
            <div class="st-meta">${tr("Создайте анонимный опрос за 10 секунд — студенты голосуют со смартфонов без логина", "10 soniyada anonim sörovnoma yarating — talabalar loginsiz smartfondan ovoz berişadi")}</div>
          </div>
          <button type="button" class="icon-circle-btn sm" id="nfPollCloseBtn">${NF_ICONS.close}</button>
        </div>
        <div class="modal-body">
          <div style="margin-bottom:12px;">
            <div class="form-label">${tr("Быстрый шаблон", "Tezkor şablon")}</div>
            <div class="nf-chips-row">
              ${PULSE_TEMPLATES.map(tp => `<button type="button" class="nf-chip-btn" data-poll-tpl="${tp.id}">${esc(tr(tp.ru, tp.oz))}</button>`).join("")}
            </div>
          </div>

          <div class="form-grid-2">
            <div class="form-group">
              <label class="form-label">${tr("Вопрос опроса *", "Sörovnoma savoli *")}</label>
              <input type="text" id="nfPollTitleInp" class="form-input" value="${esc(_pollUi.title)}" />
            </div>
            <div class="form-group">
              <label class="form-label">${tr("Группа / Аудитория (необяз.)", "Guruh / Auditoriya (ixtiyoriy)")}</label>
              <input type="text" id="nfPollGroupInp" class="form-input" value="${esc(_pollUi.group)}" placeholder="TR-101 / ТТЖ 2 этаж" />
            </div>
          </div>

          <div class="form-group">
            <label class="form-label">${tr("Варианты ответа (2–6)", "Javob variantlari (2–6)")}</label>
            <div style="display:flex; flex-direction:column; gap:6px;" id="nfPollOptsList">
              ${_pollUi.options.map((opt, idx) => `
                <div style="display:flex; gap:6px;">
                  <input type="text" class="form-input" data-poll-opt="${idx}" value="${esc(opt)}" placeholder="${tr("Вариант", "Variant")} ${idx + 1}" />
                  ${_pollUi.options.length > 2 ? `<button type="button" class="btn-export sm" data-poll-del-opt="${idx}">${NF_ICONS.trash}</button>` : ""}
                </div>
              `).join("")}
            </div>
            ${_pollUi.options.length < 6 ? `<button type="button" class="btn-export sm mt-6" id="nfPollAddOptBtn">+ ${tr("Добавить вариант", "Variant qöşiş")}</button>` : ""}
          </div>

          <label class="perm-checkbox-card" style="padding:10px 12px; margin-bottom:12px;">
            <input type="checkbox" id="nfPollAllowCmt" ${_pollUi.allowComment ? "checked" : ""} />
            <div>
              <div class="perm-title">${tr("Разрешить анонимный комментарий", "Anonim izohga ruxsat beriş")}</div>
              <div class="perm-desc">${tr("Студенты смогут оставить короткое предложение под своим выбором", "Talabalar öz tanlovi ostida qisqa taklif qoldira olişadi")}</div>
            </div>
          </label>

          ${_pollUi.history.length ? `
            <div style="margin-top:10px; padding-top:10px; border-top:1px solid var(--border);">
              <div class="form-label">${tr("Недавние опросы", "Yaqinda yaratilgan sörovnomalar")}</div>
              <div class="nf-chips-row">
                ${_pollUi.history.slice(0, 6).map((h, i) => `
                  <button type="button" class="nf-chip-btn" data-poll-hist="${i}">${esc(String(h.title || h.id).slice(0, 34))}</button>
                `).join("")}
              </div>
            </div>
          ` : ""}
        </div>
        <div class="modal-foot">
          <button type="button" class="btn-ghost" id="nfPollCancelBtn">${tr("Отмена", "Bekor qiliş")}</button>
          <button type="button" class="btn-orange" id="nfPollCreateBtn" ${_pollUi.creating ? "disabled" : ""}>
            ${NF_ICONS.qr}
            <span>${_pollUi.creating ? tr("Создание QR...", "QR yaratilmoqda...") : tr("Создать опрос и QR-код", "Sörovnoma va QR-kod yaratish")}</span>
          </button>
        </div>
      </div>
    `;

    modal.querySelector("#nfPollCloseBtn").onclick = () => modal.classList.add("hidden");
    modal.querySelector("#nfPollCancelBtn").onclick = () => modal.classList.add("hidden");
    modal.querySelectorAll("[data-poll-tpl]").forEach(b => {
      b.onclick = () => {
        const tp = PULSE_TEMPLATES.find(x => x.id === b.dataset.pollTpl);
        if (!tp) return;
        _pollUi.title = isOz() ? tp.qOz : tp.qRu;
        _pollUi.options = [...(isOz() ? tp.oOz : tp.oRu)];
        renderPulsePollModalBody(modal);
      };
    });
    modal.querySelector("#nfPollTitleInp").oninput = (e) => { _pollUi.title = e.target.value; };
    modal.querySelector("#nfPollGroupInp").oninput = (e) => { _pollUi.group = e.target.value; };
    modal.querySelector("#nfPollAllowCmt").onchange = (e) => { _pollUi.allowComment = e.target.checked; };
    modal.querySelectorAll("[data-poll-opt]").forEach(inp => {
      inp.oninput = () => { _pollUi.options[Number(inp.dataset.pollOpt)] = inp.value; };
    });
    modal.querySelectorAll("[data-poll-del-opt]").forEach(btn => {
      btn.onclick = () => {
        _pollUi.options.splice(Number(btn.dataset.pollDelOpt), 1);
        renderPulsePollModalBody(modal);
      };
    });
    const addOpt = modal.querySelector("#nfPollAddOptBtn");
    if (addOpt) {
      addOpt.onclick = () => { _pollUi.options.push(""); renderPulsePollModalBody(modal); };
    }
    modal.querySelectorAll("[data-poll-hist]").forEach(btn => {
      btn.onclick = async () => {
        const item = _pollUi.history[Number(btn.dataset.pollHist)];
        if (!item) return;
        _pollUi.activePoll = { id: item.id, url: item.url, poll: item.poll || { id: item.id, title: item.title, options: [], counts: [], totalVotes: 0 } };
        _pollUi.view = "live";
        renderPulsePollModalBody(modal);
        await refreshActivePollFromWorker();
        renderPulsePollModalBody(modal);
      };
    });
    modal.querySelector("#nfPollCreateBtn").onclick = async () => {
      const cleanOpts = _pollUi.options.map(o => String(o || "").trim()).filter(Boolean);
      if (!_pollUi.title.trim() || cleanOpts.length < 2) {
        toast(tr("Укажите вопрос и минимум 2 варианта ответа", "Savol va kamida 2 ta javob variantini kiriting"));
        return;
      }
      _pollUi.creating = true;
      renderPulsePollModalBody(modal);
      try {
        const wb = getWorkerOriginSafe();
        const res = await fetch(`${wb}/poll/create`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            title: _pollUi.title.trim(),
            group: _pollUi.group.trim(),
            authorName: getMe()?.name || "",
            lang: isOz() ? "oz" : "ru",
            accent: getAccentHex(),
            allowComment: _pollUi.allowComment,
            options: cleanOpts
          })
        });
        const j = await res.json();
        if (!res.ok || !j || !j.ok) throw new Error(j && j.error ? j.error : "Worker v10 required");
        _pollUi.activePoll = { id: j.id, url: j.url, poll: j.poll };
        _pollUi.history.unshift({ id: j.id, url: j.url, title: j.poll.title, poll: j.poll });
        savePollsHistory();
        _pollUi.view = "live";
      } catch (_) {
        toast(tr("Обновите Cloudflare Worker до v10, чтобы активировать QR-опросы", "QR-sörovnomalarni yoqiş uçun Cloudflare Worker ni v10 ga yangilang"));
      } finally {
        _pollUi.creating = false;
        renderPulsePollModalBody(modal);
      }
    };
  }

  // ============================================================================================
  // 8. ИНТЕГРАЦИЯ ВСЕХ 7 МОДУЛЕЙ В ИНТЕРФЕЙС ПОРТАЛА (БЕЗОПАСНЫЕ ХУКИ)
  // ============================================================================================
  function ensureUzMapSubtabButton() {
    const bar = document.getElementById("studentSubtabs");
    if (!bar) return;
    let btn = document.getElementById("subtabUzMapBtn");
    if (!btn) {
      btn = document.createElement("button");
      btn.type = "button";
      btn.id = "subtabUzMapBtn";
      btn.className = "subtab-btn";
      btn.dataset.sub = "uzmap";
      btn.onclick = () => {
        if (typeof setStudentSubtab === "function") setStudentSubtab("uzmap");
      };
      bar.appendChild(btn);
    }
    const label = tr("Карта землячеств", "Hududlar xaritasi");
    if (btn.dataset.lbl !== label) {
      btn.dataset.lbl = label;
      btn.innerHTML = `${NF_ICONS.map}<span>${esc(label)}</span>`;
    }
    btn.classList.toggle("active", typeof activeStudentSubtab !== "undefined" && activeStudentSubtab === "uzmap");
  }

  function ensureStudentModalBiographyButton() {
    const tabsBar = document.getElementById("stModalTabsBar");
    if (!tabsBar || tabsBar.classList.contains("hidden")) return;
    let btn = document.getElementById("stTabBioBtn");
    if (!btn) {
      btn = document.createElement("button");
      btn.type = "button";
      btn.id = "stTabBioBtn";
      btn.className = "st-modal-tab-btn";
      btn.onclick = (e) => {
        e.stopPropagation();
        window.openStudentBiographyModal();
      };
      tabsBar.appendChild(btn);
    }
    const lbl = tr("Биография", "Biografiya");
    if (btn.dataset.lbl !== lbl) {
      btn.dataset.lbl = lbl;
      btn.innerHTML = `<span style="display:inline-flex;align-items:center;gap:4px;">${NF_ICONS.timeline}<span>${esc(lbl)}</span></span>`;
    }
  }

  function ensureDormWizardButton() {
    if (typeof activeStudentSubtab === "undefined" || activeStudentSubtab !== "housing") return;
    if (typeof activeHousingFilter === "undefined" || activeHousingFilter !== "dorm") return;
    const area = document.getElementById("studentsContentArea");
    if (!area) return;
    const pillsRow = area.querySelector(".subtabs-pills");
    if (!pillsRow || pillsRow.querySelector("#nfOpenDormWizBtn")) return;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.id = "nfOpenDormWizBtn";
    btn.className = "btn-orange sm";
    btn.style.height = "36px";
    btn.innerHTML = `${NF_ICONS.bed}<span>${tr("Мастер расселения", "Joylaştiriş ustasi")}</span>`;
    btn.onclick = () => window.openDormPlacementWizardModal();
    const excelBtn = pillsRow.querySelector(".btn-export-excel");
    if (excelBtn) pillsRow.insertBefore(btn, excelBtn);
    else pillsRow.appendChild(btn);
  }

  function ensureSectionActionButtons() {
    // 1. Кнопка «Студия открыток» в шапке Telegram
    const tgHead = document.querySelector("#view-telegram .page-header");
    if (tgHead && !document.getElementById("nfOpenStudioTgBtn")) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.id = "nfOpenStudioTgBtn";
      btn.className = "btn-orange";
      btn.onclick = () => window.openCardStudioModal();
      tgHead.appendChild(btn);
    }
    const stBtn = document.getElementById("nfOpenStudioTgBtn");
    if (stBtn) {
      const stLbl = tr("Студия открыток", "Tabriknoma studiyasi");
      if (stBtn.dataset.lbl !== stLbl) {
        stBtn.dataset.lbl = stLbl;
        stBtn.innerHTML = `${NF_ICONS.palette}<span>${esc(stLbl)}</span>`;
      }
    }

    // 2. Кнопка «Пульс QR-Опрос» в шапке Календаря
    const calHead = document.querySelector("#view-calendar .page-header");
    if (calHead && !document.getElementById("nfOpenPollCalBtn")) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.id = "nfOpenPollCalBtn";
      btn.className = "btn-orange";
      btn.onclick = () => window.openPulsePollModal();
      calHead.appendChild(btn);
    }
    const pollBtn = document.getElementById("nfOpenPollCalBtn");
    if (pollBtn) {
      const pollLbl = tr("QR-Опрос группы", "Guruh QR-sörovnomasi");
      if (pollBtn.dataset.lbl !== pollLbl) {
        pollBtn.dataset.lbl = pollLbl;
        pollBtn.innerHTML = `${NF_ICONS.qr}<span>${esc(pollLbl)}</span>`;
      }
    }

    // 3. Быстрые кнопки «Открытка» в виджете Дней рождения
    const bdayBox = document.getElementById("birthdaysWidgetContainer");
    if (bdayBox) {
      bdayBox.querySelectorAll(".bday-item, .bday-card").forEach(card => {
        if (card.querySelector(".nf-bday-card-btn")) return;
        const nameEl = card.querySelector(".bday-name, strong");
        if (!nameEl) return;
        const pName = nameEl.textContent.trim();
        const matched = getAllStudentsSafe().find(s => s && s.name === pName) || (getState().users || []).find(u => u && u.name === pName);
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "btn-export sm nf-bday-card-btn";
        btn.style.marginLeft = "6px";
        btn.innerHTML = `${NF_ICONS.palette}<span>${tr("Открытка", "Tabrik")}</span>`;
        btn.onclick = (e) => {
          e.stopPropagation();
          window.openCardStudioModal({
            preset: "birthday",
            name: pName,
            sub: matched ? (matched.group ? `${matched.group} • ${matched.course || ""} ${tr("курс", "kurs")}` : (matched.roleTitle || "SRIUTCH")) : "SRIUTCH",
            photo: matched ? (matched.photo || "") : ""
          });
        };
        card.appendChild(btn);
      });
    }
  }

  function installNewFeaturesHooks() {
    const origRenderSt = window.renderStudentsSection;
    if (typeof origRenderSt === "function" && !origRenderSt.__nfWrapped) {
      const w = function() {
        ensureUzMapSubtabButton();
        if (typeof activeStudentSubtab !== "undefined" && activeStudentSubtab === "uzmap") {
          const area = document.getElementById("studentsContentArea");
          if (area) renderUzbekistanMapWorkspace(area);
          return;
        }
        const res = origRenderSt.apply(this, arguments);
        ensureDormWizardButton();
        return res;
      };
      w.__nfWrapped = true;
      window.renderStudentsSection = w;
    }

    const origOpenStModal = window.openStudentModal;
    if (typeof origOpenStModal === "function" && !origOpenStModal.__nfWrapped) {
      const w = function() {
        const res = origOpenStModal.apply(this, arguments);
        setTimeout(ensureStudentModalBiographyButton, 20);
        return res;
      };
      w.__nfWrapped = true;
      window.openStudentModal = w;
    }

    const origAll = window.renderAllViews;
    if (typeof origAll === "function" && !origAll.__nfWrapped) {
      const w = function() {
        const res = origAll.apply(this, arguments);
        syncAllNewFeaturesUi();
        return res;
      };
      w.__nfWrapped = true;
      window.renderAllViews = w;
    }

    const origLang = window.setLanguage;
    if (typeof origLang === "function" && !origLang.__nfWrapped) {
      const w = function() {
        const res = origLang.apply(this, arguments);
        syncAllNewFeaturesUi();
        if (_shelf.open) renderUtilityShelfBody();
        return res;
      };
      w.__nfWrapped = true;
      window.setLanguage = w;
    }

    const origLogout = window.logout;
    if (typeof origLogout === "function" && !origLogout.__nfWrapped) {
      const w = function() {
        _shelf.open = false;
        stopPollLiveRefresh();
        document.getElementById("nfUtilityShelfTab")?.remove();
        document.getElementById("nfFloatingToolsBtn")?.classList.add("hidden");
        document.getElementById("nfMobileToolsBtn")?.classList.add("hidden");
        document.getElementById("nfMobileChatBtn")?.classList.add("hidden");
        document.getElementById("nfUtilityShelfDrawer")?.remove();
        _lastStickersSig = "";
        document.querySelectorAll(".nf-floating-sticker").forEach(el => el.remove());
        return origLogout.apply(this, arguments);
      };
      w.__nfWrapped = true;
      window.logout = w;
    }
  }

  let _nfMutating = false;

  function syncAllNewFeaturesUi() {
    if (_nfMutating) return;
    _nfMutating = true;
    try {
      syncAmbientClimateCanvases();
      ensureUtilityShelfUi();
      if (!getMe()) return;
      ensureUzMapSubtabButton();
      ensureDormWizardButton();
      ensureSectionActionButtons();
      renderFloatingStickersOnScreen(false);
      syncProfileClimateToggle();
    } finally {
      setTimeout(() => { _nfMutating = false; }, 0);
    }
  }

  ensureNewFeaturesStyles();
  installNewFeaturesHooks();
  syncAllNewFeaturesUi();

  if (typeof MutationObserver !== "undefined") {
    let obsT = null;
    const obs = new MutationObserver((mutations) => {
      if (_nfMutating) return;
      // Игнорируем любые мутации внутри самой панели утилит, стикеров и модалок нашего модуля
      const hasExternal = mutations.some(m => {
        const t = m.target;
        if (!t || !t.closest) return true;
        if (t.closest("#nfUtilityShelfDrawer, .nf-floating-sticker, #nfCardStudioModal, #nfPulsePollModal, #nfBioModal, #nfHousingWizardModal")) {
          return false;
        }
        return true;
      });
      if (!hasExternal || obsT) return;
      obsT = setTimeout(() => {
        obsT = null;
        syncAllNewFeaturesUi();
      }, 180);
    });
    obs.observe(document.body, { childList: true, subtree: true });
  }
})();
