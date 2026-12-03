// ==================== MYTUTORS DIGITAL TWIN (TTJ FLOORPLAN) & SOCIAL X-RAY GRAPH ====================
// Независимый модуль: js/portal-twin-xray.js
// Подключается в index.html сразу после <script src="js/portal-ops-tools.js"></script>

(function initPortalTwinAndXRayPack() {
  if (window.__portalTwinXRayLoaded) return;
  window.__portalTwinXRayLoaded = true;

  // ---------- 0. БЕЗОПАСНЫЕ ХЕЛПЕРЫ ----------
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

  function getTutorNameById(tid) {
    const st = getState();
    const u = (st.users || []).find(x => x && x.id === tid);
    return u ? (u.name || "—") : "—";
  }

  function getInitialsSafe(name) {
    const parts = String(name || "").trim().split(/\s+/).filter(Boolean);
    if (!parts.length) return "ST";
    return parts.slice(0, 2).map(p => p[0].toUpperCase()).join("");
  }

  function normAddrKey(raw) {
    return String(raw || "")
      .toLowerCase()
      .replace(/[.,;:#"'`‘’ʻʼ]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function getDormEntriesSafe(log) {
    if (!log) return [];
    if (typeof getDormLogEntries === "function") {
      try { return getDormLogEntries(log) || []; } catch (_) {}
    }
    return Array.isArray(log.entries) && log.entries.length ? log.entries : [log];
  }

  function getEntryPhotosSafe(ent) {
    if (!ent) return [];
    if (typeof getEntryAllPhotos === "function") {
      try { return getEntryAllPhotos(ent) || []; } catch (_) {}
    }
    const res = [];
    if (ent.photo) res.push(ent.photo);
    if (Array.isArray(ent.photos)) ent.photos.forEach(p => { if (p) res.push(p); });
    return [...new Set(res)];
  }

  function getStudentRiskSafe(s) {
    try {
      if (typeof computeStudentRisk === "function") return computeStudentRisk(s) || { level: "low", score: 0, reasons: [] };
    } catch (_) {}
    return { level: "low", score: 0, reasons: [] };
  }

  function getStudentVolunteerLabel(s) {
    if (!s) return "";
    if (typeof s.volunteer === "string") return s.volunteer.trim();
    if (Array.isArray(s.volunteers) && s.volunteers.length) return String(s.volunteers[0] || "").trim();
    return "";
  }

  function isStudentDebtorSafe(s) {
    if (!s) return false;
    const st = getState();
    const monDebt = (st.monitoring || []).some(m =>
      m && m.studentId === s.id && m.status === "active" &&
      (Number(m.debtAmount) > 0 || /долг|qarz/i.test(String(m.category || "")))
    );
    if (monDebt) return true;
    const dormDebt = (st.dormLogs || []).some(d => {
      if (!d) return false;
      return getDormEntriesSafe(d).some(e =>
        e && e.category === "Неуплата за жильё" &&
        (e.debtStudentId === s.id || (Array.isArray(e.targetStudentIds) && e.targetStudentIds.includes(s.id)))
      );
    });
    if (dormDebt) return true;
    if (s.contractDebt && Number(String(s.contractDebt).replace(/\D/g, "")) > 0) return true;
    return false;
  }

  const TX_ICONS = {
    floorplan: `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h18"/><path d="M5 21v-14l8 -4v18"/><path d="M19 21v-10l-6 -4"/><path d="M9 9v.01"/><path d="M9 12v.01"/><path d="M9 15v.01"/><path d="M9 18v.01"/></svg>`,
    xray: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 12m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/><path d="M5 6m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/><path d="M19 6m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/><path d="M5 18m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/><path d="M19 18m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/><path d="M6.7 7.3l3.6 3.4"/><path d="M17.3 7.3l-3.6 3.4"/><path d="M6.7 16.7l3.6 -3.4"/><path d="M17.3 16.7l-3.6 -3.4"/></svg>`,
    shield: `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3a12 12 0 0 0 8.5 3a12 12 0 0 1 -8.5 15a12 12 0 0 1 -8.5 -15a12 12 0 0 0 8.5 -3"/></svg>`,
    check: `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5l10 -10"/></svg>`,
    plus: `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5l0 14"/><path d="M5 12l14 0"/></svg>`,
    minus: `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l14 0"/></svg>`,
    fit: `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8v-2a2 2 0 0 1 2 -2h2"/><path d="M4 16v2a2 2 0 0 0 2 2h2"/><path d="M16 4h2a2 2 0 0 1 2 2v2"/><path d="M16 20h2a2 2 0 0 0 2 -2v-2"/></svg>`,
    camera: `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 7h1a2 2 0 0 0 2 -2a1 1 0 0 1 1 -1h6a1 1 0 0 1 1 1a2 2 0 0 0 2 2h1a2 2 0 0 1 2 2v9a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-9a2 2 0 0 1 2 -2"/><path d="M9 13a3 3 0 1 0 6 0a3 3 0 0 0 -6 0"/></svg>`,
    clipboard: `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5h-2a2 2 0 0 0 -2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-12a2 2 0 0 0 -2 -2h-2"/><path d="M9 3m0 2a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2v0a2 2 0 0 1 -2 2h-2a2 2 0 0 1 -2 -2z"/><path d="M9 12h6"/><path d="M9 16h4"/></svg>`,
    search: `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M10 10m-7 0a7 7 0 1 0 14 0a7 7 0 1 0 -14 0"/><path d="M21 21l-6 -6"/></svg>`,
    close: `<svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6l-12 12"/><path d="M6 6l12 12"/></svg>`,
    download: `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2 -2v-2"/><path d="M7 11l5 5l5 -5"/><path d="M12 4l0 12"/></svg>`,
    expand: `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 4l4 0l0 4"/><path d="M14 10l6 -6"/><path d="M8 20l-4 0l0 -4"/><path d="M4 20l6 -6"/></svg>`,
    star: `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 17.75l-6.172 3.245l1.179 -6.873l-5 -4.867l6.9 -1l3.086 -6.253l3.086 6.253l6.9 1l-5 4.867l1.179 6.873z"/></svg>`,
    user: `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 7a4 4 0 1 0 8 0a4 4 0 0 0 -8 0"/><path d="M6 21v-2a4 4 0 0 1 4 -4h4a4 4 0 0 1 4 4v2"/></svg>`
  };

  // ---------- 1. СТИЛИ МОДУЛЯ ----------
  function ensureTwinXRayStyles() {
    if (document.getElementById("portalTwinXRayStyles")) return;
    const st = document.createElement("style");
    st.id = "portalTwinXRayStyles";
    st.textContent = `
      /* ===== ЦИФРОВОЙ ДВОЙНИК ТТЖ (ВЕКТОРНЫЙ ПЛАН ЭТАЖЕЙ) ===== */
      .ttj-twin-shell {
        display: flex;
        flex-direction: column;
        gap: 14px;
      }
      .ttj-twin-toolbar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex-wrap: wrap;
        gap: 10px;
        padding: 12px 14px;
        border-radius: 16px;
        background: var(--surface);
        border: 1px solid var(--border);
      }
      .ttj-filter-chips {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 6px;
      }
      .ttj-chip {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        height: 31px;
        padding: 0 11px;
        border-radius: 999px;
        border: 1px solid var(--border);
        background: var(--surface-alt);
        color: var(--text-muted);
        font-family: inherit;
        font-size: 12px;
        font-weight: 700;
        cursor: pointer;
        transition: all 0.15s ease;
      }
      .ttj-chip:hover {
        border-color: var(--accent, #ff6b3d);
        color: var(--text);
      }
      .ttj-chip.active {
        background: rgba(var(--accent-rgb, 255, 107, 61), 0.13);
        border-color: var(--accent, #ff6b3d);
        color: var(--accent, #ff6b3d);
      }
      .ttj-dot {
        width: 9px;
        height: 9px;
        border-radius: 50%;
        flex-shrink: 0;
      }
      .ttj-twin-layout {
        display: grid;
        grid-template-columns: 164px minmax(0, 1fr);
        gap: 14px;
        align-items: start;
      }
      @media (max-width: 900px) {
        .ttj-twin-layout { grid-template-columns: 1fr; }
      }
      .ttj-floor-rail {
        display: flex;
        flex-direction: column;
        gap: 6px;
        padding: 10px;
        border-radius: 16px;
        background: var(--surface);
        border: 1px solid var(--border);
      }
      @media (max-width: 900px) {
        .ttj-floor-rail { flex-direction: row; overflow-x: auto; }
      }
      .ttj-floor-btn {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        padding: 9px 11px;
        border-radius: 12px;
        border: 1px solid transparent;
        background: var(--surface-alt);
        color: var(--text);
        font-family: inherit;
        font-size: 12.5px;
        font-weight: 700;
        cursor: pointer;
        white-space: nowrap;
        transition: all 0.16s ease;
      }
      .ttj-floor-btn:hover {
        border-color: rgba(var(--accent-rgb, 255, 107, 61), 0.45);
      }
      .ttj-floor-btn.active {
        background: var(--accent, #ff6b3d);
        color: #ffffff;
        box-shadow: 0 6px 16px rgba(var(--accent-rgb, 255, 107, 61), 0.28);
      }
      .ttj-floor-badges {
        display: inline-flex;
        align-items: center;
        gap: 4px;
      }
      .ttj-mini-pill {
        min-width: 19px;
        height: 19px;
        padding: 0 5px;
        border-radius: 999px;
        font-size: 10.5px;
        font-weight: 800;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        background: rgba(15, 23, 42, 0.08);
        color: inherit;
      }
      body.dark .ttj-mini-pill {
        background: rgba(255, 255, 255, 0.12);
      }
      .ttj-mini-pill.red {
        background: #ef4444;
        color: #ffffff;
      }
      .ttj-floor-btn.active .ttj-mini-pill:not(.red) {
        background: rgba(255, 255, 255, 0.22);
        color: #ffffff;
      }

      .ttj-blueprint-card {
        position: relative;
        padding: 16px;
        border-radius: 18px;
        background: var(--surface);
        border: 1px solid var(--border);
        overflow: hidden;
      }
      .ttj-blueprint-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        flex-wrap: wrap;
        margin-bottom: 12px;
      }
      .ttj-blueprint-stage {
        position: relative;
        width: 100%;
        overflow-x: auto;
        padding: 12px;
        border-radius: 14px;
        background-color: var(--surface-alt);
        background-image:
          linear-gradient(to right, rgba(148, 163, 184, 0.12) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(148, 163, 184, 0.12) 1px, transparent 1px);
        background-size: 22px 22px;
        border: 1px solid var(--border);
      }
      body.dark .ttj-blueprint-stage {
        background-color: #111622;
        background-image:
          linear-gradient(to right, rgba(148, 163, 184, 0.08) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(148, 163, 184, 0.08) 1px, transparent 1px);
      }
      .ttj-svg-room {
        cursor: pointer;
        transition: opacity 0.2s ease, transform 0.16s ease;
      }
      .ttj-svg-room:hover .ttj-room-rect {
        filter: brightness(1.06);
        stroke-width: 2.6;
      }
      .ttj-svg-room.dimmed {
        opacity: 0.18;
      }
      .ttj-svg-room.highlighted .ttj-room-rect {
        stroke: var(--accent, #ff6b3d) !important;
        stroke-width: 3.2 !important;
      }
      @keyframes ttjRedPulse {
        0%, 100% { opacity: 0.72; }
        50% { opacity: 0.2; }
      }
      .ttj-pulse-ring {
        animation: ttjRedPulse 1.9s ease-in-out infinite;
        pointer-events: none;
      }
      .ttj-hover-tip {
        position: fixed;
        z-index: 1620;
        pointer-events: none;
        padding: 9px 12px;
        border-radius: 12px;
        background: rgba(15, 23, 42, 0.94);
        color: #f8fafc;
        font-size: 12px;
        line-height: 1.4;
        box-shadow: 0 12px 28px rgba(0, 0, 0, 0.35);
        max-width: 260px;
      }
      .ttj-hover-tip.hidden { display: none !important; }

      /* Паспорт комнаты (модалка) */
      #ttjRoomPassportModal .modal-box {
        max-width: 780px;
      }
      .ttj-pass-status-bar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex-wrap: wrap;
        gap: 10px;
        padding: 12px 14px;
        border-radius: 14px;
        background: var(--surface-alt);
        border: 1px solid var(--border);
        margin-bottom: 14px;
      }
      .ttj-status-pill {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 4px 10px;
        border-radius: 999px;
        font-size: 11.5px;
        font-weight: 800;
      }
      .ttj-status-pill.green { background: rgba(16, 185, 129, 0.15); color: #059669; }
      .ttj-status-pill.amber { background: rgba(245, 158, 11, 0.16); color: #d97706; }
      .ttj-status-pill.red   { background: rgba(239, 68, 68, 0.15); color: #dc2626; }
      .ttj-status-pill.blue  { background: rgba(37, 99, 235, 0.15); color: #2563eb; }
      body.dark .ttj-status-pill.green { color: #34d399; }
      body.dark .ttj-status-pill.amber { color: #fbbf24; }
      body.dark .ttj-status-pill.red   { color: #f87171; }
      body.dark .ttj-status-pill.blue  { color: #60a5fa; }

      .ttj-quick-act-box {
        padding: 13px 14px;
        border-radius: 14px;
        background: rgba(var(--accent-rgb, 255, 107, 61), 0.06);
        border: 1px solid rgba(var(--accent-rgb, 255, 107, 61), 0.25);
        margin-bottom: 14px;
        display: flex;
        flex-direction: column;
        gap: 10px;
      }
      .ttj-quick-act-box.hidden { display: none !important; }
      .ttj-cat-pills {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
      }
      .ttj-res-grid {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 9px;
        margin-bottom: 14px;
      }
      @media (max-width: 640px) {
        .ttj-res-grid { grid-template-columns: 1fr; }
      }
      .ttj-res-card {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 10px 11px;
        border-radius: 13px;
        background: var(--surface-alt);
        border: 1px solid var(--border);
        transition: border-color 0.15s ease;
      }
      .ttj-res-card:hover {
        border-color: var(--accent, #ff6b3d);
      }
      .ttj-res-av {
        width: 40px;
        height: 40px;
        border-radius: 11px;
        background: rgba(var(--accent-rgb, 255, 107, 61), 0.14);
        color: var(--accent, #ff6b3d);
        font-size: 13px;
        font-weight: 800;
        display: flex;
        align-items: center;
        justify-content: center;
        overflow: hidden;
        flex-shrink: 0;
        cursor: pointer;
      }
      .ttj-res-av img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
      }
      .ttj-photos-strip {
        display: flex;
        align-items: center;
        gap: 8px;
        overflow-x: auto;
        padding-bottom: 4px;
        margin-bottom: 12px;
      }
      .ttj-photo-thumb {
        width: 104px;
        height: 76px;
        border-radius: 10px;
        object-fit: cover;
        border: 1px solid var(--border);
        cursor: pointer;
        flex-shrink: 0;
        transition: transform 0.15s ease;
      }
      .ttj-photo-thumb:hover { transform: scale(1.04); }

      /* ===== СОЦИАЛЬНЫЙ РЕНТГЕН (FORCE-DIRECTED CANVAS GRAPH) ===== */
      .xray-shell {
        display: flex;
        flex-direction: column;
        gap: 12px;
      }
      .xray-shell.is-fullscreen {
        position: fixed;
        inset: 0;
        z-index: 1950;
        background: var(--bg, #f8fafc);
        padding: 14px;
        overflow: hidden;
      }
      body.dark .xray-shell.is-fullscreen {
        background: #0f131c;
      }
      .xray-toolbar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex-wrap: wrap;
        gap: 10px;
        padding: 11px 14px;
        border-radius: 16px;
        background: var(--surface);
        border: 1px solid var(--border);
      }
      .xray-search-wrap {
        position: relative;
        width: 220px;
        max-width: 100%;
      }
      .xray-search-wrap > svg {
        position: absolute;
        left: 10px;
        top: 50%;
        transform: translateY(-50%);
        color: var(--text-muted);
        pointer-events: none;
      }
      .xray-search-inp {
        width: 100%;
        height: 34px;
        padding: 0 10px 0 32px;
        border-radius: 10px;
        border: 1px solid var(--border);
        background: var(--surface-alt);
        color: var(--text);
        font-family: inherit;
        font-size: 12.5px;
        outline: none;
        box-sizing: border-box;
      }
      .xray-search-inp:focus {
        border-color: var(--accent, #ff6b3d);
        background: var(--surface);
      }
      .xray-workspace {
        display: grid;
        grid-template-columns: minmax(0, 1fr) 320px;
        gap: 12px;
        align-items: stretch;
      }
      .xray-shell.is-fullscreen .xray-workspace {
        flex: 1;
        min-height: 0;
      }
      @media (max-width: 1040px) {
        .xray-workspace { grid-template-columns: 1fr; }
      }
      .xray-canvas-card {
        position: relative;
        min-height: 560px;
        height: 68vh;
        border-radius: 18px;
        background: var(--surface);
        border: 1px solid var(--border);
        overflow: hidden;
      }
      .xray-shell.is-fullscreen .xray-canvas-card {
        height: 100%;
        min-height: 0;
      }
      .xray-canvas {
        width: 100%;
        height: 100%;
        display: block;
        cursor: grab;
        touch-action: none;
      }
      .xray-canvas.is-grabbing { cursor: grabbing; }
      .xray-canvas-controls {
        position: absolute;
        right: 12px;
        bottom: 12px;
        display: flex;
        align-items: center;
        gap: 5px;
        padding: 4px;
        border-radius: 12px;
        background: rgba(255, 255, 255, 0.9);
        backdrop-filter: blur(10px);
        -webkit-backdrop-filter: blur(10px);
        border: 1px solid var(--border);
      }
      body.dark .xray-canvas-controls {
        background: rgba(20, 24, 34, 0.9);
      }
      .xray-ctrl-btn {
        width: 30px;
        height: 30px;
        border-radius: 8px;
        border: none;
        background: transparent;
        color: var(--text);
        display: inline-flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        transition: all 0.14s ease;
      }
      .xray-ctrl-btn:hover {
        background: rgba(var(--accent-rgb, 255, 107, 61), 0.14);
        color: var(--accent, #ff6b3d);
      }
      .xray-stats-badge {
        position: absolute;
        left: 12px;
        top: 12px;
        padding: 6px 11px;
        border-radius: 999px;
        background: rgba(255, 255, 255, 0.88);
        backdrop-filter: blur(10px);
        -webkit-backdrop-filter: blur(10px);
        border: 1px solid var(--border);
        font-size: 11.5px;
        font-weight: 700;
        color: var(--text-muted);
        pointer-events: none;
      }
      body.dark .xray-stats-badge {
        background: rgba(20, 24, 34, 0.88);
      }
      .xray-side-panel {
        border-radius: 18px;
        background: var(--surface);
        border: 1px solid var(--border);
        padding: 14px;
        display: flex;
        flex-direction: column;
        gap: 11px;
        max-height: 68vh;
        overflow-y: auto;
      }
      .xray-shell.is-fullscreen .xray-side-panel {
        max-height: 100%;
      }
      .xray-leader-row {
        display: flex;
        align-items: center;
        gap: 9px;
        padding: 8px 9px;
        border-radius: 12px;
        background: var(--surface-alt);
        border: 1px solid var(--border);
        cursor: pointer;
        transition: border-color 0.14s ease, transform 0.12s ease;
      }
      .xray-leader-row:hover {
        border-color: var(--accent, #ff6b3d);
        transform: translateX(2px);
      }
      .xray-metric-grid {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 7px;
      }
      .xray-metric-box {
        padding: 9px 10px;
        border-radius: 12px;
        background: var(--surface-alt);
        border: 1px solid var(--border);
      }
      .xray-metric-val {
        font-size: 18px;
        font-weight: 800;
        color: var(--text);
        line-height: 1.1;
      }
      .xray-metric-lbl {
        font-size: 10.5px;
        color: var(--text-muted);
        margin-top: 3px;
        font-weight: 600;
      }
      .xray-neighbor-item {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        padding: 7px 9px;
        border-radius: 10px;
        background: var(--surface-alt);
        border: 1px solid transparent;
        cursor: pointer;
        font-size: 12px;
        transition: border-color 0.14s ease;
      }
      .xray-neighbor-item:hover {
        border-color: var(--accent, #ff6b3d);
      }
    `;
    document.head.appendChild(st);
  }

  // ============================================================================================
  // БЛОК 1. ЦИФРОВОЙ ДВОЙНИК ТТЖ (ИНТЕРАКТИВНЫЙ ВЕКТОРНЫЙ ПЛАН ЭТАЖЕЙ ОБЩЕЖИТИЯ)
  // ============================================================================================
  const _twin = {
    active: false,
    selectedFloor: "all",
    statusFilter: "all", // "all" | "green" | "amber" | "red" | "qalqon"
    highlightRoom: "",
    passportRoom: "",
    quickActOpen: false,
    quickActCat: "Санитарно-гигиеническая ситуация",
    quickActPhoto: ""
  };

  const TWIN_PROBLEM_CATS = new Set([
    "Коммунальные проблемы",
    "Проблема с конкретными жильцами",
    "Неуплата за жильё",
    "Конфликт с...",
    "Запрос о переселении"
  ]);

  function detectFloorKey(roomNum) {
    const clean = String(roomNum || "").trim();
    const digits = clean.replace(/\D/g, "");
    if (digits.length >= 3) return digits[0];
    if (digits.length === 2) return "1";
    return "other";
  }

  function formatFloorLabel(fk) {
    if (fk === "other") return tr("Прочие", "Boşqa");
    return `${fk} ${tr("этаж", "qavat")}`;
  }

  function computeTwinRoomStatus(roomNum, scopedStudents) {
    const rStr = String(roomNum || "").trim();
    const st = getState();
    const allResidents = getAllStudentsSafe().filter(s => s && s.housingType === "dorm" && String(s.room || "").trim() === rStr);
    const residents = allResidents.length ? allResidents : (scopedStudents || []);
    const resIds = new Set(residents.map(s => s.id));

    const logs = (st.dormLogs || []).filter(d => d && String(d.room || "").trim() === rStr);
    const entries = [];
    logs.forEach(d => {
      getDormEntriesSafe(d).forEach(e => entries.push({ ...e, _logId: d.id }));
    });
    entries.sort((a, b) => String(b.date || "").localeCompare(String(a.date || "")));

    const lastEntry = entries[0] || null;
    const lastDate = lastEntry ? String(lastEntry.date || "").slice(0, 10) : "";
    const isGood = logs.some(d => d && d.isGood === true);

    let daysSince = null;
    if (lastDate) {
      const ms = Date.parse(lastDate);
      if (!isNaN(ms)) daysSince = Math.max(0, Math.floor((Date.now() - ms) / 86400000));
    }

    const activeMons = (st.monitoring || []).filter(m => m && m.status === "active" && resIds.has(m.studentId));
    const hasDebt = residents.some(isStudentDebtorSafe);
    const hasConflictOrProblem = Boolean(lastEntry && TWIN_PROBLEM_CATS.has(lastEntry.category));
    const qalqonCount = residents.filter(s => s && s.isQalqon === true).length;

    const photos = [];
    entries.forEach(e => {
      getEntryPhotosSafe(e).forEach(p => {
        if (!photos.some(x => x.src === p)) {
          photos.push({ src: p, date: e.date || "", category: e.category || "", notes: e.notes || "" });
        }
      });
    });

    const reasons = [];
    if (activeMons.length) reasons.push(`${tr("Мониторинг", "Monitoring")}: ${activeMons.length}`);
    if (hasConflictOrProblem) reasons.push(lastEntry.category);
    if (hasDebt) reasons.push(tr("Долг", "Qarz"));

    let status = "green";
    if (activeMons.length || hasConflictOrProblem || hasDebt) {
      status = "red";
    } else if (!isGood && (daysSince === null || daysSince > 14)) {
      status = "amber";
    }

    return {
      room: rStr,
      floor: detectFloorKey(rStr),
      residents,
      scopedCount: (scopedStudents || []).length,
      status,
      isGood,
      daysSince,
      lastDate,
      lastEntry,
      entries,
      photos,
      qalqonCount,
      activeMons,
      hasDebt,
      reasons
    };
  }

  function buildTwinFloorsData(scopedDormList) {
    const byRoom = new Map();
    (scopedDormList || []).forEach(s => {
      const r = String(s.room || "").trim();
      if (!r) return;
      if (!byRoom.has(r)) byRoom.set(r, []);
      byRoom.get(r).push(s);
    });

    const rooms = [...byRoom.entries()]
      .map(([rNum, arr]) => computeTwinRoomStatus(rNum, arr))
      .sort((a, b) => a.room.localeCompare(b.room, undefined, { numeric: true }));

    const floorMap = new Map();
    rooms.forEach(rm => {
      if (!floorMap.has(rm.floor)) floorMap.set(rm.floor, []);
      floorMap.get(rm.floor).push(rm);
    });

    const floors = [...floorMap.entries()].sort((a, b) => {
      if (a[0] === "other") return 1;
      if (b[0] === "other") return -1;
      return a[0].localeCompare(b[0], undefined, { numeric: true });
    });

    return { rooms, floors };
  }

  function buildFloorBlueprintSvg(floorKey, floorRooms) {
    const isDark = document.body.classList.contains("dark");
    const topWing = [];
    const bottomWing = [];

    floorRooms.forEach((rm, idx) => {
      const numVal = parseInt(rm.room.replace(/\D/g, ""), 10);
      if (!isNaN(numVal)) {
        if (numVal % 2 === 1) topWing.push(rm);
        else bottomWing.push(rm);
      } else {
        if (idx % 2 === 0) topWing.push(rm);
        else bottomWing.push(rm);
      }
    });

    // Балансируем крылья, если все комнаты оказались чётными/нечётными
    if (topWing.length === 0 && bottomWing.length > 1) {
      const half = Math.ceil(bottomWing.length / 2);
      topWing.push(...bottomWing.splice(0, half));
    } else if (bottomWing.length === 0 && topWing.length > 1) {
      const half = Math.floor(topWing.length / 2);
      bottomWing.push(...topWing.splice(topWing.length - half));
    }

    const cols = Math.max(topWing.length, bottomWing.length, 4);
    const roomW = 104;
    const roomH = 82;
    const gapX = 10;
    const stairW = 54;
    const padX = 18;
    const padY = 18;
    const corridorH = 54;

    const innerW = cols * roomW + (cols - 1) * gapX;
    const totalW = padX * 2 + stairW * 2 + innerW + 24;
    const totalH = padY * 2 + roomH * 2 + corridorH;

    const wingStartX = padX + stairW + 12;
    const topY = padY;
    const corrY = padY + roomH;
    const botY = corrY + corridorH;

    const palette = {
      green: {
        fill: isDark ? "rgba(16,185,129,0.20)" : "rgba(16,185,129,0.14)",
        stroke: "#10b981",
        text: isDark ? "#a7f3d0" : "#065f46"
      },
      amber: {
        fill: isDark ? "rgba(245,158,11,0.20)" : "rgba(245,158,11,0.15)",
        stroke: "#f59e0b",
        text: isDark ? "#fde68a" : "#92400e"
      },
      red: {
        fill: isDark ? "rgba(239,68,68,0.24)" : "rgba(239,68,68,0.15)",
        stroke: "#ef4444",
        text: isDark ? "#fecaca" : "#991b1b"
      }
    };

    const wallStroke = isDark ? "rgba(148,163,184,0.34)" : "rgba(15,23,42,0.2)";
    const corrFill = isDark ? "rgba(30,41,59,0.65)" : "rgba(241,245,249,0.92)";
    const labelColor = isDark ? "#94a3b8" : "#64748b";

    const renderRoomSvg = (rm, x, y, isTop) => {
      const col = palette[rm.status] || palette.green;
      const matchesFilter =
        _twin.statusFilter === "all" ||
        (_twin.statusFilter === "qalqon" ? rm.qalqonCount > 0 : rm.status === _twin.statusFilter);
      const isHi = _twin.highlightRoom && _twin.highlightRoom === rm.room;
      const cls = `ttj-svg-room ${matchesFilter ? "" : "dimmed"} ${isHi ? "highlighted" : ""}`;

      // Индикаторы кроватей / жильцов (до 6 точек)
      const dotsCount = Math.min(rm.residents.length, 6);
      const dotsHtml = Array.from({ length: dotsCount }).map((_, i) => {
        const dx = x + 14 + i * 13;
        const dy = y + roomH - 14;
        return `<circle cx="${dx}" cy="${dy}" r="3.6" fill="${col.stroke}" opacity="0.88"/>`;
      }).join("");

      const doorY = isTop ? (y + roomH) : y;
      const doorArc = isTop
        ? `<path d="M ${x + roomW / 2 - 9} ${doorY} A 9 9 0 0 1 ${x + roomW / 2 + 9} ${doorY}" fill="none" stroke="${col.stroke}" stroke-width="1.4" opacity="0.55"/>`
        : `<path d="M ${x + roomW / 2 - 9} ${doorY} A 9 9 0 0 0 ${x + roomW / 2 + 9} ${doorY}" fill="none" stroke="${col.stroke}" stroke-width="1.4" opacity="0.55"/>`;

      const pulseSvg = rm.status === "red"
        ? `<rect class="ttj-pulse-ring" x="${x - 3}" y="${y - 3}" width="${roomW + 6}" height="${roomH + 6}" rx="12" fill="none" stroke="#ef4444" stroke-width="2"/>`
        : "";

      const qalqonSvg = rm.qalqonCount > 0
        ? `
          <g transform="translate(${x + roomW - 22}, ${y + 6})">
            <rect width="16" height="16" rx="5" fill="#2563eb"/>
            <path d="M8 3.2 L12.2 4.8 V7.7 C12.2 10.3 10.4 12.2 8 13 C5.6 12.2 3.8 10.3 3.8 7.7 V4.8 Z" fill="#ffffff"/>
          </g>
        `
        : "";

      const subLabel = rm.daysSince === null
        ? (rm.isGood ? tr("Порядок", "Tartibda") : tr("Нет акта", "Akt yöq"))
        : `${rm.daysSince} ${tr("дн.", "kun")}`;

      return `
        <g class="${cls}" data-twin-room="${esc(rm.room)}">
          ${pulseSvg}
          <rect class="ttj-room-rect" x="${x}" y="${y}" width="${roomW}" height="${roomH}" rx="10" fill="${col.fill}" stroke="${col.stroke}" stroke-width="1.8"/>
          ${doorArc}
          <text x="${x + 11}" y="${y + 24}" font-family="Onest, system-ui, sans-serif" font-size="15" font-weight="800" fill="${col.text}">${esc(rm.room)}</text>
          <text x="${x + 11}" y="${y + 42}" font-family="Onest, system-ui, sans-serif" font-size="10.5" font-weight="700" fill="${labelColor}">${rm.residents.length} ${tr("чел.", "nafar")} • ${esc(subLabel)}</text>
          ${dotsHtml}
          ${qalqonSvg}
        </g>
      `;
    };

    const renderStair = (sx, label) => {
      const steps = [0, 1, 2, 3, 4, 5].map(i =>
        `<line x1="${sx + 8}" y1="${corrY - 18 + i * 14}" x2="${sx + stairW - 8}" y2="${corrY - 18 + i * 14}" stroke="${wallStroke}" stroke-width="1.4"/>`
      ).join("");
      return `
        <g>
          <rect x="${sx}" y="${topY + 24}" width="${stairW}" height="${totalH - padY * 2 - 48}" rx="10" fill="${corrFill}" stroke="${wallStroke}" stroke-width="1.5" stroke-dasharray="4 3"/>
          ${steps}
          <text x="${sx + stairW / 2}" y="${topY + 42}" text-anchor="middle" font-family="Onest, system-ui, sans-serif" font-size="9.5" font-weight="800" fill="${labelColor}">${esc(label)}</text>
        </g>
      `;
    };

    const topHtml = topWing.map((rm, i) => renderRoomSvg(rm, wingStartX + i * (roomW + gapX), topY, true)).join("");
    const botHtml = bottomWing.map((rm, i) => renderRoomSvg(rm, wingStartX + i * (roomW + gapX), botY, false)).join("");

    return `
      <svg viewBox="0 0 ${totalW} ${totalH}" width="100%" style="min-width:${Math.min(totalW, 680)}px; max-height:320px; display:block;" xmlns="http://www.w3.org/2000/svg">
        <rect x="4" y="4" width="${totalW - 8}" height="${totalH - 8}" rx="16" fill="none" stroke="${wallStroke}" stroke-width="2"/>
        ${renderStair(padX, tr("ЛЕСТН.", "ZINA"))}
        ${renderStair(totalW - padX - stairW, tr("ЛЕСТН.", "ZINA"))}
        <rect x="${wingStartX - 4}" y="${corrY + 6}" width="${innerW + 8}" height="${corridorH - 12}" rx="9" fill="${corrFill}" stroke="${wallStroke}" stroke-width="1.2" stroke-dasharray="6 4"/>
        <text x="${wingStartX + innerW / 2}" y="${corrY + corridorH / 2 + 4}" text-anchor="middle" font-family="Onest, system-ui, sans-serif" font-size="11" font-weight="800" letter-spacing="2.4" fill="${labelColor}">${esc(formatFloorLabel(floorKey).toUpperCase())} • ${tr("КОРИДОР", "KORIDOR")}</text>
        ${topHtml}
        ${botHtml}
      </svg>
    `;
  }

  function ensureTwinHoverTip() {
    let tip = document.getElementById("ttjHoverTip");
    if (!tip) {
      tip = document.createElement("div");
      tip.id = "ttjHoverTip";
      tip.className = "ttj-hover-tip hidden";
      document.body.appendChild(tip);
    }
    return tip;
  }

  function renderDormDigitalTwinSection(list, containerEl) {
    const { rooms, floors } = buildTwinFloorsData(list);
    if (!rooms.length) {
      containerEl.innerHTML = `<div class="empty-state">${tr("В общежитии пока нет комнат с назначенными студентами.", "Yotoqxonada xonasi kiritilgan talabalar topilmadi.")}</div>`;
      return;
    }

    // Если активный этаж исчез после фильтра — переключаемся на первый доступный
    if (_twin.selectedFloor !== "all" && !floors.some(([fk]) => fk === _twin.selectedFloor)) {
      _twin.selectedFloor = floors[0][0];
    }
    if (_twin.selectedFloor === "all" && floors.length > 0 && !_twin._userChoseAll) {
      _twin.selectedFloor = floors[0][0];
    }

    const cntGreen = rooms.filter(r => r.status === "green").length;
    const cntAmber = rooms.filter(r => r.status === "amber").length;
    const cntRed = rooms.filter(r => r.status === "red").length;
    const cntQalqon = rooms.filter(r => r.qalqonCount > 0).length;

    const visibleFloors = _twin.selectedFloor === "all"
      ? floors
      : floors.filter(([fk]) => fk === _twin.selectedFloor);

    const floorRailHtml = `
      <aside class="ttj-floor-rail">
        <button type="button" class="ttj-floor-btn ${_twin.selectedFloor === "all" ? "active" : ""}" data-twin-floor="all">
          <span>${tr("Все этажи", "Barça qavatlar")}</span>
          <span class="ttj-mini-pill">${rooms.length}</span>
        </button>
        ${floors.map(([fk, fRooms]) => {
          const rCnt = fRooms.filter(x => x.status === "red").length;
          return `
            <button type="button" class="ttj-floor-btn ${_twin.selectedFloor === fk ? "active" : ""}" data-twin-floor="${esc(fk)}">
              <span>${esc(formatFloorLabel(fk))}</span>
              <span class="ttj-floor-badges">
                ${rCnt ? `<span class="ttj-mini-pill red">${rCnt}</span>` : ""}
                <span class="ttj-mini-pill">${fRooms.length}</span>
              </span>
            </button>
          `;
        }).join("")}
      </aside>
    `;

    const blueprintsHtml = visibleFloors.map(([fk, fRooms]) => `
      <div class="ttj-blueprint-card">
        <div class="ttj-blueprint-head">
          <div>
            <strong style="font-size:14.5px; color:var(--text);">${esc(formatFloorLabel(fk))}</strong>
            <span class="st-meta" style="margin-left:8px;">${fRooms.length} ${tr("комн.", "xona")} • ${fRooms.reduce((a, r) => a + r.residents.length, 0)} ${tr("жильцов", "yaşovçi")}</span>
          </div>
          <span class="st-meta">${tr("Кликните по комнате для открытия паспорта и быстрого акта", "Pasport va tezkor akt uçun xonani bosing")}</span>
        </div>
        <div class="ttj-blueprint-stage">
          ${buildFloorBlueprintSvg(fk, fRooms)}
        </div>
      </div>
    `).join("");

    containerEl.innerHTML = `
      <div class="ttj-twin-shell">
        <div class="ttj-twin-toolbar">
          <div class="ttj-filter-chips">
            <button type="button" class="ttj-chip ${_twin.statusFilter === "all" ? "active" : ""}" data-twin-flt="all">
              <span>${tr("Все комнаты", "Barça xonalar")} (${rooms.length})</span>
            </button>
            <button type="button" class="ttj-chip ${_twin.statusFilter === "green" ? "active" : ""}" data-twin-flt="green">
              <span class="ttj-dot" style="background:#10b981;"></span>
              <span>${tr("Порядок", "Tartibda")} (${cntGreen})</span>
            </button>
            <button type="button" class="ttj-chip ${_twin.statusFilter === "amber" ? "active" : ""}" data-twin-flt="amber">
              <span class="ttj-dot" style="background:#f59e0b;"></span>
              <span>${tr(">14 дн. без обхода", ">14 kun tekşirilmagan")} (${cntAmber})</span>
            </button>
            <button type="button" class="ttj-chip ${_twin.statusFilter === "red" ? "active" : ""}" data-twin-flt="red">
              <span class="ttj-dot" style="background:#ef4444;"></span>
              <span>${tr("Мониторинг / Риск", "Monitoring / Xavf")} (${cntRed})</span>
            </button>
            <button type="button" class="ttj-chip ${_twin.statusFilter === "qalqon" ? "active" : ""}" data-twin-flt="qalqon">
              <span style="color:#2563eb; display:inline-flex;">${TX_ICONS.shield}</span>
              <span>Qalqon (${cntQalqon})</span>
            </button>
          </div>
        </div>

        <div class="ttj-twin-layout">
          ${floorRailHtml}
          <div style="display:flex; flex-direction:column; gap:14px; min-width:0;">
            ${blueprintsHtml}
          </div>
        </div>
      </div>
    `;

    // События переключения этажей и фильтров
    containerEl.querySelectorAll("[data-twin-floor]").forEach(btn => {
      btn.addEventListener("click", () => {
        _twin.selectedFloor = btn.dataset.twinFloor;
        _twin._userChoseAll = (_twin.selectedFloor === "all");
        renderDormDigitalTwinSection(list, containerEl);
      });
    });

    containerEl.querySelectorAll("[data-twin-flt]").forEach(btn => {
      btn.addEventListener("click", () => {
        _twin.statusFilter = btn.dataset.twinFlt;
        renderDormDigitalTwinSection(list, containerEl);
      });
    });

    // События наведения и клика по комнатам SVG
    const roomLookup = new Map(rooms.map(r => [r.room, r]));
    const tip = ensureTwinHoverTip();

    containerEl.querySelectorAll(".ttj-svg-room[data-twin-room]").forEach(g => {
      const rKey = g.getAttribute("data-twin-room");
      const meta = roomLookup.get(rKey);
      if (!meta) return;

      g.addEventListener("mouseenter", (e) => {
        const stTxt = meta.status === "red"
          ? tr("Требует внимания", "E’tibor talab etadi")
          : (meta.status === "amber" ? tr("Нужен плановый обход", "Rejali obxod kerak") : tr("Порядок", "Tartibda"));
        tip.innerHTML = `
          <div style="font-weight:800; margin-bottom:2px;">${tr("Комната №", "Xona №")}${esc(meta.room)} • ${esc(stTxt)}</div>
          <div>${tr("Жильцов", "Yaşovçilar")}: <strong>${meta.residents.length}</strong>${meta.qalqonCount ? ` • Qalqon: <strong>${meta.qalqonCount}</strong>` : ""}</div>
          <div>${tr("Последний визит", "Oxirgi taşrif")}: ${meta.lastDate || tr("нет данных", "ma’lumot yöq")}</div>
          ${meta.reasons.length ? `<div style="color:#fca5a5; margin-top:2px;">${esc(meta.reasons.join(" • "))}</div>` : ""}
        `;
        tip.classList.remove("hidden");
        positionTip(tip, e.clientX, e.clientY);
      });
      g.addEventListener("mousemove", (e) => positionTip(tip, e.clientX, e.clientY));
      g.addEventListener("mouseleave", () => tip.classList.add("hidden"));
      g.addEventListener("click", () => {
        tip.classList.add("hidden");
        openRoomPassportModal(meta.room);
      });
    });
  }

  function positionTip(tip, x, y) {
    const pad = 14;
    const tw = tip.offsetWidth || 220;
    const th = tip.offsetHeight || 80;
    let left = x + 14;
    let top = y + 14;
    if (left + tw + pad > window.innerWidth) left = Math.max(pad, x - tw - 14);
    if (top + th + pad > window.innerHeight) top = Math.max(pad, y - th - 14);
    tip.style.left = `${left}px`;
    tip.style.top = `${top}px`;
  }

  // ---------- ПАСПОРТ КОМНАТЫ + БЫСТРЫЙ АКТ ----------
  function openRoomPassportModal(roomNum) {
    _twin.passportRoom = String(roomNum || "").trim();
    _twin.quickActOpen = false;
    _twin.quickActPhoto = "";
    _twin.quickActCat = "Санитарно-гигиеническая ситуация";

    let modal = document.getElementById("ttjRoomPassportModal");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "ttjRoomPassportModal";
      modal.className = "modal-backdrop hidden";
      modal.style.zIndex = "1610";
      modal.addEventListener("click", (e) => {
        if (e.target === modal) modal.classList.add("hidden");
      });
      document.body.appendChild(modal);
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && !modal.classList.contains("hidden")) modal.classList.add("hidden");
      });
    }

    renderRoomPassportBody(modal);
    modal.classList.remove("hidden");
  }

  function renderRoomPassportBody(modal) {
    const meta = computeTwinRoomStatus(_twin.passportRoom, []);
    const statusLabel = meta.status === "red"
      ? tr("Красный статус • Требует внимания", "Qizil holat • E’tibor talab")
      : (meta.status === "amber"
          ? tr("Янтарный статус • >14 дн. без обхода", "Sariq holat • >14 kun obxodsiz")
          : tr("Зелёный статус • Порядок", "Yaşil holat • Tartibda"));

    const quickCats = [
      { v: "Санитарно-гигиеническая ситуация", l: tr("Санитарная проверка", "Sanitar tekşiruv") },
      { v: "Профилактическая беседа", l: tr("Проф. беседа", "Prof. suhbat") },
      { v: "Коммунальные проблемы", l: tr("Коммунальная проблема", "Kommunal muammo") },
      { v: "Проблема с конкретными жильцами", l: tr("Замечание жильцам", "Yaşovçilarga tanbeh") }
    ];

    const residentsHtml = meta.residents.length
      ? meta.residents.map(s => {
          const rsk = getStudentRiskSafe(s);
          const tutorName = getTutorNameById(s.tutorId);
          const avHtml = s.photo
            ? `<img src="${esc(s.photo)}" alt="" />`
            : esc(getInitialsSafe(s.name));
          const hasDeb = isStudentDebtorSafe(s);
          const hasMon = meta.activeMons.some(m => m.studentId === s.id);
          return `
            <div class="ttj-res-card">
              <div class="ttj-res-av" data-pass-st-photo="${esc(s.id)}">${avHtml}</div>
              <div style="flex:1; min-width:0;">
                <div style="font-size:13px; font-weight:800; color:var(--text); white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${esc(s.name)}</div>
                <div class="st-meta">${esc(s.group || "—")} • ${esc(tutorName)}</div>
                <div style="display:flex; flex-wrap:wrap; gap:4px; margin-top:4px;">
                  ${s.isQalqon ? `<span class="ttj-status-pill blue" style="padding:1px 7px; font-size:10px;">Qalqon</span>` : ""}
                  ${s.isLeader ? `<span class="ttj-status-pill green" style="padding:1px 7px; font-size:10px;">${tr("Староста", "Sardor")}</span>` : ""}
                  ${hasMon ? `<span class="ttj-status-pill red" style="padding:1px 7px; font-size:10px;">${tr("Мониторинг", "Monitoring")}</span>` : ""}
                  ${hasDeb ? `<span class="ttj-status-pill red" style="padding:1px 7px; font-size:10px;">${tr("Долг", "Qarz")}</span>` : ""}
                  ${rsk.level === "high" && !hasMon ? `<span class="ttj-status-pill amber" style="padding:1px 7px; font-size:10px;">${tr("Риск", "Xavf")}</span>` : ""}
                </div>
              </div>
              <div style="display:flex; flex-direction:column; gap:4px;">
                <button type="button" class="btn-export sm" style="height:26px; padding:0 8px; font-size:11px;" data-pass-open-st="${esc(s.id)}">${tr("Анкета", "Anketa")}</button>
                <button type="button" class="btn-export sm" style="height:26px; padding:0 8px; font-size:11px;" data-pass-xray-st="${esc(s.id)}" title="${tr("Показать связи в Социальном рентгене", "Ijtimoiy rentgenda aloqalarni körsatiş")}">${TX_ICONS.xray}</button>
              </div>
            </div>
          `;
        }).join("")
      : `<div class="st-meta">${tr("В этой комнате нет закреплённых жильцов.", "Bu xonada biriktirilgan yaşovçilar yöq.")}</div>`;

    const photosHtml = meta.photos.length
      ? `
        <div style="font-size:11.5px; font-weight:800; color:var(--text-muted); text-transform:uppercase; margin-bottom:7px;">${tr("Фото последних визитов", "Oxirgi taşrif fotolari")} (${meta.photos.length})</div>
        <div class="ttj-photos-strip">
          ${meta.photos.slice(0, 10).map((ph, idx) => `
            <img src="${esc(ph.src)}" class="ttj-photo-thumb" data-pass-ph="${idx}" alt="" />
          `).join("")}
        </div>
      `
      : `<div class="st-meta" style="margin-bottom:12px;">${tr("Фотографий обходов этой комнаты пока нет.", "Uşbu xona obxodi fotolari hozirça yöq.")}</div>`;

    const recentLogsHtml = meta.entries.length
      ? meta.entries.slice(0, 4).map(e => `
          <div style="padding:9px 11px; border-radius:11px; background:var(--surface-alt); border:1px solid var(--border); font-size:12px;">
            <div style="display:flex; justify-content:space-between; gap:8px; font-weight:700; color:var(--text); margin-bottom:3px;">
              <span>${esc(e.category || tr("Проверка", "Tekşiruv"))}</span>
              <span class="st-meta">${esc(e.date || "—")} ${esc(e.time || "")}</span>
            </div>
            <div style="color:var(--text-muted); line-height:1.4;">${esc(e.notes || "—")}</div>
          </div>
        `).join("")
      : `<div class="st-meta">${tr("Записей в дневнике общежития по этой комнате ещё не было.", "Bu xona böyiça yotoqxona kundaligida yozuvlar hali yöq.")}</div>`;

    modal.innerHTML = `
      <div class="modal-box" onclick="event.stopPropagation()">
        <div class="modal-head">
          <div>
            <h3 class="modal-title">${tr("Паспорт комнаты №", "Xona pasporti №")}${esc(meta.room)}</h3>
            <div class="st-meta">${esc(formatFloorLabel(meta.floor))} • ${meta.residents.length} ${tr("жильцов", "yaşovçi")} • ${tr("Последний обход", "Oxirgi obxod")}: ${meta.lastDate || tr("нет", "yöq")}</div>
          </div>
          <button type="button" class="icon-circle-btn sm" id="ttjPassCloseBtn">${TX_ICONS.close}</button>
        </div>

        <div class="modal-body">
          <div class="ttj-pass-status-bar">
            <div style="display:flex; align-items:center; flex-wrap:wrap; gap:6px;">
              <span class="ttj-status-pill ${meta.status}">${esc(statusLabel)}</span>
              ${meta.qalqonCount ? `<span class="ttj-status-pill blue">${TX_ICONS.shield}<span>Qalqon: ${meta.qalqonCount}</span></span>` : ""}
              ${meta.isGood ? `<span class="ttj-status-pill green">${TX_ICONS.check}<span>${tr("Хорошая комната", "Yaxşi xona")}</span></span>` : ""}
            </div>
            <div style="display:flex; align-items:center; flex-wrap:wrap; gap:6px;">
              <button type="button" class="btn-orange sm" id="ttjToggleQuickActBtn">
                ${TX_ICONS.clipboard}
                <span>${tr("Быстрый акт", "Tezkor akt")}</span>
              </button>
              <button type="button" class="btn-export sm" id="ttjToggleGoodBtn">
                ${TX_ICONS.check}
                <span>${meta.isGood ? tr("Снять «Хорошая»", "«Yaxşi»ni bekor qiliş") : tr("Хорошая комната", "Yaxşi xona")}</span>
              </button>
              <button type="button" class="btn-export sm" id="ttjOpenFullDormBtn">${tr("Полная форма", "Töliq şakl")}</button>
            </div>
          </div>

          <div class="ttj-quick-act-box ${_twin.quickActOpen ? "" : "hidden"}" id="ttjQuickActBox">
            <div style="font-size:12.5px; font-weight:800; color:var(--text);">${tr("Быстрая фиксация акта обхода комнаты №", "Xona obxodi tezkor dalolatnomasi №")}${esc(meta.room)}</div>
            <div class="ttj-cat-pills">
              ${quickCats.map(c => `
                <button type="button" class="ttj-chip ${_twin.quickActCat === c.v ? "active" : ""}" data-qa-cat="${esc(c.v)}">${esc(c.l)}</button>
              `).join("")}
            </div>
            <textarea id="ttjQuickActNotes" class="form-textarea" rows="2" placeholder="${tr("Краткий итог проверки (чистота, наличие жильцов, замечания)...", "Tekşiruv natijasi (tozalik, yaşovçilar borligi, kamçiliklar)...")}"></textarea>
            <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:8px;">
              <label class="btn-export sm cursor-pointer">
                ${TX_ICONS.camera}
                <span>${_twin.quickActPhoto ? tr("Фото прикреплено", "Foto biriktirildi") : tr("Прикрепить фото", "Foto biriktiriş")}</span>
                <input type="file" id="ttjQuickActPhotoInp" accept="image/*" capture="environment" class="hidden" />
              </label>
              <button type="button" class="btn-orange sm" id="ttjQuickActSaveBtn">${tr("Сохранить акт", "Aktni saqlaş")}</button>
            </div>
          </div>

          <div style="font-size:11.5px; font-weight:800; color:var(--text-muted); text-transform:uppercase; margin-bottom:7px;">${tr("Жильцы комнаты", "Xona yaşovçilari")}</div>
          <div class="ttj-res-grid">${residentsHtml}</div>

          ${photosHtml}

          <div style="font-size:11.5px; font-weight:800; color:var(--text-muted); text-transform:uppercase; margin-bottom:7px;">${tr("История последних обходов", "Oxirgi obxodlar tarixi")}</div>
          <div style="display:flex; flex-direction:column; gap:7px;">${recentLogsHtml}</div>
        </div>
      </div>
    `;

    modal.querySelector("#ttjPassCloseBtn").onclick = () => modal.classList.add("hidden");
    modal.querySelector("#ttjToggleQuickActBtn").onclick = () => {
      _twin.quickActOpen = !_twin.quickActOpen;
      renderRoomPassportBody(modal);
    };
    modal.querySelector("#ttjToggleGoodBtn").onclick = () => {
      if (typeof toggleDormRoomGoodByRoom === "function") {
        toggleDormRoomGoodByRoom(meta.room);
      }
      renderRoomPassportBody(modal);
      refreshTwinIfActive();
    };
    modal.querySelector("#ttjOpenFullDormBtn").onclick = () => {
      modal.classList.add("hidden");
      if (typeof openDormLogModal === "function") openDormLogModal(meta.room);
    };

    modal.querySelectorAll("[data-qa-cat]").forEach(btn => {
      btn.onclick = () => {
        _twin.quickActCat = btn.dataset.qaCat;
        const notesKeep = document.getElementById("ttjQuickActNotes")?.value || "";
        renderRoomPassportBody(modal);
        const ta = document.getElementById("ttjQuickActNotes");
        if (ta) ta.value = notesKeep;
      };
    });

    const phInp = modal.querySelector("#ttjQuickActPhotoInp");
    if (phInp) {
      phInp.onchange = (ev) => {
        const file = ev.target.files && ev.target.files[0];
        if (!file) return;
        compressImageQuick(file, (dataUrl) => {
          _twin.quickActPhoto = dataUrl;
          const notesKeep = document.getElementById("ttjQuickActNotes")?.value || "";
          renderRoomPassportBody(modal);
          const ta = document.getElementById("ttjQuickActNotes");
          if (ta) ta.value = notesKeep;
        });
      };
    }

    const saveActBtn = modal.querySelector("#ttjQuickActSaveBtn");
    if (saveActBtn) {
      saveActBtn.onclick = () => saveQuickDormActFromPassport(meta.room, modal);
    }

    modal.querySelectorAll("[data-pass-open-st]").forEach(btn => {
      btn.onclick = () => {
        modal.classList.add("hidden");
        if (typeof openStudentModal === "function") openStudentModal(btn.dataset.passOpenSt);
      };
    });

    modal.querySelectorAll("[data-pass-xray-st]").forEach(btn => {
      btn.onclick = () => {
        modal.classList.add("hidden");
        window.openSocialXRay(btn.dataset.passXraySt);
      };
    });

    modal.querySelectorAll("[data-pass-st-photo]").forEach(av => {
      av.onclick = () => {
        const s = getAllStudentsSafe().find(x => x.id === av.dataset.passStPhoto);
        if (s && s.photo && typeof openLightbox === "function") {
          openLightbox(s.photo, `<strong>${esc(s.name)}</strong> • ${esc(s.group || "")}`);
        }
      };
    });

    modal.querySelectorAll("[data-pass-ph]").forEach(img => {
      img.onclick = () => {
        const ph = meta.photos[Number(img.dataset.passPh)];
        if (ph && typeof openLightbox === "function") {
          openLightbox(ph.src, `<strong>${tr("Комната №", "Xona №")}${esc(meta.room)}</strong> • ${esc(ph.date)} • ${esc(ph.category)}`);
        }
      };
    });
  }

  function compressImageQuick(file, cb) {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxSide = 960;
        let w = img.width, h = img.height;
        if (w > maxSide || h > maxSide) {
          if (w > h) { h = Math.round(h * (maxSide / w)); w = maxSide; }
          else { w = Math.round(w * (maxSide / h)); h = maxSide; }
        }
        const c = document.createElement("canvas");
        c.width = w; c.height = h;
        c.getContext("2d").drawImage(img, 0, 0, w, h);
        cb(c.toDataURL("image/jpeg", 0.78));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  }

  function saveQuickDormActFromPassport(roomNum, modal) {
    const me = getMe();
    const st = getState();
    if (!me || !st) return;
    const notes = (document.getElementById("ttjQuickActNotes")?.value || "").trim() ||
      tr("Проведён плановый обход комнаты через Цифровой двойник ТТЖ. Замечаний нет.", "TTJ raqamli egizagi orqali rejali obxod ötkazildi. Kamçiliklar yöq.");

    const today = new Date().toISOString().slice(0, 10);
    const nowTime = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    const residents = getAllStudentsSafe().filter(s => s.housingType === "dorm" && String(s.room || "").trim() === roomNum);

    const entry = {
      date: today,
      time: nowTime,
      authorId: me.id,
      category: _twin.quickActCat,
      targetStudentIds: residents.map(s => s.id),
      targetStudents: residents.map(s => ({ id: s.id, name: s.name, group: s.group || "" })),
      notes
    };
    if (_twin.quickActPhoto) entry.photo = _twin.quickActPhoto;

    if (!Array.isArray(st.dormLogs)) st.dormLogs = [];
    let existing = st.dormLogs.find(d => d && String(d.room || "").trim() === roomNum);
    if (existing) {
      if (!Array.isArray(existing.entries)) existing.entries = getDormEntriesSafe(existing);
      existing.entries.unshift(entry);
      existing.date = today;
      existing.category = entry.category;
      existing.notes = notes;
    } else {
      existing = {
        id: `dorm_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
        tutorId: me.id,
        room: roomNum,
        date: today,
        category: entry.category,
        residents: residents.map(s => ({ id: s.id, name: s.name, group: s.group || "", tutorId: s.tutorId || "" })),
        entries: [entry]
      };
      st.dormLogs.unshift(existing);
    }

    if (typeof saveState === "function") saveState();
    if (typeof syncSpecificTutorFolder === "function") {
      try { syncSpecificTutorFolder(existing.tutorId || me.id); } catch (_) {}
    }

    _twin.quickActOpen = false;
    _twin.quickActPhoto = "";
    if (typeof showToast === "function") {
      showToast(`${tr("Акт обхода сохранён", "Obxod akti saqlandi")}: № ${roomNum}`);
    }
    renderRoomPassportBody(modal);
    refreshTwinIfActive();
  }

  function refreshTwinIfActive() {
    if (_twin.active && typeof activeStudentSubtab !== "undefined" && activeStudentSubtab === "housing" && activeHousingFilter === "dorm") {
      if (typeof renderStudentsSection === "function") renderStudentsSection();
    }
  }

  window.openDormDigitalTwin = function(roomNum = "") {
    _twin.active = true;
    if (roomNum) {
      const clean = String(roomNum).trim();
      _twin.highlightRoom = clean;
      _twin.selectedFloor = detectFloorKey(clean);
    }
    try {
      if (typeof activeHousingFilter !== "undefined") activeHousingFilter = "dorm";
      if (typeof switchTab === "function") switchTab("students", "housing");
      else if (typeof renderStudentsSection === "function") renderStudentsSection();
      if (roomNum) {
        setTimeout(() => openRoomPassportModal(roomNum), 120);
      }
    } catch (_) {}
  };

  // ============================================================================================
  // БЛОК 2. СОЦИАЛЬНЫЙ РЕНТГЕН (ИНТЕРАКТИВНЫЙ ГРАФ СВЯЗЕЙ НА CANVAS)
  // ============================================================================================
  const _xray = {
    layers: { dorm: true, rent: true, diary: true, volunteer: true, group: false, qalqon: true },
    colorMode: "risk", // "risk" | "housing" | "influence"
    searchQuery: "",
    selectedId: null,
    hoveredId: null,
    fullscreen: false,
    nodes: [],
    edges: [],
    nodeMap: new Map(),
    adjMap: new Map(),
    cam: { x: 0, y: 0, zoom: 1 },
    rafId: 0,
    energy: 1,
    dragNode: null,
    panning: false,
    panStart: { x: 0, y: 0, camX: 0, camY: 0 },
    pointerMoved: false
  };

  const XRAY_EDGE_META = {
    dorm:      { color: "#06b6d4", ru: "Соседи по ТТЖ",    oz: "TTJ qöşnilari",    dashed: false, w: 2.0 },
    rent:      { color: "#10b981", ru: "Соседи по аренде", oz: "Ijara qöşnilari",  dashed: false, w: 2.0 },
    diary:     { color: "#ef4444", ru: "Дневник / Конфликт", oz: "Kundalik / Konflikt", dashed: true, w: 2.2 },
    volunteer: { color: "#a855f7", ru: "Волонтёрство",     oz: "Volontyorlik",     dashed: false, w: 1.4 },
    group:     { color: "#6366f1", ru: "Одна группа",      oz: "Bir guruh",        dashed: false, w: 1.1 },
    qalqon:    { color: "#2563eb", ru: "Отряд Qalqon",     oz: "Qalqon guruhi",    dashed: false, w: 1.5 }
  };

  function buildSocialGraphData() {
    const students = getScopedStudentsSafe();
    const st = getState();
    const nodes = [];
    const nodeMap = new Map();
    const edges = [];
    const edgeSet = new Set();
    const adjMap = new Map();

    // Группируем координаты старта по курсам/группам для быстрого красивого схождения
    const groupIdxMap = new Map();
    students.forEach((s, i) => {
      if (!s || !s.id) return;
      const gKey = s.group || "other";
      if (!groupIdxMap.has(gKey)) groupIdxMap.set(gKey, groupIdxMap.size);
      const gi = groupIdxMap.get(gKey);
      const angle = (gi * 2.39996) + (i % 17) * 0.35;
      const rad = 110 + (gi % 6) * 52 + (i % 9) * 14;
      const risk = getStudentRiskSafe(s);

      const nd = {
        id: s.id,
        student: s,
        name: s.name || "—",
        shortName: String(s.name || "—").split(/\s+/).slice(0, 2).join(" "),
        group: s.group || "",
        course: String(s.course || ""),
        housingType: s.housingType || "own",
        room: String(s.room || "").trim(),
        isQalqon: s.isQalqon === true,
        isLeader: s.isLeader === true,
        volunteer: getStudentVolunteerLabel(s),
        riskLevel: risk.level || "low",
        x: Math.cos(angle) * rad,
        y: Math.sin(angle) * rad,
        vx: 0,
        vy: 0,
        degree: 0,
        bridgeCount: 0,
        influence: 0,
        radius: 9
      };
      nodes.push(nd);
      nodeMap.set(nd.id, nd);
      adjMap.set(nd.id, []);
    });

    const addEdge = (aId, bId, type, label = "") => {
      if (!aId || !bId || aId === bId) return;
      if (!nodeMap.has(aId) || !nodeMap.has(bId)) return;
      const key = aId < bId ? `${aId}|${bId}|${type}` : `${bId}|${aId}|${type}`;
      if (edgeSet.has(key)) return;
      edgeSet.add(key);
      const edge = { a: aId, b: bId, type, label };
      edges.push(edge);
      adjMap.get(aId).push({ peerId: bId, type, label });
      adjMap.get(bId).push({ peerId: aId, type, label });
    };

    // 1. Соседи по комнате общежития
    if (_xray.layers.dorm) {
      const byRoom = new Map();
      nodes.forEach(n => {
        if (n.housingType === "dorm" && n.room) {
          if (!byRoom.has(n.room)) byRoom.set(n.room, []);
          byRoom.get(n.room).push(n.id);
        }
      });
      byRoom.forEach((ids, rNum) => {
        for (let i = 0; i < ids.length; i++) {
          for (let j = i + 1; j < ids.length; j++) {
            addEdge(ids[i], ids[j], "dorm", `${tr("Комн. №", "Xona №")}${rNum}`);
          }
        }
      });
    }

    // 2. Соседи по съёмной квартире (по адресу и по карточкам rentLogs)
    if (_xray.layers.rent) {
      const byAddr = new Map();
      nodes.forEach(n => {
        if (n.housingType === "rent") {
          const ak = normAddrKey(n.student.address || "");
          if (ak.length >= 6) {
            if (!byAddr.has(ak)) byAddr.set(ak, []);
            byAddr.get(ak).push(n.id);
          }
        }
      });
      byAddr.forEach(ids => {
        for (let i = 0; i < ids.length; i++) {
          for (let j = i + 1; j < ids.length; j++) {
            addEdge(ids[i], ids[j], "rent", tr("Совместная аренда", "Birgalikdagi ijara"));
          }
        }
      });
      (st.rentLogs || []).forEach(r => {
        if (!r) return;
        const rIds = new Set();
        if (r.studentId) rIds.add(r.studentId);
        if (Array.isArray(r.studentIds)) r.studentIds.forEach(id => rIds.add(id));
        if (Array.isArray(r.residents)) r.residents.forEach(x => { if (x && x.id) rIds.add(x.id); });
        const arr = [...rIds].filter(id => nodeMap.has(id));
        for (let i = 0; i < arr.length; i++) {
          for (let j = i + 1; j < arr.length; j++) {
            addEdge(arr[i], arr[j], "rent", r.address || tr("Съёмная квартира", "Ijara xonadon"));
          }
        }
      });
    }

    // 3. Пересечения в дневниках и мониторинге (пары, конфликты)
    if (_xray.layers.diary) {
      (st.monitoring || []).forEach(m => {
        if (m && m.studentId && m.partnerId) {
          addEdge(m.studentId, m.partnerId, "diary", tr("В отношениях (мониторинг)", "Munosabatda (monitoring)"));
        }
      });
      (st.dormLogs || []).forEach(d => {
        if (!d) return;
        getDormEntriesSafe(d).forEach(e => {
          if (e && e.conflictStudent && e.conflictStudent.id) {
            const cid = e.conflictStudent.id;
            const targets = Array.isArray(e.targetStudentIds) && e.targetStudentIds.length
              ? e.targetStudentIds
              : (Array.isArray(d.residents) ? d.residents.map(x => x && x.id).filter(Boolean) : []);
            targets.forEach(tid => addEdge(tid, cid, "diary", tr("Конфликт (ТТЖ)", "Konflikt (TTJ)")));
          }
        });
      });
    }

    // 4. Совместное волонтёрство (цепочка + хаб, чтобы не перегружать граф)
    if (_xray.layers.volunteer) {
      const byVol = new Map();
      nodes.forEach(n => {
        if (n.volunteer && n.volunteer !== "Нет" && n.volunteer !== "none") {
          if (!byVol.has(n.volunteer)) byVol.set(n.volunteer, []);
          byVol.get(n.volunteer).push(n.id);
        }
      });
      byVol.forEach((ids, dirName) => {
        if (ids.length < 2) return;
        const hub = ids[0];
        for (let i = 1; i < ids.length; i++) {
          addEdge(hub, ids[i], "volunteer", dirName);
          if (i > 1 && ids.length <= 14) addEdge(ids[i - 1], ids[i], "volunteer", dirName);
        }
      });
    }

    // 5. Одна учебная группа (звезда вокруг старосты — чисто и наглядно)
    if (_xray.layers.group) {
      const byGrp = new Map();
      nodes.forEach(n => {
        if (!n.group) return;
        if (!byGrp.has(n.group)) byGrp.set(n.group, []);
        byGrp.get(n.group).push(n);
      });
      byGrp.forEach((arr, grpName) => {
        if (arr.length < 2) return;
        const hub = arr.find(x => x.isLeader) || arr[0];
        arr.forEach(n => {
          if (n.id !== hub.id) addEdge(hub.id, n.id, "group", grpName);
        });
      });
    }

    // 6. Отряд Qalqon
    if (_xray.layers.qalqon) {
      const qIds = nodes.filter(n => n.isQalqon).map(n => n.id);
      for (let i = 1; i < qIds.length; i++) {
        addEdge(qIds[0], qIds[i], "qalqon", "Qalqon");
        if (i > 1 && qIds.length <= 16) addEdge(qIds[i - 1], qIds[i], "qalqon", "Qalqon");
      }
    }

    // Считаем индекс влияния и межгрупповые «мосты»
    nodes.forEach(n => {
      const peers = adjMap.get(n.id) || [];
      const uniquePeers = new Set(peers.map(p => p.peerId));
      const crossGroupPeers = new Set();
      const contexts = new Set(peers.map(p => p.type));
      peers.forEach(p => {
        const other = nodeMap.get(p.peerId);
        if (other && other.group && n.group && other.group !== n.group) {
          crossGroupPeers.add(other.id);
        }
      });
      n.degree = uniquePeers.size;
      n.bridgeCount = crossGroupPeers.size;
      n.influence = uniquePeers.size * 2 + crossGroupPeers.size * 3 + contexts.size * 2 + (n.isLeader ? 4 : 0) + (n.isQalqon ? 3 : 0);
      n.radius = Math.max(7, Math.min(20, 7 + Math.sqrt(n.influence) * 2.1));
    });

    _xray.nodes = nodes;
    _xray.edges = edges;
    _xray.nodeMap = nodeMap;
    _xray.adjMap = adjMap;
    _xray.energy = 1.0;

    if (_xray.selectedId && !nodeMap.has(_xray.selectedId)) {
      _xray.selectedId = null;
    }
  }

  function stepXRayPhysics() {
    const nodes = _xray.nodes;
    const edges = _xray.edges;
    const nLen = nodes.length;
    if (!nLen) return;

    const kRepel = 1900;
    const cellSize = 110;
    const grid = new Map();

    for (let i = 0; i < nLen; i++) {
      const nd = nodes[i];
      const cx = Math.floor(nd.x / cellSize);
      const cy = Math.floor(nd.y / cellSize);
      const gk = `${cx},${cy}`;
      if (!grid.has(gk)) grid.set(gk, []);
      grid.get(gk).push(nd);
    }

    // Отталкивание с пространственной сеткой (быстро даже для 800+ студентов)
    for (let i = 0; i < nLen; i++) {
      const a = nodes[i];
      const cx = Math.floor(a.x / cellSize);
      const cy = Math.floor(a.y / cellSize);
      for (let ox = -1; ox <= 1; ox++) {
        for (let oy = -1; oy <= 1; oy++) {
          const bucket = grid.get(`${cx + ox},${cy + oy}`);
          if (!bucket) continue;
          for (let j = 0; j < bucket.length; j++) {
            const b = bucket[j];
            if (b === a) continue;
            let dx = a.x - b.x;
            let dy = a.y - b.y;
            let d2 = dx * dx + dy * dy;
            if (d2 < 4) { dx = (Math.random() - 0.5) * 2; dy = (Math.random() - 0.5) * 2; d2 = 4; }
            if (d2 > 28000) continue;
            const d = Math.sqrt(d2);
            const f = (kRepel / d2) * _xray.energy;
            a.vx += (dx / d) * f;
            a.vy += (dy / d) * f;
          }
        }
      }
      // Мягкая гравитация к центру
      a.vx -= a.x * 0.0045 * _xray.energy;
      a.vy -= a.y * 0.0045 * _xray.energy;
    }

    // Пружины вдоль связей
    for (let i = 0; i < edges.length; i++) {
      const e = edges[i];
      const a = _xray.nodeMap.get(e.a);
      const b = _xray.nodeMap.get(e.b);
      if (!a || !b) continue;
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const dist = Math.sqrt(dx * dx + dy * dy) || 1;
      const targetLen = (e.type === "dorm" || e.type === "rent") ? 56 : (e.type === "diary" ? 72 : 95);
      const pull = (dist - targetLen) * 0.028 * _xray.energy;
      const fx = (dx / dist) * pull;
      const fy = (dy / dist) * pull;
      a.vx += fx; a.vy += fy;
      b.vx -= fx; b.vy -= fy;
    }

    // Интеграция с демпфированием
    for (let i = 0; i < nLen; i++) {
      const nd = nodes[i];
      if (_xray.dragNode === nd) {
        nd.vx = 0; nd.vy = 0;
        continue;
      }
      nd.vx *= 0.82;
      nd.vy *= 0.82;
      const speed = Math.sqrt(nd.vx * nd.vx + nd.vy * nd.vy);
      if (speed > 18) {
        nd.vx = (nd.vx / speed) * 18;
        nd.vy = (nd.vy / speed) * 18;
      }
      nd.x += nd.vx;
      nd.y += nd.vy;
    }

    _xray.energy = Math.max(0.02, _xray.energy * 0.992);
  }

  function getNodeColor(nd) {
    if (_xray.colorMode === "housing") {
      if (nd.housingType === "dorm") return "#06b6d4";
      if (nd.housingType === "rent") return "#10b981";
      if (nd.housingType === "relatives") return "#a855f7";
      return "#64748b";
    }
    if (_xray.colorMode === "influence") {
      if (nd.influence >= 16) return "#ff6b3d";
      if (nd.influence >= 9) return "#f59e0b";
      if (nd.influence >= 4) return "#3b82f6";
      return "#94a3b8";
    }
    // Режим «Светофор риска»
    if (nd.riskLevel === "high") return "#ef4444";
    if (nd.riskLevel === "medium") return "#f59e0b";
    if (nd.isQalqon) return "#2563eb";
    return "#10b981";
  }

  function drawXRayCanvas() {
    const canvas = document.getElementById("xrayGraphCanvas");
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const cw = Math.round(rect.width * dpr);
    const ch = Math.round(rect.height * dpr);
    if (canvas.width !== cw || canvas.height !== ch) {
      canvas.width = cw;
      canvas.height = ch;
    }

    const ctx = canvas.getContext("2d");
    const isDark = document.body.classList.contains("dark");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, rect.width, rect.height);

    // Акцентная сетка на фоне
    ctx.save();
    ctx.translate(rect.width / 2 + _xray.cam.x, rect.height / 2 + _xray.cam.y);
    ctx.scale(_xray.cam.zoom, _xray.cam.zoom);

    const focusId = _xray.selectedId || _xray.hoveredId;
    const focusNeighbors = new Set();
    if (focusId) {
      focusNeighbors.add(focusId);
      (_xray.adjMap.get(focusId) || []).forEach(p => focusNeighbors.add(p.peerId));
    }

    const q = _xray.searchQuery.trim().toLowerCase();

    // 1. Отрисовка связей (рёбер)
    for (let i = 0; i < _xray.edges.length; i++) {
      const e = _xray.edges[i];
      const a = _xray.nodeMap.get(e.a);
      const b = _xray.nodeMap.get(e.b);
      if (!a || !b) continue;
      const meta = XRAY_EDGE_META[e.type] || XRAY_EDGE_META.group;
      const isFocusedEdge = focusId && (e.a === focusId || e.b === focusId);

      ctx.save();
      ctx.beginPath();
      if (meta.dashed) ctx.setLineDash([5, 4]);
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.strokeStyle = meta.color;
      ctx.lineWidth = isFocusedEdge ? meta.w + 1.2 : meta.w;
      ctx.globalAlpha = focusId ? (isFocusedEdge ? 0.92 : 0.08) : 0.42;
      ctx.stroke();
      ctx.restore();
    }

    // 2. Отрисовка узлов (студентов)
    for (let i = 0; i < _xray.nodes.length; i++) {
      const nd = _xray.nodes[i];
      const inSearch = !q || nd.name.toLowerCase().includes(q) || nd.group.toLowerCase().includes(q) || nd.room.toLowerCase().includes(q);
      const isFocused = !focusId || focusNeighbors.has(nd.id);
      const alpha = (!inSearch ? 0.14 : (isFocused ? 1 : 0.14));
      const fillCol = getNodeColor(nd);

      ctx.save();
      ctx.globalAlpha = alpha;

      // Ореол для выбранного узла или сильного неформального лидера
      if (nd.id === _xray.selectedId) {
        ctx.beginPath();
        ctx.arc(nd.x, nd.y, nd.radius + 7, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(255, 107, 61, 0.25)";
        ctx.fill();
      }

      ctx.beginPath();
      ctx.arc(nd.x, nd.y, nd.radius, 0, Math.PI * 2);
      ctx.fillStyle = fillCol;
      ctx.fill();
      ctx.lineWidth = nd.id === _xray.selectedId ? 2.6 : (nd.isLeader ? 2.2 : 1.4);
      ctx.strokeStyle = nd.id === _xray.selectedId ? "#ffffff" : (isDark ? "#0f172a" : "#ffffff");
      ctx.stroke();

      // Подпись имени (видна при зуме, в фокусе или для ключевых узлов)
      if (
        nd.id === _xray.selectedId ||
        nd.id === _xray.hoveredId ||
        (focusId && focusNeighbors.has(nd.id)) ||
        (q && inSearch) ||
        (_xray.cam.zoom > 1.15 && nd.radius >= 10) ||
        (_xray.nodes.length <= 45)
      ) {
        ctx.font = `${nd.id === _xray.selectedId ? "700" : "600"} ${Math.max(10, 11.5 / Math.sqrt(_xray.cam.zoom))}px Onest, system-ui, sans-serif`;
        ctx.textAlign = "center";
        ctx.fillStyle = isDark ? "#f1f5f9" : "#0f172a";
        ctx.fillText(nd.shortName, nd.x, nd.y + nd.radius + 13);
      }
      ctx.restore();
    }

    ctx.restore();
  }

  function startXRayLoop() {
    if (_xray.rafId) return;
    const tick = () => {
      const canvas = document.getElementById("xrayGraphCanvas");
      if (!canvas || !document.body.contains(canvas)) {
        _xray.rafId = 0;
        return;
      }
      if (_xray.energy > 0.025 || _xray.dragNode) {
        stepXRayPhysics();
      }
      drawXRayCanvas();
      _xray.rafId = requestAnimationFrame(tick);
    };
    _xray.rafId = requestAnimationFrame(tick);
  }

  function stopXRayLoop() {
    if (_xray.rafId) {
      cancelAnimationFrame(_xray.rafId);
      _xray.rafId = 0;
    }
  }

  function fitXRayCamera() {
    const canvas = document.getElementById("xrayGraphCanvas");
    if (!canvas || !_xray.nodes.length) return;
    const rect = canvas.getBoundingClientRect();
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    _xray.nodes.forEach(n => {
      if (n.x < minX) minX = n.x;
      if (n.x > maxX) maxX = n.x;
      if (n.y < minY) minY = n.y;
      if (n.y > maxY) maxY = n.y;
    });
    const spanX = Math.max(180, maxX - minX + 120);
    const spanY = Math.max(180, maxY - minY + 120);
    const z = Math.max(0.28, Math.min(1.6, Math.min(rect.width / spanX, rect.height / spanY)));
    _xray.cam.zoom = z;
    _xray.cam.x = -((minX + maxX) / 2) * z;
    _xray.cam.y = -((minY + maxY) / 2) * z;
  }

  function centerXRayOnNode(nodeId) {
    const nd = _xray.nodeMap.get(nodeId);
    if (!nd) return;
    _xray.cam.zoom = Math.max(_xray.cam.zoom, 1.15);
    _xray.cam.x = -nd.x * _xray.cam.zoom;
    _xray.cam.y = -nd.y * _xray.cam.zoom;
  }

  function screenToWorld(canvas, clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    const sx = clientX - rect.left - rect.width / 2 - _xray.cam.x;
    const sy = clientY - rect.top - rect.height / 2 - _xray.cam.y;
    return { x: sx / _xray.cam.zoom, y: sy / _xray.cam.zoom };
  }

  function findNodeAtWorld(wx, wy) {
    for (let i = _xray.nodes.length - 1; i >= 0; i--) {
      const nd = _xray.nodes[i];
      const dx = wx - nd.x;
      const dy = wy - nd.y;
      const hitR = Math.max(nd.radius + 5, 13 / _xray.cam.zoom);
      if (dx * dx + dy * dy <= hitR * hitR) return nd;
    }
    return null;
  }

  function renderXRaySidePanel() {
    const panel = document.getElementById("xraySidePanel");
    if (!panel) return;

    // Если выбран конкретный студент — показываем его «Профиль влияния» и окружение
    if (_xray.selectedId && _xray.nodeMap.has(_xray.selectedId)) {
      const nd = _xray.nodeMap.get(_xray.selectedId);
      const s = nd.student;
      const peers = _xray.adjMap.get(nd.id) || [];
      const tutorName = getTutorNameById(s.tutorId);

      // Группируем уникальных соседей с перечислением их типов связи
      const peerGrouped = new Map();
      peers.forEach(p => {
        if (!peerGrouped.has(p.peerId)) peerGrouped.set(p.peerId, []);
        peerGrouped.get(p.peerId).push(p);
      });

      const neighborsHtml = peerGrouped.size
        ? [...peerGrouped.entries()].map(([pid, rels]) => {
            const pNode = _xray.nodeMap.get(pid);
            if (!pNode) return "";
            const badgeHtml = rels.slice(0, 2).map(r => {
              const m = XRAY_EDGE_META[r.type] || XRAY_EDGE_META.group;
              return `<span style="display:inline-block; width:8px; height:8px; border-radius:50%; background:${m.color};" title="${esc(tr(m.ru, m.oz))}"></span>`;
            }).join("");
            const relText = rels.map(r => r.label || tr((XRAY_EDGE_META[r.type] || {}).ru, (XRAY_EDGE_META[r.type] || {}).oz)).slice(0, 2).join(" • ");
            return `
              <div class="xray-neighbor-item" data-xr-focus="${esc(pid)}">
                <div style="min-width:0; flex:1;">
                  <div style="font-weight:700; color:var(--text); white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${esc(pNode.name)}</div>
                  <div class="st-meta" style="white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${esc(pNode.group || "—")} • ${esc(relText)}</div>
                </div>
                <span style="display:inline-flex; gap:3px; flex-shrink:0;">${badgeHtml}</span>
              </div>
            `;
          }).join("")
        : `<div class="st-meta">${tr("В активных слоях связей у студента нет пересечений.", "Faol qatlamlarda talabaning aloqalari topilmadi.")}</div>`;

      panel.innerHTML = `
        <div style="display:flex; align-items:center; justify-content:space-between; gap:8px;">
          <span style="font-size:11.5px; font-weight:800; text-transform:uppercase; color:var(--text-muted);">${tr("Профиль влияния", "Ta’sir profili")}</span>
          <button type="button" class="btn-export sm" style="height:26px; padding:0 8px; font-size:11px;" id="xrayClearSelBtn">${tr("Сбросить", "Tozalaş")}</button>
        </div>

        <div style="display:flex; align-items:center; gap:10px;">
          <div class="ttj-res-av" style="width:44px; height:44px;">${s.photo ? `<img src="${esc(s.photo)}" alt="" />` : esc(getInitialsSafe(s.name))}</div>
          <div style="min-width:0; flex:1;">
            <div style="font-size:14px; font-weight:800; color:var(--text); line-height:1.25;">${esc(s.name)}</div>
            <div class="st-meta">${esc(s.group || "—")} • ${esc(tutorName)}</div>
          </div>
        </div>

        <div style="display:flex; flex-wrap:wrap; gap:5px;">
          ${nd.isLeader ? `<span class="ttj-status-pill green">${tr("Староста", "Sardor")}</span>` : ""}
          ${nd.isQalqon ? `<span class="ttj-status-pill blue">Qalqon</span>` : ""}
          ${nd.room ? `<span class="ttj-status-pill blue">${tr("ТТЖ №", "TTJ №")}${esc(nd.room)}</span>` : ""}
          ${nd.volunteer ? `<span class="ttj-status-pill amber">${esc(nd.volunteer)}</span>` : ""}
        </div>

        <div class="xray-metric-grid">
          <div class="xray-metric-box">
            <div class="xray-metric-val">${nd.influence}</div>
            <div class="xray-metric-lbl">${tr("Индекс влияния", "Ta’sir indeksi")}</div>
          </div>
          <div class="xray-metric-box">
            <div class="xray-metric-val">${nd.degree} <span style="font-size:12px; color:var(--accent, #ff6b3d);">(${nd.bridgeCount})</span></div>
            <div class="xray-metric-lbl">${tr("Связей (межгр.)", "Aloqalar (guruhlararo)")}</div>
          </div>
        </div>

        <div style="display:flex; gap:6px; flex-wrap:wrap;">
          <button type="button" class="btn-orange sm" style="flex:1; justify-content:center;" id="xrayOpenCardBtn">${tr("Карточка", "Anketa")}</button>
          ${nd.housingType === "dorm" && nd.room ? `<button type="button" class="btn-export sm" style="flex:1; justify-content:center;" id="xrayGoDormBtn">${tr("В план ТТЖ", "TTJ rejasida")}</button>` : ""}
        </div>

        <div style="font-size:11.5px; font-weight:800; text-transform:uppercase; color:var(--text-muted); margin-top:2px;">${tr("Ближайшее окружение", "Yaqin muhit")} (${peerGrouped.size})</div>
        <div style="display:flex; flex-direction:column; gap:5px;">${neighborsHtml}</div>
      `;

      panel.querySelector("#xrayClearSelBtn").onclick = () => {
        _xray.selectedId = null;
        renderXRaySidePanel();
      };
      panel.querySelector("#xrayOpenCardBtn").onclick = () => {
        if (typeof openStudentModal === "function") openStudentModal(nd.id);
      };
      const goDorm = panel.querySelector("#xrayGoDormBtn");
      if (goDorm) {
        goDorm.onclick = () => {
          _xray.fullscreen = false;
          window.openDormDigitalTwin(nd.room);
        };
      }
      panel.querySelectorAll("[data-xr-focus]").forEach(row => {
        row.onclick = () => {
          _xray.selectedId = row.dataset.xrFocus;
          centerXRayOnNode(_xray.selectedId);
          renderXRaySidePanel();
        };
      });
      return;
    }

    // Иначе — рейтинг «Точек влияния» (неформальных лидеров)
    const topLeaders = [..._xray.nodes]
      .filter(n => n.degree > 0)
      .sort((a, b) => b.influence - a.influence)
      .slice(0, 8);

    panel.innerHTML = `
      <div>
        <div style="display:flex; align-items:center; gap:6px; font-size:13px; font-weight:800; color:var(--text);">
          <span style="color:var(--accent, #ff6b3d); display:inline-flex;">${TX_ICONS.star}</span>
          <span>${tr("Точки влияния (Лидеры)", "Ta’sir nuqtalari (Liderlar)")}</span>
        </div>
        <div class="st-meta" style="margin-top:3px;">${tr("Студенты с наибольшим числом связей между комнатами, группами и активностями.", "Xonalar, guruhlar va faoliyatlar orasida eng köp aloqaga ega talabalar.")}</div>
      </div>

      <div style="display:flex; flex-direction:column; gap:6px;">
        ${topLeaders.length ? topLeaders.map((nd, i) => `
          <div class="xray-leader-row" data-xr-focus="${esc(nd.id)}">
            <span style="width:22px; height:22px; border-radius:7px; background:rgba(var(--accent-rgb, 255, 107, 61), 0.13); color:var(--accent, #ff6b3d); font-size:11px; font-weight:800; display:inline-flex; align-items:center; justify-content:center; flex-shrink:0;">${i + 1}</span>
            <div style="flex:1; min-width:0;">
              <div style="font-size:12.5px; font-weight:700; color:var(--text); white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${esc(nd.name)}</div>
              <div class="st-meta">${esc(nd.group || "—")} • ${nd.degree} ${tr("связ.", "aloqa")}${nd.bridgeCount ? ` • ${nd.bridgeCount} ${tr("мост.", "köprik")}` : ""}</div>
            </div>
            <span style="font-size:12px; font-weight:800; color:var(--accent, #ff6b3d);">${nd.influence}</span>
          </div>
        `).join("") : `<div class="st-meta">${tr("Включите дополнительные слои связей (например, «Одна группа» или «Волонтёрство»), чтобы увидеть сеть.", "Tarmoqni köriş uçun qöşimça qatlamlarni yoqing.")}</div>`}
      </div>

      <div style="margin-top:auto; padding-top:10px; border-top:1px solid var(--border); font-size:11.5px; color:var(--text-muted); line-height:1.45;">
        ${tr("Совет: кликните по любому узлу на графе для подсветки его 1-го круга, или перетащите студента мышкой.", "Maslahat: yaqin muhitni yoritiş uçun tugunni bosing yoki siçqonça bilan suring.")}
      </div>
    `;

    panel.querySelectorAll("[data-xr-focus]").forEach(row => {
      row.onclick = () => {
        _xray.selectedId = row.dataset.xrFocus;
        centerXRayOnNode(_xray.selectedId);
        renderXRaySidePanel();
      };
    });
  }

  function renderSocialXRayWorkspace(area) {
    stopXRayLoop();
    buildSocialGraphData();

    const layerChips = Object.entries(XRAY_EDGE_META).map(([key, meta]) => `
      <button type="button" class="ttj-chip ${_xray.layers[key] ? "active" : ""}" data-xr-layer="${key}">
        <span class="ttj-dot" style="background:${meta.color};"></span>
        <span>${esc(tr(meta.ru, meta.oz))}</span>
      </button>
    `).join("");

    const colorModes = [
      { id: "risk", l: tr("Цвет: Риск", "Rang: Xavf") },
      { id: "housing", l: tr("Цвет: Жильё", "Rang: Turar joy") },
      { id: "influence", l: tr("Цвет: Влияние", "Rang: Ta’sir") }
    ];

    area.innerHTML = `
      <div class="xray-shell ${_xray.fullscreen ? "is-fullscreen" : ""}" id="xrayShellRoot">
        <div class="xray-toolbar">
          <div class="ttj-filter-chips">${layerChips}</div>
          <div style="display:flex; align-items:center; flex-wrap:wrap; gap:6px;">
            <div class="xray-search-wrap">
              ${TX_ICONS.search}
              <input type="text" id="xraySearchInput" class="xray-search-inp" value="${esc(_xray.searchQuery)}" placeholder="${tr("Найти студента, группу, комнату...", "Talaba, guruh, xona qidiriş...")}" />
            </div>
            ${colorModes.map(cm => `
              <button type="button" class="ttj-chip ${_xray.colorMode === cm.id ? "active" : ""}" data-xr-color="${cm.id}">${esc(cm.l)}</button>
            `).join("")}
          </div>
        </div>

        <div class="xray-workspace">
          <div class="xray-canvas-card">
            <div class="xray-stats-badge">${tr("Узлов", "Tugunlar")}: <strong>${_xray.nodes.length}</strong> • ${tr("Связей", "Aloqalar")}: <strong>${_xray.edges.length}</strong></div>
            <canvas id="xrayGraphCanvas" class="xray-canvas"></canvas>
            <div class="xray-canvas-controls">
              <button type="button" class="xray-ctrl-btn" id="xrayZoomInBtn" title="${tr("Приблизить", "Yaqinlaştiriş")}">${TX_ICONS.plus}</button>
              <button type="button" class="xray-ctrl-btn" id="xrayZoomOutBtn" title="${tr("Отдалить", "Uzoqlaştiriş")}">${TX_ICONS.minus}</button>
              <button type="button" class="xray-ctrl-btn" id="xrayFitBtn" title="${tr("Вписать в экран", "Ekranga sigdiriș".replace("ș","ş"))}">${TX_ICONS.fit}</button>
              <button type="button" class="xray-ctrl-btn" id="xrayPngBtn" title="${tr("Сохранить граф как PNG", "Grafni PNG sifatida saqlaş")}">${TX_ICONS.download}</button>
              <button type="button" class="xray-ctrl-btn" id="xrayFsBtn" title="${tr("Полноэкранный режим", "Töliq ekran")}">${TX_ICONS.expand}</button>
            </div>
          </div>

          <aside class="xray-side-panel" id="xraySidePanel"></canvas></aside>
        </div>
      </div>
    `;

    // Исправляем чистый aside без лишнего тега
    const sideEl = document.getElementById("xraySidePanel");
    if (sideEl) sideEl.innerHTML = "";
    renderXRaySidePanel();

    // Привязка фильтров и кнопок
    area.querySelectorAll("[data-xr-layer]").forEach(btn => {
      btn.onclick = () => {
        const k = btn.dataset.xrLayer;
        _xray.layers[k] = !_xray.layers[k];
        renderSocialXRayWorkspace(area);
      };
    });

    area.querySelectorAll("[data-xr-color]").forEach(btn => {
      btn.onclick = () => {
        _xray.colorMode = btn.dataset.xrColor;
        area.querySelectorAll("[data-xr-color]").forEach(b => b.classList.toggle("active", b === btn));
        drawXRayCanvas();
      };
    });

    const sInp = document.getElementById("xraySearchInput");
    if (sInp) {
      sInp.oninput = () => {
        _xray.searchQuery = sInp.value;
        const q = sInp.value.trim().toLowerCase();
        if (q.length >= 2) {
          const hit = _xray.nodes.find(n => n.name.toLowerCase().includes(q));
          if (hit) centerXRayOnNode(hit.id);
        }
      };
    }

    document.getElementById("xrayZoomInBtn").onclick = () => { _xray.cam.zoom = Math.min(3, _xray.cam.zoom * 1.25); };
    document.getElementById("xrayZoomOutBtn").onclick = () => { _xray.cam.zoom = Math.max(0.2, _xray.cam.zoom / 1.25); };
    document.getElementById("xrayFitBtn").onclick = () => fitXRayCamera();
    document.getElementById("xrayFsBtn").onclick = () => {
      _xray.fullscreen = !_xray.fullscreen;
      document.getElementById("xrayShellRoot")?.classList.toggle("is-fullscreen", _xray.fullscreen);
      setTimeout(fitXRayCamera, 60);
    };
    document.getElementById("xrayPngBtn").onclick = () => {
      const c = document.getElementById("xrayGraphCanvas");
      if (!c) return;
      const a = document.createElement("a");
      a.download = `MyTutors_Social_XRay_${new Date().toISOString().slice(0, 10)}.png`;
      a.href = c.toDataURL("image/png");
      a.click();
    };

    // Интерактивность Canvas (drag узлов, pan, wheel zoom, hover, click)
    const canvas = document.getElementById("xrayGraphCanvas");
    const tip = ensureTwinHoverTip();

    canvas.addEventListener("wheel", (e) => {
      e.preventDefault();
      const factor = e.deltaY < 0 ? 1.12 : 0.89;
      _xray.cam.zoom = Math.max(0.22, Math.min(3.2, _xray.cam.zoom * factor));
    }, { passive: false });

    canvas.addEventListener("pointerdown", (e) => {
      if (e.button !== 0) return;
      canvas.setPointerCapture(e.pointerId);
      const w = screenToWorld(canvas, e.clientX, e.clientY);
      const hit = findNodeAtWorld(w.x, w.y);
      _xray.pointerMoved = false;
      if (hit) {
        _xray.dragNode = hit;
        _xray.energy = Math.max(_xray.energy, 0.35);
      } else {
        _xray.panning = true;
        _xray.panStart = { x: e.clientX, y: e.clientY, camX: _xray.cam.x, camY: _xray.cam.y };
      }
      canvas.classList.add("is-grabbing");
    });

    canvas.addEventListener("pointermove", (e) => {
      const w = screenToWorld(canvas, e.clientX, e.clientY);
      if (_xray.dragNode) {
        _xray.pointerMoved = true;
        _xray.dragNode.x = w.x;
        _xray.dragNode.y = w.y;
        tip.classList.add("hidden");
        return;
      }
      if (_xray.panning) {
        const dx = e.clientX - _xray.panStart.x;
        const dy = e.clientY - _xray.panStart.y;
        if (Math.abs(dx) > 3 || Math.abs(dy) > 3) _xray.pointerMoved = true;
        _xray.cam.x = _xray.panStart.camX + dx;
        _xray.cam.y = _xray.panStart.camY + dy;
        tip.classList.add("hidden");
        return;
      }
      const hit = findNodeAtWorld(w.x, w.y);
      _xray.hoveredId = hit ? hit.id : null;
      canvas.style.cursor = hit ? "pointer" : "grab";
      if (hit) {
        tip.innerHTML = `
          <div style="font-weight:800;">${esc(hit.name)}</div>
          <div>${esc(hit.group || "—")}${hit.room ? ` • ${tr("ТТЖ №", "TTJ №")}${esc(hit.room)}` : ""}</div>
          <div>${tr("Связей", "Aloqalar")}: <strong>${hit.degree}</strong> • ${tr("Влияние", "Ta’sir")}: <strong>${hit.influence}</strong></div>
        `;
        tip.classList.remove("hidden");
        positionTip(tip, e.clientX, e.clientY);
      } else {
        tip.classList.add("hidden");
      }
    });

    const endPtr = (e) => {
      if (!_xray.pointerMoved) {
        const w = screenToWorld(canvas, e.clientX, e.clientY);
        const hit = findNodeAtWorld(w.x, w.y);
        _xray.selectedId = hit ? hit.id : null;
        renderXRaySidePanel();
      }
      _xray.dragNode = null;
      _xray.panning = false;
      canvas.classList.remove("is-grabbing");
    };
    canvas.addEventListener("pointerup", endPtr);
    canvas.addEventListener("pointerleave", () => {
      _xray.hoveredId = null;
      tip.classList.add("hidden");
    });

    // Прогоняем 45 быстрых шагов физики перед первым кадром, чтобы граф сразу открылся раскрытым
    for (let k = 0; k < 45; k++) stepXRayPhysics();
    fitXRayCamera();
    if (_xray.selectedId) centerXRayOnNode(_xray.selectedId);
    startXRayLoop();
  }

  window.openSocialXRay = function(focusStudentId = null) {
    if (focusStudentId) _xray.selectedId = focusStudentId;
    _twin.active = false;
    try {
      ensureXRaySubtabButton();
      if (typeof switchTab === "function") switchTab("students", "xray");
      else if (typeof setStudentSubtab === "function") setStudentSubtab("xray");
    } catch (_) {}
  };

  // ============================================================================================
  // БЛОК 3. БЕЗОПАСНАЯ ИНТЕГРАЦИЯ В ИНТЕРФЕЙС ПОРТАЛА (ХУКИ)
  // ============================================================================================
  function ensureXRaySubtabButton() {
    const bar = document.getElementById("studentSubtabs");
    if (!bar) return;
    let btn = document.getElementById("subtabXRayBtn");
    if (!btn) {
      btn = document.createElement("button");
      btn.type = "button";
      btn.id = "subtabXRayBtn";
      btn.className = "subtab-btn";
      btn.dataset.sub = "xray";
      btn.onclick = () => {
        if (typeof setStudentSubtab === "function") setStudentSubtab("xray");
      };
      bar.appendChild(btn);
    }
    const label = tr("Социальный рентген", "Ijtimoiy rentgen");
    if (btn.dataset.lbl !== label) {
      btn.dataset.lbl = label;
      btn.innerHTML = `${TX_ICONS.xray}<span>${esc(label)}</span>`;
    }
    const isAct = typeof activeStudentSubtab !== "undefined" && activeStudentSubtab === "xray";
    btn.classList.toggle("active", isAct);
  }

  function enhanceDormViewSwitcherAndTwin() {
    const area = document.getElementById("studentsContentArea");
    if (!area) return;
    if (typeof activeStudentSubtab === "undefined" || activeStudentSubtab !== "housing") return;
    if (typeof activeHousingFilter === "undefined" || activeHousingFilter !== "dorm") return;

    // Находим переключатель «Карточки | Шахматка»
    const gridBtn = area.querySelector('button[onclick*="setDormViewMode(\'grid\')"]');
    if (!gridBtn || !gridBtn.parentElement) return;

    const pillWrap = gridBtn.parentElement;
    let fpBtn = pillWrap.querySelector(".ttj-floorplan-mode-btn");
    if (!fpBtn) {
      fpBtn = document.createElement("button");
      fpBtn.type = "button";
      fpBtn.className = "pill-sm ttj-floorplan-mode-btn";
      fpBtn.innerHTML = `<span style="display:inline-flex; align-items:center; gap:5px;">${TX_ICONS.floorplan}<span>${tr("План этажей", "Qavatlar rejasi")}</span></span>`;
      fpBtn.onclick = () => {
        _twin.active = true;
        if (typeof renderStudentsSection === "function") renderStudentsSection();
      };
      pillWrap.appendChild(fpBtn);
    }

    if (_twin.active) {
      pillWrap.querySelectorAll(".pill-sm").forEach(b => b.classList.remove("active"));
      fpBtn.classList.add("active");

      // Собираем текущий отфильтрованный список общежития
      let list = getScopedStudentsSafe().filter(s => s.housingType === "dorm");
      if (typeof isTutorOnly === "function" && !isTutorOnly() && typeof activeHousingTutorFilter !== "undefined" && activeHousingTutorFilter !== "all") {
        list = list.filter(s => s.tutorId === activeHousingTutorFilter);
      }
      const roomQ = (document.getElementById("dormRoomSearchInput")?.value || "").trim().toLowerCase();
      if (roomQ) {
        list = list.filter(s =>
          String(s.room || "").toLowerCase().includes(roomQ) ||
          String(s.name || "").toLowerCase().includes(roomQ)
        );
      }

      // Оставляем верхнюю панель фильтров (subtabs-pills) и баннер тютора, а ниже рендерим векторный план
      const children = Array.from(area.children);
      children.forEach(ch => {
        if (!ch.classList.contains("subtabs-pills") && !ch.classList.contains("tg-author-filter-banner")) {
          ch.remove();
        }
      });
      const host = document.createElement("div");
      host.id = "ttjDigitalTwinHost";
      area.appendChild(host);
      renderDormDigitalTwinSection(list, host);
    }
  }

  function installTwinXRayHooks() {
    const origSetDorm = window.setDormViewMode;
    if (typeof origSetDorm === "function" && !origSetDorm.__txWrapped) {
      const w = function() {
        _twin.active = false;
        return origSetDorm.apply(this, arguments);
      };
      w.__txWrapped = true;
      window.setDormViewMode = w;
    }

    const origRenderSt = window.renderStudentsSection;
    if (typeof origRenderSt === "function" && !origRenderSt.__txWrapped) {
      const w = function() {
        ensureXRaySubtabButton();
        if (typeof activeStudentSubtab !== "undefined" && activeStudentSubtab === "xray") {
          const area = document.getElementById("studentsContentArea");
          if (area) renderSocialXRayWorkspace(area);
          return;
        }
        stopXRayLoop();
        const res = origRenderSt.apply(this, arguments);
        enhanceDormViewSwitcherAndTwin();
        return res;
      };
      w.__txWrapped = true;
      window.renderStudentsSection = w;
    }

    const origLang = window.setLanguage;
    if (typeof origLang === "function" && !origLang.__txWrapped) {
      const w = function() {
        const res = origLang.apply(this, arguments);
        ensureXRaySubtabButton();
        const passModal = document.getElementById("ttjRoomPassportModal");
        if (passModal && !passModal.classList.contains("hidden")) renderRoomPassportBody(passModal);
        return res;
      };
      w.__txWrapped = true;
      window.setLanguage = w;
    }

    const origSwitch = window.switchTab;
    if (typeof origSwitch === "function" && !origSwitch.__txWrapped) {
      const w = function(tabName) {
        if (tabName !== "students") stopXRayLoop();
        const res = origSwitch.apply(this, arguments);
        ensureXRaySubtabButton();
        return res;
      };
      w.__txWrapped = true;
      window.switchTab = w;
    }
  }

  ensureTwinXRayStyles();
  installTwinXRayHooks();
  if (getMe()) ensureXRaySubtabButton();

  if (typeof MutationObserver !== "undefined") {
    let tmr = null;
    const obs = new MutationObserver(() => {
      if (tmr) return;
      tmr = setTimeout(() => {
        tmr = null;
        if (getMe()) ensureXRaySubtabButton();
      }, 150);
    });
    obs.observe(document.body, { childList: true, subtree: true });
  }
})();
