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

  // =================================================================================================
  // 8. ИНДЕКС СОЦИАЛЬНОЙ АКТИВНОСТИ СТУДЕНТА (ПРИКАЗ №186 ОТ 16.05.2025 / ПКМ №149) + РЕЙТИНГ И ГРАНТЫ
  // =================================================================================================
  const SA_CATEGORY_KEY = "Социальная активность";
  const SA_GRANT_NOTIF_PREFIX = "mytutors_sa_grant_notif_v1_";

  // Все 11 официальных критериев строго по Приложению к Приказу Минвуза №186 от 16.05.2025 (сумма = 100 баллов)
  const SA_CRITERIA = [
    {
      key: "reading",
      maxPoints: 20,
      color: "#f59e0b",
      bg: "rgba(245, 158, 11, 0.14)",
      icon: "book",
      ru: "1. Культура чтения (100 книг)",
      oz: "1. Kitobxonlik madaniyati",
      conditions: [
        { id: "r1", score10: 10, ru: "Прочитано 10–12 художественных книг и сданы тесты в ИРЦ (20/20)", oz: "10–12 ta badiiy adabiyot öqilgan va ARM testidan ötgan (20/20)" },
        { id: "r2", score10: 7.5, ru: "Прочитано 7–9 художественных книг и сданы тесты (15/20)", oz: "7–9 ta badiiy adabiyot öqilgan va test topshirilgan (15/20)" },
        { id: "r3", score10: 5, ru: "Прочитано 4–6 художественных книг и сданы тесты (10/20)", oz: "4–6 ta badiiy adabiyot öqilgan va test topshirilgan (10/20)" },
        { id: "r4", score10: 0, ru: "Прочитано менее 4 книг за учебный год (0/20)", oz: "Öquv yilida 4 tadan kam kitob öqilgan (0/20)" }
      ]
    },
    {
      key: "circles",
      maxPoints: 20,
      color: "#10b981",
      bg: "rgba(16, 185, 129, 0.14)",
      icon: "heart",
      ru: "2. Участие в кружках (5 инициатив)",
      oz: "2. Tögaraklarda faol iştiroki",
      conditions: [
        { id: "c1", score10: 10, ru: "Организовал собственный кружок с эффективной работой (20/20)", oz: "Talaba tomonidan tögarak taşkil etilganligi (20/20)" },
        { id: "c2", score10: 10, ru: "Активное участие в 2 и более кружках 5 инициатив (20/20)", oz: "2 va undan ortiq tögarakda faol iştirok (20/20)" },
        { id: "c3", score10: 5, ru: "Активное участие в 1 кружке (культура, спорт, IT, чтение, занятость) (10/20)", oz: "1 ta tögarakda faol iştirok (madaniyat, sport, IT, kitobxonlik, bandlik) (10/20)" },
        { id: "c4", score10: 2.5, ru: "Эпизодическое посещение кружков (5/20)", oz: "Tögaraklarda qisman iştirok (5/20)" }
      ]
    },
    {
      key: "gpa",
      maxPoints: 10,
      color: "#06b6d4",
      bg: "rgba(6, 182, 212, 0.14)",
      icon: "chart",
      ru: "3. Академическая успеваемость (GPA)",
      oz: "3. Akademik özlaştirişi",
      conditions: [
        { id: "g1", score10: 10, ru: "GPA 5.0 (10/10 баллов)", oz: "GPA 5.0 (10/10 ball)" },
        { id: "g2", score10: 9.5, ru: "GPA 4.7 – 4.9 (9.0–9.7/10 баллов)", oz: "GPA 4.7 – 4.9 (9.0–9.7/10 ball)" },
        { id: "g3", score10: 8.5, ru: "GPA 4.4 – 4.6 (8.0–8.7/10 баллов)", oz: "GPA 4.4 – 4.6 (8.0–8.7/10 ball)" },
        { id: "g4", score10: 7, ru: "GPA 4.0 – 4.3 (6.7–7.7/10 баллов)", oz: "GPA 4.0 – 4.3 (6.7–7.7/10 ball)" },
        { id: "g5", score10: 5.5, ru: "GPA 3.5 – 3.9 (5.0–6.3/10 баллов)", oz: "GPA 3.5 – 3.9 (5.0–6.3/10 ball)" },
        { id: "g6", score10: 0, ru: "GPA ниже 3.5 (0/10 баллов)", oz: "GPA 3.5 dan past (0/10 ball)" }
      ]
    },
    {
      key: "ethics",
      maxPoints: 5,
      color: "#3b82f6",
      bg: "rgba(59, 130, 246, 0.14)",
      icon: "shield",
      ru: "4. Внутренний распорядок и Кодекс этики",
      oz: "4. Içki tartib va Odob-axloq kodeksi",
      conditions: [
        { id: "e1", score10: 10, ru: "Полное соблюдение дресс-кода (2) и Кодекса этики (3) (5/5)", oz: "Kiyiniş madaniyati (2) va Odob-axloq kodeksiga töliq rioya (3) (5/5)" },
        { id: "e2", score10: 7, ru: "Незначительные замечания по внутреннему распорядку (3.5/5)", oz: "Içki tartib böyiça kiçik e’tirozlar mavjud (3.5/5)" },
        { id: "e3", score10: 0, ru: "Зафиксировано нарушение правил / этики (0/5)", oz: "Tartib-qoida yoki odob-axloq buzilişi qayd etilgan (0/5)" }
      ]
    },
    {
      key: "competitions",
      maxPoints: 10,
      color: "#f97316",
      bg: "rgba(249, 115, 22, 0.14)",
      icon: "trophy",
      ru: "5. Конкурсы, олимпиады и соревнования",
      oz: "5. Tanlov, olimpiada va musobaqalar",
      conditions: [
        { id: "cmp1", score10: 10, ru: "Международный уровень: 1, 2 или 3 место (10/10)", oz: "Xalqaro miqyosda 1, 2, 3-örin (10/10)" },
        { id: "cmp2", score10: 8, ru: "Республиканский этап: 1, 2 или 3 место (7–9/10)", oz: "Respublika bosqichida 1, 2, 3-örin (7–9/10)" },
        { id: "cmp3", score10: 5, ru: "Областной / региональный этап: 1, 2 или 3 место (4–6/10)", oz: "Viloyat / hududiy bosqichda 1, 2, 3-örin (4–6/10)" },
        { id: "cmp4", score10: 2, ru: "Вузовский этап: 1, 2 или 3 место (1–3/10)", oz: "OTM bosqichida 1, 2, 3-örin (1–3/10)" }
      ]
    },
    {
      key: "attendance",
      maxPoints: 5,
      color: "#6366f1",
      bg: "rgba(99, 102, 241, 0.14)",
      icon: "clock",
      ru: "6. Посещаемость и пунктуальность",
      oz: "6. Darslarga töliq va kechikmasdan kelişi",
      conditions: [
        { id: "a1", score10: 10, ru: "Пропусков до 10 часов за семестр (5/5)", oz: "1 semestrda 10 soatgaça dars qoldirilgan (5/5)" },
        { id: "a2", score10: 7, ru: "Пропусков от 10 до 20 часов за семестр (3–4/5)", oz: "1 semestrda 10–20 soatgaça dars qoldirilgan (3–4/5)" },
        { id: "a3", score10: 5, ru: "Пропусков от 20 до 30 часов за семестр (2–3/5)", oz: "1 semestrda 20–30 soatgaça dars qoldirilgan (2–3/5)" },
        { id: "a4", score10: 0, ru: "Более 30 часов пропусков за семестр (0/5)", oz: "1 semestrda 30 soatdan ortiq dars qoldirilgan (0/5)" }
      ]
    },
    {
      key: "marifat",
      maxPoints: 10,
      color: "#10b981",
      bg: "rgba(16, 185, 129, 0.14)",
      icon: "sparkles",
      ru: "7. Участие в «Уроках просвещения»",
      oz: "7. «Ma’rifat darsi»dagi faol iştiroki",
      conditions: [
        { id: "m1", score10: 10, ru: "Посещаемость 90–100% + высокая активность (10/10)", oz: "90–100% davomat + yuqori faollik (10/10)" },
        { id: "m2", score10: 7, ru: "Посещаемость 70–80% + участие в обсуждениях (7/10)", oz: "70–80% davomat + faol iştirok (7/10)" },
        { id: "m3", score10: 6, ru: "Посещаемость 90–100% без доп. выступлений (6/10)", oz: "90–100% davomat (6/10)" },
        { id: "m4", score10: 3, ru: "Посещаемость 60–70% (2–4/10)", oz: "60–70% davomat (2–4/10)" }
      ]
    },
    {
      key: "volunteering",
      maxPoints: 5,
      color: "#ec4899",
      bg: "rgba(236, 72, 153, 0.14)",
      icon: "users",
      ru: "8. Волонтёрство и общественная работа",
      oz: "8. Volontyorlik va jamoat işlaridagi faolligi",
      conditions: [
        { id: "v1", score10: 10, ru: "Инициативное волонтёрство, хашары, праздники и мероприятия вуза (5/5)", oz: "Tadbirlar, umumxalq bayramlari, haşarlar va volontyorlikda taşabbuskor (5/5)" },
        { id: "v2", score10: 7, ru: "Регулярное участие в общественных работах группы/факультета (3.5/5)", oz: "Jamoatchilik va ma’naviy-ma’rifiy işlarda muntazam iştirok (3.5/5)" },
        { id: "v3", score10: 4, ru: "Разовое участие в субботниках / мероприятиях (2/5)", oz: "Ayrim jamoat işlarida qatnaşgan (2/5)" }
      ]
    },
    {
      key: "culture_visits",
      maxPoints: 5,
      color: "#8b5cf6",
      bg: "rgba(139, 92, 246, 0.14)",
      icon: "map",
      ru: "9. Театры, музеи, кино и памятники",
      oz: "9. Teatr, muzey, xiyobon va tarixiy qadamjolar",
      conditions: [
        { id: "cv1", score10: 10, ru: "Посещение не реже 1 раза в месяц (с фото и геолокацией) (5/5)", oz: "Har oyda kamida 1 marta taşrif (foto va geolokatsiya bilan) (5/5)" },
        { id: "cv2", score10: 6, ru: "Посещение не реже 1 раза в два месяца (3/5)", oz: "Har ikki oyda kamida 1 marta taşrif (3/5)" },
        { id: "cv3", score10: 2, ru: "Посещение не реже 1 раза в семестр (1/5)", oz: "Semestrda kamida 1 marta taşrif (1/5)" }
      ]
    },
    {
      key: "sport_health",
      maxPoints: 5,
      color: "#14b8a6",
      bg: "rgba(20, 184, 166, 0.14)",
      icon: "activity",
      ru: "10. Спорт и здоровый образ жизни",
      oz: "10. Sport va soğlom turmuş tarzi",
      conditions: [
        { id: "sh1", score10: 10, ru: "Член спортклуба / сборной вуза + отсутствие вредных привычек и опрятность (5/5)", oz: "Sport klubi / OTM terma jamoasi a’zosi + zararli odatlardan xoli (5/5)" },
        { id: "sh2", score10: 8, ru: "Регулярные занятия в секции + опрятность в общежитии/аренде (4/5)", oz: "Sport seksiyasida muntazam şuğullaniş + ozodalik (4/5)" },
        { id: "sh3", score10: 5, ru: "Участие в вузовских соревнованиях и соблюдение ЗОЖ (2.5/5)", oz: "OTM sport musobaqalari va soğlom turmuş tarziga amal qiliş (2.5/5)" }
      ]
    },
    {
      key: "other_initiatives",
      maxPoints: 5,
      color: "#0ea5e9",
      bg: "rgba(14, 165, 233, 0.14)",
      icon: "megaphone",
      ru: "11. Иная духовно-просветительская активность",
      oz: "11. Ma’naviy-ma’rifiy boşqa yönalişlardagi faolligi",
      conditions: [
        { id: "oi1", score10: 10, ru: "Организация мероприятий с партнёрами, на Аллее литераторов и в соцсетях (5/5)", oz: "Hamkor taşkilotlar bilan va Adiblar xiyobonida tadbirlar taşkil etiş (5/5)" },
        { id: "oi2", score10: 6, ru: "Активная просветительская и медиа-деятельность среди сверстников (3/5)", oz: "Tengdoşlari va ijtimoiy tarmoqlarda faol targ‘ibot işlari (3/5)" },
        { id: "oi3", score10: 2, ru: "Участие в организации духовно-просветительских мероприятий (1/5)", oz: "Ma’naviy-ma’rifiy tadbirlarni taşkil etişda faol iştirok (1/5)" }
      ]
    }
  ];

  const SA_PENALTY_META = {
    key: "penalty",
    maxPoints: 15,
    color: "#ef4444",
    bg: "rgba(239, 68, 68, 0.14)",
    icon: "alert",
    ru: "Дисциплинарный вычет (до -15 баллов)",
    oz: "Intizomiy jazo chegirmasi (-15 ballgaça)",
    conditions: [
      { id: "p1", score10: 10, ru: "Грубое нарушение правил внутреннего распорядка / Кодекса этики (-15 баллов)", oz: "Içki tartib-qoida / Odob-axloq kodeksini qöpol buziş (-15 ball)" },
      { id: "p2", score10: 5, ru: "Выговор / дисциплинарное взыскание средней тяжести (-7.5 баллов)", oz: "Hayfsan / intizomiy jazo qöllanilgan (-7.5 ball)" },
      { id: "p3", score10: 0, ru: "Снятие дисциплинарного вычета (0 баллов)", oz: "Intizomiy çegirmani bekor qiliş (0 ball)" }
    ]
  };

  function getSaAllCriterionItems() {
    return [...SA_CRITERIA, SA_PENALTY_META];
  }

  function getSaCriterionByKey(key) {
    return getSaAllCriterionItems().find(c => c.key === key) || SA_CRITERIA[0];
  }

  function getSaCriterionLabel(c) {
    return isOz() ? c.oz : c.ru;
  }

  function getSaCriterionShortLabel(c) {
    return getSaCriterionLabel(c).replace(/^\d+\.\s*/, "");
  }

  function getSaConditionLabel(cond) {
    return isOz() ? cond.oz : cond.ru;
  }

  function clampScore10(val) {
    const num = Number(String(val ?? "").replace(",", "."));
    if (isNaN(num)) return 0;
    return Math.max(0, Math.min(10, Math.round(num * 10) / 10));
  }

  function score10ToRegulationPoints(criterionKey, score10) {
    const c = getSaCriterionByKey(criterionKey);
    const s10 = clampScore10(score10);
    const raw = (s10 / 10) * c.maxPoints;
    return Math.round(raw * 10) / 10;
  }

  function formatCleanNum(n) {
    const r = Math.round((Number(n) || 0) * 10) / 10;
    return Number.isInteger(r) ? String(r) : r.toFixed(1);
  }

  function getSaVectorIconSvg(iconKey, color = "#10b981", size = 18) {
    const common = `xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"`;
    switch (iconKey) {
      case "heart":
        return `<svg ${common}><path d="M19.5 12.572l-7.5 7.428l-7.5 -7.428a5 5 0 1 1 7.5 -6.566a5 5 0 1 1 7.5 6.572"/><path d="M12 6l-2 4l4 3l-2 4"/></svg>`;
      case "book":
        return `<svg ${common}><path d="M3 19a9 9 0 0 1 9 0a9 9 0 0 1 9 0"/><path d="M3 6a9 9 0 0 1 9 0a9 9 0 0 1 9 0"/><path d="M3 6l0 13"/><path d="M12 6l0 13"/><path d="M21 6l0 13"/></svg>`;
      case "chart":
        return `<svg ${common}><path d="M3 4m0 1a1 1 0 0 1 1 -1h16a1 1 0 0 1 1 1v10a1 1 0 0 1 -1 1h-16a1 1 0 0 1 -1 -1z"/><path d="M7 20l10 0"/><path d="M9 16l0 4"/><path d="M15 16l0 4"/><path d="M8 12l3 -3l2 2l3 -3"/></svg>`;
      case "trophy":
        return `<svg ${common}><path d="M8 21l8 0"/><path d="M12 17l0 4"/><path d="M7 4l10 0"/><path d="M17 4v8a5 5 0 0 1 -10 0v-8"/><path d="M5 9m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/><path d="M19 9m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/></svg>`;
      case "sparkles":
        return `<svg ${common}><path d="M12 3l1.9 5.1l5.1 1.9l-5.1 1.9l-1.9 5.1l-1.9 -5.1l-5.1 -1.9l5.1 -1.9z"/><path d="M5 3v4"/><path d="M3 5h4"/><path d="M19 17v4"/><path d="M17 19h4"/></svg>`;
      case "shield":
        return `<svg ${common}><path d="M12 3a12 12 0 0 0 8.5 3a12 12 0 0 1 -8.5 15a12 12 0 0 1 -8.5 -15a12 12 0 0 0 8.5 -3"/><path d="M9 12l2 2l4 -4"/></svg>`;
      case "clock":
        return `<svg ${common}><path d="M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0"/><path d="M12 7l0 5l3 3"/></svg>`;
      case "users":
        return `<svg ${common}><path d="M9 7m-4 0a4 4 0 1 0 8 0a4 4 0 1 0 -8 0"/><path d="M3 21v-2a4 4 0 0 1 4 -4h4a4 4 0 0 1 4 4v2"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/><path d="M21 21v-2a4 4 0 0 0 -3 -3.85"/></svg>`;
      case "map":
        return `<svg ${common}><path d="M9 11a3 3 0 1 0 6 0a3 3 0 0 0 -6 0"/><path d="M17.657 16.657l-4.243 4.243a2 2 0 0 1 -2.827 0l-4.244 -4.243a8 8 0 1 1 11.314 0z"/></svg>`;
      case "activity":
        return `<svg ${common}><path d="M3 12h4l3 8l4 -16l3 8h4"/></svg>`;
      case "megaphone":
        return `<svg ${common}><path d="M18 8a3 3 0 0 1 0 6"/><path d="M10 8v11a1 1 0 0 1 -1 1h-1a1 1 0 0 1 -1 -1v-5"/><path d="M12 8h0l4.524 -3.77a.9 .9 0 0 1 1.476 .692v12.156a.9 .9 0 0 1 -1.476 .692l-4.524 -3.77h-8a1 1 0 0 1 -1 -1v-4a1 1 0 0 1 1 -1h8"/></svg>`;
      default:
        return `<svg ${common}><path d="M12 9v4"/><path d="M10.363 3.591l-8.106 13.534a1.914 1.914 0 0 0 1.636 2.871h16.214a1.914 1.914 0 0 0 1.636 -2.87l-8.106 -13.536a1.914 1.914 0 0 0 -3.274 0z"/><path d="M12 16h.01"/></svg>`;
    }
  }

  // ---------- 8.1 ПОДСЧЁТ ИНДЕКСА СОЦИАЛЬНОЙ АКТИВНОСТИ И ПРАВА НА ГРАНТ (50% / 100%) ----------
  function isSocialActivityRecord(rec) {
    return Boolean(rec && (rec.category === SA_CATEGORY_KEY || rec.cardType === "social_activity"));
  }

  function extractSaItemsFromEntry(ent) {
    if (!ent) return [];
    if (Array.isArray(ent.saItems) && ent.saItems.length) {
      return ent.saItems.filter(it => it && it.criterion);
    }
    if (ent.saCriterion) {
      return [{
        criterion: ent.saCriterion,
        conditionId: ent.saConditionId || "",
        conditionText: ent.saConditionText || "",
        score10: clampScore10(ent.saScore10),
        regPoints: ent.saRegPoints !== undefined
          ? Math.round(Number(ent.saRegPoints) * 10) / 10
          : score10ToRegulationPoints(ent.saCriterion, ent.saScore10)
      }];
    }
    return [];
  }

  function computeStudentSocialActivitySummary(studentId) {
    const stState = getState();
    const recs = (stState.monitoring || []).filter(m => m && m.studentId === studentId && isSocialActivityRecord(m));
    const latestByCrit = new Map();

    recs.forEach(rec => {
      const entries = Array.isArray(rec.entries) ? rec.entries : [];
      entries.forEach((ent, eIdx) => {
        const items = extractSaItemsFromEntry(ent);
        items.forEach((it, iIdx) => {
          const tsKey = `${ent.date || ""}_${String(eIdx).padStart(4, "0")}_${String(iIdx).padStart(2, "0")}`;
          const prev = latestByCrit.get(it.criterion);
          if (!prev || tsKey >= prev.tsKey) {
            const s10 = clampScore10(it.score10);
            const regPts = it.regPoints !== undefined
              ? Math.round(Number(it.regPoints) * 10) / 10
              : score10ToRegulationPoints(it.criterion, s10);
            latestByCrit.set(it.criterion, {
              tsKey,
              score10: s10,
              regPoints: regPts,
              date: ent.date || "",
              conditionText: it.conditionText || "",
              link: ent.link || ""
            });
          }
        });
      });
    });

    let rawSum = 0;
    let evaluatedCount = 0;
    const breakdown = SA_CRITERIA.map(c => {
      const found = latestByCrit.get(c.key);
      const pts = found ? Math.min(c.maxPoints, Math.max(0, found.regPoints)) : 0;
      if (found) evaluatedCount++;
      rawSum += pts;
      return {
        ...c,
        evaluated: Boolean(found),
        score10: found ? found.score10 : null,
        points: Math.round(pts * 10) / 10,
        pct: c.maxPoints > 0 ? Math.round((pts / c.maxPoints) * 100) : 0,
        lastDate: found ? found.date : "",
        conditionText: found ? found.conditionText : ""
      };
    });

    const penaltyFound = latestByCrit.get("penalty");
    const penaltyPoints = penaltyFound ? Math.min(15, Math.max(0, penaltyFound.regPoints)) : 0;
    const totalScore = Math.max(0, Math.min(100, Math.round((rawSum - penaltyPoints) * 10) / 10));
    const percentage = Math.round(totalScore);

    let levelRu = "Низкая активность";
    let levelOz = "Past faollik";
    let levelColor = "#f59e0b";
    if (totalScore >= 70) {
      levelRu = "Высокая активность";
      levelOz = "Yuqori faollik";
      levelColor = "#10b981";
    } else if (totalScore >= 45) {
      levelRu = "Средняя активность";
      levelOz = "Örta faollik";
      levelColor = "#3b82f6";
    }

    const st = (stState.students || []).find(s => s.id === studentId);
    const studyForm = (st && st.studyForm) ? st.studyForm : "contract";
    const isContractBased = studyForm === "contract" || studyForm === "half_grant";
    let grantTier = "none"; // "100" | "50" | "none"
    if (isContractBased && evaluatedCount > 0) {
      if (totalScore >= 85) {
        grantTier = "100";
      } else if (totalScore >= 70) {
        grantTier = "50";
      }
    }

    return {
      studentId,
      hasCard: recs.length > 0,
      cardId: recs[0] ? recs[0].id : "",
      totalScore,
      percentage,
      evaluatedCount,
      penaltyPoints,
      breakdown,
      levelRu,
      levelOz,
      levelColor,
      grantTier,
      isContractBased
    };
  }

  function computeAllStudentsSocialRating(filters = {}) {
    const stState = getState();
    let students = typeof getRoleScopedStudents === "function"
      ? [...getRoleScopedStudents()]
      : [...(stState.students || [])];

    const allWithSummary = students.map(s => ({
      student: s,
      summary: computeStudentSocialActivitySummary(s.id)
    }));
    allWithSummary.sort((a, b) => {
      if (b.summary.totalScore !== a.summary.totalScore) return b.summary.totalScore - a.summary.totalScore;
      return String(a.student.name || "").localeCompare(String(b.student.name || ""));
    });

    const globalRankMap = new Map();
    const totalCohort = allWithSummary.length;
    allWithSummary.forEach((item, idx) => {
      globalRankMap.set(item.student.id, { rank: idx + 1, total: totalCohort });
    });

    let filtered = allWithSummary.map(item => ({
      ...item,
      globalRank: globalRankMap.get(item.student.id)?.rank || 1,
      globalTotal: totalCohort
    }));

    if (filters.tutor && filters.tutor !== "all") {
      filtered = filtered.filter(x => x.student.tutorId === filters.tutor);
    }
    if (filters.group && filters.group !== "all") {
      filtered = filtered.filter(x => x.student.group === filters.group);
    }
    if (filters.course && filters.course !== "all") {
      filtered = filtered.filter(x => String(x.student.course || "") === String(filters.course));
    }
    if (filters.gender && filters.gender !== "all") {
      filtered = filtered.filter(x => x.student.gender === filters.gender);
    }
    if (filters.studyForm && filters.studyForm !== "all") {
      filtered = filtered.filter(x => (x.student.studyForm || "contract") === filters.studyForm);
    }
    if (filters.grantOnly) {
      filtered = filtered.filter(x => x.summary.grantTier === "100" || x.summary.grantTier === "50");
    }
    const q = String(filters.search || "").trim().toLowerCase();
    if (q) {
      filtered = filtered.filter(x =>
        String(x.student.name || "").toLowerCase().includes(q) ||
        String(x.student.group || "").toLowerCase().includes(q)
      );
    }

    const sortDir = filters.sort === "asc" ? "asc" : "desc";
    filtered.sort((a, b) => {
      const diff = a.summary.totalScore - b.summary.totalScore;
      if (diff !== 0) return sortDir === "asc" ? diff : -diff;
      return String(a.student.name || "").localeCompare(String(b.student.name || ""));
    });

    return filtered;
  }

  function evaluateAndNotifyGrantEligibility(studentId, showImmediateToast = false) {
    const stState = getState();
    const st = (stState.students || []).find(s => s.id === studentId);
    if (!st) return;
    const sum = computeStudentSocialActivitySummary(studentId);
    if (sum.grantTier !== "100" && sum.grantTier !== "50") return;

    const now = new Date();
    const yearKey = now.getFullYear();
    const isEndOfAcademicYear = (now.getMonth() + 1) >= 5 && (now.getMonth() + 1) <= 7;
    const notifStorageKey = `${SA_GRANT_NOTIF_PREFIX}${st.id}_${sum.grantTier}_${yearKey}`;

    const grantLabelRu = sum.grantTier === "100" ? "100% образовательный грант" : "50% образовательный грант";
    const grantLabelOz = sum.grantTier === "100" ? "100% ta’lim grantiga" : "50% ta’lim grantiga";
    const periodNoteRu = isEndOfAcademicYear
      ? "По итогам окончания курса"
      : "По текущему рейтингу социальной активности (к окончанию курса)";
    const periodNoteOz = isEndOfAcademicYear
      ? "Kurs yakuni natijalariga köra"
      : "Joriy ijtimoiy faollik reytingi böyiça (kurs yakunida)";

    const msgText = tr(
      `${periodNoteRu}: контрактный студент ${st.name} (${st.group}, ${st.course} курс) набрал ${formatCleanNum(sum.totalScore)}/100 баллов и достоин перевода на ${grantLabelRu}!`,
      `${periodNoteOz}: kontrakt asosida öqiyotgan talaba ${st.name} (${st.group}, ${st.course}-kurs) ${formatCleanNum(sum.totalScore)}/100 ball töpladi va ${grantLabelOz} tavsiya etilişga munosib!`
    );

    if (showImmediateToast && typeof window.showToast === "function") {
      window.showToast(msgText);
    }

    if (localStorage.getItem(notifStorageKey)) return;
    localStorage.setItem(notifStorageKey, "1");

    const me = getMe();
    const recipients = new Set();
    if (st.tutorId) recipients.add(st.tutorId);
    if (me && me.id) recipients.add(me.id);

    if (!Array.isArray(stState.notifications)) stState.notifications = [];
    const nowStr = now.toLocaleString();
    recipients.forEach(uid => {
      stState.notifications.unshift({
        id: `notif_grant_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        userId: uid,
        text: msgText,
        refType: "monitoring",
        refId: sum.cardId || "tasks",
        read: false,
        time: nowStr
      });
    });

    if (typeof window.saveState === "function") window.saveState();
    if (typeof window.updateChatIndicators === "function") window.updateChatIndicators();
  }

  function scanAllStudentsGrantNotifications() {
    const stState = getState();
    const students = typeof getRoleScopedStudents === "function"
      ? getRoleScopedStudents()
      : (stState.students || []);
    students.forEach(s => {
      if (s && (s.studyForm === "contract" || s.studyForm === "half_grant")) {
        evaluateAndNotifyGrantEligibility(s.id, false);
      }
    });
  }

  // ---------- 8.2 СТИЛИ МОДУЛЯ СОЦИАЛЬНОЙ АКТИВНОСТИ (11 КАТЕГОРИЙ, СВОДКА, РЕЙТИНГ) ----------
  function ensureSocialActivityStyles() {
    if (document.getElementById("saModuleStyles")) return;
    const st = document.createElement("style");
    st.id = "saModuleStyles";
    st.textContent = `
      .sa-multi-builder {
        padding: 13px 14px;
        border-radius: 14px;
        background: rgba(16, 185, 129, 0.05);
        border: 1px solid rgba(16, 185, 129, 0.25);
        margin-bottom: 12px;
      }
      .sa-multi-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        flex-wrap: wrap;
        margin-bottom: 10px;
      }
      .sa-multi-title {
        font-size: 12px;
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 0.04em;
        color: #059669;
      }
      body.dark .sa-multi-title {
        color: #34d399;
      }
      .sa-multi-sub {
        font-size: 12px;
        color: var(--text-muted);
        margin-bottom: 10px;
        line-height: 1.4;
      }
      .sa-crit-checklist {
        display: flex;
        flex-direction: column;
        gap: 7px;
        max-height: 44vh;
        overflow-y: auto;
        padding-right: 3px;
      }
      .sa-crit-card {
        border-radius: 12px;
        border: 1px solid var(--border);
        background: var(--surface);
        transition: border-color 0.15s ease, box-shadow 0.15s ease, background-color 0.15s ease;
      }
      .sa-crit-card.active {
        border-color: rgba(16, 185, 129, 0.55);
        box-shadow: 0 4px 14px rgba(16, 185, 129, 0.08);
      }
      .sa-crit-card.penalty-card.active {
        border-color: rgba(239, 68, 68, 0.55);
        box-shadow: 0 4px 14px rgba(239, 68, 68, 0.08);
      }
      .sa-crit-card-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        padding: 9px 12px;
        cursor: pointer;
        user-select: none;
      }
      .sa-crit-card-left {
        display: flex;
        align-items: center;
        gap: 9px;
        min-width: 0;
        flex: 1;
      }
      .sa-crit-cb {
        width: 17px;
        height: 17px;
        accent-color: #10b981;
        cursor: pointer;
        flex-shrink: 0;
        margin: 0;
      }
      .sa-crit-card.penalty-card .sa-crit-cb {
        accent-color: #ef4444;
      }
      .sa-crit-card-ico {
        width: 28px;
        height: 28px;
        border-radius: 8px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
      }
      .sa-crit-card-title {
        font-size: 13px;
        font-weight: 700;
        color: var(--text);
        line-height: 1.25;
      }
      .sa-crit-card-prev {
        font-size: 11px;
        color: #059669;
        font-weight: 600;
        margin-top: 1px;
      }
      body.dark .sa-crit-card-prev {
        color: #34d399;
      }
      .sa-crit-card-right {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        flex-shrink: 0;
      }
      .sa-crit-pts-pill {
        padding: 3px 9px;
        border-radius: 999px;
        font-size: 11.5px;
        font-weight: 800;
        background: var(--surface-alt);
        border: 1px solid var(--border);
        color: var(--text-muted);
        white-space: nowrap;
      }
      .sa-crit-card.active .sa-crit-pts-pill {
        background: rgba(16, 185, 129, 0.14);
        border-color: rgba(16, 185, 129, 0.36);
        color: #059669;
      }
      body.dark .sa-crit-card.active .sa-crit-pts-pill {
        color: #34d399;
      }
      .sa-crit-card.penalty-card.active .sa-crit-pts-pill {
        background: rgba(239, 68, 68, 0.14);
        border-color: rgba(239, 68, 68, 0.36);
        color: #dc2626;
      }
      body.dark .sa-crit-card.penalty-card.active .sa-crit-pts-pill {
        color: #f87171;
      }
      .sa-crit-card-body {
        padding: 0 12px 11px 12px;
        border-top: 1px dashed var(--border);
        margin-top: 2px;
        padding-top: 9px;
      }
      .sa-score-pills-row {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 4px;
        margin-top: 7px;
      }
      .sa-score-pill {
        min-width: 28px;
        height: 28px;
        padding: 0 6px;
        border-radius: 7px;
        border: 1px solid var(--border);
        background: var(--surface-alt);
        color: var(--text);
        font-family: inherit;
        font-size: 11.5px;
        font-weight: 700;
        cursor: pointer;
        transition: all 0.13s ease;
      }
      .sa-score-pill:hover {
        border-color: #10b981;
        color: #059669;
      }
      .sa-score-pill.active {
        background: #10b981;
        border-color: #10b981;
        color: #ffffff;
      }
      .sa-crit-card.penalty-card .sa-score-pill.active {
        background: #ef4444;
        border-color: #ef4444;
        color: #ffffff;
      }
      .sa-score-num-input {
        width: 74px !important;
        height: 28px !important;
        padding: 0 6px !important;
        font-size: 12px !important;
        text-align: center;
        font-weight: 800;
      }
      .sa-reg-preview-pill {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 4px 11px;
        border-radius: 999px;
        background: rgba(37, 99, 235, 0.1);
        border: 1px solid rgba(37, 99, 235, 0.25);
        color: #2563eb;
        font-size: 12px;
        font-weight: 800;
      }
      body.dark .sa-reg-preview-pill {
        color: #60a5fa;
      }

      /* Плашка текущего рейтинга и показателя внутри созданной карточки */
      .sa-card-summary-banner {
        margin-top: 10px;
        padding: 11px 13px;
        border-radius: 13px;
        background: linear-gradient(135deg, rgba(37, 99, 235, 0.07), rgba(16, 185, 129, 0.09));
        border: 1px solid rgba(16, 185, 129, 0.28);
        display: flex;
        flex-direction: column;
        gap: 9px;
      }
      .sa-card-summary-top {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        flex-wrap: wrap;
      }
      .sa-card-score-main {
        display: flex;
        align-items: center;
        gap: 10px;
      }
      .sa-card-score-ring-mini {
        width: 46px;
        height: 46px;
        border-radius: 50%;
        background: var(--surface);
        border: 2.5px solid #10b981;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 13.5px;
        font-weight: 800;
        color: #059669;
        flex-shrink: 0;
      }
      body.dark .sa-card-score-ring-mini {
        color: #34d399;
      }
      .sa-card-chips-wrap {
        display: flex;
        flex-wrap: wrap;
        gap: 5px;
      }
      .sa-mini-cat-chip {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        padding: 2px 8px;
        border-radius: 7px;
        background: var(--surface);
        border: 1px solid var(--border);
        font-size: 11px;
        font-weight: 600;
        color: var(--text);
      }
      .sa-mini-cat-chip strong {
        color: #059669;
      }
      body.dark .sa-mini-cat-chip strong {
        color: #34d399;
      }
      .sa-grant-pill {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        padding: 3px 9px;
        border-radius: 999px;
        font-size: 11px;
        font-weight: 800;
        background: rgba(16, 185, 129, 0.15);
        border: 1px solid rgba(16, 185, 129, 0.38);
        color: #047857;
      }
      body.dark .sa-grant-pill {
        color: #34d399;
      }
      .sa-grant-pill.g100 {
        background: linear-gradient(135deg, rgba(16, 185, 129, 0.2), rgba(5, 150, 105, 0.18));
        border-color: #10b981;
      }
      .sa-link-pill {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        margin-top: 6px;
        padding: 4px 10px;
        border-radius: 8px;
        background: rgba(37, 99, 235, 0.09);
        border: 1px solid rgba(37, 99, 235, 0.24);
        color: #2563eb;
        font-size: 12px;
        font-weight: 600;
        text-decoration: none;
        word-break: break-all;
      }
      .sa-link-pill:hover {
        background: rgba(37, 99, 235, 0.16);
      }
      body.dark .sa-link-pill {
        color: #60a5fa;
      }

      /* Модальное окно визуальной сводки (по образцу Ijtimoiy faollik) */
      #saSummaryModal .modal-box {
        max-width: 880px;
        width: min(95vw, 880px);
      }
      .sa-sum-meta-strip {
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex-wrap: wrap;
        gap: 8px;
        padding: 10px 14px;
        border-radius: 12px;
        background: var(--surface-alt);
        border: 1px solid var(--border);
        margin-bottom: 14px;
        font-size: 12.5px;
      }
      .sa-sum-hero-card {
        padding: 20px 22px;
        border-radius: 18px;
        background: var(--surface);
        border: 1px solid var(--border);
        box-shadow: 0 8px 26px rgba(15, 23, 42, 0.05);
      }
      .sa-sum-top-brand {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        flex-wrap: wrap;
        margin-bottom: 18px;
      }
      .sa-sum-brand-left {
        display: flex;
        align-items: center;
        gap: 12px;
      }
      .sa-sum-blue-badge {
        width: 44px;
        height: 44px;
        border-radius: 13px;
        background: #3b82f6;
        color: #ffffff;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 6px 16px rgba(59, 130, 246, 0.28);
        flex-shrink: 0;
      }
      .sa-sum-grid {
        display: grid;
        grid-template-columns: 230px 1fr;
        gap: 24px;
        align-items: start;
      }
      @media (max-width: 740px) {
        .sa-sum-grid {
          grid-template-columns: 1fr;
        }
      }
      .sa-sum-gauge-col {
        display: flex;
        flex-direction: column;
        align-items: center;
        text-align: center;
        padding: 12px 10px;
      }
      .sa-sum-gauge-title {
        font-size: 14px;
        font-weight: 700;
        color: var(--text);
        margin-bottom: 14px;
      }
      .sa-sum-donut-wrap {
        position: relative;
        width: 158px;
        height: 158px;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .sa-sum-donut-pct {
        position: absolute;
        font-size: 30px;
        font-weight: 800;
        color: var(--text);
      }
      .sa-sum-level-lbl {
        font-size: 14px;
        font-weight: 700;
        color: var(--text);
        margin-top: 12px;
      }
      .sa-sum-rank-btn {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        margin-top: 8px;
        padding: 5px 12px;
        border-radius: 999px;
        border: 1px solid rgba(245, 158, 11, 0.35);
        background: rgba(245, 158, 11, 0.1);
        color: #b45309;
        font-family: inherit;
        font-size: 12.5px;
        font-weight: 700;
        cursor: pointer;
        transition: all 0.15s ease;
      }
      body.dark .sa-sum-rank-btn {
        color: #fbbf24;
      }
      .sa-sum-rank-btn:hover {
        background: rgba(245, 158, 11, 0.2);
      }
      .sa-sum-bars-title {
        font-size: 14.5px;
        font-weight: 700;
        color: var(--text);
        margin-bottom: 14px;
      }
      .sa-crit-row {
        display: flex;
        align-items: center;
        gap: 12px;
        margin-bottom: 13px;
      }
      .sa-crit-ico-box {
        width: 34px;
        height: 34px;
        border-radius: 10px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
      }
      .sa-crit-body {
        flex: 1;
        min-width: 0;
      }
      .sa-crit-top {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        margin-bottom: 5px;
        font-size: 13px;
      }
      .sa-crit-name {
        font-weight: 600;
        color: var(--text);
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .sa-crit-val {
        font-weight: 700;
        color: var(--text);
        white-space: nowrap;
      }
      .sa-crit-val span {
        color: var(--text-muted);
        font-weight: 600;
      }
      .sa-crit-track {
        width: 100%;
        height: 7px;
        border-radius: 999px;
        background: var(--surface-alt);
        overflow: hidden;
      }
      .sa-crit-fill {
        height: 100%;
        border-radius: 999px;
        background: linear-gradient(90deg, #10b981 0%, #3b82f6 100%);
        transition: width 0.3s ease;
      }
      .sa-expand-btn {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        margin-top: 4px;
        padding: 4px 2px;
        border: none;
        background: transparent;
        color: #10b981;
        font-family: inherit;
        font-size: 13.5px;
        font-weight: 700;
        cursor: pointer;
      }
      .sa-expand-btn:hover {
        text-decoration: underline;
      }
      .sa-sum-notice-box {
        margin-top: 16px;
        padding: 13px 16px;
        border-radius: 12px;
        background: rgba(16, 185, 129, 0.09);
        border: 1px solid rgba(16, 185, 129, 0.24);
        color: var(--text);
        font-size: 12.5px;
        line-height: 1.5;
      }

      /* Модальное окно рейтинга социальной активности */
      #saRatingModal .modal-box {
        max-width: 1060px;
        width: min(96vw, 1060px);
      }
      .sa-rating-filters {
        display: grid;
        grid-template-columns: repeat(6, minmax(0, 1fr));
        gap: 8px;
        margin-bottom: 12px;
      }
      @media (max-width: 920px) {
        .sa-rating-filters {
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }
      }
      .sa-rank-num {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-width: 28px;
        height: 24px;
        padding: 0 7px;
        border-radius: 999px;
        font-size: 12px;
        font-weight: 800;
        background: var(--surface-alt);
        color: var(--text);
      }
      .sa-rank-num.top1 { background: rgba(245, 158, 11, 0.18); color: #b45309; }
      .sa-rank-num.top2 { background: rgba(148, 163, 184, 0.22); color: #475569; }
      .sa-rank-num.top3 { background: rgba(234, 88, 12, 0.16); color: #c2410c; }
      body.dark .sa-rank-num.top1 { color: #fbbf24; }
      body.dark .sa-rank-num.top2 { color: #cbd5e1; }
      body.dark .sa-rank-num.top3 { color: #fdba74; }
    `;
    document.head.appendChild(st);
  }

  // ---------- 8.3 УНИВЕРСАЛЬНЫЙ КОНСТРУКТОР 11 КАТЕГОРИЙ (И ДЛЯ СОЗДАНИЯ КАРТЫ, И ДЛЯ ПРОДОЛЖЕНИЯ ЗАПИСИ) ----------
  function ensureSocialActivityCategoryRegistered() {
    if (typeof MONITORING_CATEGORIES !== "undefined" && Array.isArray(MONITORING_CATEGORIES)) {
      if (!MONITORING_CATEGORIES.some(c => c.value === SA_CATEGORY_KEY)) {
        MONITORING_CATEGORIES.unshift({
          value: SA_CATEGORY_KEY,
          ru: "Социальная активность",
          oz: "Ijtimoiy faollik"
        });
      }
    }
  }

  function createEmptySaDraftMap() {
    const items = {};
    getSaAllCriterionItems().forEach(c => {
      const firstCond = c.conditions && c.conditions[0];
      items[c.key] = {
        enabled: false,
        conditionId: firstCond ? firstCond.id : "",
        score10: firstCond ? firstCond.score10 : 10
      };
    });
    return { items, link: "" };
  }

  let _saCreateMultiDraft = createEmptySaDraftMap();
  const _saQuickMultiDrafts = {};

  function getSaQuickMultiDraft(recId) {
    if (!_saQuickMultiDrafts[recId]) {
      _saQuickMultiDrafts[recId] = createEmptySaDraftMap();
    }
    return _saQuickMultiDrafts[recId];
  }

  function renderSaMultiChecklistUi(hostEl, draftObj, studentId, scopePrefix, onChangeCb) {
    if (!hostEl) return;
    const existingSum = studentId ? computeStudentSocialActivitySummary(studentId) : null;
    const existingMap = new Map();
    if (existingSum && Array.isArray(existingSum.breakdown)) {
      existingSum.breakdown.forEach(b => {
        if (b.evaluated) existingMap.set(b.key, b);
      });
    }

    // Подсчёт итогового балла (с учётом уже накопленных баллов студента + новых отмеченных категорий)
    let checkedCount = 0;
    let newOrUpdatedPts = 0;
    const mergedScores = new Map();
    existingMap.forEach((val, k) => mergedScores.set(k, val.points));

    SA_CRITERIA.forEach(c => {
      const d = draftObj.items[c.key];
      if (d && d.enabled) {
        checkedCount++;
        const pts = score10ToRegulationPoints(c.key, d.score10);
        newOrUpdatedPts += pts;
        mergedScores.set(c.key, pts);
      }
    });

    let projectedRaw = 0;
    mergedScores.forEach(v => { projectedRaw += v; });
    const penDraft = draftObj.items["penalty"];
    const projectedPenalty = (penDraft && penDraft.enabled)
      ? score10ToRegulationPoints("penalty", penDraft.score10)
      : (existingSum ? existingSum.penaltyPoints : 0);
    const projectedTotal = Math.max(0, Math.min(100, Math.round((projectedRaw - projectedPenalty) * 10) / 10));

    const allCrits = getSaAllCriterionItems();
    const cardsHtml = allCrits.map(c => {
      const isPenalty = c.key === "penalty";
      const d = draftObj.items[c.key];
      const conds = c.conditions || [];
      const regPts = score10ToRegulationPoints(c.key, d.score10);
      const prevInfo = existingMap.get(c.key);
      const condWrapId = `${scopePrefix}_cond_${c.key}`;
      const pillsHtml = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(n => `
        <button type="button" class="sa-score-pill ${Number(d.score10) === n ? "active" : ""}" data-sa-crit="${c.key}" data-sa-pill="${n}">${n}</button>
      `).join("");

      return `
        <div class="sa-crit-card ${isPenalty ? "penalty-card" : ""} ${d.enabled ? "active" : ""}">
          <div class="sa-crit-card-head" data-sa-toggle-row="${c.key}">
            <div class="sa-crit-card-left">
              <input type="checkbox" class="sa-crit-cb" data-sa-cb="${c.key}" ${d.enabled ? "checked" : ""} />
              <span class="sa-crit-card-ico" style="background:${c.bg};">
                ${getSaVectorIconSvg(c.icon, c.color, 16)}
              </span>
              <div style="min-width:0; flex:1;">
                <div class="sa-crit-card-title">${esc(getSaCriterionLabel(c))}</div>
                ${prevInfo ? `<div class="sa-crit-card-prev">${tr("Уже накоплено", "Avval töplangan")}: ${formatCleanNum(prevInfo.points)} / ${c.maxPoints} ${tr("б.", "ball")} (${formatCleanNum(prevInfo.score10)}/10)</div>` : ""}
              </div>
            </div>
            <div class="sa-crit-card-right">
              <span class="sa-crit-pts-pill">
                ${d.enabled
                  ? `${isPenalty ? "-" : ""}${formatCleanNum(regPts)} / ${c.maxPoints} ${tr("б.", "ball")}`
                  : `${tr("макс.", "maks.")} ${isPenalty ? "-15" : c.maxPoints} ${tr("б.", "ball")}`}
              </span>
            </div>
          </div>

          ${d.enabled ? `
            <div class="sa-crit-card-body">
              <div class="custom-select" id="${condWrapId}"></div>
              <div class="sa-score-pills-row">
                ${pillsHtml}
                <input type="number" class="form-input sa-score-num-input" data-sa-num="${c.key}" min="0" max="10" step="0.5" value="${d.score10}" title="${tr("Оценка 0–10", "Baho 0–10")}" />
              </div>
            </div>
          ` : ""}
        </div>
      `;
    }).join("");

    const linkInputId = `${scopePrefix}_link_inp`;
    hostEl.innerHTML = `
      <div class="sa-multi-head">
        <span class="sa-multi-title">${tr("Критерии социальной активности (11 направлений)", "Ijtimoiy faollik mezonlari (11 ta yönaliş)")}</span>
        <span class="sa-reg-preview-pill">
          ${tr("Выбрано", "Tanlandi")}: ${checkedCount}/11 • ${tr("Итого в карте", "Kartada jami")}: ${formatCleanNum(projectedTotal)} / 100 ${tr("б.", "ball")}
        </span>
      </div>
      <div class="sa-multi-sub">
        ${tr(
          "Отметьте нужные критерии (необязательно заполнять все сразу) и выберите оценку по 10-бальной шкале. Остальные критерии можно будет дополнить позже в карточке.",
          "Kerakli mezonlarni belgilang (hammasini birdan töldiriş şart emas) va 10 ballik şkala böyiça baholang. Qolgan mezonlarni keyinroq kartada davom ettiriş mumkin."
        )}
      </div>

      <div class="sa-crit-checklist">
        ${cardsHtml}
      </div>

      <div class="form-group" style="margin-top:10px; margin-bottom:0;">
        <label class="form-label" style="font-size:11px;">${tr("Подтверждающая ссылка (необязательно)", "Asoslovçi havola (ixtiyoriy)")}</label>
        <input type="url" id="${linkInputId}" class="form-input" value="${esc(draftObj.link || "")}" placeholder="https://t.me/... ${tr("или ссылка на сертификат / протокол", "yoki sertifikat / bayonnoma havolasi")}" />
      </div>
    `;

    // Рендерим custom-select условий для всех включённых критериев
    allCrits.forEach(c => {
      const d = draftObj.items[c.key];
      if (!d || !d.enabled) return;
      const conds = c.conditions || [];
      const condOpts = conds.map(x => ({ value: x.id, label: getSaConditionLabel(x) }));
      const wrapId = `${scopePrefix}_cond_${c.key}`;
      if (typeof window.renderCustomSelect === "function") {
        window.renderCustomSelect(wrapId, condOpts, d.conditionId, (val) => {
          d.conditionId = val;
          const picked = conds.find(x => x.id === val);
          if (picked) d.score10 = picked.score10;
          onChangeCb();
        });
      }
    });

    // Обработчики включения/отключения категории
    hostEl.querySelectorAll("[data-sa-toggle-row]").forEach(rowHead => {
      rowHead.addEventListener("click", (e) => {
        const key = rowHead.getAttribute("data-sa-toggle-row");
        const cb = rowHead.querySelector("[data-sa-cb]");
        if (e.target === cb) {
          draftObj.items[key].enabled = cb.checked;
        } else {
          draftObj.items[key].enabled = !draftObj.items[key].enabled;
        }
        onChangeCb();
      });
    });

    // Кнопки быстрых оценок 0..10
    hostEl.querySelectorAll("[data-sa-pill]").forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const key = btn.getAttribute("data-sa-crit");
        const val = clampScore10(btn.getAttribute("data-sa-pill"));
        draftObj.items[key].enabled = true;
        draftObj.items[key].score10 = val;
        onChangeCb();
      });
    });

    // Поле точного числового ввода (например 7.5)
    hostEl.querySelectorAll("[data-sa-num]").forEach(inp => {
      inp.addEventListener("input", (e) => {
        e.stopPropagation();
        const key = inp.getAttribute("data-sa-num");
        draftObj.items[key].enabled = true;
        draftObj.items[key].score10 = clampScore10(inp.value);
        // Обновляем бейдж строки и общую плашку без потери фокуса ввода
        const card = inp.closest(".sa-crit-card");
        const pill = card ? card.querySelector(".sa-crit-pts-pill") : null;
        const cMeta = getSaCriterionByKey(key);
        const pts = score10ToRegulationPoints(key, draftObj.items[key].score10);
        if (pill) {
          pill.textContent = `${key === "penalty" ? "-" : ""}${formatCleanNum(pts)} / ${cMeta.maxPoints} ${tr("б.", "ball")}`;
        }
        if (card) {
          card.querySelectorAll("[data-sa-pill]").forEach(b => {
            b.classList.toggle("active", Number(b.getAttribute("data-sa-pill")) === Number(draftObj.items[key].score10));
          });
        }
        // Пересчитываем верхнюю плашку итогов
        let cCnt = 0;
        const mScores = new Map();
        existingMap.forEach((v, k) => mScores.set(k, v.points));
        SA_CRITERIA.forEach(cr => {
          const it = draftObj.items[cr.key];
          if (it && it.enabled) {
            cCnt++;
            mScores.set(cr.key, score10ToRegulationPoints(cr.key, it.score10));
          }
        });
        let rSum = 0;
        mScores.forEach(v => { rSum += v; });
        const pIt = draftObj.items["penalty"];
        const pPts = (pIt && pIt.enabled) ? score10ToRegulationPoints("penalty", pIt.score10) : (existingSum ? existingSum.penaltyPoints : 0);
        const tot = Math.max(0, Math.min(100, Math.round((rSum - pPts) * 10) / 10));
        const topPill = hostEl.querySelector(".sa-reg-preview-pill");
        if (topPill) {
          topPill.textContent = `${tr("Выбрано", "Tanlandi")}: ${cCnt}/11 • ${tr("Итого в карте", "Kartada jami")}: ${formatCleanNum(tot)} / 100 ${tr("б.", "ball")}`;
        }
      });
    });

    const linkInp = document.getElementById(linkInputId);
    if (linkInp) {
      linkInp.addEventListener("input", () => {
        draftObj.link = linkInp.value;
      });
    }
  }

  function syncMonitoringModalSocialActivityUi() {
    ensureSocialActivityStyles();
    const modal = document.getElementById("monitoringModal");
    if (!modal) return;
    let wrap = document.getElementById("monSocialActivityCreateWrap");
    if (!wrap) {
      const debtWrap = document.getElementById("monDebtWrap");
      wrap = document.createElement("div");
      wrap.id = "monSocialActivityCreateWrap";
      wrap.className = "sa-multi-builder hidden";
      if (debtWrap && debtWrap.parentNode) {
        debtWrap.insertAdjacentElement("afterend", wrap);
      }
    }
    const isSa = typeof monModalCategory !== "undefined" && monModalCategory === SA_CATEGORY_KEY;
    wrap.classList.toggle("hidden", !isSa);
    if (isSa) {
      const stId = typeof monModalStudentId !== "undefined" ? monModalStudentId : "";
      renderSaMultiChecklistUi(wrap, _saCreateMultiDraft, stId, "saCreate", () => {
        syncMonitoringModalSocialActivityUi();
      });
    }
  }

  // ---------- 8.4 ПОДДЕРЖКА ССЫЛОК И 11 КАТЕГОРИЙ ПРИ ПРОДОЛЖЕНИИ ЗАПИСИ В КАРТОЧКЕ ----------
  function renderSaQuickControls(rec) {
    const recId = rec.id;
    const noteInp = document.getElementById(`noteInput_${recId}`);
    if (!noteInp) return;

    const oldCatWrap = document.getElementById(`monQuickCatWrap_${recId}`);
    if (oldCatWrap) oldCatWrap.classList.add("hidden");
    const posCheck = document.getElementById(`posCheck_${recId}`);
    if (posCheck && posCheck.parentElement) posCheck.parentElement.classList.add("hidden");

    let panel = document.getElementById(`monSaQuickPanel_${recId}`);
    if (!panel) {
      panel = document.createElement("div");
      panel.id = `monSaQuickPanel_${recId}`;
      panel.className = "sa-multi-builder";
      panel.style.marginTop = "8px";
      panel.style.marginBottom = "8px";
      noteInp.parentNode.insertBefore(panel, noteInp);
    }

    const draft = getSaQuickMultiDraft(recId);
    renderSaMultiChecklistUi(panel, draft, rec.studentId, `saQ_${recId}`, () => {
      renderSaQuickControls(rec);
    });
  }

  function enhanceRenderedSocialActivityCards() {
    ensureSocialActivityStyles();
    const stState = getState();
    const container = document.getElementById("monitoringCardsContainer");
    if (!container) return;

    const ratingList = computeAllStudentsSocialRating();
    const ratingMap = new Map();
    ratingList.forEach(x => ratingMap.set(x.student.id, x));

    container.querySelectorAll(".diary-card[data-diary-rec-id]").forEach(card => {
      const recId = card.getAttribute("data-diary-rec-id");
      const rec = (stState.monitoring || []).find(m => m && m.id === recId);
      if (!rec || !isSocialActivityRecord(rec)) return;

      const sum = computeStudentSocialActivitySummary(rec.studentId);
      const topActions = card.querySelector(".st-card-top > div:last-child");
      if (topActions && !topActions.querySelector(".sa-open-summary-btn")) {
        const sumBtn = document.createElement("button");
        sumBtn.type = "button";
        sumBtn.className = "btn-orange sm sa-open-summary-btn";
        sumBtn.innerHTML = `
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0"/><path d="M12 3v9l6.3 6.3"/></svg>
          <span>${tr("Общая сводка", "Umumiy xulosa")}</span>
        `;
        sumBtn.onclick = () => window.openSocialActivitySummaryModal(rec.studentId);
        topActions.insertBefore(sumBtn, topActions.firstChild);
      }

      // Плашка с текущим рейтингом студента, показателем и накопленными баллами по критериям
      const topRow = card.querySelector(".st-card-top");
      if (topRow && !card.querySelector(".sa-card-summary-banner")) {
        const rItem = ratingMap.get(rec.studentId);
        const rankStr = rItem ? `#${rItem.globalRank} / ${rItem.globalTotal}` : "—";
        const grantHtml = sum.grantTier === "100"
          ? `<span class="sa-grant-pill g100">${tr("Достоин 100% гранта", "100% grantga munosib")}</span>`
          : (sum.grantTier === "50"
              ? `<span class="sa-grant-pill">${tr("Достоин 50% гранта", "50% grantga munosib")}</span>`
              : "");

        const evaluatedChips = sum.breakdown
          .filter(b => b.evaluated)
          .map(b => `<span class="sa-mini-cat-chip">${esc(getSaCriterionShortLabel(b))}: <strong>${formatCleanNum(b.points)}/${b.maxPoints}</strong></span>`)
          .join("");
        const penChip = sum.penaltyPoints > 0
          ? `<span class="sa-mini-cat-chip" style="border-color:rgba(239,68,68,0.35); color:#dc2626;">${tr("Штраф", "Çegirma")}: <strong>-${formatCleanNum(sum.penaltyPoints)}</strong></span>`
          : "";

        const banner = document.createElement("div");
        banner.className = "sa-card-summary-banner";
        banner.innerHTML = `
          <div class="sa-card-summary-top">
            <div class="sa-card-score-main">
              <div class="sa-card-score-ring-mini">${sum.percentage}%</div>
              <div>
                <div style="font-weight:800; font-size:13.5px; color:var(--text);">
                  ${formatCleanNum(sum.totalScore)} / 100 ${tr("баллов", "ball")} • <span style="color:var(--accent);">${tr("Рейтинг", "Reyting")}: ${rankStr}</span>
                </div>
                <div class="st-meta">${tr(sum.levelRu, sum.levelOz)} • ${tr("Заполнено критериев", "Töldirilgan mezonlar")}: ${sum.evaluatedCount} / 11</div>
              </div>
            </div>
            <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
              ${grantHtml}
              <button type="button" class="btn-export sm" onclick="window.openSocialActivityRatingModal()">${tr("Рейтинг", "Reyting")}</button>
            </div>
          </div>
          ${(evaluatedChips || penChip) ? `<div class="sa-card-chips-wrap">${evaluatedChips}${penChip}</div>` : ""}
        `;
        topRow.insertAdjacentElement("afterend", banner);
      }

      // Обогащаем каждую запись внутри карточки: бейджи всех оценённых в этой записи критериев + ссылка
      const sortedEntries = typeof sortDiaryEntriesNewestFirst === "function"
        ? sortDiaryEntriesNewestFirst(rec.entries || [])
        : (rec.entries || []).map((ent, origIdx) => ({ ent, origIdx }));
      const entryEls = card.querySelectorAll(".diary-entries .diary-entry-item");
      entryEls.forEach((el, domIdx) => {
        if (el.dataset.saDecorated === "1") return;
        el.dataset.saDecorated = "1";
        const pair = sortedEntries[domIdx];
        const ent = pair ? pair.ent : null;
        if (!ent) return;

        const items = extractSaItemsFromEntry(ent);
        const dateRow = el.querySelector(".diary-entry-date");
        if (items.length && dateRow) {
          items.forEach(it => {
            const cMeta = getSaCriterionByKey(it.criterion);
            const regPts = it.regPoints !== undefined ? it.regPoints : score10ToRegulationPoints(it.criterion, it.score10);
            const scoreBadge = document.createElement("span");
            scoreBadge.className = it.criterion === "penalty" ? "badge-pill rent" : "badge-pill work";
            scoreBadge.style.cssText = "font-size:10.5px; padding:1px 8px;";
            scoreBadge.textContent = `${getSaCriterionShortLabel(cMeta)}: ${formatCleanNum(it.score10)}/10 → ${it.criterion === "penalty" ? "-" : ""}${formatCleanNum(regPts)}/${cMeta.maxPoints} ${tr("б.", "ball")}`;
            dateRow.appendChild(scoreBadge);
          });
        }

        if (ent.link && /^https?:\/\//i.test(String(ent.link).trim())) {
          const safeUrl = String(ent.link).trim();
          const a = document.createElement("a");
          a.href = safeUrl;
          a.target = "_blank";
          a.rel = "noopener noreferrer";
          a.className = "sa-link-pill";
          a.innerHTML = `
            <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><path d="M9 15l6 -6"/><path d="M11 6l.463 -.536a5 5 0 0 1 7.071 7.072l-.534 .464"/><path d="M13 18l-.397 .534a5.068 5.068 0 0 1 -7.127 0a4.972 4.972 0 0 1 0 -7.071l.524 -.463"/></svg>
            <span>${tr("Подтверждающая ссылка", "Asoslovçi havola")}</span>
          `;
          el.appendChild(a);
        }
      });

      if (rec.status === "active") {
        renderSaQuickControls(rec);
      }
    });
  }

  // ---------- 8.5 МОДАЛКА ВИЗУАЛЬНОЙ СВОДКИ (КАК НА СКРИНШОТЕ) + ЭКСПОРТ В PNG (2K) И SVG ----------
  let _saSummaryModalState = {
    studentId: "",
    expanded: false
  };

  function getStudyFormLabelSafe(studyForm) {
    const sf = studyForm || "contract";
    if (typeof STUDY_FORMS !== "undefined" && Array.isArray(STUDY_FORMS)) {
      const f = STUDY_FORMS.find(x => x.value === sf);
      if (f) return isOz() ? f.oz : f.ru;
    }
    return sf;
  }

  function buildSocialActivityExportSvgString(studentId) {
    const stState = getState();
    const st = (stState.students || []).find(s => s.id === studentId);
    if (!st) return "";
    const sum = computeStudentSocialActivitySummary(studentId);
    const ratingList = computeAllStudentsSocialRating();
    const rItem = ratingList.find(x => x.student.id === studentId);
    const rankStr = rItem ? `#${rItem.globalRank} / ${rItem.globalTotal}` : "#1 / 1";
    const tutor = (stState.users || []).find(u => u.id === st.tutorId);
    const tutorName = tutor ? tutor.name : "—";
    const studyFormLabel = getStudyFormLabelSafe(st.studyForm);
    const createdDateStr = new Date().toLocaleDateString("ru-RU");

    const titleMain = tr("Индекс социальной активности", "Ijtimoiy faollik indeksi");
    const gaugeTitle = tr("Уровень активности", "Faollik darajasi");
    const levelLabel = tr(sum.levelRu, sum.levelOz);
    const rankLabel = `${tr("Рейтинг", "Reyting")}: ${rankStr}`;
    const listTitle = tr("Виды деятельности (Методика №186)", "Faoliyat turlari (186-son Metodika)");

    const metaLine1 = `${tr("Студент", "Talaba")}: ${st.name || "—"}   |   ${tr("Курс", "Kurs")}: ${st.course || "—"}   |   ${tr("Группа", "Guruh")}: ${st.group || "—"}`;
    const metaLine2 = `${tr("Тютор", "Tyutor")}: ${tutorName}   |   ${tr("Форма обучения", "Ta’lim şakli")}: ${studyFormLabel}   |   ${tr("Дата создания схемы", "Sxema yaratilgan sana")}: ${createdDateStr}`;

    let footerNote = tr(
      "Конкурентоспособный кандидат на грант — важно своевременно загрузить подтверждающие документы на платформу (ежегодно до 10 июля).",
      "Grant tanlovida raqobatbardosh nomzod — asoslovçi hujjatlarni platformaga öz vaqtida yuklaş (har yili 10-iyulga qadar) muhim."
    );
    if (sum.grantTier === "100") {
      footerNote += "  •  " + tr("РЕКОМЕНДАЦИЯ: Достоин перевода на 100% образовательный грант!", "TAVSIYA: 100% ta’lim grantiga ötkazişga munosib!");
    } else if (sum.grantTier === "50") {
      footerNote += "  •  " + tr("РЕКОМЕНДАЦИЯ: Достоин перевода на 50% образовательный грант!", "TAVSIYA: 50% ta’lim grantiga ötkazişga munosib!");
    }

    const r = 68;
    const circ = 2 * Math.PI * r;
    const dashOffset = circ * (1 - Math.max(0, Math.min(100, sum.percentage)) / 100);

    const rowsSvg = sum.breakdown.map((item, idx) => {
      const y = 198 + idx * 45;
      const barW = 540;
      const fillW = Math.round((item.pct / 100) * barW);
      const label = esc(getSaCriterionShortLabel(item));
      const scoreTxt = `${formatCleanNum(item.points)} / ${item.maxPoints}`;
      return `
        <g transform="translate(360, ${y})">
          <rect x="0" y="-15" width="24" height="24" rx="7" fill="${item.bg}"/>
          <circle cx="12" cy="-3" r="5" fill="${item.color}"/>
          <text x="34" y="1" font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif" font-size="14" font-weight="600" fill="#0f172a">${label}</text>
          <text x="574" y="1" text-anchor="end" font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif" font-size="14" font-weight="700" fill="#0f172a">${scoreTxt}</text>
          <rect x="34" y="10" width="${barW}" height="7" rx="3.5" fill="#e2e8f0"/>
          ${fillW > 0 ? `<rect x="34" y="10" width="${fillW}" height="7" rx="3.5" fill="url(#saBarGrad)"/>` : ""}
        </g>
      `;
    }).join("");

    return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1020" height="780" viewBox="0 0 1020 780">
  <defs>
    <linearGradient id="saBarGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#10b981"/>
      <stop offset="100%" stop-color="#3b82f6"/>
    </linearGradient>
    <linearGradient id="saHeaderBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#f8fafc"/>
      <stop offset="100%" stop-color="#eff6ff"/>
    </linearGradient>
  </defs>

  <rect x="0" y="0" width="1020" height="780" rx="24" fill="#ffffff"/>
  <rect x="12" y="12" width="996" height="756" rx="20" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>

  <!-- Шапка с полными метаданными студента -->
  <rect x="32" y="28" width="956" height="106" rx="16" fill="url(#saHeaderBg)" stroke="#dbeafe" stroke-width="1.2"/>
  <rect x="48" y="44" width="44" height="44" rx="12" fill="#3b82f6"/>
  <circle cx="65" cy="61" r="5" fill="none" stroke="#ffffff" stroke-width="2"/>
  <path d="M57 75c0-4 3.5-6 8-6s8 2 8 6" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round"/>
  <circle cx="77" cy="62" r="3.5" fill="none" stroke="#ffffff" stroke-width="1.8"/>

  <text x="106" y="64" font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif" font-size="21" font-weight="800" fill="#0f172a">${esc(titleMain)}</text>
  <text x="970" y="63" text-anchor="end" font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif" font-size="14" font-weight="800" fill="#059669">${formatCleanNum(sum.totalScore)} / 100 ${esc(tr("баллов", "ball"))}</text>
  <text x="106" y="92" font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif" font-size="13.5" font-weight="700" fill="#1e293b">${esc(metaLine1)}</text>
  <text x="106" y="114" font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif" font-size="12.5" font-weight="600" fill="#475569">${esc(metaLine2)}</text>

  <!-- Левая колонка: кольцевой индикатор -->
  <text x="190" y="176" text-anchor="middle" font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif" font-size="16" font-weight="700" fill="#0f172a">${esc(gaugeTitle)}</text>
  <circle cx="190" cy="275" r="${r}" fill="none" stroke="#e5e7eb" stroke-width="16"/>
  <circle cx="190" cy="275" r="${r}" fill="none" stroke="${sum.levelColor}" stroke-width="16" stroke-linecap="round"
    stroke-dasharray="${circ.toFixed(2)}" stroke-dashoffset="${dashOffset.toFixed(2)}" transform="rotate(-90 190 275)"/>
  <text x="190" y="286" text-anchor="middle" font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif" font-size="34" font-weight="800" fill="#0f172a">${sum.percentage}%</text>
  <text x="190" y="382" text-anchor="middle" font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif" font-size="16" font-weight="700" fill="#0f172a">${esc(levelLabel)}</text>
  <rect x="102" y="398" width="176" height="30" rx="15" fill="#fef3c7" stroke="#fcd34d" stroke-width="1"/>
  <text x="190" y="418" text-anchor="middle" font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif" font-size="13" font-weight="800" fill="#b45309">${esc(rankLabel)}</text>
  ${sum.penaltyPoints > 0 ? `<text x="190" y="452" text-anchor="middle" font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif" font-size="12.5" font-weight="700" fill="#dc2626">${esc(tr("Штрафной вычет", "Intizomiy çegirma"))}: -${formatCleanNum(sum.penaltyPoints)}</text>` : ""}

  <!-- Правая колонка: шкалы по 11 критериям -->
  <text x="394" y="168" font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif" font-size="16" font-weight="700" fill="#0f172a">${esc(listTitle)}</text>
  ${rowsSvg}

  <!-- Нижний информационный блок -->
  <rect x="32" y="704" width="956" height="46" rx="12" fill="#ecfdf5" stroke="#a7f3d0" stroke-width="1.2"/>
  <text x="50" y="732" font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif" font-size="12" font-weight="600" fill="#065f46">${esc(footerNote)}</text>
</svg>`;
  }

  window.downloadSocialActivityDiagramSvg = function(studentId) {
    const stState = getState();
    const st = (stState.students || []).find(s => s.id === studentId);
    if (!st) return;
    const svgStr = buildSocialActivityExportSvgString(studentId);
    if (!svgStr) return;
    const blob = new Blob([svgStr], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const safeName = String(st.name || "student").replace(/[\\/:*?"<>|]/g, "").replace(/\s+/g, "_").slice(0, 40);
    if (typeof window.triggerDownload === "function") {
      window.triggerDownload(url, `Ijtimoiy_faollik_${safeName}_${new Date().toISOString().slice(0, 10)}.svg`);
    }
    setTimeout(() => URL.revokeObjectURL(url), 5000);
    if (typeof window.showToast === "function") {
      window.showToast(tr("Схема сохранена в векторном формате SVG", "Sxema vektorli SVG formatida saqlandi"));
    }
  };

  window.downloadSocialActivityDiagramPng = function(studentId) {
    const stState = getState();
    const st = (stState.students || []).find(s => s.id === studentId);
    if (!st) return;
    const svgStr = buildSocialActivityExportSvgString(studentId);
    if (!svgStr) return;

    const svgBlob = new Blob([svgStr], { type: "image/svg+xml;charset=utf-8" });
    const svgUrl = URL.createObjectURL(svgBlob);
    const img = new Image();
    img.onload = () => {
      try {
        const scale = 2; // 2040x1560 (2K Retina PNG)
        const canvas = document.createElement("canvas");
        canvas.width = 1020 * scale;
        canvas.height = 780 * scale;
        const ctx = canvas.getContext("2d");
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        URL.revokeObjectURL(svgUrl);

        canvas.toBlob((pngBlob) => {
          if (!pngBlob) return;
          const pngUrl = URL.createObjectURL(pngBlob);
          const safeName = String(st.name || "student").replace(/[\\/:*?"<>|]/g, "").replace(/\s+/g, "_").slice(0, 40);
          if (typeof window.triggerDownload === "function") {
            window.triggerDownload(pngUrl, `Ijtimoiy_faollik_${safeName}_${new Date().toISOString().slice(0, 10)}.png`);
          }
          setTimeout(() => URL.revokeObjectURL(pngUrl), 5000);
          if (typeof window.showToast === "function") {
            window.showToast(tr("Схема сохранена в высоком качестве PNG", "Sxema yuqori sifatli PNG formatida saqlandi"));
          }
        }, "image/png");
      } catch (err) {
        URL.revokeObjectURL(svgUrl);
        console.warn("PNG render error:", err);
      }
    };
    img.onerror = () => URL.revokeObjectURL(svgUrl);
    img.src = svgUrl;
  };

  window.openSocialActivitySummaryModal = function(studentId) {
    ensureSocialActivityStyles();
    const stState = getState();
    const st = (stState.students || []).find(s => s.id === studentId);
    if (!st) return;

    _saSummaryModalState.studentId = studentId;
    _saSummaryModalState.expanded = false;

    let modal = document.getElementById("saSummaryModal");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "saSummaryModal";
      modal.className = "modal-backdrop hidden";
      modal.style.zIndex = "1550";
      modal.addEventListener("click", () => {
        if (typeof window.closeModal === "function") window.closeModal("saSummaryModal");
        else modal.classList.add("hidden");
      });
      document.body.appendChild(modal);
    }

    renderSocialActivitySummaryModalBody();
    modal.classList.remove("hidden");
  };

  function renderSocialActivitySummaryModalBody() {
    const modal = document.getElementById("saSummaryModal");
    if (!modal) return;
    const studentId = _saSummaryModalState.studentId;
    const stState = getState();
    const st = (stState.students || []).find(s => s.id === studentId);
    if (!st) return;

    const sum = computeStudentSocialActivitySummary(studentId);
    const ratingList = computeAllStudentsSocialRating();
    const rItem = ratingList.find(x => x.student.id === studentId);
    const rankStr = rItem ? `#${rItem.globalRank} / ${rItem.globalTotal}` : "#1 / 1";
    const tutor = (stState.users || []).find(u => u.id === st.tutorId);
    const studyFormLabel = getStudyFormLabelSafe(st.studyForm);
    const createdDateStr = new Date().toLocaleDateString("ru-RU");

    const r = 64;
    const circ = 2 * Math.PI * r;
    const dashOffset = circ * (1 - Math.max(0, Math.min(100, sum.percentage)) / 100);

    const visibleItems = _saSummaryModalState.expanded ? sum.breakdown : sum.breakdown.slice(0, 6);
    const hiddenCount = Math.max(0, sum.breakdown.length - 6);

    const rowsHtml = visibleItems.map(item => `
      <div class="sa-crit-row">
        <div class="sa-crit-ico-box" style="background:${item.bg};">
          ${getSaVectorIconSvg(item.icon, item.color, 18)}
        </div>
        <div class="sa-crit-body">
          <div class="sa-crit-top">
            <span class="sa-crit-name" title="${esc(getSaCriterionLabel(item))}">${esc(getSaCriterionShortLabel(item))}</span>
            <span class="sa-crit-val">${formatCleanNum(item.points)} <span>/ ${item.maxPoints}</span></span>
          </div>
          <div class="sa-crit-track">
            <div class="sa-crit-fill" style="width:${item.pct}%;"></div>
          </div>
        </div>
      </div>
    `).join("");

    const grantCalloutHtml = sum.grantTier === "100"
      ? `<div style="margin-top:8px; font-weight:800; color:#047857;">${tr("Статус гранта: студент на контрактной основе набрал 85+ баллов и достоин 100% образовательного гранта по окончанию курса!", "Grant maqomi: kontrakt asosida öqiyotgan talaba 85+ ball töpladi va kurs yakunida 100% ta’lim grantiga munosib!")}</div>`
      : (sum.grantTier === "50"
          ? `<div style="margin-top:8px; font-weight:800; color:#047857;">${tr("Статус гранта: студент на контрактной основе набрал 70+ баллов и достоин 50% образовательного гранта по окончанию курса!", "Grant maqomi: kontrakt asosida öqiyotgan talaba 70+ ball töpladi va kurs yakunida 50% ta’lim grantiga munosib!")}</div>`
          : "");

    modal.innerHTML = `
      <div class="modal-box lg" onclick="event.stopPropagation()">
        <div class="modal-head">
          <div>
            <h3 class="modal-title">${tr("Сводная схема индекса социальной активности", "Ijtimoiy faollik indeksi yiğma sxemasi")}</h3>
            <div class="st-meta">${tr("Приказ Минвуза №186 от 16.05.2025 и ПКМ №149 от 14.03.2025", "Oliy ta’lim vazirligining 16.05.2025-yildagi 186-son buyruği va VM 149-son qarori")}</div>
          </div>
          <button type="button" class="icon-circle-btn sm" onclick="closeModal('saSummaryModal')">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6l-12 12"/><path d="M6 6l12 12"/></svg>
          </button>
        </div>

        <div class="modal-body">
          <div class="sa-sum-meta-strip">
            <div>
              <strong>${esc(st.name)}</strong> • ${esc(st.course || "—")} ${tr("курс", "kurs")} • ${esc(st.group || "—")}
            </div>
            <div>
              ${tr("Тютор", "Tyutor")}: <strong>${esc(tutor ? tutor.name : "—")}</strong> • <strong>${esc(studyFormLabel)}</strong> • ${tr("Дата", "Sana")}: <strong>${createdDateStr}</strong>
            </div>
          </div>

          <div class="sa-sum-hero-card">
            <div class="sa-sum-top-brand">
              <div class="sa-sum-brand-left">
                <span class="sa-sum-blue-badge">
                  ${getSaVectorIconSvg("users", "#ffffff", 22)}
                </span>
                <div>
                  <div style="font-size:18px; font-weight:800; color:var(--text);">${tr("Социальная активность", "Ijtimoiy faollik")}</div>
                  <div class="st-meta">${tr("Итоговый индекс", "Yakuniy indeks")}: <strong>${formatCleanNum(sum.totalScore)} / 100</strong></div>
                </div>
              </div>
              ${sum.grantTier !== "none" ? `<span class="sa-grant-pill g100">${sum.grantTier === "100" ? tr("Кандидат на 100% грант", "100% grantga nomzod") : tr("Кандидат на 50% грант", "50% grantga nomzod")}</span>` : ""}
            </div>

            <div class="sa-sum-grid">
              <div class="sa-sum-gauge-col">
                <div class="sa-sum-gauge-title">${tr("Уровень активности", "Faollik darajasi")}</div>
                <div class="sa-sum-donut-wrap">
                  <svg width="158" height="158" viewBox="0 0 158 158">
                    <circle cx="79" cy="79" r="${r}" fill="none" stroke="var(--surface-alt)" stroke-width="15"/>
                    <circle cx="79" cy="79" r="${r}" fill="none" stroke="${sum.levelColor}" stroke-width="15" stroke-linecap="round"
                      stroke-dasharray="${circ.toFixed(2)}" stroke-dashoffset="${dashOffset.toFixed(2)}" transform="rotate(-90 79 79)"/>
                  </svg>
                  <div class="sa-sum-donut-pct">${sum.percentage}%</div>
                </div>
                <div class="sa-sum-level-lbl">${tr(sum.levelRu, sum.levelOz)}</div>
                <button type="button" class="sa-sum-rank-btn" onclick="closeModal('saSummaryModal'); window.openSocialActivityRatingModal();">
                  ${getSaVectorIconSvg("trophy", "#d97706", 15)}
                  <span>${tr("Рейтинг", "Reyting")}: ${rankStr}</span>
                </button>
                ${sum.penaltyPoints > 0 ? `<div class="st-meta mt-6" style="color:#ef4444; font-weight:700;">${tr("Дисциплинарный вычет", "Intizomiy çegirma")}: -${formatCleanNum(sum.penaltyPoints)}</div>` : ""}
              </div>

              <div>
                <div class="sa-sum-bars-title">${tr("Виды деятельности", "Faoliyat turlari")}</div>
                ${rowsHtml}
                ${hiddenCount > 0 ? `
                  <button type="button" class="sa-expand-btn" id="saToggleExpandCriteriaBtn">
                    <span>${_saSummaryModalState.expanded
                      ? tr("Свернуть список", "Röyxatni yiğib qöyiş")
                      : tr(`Ещё ${hiddenCount} критериев`, `Yana ${hiddenCount} ta mezon`)}</span>
                    <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" style="transform:${_saSummaryModalState.expanded ? "rotate(180deg)" : "none"};"><path d="M6 9l6 6l6 -6"/></svg>
                  </button>
                ` : ""}
              </div>
            </div>

            <div class="sa-sum-notice-box">
              <div>${tr(
                "Конкурентоспособный кандидат на грант — важно своевременно загрузить подтверждающие документы на платформу (ежегодно до 10 июля).",
                "Grant tanlovida raqobatbardosh nomzod — asoslovçi hujjatlarni platformaga öz vaqtida yuklaş (har yili 10-iyulga qadar) muhim."
              )}</div>
              ${grantCalloutHtml}
            </div>
          </div>
        </div>

        <div class="modal-foot" style="justify-content:space-between; flex-wrap:wrap; gap:8px;">
          <button type="button" class="btn-export" onclick="closeModal('saSummaryModal')">${tr("Закрыть", "Yopiş")}</button>
          <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
            <button type="button" class="btn-export" onclick="window.downloadSocialActivityDiagramSvg('${st.id}')">
              <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2 -2v-2"/><path d="M7 11l5 5l5 -5"/><path d="M12 4l0 12"/></svg>
              <span>${tr("Скачать SVG", "SVG yuklab oliş")}</span>
            </button>
            <button type="button" class="btn-orange" onclick="window.downloadSocialActivityDiagramPng('${st.id}')">
              <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 8h.01"/><path d="M3 6a3 3 0 0 1 3 -3h12a3 3 0 0 1 3 3v12a3 3 0 0 1 -3 3h-12a3 3 0 0 1 -3 -3v-12z"/><path d="M3 16l5 -5c.928 -.893 2.072 -.893 3 0l5 5"/></svg>
              <span>${tr("Скачать PNG (2K)", "PNG yuklab oliş (2K)")}</span>
            </button>
          </div>
        </div>
      </div>
    `;

    const expBtn = document.getElementById("saToggleExpandCriteriaBtn");
    if (expBtn) {
      expBtn.onclick = () => {
        _saSummaryModalState.expanded = !_saSummaryModalState.expanded;
        renderSocialActivitySummaryModalBody();
      };
    }
  }

  // ---------- 8.6 МОДАЛЬНОЕ ОКНО РЕЙТИНГА СТУДЕНТОВ (ПО ТЮТОРУ, ГРУППЕ, КУРСУ, ПОЛУ, ТИПУ ОБУЧЕНИЯ) ----------
  const _saRatingFilters = {
    tutor: "all",
    group: "all",
    course: "all",
    gender: "all",
    studyForm: "all",
    sort: "desc",
    grantOnly: false,
    search: ""
  };

  window.openSocialActivityRatingModal = function() {
    ensureSocialActivityStyles();
    if (typeof isTutorOnly === "function" && isTutorOnly() && getMe()) {
      _saRatingFilters.tutor = getMe().id;
    }

    let modal = document.getElementById("saRatingModal");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "saRatingModal";
      modal.className = "modal-backdrop hidden";
      modal.style.zIndex = "1545";
      modal.addEventListener("click", () => {
        if (typeof window.closeModal === "function") window.closeModal("saRatingModal");
        else modal.classList.add("hidden");
      });
      document.body.appendChild(modal);
    }

    renderSocialActivityRatingModalBody();
    modal.classList.remove("hidden");
  };

  function exportSocialRatingToExcel() {
    const rowsData = computeAllStudentsSocialRating(_saRatingFilters);
    if (!rowsData.length) {
      if (typeof window.showToast === "function") window.showToast(tr("Нет данных для выгрузки", "Yuklaş uçun ma’lumot yöq"));
      return;
    }
    const headers = [
      tr("Место", "Örin"),
      tr("Ф.И.О. студента", "Talaba F.I.Ş."),
      tr("Группа", "Guruh"),
      tr("Курс", "Kurs"),
      tr("Пол", "Jinsi"),
      tr("Форма обучения", "Ta’lim şakli"),
      tr("Тютор", "Tyutor"),
      tr("Индекс (из 100)", "Indeks (100 dan)"),
      tr("Уровень", "Daraja"),
      tr("Рекомендация на грант", "Grant tavsiyasi")
    ];
    const stState = getState();
    const rows = rowsData.map((item, i) => {
      const s = item.student;
      const sum = item.summary;
      const trObj = (stState.users || []).find(u => u.id === s.tutorId);
      const grantTxt = sum.grantTier === "100"
        ? tr("100% грант", "100% grant")
        : (sum.grantTier === "50" ? tr("50% грант", "50% grant") : "—");
      return [
        String(i + 1),
        s.name || "",
        s.group || "",
        String(s.course || ""),
        s.gender || "",
        getStudyFormLabelSafe(s.studyForm),
        trObj ? trObj.name : "",
        formatCleanNum(sum.totalScore),
        tr(sum.levelRu, sum.levelOz),
        grantTxt
      ];
    });

    const dateStr = new Date().toISOString().slice(0, 10);
    const csv = "\uFEFF" + [headers, ...rows].map(r => r.map(v => `"${String(v ?? "").replace(/"/g, '""')}"`).join(";")).join("\r\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8;" }));
    if (typeof window.triggerDownload === "function") {
      window.triggerDownload(url, `Ijtimoiy_faollik_reyting_${dateStr}.csv`);
    }
    setTimeout(() => URL.revokeObjectURL(url), 5000);
    if (typeof window.showToast === "function") {
      window.showToast(`${tr("Рейтинг выгружен в Excel", "Reyting Excel ga yuklandi")}: ${rows.length}`);
    }
  }

  function renderSocialActivityRatingModalBody() {
    const modal = document.getElementById("saRatingModal");
    if (!modal) return;
    const stState = getState();
    const rows = computeAllStudentsSocialRating(_saRatingFilters);

    const g100Count = rows.filter(r => r.summary.grantTier === "100").length;
    const g50Count = rows.filter(r => r.summary.grantTier === "50").length;

    modal.innerHTML = `
      <div class="modal-box lg" onclick="event.stopPropagation()">
        <div class="modal-head">
          <div>
            <h3 class="modal-title">${tr("Рейтинг социальной активности студентов", "Talabalarning ijtimoiy faollik reytingi")}</h3>
            <div class="st-meta">${tr("Отбор претендентов на 50% и 100% образовательные гранты (Приказ №186 / ПКМ №149)", "50% va 100% ta’lim grantlariga nomzodlarni saralaş (186-buyruq / VM 149-qaror)")}</div>
          </div>
          <button type="button" class="icon-circle-btn sm" onclick="closeModal('saRatingModal')">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6l-12 12"/><path d="M6 6l12 12"/></svg>
          </button>
        </div>

        <div class="modal-body">
          <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:8px; margin-bottom:10px;">
            <div class="st-search-box" style="flex:1 1 240px;">
              <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 10m-7 0a7 7 0 1 0 14 0a7 7 0 1 0 -14 0"/><path d="M21 21l-6 -6"/></svg>
              <input type="text" id="saRatingSearchInp" placeholder="${tr("Поиск студента по Ф.И.О. или группе...", "Talabani F.I.Ş. yoki guruh böyiça qidiriş...")}" value="${esc(_saRatingFilters.search)}" />
            </div>
            <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
              <button type="button" id="saRatingGrantOnlyBtn" class="dh-chip ${_saRatingFilters.grantOnly ? "active" : ""}">
                <span>${tr("Кандидаты на грант (50% / 100%)", "Grantga nomzodlar (50% / 100%)")}</span>
                <span class="dh-chip-cnt" style="background:rgba(16,185,129,0.16); color:#059669;">${g100Count + g50Count}</span>
              </button>
              <button type="button" class="btn-export sm" id="saRatingExportExcelBtn">
                ${getExcelIcon(15)}
                <span>${tr("Экспорт Excel", "Excel ga yuklaş")}</span>
              </button>
              <button type="button" class="btn-blue sm" id="saRatingExportDocxBtn" style="height:32px; padding:0 11px; font-size:12px;">
                ${getWordIcon(15)}
                <span>${tr("Ведомость DOCX", "Qaydnoma DOCX")}</span>
              </button>
            </div>
          </div>

          <div class="sa-rating-filters">
            <div class="custom-select ${typeof isTutorOnly === "function" && isTutorOnly() ? "hidden" : ""}" id="saRatTutorWrap"></div>
            <div class="custom-select" id="saRatCourseWrap"></div>
            <div class="custom-select" id="saRatGroupWrap"></div>
            <div class="custom-select" id="saRatGenderWrap"></div>
            <div class="custom-select" id="saRatStudyFormWrap"></div>
            <div class="custom-select" id="saRatSortWrap"></div>
          </div>

          <div class="table-responsive" style="max-height:54vh;">
            <table class="data-table">
              <thead>
                <tr>
                  <th style="width:64px;">#</th>
                  <th>${tr("Студент", "Talaba")}</th>
                  <th>${tr("Группа / Курс", "Guruh / Kurs")}</th>
                  <th>${tr("Форма обучения", "Ta’lim şakli")}</th>
                  <th>${tr("Тютор", "Tyutor")}</th>
                  <th>${tr("Индекс", "Indeks")}</th>
                  <th>${tr("Статус гранта", "Grant maqomi")}</th>
                  <th style="text-align:right;">${tr("Схема", "Sxema")}</th>
                </tr>
              </thead>
              <tbody>
                ${rows.length ? rows.map((item, idx) => {
                  const s = item.student;
                  const sum = item.summary;
                  const trObj = (stState.users || []).find(u => u.id === s.tutorId);
                  const posNum = _saRatingFilters.sort === "desc" ? (idx + 1) : item.globalRank;
                  const topCls = posNum === 1 ? "top1" : (posNum === 2 ? "top2" : (posNum === 3 ? "top3" : ""));
                  const grantBadge = sum.grantTier === "100"
                    ? `<span class="sa-grant-pill g100">${tr("100% грант", "100% grant")}</span>`
                    : (sum.grantTier === "50"
                        ? `<span class="sa-grant-pill">${tr("50% грант", "50% grant")}</span>`
                        : `<span class="st-meta">—</span>`);
                  return `
                    <tr>
                      <td><span class="sa-rank-num ${topCls}">#${posNum}</span></td>
                      <td><strong>${esc(s.name || "—")}</strong></td>
                      <td>${esc(s.group || "—")} • ${esc(s.course || "—")} ${tr("к.", "k.")}</td>
                      <td>${esc(getStudyFormLabelSafe(s.studyForm))}</td>
                      <td>${esc(trObj ? trObj.name : "—")}</td>
                      <td>
                        <strong style="color:${sum.levelColor};">${formatCleanNum(sum.totalScore)}</strong> <span class="st-meta">/ 100 (${sum.percentage}%)</span>
                      </td>
                      <td>${grantBadge}</td>
                      <td style="text-align:right;">
                        <button type="button" class="btn-export sm" onclick="window.openSocialActivitySummaryModal('${s.id}')">${tr("Сводка", "Xulosa")}</button>
                      </td>
                    </tr>
                  `;
                }).join("") : `
                  <tr><td colspan="8" style="text-align:center; padding:24px;" class="st-meta">${tr("По выбранным фильтрам студентов не найдено", "Tanlangan filtrlar böyiça talabalar topilmadi")}</td></tr>
                `}
              </tbody>
            </table>
          </div>
        </div>

        <div class="modal-foot">
          <button type="button" class="btn-export" onclick="closeModal('saRatingModal')">${tr("Закрыть", "Yopiş")}</button>
        </div>
      </div>
    `;

    const tutors = (stState.users || []).filter(u => u.role === "tutor");
    const tutorOpts = [{ value: "all", label: tr("Все тюторы", "Barça tyutorlar") }, ...tutors.map(u => ({ value: u.id, label: u.name }))];
    const courseOpts = [
      { value: "all", label: tr("Все курсы", "Barça kurslar") },
      { value: "1", label: `1 ${tr("курс", "kurs")}` },
      { value: "2", label: `2 ${tr("курс", "kurs")}` },
      { value: "3", label: `3 ${tr("курс", "kurs")}` },
      { value: "4", label: `4 ${tr("курс", "kurs")}` }
    ];
    const scoped = typeof getRoleScopedStudents === "function" ? getRoleScopedStudents() : (stState.students || []);
    const grpPool = _saRatingFilters.tutor !== "all" ? scoped.filter(s => s.tutorId === _saRatingFilters.tutor) : scoped;
    const grpSet = [...new Set(grpPool.map(s => s.group).filter(Boolean))].sort((a, b) => a.localeCompare(b));
    if (_saRatingFilters.group !== "all" && !grpSet.includes(_saRatingFilters.group)) _saRatingFilters.group = "all";
    const groupOpts = [{ value: "all", label: tr("Все группы", "Barça guruhlar") }, ...grpSet.map(g => ({ value: g, label: g }))];

    const genderOpts = [
      { value: "all", label: tr("Пол: Все", "Jinsi: Barça") },
      { value: "М", label: tr("Мужской (М)", "Erkak (E)") },
      { value: "Ж", label: tr("Женский (Ж)", "Ayol (A)") }
    ];
    const sfOpts = [
      { value: "all", label: tr("Обучение: Все", "Ta’lim: Barça") },
      ...(typeof STUDY_FORMS !== "undefined" ? STUDY_FORMS.map(f => ({ value: f.value, label: isOz() ? f.oz : f.ru })) : [])
    ];
    const sortOpts = [
      { value: "desc", label: tr("Лучшие (по убыванию)", "Eng yaxşilar (kamayiş)") },
      { value: "asc", label: tr("Худшие (по возрастанию)", "Past ballar (ösiş)") }
    ];

    if (typeof window.renderCustomSelect === "function") {
      window.renderCustomSelect("saRatTutorWrap", tutorOpts, _saRatingFilters.tutor, (v) => { _saRatingFilters.tutor = v; renderSocialActivityRatingModalBody(); });
      window.renderCustomSelect("saRatCourseWrap", courseOpts, _saRatingFilters.course, (v) => { _saRatingFilters.course = v; renderSocialActivityRatingModalBody(); });
      window.renderCustomSelect("saRatGroupWrap", groupOpts, _saRatingFilters.group, (v) => { _saRatingFilters.group = v; renderSocialActivityRatingModalBody(); });
      window.renderCustomSelect("saRatGenderWrap", genderOpts, _saRatingFilters.gender, (v) => { _saRatingFilters.gender = v; renderSocialActivityRatingModalBody(); });
      window.renderCustomSelect("saRatStudyFormWrap", sfOpts, _saRatingFilters.studyForm, (v) => { _saRatingFilters.studyForm = v; renderSocialActivityRatingModalBody(); });
      window.renderCustomSelect("saRatSortWrap", sortOpts, _saRatingFilters.sort, (v) => { _saRatingFilters.sort = v; renderSocialActivityRatingModalBody(); });
    }

    const sInp = document.getElementById("saRatingSearchInp");
    if (sInp) {
      sInp.addEventListener("input", () => {
        _saRatingFilters.search = sInp.value;
        renderSocialActivityRatingModalBody();
        const nextInp = document.getElementById("saRatingSearchInp");
        if (nextInp) { nextInp.focus(); nextInp.setSelectionRange(nextInp.value.length, nextInp.value.length); }
      });
    }
    const gBtn = document.getElementById("saRatingGrantOnlyBtn");
    if (gBtn) {
      gBtn.onclick = () => {
        _saRatingFilters.grantOnly = !_saRatingFilters.grantOnly;
        renderSocialActivityRatingModalBody();
      };
    }
    const expBtn = document.getElementById("saRatingExportExcelBtn");
    if (expBtn) expBtn.onclick = exportSocialRatingToExcel;
    const docxBtn = document.getElementById("saRatingExportDocxBtn");
    if (docxBtn) docxBtn.onclick = () => window.exportSocialRatingDocx(_saRatingFilters);
  }

  // ---------- 8.7 ДОБАВЛЕНИЕ ССЫЛКИ НА МЕТОДИКУ В МЕНЮ ПРОФИЛЯ И КНОПКИ РЕЙТИНГА В МОНИТОРИНГ ----------
  function injectMethodologyHandbookLink() {
    const lists = document.querySelectorAll(".ud-handbooks-list");
    lists.forEach(list => {
      if (list.querySelector('[data-sa-handbook="1"]')) return;
      const a = document.createElement("a");
      a.className = "ud-handbook-btn";
      a.setAttribute("data-sa-handbook", "1");
      a.href = "handbooks/Ijtimoiy%20faollik%20indeksini%20baholash%20metodikasi.pdf";
      a.setAttribute("download", "Ijtimoiy faollik indeksini baholash metodikasi.pdf");
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.onclick = () => {
        if (typeof window.closeUserDropdown === "function") window.closeUserDropdown();
      };
      a.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3v4a1 1 0 0 0 1 1h4"/><path d="M5 12v-7a2 2 0 0 1 2 -2h7l5 5v4"/><path d="M5 18h1.5a1.5 1.5 0 0 0 0 -3h-1.5v6"/><path d="M17 18h2"/><path d="M20 15h-3v6"/><path d="M11 15v6h1a2 2 0 0 0 2 -2v-2a2 2 0 0 0 -2 -2h-1z"/></svg>
        <span>Ijtimoiy faollik metodikasi (186-buyruq)</span>
      `;
      list.appendChild(a);
    });
  }

  function injectMonitoringRatingHeaderButton() {
    if (typeof activeDiarySubtab === "undefined" || activeDiarySubtab !== "monitoring") return;
    const area = document.getElementById("diariesContentArea");
    if (!area) return;
    const row = area.querySelector(".subtabs-row");
    if (!row || row.querySelector("#saOpenRatingHeaderBtn")) return;

    const addBtn = row.querySelector("button.btn-orange");
    const wrap = document.createElement("div");
    wrap.style.cssText = "display:inline-flex; align-items:center; gap:8px; flex-wrap:wrap;";

    const ratingBtn = document.createElement("button");
    ratingBtn.type = "button";
    ratingBtn.id = "saOpenRatingHeaderBtn";
    ratingBtn.className = "btn-export";
    ratingBtn.innerHTML = `
      ${getSaVectorIconSvg("trophy", "#d97706", 16)}
      <span>${tr("Рейтинг соц. активности", "Ijtimoiy faollik reytingi")}</span>
    `;
    ratingBtn.onclick = () => window.openSocialActivityRatingModal();

    if (addBtn && addBtn.parentNode === row) {
      row.insertBefore(wrap, addBtn);
      wrap.appendChild(ratingBtn);
      wrap.appendChild(addBtn);
    } else {
      row.appendChild(ratingBtn);
    }
  }

  // ---------- 8.8 ВНЕДРЕНИЕ ПОКАЗАТЕЛЯ СОЦИАЛЬНОЙ АКТИВНОСТИ В WORD-КАРТОЧКУ СТУДЕНТА (DOCX) ----------
  function buildStudentCardDocxSocialActivityXml(studentId) {
    const sum = computeStudentSocialActivitySummary(studentId);
    const ratingList = computeAllStudentsSocialRating();
    const rItem = ratingList.find(x => x.student.id === studentId);
    const rankStr = rItem ? `#${rItem.globalRank} ${tr("из", "dan")} ${rItem.globalTotal}` : "—";

    const parts = [];
    if (typeof docxPara === "function" && typeof docxRun === "function") {
      parts.push(docxPara(
        docxRun(tr("Индекс социальной активности (Приказ №186 / ПКМ №149):", "Ijtimoiy faollik indeksi (186-buyruq / VM 149-qaror):"), { bold: true, sz: 26, color: "14171F" }),
        { before: 160, after: 50 }
      ));

      const mainLine = `${tr("Итоговый показатель", "Yakuniy körsatkiç")}: ${formatCleanNum(sum.totalScore)} / 100 ${tr("баллов", "ball")} (${sum.percentage}%)  •  ${tr(sum.levelRu, sum.levelOz)}  •  ${tr("Место в рейтинге", "Reytingdagi örni")}: ${rankStr}`;
      parts.push(docxPara(
        docxRun(mainLine, { bold: true, sz: 24, color: sum.totalScore >= 70 ? "059669" : "2563EB" }),
        { left: 260, after: 40 }
      ));

      if (sum.grantTier === "100") {
        parts.push(docxPara(
          docxRun(tr("Рекомендация по рейтингу: студент достоин перевода на 100% образовательный грант.", "Reyting böyiça tavsiya: talaba 100% ta’lim grantiga ötkazişga munosib."), { bold: true, sz: 23, color: "047857" }),
          { left: 260, after: 40 }
        ));
      } else if (sum.grantTier === "50") {
        parts.push(docxPara(
          docxRun(tr("Рекомендация по рейтингу: студент достоин перевода на 50% образовательный грант.", "Reyting böyiça tavsiya: talaba 50% ta’lim grantiga ötkazişga munosib."), { bold: true, sz: 23, color: "047857" }),
          { left: 260, after: 40 }
        ));
      }

      const evaluated = sum.breakdown.filter(b => b.evaluated);
      if (evaluated.length) {
        evaluated.forEach(b => {
          parts.push(docxPara(
            docxRun(`• ${getSaCriterionShortLabel(b)}: `, { bold: true, sz: 22 }) +
            docxRun(`${formatCleanNum(b.points)} / ${b.maxPoints} ${tr("б.", "ball")} (${tr("оценка тютора", "tyutor bahosi")}: ${formatCleanNum(b.score10)}/10)`, { sz: 22 }),
            { left: 340, before: 10, after: 25 }
          ));
        });
        if (sum.penaltyPoints > 0) {
          parts.push(docxPara(
            docxRun(`• ${tr("Дисциплинарный вычет", "Intizomiy çegirma")}: -${formatCleanNum(sum.penaltyPoints)} ${tr("б.", "ball")}`, { bold: true, sz: 22, color: "DC2626" }),
            { left: 340, before: 10, after: 25 }
          ));
        }
      } else {
        parts.push(docxPara(
          docxRun(tr("Оценки по критериям социальной активности ещё не выставлены.", "Ijtimoiy faollik mezonlari böyiça baholar hali qöyilmagan."), { italic: true, sz: 22, color: "6B7280" }),
          { left: 260, after: 40 }
        ));
      }
    }
    return parts.join("");
  }

  // ---------- 8.9 ПЕРЕХВАТ МОДАЛКИ МОНИТОРИНГА, СОХРАНЕНИЯ И ЭКСПОРТА DOCX ----------
  function collectCheckedSaItems(draftObj) {
    const items = [];
    getSaAllCriterionItems().forEach(c => {
      const d = draftObj.items[c.key];
      if (!d || !d.enabled) return;
      const cond = (c.conditions || []).find(x => x.id === d.conditionId);
      const s10 = clampScore10(d.score10);
      items.push({
        criterion: c.key,
        conditionId: cond ? cond.id : "",
        conditionText: cond ? getSaConditionLabel(cond) : "",
        score10: s10,
        regPoints: score10ToRegulationPoints(c.key, s10)
      });
    });
    return items;
  }

  function installSocialActivityHooks() {
    ensureSocialActivityCategoryRegistered();
    ensureSocialActivityStyles();
    injectMethodologyHandbookLink();

    const origRenderMonCat = window.renderMonCategorySelect;
    if (typeof origRenderMonCat === "function" && !origRenderMonCat.__saWrapped) {
      const w = function() {
        ensureSocialActivityCategoryRegistered();
        const res = origRenderMonCat.apply(this, arguments);
        syncMonitoringModalSocialActivityUi();
        return res;
      };
      w.__saWrapped = true;
      window.renderMonCategorySelect = w;
    }

    const origOpenMon = window.openMonitoringModal;
    if (typeof origOpenMon === "function" && !origOpenMon.__saWrapped) {
      const w = function() {
        ensureSocialActivityCategoryRegistered();
        _saCreateMultiDraft = createEmptySaDraftMap();
        const res = origOpenMon.apply(this, arguments);
        syncMonitoringModalSocialActivityUi();
        return res;
      };
      w.__saWrapped = true;
      window.openMonitoringModal = w;
    }

    // Мгновенно ловим выбор «Ijtimoiy faollik» / «Социальная активность» в кастомном селекте модалки мониторинга
    document.addEventListener("click", (e) => {
      if (!e.target || !e.target.closest) return;
      if (e.target.closest("#monCategorySelectWrap") || e.target.closest("#monStudentSelectWrap")) {
        setTimeout(() => syncMonitoringModalSocialActivityUi(), 0);
      }
      if (e.target.closest("header.topbar")) {
        setTimeout(() => injectMethodologyHandbookLink(), 25);
      }
    });

    const origSaveMon = window.saveMonitoringRecord;
    if (typeof origSaveMon === "function" && !origSaveMon.__saWrapped) {
      const w = function() {
        const isSa = typeof monModalCategory !== "undefined" && monModalCategory === SA_CATEGORY_KEY && typeof monModalStudentId !== "undefined";
        const checkedItems = isSa ? collectCheckedSaItems(_saCreateMultiDraft) : [];
        const linkVal = isSa ? String(_saCreateMultiDraft.link || "").trim() : "";

        // Если заметка не заполнена вручную — подставляем краткий перечень выбранных критериев
        const initNoteEl = document.getElementById("monInitialNote");
        if (isSa && initNoteEl && !initNoteEl.value.trim() && checkedItems.length) {
          initNoteEl.value = checkedItems.map(it => {
            const cm = getSaCriterionByKey(it.criterion);
            return `${getSaCriterionShortLabel(cm)} (${formatCleanNum(it.score10)}/10)`;
          }).join("; ");
        }

        const res = origSaveMon.apply(this, arguments);

        if (isSa) {
          const stState = getState();
          const rec = (stState.monitoring || []).find(m => m && m.studentId === monModalStudentId && isSocialActivityRecord(m));
          if (rec && Array.isArray(rec.entries) && rec.entries.length) {
            rec.cardType = "social_activity";
            rec.status = "active";
            const lastEnt = rec.entries[rec.entries.length - 1];
            lastEnt.type = "normal";
            lastEnt.category = SA_CATEGORY_KEY;
            if (checkedItems.length) {
              lastEnt.saItems = checkedItems;
              lastEnt.saCriterion = checkedItems[0].criterion;
              lastEnt.saConditionId = checkedItems[0].conditionId;
              lastEnt.saConditionText = checkedItems[0].conditionText;
              lastEnt.saScore10 = checkedItems[0].score10;
              lastEnt.saRegPoints = checkedItems[0].regPoints;
            }
            if (linkVal) lastEnt.link = linkVal;

            _saCreateMultiDraft = createEmptySaDraftMap();
            if (typeof window.saveState === "function") window.saveState();
            if (typeof window.syncSpecificTutorFolder === "function") window.syncSpecificTutorFolder(rec.tutorId);
            evaluateAndNotifyGrantEligibility(rec.studentId, true);
            if (typeof window.renderDiariesSection === "function") window.renderDiariesSection();
          }
        }
        return res;
      };
      w.__saWrapped = true;
      window.saveMonitoringRecord = w;
    }

    const origAddEntry = window.addMonitoringEntry;
    if (typeof origAddEntry === "function" && !origAddEntry.__saWrapped) {
      const w = function(recId) {
        const stState = getState();
        const rec = (stState.monitoring || []).find(m => m && m.id === recId);
        const isSa = isSocialActivityRecord(rec);
        let checkedItems = [];
        let linkVal = "";

        if (isSa) {
          const draft = getSaQuickMultiDraft(recId);
          checkedItems = collectCheckedSaItems(draft);
          linkVal = String(draft.link || "").trim();
          const noteEl = document.getElementById(`noteInput_${recId}`);
          if (noteEl && !noteEl.value.trim() && checkedItems.length) {
            noteEl.value = checkedItems.map(it => {
              const cm = getSaCriterionByKey(it.criterion);
              return `${getSaCriterionShortLabel(cm)} (${formatCleanNum(it.score10)}/10)`;
            }).join("; ");
          }
        }

        const prevLen = rec && Array.isArray(rec.entries) ? rec.entries.length : 0;
        const res = origAddEntry.apply(this, arguments);

        if (isSa && rec && Array.isArray(rec.entries) && rec.entries.length > prevLen) {
          const addedEnt = rec.entries[rec.entries.length - 1];
          addedEnt.category = SA_CATEGORY_KEY;
          addedEnt.type = "normal";
          rec.status = "active";
          if (checkedItems.length) {
            addedEnt.saItems = checkedItems;
            addedEnt.saCriterion = checkedItems[0].criterion;
            addedEnt.saConditionId = checkedItems[0].conditionId;
            addedEnt.saConditionText = checkedItems[0].conditionText;
            addedEnt.saScore10 = checkedItems[0].score10;
            addedEnt.saRegPoints = checkedItems[0].regPoints;
          }
          if (linkVal) addedEnt.link = linkVal;

          _saQuickMultiDrafts[recId] = createEmptySaDraftMap();
          if (typeof window.saveState === "function") window.saveState();
          if (typeof window.syncSpecificTutorFolder === "function") window.syncSpecificTutorFolder(rec.tutorId);
          evaluateAndNotifyGrantEligibility(rec.studentId, true);
          if (typeof window.renderDiariesSection === "function") window.renderDiariesSection();
        }
        return res;
      };
      w.__saWrapped = true;
      window.addMonitoringEntry = w;
    }

    // Внедряем показатель социальной активности в экспорт карточки студента в Word (DOCX)
    const origExportStudentDocx = window.exportStudentCardDocx;
    if (typeof origExportStudentDocx === "function" && !origExportStudentDocx.__saWrapped) {
      const w = async function(studentId) {
        const origZip = window.buildDocxZipBlob;
        if (typeof origZip === "function" && studentId) {
          window.buildDocxZipBlob = function(entries) {
            try {
              if (Array.isArray(entries)) {
                const docEntry = entries.find(e => e && e.name === "word/document.xml" && typeof e.data === "string");
                if (docEntry) {
                  const saXml = buildStudentCardDocxSocialActivityXml(studentId);
                  if (saXml) {
                    const anchorRu = "<w:p><w:pPr><w:spacing w:before=\"180\" w:after=\"60\"/><w:ind w:left=\"0\"/></w:pPr><w:r><w:rPr>";
                    const markerIdx = docEntry.data.indexOf("Записи из мониторинга и дневников:");
                    const markerOzIdx = docEntry.data.indexOf("Monitoring va kundalik qaydlari:");
                    const targetIdx = markerIdx !== -1 ? markerIdx : markerOzIdx;
                    if (targetIdx !== -1) {
                      const pStart = docEntry.data.lastIndexOf("<w:p>", targetIdx);
                      if (pStart !== -1) {
                        docEntry.data = docEntry.data.slice(0, pStart) + saXml + docEntry.data.slice(pStart);
                      }
                    } else {
                      const sectIdx = docEntry.data.indexOf("<w:sectPr>");
                      if (sectIdx !== -1) {
                        docEntry.data = docEntry.data.slice(0, sectIdx) + saXml + docEntry.data.slice(sectIdx);
                      }
                    }
                  }
                }
              }
            } catch (err) {
              console.warn("DOCX social activity injection fallback:", err);
            }
            return origZip.apply(this, arguments);
          };
        }
        try {
          return await origExportStudentDocx.apply(this, arguments);
        } finally {
          if (typeof origZip === "function") {
            window.buildDocxZipBlob = origZip;
          }
        }
      };
      w.__saWrapped = true;
      window.exportStudentCardDocx = w;
    }

    const origRenderMonList = window.renderMonitoringCardsList;
    if (typeof origRenderMonList === "function" && !origRenderMonList.__saWrapped) {
      const w = function() {
        const res = origRenderMonList.apply(this, arguments);
        injectMonitoringRatingHeaderButton();
        enhanceRenderedSocialActivityCards();
        return res;
      };
      w.__saWrapped = true;
      window.renderMonitoringCardsList = w;
    }

    const origRenderDiaries = window.renderDiariesSection;
    if (typeof origRenderDiaries === "function" && !origRenderDiaries.__saWrapped) {
      const w = function() {
        const res = origRenderDiaries.apply(this, arguments);
        injectMonitoringRatingHeaderButton();
        enhanceRenderedSocialActivityCards();
        return res;
      };
      w.__saWrapped = true;
      window.renderDiariesSection = w;
    }

    const origLoadDrive = window.loadFromGoogleDrive;
    if (typeof origLoadDrive === "function" && !origLoadDrive.__saWrapped) {
      const w = async function() {
        const res = await origLoadDrive.apply(this, arguments);
        scanAllStudentsGrantNotifications();
        return res;
      };
      w.__saWrapped = true;
      window.loadFromGoogleDrive = w;
    }
  }

  installSocialActivityHooks();
  if (getMe()) {
    injectMethodologyHandbookLink();
    injectMonitoringRatingHeaderButton();
    enhanceRenderedSocialActivityCards();
    scanAllStudentsGrantNotifications();
  }

  // ---------- 8.10 ВИДЖЕТ РЕЙТИНГА НА ДАШБОРДЕ, СВОДНАЯ ВЕДОМОСТЬ DOCX И КОЛОНКИ В КОНСТРУКТОР ТАБЛИЦ ----------
  function ensureSaV4Styles() {
    if (document.getElementById("saV4WidgetStyles")) return;
    const st = document.createElement("style");
    st.id = "saV4WidgetStyles";
    st.textContent = `
      .sa-dash-widget-grid {
        display: grid;
        grid-template-columns: 1.25fr 1fr;
        gap: 14px;
        margin-top: 12px;
      }
      @media (max-width: 860px) {
        .sa-dash-widget-grid { grid-template-columns: 1fr; }
      }
      .sa-dash-subbox {
        padding: 13px 14px;
        border-radius: 14px;
        background: var(--surface-alt);
        border: 1px solid var(--border);
        display: flex;
        flex-direction: column;
        gap: 8px;
      }
      .sa-dash-subbox-title {
        font-size: 11.5px;
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 0.04em;
        color: var(--text-muted);
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
      }
      .sa-dash-top-row {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 8px 10px;
        border-radius: 11px;
        background: var(--surface);
        border: 1px solid var(--border);
        cursor: pointer;
        transition: border-color 0.15s ease, transform 0.14s ease;
      }
      .sa-dash-top-row:hover {
        border-color: var(--accent, #ff6b3d);
        transform: translateY(-1px);
      }
      .sa-dash-row-main {
        flex: 1;
        min-width: 0;
      }
      .sa-dash-row-name {
        font-size: 13px;
        font-weight: 700;
        color: var(--text);
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .sa-dash-row-meta {
        font-size: 11.5px;
        color: var(--text-muted);
        margin-top: 1px;
      }
      .sa-dash-bar-mini {
        width: 100%;
        height: 5px;
        border-radius: 999px;
        background: var(--surface-alt);
        overflow: hidden;
        margin-top: 5px;
      }
      .sa-dash-bar-fill {
        height: 100%;
        border-radius: 999px;
        background: linear-gradient(90deg, #10b981, #3b82f6);
      }
      .sa-dash-score-col {
        text-align: right;
        flex-shrink: 0;
      }
      .sa-dash-score-val {
        font-size: 14px;
        font-weight: 800;
        color: var(--text);
      }
      .sa-utb-extra-bar {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 6px;
        padding: 9px 11px;
        margin-bottom: 10px;
        border-radius: 12px;
        background: rgba(16, 185, 129, 0.07);
        border: 1px solid rgba(16, 185, 129, 0.28);
      }
      .sa-utb-col-chip {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 4px 10px;
        border-radius: 999px;
        border: 1px solid var(--border);
        background: var(--surface);
        color: var(--text);
        font-size: 12px;
        font-weight: 600;
        cursor: pointer;
        user-select: none;
        transition: all 0.14s ease;
      }
      .sa-utb-col-chip.checked {
        border-color: #10b981;
        background: rgba(16, 185, 129, 0.14);
        color: #059669;
      }
      body.dark .sa-utb-col-chip.checked {
        color: #34d399;
      }
    `;
    document.head.appendChild(st);
  }

  // --- 1. СВОДНАЯ ВЕДОМОСТЬ РЕЙТИНГА СОЦИАЛЬНОЙ АКТИВНОСТИ В WORD (DOCX) ---
  window.exportSocialRatingDocx = function(customFilters = null) {
    if (typeof buildDocxZipBlob !== "function" || typeof docxPara !== "function" || typeof docxRun !== "function") {
      toast(tr("Модуль DOCX недоступен", "DOCX moduli mavjud emas"), { type: "error" });
      return;
    }
    const f = customFilters || {
      tutor: (typeof dashFilters !== "undefined" && dashFilters.tutor) ? dashFilters.tutor : "all",
      course: (typeof dashFilters !== "undefined" && dashFilters.course) ? dashFilters.course : "all",
      group: (typeof dashFilters !== "undefined" && dashFilters.group) ? dashFilters.group : "all",
      gender: (typeof dashFilters !== "undefined" && dashFilters.gender) ? dashFilters.gender : "all",
      studyForm: "all",
      sort: "desc"
    };

    const rowsData = computeAllStudentsSocialRating(f);
    if (!rowsData.length) {
      toast(tr("Нет студентов для формирования ведомости", "Qaydnoma tuziş uçun talabalar topilmadi"), { type: "warning" });
      return;
    }
    if (window.portalProgressBar) window.portalProgressBar.pulse();

    const stState = getState();
    const todayStr = new Date().toLocaleDateString("ru-RU");
    const g100 = rowsData.filter(r => r.summary.grantTier === "100").length;
    const g50 = rowsData.filter(r => r.summary.grantTier === "50").length;
    const evaluatedCnt = rowsData.filter(r => r.summary.evaluatedCount > 0).length;

    const uniTitle = tr(
      "МЕЖДУНАРОДНЫЙ УНИВЕРСИТЕТ ТУРИЗМА И КУЛЬТУРНОГО НАСЛЕДИЯ «ШЁЛКОВЫЙ ПУТЬ»",
      "“IPAK YÖLI” TURIZM VA MADANIY MEROS XALQARO UNIVERSITETI"
    );
    const docTitle = tr(
      "СВОДНАЯ ВЕДОМОСТЬ РЕЙТИНГА ИНДЕКСА СОЦИАЛЬНОЙ АКТИВНОСТИ СТУДЕНТОВ",
      "TALABALARNING IJTIMOIY FAOLLIK INDEKSI REYTINGI YIĞMA QAYDNOMASI"
    );
    const regNote = tr(
      "Основание: Приказ Минвуза №186 от 16.05.2025 и ПКМ №149 от 14.03.2025",
      "Asos: Oliy ta’lim, fan va innovatsiyalar vazirligining 16.05.2025-yildagi 186-son buyruği va VM 149-son qarori"
    );

    const parts = [];
    parts.push(docxPara(docxRun(uniTitle, { bold: true, sz: 20, color: "475569" }), { align: "center", after: 50 }));
    parts.push(docxPara(docxRun(docTitle, { bold: true, sz: 26, color: "0F172A" }), { align: "center", after: 50 }));
    parts.push(docxPara(docxRun(regNote, { italic: true, sz: 19, color: "475569" }), { align: "center", after: 110 }));

    const metaStr = `${tr("Дата формирования", "Tuzilgan sana")}: ${todayStr}  |  ${tr("Всего студентов", "Jami talabalar")}: ${rowsData.length} (${tr("оценено", "baholangan")}: ${evaluatedCnt})  |  ${tr("Кандидаты на 100% грант", "100% grantga nomzodlar")}: ${g100}  |  ${tr("на 50% грант", "50% grantga")}: ${g50}`;
    parts.push(docxPara(docxRun(metaStr, { bold: true, sz: 20, color: "1E293B" }), { align: "center", after: 150 }));

    // Таблица ведомости (альбомная ширина ~14800 dxa)
    const colW = [620, 3200, 1450, 2100, 2200, 1650, 3580];
    const hdrRow = `<w:tr><w:trPr><w:tblHeader/><w:cantSplit/></w:trPr>${[
      buildDocxTableCell("№", { bold: true, color: "FFFFFF", fill: "1E293B", width: colW[0], align: "center", sz: 19 }),
      buildDocxTableCell(tr("Ф.И.О. студента", "Talaba F.I.Ş."), { bold: true, color: "FFFFFF", fill: "1E293B", width: colW[1], sz: 19 }),
      buildDocxTableCell(tr("Группа / Курс", "Guruh / Kurs"), { bold: true, color: "FFFFFF", fill: "1E293B", width: colW[2], align: "center", sz: 19 }),
      buildDocxTableCell(tr("Форма обучения", "Ta’lim şakli"), { bold: true, color: "FFFFFF", fill: "1E293B", width: colW[3], sz: 19 }),
      buildDocxTableCell(tr("Тютор", "Tyutor"), { bold: true, color: "FFFFFF", fill: "1E293B", width: colW[4], sz: 19 }),
      buildDocxTableCell(tr("Индекс (100)", "Indeks (100)"), { bold: true, color: "FFFFFF", fill: "1E293B", width: colW[5], align: "center", sz: 19 }),
      buildDocxTableCell(tr("Рекомендация / Статус", "Tavsiya / Holati"), { bold: true, color: "FFFFFF", fill: "1E293B", width: colW[6], sz: 19 })
    ].join("")}</w:tr>`;

    const bodyRows = rowsData.map((item, idx) => {
      const s = item.student;
      const sum = item.summary;
      const trObj = (stState.users || []).find(u => u.id === s.tutorId);
      const rowBg = idx % 2 === 1 ? "F8FAFC" : "FFFFFF";
      const recCell = sum.grantTier === "100"
        ? { fill: "D1FAE5", color: "065F46", text: tr("Достоин 100% гранта", "100% grantga munosib"), bold: true }
        : (sum.grantTier === "50"
          ? { fill: "E0F2FE", color: "075985", text: tr("Достоин 50% гранта", "50% grantga munosib"), bold: true }
          : { fill: rowBg, color: "475569", text: tr(sum.levelRu, sum.levelOz), bold: false });

      return `<w:tr><w:trPr><w:cantSplit/></w:trPr>${[
        buildDocxTableCell(String(idx + 1), { fill: rowBg, width: colW[0], align: "center", sz: 18 }),
        buildDocxTableCell(s.name || "—", { bold: sum.totalScore >= 70, fill: rowBg, width: colW[1], sz: 18 }),
        buildDocxTableCell(`${s.group || "—"} (${s.course || "—"})`, { fill: rowBg, width: colW[2], align: "center", sz: 18 }),
        buildDocxTableCell(getStudyFormLabelSafe(s.studyForm), { fill: rowBg, width: colW[3], sz: 18 }),
        buildDocxTableCell(trObj ? trObj.name : "—", { fill: rowBg, width: colW[4], sz: 18 }),
        buildDocxTableCell(`${formatCleanNum(sum.totalScore)} (${sum.percentage}%)`, { bold: true, fill: rowBg, color: sum.totalScore >= 70 ? "059669" : "0F172A", width: colW[5], align: "center", sz: 18 }),
        buildDocxTableCell(recCell.text, { bold: recCell.bold, fill: recCell.fill, color: recCell.color, width: colW[6], sz: 18 })
      ].join("")}</w:tr>`;
    }).join("");

    const tblXml = `<w:tbl>
      <w:tblPr>
        <w:tblW w:w="14800" w:type="dxa"/>
        <w:tblLayout w:type="fixed"/>
        <w:tblBorders>
          <w:top w:val="single" w:sz="6" w:space="0" w:color="CBD5E1"/>
          <w:left w:val="single" w:sz="6" w:space="0" w:color="CBD5E1"/>
          <w:bottom w:val="single" w:sz="6" w:space="0" w:color="CBD5E1"/>
          <w:right w:val="single" w:sz="6" w:space="0" w:color="CBD5E1"/>
          <w:insideH w:val="single" w:sz="4" w:space="0" w:color="E2E8F0"/>
          <w:insideV w:val="single" w:sz="4" w:space="0" w:color="E2E8F0"/>
        </w:tblBorders>
      </w:tblPr>
      <w:tblGrid>${colW.map(w => `<w:gridCol w:w="${w}"/>`).join("")}</w:tblGrid>
      ${hdrRow}
      ${bodyRows}
    </w:tbl>`;

    parts.push(tblXml);
    parts.push(docxPara(docxRun("", { sz: 16 }), { before: 160, after: 60 }));
    parts.push(docxPara(docxRun(`${tr("Председатель комиссии (Проректор по делам молодёжи)", "Komissiya raisi (Yoşlar masalalari böyiça prorektor)")}: _________________________`, { sz: 21 }), { after: 70 }));
    parts.push(docxPara(docxRun(`${tr("Ответственный секретарь / Тютор", "Mas’ul kotib / Tyutor")}: _________________________   (${getMe() ? (getMe().name || "") : ""})`, { sz: 21 }), { after: 60 }));

    const documentXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
  <w:body>
    ${parts.join("")}
    <w:sectPr>
      <w:pgSz w:w="16838" w:h="11906" w:orient="landscape"/>
      <w:pgMar w:top="850" w:right="950" w:bottom="850" w:left="950" w:header="450" w:footer="450" w:gutter="0"/>
    </w:sectPr>
  </w:body>
</w:document>`;
    const ctXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>`;
    const relsXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>`;

    const zipBlob = buildDocxZipBlob([
      { name: "[Content_Types].xml", data: ctXml },
      { name: "_rels/.rels", data: relsXml },
      { name: "word/document.xml", data: documentXml }
    ]);
    const docxBlob = new Blob([zipBlob], { type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document" });
    triggerBlobDownload(docxBlob, `Vedomost_Ijtimoiy_faollik_${todayIso()}.docx`);
    playOpsSound("complete");
    toast(`${tr("Сводная ведомость выгружена в Word (DOCX)", "Yiğma qaydnoma Word (DOCX) da yuklandi")} (${rowsData.length})`);
  };

  // --- 2. ВИДЖЕТ РЕЙТИНГА СОЦИАЛЬНОЙ АКТИВНОСТИ НА ДАШБОРДЕ (#view-dashboard) ---
  function renderSocialActivityDashboardWidget() {
    ensureSocialActivityStyles();
    ensureSaV4Styles();
    const dash = document.getElementById("view-dashboard");
    if (!dash || !getMe()) return;

    let host = document.getElementById("saDashboardRatingWidgetContainer");
    if (!host) {
      host = document.createElement("div");
      host.id = "saDashboardRatingWidgetContainer";
      host.className = "mt-16";
      const kpiAnchor = document.getElementById("tutorKpiRatingContainer");
      if (kpiAnchor && kpiAnchor.parentNode) {
        kpiAnchor.parentNode.insertBefore(host, kpiAnchor);
      } else {
        dash.appendChild(host);
      }
    }

    const df = (typeof dashFilters !== "undefined" && dashFilters) ? dashFilters : {};
    const ratingList = computeAllStudentsSocialRating({
      tutor: df.tutor || "all",
      course: df.course || "all",
      group: df.group || "all",
      gender: df.gender || "all",
      studyForm: "all",
      sort: "desc"
    });

    const evaluated = ratingList.filter(x => x.summary.evaluatedCount > 0);
    const top5 = (evaluated.length ? evaluated : ratingList).slice(0, 5);
    const grantCandidates = ratingList.filter(x => x.summary.grantTier === "100" || x.summary.grantTier === "50");
    const contractLeaders = ratingList.filter(x => x.summary.isContractBased && x.summary.evaluatedCount > 0);
    const bestContract = contractLeaders[0] || null;

    const topRowsHtml = top5.length
      ? top5.map((item, idx) => {
          const s = item.student;
          const sum = item.summary;
          const topCls = idx === 0 ? "top1" : (idx === 1 ? "top2" : (idx === 2 ? "top3" : ""));
          const grantTag = sum.grantTier === "100"
            ? `<span class="sa-grant-pill g100" style="font-size:10px; padding:1px 6px;">100%</span>`
            : (sum.grantTier === "50" ? `<span class="sa-grant-pill" style="font-size:10px; padding:1px 6px;">50%</span>` : "");
          return `
            <div class="sa-dash-top-row" onclick="window.openSocialActivitySummaryModal('${esc(s.id)}')">
              <span class="sa-rank-num ${topCls}">#${idx + 1}</span>
              <div class="sa-dash-row-main">
                <div class="sa-dash-row-name">${esc(s.name || "—")} ${grantTag}</div>
                <div class="sa-dash-row-meta">${esc(s.group || "—")} • ${esc(s.course || "—")} ${tr("курс", "kurs")} • ${esc(getStudyFormLabelSafe(s.studyForm))}</div>
                <div class="sa-dash-bar-mini"><div class="sa-dash-bar-fill" style="width:${sum.percentage}%;"></div></div>
              </div>
              <div class="sa-dash-score-col">
                <div class="sa-dash-score-val" style="color:${sum.levelColor};">${formatCleanNum(sum.totalScore)}</div>
                <div class="st-meta" style="font-size:10.5px;">${sum.percentage}%</div>
              </div>
            </div>
          `;
        }).join("")
      : `<div class="st-meta" style="padding:14px 4px;">${tr("Оценки социальной активности ещё не выставлены.", "Ijtimoiy faollik baholari hali qöyilmagan.")}</div>`;

    let grantBoxHtml = "";
    if (grantCandidates.length) {
      grantBoxHtml = grantCandidates.slice(0, 5).map(item => {
        const s = item.student;
        const sum = item.summary;
        return `
          <div class="sa-dash-top-row" onclick="window.openSocialActivitySummaryModal('${esc(s.id)}')">
            <div class="sa-dash-row-main">
              <div class="sa-dash-row-name">${esc(s.name || "—")}</div>
              <div class="sa-dash-row-meta">${esc(s.group || "—")} • ${esc(s.course || "—")} ${tr("курс", "kurs")} • ${formatCleanNum(sum.totalScore)} / 100 ${tr("б.", "ball")}</div>
            </div>
            <span class="sa-grant-pill ${sum.grantTier === "100" ? "g100" : ""}">
              ${sum.grantTier === "100" ? tr("100% грант", "100% grant") : tr("50% грант", "50% grant")}
            </span>
          </div>
        `;
      }).join("");
    } else if (bestContract) {
      const gap = Math.max(0, Math.round((70 - bestContract.summary.totalScore) * 10) / 10);
      grantBoxHtml = `
        <div class="st-meta" style="padding:10px 4px; line-height:1.5;">
          ${tr(
            `Пока ни один контрактный студент не достиг порога 70 баллов. Лидер среди контрактников: <strong>${esc(bestContract.student.name)}</strong> (${formatCleanNum(bestContract.summary.totalScore)} б., до 50% гранта не хватает ${formatCleanNum(gap)} б.).`,
            `Hozirça birorta kontrakt talaba 70 balllik çegaraga yetmagan. Kontrakt talabalar yetakçisi: <strong>${esc(bestContract.student.name)}</strong> (${formatCleanNum(bestContract.summary.totalScore)} ball, 50% grantgaça ${formatCleanNum(gap)} ball qoldi).`
          )}
        </div>
      `;
    } else {
      grantBoxHtml = `
        <div class="st-meta" style="padding:10px 4px; line-height:1.5;">
          ${tr(
            "Кандидаты на 50% (≥70 б.) и 100% (≥85 б.) грант появятся здесь автоматически после выставления оценок социальной активности в разделе «Дневники → Мониторинг».",
            "50% (≥70 ball) va 100% (≥85 ball) grantga nomzodlar «Kundaliklar → Monitoring» bölimida ijtimoiy faollik baholari qöyilgandan söng avtomatik paydo böladi."
          )}
        </div>
      `;
    }

    host.innerHTML = `
      <div class="bento-card">
        <div class="card-head" style="margin-bottom:4px;">
          <div>
            <h3 class="card-title" style="display:flex; align-items:center; gap:8px;">
              ${getSaVectorIconSvg("trophy", "#d97706", 19)}
              <span>${tr("Рейтинг социальной активности студентов (Приказ №186)", "Talabalarning ijtimoiy faollik reytingi (186-buyruq)")}</span>
            </h3>
            <p class="card-sub">${tr("Оценено студентов", "Baholangan talabalar")}: <strong>${evaluated.length}</strong> / ${ratingList.length} • ${tr("Кандидаты на грант", "Grantga nomzodlar")}: <strong>${grantCandidates.length}</strong></p>
          </div>
          <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
            <button type="button" class="btn-blue sm" style="height:36px; padding:0 12px; font-size:12.5px;" onclick="window.exportSocialRatingDocx()">
              ${getWordIcon(16)}
              <span>${tr("Ведомость DOCX", "Qaydnoma DOCX")}</span>
            </button>
            <button type="button" class="btn-export sm" style="height:36px;" onclick="window.openSocialActivityRatingModal()">
              <span>${tr("Весь рейтинг", "Töliq reyting")}</span>
            </button>
          </div>
        </div>

        <div class="sa-dash-widget-grid">
          <div class="sa-dash-subbox">
            <div class="sa-dash-subbox-title">
              <span>${tr("ТОП-5 по индексу активности", "Faollik indeksi böyiça TOP-5")}</span>
              <span>${tr("Нажмите для сводки", "Xulosa uçun bosing")}</span>
            </div>
            ${topRowsHtml}
          </div>

          <div class="sa-dash-subbox">
            <div class="sa-dash-subbox-title">
              <span>${tr("Кандидаты на грант (50% / 100%)", "Grantga nomzodlar (50% / 100%)")}</span>
              <span>${grantCandidates.length}</span>
            </div>
            ${grantBoxHtml}
          </div>
        </div>
      </div>
    `;
  }

  // --- 3. ИНТЕГРАЦИЯ 4 КОЛОНОК СОЦ. АКТИВНОСТИ И ПРЕСЕТА В «КОНСТРУКТОР ТАБЛИЦ» (БЕЗ ПРАВКИ ENHANCEMENTS.JS) ---
  const SA_UTB_EXTRA_COLS = [
    {
      key: "sa_score",
      ru: "Индекс соц. активности (балл)",
      oz: "Ijtimoiy faollik (ball)",
      get: (s, ratingMap) => {
        const item = ratingMap.get(s.id);
        return item && item.summary.evaluatedCount > 0 ? `${formatCleanNum(item.summary.totalScore)} / 100` : "0 / 100";
      }
    },
    {
      key: "sa_pct",
      ru: "Соц. активность (%)",
      oz: "Ijtimoiy faollik (%)",
      get: (s, ratingMap) => {
        const item = ratingMap.get(s.id);
        return item ? `${item.summary.percentage}%` : "0%";
      }
    },
    {
      key: "sa_rank",
      ru: "Рейтинг соц. активности",
      oz: "Ijtimoiy faollik reytingi",
      get: (s, ratingMap) => {
        const item = ratingMap.get(s.id);
        return item ? `#${item.globalRank} / ${item.globalTotal}` : "—";
      }
    },
    {
      key: "sa_grant",
      ru: "Рекомендация на грант",
      oz: "Grant tavsiyasi",
      get: (s, ratingMap) => {
        const item = ratingMap.get(s.id);
        if (!item) return "—";
        if (item.summary.grantTier === "100") return tr("100% грант", "100% grant");
        if (item.summary.grantTier === "50") return tr("50% грант", "50% grant");
        return "—";
      }
    }
  ];

  const _saUtbSelectedExtraKeys = new Set();

  function getSaUtbActiveExtraCols() {
    return SA_UTB_EXTRA_COLS.filter(c => _saUtbSelectedExtraKeys.has(c.key));
  }

  function buildSaUtbRatingMap() {
    const map = new Map();
    computeAllStudentsSocialRating().forEach(x => map.set(x.student.id, x));
    return map;
  }

  function injectSocialColumnsIntoUrgentTableBuilder() {
    const modal = document.getElementById("urgentTableBuilderModal");
    if (!modal || modal.classList.contains("hidden")) return;

    // 1. Кнопка-пресет «Рейтинг соц. активности и гранты»
    const presetsRow = document.getElementById("utbPresetsRow");
    if (presetsRow && !document.getElementById("saUtbPresetChip")) {
      const chip = document.createElement("button");
      chip.type = "button";
      chip.id = "saUtbPresetChip";
      chip.className = "utb-preset-chip";
      chip.innerHTML = `${getSaVectorIconSvg("trophy", "#d97706", 13)}<span>${tr("Рейтинг соц. активности и гранты", "Ijtimoiy faollik reytingi va grantlar")}</span>`;
      chip.onclick = () => {
        SA_UTB_EXTRA_COLS.forEach(c => _saUtbSelectedExtraKeys.add(c.key));
        const titleInp = document.getElementById("utbDocTitleInput");
        if (titleInp) {
          titleInp.value = tr("Рейтинг социальной активности студентов и кандидаты на грант", "Talabalarning ijtimoiy faollik reytingi va grantga nomzodlar");
          titleInp.dispatchEvent(new Event("input", { bubbles: true }));
        }
        renderSaUtbExtraBar();
        syncSaColsIntoUtbPreview();
        toast(tr("Подключены 4 колонки социальной активности", "Ijtimoiy faollikning 4 ta ustuni ulandi"));
      };
      const saveBtn = document.getElementById("utbToggleSavePresetBtn");
      if (saveBtn && saveBtn.parentElement === presetsRow) {
        presetsRow.insertBefore(chip, saveBtn);
      } else {
        presetsRow.appendChild(chip);
      }
    }

    renderSaUtbExtraBar();
    syncSaColsIntoUtbPreview();
  }

  function renderSaUtbExtraBar() {
    const split = document.querySelector("#urgentTableBuilderModal .utb-cols-split");
    if (!split) return;
    let bar = document.getElementById("saUtbExtraColsBar");
    if (!bar) {
      bar = document.createElement("div");
      bar.id = "saUtbExtraColsBar";
      bar.className = "sa-utb-extra-bar";
      split.insertAdjacentElement("afterend", bar);
    }

    bar.innerHTML = `
      <span style="font-size:11.5px; font-weight:800; color:#059669; text-transform:uppercase; margin-right:4px;">
        ${tr("Колонки соц. активности:", "Ijtimoiy faollik ustunlari:")}
      </span>
      ${SA_UTB_EXTRA_COLS.map(c => {
        const checked = _saUtbSelectedExtraKeys.has(c.key);
        return `
          <label class="sa-utb-col-chip ${checked ? "checked" : ""}">
            <input type="checkbox" data-sa-utb-cb="${c.key}" ${checked ? "checked" : ""} style="accent-color:#10b981; margin:0;" />
            <span>${esc(isOz() ? c.oz : c.ru)}</span>
          </label>
        `;
      }).join("")}
    `;

    bar.querySelectorAll("[data-sa-utb-cb]").forEach(cb => {
      cb.addEventListener("change", () => {
        const key = cb.getAttribute("data-sa-utb-cb");
        if (cb.checked) _saUtbSelectedExtraKeys.add(key);
        else _saUtbSelectedExtraKeys.delete(key);
        renderSaUtbExtraBar();
        syncSaColsIntoUtbPreview();
      });
    });
  }

  function syncSaColsIntoUtbPreview() {
    const extraCols = getSaUtbActiveExtraCols();
    const previewBox = document.getElementById("utbPreviewBox");
    if (!previewBox || !extraCols.length) return;
    const table = previewBox.querySelector("table.utb-preview-table");
    if (!table || table.dataset.saColsApplied === extraCols.map(c => c.key).join(",")) return;

    // Убираем ранее добавленные SA-колонки перед перерисовкой
    table.querySelectorAll("[data-sa-utb-cell='1']").forEach(el => el.remove());

    const headRow = table.querySelector("thead tr");
    const bodyRows = Array.from(table.querySelectorAll("tbody tr"));
    if (!headRow || !bodyRows.length) return;

    const ratingMap = buildSaUtbRatingMap();
    const allStudents = getState().students || [];
    const byName = new Map();
    allStudents.forEach(s => { if (s && s.name) byName.set(String(s.name).trim(), s); });

    extraCols.forEach(c => {
      const th = document.createElement("th");
      th.setAttribute("data-sa-utb-cell", "1");
      th.textContent = isOz() ? c.oz : c.ru;
      headRow.appendChild(th);
    });

    bodyRows.forEach(trEl => {
      const cells = Array.from(trEl.querySelectorAll("td"));
      let matchedSt = null;
      for (const td of cells) {
        const txt = String(td.textContent || "").trim();
        if (byName.has(txt)) { matchedSt = byName.get(txt); break; }
      }
      extraCols.forEach(c => {
        const td = document.createElement("td");
        td.setAttribute("data-sa-utb-cell", "1");
        td.textContent = matchedSt ? c.get(matchedSt, ratingMap) : "—";
        trEl.appendChild(td);
      });
    });

    table.dataset.saColsApplied = extraCols.map(c => c.key).join(",");
  }

  // Перехватываем выгрузку из Конструктора таблиц (Excel / Word / Копировать), если отмечены колонки соц. активности
  function installSaV4Hooks() {
    const origRenderDash = window.renderDashboard;
    if (typeof origRenderDash === "function" && !origRenderDash.__saV4Wrapped) {
      const w = function() {
        const res = origRenderDash.apply(this, arguments);
        renderSocialActivityDashboardWidget();
        return res;
      };
      w.__saV4Wrapped = true;
      window.renderDashboard = w;
    }

    const origOpenUtb = window.openUrgentTableBuilderModal;
    if (typeof origOpenUtb === "function" && !origOpenUtb.__saV4Wrapped) {
      const w = function() {
        const res = origOpenUtb.apply(this, arguments);
        setTimeout(() => injectSocialColumnsIntoUrgentTableBuilder(), 30);
        return res;
      };
      w.__saV4Wrapped = true;
      window.openUrgentTableBuilderModal = w;
    }

    const origSetLang = window.setLanguage;
    if (typeof origSetLang === "function" && !origSetLang.__saV4Wrapped) {
      const w = function() {
        const res = origSetLang.apply(this, arguments);
        renderSocialActivityDashboardWidget();
        return res;
      };
      w.__saV4Wrapped = true;
      window.setLanguage = w;
    }

    // При обновлении предпросмотра внутри открытого Конструктора таблиц подклеиваем SA-колонки
    document.addEventListener("click", (e) => {
      if (e.target && e.target.closest && e.target.closest("#urgentTableBuilderModal")) {
        setTimeout(() => syncSaColsIntoUtbPreview(), 35);
      }
    });
  }

  installSaV4Hooks();
  if (getMe()) {
    renderSocialActivityDashboardWidget();
  }

// =================================================================================================
  // 9. ЗАЩИТА ОТ ДУБЛЕЙ КАРТОЧЕК МОНИТОРИНГА И ДНЕВНИКОВ (1 СТУДЕНТ / КОМНАТА = 1 КАРТОЧКА + ПЕРЕХОД)
  // =================================================================================================
  function ensureDiaryDupGuardStyles() {
    if (document.getElementById("diaryDupGuardStyles")) return;
    const st = document.createElement("style");
    st.id = "diaryDupGuardStyles";
    st.textContent = `
      .dg-warn-box {
        margin: 10px 0 12px;
        padding: 12px 14px;
        border-radius: 13px;
        background: rgba(245, 158, 11, 0.11);
        border: 1.5px solid rgba(245, 158, 11, 0.45);
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        flex-wrap: wrap;
        animation: dgFadeIn 0.18s ease-out;
      }
      body.dark .dg-warn-box {
        background: rgba(245, 158, 11, 0.14);
        border-color: rgba(251, 191, 36, 0.42);
      }
      @keyframes dgFadeIn {
        from { opacity: 0; transform: translateY(-4px); }
        to { opacity: 1; transform: translateY(0); }
      }
      .dg-warn-left {
        display: flex;
        align-items: flex-start;
        gap: 10px;
        min-width: 200px;
        flex: 1;
      }
      .dg-warn-ico {
        width: 34px;
        height: 34px;
        border-radius: 10px;
        background: rgba(245, 158, 11, 0.18);
        color: #d97706;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        margin-top: 1px;
      }
      body.dark .dg-warn-ico { color: #fbbf24; }
      .dg-warn-title {
        font-size: 13px;
        font-weight: 800;
        color: #92400e;
        line-height: 1.3;
      }
      body.dark .dg-warn-title { color: #fde68a; }
      .dg-warn-meta {
        font-size: 12px;
        color: var(--text);
        opacity: 0.88;
        margin-top: 3px;
        line-height: 1.38;
      }
      .dg-warn-actions {
        display: flex;
        align-items: center;
        gap: 6px;
        flex-wrap: wrap;
        flex-shrink: 0;
      }
      .dg-jump-btn {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        height: 36px;
        padding: 0 13px;
        border-radius: 10px;
        border: none;
        background: var(--accent, #ff6b3d);
        color: #ffffff;
        font-family: inherit;
        font-size: 12.5px;
        font-weight: 700;
        cursor: pointer;
        white-space: nowrap;
        box-shadow: 0 4px 12px rgba(var(--accent-rgb, 255, 107, 61), 0.28);
        transition: transform 0.14s ease, filter 0.14s ease;
      }
      .dg-jump-btn:hover {
        transform: translateY(-1px);
        filter: brightness(1.06);
      }
      .dg-btn-blocked {
        opacity: 0.45 !important;
        cursor: not-allowed !important;
        filter: grayscale(0.25);
      }
      @keyframes dgCardJumpPulse {
        0% {
          box-shadow: 0 0 0 0 rgba(255, 107, 61, 0.72), 0 12px 32px rgba(255, 107, 61, 0.26);
          border-color: #ff6b3d;
          transform: scale(1.012);
        }
        45% {
          box-shadow: 0 0 0 10px rgba(255, 107, 61, 0.18), 0 14px 36px rgba(255, 107, 61, 0.22);
          border-color: #ff6b3d;
          transform: scale(1.006);
        }
        100% {
          box-shadow: 0 0 0 0 rgba(255, 107, 61, 0);
          transform: scale(1);
        }
      }
      .diary-card.dg-card-highlight {
        border-color: #ff6b3d !important;
        animation: dgCardJumpPulse 1.15s ease-in-out 2;
        position: relative;
        z-index: 4;
      }
    `;
    document.head.appendChild(st);
  }

  const DG_WARN_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 9v4"/><path d="M10.363 3.591l-8.106 13.534a1.914 1.914 0 0 0 1.636 2.871h16.214a1.914 1.914 0 0 0 1.636 -2.87l-8.106 -13.536a1.914 1.914 0 0 0 -3.274 0z"/><path d="M12 16h.01"/></svg>`;
  const DG_ARROW_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l14 0"/><path d="M13 18l6 -6"/><path d="M13 6l6 6"/></svg>`;

  function dgGetUserName(uid) {
    const u = (getState().users || []).find(x => x && x.id === uid);
    return u ? (u.name || "—") : "—";
  }

  function dgRentIncludesStudent(r, sid) {
    if (!r || !sid) return false;
    if (typeof window.rentLogIncludesStudent === "function") {
      return Boolean(window.rentLogIncludesStudent(r, sid));
    }
    if (r.studentId === sid) return true;
    if (Array.isArray(r.studentIds) && r.studentIds.includes(sid)) return true;
    if (Array.isArray(r.residents) && r.residents.some(res => res && res.id === sid)) return true;
    return false;
  }

  // Проставляем data-diary-rec-id карточкам «Работа с родителями» для перехода и подсветки
  function stampParentMeetingCardIds() {
    const host = document.getElementById("parentMeetingsCardsContainer");
    if (!host) return;
    host.querySelectorAll(".diary-card:not([data-diary-rec-id])").forEach(card => {
      const noteEl = card.querySelector("[id^='pmQuickNote_']");
      if (noteEl && noteEl.id) {
        card.setAttribute("data-diary-rec-id", noteEl.id.replace("pmQuickNote_", ""));
        return;
      }
      const delBtn = card.querySelector("button[onclick*='deleteParentMeeting']");
      if (delBtn) {
        const m = (delBtn.getAttribute("onclick") || "").match(/deleteParentMeeting\(['"]([^'"]+)['"]/);
        if (m && m[1]) card.setAttribute("data-diary-rec-id", m[1]);
      }
    });
  }

  // Переход к существующей карточке с раскрытием, прокруткой и подсветкой
  window.opsJumpToExistingDiaryCard = function(tabKey, recId, modalIdToClose = "") {
    if (!recId) return;
    ensureDiaryDupGuardStyles();
    if (modalIdToClose) {
      if (typeof window.closeModal === "function") window.closeModal(modalIdToClose);
      else {
        const mEl = document.getElementById(modalIdToClose);
        if (mEl) mEl.classList.add("hidden");
      }
    }

    const stState = getState();
    try { activeDiarySubtab = tabKey; } catch (_) {}

    if (tabKey === "monitoring") {
      const targetRec = (stState.monitoring || []).find(m => m && m.id === recId);
      const targetStatus = (targetRec && targetRec.status === "archived") ? "archived" : "active";
      try {
        activeMonitoringFilter = targetStatus;
        monListFilters = { search: "", tutors: [], groups: [], categories: [], dateFrom: "", dateTo: "" };
        const scoped = (typeof isLeadershipRole === "function" && isLeadershipRole())
          ? (stState.monitoring || [])
          : (stState.monitoring || []).filter(m => typeof isUserInvolvedInLog === "function" ? isUserInvolvedInLog(m, getMe()?.id) : true);
        const filtered = scoped.filter(m => m.status === targetStatus);
        const idx = filtered.findIndex(m => m.id === recId);
        if (typeof paginationState !== "undefined" && typeof PAGE_LIMITS !== "undefined") {
          paginationState.monitoring = idx !== -1 ? Math.floor(idx / (PAGE_LIMITS.monitoring || 10)) + 1 : 1;
        }
      } catch (_) {}
    } else if (tabKey === "parents") {
      try { pmListFilters = { search: "", tutors: [], groups: [], dateFrom: "", dateTo: "" }; } catch (_) {}
    } else if (tabKey === "dorm") {
      try { dormListFilters = { search: "", tutors: [], rooms: [], categories: [], dateFrom: "", dateTo: "", goodOnly: false }; } catch (_) {}
    } else if (tabKey === "rent") {
      try { rentListFilters = { search: "", tutors: [], categories: [], dateFrom: "", dateTo: "", goodOnly: false }; } catch (_) {}
    } else if (tabKey === "psych") {
      const targetRec = (stState.psychLogs || []).find(x => x && x.id === recId);
      try {
        activePsychStatusFilter = (targetRec && targetRec.status === "archived") ? "archived" : "active";
        psychListFilters = { search: "", tutors: [], groups: [], types: [], dateFrom: "", dateTo: "" };
      } catch (_) {}
    } else if (tabKey === "preventive") {
      const targetRec = (stState.preventiveLogs || []).find(x => x && x.id === recId);
      try {
        activePreventiveStatusFilter = (targetRec && targetRec.status === "archived") ? "archived" : "active";
        preventiveListFilters = { search: "", tutors: [], groups: [], types: [], dateFrom: "", dateTo: "" };
      } catch (_) {}
    } else if (["sport", "dorm_pedagogue", "womens_council"].includes(tabKey)) {
      try {
        if (typeof specialDiaryFilters !== "undefined") {
          specialDiaryFilters[tabKey] = { search: "", author: "all", category: "all", dateFrom: "", dateTo: "" };
        }
      } catch (_) {}
    }

    if (typeof window.switchTab === "function") {
      window.switchTab("diaries");
    } else if (typeof window.renderDiariesSection === "function") {
      window.renderDiariesSection();
    }

    setTimeout(() => {
      stampParentMeetingCardIds();
      const card = document.querySelector(`.diary-card[data-diary-rec-id="${recId}"]`);
      if (card) {
        if (typeof window.expandDiaryCardById === "function") {
          window.expandDiaryCardById(recId);
        }
        card.scrollIntoView({ behavior: "smooth", block: "center" });
        card.classList.remove("dg-card-highlight", "diary-card-highlight");
        void card.offsetWidth;
        card.classList.add("dg-card-highlight");
        setTimeout(() => card.classList.remove("dg-card-highlight"), 2500);
        playOpsSound("tap");
      }
    }, 110);
  };

  function findDuplicateForMonitoring() {
    const stId = typeof monModalStudentId !== "undefined" ? monModalStudentId : "";
    if (!stId) return null;
    const cat = typeof monModalCategory !== "undefined" ? monModalCategory : "";
    const isSaPick = cat === SA_CATEGORY_KEY;
    const existing = (getState().monitoring || []).find(m => {
      if (!m || m.studentId !== stId) return false;
      return isSaPick ? isSocialActivityRecord(m) : !isSocialActivityRecord(m);
    });
    if (!existing) return null;

    const st = (getState().students || []).find(s => s.id === stId);
    const stName = st ? st.name : (existing.studentName || "");
    const statusTxt = existing.status === "archived" ? tr("в архиве", "arxivda") : tr("активна", "faol");
    const catTxt = typeof getLabelFromDict === "function" && typeof MONITORING_CATEGORIES !== "undefined"
      ? getLabelFromDict(MONITORING_CATEGORIES, existing.category)
      : (existing.category || "");

    return {
      tabKey: "monitoring",
      recId: existing.id,
      modalId: "monitoringModal",
      title: tr(`Для студента «${stName}» уже имеется карточка мониторинга`, `«${stName}» talaba uçun monitoring kartasi allaqaçon mavjud`),
      meta: `${tr("Тип", "Turi")}: ${catTxt} • ${tr("Статус", "Holati")}: ${statusTxt} • ${tr("Тютор", "Tyutor")}: ${dgGetUserName(existing.tutorId)} • ${tr("Записей", "Qaydlar")}: ${(existing.entries || []).length}. ${tr("Продолжите ведение в существующей карте.", "Qaydlarni mavjud kartada davom ettiring.")}`
    };
  }

  function findDuplicateForRent() {
    if (typeof rentModalState === "undefined" || !rentModalState) return null;
    const ids = Array.isArray(rentModalState.studentIds) && rentModalState.studentIds.length
      ? rentModalState.studentIds
      : (rentModalState.studentId ? [rentModalState.studentId] : []);
    const addrRaw = document.getElementById("rentAddressInput")?.value || "";
    const normAddr = typeof window.normalizeRentAddressKey === "function"
      ? window.normalizeRentAddressKey(addrRaw)
      : addrRaw.trim().toLowerCase();

    const logs = getState().rentLogs || [];
    let existing = null;
    let matchedStudentName = "";

    for (const sid of ids) {
      const hit = logs.find(r => dgRentIncludesStudent(r, sid));
      if (hit) {
        existing = hit;
        const st = (getState().students || []).find(s => s.id === sid);
        matchedStudentName = st ? st.name : (hit.studentName || "");
        break;
      }
    }
    if (!existing && normAddr && normAddr.length >= 6 && typeof window.normalizeRentAddressKey === "function") {
      existing = logs.find(r => window.normalizeRentAddressKey(r.address || "") === normAddr) || null;
    }
    if (!existing) return null;

    const entriesCnt = typeof window.getRentLogEntries === "function"
      ? window.getRentLogEntries(existing).length
      : (Array.isArray(existing.entries) ? existing.entries.length : 1);

    return {
      tabKey: "rent",
      recId: existing.id,
      modalId: "rentDiaryModal",
      title: matchedStudentName
        ? tr(`Для студента «${matchedStudentName}» уже открыта карточка съемной квартиры`, `«${matchedStudentName}» talaba uçun ijara xonadon kartasi allaqaçon mavjud`)
        : tr("По этому адресу уже открыта карточка съемной квартиры", "Uşbu manzil böyiça ijara xonadon kartasi allaqaçon mavjud"),
      meta: `${tr("Адрес", "Manzil")}: ${existing.address || "—"} • ${tr("Тютор", "Tyutor")}: ${dgGetUserName(existing.tutorId)} • ${tr("Записей", "Qaydlar")}: ${entriesCnt}. ${tr("Добавляйте новые обходы или соседей прямо в существующей карте.", "Yangi tekşiruvlar va xonadoşlarni mavjud kartaning özida qöşing.")}`
    };
  }

  function findDuplicateForDorm() {
    if (typeof dormModalState === "undefined" || !dormModalState) return null;
    const room = String(dormModalState.room || "").trim();
    if (!room) return null;
    const existing = (getState().dormLogs || []).find(d => d && String(d.room || "").trim() === room);
    if (!existing) return null;

    const entriesCnt = typeof window.getDormLogEntries === "function"
      ? window.getDormLogEntries(existing).length
      : (Array.isArray(existing.entries) ? existing.entries.length : 1);

    return {
      tabKey: "dorm",
      recId: existing.id,
      modalId: "dormDiaryModal",
      title: tr(`Для комнаты № ${room} уже открыта карточка общежития`, `${room}-xona uçun yotoqxona kartasi allaqaçon mavjud`),
      meta: `${tr("Тютор", "Tyutor")}: ${dgGetUserName(existing.tutorId)} • ${tr("Записей", "Qaydlar")}: ${entriesCnt}. ${tr("Продолжите дневник проверки в существующей карточке.", "Tekşiruv kundaligini mavjud kartada davom ettiring.")}`
    };
  }

  function findDuplicateForParents() {
    const stId = window._selectedPmStudentId || "";
    if (!stId) return null;
    const existing = (getState().parentMeetings || []).find(m => m && m.studentId === stId);
    if (!existing) return null;

    const st = (getState().students || []).find(s => s.id === stId);
    const stName = st ? st.name : (existing.studentName || "");
    const entriesCnt = typeof window.getParentMeetingEntries === "function"
      ? window.getParentMeetingEntries(existing).length
      : (Array.isArray(existing.entries) ? existing.entries.length : 1);

    return {
      tabKey: "parents",
      recId: existing.id,
      modalId: "",
      title: tr(`Для студента «${stName}» уже открыта карточка работы с родителями`, `«${stName}» talaba uçun ota-onalar bilan işlaş kartasi allaqaçon mavjud`),
      meta: `${tr("Тютор", "Tyutor")}: ${dgGetUserName(existing.tutorId)} • ${tr("Записей", "Qaydlar")}: ${entriesCnt}. ${tr("Добавьте новую встречу внутри существующей карточки ниже.", "Yangi uçraşuvni quyidagi mavjud kartada qöşing.")}`
    };
  }

  function findDuplicateForSession() {
    if (typeof sessionModalState === "undefined" || !sessionModalState || !sessionModalState.studentId) return null;
    const kind = sessionModalState.kind || "psych";
    const storeKey = kind === "psych" ? "psychLogs" : "preventiveLogs";
    const existing = (getState()[storeKey] || []).find(x => x && x.studentId === sessionModalState.studentId);
    if (!existing) return null;

    const st = (getState().students || []).find(s => s.id === sessionModalState.studentId);
    const stName = st ? st.name : (existing.studentName || "");
    const statusTxt = existing.status === "archived" ? tr("в архиве", "arxivda") : tr("активна", "faol");
    const kindLabel = kind === "psych"
      ? tr("психологических бесед", "psixologik suhbatlar")
      : tr("профилактических бесед", "profilaktik suhbatlar");

    return {
      tabKey: kind,
      recId: existing.id,
      modalId: "sessionDiaryModal",
      title: tr(`Для студента «${stName}» уже открыта карточка ${kindLabel}`, `«${stName}» talaba uçun ${kindLabel} kartasi allaqaçon mavjud`),
      meta: `${tr("Статус", "Holati")}: ${statusTxt} • ${tr("Записей", "Qaydlar")}: ${(existing.entries || []).length}. ${tr("Продолжите беседы в существующей карточке.", "Suhbatlarni mavjud kartada davom ettiring.")}`
    };
  }

  function findDuplicateForSpecial() {
    if (typeof specialModalState === "undefined" || !specialModalState) return null;
    const ids = Array.isArray(specialModalState.studentIds) ? specialModalState.studentIds : [];
    if (!ids.length) return null;
    const kind = specialModalState.kind || "sport";
    const cfg = typeof window.getSpecialDiaryConfig === "function" ? window.getSpecialDiaryConfig(kind) : { storeKey: "sportLogs", title: "" };
    const list = getState()[cfg.storeKey] || [];

    let existing = null;
    let matchedName = "";
    for (const sid of ids) {
      const hit = list.find(r => r && ((Array.isArray(r.studentIds) && r.studentIds.includes(sid)) || r.studentId === sid));
      if (hit) {
        existing = hit;
        const st = (getState().students || []).find(s => s.id === sid);
        matchedName = st ? st.name : "";
        break;
      }
    }
    if (!existing) return null;

    return {
      tabKey: kind,
      recId: existing.id,
      modalId: "specialDiaryModal",
      title: tr(`Для студента «${matchedName}» уже имеется карточка в этом разделе`, `«${matchedName}» talaba uçun uşbu bölimda karta allaqaçon mavjud`),
      meta: `${tr("Раздел", "Bölim")}: ${cfg.title || kind} • ${tr("Записей", "Qaydlar")}: ${(existing.entries || []).length}. ${tr("Продолжите записи в существующей карточке.", "Qaydlarni mavjud kartada davom ettiring.")}`
    };
  }

  function renderDuplicateWarningIntoHost(hostId, anchorEl, insertPos, saveBtnEl, dupInfo) {
    ensureDiaryDupGuardStyles();
    let box = document.getElementById(hostId);

    if (!dupInfo) {
      if (box) box.remove();
      if (saveBtnEl) {
        saveBtnEl.disabled = false;
        saveBtnEl.classList.remove("dg-btn-blocked");
      }
      return;
    }

    if (!box && anchorEl && anchorEl.parentNode) {
      box = document.createElement("div");
      box.id = hostId;
      box.className = "dg-warn-box";
      if (insertPos === "before") anchorEl.parentNode.insertBefore(box, anchorEl);
      else if (insertPos === "prepend") anchorEl.insertBefore(box, anchorEl.firstChild);
      else anchorEl.insertAdjacentElement("afterend", box);
    }
    if (!box) return;

    box.innerHTML = `
      <div class="dg-warn-left">
        <span class="dg-warn-ico">${DG_WARN_SVG}</span>
        <div>
          <div class="dg-warn-title">${esc(dupInfo.title)}</div>
          <div class="dg-warn-meta">${esc(dupInfo.meta)}</div>
        </div>
      </div>
      <div class="dg-warn-actions">
        <button type="button" class="dg-jump-btn" onclick="window.opsJumpToExistingDiaryCard('${esc(dupInfo.tabKey)}', '${esc(dupInfo.recId)}', '${esc(dupInfo.modalId || "")}')">
          <span>${tr("Перейти к карте", "Kartaga ötiş")}</span>
          ${DG_ARROW_SVG}
        </button>
      </div>
    `;

    if (saveBtnEl) {
      saveBtnEl.disabled = true;
      saveBtnEl.classList.add("dg-btn-blocked");
    }
  }

  function refreshMonitoringDupWarning() {
    const modal = document.getElementById("monitoringModal");
    if (!modal || modal.classList.contains("hidden")) return;
    const anchor = document.getElementById("monStudentSelectWrap")?.closest(".form-group") || modal.querySelector(".modal-body");
    const saveBtn = modal.querySelector('.modal-foot button[onclick*="saveMonitoringRecord"]');
    renderDuplicateWarningIntoHost("dgWarnMonitoring", anchor, "afterend", saveBtn, findDuplicateForMonitoring());
  }

  function refreshRentDupWarning() {
    const modal = document.getElementById("rentDiaryModal");
    if (!modal || modal.classList.contains("hidden")) return;
    const anchor = document.getElementById("rentStudentSelectWrap")?.closest(".form-group") || modal.querySelector(".modal-body");
    const saveBtn = modal.querySelector('.modal-foot button[onclick*="saveRentLog"]');
    renderDuplicateWarningIntoHost("dgWarnRent", anchor, "afterend", saveBtn, findDuplicateForRent());
  }

  function refreshDormDupWarning() {
    const modal = document.getElementById("dormDiaryModal");
    if (!modal || modal.classList.contains("hidden")) return;
    const anchor = document.getElementById("dormRoomSelectWrap")?.closest(".form-group") || modal.querySelector(".modal-body");
    const saveBtn = modal.querySelector('.modal-foot button[onclick*="saveDormLog"]');
    renderDuplicateWarningIntoHost("dgWarnDorm", anchor, "afterend", saveBtn, findDuplicateForDorm());
  }

  function refreshParentsDupWarning() {
    if (typeof activeDiarySubtab === "undefined" || activeDiarySubtab !== "parents") return;
    const area = document.getElementById("diariesContentArea");
    if (!area) return;
    const saveBtn = area.querySelector('button[onclick="addParentMeeting()"]');
    if (!saveBtn) return;
    renderDuplicateWarningIntoHost("dgWarnParents", saveBtn, "before", saveBtn, findDuplicateForParents());
  }

  function refreshSessionDupWarning() {
    const modal = document.getElementById("sessionDiaryModal");
    if (!modal || modal.classList.contains("hidden")) return;
    const anchor = document.getElementById("sessionStudentSelectWrap")?.closest(".form-group") || modal.querySelector(".modal-body");
    const saveBtn = modal.querySelector('.modal-foot button[onclick*="saveSessionDiaryRecord"]');
    renderDuplicateWarningIntoHost("dgWarnSession", anchor, "afterend", saveBtn, findDuplicateForSession());
  }

  function refreshSpecialDupWarning() {
    const modal = document.getElementById("specialDiaryModal");
    if (!modal || modal.classList.contains("hidden")) return;
    const body = document.getElementById("specialDiaryModalBody");
    const saveBtn = modal.querySelector('.modal-foot button[onclick*="saveSpecialDiaryRecord"]');
    renderDuplicateWarningIntoHost("dgWarnSpecial", body, "prepend", saveBtn, findDuplicateForSpecial());
  }

  function installDiaryDuplicateGuardHooks() {
    ensureDiaryDupGuardStyles();

    const wrapAfter = (fnName, afterFn) => {
      const orig = window[fnName];
      if (typeof orig !== "function" || orig.__dgAfterWrapped) return;
      const w = function() {
        const res = orig.apply(this, arguments);
        try { afterFn(); } catch (_) {}
        return res;
      };
      w.__dgAfterWrapped = true;
      window[fnName] = w;
    };

    const wrapGuardSave = (fnName, finderFn, refreshFn) => {
      const orig = window[fnName];
      if (typeof orig !== "function" || orig.__dgGuardWrapped) return;
      const w = function() {
        const dup = finderFn();
        if (dup) {
          refreshFn();
          playOpsSound("tap");
          toast(
            tr(
              "Создание дубликата запрещено: карточка для этого студента уже существует. Нажмите «Перейти к карте».",
              "Dublikat yaratib bölmaydi: bu talaba uçun karta allaqaçon mavjud. «Kartaga ötiş» tugmasini bosing."
            ),
            { type: "warning" }
          );
          return;
        }
        return orig.apply(this, arguments);
      };
      w.__dgGuardWrapped = true;
      window[fnName] = w;
    };

    wrapAfter("openMonitoringModal", refreshMonitoringDupWarning);
    wrapAfter("renderMonStudentOptions", refreshMonitoringDupWarning);
    wrapAfter("renderMonCategorySelect", refreshMonitoringDupWarning);
    wrapGuardSave("saveMonitoringRecord", findDuplicateForMonitoring, refreshMonitoringDupWarning);

    wrapAfter("openRentLogModal", refreshRentDupWarning);
    wrapAfter("toggleRentModalStudent", refreshRentDupWarning);
    wrapAfter("renderRentStudentSelect", refreshRentDupWarning);
    wrapGuardSave("saveRentLog", findDuplicateForRent, refreshRentDupWarning);

    wrapAfter("openDormLogModal", refreshDormDupWarning);
    wrapAfter("selectDormModalRoom", refreshDormDupWarning);
    wrapAfter("renderDormRoomSelect", refreshDormDupWarning);
    wrapGuardSave("saveDormLog", findDuplicateForDorm, refreshDormDupWarning);

    wrapAfter("renderPmStudentOptions", refreshParentsDupWarning);
    wrapAfter("renderParentMeetingsCardsList", () => {
      stampParentMeetingCardIds();
      refreshParentsDupWarning();
    });
    wrapAfter("renderDiariesSection", () => {
      stampParentMeetingCardIds();
      refreshParentsDupWarning();
    });
    wrapGuardSave("addParentMeeting", findDuplicateForParents, refreshParentsDupWarning);

    wrapAfter("openSessionDiaryModal", refreshSessionDupWarning);
    wrapAfter("renderSessionStudentOptions", refreshSessionDupWarning);
    wrapAfter("updateSessionActiveMonBox", refreshSessionDupWarning);
    wrapGuardSave("saveSessionDiaryRecord", findDuplicateForSession, refreshSessionDupWarning);

    wrapAfter("openSpecialDiaryModal", refreshSpecialDupWarning);
    wrapAfter("renderSpecialDiaryModalBody", refreshSpecialDupWarning);
    wrapAfter("toggleSpecialStudent", refreshSpecialDupWarning);
    wrapAfter("selectAllSpecialStudents", refreshSpecialDupWarning);
    wrapAfter("onSpecialDormRoomChange", refreshSpecialDupWarning);
    wrapGuardSave("saveSpecialDiaryRecord", findDuplicateForSpecial, refreshSpecialDupWarning);

    document.addEventListener("input", (e) => {
      if (e.target && e.target.id === "rentAddressInput") refreshRentDupWarning();
    });
    document.addEventListener("click", (e) => {
      if (!e.target || !e.target.closest) return;
      if (e.target.closest("#monitoringModal")) setTimeout(refreshMonitoringDupWarning, 20);
      if (e.target.closest("#rentDiaryModal")) setTimeout(refreshRentDupWarning, 20);
      if (e.target.closest("#dormDiaryModal")) setTimeout(refreshDormDupWarning, 20);
      if (e.target.closest("#sessionDiaryModal")) setTimeout(refreshSessionDupWarning, 20);
      if (e.target.closest("#specialDiaryModal")) setTimeout(refreshSpecialDupWarning, 20);
      if (e.target.closest("#pmStudentSelectWrap")) setTimeout(refreshParentsDupWarning, 20);
    });
  }

  installDiaryDuplicateGuardHooks();
  if (getMe()) {
    stampParentMeetingCardIds();
    refreshParentsDupWarning();
  }
  })();
