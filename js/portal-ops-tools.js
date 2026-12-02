// ==================== MYTUTORS OPERATIONS & RELIABILITY PACK (js/portal-ops-tools.js) ====================
// Независимый модуль: подключается в index.html сразу после <script src="js/portal-atmosphere.js"></script>
// Содержит 2 блока:
//   1. Мобильная перекличка для мероприятий (выбор группы / волонтёров / актива, быстрые переключатели, экспорт DOCX и Excel)
//   2. Снимок базы и бэкап для администратора (экспорт полного/облегчённого JSON в 1 клик, проверка бэкапа, лог синхронизаций)

(function initPortalOpsToolsPack() {
  if (window.__portalOpsToolsLoaded) return;
  window.__portalOpsToolsLoaded = true;

  // ---------- 0. КОНСТАНТЫ И БЕЗОПАСНЫЕ ХЕЛПЕРЫ ----------
  const ROLLCALL_DRAFT_KEY = "mytutors_rollcall_draft_v1";
  const ROLLCALL_HISTORY_KEY = "mytutors_rollcall_history_v1";
  const SYNC_LOG_KEY = "mytutors_sync_log_v1";
  const LAST_BACKUP_META_KEY = "mytutors_last_backup_meta_v1";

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

  function xmlEsc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&apos;");
  }

  function getMe() {
    try { return typeof currentUser !== "undefined" ? currentUser : null; } catch (_) { return null; }
  }

  function getState() {
    try { return (typeof appState !== "undefined" && appState) ? appState : {}; } catch (_) { return {}; }
  }

  function isAdminUser() {
    try {
      if (typeof hasAdminPrivileges === "function") return Boolean(hasAdminPrivileges());
    } catch (_) {}
    const me = getMe();
    return Boolean(me && (me.role === "admin" || me.role === "superadmin"));
  }

  function getScopedStudentsSafe() {
    try {
      if (typeof getRoleScopedStudents === "function") return getRoleScopedStudents() || [];
    } catch (_) {}
    const st = getState();
    return Array.isArray(st.students) ? st.students : [];
  }

  function getStudentVolsSafe(s) {
    if (!s) return [];
    try {
      if (typeof getStudentVolunteers === "function") {
        const arr = getStudentVolunteers(s);
        if (Array.isArray(arr)) return arr;
      }
    } catch (_) {}
    if (Array.isArray(s.volunteers)) return s.volunteers.filter(Boolean);
    if (Array.isArray(s.volunteerDirections)) return s.volunteerDirections.filter(Boolean);
    if (typeof s.volunteer === "string" && s.volunteer.trim()) return [s.volunteer.trim()];
    return [];
  }

  function getVolunteerDirLabel(key) {
    try {
      const dicts = [
        window.VOLUNTEER_CATEGORIES,
        window.VOLUNTEER_DIRECTIONS,
        window.VOLUNTEER_TYPES
      ];
      for (let i = 0; i < dicts.length; i++) {
        if (Array.isArray(dicts[i]) && typeof getLabelFromDict === "function") {
          const lbl = getLabelFromDict(dicts[i], key);
          if (lbl && lbl !== key) return lbl;
        }
      }
    } catch (_) {}
    return String(key || "");
  }

  function playOpsSound(kind = "tap") {
    try {
      if (window.portalUiSounds && typeof window.portalUiSounds.play === "function") {
        window.portalUiSounds.play(kind);
      }
    } catch (_) {}
  }

  function toast(msg, opts) {
    try {
      if (typeof showToast === "function") showToast(msg, opts);
    } catch (_) {}
  }

  function formatBytes(bytes) {
    const b = Number(bytes) || 0;
    if (b < 1024) return `${b} B`;
    if (b < 1024 * 1024) return `${(b / 1024).toFixed(1)} KB`;
    return `${(b / (1024 * 1024)).toFixed(2)} MB`;
  }

  function todayIso() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function nowTimeStr() {
    return new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" });
  }

  function triggerBlobDownload(blob, filename) {
    const url = URL.createObjectURL(blob);
    if (typeof triggerDownload === "function") {
      triggerDownload(url, filename);
    } else {
      const a = document.createElement("a");
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
    }
    setTimeout(() => URL.revokeObjectURL(url), 6000);
  }

  function getWordIcon(size = 16) {
    try {
      if (typeof getBrandIconSvg === "function") {
        const s = getBrandIconSvg("word", size, size);
        if (s && s.includes("<svg")) return s;
      }
    } catch (_) {}
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="#2563eb" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3v4a1 1 0 0 0 1 1h4"/><path d="M17 21h-10a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2h7l5 5v11a2 2 0 0 1 -2 2z"/><path d="M9 12l1.5 5l1.5 -3.5l1.5 3.5l1.5 -5"/></svg>`;
  }

  function getExcelIcon(size = 16) {
    try {
      if (typeof getBrandIconSvg === "function") {
        const s = getBrandIconSvg("excel", size, size);
        if (s && s.includes("<svg")) return s;
      }
    } catch (_) {}
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="#16a34a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3v4a1 1 0 0 0 1 1h4"/><path d="M17 21h-10a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2h7l5 5v11a2 2 0 0 1 -2 2z"/><path d="M8 11h8v7h-8z"/><path d="M8 15h8"/><path d="M11 11v7"/></svg>`;
  }

  const OPS_ICONS = {
    checklist: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M9.615 20h-2.615a2 2 0 0 1 -2 -2v-12a2 2 0 0 1 2 -2h8a2 2 0 0 1 2 2v8"/><path d="M14 19l2 2l4 -4"/><path d="M9 8h4"/><path d="M9 12h2"/></svg>`,
    database: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 6m-8 0a8 3 0 1 0 16 0a8 3 0 1 0 -16 0"/><path d="M4 6v6a8 3 0 0 0 16 0v-6"/><path d="M4 12v6a8 3 0 0 0 16 0v-6"/></svg>`,
    check: `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5l10 -10"/></svg>`,
    x: `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6l-12 12"/><path d="M6 6l12 12"/></svg>`,
    clock: `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0"/><path d="M12 7v5l3 3"/></svg>`,
    download: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2 -2v-2"/><path d="M7 11l5 5l5 -5"/><path d="M12 4l0 12"/></svg>`,
    upload: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2 -2v-2"/><path d="M7 9l5 -5l5 5"/><path d="M12 4l0 12"/></svg>`,
    refresh: `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M20 11a8.1 8.1 0 0 0 -15.5 -2m-.5 -4v4h4"/><path d="M4 13a8.1 8.1 0 0 0 15.5 2m.5 4v-4h-4"/></svg>`,
    history: `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 8l0 4l2 2"/><path d="M3.05 11a9 9 0 1 1 .5 4m-.5 5v-5h5"/></svg>`,
    phone: `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4h4l2 5l-2.5 1.5a11 11 0 0 0 5 5l1.5 -2.5l5 2v4a2 2 0 0 1 -2 2a16 16 0 0 1 -15 -15a2 2 0 0 1 2 -2"/></svg>`,
    copy: `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M8 8m0 2a2 2 0 0 1 2 -2h8a2 2 0 0 1 2 2v8a2 2 0 0 1 -2 2h-8a2 2 0 0 1 -2 -2z"/><path d="M16 8v-2a2 2 0 0 0 -2 -2h-8a2 2 0 0 0 -2 2v8a2 2 0 0 0 2 2h2"/></svg>`,
    trash: `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 7l16 0"/><path d="M10 11l0 6"/><path d="M14 11l0 6"/><path d="M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2 -2l1 -12"/><path d="M9 7v-3a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v3"/></svg>`
  };

  // ---------- 1. СТИЛИ МОДУЛЯ ----------
  function ensureOpsStyles() {
    if (document.getElementById("portalOpsToolsStyles")) return;
    const style = document.createElement("style");
    style.id = "portalOpsToolsStyles";
    style.textContent = `
      /* ===== ОБЩИЕ КНОПКИ ЗАПУСКА OPS TOOLS ===== */
      .ops-trigger-btn {
        display: inline-flex;
        align-items: center;
        gap: 7px;
        height: 40px;
        padding: 0 13px;
        border-radius: 12px;
        border: 1px solid var(--border);
        background: var(--surface);
        color: var(--text);
        font-family: inherit;
        font-size: 13px;
        font-weight: 700;
        cursor: pointer;
        white-space: nowrap;
        transition: border-color 0.16s ease, background-color 0.16s ease, color 0.16s ease, transform 0.14s ease;
      }
      .ops-trigger-btn:hover {
        border-color: var(--accent, #ff6b3d);
        color: var(--accent, #ff6b3d);
        transform: translateY(-1px);
      }
      .ops-trigger-btn.accent-soft {
        border-color: rgba(16, 185, 129, 0.35);
        background: rgba(16, 185, 129, 0.08);
        color: #059669;
      }
      body.dark .ops-trigger-btn.accent-soft {
        color: #34d399;
        background: rgba(16, 185, 129, 0.14);
      }
      .ops-trigger-btn.accent-soft:hover {
        background: #10b981;
        border-color: #10b981;
        color: #ffffff;
      }
      .ops-profile-badge-dot {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        height: 19px;
        padding: 0 7px;
        border-radius: 999px;
        font-size: 10.5px;
        font-weight: 800;
        background: var(--surface-alt);
        border: 1px solid var(--border);
        color: var(--text-muted);
        flex-shrink: 0;
      }
      .ops-profile-badge-dot.warn {
        background: rgba(245, 158, 11, 0.16);
        border-color: rgba(245, 158, 11, 0.35);
        color: #d97706;
      }
      body.dark .ops-profile-badge-dot.warn {
        color: #fbbf24;
      }

      /* ===== 1. МОБИЛЬНАЯ ПЕРЕКЛИЧКА (ROLL CALL MODAL) ===== */
      #opsRollCallModal {
        z-index: 1540 !important;
      }
      #opsRollCallModal .modal-box {
        max-width: 820px;
        width: min(96vw, 820px);
        max-height: 92vh;
        display: flex;
        flex-direction: column;
      }
      #opsRollCallModal .modal-body {
        display: flex;
        flex-direction: column;
        gap: 12px;
        overflow-y: auto;
        flex: 1;
        min-height: 0;
      }
      @media (max-width: 680px) {
        #opsRollCallModal {
          padding: 0 !important;
          align-items: stretch !important;
        }
        #opsRollCallModal .modal-box {
          width: 100vw !important;
          max-width: 100vw !important;
          height: 100dvh !important;
          max-height: 100dvh !important;
          border-radius: 0 !important;
          margin: 0 !important;
        }
      }
      .ops-rc-meta-grid {
        display: grid;
        grid-template-columns: 1.5fr 145px 1fr;
        gap: 8px;
      }
      @media (max-width: 680px) {
        .ops-rc-meta-grid {
          grid-template-columns: 1fr 1fr;
        }
        .ops-rc-meta-grid > :first-child {
          grid-column: 1 / -1;
        }
      }
      .ops-input {
        width: 100%;
        box-sizing: border-box;
        height: 40px;
        padding: 0 12px;
        border-radius: 11px;
        border: 1px solid var(--border);
        background: var(--surface-alt);
        color: var(--text);
        font-family: inherit;
        font-size: 13px;
        font-weight: 600;
        outline: none;
        transition: border-color 0.16s ease, box-shadow 0.16s ease, background-color 0.16s ease;
      }
      .ops-input:focus {
        border-color: var(--accent, #ff6b3d);
        background: var(--surface);
        box-shadow: 0 0 0 3px rgba(var(--accent-rgb, 255, 107, 61), 0.14);
      }
      .ops-rc-source-row {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 8px;
        padding: 10px 12px;
        border-radius: 14px;
        background: var(--surface-alt);
        border: 1px solid var(--border);
      }
      .ops-seg-group {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        padding: 3px;
        border-radius: 11px;
        background: var(--surface);
        border: 1px solid var(--border);
      }
      .ops-seg-btn {
        height: 32px;
        padding: 0 11px;
        border: none;
        border-radius: 8px;
        background: transparent;
        color: var(--text-muted);
        font-family: inherit;
        font-size: 12px;
        font-weight: 700;
        cursor: pointer;
        white-space: nowrap;
        transition: all 0.15s ease;
      }
      .ops-seg-btn:hover {
        color: var(--text);
      }
      .ops-seg-btn.active {
        background: var(--accent, #ff6b3d);
        color: #ffffff;
      }
      .ops-rc-target-wrap {
        min-width: 195px;
        flex: 1 1 195px;
      }
      .ops-rc-stats-bar {
        display: flex;
        flex-direction: column;
        gap: 8px;
        padding: 11px 13px;
        border-radius: 14px;
        background: var(--surface);
        border: 1px solid var(--border);
      }
      .ops-rc-stats-top {
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex-wrap: wrap;
        gap: 8px;
      }
      .ops-rc-counters {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 6px;
      }
      .ops-stat-pill {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        height: 26px;
        padding: 0 10px;
        border-radius: 999px;
        font-size: 12px;
        font-weight: 800;
        border: 1px solid var(--border);
        background: var(--surface-alt);
        color: var(--text);
        font-variant-numeric: tabular-nums;
      }
      .ops-stat-pill.present {
        background: rgba(16, 185, 129, 0.14);
        border-color: rgba(16, 185, 129, 0.34);
        color: #059669;
      }
      .ops-stat-pill.absent {
        background: rgba(239, 68, 68, 0.12);
        border-color: rgba(239, 68, 68, 0.3);
        color: #dc2626;
      }
      .ops-stat-pill.excused {
        background: rgba(245, 158, 11, 0.14);
        border-color: rgba(245, 158, 11, 0.32);
        color: #d97706;
      }
      body.dark .ops-stat-pill.present { color: #34d399; }
      body.dark .ops-stat-pill.absent  { color: #f87171; }
      body.dark .ops-stat-pill.excused { color: #fbbf24; }

      .ops-rc-progress-track {
        width: 100%;
        height: 7px;
        border-radius: 999px;
        background: var(--surface-alt);
        border: 1px solid var(--border);
        overflow: hidden;
        display: flex;
      }
      .ops-rc-prog-present {
        height: 100%;
        background: #10b981;
        transition: width 0.25s ease;
      }
      .ops-rc-prog-excused {
        height: 100%;
        background: #f59e0b;
        transition: width 0.25s ease;
      }
      .ops-rc-controls-row {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 8px;
      }
      .ops-rc-search-box {
        position: relative;
        flex: 1 1 200px;
        min-width: 170px;
      }
      .ops-rc-search-box svg {
        position: absolute;
        left: 11px;
        top: 50%;
        transform: translateY(-50%);
        color: var(--text-muted);
        pointer-events: none;
      }
      .ops-rc-search-box input {
        padding-left: 34px;
        height: 36px;
      }
      .ops-rc-quick-btns {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        flex-wrap: wrap;
      }
      .ops-mini-btn {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        height: 34px;
        padding: 0 11px;
        border-radius: 10px;
        border: 1px solid var(--border);
        background: var(--surface-alt);
        color: var(--text);
        font-family: inherit;
        font-size: 12px;
        font-weight: 700;
        cursor: pointer;
        white-space: nowrap;
        transition: all 0.14s ease;
      }
      .ops-mini-btn:hover {
        border-color: var(--accent, #ff6b3d);
        color: var(--accent, #ff6b3d);
      }
      .ops-mini-btn.ok:hover {
        border-color: #10b981;
        color: #10b981;
      }
      .ops-mini-btn.active {
        background: rgba(var(--accent-rgb, 255, 107, 61), 0.14);
        border-color: var(--accent, #ff6b3d);
        color: var(--accent, #ff6b3d);
      }

      /* Список студентов для мобильной переклички */
      .ops-rc-list {
        display: flex;
        flex-direction: column;
        gap: 7px;
        max-height: 44vh;
        overflow-y: auto;
        padding-right: 3px;
      }
      @media (max-width: 680px) {
        .ops-rc-list {
          max-height: none;
          flex: 1;
        }
      }
      .ops-rc-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        padding: 10px 12px;
        border-radius: 13px;
        background: var(--surface);
        border: 1px solid var(--border);
        cursor: pointer;
        user-select: none;
        -webkit-tap-highlight-color: transparent;
        transition: border-color 0.15s ease, background-color 0.15s ease, transform 0.12s ease;
      }
      .ops-rc-row:hover {
        border-color: rgba(var(--accent-rgb, 255, 107, 61), 0.45);
      }
      .ops-rc-row.is-present {
        background: rgba(16, 185, 129, 0.06);
        border-color: rgba(16, 185, 129, 0.34);
      }
      .ops-rc-row.is-excused {
        background: rgba(245, 158, 11, 0.07);
        border-color: rgba(245, 158, 11, 0.34);
      }
      .ops-rc-row.is-absent {
        background: var(--surface);
      }
      .ops-rc-row-left {
        display: flex;
        align-items: center;
        gap: 10px;
        min-width: 0;
        flex: 1;
      }
      .ops-rc-num {
        width: 26px;
        height: 26px;
        border-radius: 8px;
        background: var(--surface-alt);
        border: 1px solid var(--border);
        color: var(--text-muted);
        font-size: 11.5px;
        font-weight: 800;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        font-variant-numeric: tabular-nums;
      }
      .ops-rc-row.is-present .ops-rc-num {
        background: #10b981;
        border-color: #10b981;
        color: #ffffff;
      }
      .ops-rc-row.is-excused .ops-rc-num {
        background: #f59e0b;
        border-color: #f59e0b;
        color: #ffffff;
      }
      .ops-rc-student-info {
        min-width: 0;
        flex: 1;
      }
      .ops-rc-student-name {
        font-size: 13.5px;
        font-weight: 700;
        color: var(--text);
        line-height: 1.25;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .ops-rc-student-meta {
        font-size: 11.5px;
        color: var(--text-muted);
        margin-top: 2px;
        display: flex;
        align-items: center;
        gap: 6px;
        flex-wrap: wrap;
      }
      .ops-rc-call-link {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 30px;
        height: 30px;
        border-radius: 9px;
        border: 1px solid var(--border);
        background: var(--surface-alt);
        color: var(--text-muted);
        text-decoration: none;
        flex-shrink: 0;
        transition: border-color 0.14s ease, color 0.14s ease;
      }
      .ops-rc-call-link:hover {
        border-color: var(--accent, #ff6b3d);
        color: var(--accent, #ff6b3d);
      }
      .ops-rc-switch-group {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        flex-shrink: 0;
      }
      .ops-rc-st-btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 5px;
        height: 38px;
        padding: 0 11px;
        border-radius: 10px;
        border: 1px solid var(--border);
        background: var(--surface-alt);
        color: var(--text-muted);
        font-family: inherit;
        font-size: 12px;
        font-weight: 700;
        cursor: pointer;
        transition: all 0.14s ease;
      }
      .ops-rc-st-btn.icon-only {
        width: 38px;
        padding: 0;
      }
      .ops-rc-st-btn.present.active {
        background: #10b981;
        border-color: #10b981;
        color: #ffffff;
        box-shadow: 0 4px 12px rgba(16, 185, 129, 0.28);
      }
      .ops-rc-st-btn.excused.active {
        background: #f59e0b;
        border-color: #f59e0b;
        color: #ffffff;
        box-shadow: 0 4px 12px rgba(245, 158, 11, 0.25);
      }
      .ops-rc-st-btn.absent.active {
        background: #ef4444;
        border-color: #ef4444;
        color: #ffffff;
        box-shadow: 0 4px 12px rgba(239, 68, 68, 0.25);
      }
      @media (max-width: 540px) {
        .ops-rc-st-btn .ops-rc-btn-lbl {
          display: none;
        }
        .ops-rc-st-btn {
          width: 40px;
          padding: 0;
        }
      }

      /* История сохранённых перекличек */
      .ops-rc-history-panel {
        padding: 10px 12px;
        border-radius: 12px;
        background: var(--surface-alt);
        border: 1px solid var(--border);
        display: flex;
        flex-direction: column;
        gap: 7px;
      }
      .ops-rc-hist-item {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        padding: 8px 10px;
        border-radius: 10px;
        background: var(--surface);
        border: 1px solid var(--border);
        font-size: 12px;
      }

      /* ===== 2. СНИМОК БАЗЫ, БЭКАП JSON И ЛОГ СИНХРОНИЗАЦИЙ (АДМИН) ===== */
      #opsBackupHubModal {
        z-index: 1545 !important;
      }
      #opsBackupHubModal .modal-box {
        max-width: 820px;
        width: min(95vw, 820px);
      }
      .ops-bk-kpi-grid {
        display: grid;
        grid-template-columns: repeat(4, minmax(0, 1fr));
        gap: 9px;
        margin-bottom: 14px;
      }
      @media (max-width: 680px) {
        .ops-bk-kpi-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
      }
      .ops-bk-kpi {
        padding: 11px 13px;
        border-radius: 13px;
        background: var(--surface-alt);
        border: 1px solid var(--border);
      }
      .ops-bk-kpi-lbl {
        font-size: 10.5px;
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 0.04em;
        color: var(--text-muted);
      }
      .ops-bk-kpi-val {
        font-size: 19px;
        font-weight: 800;
        color: var(--text);
        margin-top: 3px;
        font-variant-numeric: tabular-nums;
      }
      .ops-bk-kpi-sub {
        font-size: 11px;
        color: var(--text-muted);
        margin-top: 2px;
      }
      .ops-bk-panel {
        padding: 13px 15px;
        border-radius: 14px;
        background: var(--surface-alt);
        border: 1px solid var(--border);
        margin-bottom: 12px;
      }
      .ops-bk-panel:last-child {
        margin-bottom: 0;
      }
      .ops-bk-panel-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        flex-wrap: wrap;
        margin-bottom: 10px;
      }
      .ops-bk-panel-title {
        display: inline-flex;
        align-items: center;
        gap: 7px;
        font-size: 12.5px;
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 0.04em;
        color: var(--text);
      }
      .ops-bk-actions-row {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 8px;
      }
      .ops-bk-check {
        display: inline-flex;
        align-items: center;
        gap: 7px;
        font-size: 12px;
        font-weight: 600;
        color: var(--text-muted);
        cursor: pointer;
        user-select: none;
        margin-top: 9px;
      }
      .ops-bk-check input {
        width: 15px;
        height: 15px;
        accent-color: var(--accent, #ff6b3d);
        cursor: pointer;
      }
      .ops-bk-diff-box {
        margin-top: 10px;
        padding: 11px 13px;
        border-radius: 12px;
        background: var(--surface);
        border: 1px solid rgba(56, 189, 248, 0.42);
        display: flex;
        flex-direction: column;
        gap: 8px;
      }
      .ops-bk-diff-grid {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 7px;
      }
      @media (max-width: 580px) {
        .ops-bk-diff-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
      }
      .ops-bk-diff-cell {
        padding: 7px 9px;
        border-radius: 9px;
        background: var(--surface-alt);
        border: 1px solid var(--border);
        font-size: 11.5px;
      }
      .ops-sync-log-list {
        display: flex;
        flex-direction: column;
        gap: 6px;
        max-height: 235px;
        overflow-y: auto;
        padding-right: 3px;
      }
      .ops-sync-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        padding: 8px 10px;
        border-radius: 10px;
        background: var(--surface);
        border: 1px solid var(--border);
        font-size: 12px;
      }
      .ops-sync-row-left {
        display: flex;
        align-items: center;
        gap: 8px;
        min-width: 0;
        flex: 1;
      }
      .ops-sync-dot {
        width: 8px;
        height: 8px;
        border-radius: 50%;
        flex-shrink: 0;
      }
      .ops-sync-dot.ok   { background: #10b981; }
      .ops-sync-dot.warn { background: #f59e0b; }
      .ops-sync-dot.err  { background: #ef4444; }
      .ops-sync-msg {
        font-weight: 600;
        color: var(--text);
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .ops-sync-meta {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        flex-shrink: 0;
        font-size: 11px;
        color: var(--text-muted);
        font-variant-numeric: tabular-nums;
      }
      .ops-sync-dur {
        padding: 1.5px 6px;
        border-radius: 999px;
        background: var(--surface-alt);
        border: 1px solid var(--border);
        font-weight: 700;
      }
    `;
    document.head.appendChild(style);
  }

  // ---------- 2. АВТОНОМНЫЕ ГЕНЕРАТОРЫ DOCX (С ТАБЛИЦЕЙ) И XLSX ДЛЯ ПРОТОКОЛА ПЕРЕКЛИЧКИ ----------
  function colToExcelLetter(idx) {
    let s = "";
    let n = idx + 1;
    while (n > 0) {
      const rem = (n - 1) % 26;
      s = String.fromCharCode(65 + rem) + s;
      n = Math.floor((n - 1) / 26);
    }
    return s;
  }

  function buildAttendanceXlsxBlob(sheetTitle, metaLines, headers, rows) {
    if (typeof buildDocxZipBlob !== "function") return null;
    const safeTitle = String(sheetTitle || "Attendance").replace(/[\\/?*[\]:]/g, "").slice(0, 31) || "Attendance";
    const colWidths = [6, 34, 15, 10, 18, 22];

    const colsXml = `<cols>${colWidths.map((w, i) => `<col min="${i + 1}" max="${i + 1}" width="${w}" customWidth="1"/>`).join("")}</cols>`;
    const rowXmlParts = [];
    let rowNum = 1;

    // Строки заголовка и сводки мероприятия
    metaLines.forEach((line, idx) => {
      const sAttr = idx === 0 ? ' s="3"' : ' s="4"';
      rowXmlParts.push(`<row r="${rowNum}"><c r="A${rowNum}" t="inlineStr"${sAttr}><is><t xml:space="preserve">${xmlEsc(line)}</t></is></c></row>`);
      rowNum++;
    });

    // Пустая строка-разделитель
    rowNum++;

    // Шапка таблицы
    const hdrCells = headers.map((h, ci) => `<c r="${colToExcelLetter(ci)}${rowNum}" t="inlineStr" s="1"><is><t xml:space="preserve">${xmlEsc(h)}</t></is></c>`).join("");
    rowXmlParts.push(`<row r="${rowNum}">${hdrCells}</row>`);
    rowNum++;

    // Строки участников
    rows.forEach((r) => {
      const statusKey = r._status || "absent";
      const cells = r.cells.map((val, ci) => {
        let styleIdx = "0";
        if (ci === 4) {
          styleIdx = statusKey === "present" ? "2" : (statusKey === "excused" ? "5" : "6");
        }
        return `<c r="${colToExcelLetter(ci)}${rowNum}" t="inlineStr" s="${styleIdx}"><is><t xml:space="preserve">${xmlEsc(val)}</t></is></c>`;
      }).join("");
      rowXmlParts.push(`<row r="${rowNum}">${cells}</row>`);
      rowNum++;
    });

    const sheetXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">
  ${colsXml}
  <sheetData>${rowXmlParts.join("")}</sheetData>
</worksheet>`;

    const stylesXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">
  <fonts count="6">
    <font><sz val="11"/><name val="Calibri"/></font>
    <font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font>
    <font><b/><sz val="11"/><color rgb="FF065F46"/><name val="Calibri"/></font>
    <font><b/><sz val="13"/><color rgb="FF0F172A"/><name val="Calibri"/></font>
    <font><b/><sz val="11"/><color rgb="FF92400E"/><name val="Calibri"/></font>
    <font><b/><sz val="11"/><color rgb="FF991B1B"/><name val="Calibri"/></font>
  </fonts>
  <fills count="6">
    <fill><patternFill patternType="none"/></fill>
    <fill><patternFill patternType="gray125"/></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FF1E293B"/></patternFill></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FFD1FAE5"/></patternFill></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FFFEF3C7"/></patternFill></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FFFEE2E2"/></patternFill></fill>
  </fills>
  <borders count="2">
    <border><left/><right/><top/><bottom/><diagonal/></border>
    <border>
      <left style="thin"><color rgb="FFCBD5E1"/></left>
      <right style="thin"><color rgb="FFCBD5E1"/></right>
      <top style="thin"><color rgb="FFCBD5E1"/></top>
      <bottom style="thin"><color rgb="FFCBD5E1"/></bottom>
      <diagonal/>
    </border>
  </borders>
  <cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>
  <cellXfs count="7">
    <xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyBorder="1"/>
    <xf numFmtId="0" fontId="1" fillId="2" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1"/>
    <xf numFmtId="0" fontId="2" fillId="3" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1"/>
    <xf numFmtId="0" fontId="3" fillId="0" borderId="0" xfId="0" applyFont="1"/>
    <xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>
    <xf numFmtId="0" fontId="4" fillId="4" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1"/>
    <xf numFmtId="0" fontId="5" fillId="5" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1"/>
  </cellXfs>
</styleSheet>`;

    const workbookXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
  <sheets><sheet name="${xmlEsc(safeTitle)}" sheetId="1" r:id="rId1"/></sheets>
</workbook>`;

    const wbRelsXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/>
  <Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>
</Relationships>`;

    const rootRelsXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>
</Relationships>`;

    const contentTypesXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>
  <Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>
  <Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.styles+xml"/>
</Types>`;

    const zipBlob = buildDocxZipBlob([
      { name: "[Content_Types].xml", data: contentTypesXml },
      { name: "_rels/.rels", data: rootRelsXml },
      { name: "xl/workbook.xml", data: workbookXml },
      { name: "xl/_rels/workbook.xml.rels", data: wbRelsXml },
      { name: "xl/styles.xml", data: stylesXml },
      { name: "xl/worksheets/sheet1.xml", data: sheetXml }
    ]);
    return new Blob([zipBlob], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });
  }

  function buildDocxTableCell(text, { bold = false, color = "0F172A", fill = "", width = 1500, align = "left", sz = 20 } = {}) {
    const shdXml = fill ? `<w:shd w:val="clear" w:color="auto" w:fill="${fill}"/>` : "";
    const jcXml = align !== "left" ? `<w:jc w:val="${align}"/>` : "";
    const bXml = bold ? "<w:b/>" : "";
    return `<w:tc><w:tcPr><w:tcW w:w="${width}" w:type="dxa"/>${shdXml}<w:vAlign w:val="center"/><w:tcMar><w:top w:w="70" w:type="dxa"/><w:bottom w:w="70" w:type="dxa"/><w:left w:w="100" w:type="dxa"/><w:right w:w="100" w:type="dxa"/></w:tcMar></w:tcPr><w:p><w:pPr>${jcXml}<w:spacing w:before="0" w:after="0"/></w:pPr><w:r><w:rPr><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri" w:cs="Calibri"/>${bXml}<w:color w:val="${color}"/><w:sz w:val="${sz}"/><w:szCs w:val="${sz}"/></w:rPr><w:t xml:space="preserve">${xmlEsc(text)}</w:t></w:r></w:p></w:tc>`;
  }

  function buildAttendanceProtocolDocxBlob(protocol) {
    if (typeof buildDocxZipBlob !== "function" || typeof docxPara !== "function" || typeof docxRun !== "function") {
      return null;
    }

    const uniName = tr(
      "МЕЖДУНАРОДНЫЙ УНИВЕРСИТЕТ ТУРИЗМА И КУЛЬТУРНОГО НАСЛЕДИЯ «ШЁЛКОВЫЙ ПУТЬ»",
      "“IPAK YÖLI” TURIZM VA MADANIY MEROS XALQARO UNIVERSITETI"
    );
    const titleStr = tr("ПРОТОКОЛ ПОСЕЩАЕМОСТИ МЕРОПРИЯТИЯ", "TADBIR QATNAŞÇILARI YÖQLAMA BAYONNOMASI");

    const parts = [];
    parts.push(docxPara(docxRun(uniName, { bold: true, sz: 20, color: "475569" }), { align: "center", after: 60 }));
    parts.push(docxPara(docxRun(titleStr, { bold: true, sz: 28, color: "0F172A" }), { align: "center", after: 140 }));

    const addMeta = (k, v) => {
      parts.push(docxPara(
        docxRun(`${k}: `, { bold: true, sz: 22, color: "334155" }) +
        docxRun(String(v || "—"), { sz: 22, color: "0F172A" }),
        { after: 55 }
      ));
    };

    addMeta(tr("Мероприятие", "Tadbir nomi"), protocol.eventName);
    addMeta(tr("Дата и место", "Sana va joy"), `${protocol.date}${protocol.location ? `  |  ${protocol.location}` : ""}`);
    addMeta(tr("Контингент", "Kontingent"), protocol.targetLabel);
    addMeta(
      tr("Итоги явки", "Qatnaşiş natijasi"),
      `${tr("Присутствовало", "Keldi")}: ${protocol.presentCnt} / ${protocol.totalCnt} (${protocol.pct}%)  |  ${tr("Уваж. причина", "Sababli")}: ${protocol.excusedCnt}  |  ${tr("Отсутствовало", "Kelmadi")}: ${protocol.absentCnt}`
    );

    parts.push(docxPara(docxRun("", { sz: 12 }), { after: 80 }));

    // Настоящая таблица Word (<w:tbl>) на ширину страницы (9638 dxa)
    const colWidths = [600, 3450, 1450, 1550, 2588];
    const headerRow = `<w:tr><w:trPr><w:tblHeader/></w:trPr>${[
      buildDocxTableCell("№", { bold: true, color: "FFFFFF", fill: "1E293B", width: colWidths[0], align: "center" }),
      buildDocxTableCell(tr("Ф.И.О. студента", "Talaba F.I.Ş."), { bold: true, color: "FFFFFF", fill: "1E293B", width: colWidths[1] }),
      buildDocxTableCell(tr("Группа", "Guruh"), { bold: true, color: "FFFFFF", fill: "1E293B", width: colWidths[2], align: "center" }),
      buildDocxTableCell(tr("Статус", "Holati"), { bold: true, color: "FFFFFF", fill: "1E293B", width: colWidths[3], align: "center" }),
      buildDocxTableCell(tr("Телефон / Контакт", "Telefon"), { bold: true, color: "FFFFFF", fill: "1E293B", width: colWidths[4] })
    ].join("")}</w:tr>`;

    const dataRows = protocol.rows.map((r, i) => {
      const rowBg = i % 2 === 1 ? "F8FAFC" : "FFFFFF";
      const stStyle = r.status === "present"
        ? { fill: "D1FAE5", color: "065F46", label: tr("Пришёл", "Keldi") }
        : (r.status === "excused"
          ? { fill: "FEF3C7", color: "92400E", label: tr("Уваж. прич.", "Sababli") }
          : { fill: "FEE2E2", color: "991B1B", label: tr("Отсутствовал", "Kelmadi") });

      return `<w:tr>${[
        buildDocxTableCell(String(i + 1), { fill: rowBg, width: colWidths[0], align: "center" }),
        buildDocxTableCell(r.name, { bold: r.status === "present", fill: rowBg, width: colWidths[1] }),
        buildDocxTableCell(r.group || "—", { fill: rowBg, width: colWidths[2], align: "center" }),
        buildDocxTableCell(stStyle.label, { bold: true, fill: stStyle.fill, color: stStyle.color, width: colWidths[3], align: "center" }),
        buildDocxTableCell(r.phone || "—", { fill: rowBg, width: colWidths[4], color: "475569" })
      ].join("")}</w:tr>`;
    }).join("");

    const tblXml = `<w:tbl>
      <w:tblPr>
        <w:tblW w:w="9638" w:type="dxa"/>
        <w:tblBorders>
          <w:top w:val="single" w:sz="6" w:space="0" w:color="CBD5E1"/>
          <w:left w:val="single" w:sz="6" w:space="0" w:color="CBD5E1"/>
          <w:bottom w:val="single" w:sz="6" w:space="0" w:color="CBD5E1"/>
          <w:right w:val="single" w:sz="6" w:space="0" w:color="CBD5E1"/>
          <w:insideH w:val="single" w:sz="4" w:space="0" w:color="E2E8F0"/>
          <w:insideV w:val="single" w:sz="4" w:space="0" w:color="E2E8F0"/>
        </w:tblBorders>
      </w:tblPr>
      <w:tblGrid>${colWidths.map(w => `<w:gridCol w:w="${w}"/>`).join("")}</w:tblGrid>
      ${headerRow}
      ${dataRows}
    </w:tbl>`;

    parts.push(tblXml);
    parts.push(docxPara(docxRun("", { sz: 16 }), { before: 180, after: 80 }));
    parts.push(docxPara(
      docxRun(`${tr("Ответственный (тютор / организатор)", "Mas’ul (tyutor / taşkilotçi)")}: ______________________   (${protocol.authorName || ""})`, { sz: 22 }),
      { after: 80 }
    ));
    parts.push(docxPara(
      docxRun(`${tr("Сформировано в портале MyTutors", "MyTutors portalida tuzildi")}: ${new Date().toLocaleString("ru-RU")}`, { italic: true, sz: 18, color: "64748B" }),
      { after: 40 }
    ));

    if (typeof buildSimpleTemplateDocxBlob === "function") {
      return buildSimpleTemplateDocxBlob(parts.join(""));
    }

    const docXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>${parts.join("")}<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1134" w:right="1134" w:bottom="1134" w:left="1134"/></w:sectPr></w:body></w:document>`;
    const ctXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>`;
    const relsXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>`;
    return buildDocxZipBlob([
      { name: "[Content_Types].xml", data: ctXml },
      { name: "_rels/.rels", data: relsXml },
      { name: "word/document.xml", data: docXml }
    ]);
  }

  // ---------- 3. МОБИЛЬНАЯ ПЕРЕКЛИЧКА ДЛЯ МЕРОПРИЯТИЙ ----------
  const _rcState = {
    mode: "group",       // "group" | "volunteers" | "activists"
    target: "",          // groupName | "all" | volunteerDirKey | "all_act" | "leaders" | "qalqon"
    eventName: "",
    date: todayIso(),
    location: "",
    search: "",
    filterStatus: "all", // "all" | "present" | "absent" | "excused"
    statuses: {},        // { [studentId]: "present" | "absent" | "excused" }
    showHistory: false
  };

  function loadRollCallDraft() {
    try {
      const raw = JSON.parse(localStorage.getItem(ROLLCALL_DRAFT_KEY) || "null");
      if (raw && typeof raw === "object") {
        if (raw.mode) _rcState.mode = raw.mode;
        if (typeof raw.target === "string") _rcState.target = raw.target;
        if (typeof raw.eventName === "string") _rcState.eventName = raw.eventName;
        if (typeof raw.date === "string" && raw.date) _rcState.date = raw.date;
        if (typeof raw.location === "string") _rcState.location = raw.location;
        if (raw.statuses && typeof raw.statuses === "object") _rcState.statuses = { ...raw.statuses };
      }
    } catch (_) {}
  }

  function saveRollCallDraft() {
    try {
      localStorage.setItem(ROLLCALL_DRAFT_KEY, JSON.stringify({
        mode: _rcState.mode,
        target: _rcState.target,
        eventName: _rcState.eventName,
        date: _rcState.date,
        location: _rcState.location,
        statuses: _rcState.statuses,
        updatedAt: Date.now()
      }));
    } catch (_) {}
  }

  function loadRollCallHistory() {
    try {
      const arr = JSON.parse(localStorage.getItem(ROLLCALL_HISTORY_KEY) || "[]");
      return Array.isArray(arr) ? arr : [];
    } catch (_) {
      return [];
    }
  }

  function saveRollCallHistory(arr) {
    try {
      localStorage.setItem(ROLLCALL_HISTORY_KEY, JSON.stringify(arr.slice(0, 15)));
    } catch (_) {}
  }

  function getRollCallTargetOptions(mode) {
    const students = getScopedStudentsSafe();
    if (mode === "group") {
      const counts = new Map();
      students.forEach(s => {
        const g = String(s && s.group || "").trim();
        if (!g) return;
        counts.set(g, (counts.get(g) || 0) + 1);
      });
      return [...counts.keys()]
        .sort((a, b) => a.localeCompare(b))
        .map(g => ({ value: g, label: `${g} (${counts.get(g)})` }));
    }

    if (mode === "volunteers") {
      const volStudents = students.filter(s => getStudentVolsSafe(s).length > 0);
      const dirCounts = new Map();
      volStudents.forEach(s => {
        getStudentVolsSafe(s).forEach(d => {
          dirCounts.set(d, (dirCounts.get(d) || 0) + 1);
        });
      });
      const opts = [
        { value: "all", label: `${tr("Все волонтёры", "Barça volontyorlar")} (${volStudents.length})` }
      ];
      [...dirCounts.keys()]
        .sort((a, b) => getVolunteerDirLabel(a).localeCompare(getVolunteerDirLabel(b)))
        .forEach(k => {
          opts.push({ value: k, label: `${getVolunteerDirLabel(k)} (${dirCounts.get(k)})` });
        });
      return opts;
    }

    // activists
    const leadersCnt = students.filter(s => s && s.isLeader).length;
    const qalqonCnt = students.filter(s => s && s.isQalqon).length;
    const allActCnt = students.filter(s => s && (s.isLeader || s.isQalqon)).length;
    return [
      { value: "all_act", label: `${tr("Все активисты", "Barça faollar")} (${allActCnt})` },
      { value: "leaders", label: `${tr("Старосты групп", "Guruh sardorlari")} (${leadersCnt})` },
      { value: "qalqon",  label: `Qalqon (${qalqonCnt})` }
    ];
  }

  function getRollCallRoster() {
    const students = getScopedStudentsSafe();
    let list = [];
    if (_rcState.mode === "group") {
      list = students.filter(s => s && String(s.group || "").trim() === _rcState.target);
    } else if (_rcState.mode === "volunteers") {
      list = students.filter(s => {
        const vols = getStudentVolsSafe(s);
        if (!vols.length) return false;
        if (!_rcState.target || _rcState.target === "all") return true;
        return vols.includes(_rcState.target);
      });
    } else {
      list = students.filter(s => {
        if (!s) return false;
        if (_rcState.target === "leaders") return Boolean(s.isLeader);
        if (_rcState.target === "qalqon") return Boolean(s.isQalqon);
        return Boolean(s.isLeader || s.isQalqon);
      });
    }
    return list.sort((a, b) => String(a.name || "").localeCompare(String(b.name || "")));
  }

  function getRollCallTargetReadableLabel() {
    if (_rcState.mode === "group") {
      return `${tr("Учебная группа", "Öquv guruhi")}: ${_rcState.target || "—"}`;
    }
    if (_rcState.mode === "volunteers") {
      if (!_rcState.target || _rcState.target === "all") {
        return tr("Волонтёры (все направления)", "Volontyorlar (barça yönalişlar)");
      }
      return `${tr("Волонтёры", "Volontyorlar")}: ${getVolunteerDirLabel(_rcState.target)}`;
    }
    if (_rcState.target === "leaders") return tr("Старосты групп", "Guruh sardorlari");
    if (_rcState.target === "qalqon") return tr("Участники Qalqon", "Qalqon a’zolari");
    return tr("Актив студентов (Старосты и Qalqon)", "Talaba faollari (Sardorlar va Qalqon)");
  }

  function buildCurrentRollCallProtocol() {
    const roster = getRollCallRoster();
    const rows = roster.map(s => {
      const st = _rcState.statuses[s.id] || "absent";
      return {
        id: s.id,
        name: s.name || "—",
        group: s.group || "—",
        course: s.course || "",
        phone: s.phone || "",
        status: st
      };
    });
    const totalCnt = rows.length;
    const presentCnt = rows.filter(r => r.status === "present").length;
    const excusedCnt = rows.filter(r => r.status === "excused").length;
    const absentCnt = totalCnt - presentCnt - excusedCnt;
    const pct = totalCnt ? Math.round((presentCnt / totalCnt) * 100) : 0;
    const me = getMe();

    return {
      eventName: String(_rcState.eventName || "").trim() || tr("Мероприятие университета", "Universitet tadbiri"),
      date: _rcState.date || todayIso(),
      location: String(_rcState.location || "").trim(),
      mode: _rcState.mode,
      target: _rcState.target,
      targetLabel: getRollCallTargetReadableLabel(),
      authorName: me ? (me.name || "") : "",
      totalCnt,
      presentCnt,
      excusedCnt,
      absentCnt,
      pct,
      rows
    };
  }

  function renderRollCallStatsAndList() {
    const proto = buildCurrentRollCallProtocol();
    const statsHost = document.getElementById("opsRcStatsHost");
    const listHost = document.getElementById("opsRcListHost");
    if (!statsHost || !listHost) return;

    const presentPct = proto.totalCnt ? (proto.presentCnt / proto.totalCnt) * 100 : 0;
    const excusedPct = proto.totalCnt ? (proto.excusedCnt / proto.totalCnt) * 100 : 0;

    statsHost.innerHTML = `
      <div class="ops-rc-stats-bar">
        <div class="ops-rc-stats-top">
          <div class="ops-rc-counters">
            <span class="ops-stat-pill present">${OPS_ICONS.check}<span>${tr("Пришли", "Keldi")}: ${proto.presentCnt} (${proto.pct}%)</span></span>
            <span class="ops-stat-pill absent">${OPS_ICONS.x}<span>${tr("Нет", "Kelmadi")}: ${proto.absentCnt}</span></span>
            ${proto.excusedCnt ? `<span class="ops-stat-pill excused">${OPS_ICONS.clock}<span>${tr("Уваж.", "Sababli")}: ${proto.excusedCnt}</span></span>` : ""}
            <span class="ops-stat-pill">${tr("Всего", "Jami")}: ${proto.totalCnt}</span>
          </div>
          <div class="ops-rc-quick-btns">
            <button type="button" class="ops-mini-btn ok" onclick="opsRollCallMarkAll('present')">${OPS_ICONS.check}<span>${tr("Все пришли", "Barçasi keldi")}</span></button>
            <button type="button" class="ops-mini-btn" onclick="opsRollCallMarkAll('absent')">${tr("Сбросить", "Tozalaş")}</button>
          </div>
        </div>
        <div class="ops-rc-progress-track">
          <div class="ops-rc-prog-present" style="width:${presentPct.toFixed(1)}%;"></div>
          <div class="ops-rc-prog-excused" style="width:${excusedPct.toFixed(1)}%;"></div>
        </div>
      </div>
    `;

    // Фильтруем по поиску и статусу
    const q = String(_rcState.search || "").trim().toLowerCase();
    const visible = proto.rows.filter(r => {
      if (_rcState.filterStatus !== "all" && r.status !== _rcState.filterStatus) return false;
      if (q) {
        const hay = `${r.name} ${r.group} ${r.phone}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (!proto.rows.length) {
      listHost.innerHTML = `<div class="st-meta" style="text-align:center; padding:26px 12px;">${tr("В выбранной группе или категории пока нет студентов.", "Tanlangan guruh yoki toifada talabalar topilmadi.")}</div>`;
      return;
    }

    if (!visible.length) {
      listHost.innerHTML = `<div class="st-meta" style="text-align:center; padding:22px 12px;">${tr("По текущему фильтру совпадений нет.", "Joriy filtr böyiça mos talabalar yöq.")}</div>`;
      return;
    }

    listHost.innerHTML = visible.map((r, idx) => {
      const safeId = esc(r.id);
      const digits = String(r.phone || "").replace(/\D/g, "");
      const callHtml = digits
        ? `<a href="tel:+${digits}" class="ops-rc-call-link" onclick="event.stopPropagation()" title="${esc(r.phone)}">${OPS_ICONS.phone}</a>`
        : "";
      return `
        <div class="ops-rc-row is-${r.status}" onclick="opsRollCallToggleRow('${safeId}')">
          <div class="ops-rc-row-left">
            <span class="ops-rc-num">${idx + 1}</span>
            <div class="ops-rc-student-info">
              <div class="ops-rc-student-name">${esc(r.name)}</div>
              <div class="ops-rc-student-meta">
                <span>${esc(r.group)}</span>
                ${r.course ? `<span>• ${esc(r.course)} ${tr("курс", "kurs")}</span>` : ""}
                ${r.phone ? `<span>• ${esc(r.phone)}</span>` : ""}
              </div>
            </div>
          </div>
          ${callHtml}
          <div class="ops-rc-switch-group" onclick="event.stopPropagation()">
            <button type="button" class="ops-rc-st-btn present ${r.status === "present" ? "active" : ""}" onclick="opsRollCallSetStatus('${safeId}', 'present')" title="${tr("Пришёл", "Keldi")}">
              ${OPS_ICONS.check}
              <span class="ops-rc-btn-lbl">${tr("Пришёл", "Keldi")}</span>
            </button>
            <button type="button" class="ops-rc-st-btn excused icon-only ${r.status === "excused" ? "active" : ""}" onclick="opsRollCallSetStatus('${safeId}', 'excused')" title="${tr("Уважительная причина", "Sababli")}">
              ${OPS_ICONS.clock}
            </button>
            <button type="button" class="ops-rc-st-btn absent ${r.status === "absent" ? "active" : ""}" onclick="opsRollCallSetStatus('${safeId}', 'absent')" title="${tr("Нет", "Kelmadi")}">
              ${OPS_ICONS.x}
              <span class="ops-rc-btn-lbl">${tr("Нет", "Yöq")}</span>
            </button>
          </div>
        </div>
      `;
    }).join("");
  }

  function renderRollCallTargetSelector() {
    const opts = getRollCallTargetOptions(_rcState.mode);
    if (!opts.length) {
      _rcState.target = "";
      const wrap = document.getElementById("opsRcTargetWrap");
      if (wrap) wrap.innerHTML = `<div class="st-meta" style="padding:8px;">${tr("Нет доступных списков", "Mavjud röyxatlar yöq")}</div>`;
      return;
    }
    if (!opts.some(o => o.value === _rcState.target)) {
      _rcState.target = opts[0].value;
    }

    const onTargetChange = (val) => {
      _rcState.target = val;
      saveRollCallDraft();
      playOpsSound("tap");
      if (typeof renderCustomSelect === "function") {
        renderCustomSelect("opsRcTargetWrap", opts, val, onTargetChange);
      }
      renderRollCallStatsAndList();
    };

    if (typeof renderCustomSelect === "function") {
      renderCustomSelect("opsRcTargetWrap", opts, _rcState.target, onTargetChange);
    }
  }

  function renderRollCallHistoryPanel() {
    const host = document.getElementById("opsRcHistoryHost");
    if (!host) return;
    if (!_rcState.showHistory) {
      host.innerHTML = "";
      return;
    }
    const hist = loadRollCallHistory();
    if (!hist.length) {
      host.innerHTML = `<div class="ops-rc-history-panel"><div class="st-meta">${tr("Сохранённых протоколов переклички пока нет.", "Saqlangan yöqlama bayonnomalari hali yöq.")}</div></div>`;
      return;
    }
    host.innerHTML = `
      <div class="ops-rc-history-panel">
        <div style="font-size:11.5px; font-weight:800; text-transform:uppercase; color:var(--text-muted);">${tr("Недавние протоколы переклички", "Oxirgi yöqlama bayonnomalari")} (${hist.length})</div>
        ${hist.map(h => `
          <div class="ops-rc-hist-item">
            <div style="min-width:0; flex:1;">
              <div style="font-weight:700; color:var(--text); overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${esc(h.eventName)}</div>
              <div class="st-meta">${esc(h.date)} • ${esc(h.targetLabel)} • <strong>${h.presentCnt}/${h.totalCnt} (${h.pct}%)</strong></div>
            </div>
            <div style="display:inline-flex; gap:5px; flex-shrink:0;">
              <button type="button" class="ops-mini-btn" style="height:28px; padding:0 9px;" onclick="opsLoadSavedRollCall('${esc(h.id)}')">${tr("Открыть", "Oçiş")}</button>
              <button type="button" class="ops-mini-btn" style="height:28px; width:28px; padding:0; justify-content:center;" onclick="opsDeleteSavedRollCall('${esc(h.id)}')" title="${tr("Удалить", "Öçiriş")}">${OPS_ICONS.trash}</button>
            </div>
          </div>
        `).join("")}
      </div>
    `;
  }

  function renderRollCallModalContent() {
    const modal = document.getElementById("opsRollCallModal");
    if (!modal) return;
    const histCnt = loadRollCallHistory().length;

    modal.innerHTML = `
      <div class="modal-box lg" onclick="event.stopPropagation()">
        <div class="modal-head">
          <div>
            <h3 class="modal-title">${tr("Мобильная перекличка мероприятия", "Tadbir mobil yöqlamasi")}</h3>
            <div class="st-meta">${tr("Быстрые отметки «Пришёл / Нет» с телефона и готовый протокол в DOCX или Excel", "Telefondan tezkor «Keldi / Yöq» belgilari va DOCX / Excel bayonnomasi")}</div>
          </div>
          <div style="display:inline-flex; align-items:center; gap:6px;">
            <button type="button" class="ops-mini-btn ${_rcState.showHistory ? "active" : ""}" onclick="opsToggleRollCallHistory()" title="${tr("История протоколов", "Bayonnomalar tarixi")}">
              ${OPS_ICONS.history}
              <span>${histCnt}</span>
            </button>
            <button type="button" class="icon-circle-btn sm" onclick="closeModal('opsRollCallModal')">
              ${OPS_ICONS.x}
            </button>
          </div>
        </div>

        <div class="modal-body">
          <div id="opsRcHistoryHost"></div>

          <div class="ops-rc-meta-grid">
            <input type="text" id="opsRcEventInput" class="ops-input" value="${esc(_rcState.eventName)}" placeholder="${tr("Название мероприятия (напр. Форум молодёжи)", "Tadbir nomi (mas. Yoşlar forumi)")}" />
            <input type="date" id="opsRcDateInput" class="ops-input" value="${esc(_rcState.date)}" />
            <input type="text" id="opsRcLocInput" class="ops-input" value="${esc(_rcState.location)}" placeholder="${tr("Место / аудитория (необяз.)", "Joy / auditoriya (ixtiyoriy)")}" />
          </div>

          <div class="ops-rc-source-row">
            <div class="ops-seg-group">
              <button type="button" class="ops-seg-btn ${_rcState.mode === "group" ? "active" : ""}" onclick="opsRollCallSetMode('group')">${tr("Группа", "Guruh")}</button>
              <button type="button" class="ops-seg-btn ${_rcState.mode === "volunteers" ? "active" : ""}" onclick="opsRollCallSetMode('volunteers')">${tr("Волонтёры", "Volontyorlar")}</button>
              <button type="button" class="ops-seg-btn ${_rcState.mode === "activists" ? "active" : ""}" onclick="opsRollCallSetMode('activists')">${tr("Актив", "Faollar")}</button>
            </div>
            <div class="custom-select ops-rc-target-wrap" id="opsRcTargetWrap"></div>
          </div>

          <div id="opsRcStatsHost"></div>

          <div class="ops-rc-controls-row">
            <div class="ops-rc-search-box">
              <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><path d="M10 10m-7 0a7 7 0 1 0 14 0a7 7 0 1 0 -14 0"/><path d="M21 21l-6 -6"/></svg>
              <input type="text" id="opsRcSearchInput" class="ops-input" value="${esc(_rcState.search)}" placeholder="${tr("Поиск участника по ФИО...", "Qatnaşçini F.I.Ş. böyiça qidiriş...")}" autocomplete="off" />
            </div>
            <div class="ops-seg-group">
              <button type="button" class="ops-seg-btn ${_rcState.filterStatus === "all" ? "active" : ""}" onclick="opsRollCallSetFilter('all')">${tr("Все", "Barçasi")}</button>
              <button type="button" class="ops-seg-btn ${_rcState.filterStatus === "present" ? "active" : ""}" onclick="opsRollCallSetFilter('present')">${tr("Пришли", "Keldi")}</button>
              <button type="button" class="ops-seg-btn ${_rcState.filterStatus === "absent" ? "active" : ""}" onclick="opsRollCallSetFilter('absent')">${tr("Нет", "Kelmadi")}</button>
            </div>
          </div>

          <div class="ops-rc-list" id="opsRcListHost"></div>
        </div>

        <div class="modal-foot" style="justify-content:space-between; flex-wrap:wrap; gap:8px;">
          <button type="button" class="btn-export" onclick="opsSaveCurrentRollCallToHistory()">
            ${OPS_ICONS.check}
            <span>${tr("Сохранить в журнал", "Jurnalga saqlaş")}</span>
          </button>
          <div style="display:inline-flex; align-items:center; gap:8px; flex-wrap:wrap;">
            <button type="button" class="btn-export" onclick="opsExportRollCallExcel()">
              ${getExcelIcon(16)}
              <span>Excel</span>
            </button>
            <button type="button" class="btn-blue" onclick="opsExportRollCallDocx()">
              ${getWordIcon(16)}
              <span>${tr("Протокол DOCX", "Bayonnoma DOCX")}</span>
            </button>
          </div>
        </div>
      </div>
    `;

    const evInp = document.getElementById("opsRcEventInput");
    const dtInp = document.getElementById("opsRcDateInput");
    const lcInp = document.getElementById("opsRcLocInput");
    const srInp = document.getElementById("opsRcSearchInput");

    if (evInp) evInp.addEventListener("input", () => { _rcState.eventName = evInp.value; saveRollCallDraft(); });
    if (dtInp) dtInp.addEventListener("change", () => { _rcState.date = dtInp.value; saveRollCallDraft(); });
    if (lcInp) lcInp.addEventListener("input", () => { _rcState.location = lcInp.value; saveRollCallDraft(); });
    if (srInp) srInp.addEventListener("input", () => { _rcState.search = srInp.value; renderRollCallStatsAndList(); });

    renderRollCallHistoryPanel();
    renderRollCallTargetSelector();
    renderRollCallStatsAndList();
  }

  window.openAttendanceRollCallModal = function(presetMode = "", presetTarget = "") {
    loadRollCallDraft();
    if (presetMode) _rcState.mode = presetMode;
    if (presetTarget) _rcState.target = presetTarget;
    if (!_rcState.date) _rcState.date = todayIso();
    _rcState.search = "";
    _rcState.filterStatus = "all";
    _rcState.showHistory = false;

    let modal = document.getElementById("opsRollCallModal");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "opsRollCallModal";
      modal.className = "modal-backdrop hidden";
      modal.addEventListener("click", () => {
        if (typeof closeModal === "function") closeModal("opsRollCallModal");
        else modal.classList.add("hidden");
      });
      document.body.appendChild(modal);
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && !modal.classList.contains("hidden")) modal.classList.add("hidden");
      });
    }

    renderRollCallModalContent();
    modal.classList.remove("hidden");
    playOpsSound("tap");
  };

  window.opsRollCallSetMode = function(mode) {
    _rcState.mode = mode;
    _rcState.target = "";
    _rcState.filterStatus = "all";
    saveRollCallDraft();
    playOpsSound("tap");
    renderRollCallModalContent();
  };

  window.opsRollCallSetFilter = function(f) {
    _rcState.filterStatus = f;
    playOpsSound("tap");
    renderRollCallModalContent();
  };

  window.opsRollCallSetStatus = function(studentId, status) {
    if (!studentId) return;
    _rcState.statuses[studentId] = status;
    saveRollCallDraft();
    playOpsSound(status === "present" ? "tap" : "tap");
    renderRollCallStatsAndList();
  };

  window.opsRollCallToggleRow = function(studentId) {
    if (!studentId) return;
    const cur = _rcState.statuses[studentId] || "absent";
    _rcState.statuses[studentId] = (cur === "present") ? "absent" : "present";
    saveRollCallDraft();
    playOpsSound("tap");
    renderRollCallStatsAndList();
  };

  window.opsRollCallMarkAll = function(status) {
    const roster = getRollCallRoster();
    roster.forEach(s => {
      if (s && s.id) _rcState.statuses[s.id] = status;
    });
    saveRollCallDraft();
    playOpsSound(status === "present" ? "save" : "tap");
    renderRollCallStatsAndList();
  };

  window.opsToggleRollCallHistory = function() {
    _rcState.showHistory = !_rcState.showHistory;
    playOpsSound("tap");
    renderRollCallModalContent();
  };

  window.opsSaveCurrentRollCallToHistory = function() {
    const proto = buildCurrentRollCallProtocol();
    if (!proto.totalCnt) {
      toast(tr("Список участников пуст", "Qatnaşçilar röyxati böş"), { type: "warning" });
      return;
    }
    const hist = loadRollCallHistory();
    const record = {
      id: `rc_${Date.now()}`,
      eventName: proto.eventName,
      date: proto.date,
      location: proto.location,
      mode: proto.mode,
      target: proto.target,
      targetLabel: proto.targetLabel,
      totalCnt: proto.totalCnt,
      presentCnt: proto.presentCnt,
      excusedCnt: proto.excusedCnt,
      absentCnt: proto.absentCnt,
      pct: proto.pct,
      statuses: { ..._rcState.statuses }
    };
    hist.unshift(record);
    saveRollCallHistory(hist);
    playOpsSound("save");
    toast(`${tr("Протокол сохранён в журнал", "Bayonnoma jurnalga saqlandi")} (${proto.presentCnt}/${proto.totalCnt})`);
    renderRollCallModalContent();
  };

  window.opsLoadSavedRollCall = function(id) {
    const item = loadRollCallHistory().find(h => h.id === id);
    if (!item) return;
    _rcState.mode = item.mode || "group";
    _rcState.target = item.target || "";
    _rcState.eventName = item.eventName || "";
    _rcState.date = item.date || todayIso();
    _rcState.location = item.location || "";
    _rcState.statuses = { ...(item.statuses || {}) };
    _rcState.showHistory = false;
    saveRollCallDraft();
    playOpsSound("tap");
    renderRollCallModalContent();
    toast(tr("Протокол загружен", "Bayonnoma yuklandi"));
  };

  window.opsDeleteSavedRollCall = function(id) {
    const next = loadRollCallHistory().filter(h => h.id !== id);
    saveRollCallHistory(next);
    playOpsSound("tap");
    renderRollCallModalContent();
  };

  window.opsExportRollCallDocx = function() {
    const proto = buildCurrentRollCallProtocol();
    if (!proto.totalCnt) {
      toast(tr("Список участников пуст", "Qatnaşçilar röyxati böş"), { type: "warning" });
      return;
    }
    if (window.portalProgressBar) window.portalProgressBar.pulse();
    const blob = buildAttendanceProtocolDocxBlob(proto);
    if (!blob) {
      toast(tr("Модуль DOCX недоступен", "DOCX moduli mavjud emas"), { type: "error" });
      return;
    }
    const slug = String(proto.target || proto.mode).replace(/[^A-Za-z0-9_-]+/g, "_");
    triggerBlobDownload(blob, `Protocol_Attendance_${slug}_${proto.date}.docx`);
    playOpsSound("complete");
    toast(`${tr("Протокол посещаемости выгружен в Word (DOCX)", "Yöqlama bayonnomasi Word (DOCX) da yuklandi")} (${proto.presentCnt}/${proto.totalCnt})`);
  };

  window.opsExportRollCallExcel = function() {
    const proto = buildCurrentRollCallProtocol();
    if (!proto.totalCnt) {
      toast(tr("Список участников пуст", "Qatnaşçilar röyxati böş"), { type: "warning" });
      return;
    }
    if (window.portalProgressBar) window.portalProgressBar.pulse();

    const metaLines = [
      `${tr("ПРОТОКОЛ ПОСЕЩАЕМОСТИ", "YÖQLAMA BAYONNOMASI")}: ${proto.eventName}`,
      `${tr("Дата", "Sana")}: ${proto.date}${proto.location ? ` | ${tr("Место", "Joy")}: ${proto.location}` : ""} | ${proto.targetLabel}`,
      `${tr("Присутствовало", "Keldi")}: ${proto.presentCnt} / ${proto.totalCnt} (${proto.pct}%) | ${tr("Уваж. причина", "Sababli")}: ${proto.excusedCnt} | ${tr("Отсутствовало", "Kelmadi")}: ${proto.absentCnt}`
    ];
    const headers = [
      "№",
      tr("Ф.И.О. студента", "Talaba F.I.Ş."),
      tr("Группа", "Guruh"),
      tr("Курс", "Kurs"),
      tr("Статус", "Holati"),
      tr("Телефон", "Telefon")
    ];
    const rows = proto.rows.map((r, i) => ({
      _status: r.status,
      cells: [
        String(i + 1),
        r.name,
        r.group,
        String(r.course || ""),
        r.status === "present"
          ? tr("Пришёл", "Keldi")
          : (r.status === "excused" ? tr("Уваж. причина", "Sababli") : tr("Отсутствовал", "Kelmadi")),
        r.phone || "—"
      ]
    }));

    const slug = String(proto.target || proto.mode).replace(/[^A-Za-z0-9_-]+/g, "_");
    const xlsxBlob = buildAttendanceXlsxBlob(tr("Перекличка", "Yöqlama"), metaLines, headers, rows);
    if (xlsxBlob) {
      triggerBlobDownload(xlsxBlob, `Protocol_Attendance_${slug}_${proto.date}.xlsx`);
      playOpsSound("complete");
      toast(`${tr("Протокол выгружен в Excel (.xlsx)", "Bayonnoma Excel (.xlsx) da yuklandi")} (${proto.presentCnt}/${proto.totalCnt})`);
      return;
    }

    const csv = "\uFEFF" + [
      ...metaLines.map(l => `"${l.replace(/"/g, '""')}"`),
      "",
      headers.map(h => `"${h}"`).join(";"),
      ...rows.map(r => r.cells.map(v => `"${String(v).replace(/"/g, '""')}"`).join(";"))
    ].join("\r\n");
    triggerBlobDownload(new Blob([csv], { type: "text/csv;charset=utf-8;" }), `Protocol_Attendance_${slug}_${proto.date}.csv`);
    playOpsSound("complete");
    toast(tr("Протокол выгружен в Excel", "Bayonnoma Excel da yuklandi"));
  };

  // ---------- 4. ЛОГ СИНХРОНИЗАЦИЙ И СНИМОК БАЗЫ (JSON БЭКАП ДЛЯ АДМИНА) ----------
  let _syncLogFilter = "all"; // "all" | "drive" | "err"
  let _inspectedBackupData = null;

  function loadSyncLog() {
    try {
      const arr = JSON.parse(localStorage.getItem(SYNC_LOG_KEY) || "[]");
      return Array.isArray(arr) ? arr : [];
    } catch (_) {
      return [];
    }
  }

  function appendSyncLogEntry({ scope = "drive", status = "ok", message = "", durationMs = null }) {
    const list = loadSyncLog();
    const d = new Date();
    const entry = {
      id: `sl_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
      ts: Date.now(),
      date: todayIso(),
      time: d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" }),
      scope,  // "drive" | "local" | "backup"
      status, // "ok" | "warn" | "err"
      message: String(message || ""),
      durationMs: typeof durationMs === "number" ? Math.max(0, Math.round(durationMs)) : null
    };
    list.unshift(entry);
    try {
      localStorage.setItem(SYNC_LOG_KEY, JSON.stringify(list.slice(0, 45)));
    } catch (_) {}
    const modal = document.getElementById("opsBackupHubModal");
    if (modal && !modal.classList.contains("hidden")) {
      renderBackupHubModalBody();
    }
  }

  function loadLastBackupMeta() {
    try {
      return JSON.parse(localStorage.getItem(LAST_BACKUP_META_KEY) || "null");
    } catch (_) {
      return null;
    }
  }

  function saveLastBackupMeta(meta) {
    try {
      localStorage.setItem(LAST_BACKUP_META_KEY, JSON.stringify(meta));
    } catch (_) {}
  }

  function getDatabaseCounts(stateObj) {
    const st = stateObj && typeof stateObj === "object" ? stateObj : {};
    const diariesTotal =
      (st.dormLogs || []).length +
      (st.rentLogs || []).length +
      (st.monitoring || []).length +
      (st.psychLogs || []).length +
      (st.preventiveLogs || []).length +
      (st.parentMeetings || []).length +
      (st.sportLogs || []).length +
      (st.dormPedagogueLogs || []).length +
      (st.womensCouncilLogs || []).length;
    return {
      students: (st.students || []).length,
      users: (st.users || []).length,
      posts: (st.tgPosts || []).length,
      diaries: diariesTotal,
      chats: (st.chats || []).length,
      tasks: (st.tasks || []).length
    };
  }

  function estimateLocalStorageUsageBytes() {
    let bytes = 0;
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i) || "";
        const v = localStorage.getItem(k) || "";
        bytes += (k.length + v.length) * 2;
      }
    } catch (_) {}
    return bytes;
  }

  function stripBase64Deep(val) {
    if (typeof val === "string") {
      return val.startsWith("data:") ? "" : val;
    }
    if (Array.isArray(val)) {
      return val
        .map(stripBase64Deep)
        .filter(x => x !== "");
    }
    if (val && typeof val === "object") {
      const out = {};
      Object.keys(val).forEach(k => {
        out[k] = stripBase64Deep(val[k]);
      });
      return out;
    }
    return val;
  }

  window.exportDatabaseBackupJson = function(liteMode = false) {
    if (!isAdminUser()) {
      toast(tr("Доступно только администраторам", "Faqat administratorlar uçun"), { type: "warning" });
      return;
    }
    if (window.portalProgressBar) window.portalProgressBar.pulse();

    const st = getState();
    const me = getMe();
    const dataPayload = liteMode ? stripBase64Deep(st) : st;
    const counts = getDatabaseCounts(st);

    const snapshot = {
      format: "MyTutors_Backup_v1",
      exportedAt: new Date().toISOString(),
      exportedBy: me ? { id: me.id, name: me.name || "", role: me.role || "" } : null,
      liteMode: Boolean(liteMode),
      counts,
      data: dataPayload
    };

    const jsonStr = JSON.stringify(snapshot, null, 2);
    const blob = new Blob([jsonStr], { type: "application/json;charset=utf-8" });
    const now = new Date();
    const stamp = `${todayIso()}_${String(now.getHours()).padStart(2, "0")}-${String(now.getMinutes()).padStart(2, "0")}`;
    const filename = `MyTutors_Backup${liteMode ? "_Lite" : ""}_${stamp}.json`;

    triggerBlobDownload(blob, filename);

    const meta = {
      ts: Date.now(),
      date: todayIso(),
      time: nowTimeStr(),
      size: blob.size,
      students: counts.students,
      liteMode: Boolean(liteMode),
      filename
    };
    saveLastBackupMeta(meta);
    appendSyncLogEntry({
      scope: "backup",
      status: "ok",
      message: `${tr("Снимок JSON выгружен", "JSON zaxira yuklab olindi")}: ${filename} (${formatBytes(blob.size)})`
    });
    playOpsSound("complete");
    toast(`${tr("Бэкап базы сохранён", "Baza zaxirasi saqlandi")} (${formatBytes(blob.size)})`);

    const modal = document.getElementById("opsBackupHubModal");
    if (modal && !modal.classList.contains("hidden")) {
      renderBackupHubModalBody();
    }
    syncOpsProfileMenuControls();
  };

  window.handleInspectBackupFileInput = function(e) {
    const file = e.target && e.target.files && e.target.files[0];
    if (e.target) e.target.value = "";
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || ""));
        const dataObj = (parsed && parsed.format === "MyTutors_Backup_v1" && parsed.data)
          ? parsed.data
          : parsed;
        if (!dataObj || !Array.isArray(dataObj.students)) {
          toast(tr("Некорректный файл бэкапа: не найден список студентов", "Notöğri zaxira fayli: talabalar röyxati topilmadi"), { type: "error" });
          return;
        }
        _inspectedBackupData = {
          filename: file.name,
          size: file.size,
          exportedAt: parsed.exportedAt || "",
          exportedBy: parsed.exportedBy ? parsed.exportedBy.name : "",
          counts: getDatabaseCounts(dataObj),
          rawState: dataObj
        };
        playOpsSound("tap");
        renderBackupHubModalBody();
      } catch (err) {
        toast(tr("Ошибка чтения JSON файла", "JSON faylni öqişda xatolik"), { type: "error" });
      }
    };
    reader.readAsText(file, "utf-8");
  };

  window.opsClearInspectedBackup = function() {
    _inspectedBackupData = null;
    renderBackupHubModalBody();
  };

  window.opsRestoreInspectedBackupLocally = function(btnEl) {
    if (!isAdminUser() || !_inspectedBackupData || !_inspectedBackupData.rawState) return;
    if (btnEl && btnEl.dataset.armed !== "1") {
      btnEl.dataset.armed = "1";
      btnEl.textContent = tr("Нажмите ещё раз для подтверждения", "Tasdiqlaş uçun yana bir bor bosing");
      setTimeout(() => {
        if (btnEl) {
          btnEl.dataset.armed = "0";
          btnEl.textContent = tr("Восстановить в текущей сессии", "Joriy sessiyaga tiklaş");
        }
      }, 4500);
      return;
    }

    try {
      const target = getState();
      const restored = _inspectedBackupData.rawState;
      Object.keys(restored).forEach(k => {
        target[k] = restored[k];
      });
      if (typeof saveState === "function") saveState();
      appendSyncLogEntry({
        scope: "backup",
        status: "warn",
        message: `${tr("Локальное восстановление из файла", "Fayldan lokal tiklaş")}: ${_inspectedBackupData.filename}`
      });
      _inspectedBackupData = null;
      if (typeof renderAllViews === "function") renderAllViews();
      playOpsSound("complete");
      toast(tr("База восстановлена локально. При необходимости выполните синхронизацию.", "Baza lokal tiklandi. Zarur bölsa sinxronlaşni bajaring."));
      renderBackupHubModalBody();
    } catch (err) {
      toast(tr("Не удалось восстановить снимок", "Zaxirani tiklab bölmadi"), { type: "error" });
    }
  };

  window.opsSetSyncLogFilter = function(f) {
    _syncLogFilter = f;
    playOpsSound("tap");
    renderBackupHubModalBody();
  };

  window.opsClearSyncLog = function() {
    try { localStorage.removeItem(SYNC_LOG_KEY); } catch (_) {}
    playOpsSound("tap");
    renderBackupHubModalBody();
    toast(tr("Журнал синхронизаций очищен", "Sinxronizatsiya jurnali tozalandi"));
  };

  window.opsCopySyncLogText = function() {
    const logs = loadSyncLog();
    if (!logs.length) {
      toast(tr("Журнал пуст", "Jurnal böş"), { type: "warning" });
      return;
    }
    const text = logs.map(l => `[${l.date} ${l.time}] [${l.status.toUpperCase()}] ${l.message}${l.durationMs !== null ? ` (${l.durationMs} ms)` : ""}`).join("\n");
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    playOpsSound("tap");
    toast(tr("Лог синхронизаций скопирован в буфер", "Sinxronizatsiya logi buferga nusxalandi"));
  };

  function renderBackupHubModalBody() {
    const body = document.getElementById("opsBackupHubBody");
    if (!body) return;

    const st = getState();
    const counts = getDatabaseCounts(st);
    let approxJsonBytes = 0;
    try { approxJsonBytes = new Blob([JSON.stringify(st)]).size; } catch (_) {}
    const lsBytes = estimateLocalStorageUsageBytes();
    const lsPct = Math.min(100, Math.round((lsBytes / (5 * 1024 * 1024)) * 100));

    const lastBk = loadLastBackupMeta();
    const daysSinceBk = lastBk && lastBk.ts ? Math.floor((Date.now() - lastBk.ts) / 86400000) : null;
    const lastBkText = lastBk
      ? `${lastBk.date} ${lastBk.time} (${formatBytes(lastBk.size)})`
      : tr("Ещё не создавался", "Hali yaratilmagan");

    const allLogs = loadSyncLog();
    const filteredLogs = allLogs.filter(l => {
      if (_syncLogFilter === "drive") return l.scope === "drive";
      if (_syncLogFilter === "err") return l.status === "err" || l.status === "warn";
      return true;
    });

    let inspectHtml = "";
    if (_inspectedBackupData) {
      const bc = _inspectedBackupData.counts;
      const diffTxt = (bVal, curVal) => {
        const d = bVal - curVal;
        if (d === 0) return `<span style="color:var(--text-muted);">(0)</span>`;
        return d > 0 ? `<span style="color:#10b981; font-weight:700;">(+${d})</span>` : `<span style="color:#ef4444; font-weight:700;">(${d})</span>`;
      };
      inspectHtml = `
        <div class="ops-bk-diff-box">
          <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap;">
            <div>
              <div style="font-size:12.5px; font-weight:800; color:var(--text);">${tr("Проверка снимка", "Zaxira tekşiruvi")}: ${esc(_inspectedBackupData.filename)}</div>
              <div class="st-meta">${_inspectedBackupData.exportedAt ? esc(_inspectedBackupData.exportedAt.slice(0, 19).replace("T", " ")) : ""} • ${formatBytes(_inspectedBackupData.size)}</div>
            </div>
            <button type="button" class="ops-mini-btn" style="height:28px;" onclick="opsClearInspectedBackup()">${OPS_ICONS.x}</button>
          </div>
          <div class="ops-bk-diff-grid">
            <div class="ops-bk-diff-cell">${tr("Студенты", "Talabalar")}: <strong>${bc.students}</strong> ${diffTxt(bc.students, counts.students)}</div>
            <div class="ops-bk-diff-cell">${tr("Пользователи", "Foydalanuvçilar")}: <strong>${bc.users}</strong> ${diffTxt(bc.users, counts.users)}</div>
            <div class="ops-bk-diff-cell">${tr("Посты TG", "TG postlar")}: <strong>${bc.posts}</strong> ${diffTxt(bc.posts, counts.posts)}</div>
            <div class="ops-bk-diff-cell">${tr("Дневники", "Kundaliklar")}: <strong>${bc.diaries}</strong> ${diffTxt(bc.diaries, counts.diaries)}</div>
            <div class="ops-bk-diff-cell">${tr("Чаты", "Çatlar")}: <strong>${bc.chats}</strong> ${diffTxt(bc.chats, counts.chats)}</div>
            <div class="ops-bk-diff-cell">${tr("Задания", "Vazifalar")}: <strong>${bc.tasks}</strong> ${diffTxt(bc.tasks, counts.tasks)}</div>
          </div>
          <div style="display:flex; align-items:center; justify-content:flex-end; gap:8px;">
            <button type="button" class="btn-export sm" onclick="opsRestoreInspectedBackupLocally(this)">${tr("Восстановить в текущей сессии", "Joriy sessiyaga tiklaş")}</button>
          </div>
        </div>
      `;
    }

    const logsHtml = filteredLogs.length
      ? filteredLogs.slice(0, 25).map(l => `
          <div class="ops-sync-row">
            <div class="ops-sync-row-left">
              <span class="ops-sync-dot ${l.status}"></span>
              <span class="ops-sync-msg" title="${esc(l.message)}">${esc(l.message)}</span>
            </div>
            <div class="ops-sync-meta">
              ${l.durationMs !== null ? `<span class="ops-sync-dur">${l.durationMs} ms</span>` : ""}
              <span>${esc(l.time)}</span>
            </div>
          </div>
        `).join("")
      : `<div class="st-meta" style="text-align:center; padding:16px;">${tr("Записей синхронизации пока нет.", "Sinxronizatsiya qaydlari hali yöq.")}</div>`;

    body.innerHTML = `
      <div class="ops-bk-kpi-grid">
        <div class="ops-bk-kpi">
          <div class="ops-bk-kpi-lbl">${tr("Студенты / Сотр.", "Talaba / Xodim")}</div>
          <div class="ops-bk-kpi-val">${counts.students} / ${counts.users}</div>
          <div class="ops-bk-kpi-sub">${tr("Посты TG", "TG postlar")}: ${counts.posts}</div>
        </div>
        <div class="ops-bk-kpi">
          <div class="ops-bk-kpi-lbl">${tr("Дневники / Чаты", "Kundalik / Çat")}</div>
          <div class="ops-bk-kpi-val">${counts.diaries} / ${counts.chats}</div>
          <div class="ops-bk-kpi-sub">${tr("Задания", "Vazifalar")}: ${counts.tasks}</div>
        </div>
        <div class="ops-bk-kpi">
          <div class="ops-bk-kpi-lbl">${tr("Размер снимка", "Baza hajmi")}</div>
          <div class="ops-bk-kpi-val">${formatBytes(approxJsonBytes)}</div>
          <div class="ops-bk-kpi-sub">localStorage: ${lsPct}% (${formatBytes(lsBytes)})</div>
        </div>
        <div class="ops-bk-kpi">
          <div class="ops-bk-kpi-lbl">${tr("Последний бэкап", "Oxirgi zaxira")}</div>
          <div class="ops-bk-kpi-val" style="font-size:13.5px; line-height:1.3; margin-top:5px; color:${(!lastBk || (daysSinceBk !== null && daysSinceBk >= 7)) ? "#d97706" : "#10b981"};">${esc(lastBkText)}</div>
          <div class="ops-bk-kpi-sub">${daysSinceBk !== null ? `${tr("Дней назад", "Kun oldin")}: ${daysSinceBk}` : tr("Рекомендуется скачать", "Yuklab oliş tavsiya etiladi")}</div>
        </div>
      </div>

      <div class="ops-bk-panel">
        <div class="ops-bk-panel-head">
          <span class="ops-bk-panel-title">${OPS_ICONS.database}<span>${tr("Экспорт и проверка снимка базы (JSON)", "Baza zaxirasi va tekşiruvi (JSON)")}</span></span>
        </div>
        <div class="ops-bk-actions-row">
          <button type="button" class="btn-orange" onclick="exportDatabaseBackupJson(document.getElementById('opsBkLiteCb')?.checked)">
            ${OPS_ICONS.download}
            <span>${tr("Скачать полный бэкап (JSON)", "Töliq zaxira yuklaş (JSON)")}</span>
          </button>
          <label class="btn-export" style="cursor:pointer;">
            ${OPS_ICONS.upload}
            <span>${tr("Проверить файл бэкапа", "Zaxira faylini tekşiriş")}</span>
            <input type="file" accept=".json,application/json" style="display:none;" onchange="handleInspectBackupFileInput(event)" />
          </label>
        </div>
        <label class="ops-bk-check">
          <input type="checkbox" id="opsBkLiteCb" />
          <span>${tr("Облегчённый JSON (без локальных base64-фото; все ссылки Cloudflare R2 сохраняются)", "Yengil JSON (lokal base64 rasmlarsiz; barça Cloudflare R2 havolalari saqlanadi)")}</span>
        </label>
        ${inspectHtml}
      </div>

      <div class="ops-bk-panel">
        <div class="ops-bk-panel-head">
          <span class="ops-bk-panel-title">${OPS_ICONS.history}<span>${tr("Лог последних синхронизаций", "Oxirgi sinxronizatsiyalar logi")} (${allLogs.length})</span></span>
          <div style="display:inline-flex; align-items:center; gap:6px; flex-wrap:wrap;">
            <div class="ops-seg-group">
              <button type="button" class="ops-seg-btn ${_syncLogFilter === "all" ? "active" : ""}" style="height:26px; padding:0 8px; font-size:11px;" onclick="opsSetSyncLogFilter('all')">${tr("Все", "Barçasi")}</button>
              <button type="button" class="ops-seg-btn ${_syncLogFilter === "drive" ? "active" : ""}" style="height:26px; padding:0 8px; font-size:11px;" onclick="opsSetSyncLogFilter('drive')">Drive</button>
              <button type="button" class="ops-seg-btn ${_syncLogFilter === "err" ? "active" : ""}" style="height:26px; padding:0 8px; font-size:11px;" onclick="opsSetSyncLogFilter('err')">${tr("Ошибки", "Xatolar")}</button>
            </div>
            <button type="button" class="ops-mini-btn" style="height:30px; padding:0 9px;" onclick="if(typeof manualRefreshFromDrive==='function') manualRefreshFromDrive()" title="${tr("Синхронизировать с Drive", "Drive bilan sinxronlaş")}">${OPS_ICONS.refresh}</button>
            <button type="button" class="ops-mini-btn" style="height:30px; padding:0 9px;" onclick="opsCopySyncLogText()" title="${tr("Копировать лог", "Logni nusxalaş")}">${OPS_ICONS.copy}</button>
            <button type="button" class="ops-mini-btn" style="height:30px; padding:0 9px;" onclick="opsClearSyncLog()" title="${tr("Очистить лог", "Logni tozalaş")}">${OPS_ICONS.trash}</button>
          </div>
        </div>
        <div class="ops-sync-log-list">${logsHtml}</div>
      </div>
    `;
  }

  window.openBackupSyncHubModal = function() {
    if (!isAdminUser()) {
      toast(tr("Доступно только администраторам", "Faqat administratorlar uçun"), { type: "warning" });
      return;
    }
    let modal = document.getElementById("opsBackupHubModal");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "opsBackupHubModal";
      modal.className = "modal-backdrop hidden";
      modal.addEventListener("click", () => {
        if (typeof closeModal === "function") closeModal("opsBackupHubModal");
        else modal.classList.add("hidden");
      });
      document.body.appendChild(modal);
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && !modal.classList.contains("hidden")) modal.classList.add("hidden");
      });
    }

    modal.innerHTML = `
      <div class="modal-box lg" onclick="event.stopPropagation()">
        <div class="modal-head">
          <div>
            <h3 class="modal-title">${tr("Снимок базы, бэкап и лог синхронизаций", "Baza zaxirasi va sinxronizatsiyalar logi")}</h3>
            <div class="st-meta">${tr("Панель надёжности администратора • Экспорт JSON в 1 клик и мониторинг Drive", "Administrator işonçlilik paneli • 1 bosişda JSON zaxira va Drive monitoringi")}</div>
          </div>
          <button type="button" class="icon-circle-btn sm" onclick="closeModal('opsBackupHubModal')">
            ${OPS_ICONS.x}
          </button>
        </div>
        <div class="modal-body" id="opsBackupHubBody"></div>
        <div class="modal-foot">
          <button type="button" class="btn-export" onclick="closeModal('opsBackupHubModal')">${tr("Закрыть", "Yopiş")}</button>
        </div>
      </div>
    `;
    renderBackupHubModalBody();
    modal.classList.remove("hidden");
    playOpsSound("tap");
  };

  // ---------- 5. ИНТЕГРАЦИЯ КНОПОК В ИНТЕРФЕЙС ПОРТАЛА (СТУДЕНТЫ, ВОЛОНТЁРЫ, ПОЛЬЗОВАТЕЛИ, МЕНЮ ПРОФИЛЯ, CTRL+K) ----------
  function injectOpsUiButtons() {
    if (!getMe()) return;

    // 1. Кнопка «Перекличка» во вкладке «Все студенты» (рядом с Паспортом группы)
    const stFiltersBar = document.querySelector("#studentsAllToolbar .st-all-filters");
    if (stFiltersBar) {
      let rcBtn = document.getElementById("opsStRollCallBtn");
      const rcLbl = tr("Перекличка", "Yöqlama");
      if (!rcBtn) {
        rcBtn = document.createElement("button");
        rcBtn.type = "button";
        rcBtn.id = "opsStRollCallBtn";
        rcBtn.className = "btn-export";
        rcBtn.style.height = "40px";
        rcBtn.onclick = () => {
          const curGrp = (typeof studentListFilters !== "undefined" && studentListFilters && studentListFilters.group && studentListFilters.group !== "all")
            ? studentListFilters.group
            : "";
          openAttendanceRollCallModal("group", curGrp);
        };
        rcBtn.innerHTML = `${OPS_ICONS.checklist}<span>${rcLbl}</span>`;
        const anchor = document.getElementById("stGroupPassportBtn") || document.getElementById("stExportCsvBtn");
        if (anchor && anchor.parentElement === stFiltersBar) {
          stFiltersBar.insertBefore(rcBtn, anchor);
        } else {
          stFiltersBar.appendChild(rcBtn);
        }
      } else {
        const sp = rcBtn.querySelector("span");
        if (sp && sp.textContent !== rcLbl) sp.textContent = rcLbl;
      }
    }

    // 2. Кнопка «Перекличка волонтёров» в подвкладке «Волонтёры» (в смарт-баре)
    if (typeof activeStudentSubtab !== "undefined" && activeStudentSubtab === "volunteers") {
      const smartBar = document.getElementById("stSubtabSmartToolbar");
      if (smartBar) {
        let volRcBtn = document.getElementById("opsVolRollCallBtn");
        const volLbl = tr("Перекличка волонтёров", "Volontyorlar yöqlamasi");
        if (!volRcBtn) {
          volRcBtn = document.createElement("button");
          volRcBtn.type = "button";
          volRcBtn.id = "opsVolRollCallBtn";
          volRcBtn.className = "ops-trigger-btn accent-soft";
          volRcBtn.style.height = "36px";
          volRcBtn.onclick = () => openAttendanceRollCallModal("volunteers", "all");
          volRcBtn.innerHTML = `${OPS_ICONS.checklist}<span>${volLbl}</span>`;
          smartBar.appendChild(volRcBtn);
        } else {
          const sp = volRcBtn.querySelector("span");
          if (sp && sp.textContent !== volLbl) sp.textContent = volLbl;
        }
      }
    }

    // 3. Кнопка «Бэкап и логи» во вкладке «Пользователи» (только для админа)
    if (isAdminUser()) {
      const usersHead = document.querySelector("#view-users .page-header");
      if (usersHead) {
        let bkBtn = document.getElementById("opsUsersBackupBtn");
        const bkLbl = tr("Бэкап и логи", "Zaxira va loglar");
        if (!bkBtn) {
          let wrap = usersHead.querySelector(".users-head-actions");
          if (!wrap) {
            const existingBtn = usersHead.querySelector("button");
            if (existingBtn && existingBtn.parentElement === usersHead) {
              wrap = document.createElement("div");
              wrap.className = "users-head-actions";
              wrap.style.cssText = "display:flex; align-items:center; gap:8px; flex-wrap:wrap;";
              usersHead.insertBefore(wrap, existingBtn);
              wrap.appendChild(existingBtn);
            }
          }
          if (wrap) {
            bkBtn = document.createElement("button");
            bkBtn.type = "button";
            bkBtn.id = "opsUsersBackupBtn";
            bkBtn.className = "btn-export";
            bkBtn.style.height = "42px";
            bkBtn.onclick = () => openBackupSyncHubModal();
            bkBtn.innerHTML = `${OPS_ICONS.database}<span>${bkLbl}</span>`;
            wrap.insertBefore(bkBtn, wrap.firstChild);
          }
        } else {
          const sp = bkBtn.querySelector("span");
          if (sp && sp.textContent !== bkLbl) sp.textContent = bkLbl;
        }
      }
    }
  }

  // Пункты «Мобильная перекличка» (всем) и «Снимок базы (JSON)» (админам) в выпадающем меню профиля
  function isProfileEditCvBtn(el) {
    if (!el || el.classList.contains("profile-mindmap-menu-item") || el.classList.contains("atm-profile-menu-item") || el.classList.contains("ops-profile-menu-item")) return false;
    const txt = String(el.textContent || "").trim();
    const oc = String(el.getAttribute("onclick") || "");
    if (/cv/i.test(txt) && /профил|profil/i.test(txt)) return true;
    if (/openProfile|editProfile|openMyProfile|openProfileModal/i.test(oc)) return true;
    return false;
  }

  function isProfileLogoutBtn(el) {
    if (!el) return false;
    const oc = String(el.getAttribute("onclick") || "");
    const txt = String(el.textContent || "").trim();
    const idCls = `${el.id || ""} ${typeof el.className === "string" ? el.className : ""}`;
    return /logout|signout/i.test(oc) || /logout/i.test(idCls) || /выйти|выход|çiqiş|chiqish|profildan\s+çiq/i.test(txt);
  }

  function syncOpsProfileMenuControls() {
    if (!getMe()) return;
    const scopeRoot = document.getElementById("appShell") || document;
    const editBtns = Array.from(scopeRoot.querySelectorAll("button, a, [role='button']")).filter(isProfileEditCvBtn);

    const rcLabel = tr("Перекличка", "Mobil yöqlama");
    const bkLabel = tr("Бэкап и логи", "Zaxira va loglar");
    const lastBk = loadLastBackupMeta();
    const bkStale = !lastBk || (Date.now() - lastBk.ts) > 7 * 86400000;

    editBtns.forEach(editBtn => {
      let menuEl = null;
      let cur = editBtn.parentElement;
      for (let depth = 0; depth < 5 && cur && cur !== document.body; depth++) {
        if (cur.tagName === "HEADER" || cur.id === "appShell") break;
        if (Array.from(cur.querySelectorAll("button, a, [role='button']")).some(isProfileLogoutBtn)) {
          menuEl = cur;
          break;
        }
        cur = cur.parentElement;
      }
      if (!menuEl || !editBtn.parentElement) return;

      const parent = editBtn.parentElement;
      const refSvg = editBtn.querySelector("svg");
      const iconW = refSvg ? (refSvg.getAttribute("width") || "18") : "18";
      const iconH = refSvg ? (refSvg.getAttribute("height") || "18") : "18";
      const sized = (svg) => svg.replace('width="16" height="16"', `width="${iconW}" height="${iconH}"`);

      // Находим точку вставки (после пункта звуков / достижений, или сразу после редактирования профиля)
      const anchor = parent.querySelector(".atm-sound-menu-item") || parent.querySelector(".atm-ach-menu-item") || editBtn;

      // 1. Пункт «Перекличка» (удобно открывать с телефона с любой вкладки)
      let rcItem = parent.querySelector(".ops-rc-menu-item");
      if (!rcItem) {
        rcItem = document.createElement("button");
        rcItem.type = "button";
        rcItem.className = `${editBtn.className || ""} ops-profile-menu-item ops-rc-menu-item`.trim();
        rcItem.addEventListener("click", (e) => {
          e.preventDefault();
          e.stopPropagation();
          try { document.body.click(); } catch (_) {}
          openAttendanceRollCallModal();
        });
        anchor.insertAdjacentElement("afterend", rcItem);
      }
      if (rcItem.dataset.lastState !== rcLabel) {
        rcItem.dataset.lastState = rcLabel;
        rcItem.innerHTML = `${sized(OPS_ICONS.checklist)}<span style="flex:1; text-align:left;">${esc(rcLabel)}</span>`;
      }

      // 2. Пункт «Бэкап и логи» (только для админа)
      let bkItem = parent.querySelector(".ops-bk-menu-item");
      if (isAdminUser()) {
        if (!bkItem) {
          bkItem = document.createElement("button");
          bkItem.type = "button";
          bkItem.className = `${editBtn.className || ""} ops-profile-menu-item ops-bk-menu-item`.trim();
          bkItem.addEventListener("click", (e) => {
            e.preventDefault();
            e.stopPropagation();
            try { document.body.click(); } catch (_) {}
            openBackupSyncHubModal();
          });
          rcItem.insertAdjacentElement("afterend", bkItem);
        }
        const bkState = `${bkLabel}_${bkStale ? "w" : "o"}`;
        if (bkItem.dataset.lastState !== bkState) {
          bkItem.dataset.lastState = bkState;
          bkItem.innerHTML = `${sized(OPS_ICONS.database)}<span style="flex:1; text-align:left;">${esc(bkLabel)}</span><span class="ops-profile-badge-dot ${bkStale ? "warn" : ""}">JSON</span>`;
        }
      } else if (bkItem) {
        bkItem.remove();
      }
    });
  }

  // ---------- 6. ПЕРЕХВАТ ОПЕРАЦИЙ СИНХРОНИЗАЦИИ ДЛЯ ЛОГА И ХУКИ ЖИЗНЕННОГО ЦИКЛА ----------
  function installSyncTelemetryHooks() {
    // 1. loadFromGoogleDrive
    const origLoadDrive = window.loadFromGoogleDrive;
    if (typeof origLoadDrive === "function" && !origLoadDrive.__opsLogged) {
      const wrapped = async function() {
        const t0 = performance.now();
        try {
          const res = await origLoadDrive.apply(this, arguments);
          const cnt = (getState().students || []).length;
          appendSyncLogEntry({
            scope: "drive",
            status: "ok",
            message: `${tr("Загрузка базы из Google Drive", "Google Drive dan baza yuklandi")} (${cnt} ${tr("студ.", "talaba")})`,
            durationMs: performance.now() - t0
          });
          return res;
        } catch (err) {
          appendSyncLogEntry({
            scope: "drive",
            status: "err",
            message: `${tr("Ошибка загрузки из Google Drive", "Google Drive yuklaşda xatolik")}: ${err && err.message ? err.message : "network"}`,
            durationMs: performance.now() - t0
          });
          throw err;
        }
      };
      wrapped.__opsLogged = true;
      window.loadFromGoogleDrive = wrapped;
    }

    // 2. syncSpecificTutorFolder
    const origSyncTutor = window.syncSpecificTutorFolder;
    if (typeof origSyncTutor === "function" && !origSyncTutor.__opsLogged) {
      const wrapped = function(tutorId) {
        const t0 = performance.now();
        const u = (getState().users || []).find(x => x && x.id === tutorId);
        const label = u ? (u.name || tutorId) : (tutorId || tr("общая папка", "umumiy papka"));
        try {
          const res = origSyncTutor.apply(this, arguments);
          if (res && typeof res.then === "function") {
            return res.then(
              (v) => {
                appendSyncLogEntry({
                  scope: "drive",
                  status: "ok",
                  message: `${tr("Синхронизация папки тютора", "Tyutor papkasi sinxronlandi")}: ${label}`,
                  durationMs: performance.now() - t0
                });
                return v;
              },
              (err) => {
                appendSyncLogEntry({
                  scope: "drive",
                  status: "err",
                  message: `${tr("Ошибка синхронизации", "Sinxronlaş xatosi")} (${label}): ${err && err.message ? err.message : "error"}`,
                  durationMs: performance.now() - t0
                });
                throw err;
              }
            );
          }
          appendSyncLogEntry({
            scope: "drive",
            status: "ok",
            message: `${tr("Синхронизация папки тютора", "Tyutor papkasi sinxronlandi")}: ${label}`,
            durationMs: performance.now() - t0
          });
          return res;
        } catch (err) {
          appendSyncLogEntry({
            scope: "drive",
            status: "err",
            message: `${tr("Ошибка синхронизации", "Sinxronlaş xatosi")} (${label})`,
            durationMs: performance.now() - t0
          });
          throw err;
        }
      };
      wrapped.__opsLogged = true;
      window.syncSpecificTutorFolder = wrapped;
    }

    // 3. syncUsersToGoogleDrive
    const origSyncUsers = window.syncUsersToGoogleDrive;
    if (typeof origSyncUsers === "function" && !origSyncUsers.__opsLogged) {
      const wrapped = function() {
        const t0 = performance.now();
        try {
          const res = origSyncUsers.apply(this, arguments);
          if (res && typeof res.then === "function") {
            return res.then(
              (v) => {
                appendSyncLogEntry({
                  scope: "drive",
                  status: "ok",
                  message: tr("Синхронизация пользователей с Google Drive", "Foydalanuvçilar Google Drive bilan sinxronlandi"),
                  durationMs: performance.now() - t0
                });
                return v;
              },
              (err) => {
                appendSyncLogEntry({
                  scope: "drive",
                  status: "err",
                  message: `${tr("Ошибка синхронизации пользователей", "Foydalanuvçilar sinxronlaş xatosi")}: ${err && err.message ? err.message : "error"}`,
                  durationMs: performance.now() - t0
                });
                throw err;
              }
            );
          }
          appendSyncLogEntry({
            scope: "drive",
            status: "ok",
            message: tr("Синхронизация пользователей с Google Drive", "Foydalanuvçilar Google Drive bilan sinxronlandi"),
            durationMs: performance.now() - t0
          });
          return res;
        } catch (err) {
          appendSyncLogEntry({
            scope: "drive",
            status: "err",
            message: tr("Ошибка синхронизации пользователей", "Foydalanuvçilar sinxronlaş xatosi"),
            durationMs: performance.now() - t0
          });
          throw err;
        }
      };
      wrapped.__opsLogged = true;
      window.syncUsersToGoogleDrive = wrapped;
    }

    // 4. Хуки на рендер и язык
    const origRenderAll = window.renderAllViews;
    if (typeof origRenderAll === "function" && !origRenderAll.__opsWrapped) {
      const w = function() {
        const res = origRenderAll.apply(this, arguments);
        injectOpsUiButtons();
        syncOpsProfileMenuControls();
        return res;
      };
      w.__opsWrapped = true;
      window.renderAllViews = w;
    }

    const origRenderSt = window.renderStudentsSection;
    if (typeof origRenderSt === "function" && !origRenderSt.__opsWrapped) {
      const w = function() {
        const res = origRenderSt.apply(this, arguments);
        injectOpsUiButtons();
        return res;
      };
      w.__opsWrapped = true;
      window.renderStudentsSection = w;
    }

    const origSetLang = window.setLanguage;
    if (typeof origSetLang === "function" && !origSetLang.__opsWrapped) {
      const w = function() {
        const res = origSetLang.apply(this, arguments);
        injectOpsUiButtons();
        syncOpsProfileMenuControls();
        const rcMod = document.getElementById("opsRollCallModal");
        if (rcMod && !rcMod.classList.contains("hidden")) renderRollCallModalContent();
        const bkMod = document.getElementById("opsBackupHubModal");
        if (bkMod && !bkMod.classList.contains("hidden")) openBackupSyncHubModal();
        return res;
      };
      w.__opsWrapped = true;
      window.setLanguage = w;
    }

    // 5. Поддержка быстрых команд /перекличка и /бэкап в палитре Ctrl+K
    const origGs = window.renderGlobalSearchResults;
    if (typeof origGs === "function" && !origGs.__opsWrapped) {
      const w = function(rawQuery) {
        const trimmed = String(rawQuery || "").trim().toLowerCase();
        const box = document.getElementById("globalSearchResults");
        if (box && trimmed.startsWith("/")) {
          const opsCmds = [
            {
              cmd: "/перекличка",
              aliases: ["/перекличка", "/yöqlama", "/yoqlama", "/rollcall", "/attendance"],
              title: tr("Мобильная перекличка мероприятия", "Tadbir mobil yöqlamasi"),
              hint: tr("Группы, волонтёры, экспорт DOCX и Excel", "Guruhlar, volontyorlar, DOCX va Excel yuklaş"),
              badge: "DOCX/XLSX",
              icon: OPS_ICONS.checklist,
              run: () => openAttendanceRollCallModal()
            }
          ];
          if (isAdminUser()) {
            opsCmds.push({
              cmd: "/бэкап",
              aliases: ["/бэкап", "/zaxira", "/backup", "/логи", "/loglar"],
              title: tr("Снимок базы (JSON) и лог синхронизаций", "Baza zaxirasi (JSON) va sinxronizatsiya logi"),
              hint: tr("Полный экспорт JSON и журнал Drive", "Töliq JSON eksport va Drive jurnali"),
              badge: "Admin",
              icon: OPS_ICONS.database,
              run: () => openBackupSyncHubModal()
            });
          }

          const matched = opsCmds.filter(c => c.aliases.some(al => al.startsWith(trimmed) || trimmed.startsWith(al)));
          if (matched.length) {
            box.innerHTML = `<div class="gs-group-title">${tr("Инструменты операций", "Operatsion vositalar")} (${matched.length})</div>` +
              matched.map((c, idx) => `
                <div class="gs-item ${idx === 0 ? "gs-kbd-active" : ""}" onclick="closeModal('globalSearchModal'); ${c.cmd === '/перекличка' ? 'openAttendanceRollCallModal()' : 'openBackupSyncHubModal()'}">
                  <div style="display:flex; align-items:center; gap:10px;">
                    <span class="gs-cmd-icon">${c.icon}</span>
                    <div>
                      <div class="gs-item-title"><code style="color:var(--accent); font-weight:700;">${c.cmd}</code> — ${esc(c.title)}</div>
                      <div class="gs-item-sub">${esc(c.hint)}</div>
                    </div>
                  </div>
                  <span class="badge-pill">${c.badge}</span>
                </div>
              `).join("");
            return;
          }
        }
        return origGs.apply(this, arguments);
      };
      w.__opsWrapped = true;
      window.renderGlobalSearchResults = w;
    }

    document.addEventListener("click", (e) => {
      if (e.target && e.target.closest && e.target.closest("header.topbar")) {
        setTimeout(() => syncOpsProfileMenuControls(), 25);
      }
    });
  }

  // ---------- 7. ИНИЦИАЛИЗАЦИЯ ----------
  ensureOpsStyles();
  installSyncTelemetryHooks();
  if (getMe()) {
    injectOpsUiButtons();
    syncOpsProfileMenuControls();
  }

  if (typeof MutationObserver !== "undefined") {
    let opsObsTimer = null;
    const opsObs = new MutationObserver(() => {
      if (opsObsTimer) return;
      opsObsTimer = setTimeout(() => {
        opsObsTimer = null;
        if (!getMe()) return;
        injectOpsUiButtons();
        syncOpsProfileMenuControls();
      }, 90);
    });
    opsObs.observe(document.body, { childList: true, subtree: true });
  }
})();
