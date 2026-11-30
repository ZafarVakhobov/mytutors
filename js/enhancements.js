// ==================== MYTUTORS ENHANCEMENTS MODULE (js/enhancements.js) ====================
// Подключается в index.html сразу после <script src="js/app.js"></script>
// Все новые функции и UI-улучшения выносятся сюда, чтобы не перегружать js/app.js

(function initPortalEnhancementsPack() {
  if (window.__portalEnhancementsLoaded) return;
  window.__portalEnhancementsLoaded = true;

  // ---------- 1. СТИЛИ (STICKY THEAD, SHIMMER-СКЕЛЕТОНЫ, DATA HEALTH, ПАСПОРТ, QR, EMPTY STATES) ----------
  function ensureEnhancementsStyles() {
    if (document.getElementById("portalEnhancementsStyles")) return;
    const style = document.createElement("style");
    style.id = "portalEnhancementsStyles";
    style.textContent = `
      /* Закреплённая шапка таблиц (sticky thead) */
      .table-responsive {
        max-height: 68vh;
        overflow: auto;
        border-radius: 12px;
      }
      .data-table {
        border-collapse: separate;
        border-spacing: 0;
      }
      .data-table thead th {
        position: sticky;
        top: 0;
        z-index: 6;
        background: var(--surface);
        box-shadow: inset 0 -1px 0 var(--border);
      }
      /* Компактная высота таблицы KPI-рейтинга тюторов (строго 6 строк + шапка) */
      #tutorKpiRatingContainer .table-responsive {
        max-height: 344px;
        scrollbar-width: thin;
      }

      /* Шкала заполненности базы (Data Health) */
      .data-health-bar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex-wrap: wrap;
        gap: 12px;
        padding: 12px 16px;
        margin-bottom: 14px;
        background: var(--surface);
        border: 1px solid var(--border);
        border-radius: 16px;
      }
      .data-health-left {
        display: flex;
        align-items: center;
        gap: 12px;
        min-width: 240px;
        flex: 1;
      }
      .data-health-pct {
        font-size: 16px;
        font-weight: 800;
        color: var(--text);
        white-space: nowrap;
      }
      .data-health-track {
        flex: 1;
        max-width: 220px;
        height: 8px;
        background: var(--surface-alt);
        border-radius: 999px;
        overflow: hidden;
        border: 1px solid var(--border);
      }
      .data-health-fill {
        height: 100%;
        border-radius: 999px;
        transition: width 0.35s ease;
      }
      .data-health-chips {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 6px;
      }
      .dh-chip {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 5px 11px;
        border-radius: 999px;
        border: 1px solid var(--border);
        background: var(--surface-alt);
        color: var(--text-muted);
        font-family: inherit;
        font-size: 12px;
        font-weight: 600;
        cursor: pointer;
        transition: all 0.15s ease;
      }
      .dh-chip:hover {
        border-color: var(--accent);
        color: var(--text);
      }
      .dh-chip.active {
        background: rgba(255, 107, 61, 0.14);
        border-color: var(--accent);
        color: var(--accent);
      }
      .dh-chip-cnt {
        padding: 1px 6px;
        border-radius: 999px;
        background: rgba(239, 68, 68, 0.12);
        color: #ef4444;
        font-size: 11px;
        font-weight: 700;
      }
      .dh-chip.ok .dh-chip-cnt {
        background: rgba(16, 185, 129, 0.14);
        color: #10b981;
      }

      /* Паспорт группы */
      .gp-kpi-grid {
        display: grid;
        grid-template-columns: repeat(4, minmax(0, 1fr));
        gap: 10px;
        margin-bottom: 14px;
      }
      @media (max-width: 720px) {
        .gp-kpi-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
      }
      .gp-kpi-box {
        padding: 12px 14px;
        border-radius: 14px;
        background: var(--surface-alt);
        border: 1px solid var(--border);
      }
      .gp-kpi-val {
        font-size: 20px;
        font-weight: 800;
        margin-top: 3px;
        color: var(--text);
      }
      .gp-section {
        padding: 12px 14px;
        border-radius: 14px;
        background: var(--surface-alt);
        border: 1px solid var(--border);
        margin-bottom: 10px;
      }
      .gp-section-title {
        font-size: 11.5px;
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 0.04em;
        color: var(--text-muted);
        margin-bottom: 8px;
      }

      /* QR-коды комнат общежития */
      .qr-grid-sheet {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(175px, 1fr));
        gap: 12px;
      }
      .qr-room-card {
        display: flex;
        flex-direction: column;
        align-items: center;
        text-align: center;
        padding: 14px 12px;
        border-radius: 14px;
        background: var(--surface);
        border: 1px dashed var(--border);
      }
      .qr-room-svg-box {
        width: 132px;
        height: 132px;
        padding: 8px;
        background: #ffffff;
        border-radius: 10px;
        border: 1px solid #e5e7eb;
        display: flex;
        align-items: center;
        justify-content: center;
        margin: 8px 0;
      }
      .qr-room-svg-box svg {
        width: 100%;
        height: 100%;
        display: block;
      }

      /* Скелетоны загрузки при синхронизации с Google Drive */
      @keyframes shimmerWave {
        0% { background-position: -240% 0; }
        100% { background-position: 240% 0; }
      }
      .drive-sync-skeleton .kpi-value,
      .drive-sync-skeleton .kpi-sub,
      .drive-sync-skeleton .data-table tbody td {
        color: transparent !important;
        user-select: none;
        position: relative;
      }
      .drive-sync-skeleton .kpi-value::after,
      .drive-sync-skeleton .data-table tbody td::after {
        content: "";
        position: absolute;
        inset: 8px 10px;
        border-radius: 8px;
        background: linear-gradient(90deg, var(--surface-alt) 25%, rgba(148, 163, 184, 0.24) 50%, var(--surface-alt) 75%);
        background-size: 240% 100%;
        animation: shimmerWave 1.35s infinite linear;
        pointer-events: none;
      }
      .drive-sync-skeleton .kpi-value::after {
        inset: 4px 0;
        max-width: 90px;
      }
      .drive-sync-skeleton .data-table tbody td * {
        opacity: 0 !important;
      }


      /* Фикс панели фильтров и поиска во вкладке «Все студенты» (без наложения кнопок) */
      .st-all-toolbar {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 10px;
      }
      .st-search-group {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 8px;
        flex: 1 1 380px;
        min-width: 0;
      }
      .st-search-box {
        min-width: 210px;
        flex: 1 1 210px;
      }
      .st-leaders-filter-btn,
      .st-qalqon-filter-btn {
        flex-shrink: 0;
        white-space: nowrap;
      }
      .st-all-filters {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 8px;
        flex: 1 1 auto;
      }

      /* Выпадающий список «Скачать» в строках списка студентов */
      .st-dl-trigger {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        height: 32px;
        padding: 0 11px;
        border-radius: 10px;
        border: 1px solid var(--border);
        background: var(--surface-alt);
        color: var(--text);
        font-family: inherit;
        font-size: 12.5px;
        font-weight: 600;
        cursor: pointer;
        white-space: nowrap;
        transition: background 0.16s ease, border-color 0.16s ease, color 0.16s ease, box-shadow 0.16s ease;
      }
      .st-dl-trigger:hover,
      .st-dl-trigger.open {
        border-color: var(--accent);
        background: rgba(255, 107, 61, 0.08);
        color: var(--accent);
      }
      .st-dl-trigger .st-dl-chev {
        transition: transform 0.18s ease;
      }
      .st-dl-trigger.open .st-dl-chev {
        transform: rotate(180deg);
      }
      .st-dl-portal-menu {
        position: fixed;
        z-index: 1450;
        min-width: 235px;
        padding: 6px;
        border-radius: 14px;
        background: var(--surface);
        border: 1px solid var(--border);
        box-shadow: 0 14px 36px rgba(15, 23, 42, 0.16);
        display: flex;
        flex-direction: column;
        gap: 2px;
        animation: stDlPopIn 0.14s ease-out;
      }
      body.dark .st-dl-portal-menu {
        box-shadow: 0 16px 40px rgba(0, 0, 0, 0.45);
      }
      @keyframes stDlPopIn {
        from { opacity: 0; transform: translateY(-4px) scale(0.98); }
        to { opacity: 1; transform: translateY(0) scale(1); }
      }
      .st-dl-menu-item {
        display: flex;
        align-items: center;
        gap: 9px;
        width: 100%;
        padding: 9px 11px;
        border: none;
        border-radius: 10px;
        background: transparent;
        color: var(--text);
        font-family: inherit;
        font-size: 13px;
        font-weight: 600;
        text-align: left;
        cursor: pointer;
        transition: background 0.14s ease, color 0.14s ease;
      }
      .st-dl-menu-item:hover {
        background: var(--surface-alt);
        color: var(--accent);
      }

      /* Дисклеймер о шифровании и авторских правах над плавающей панелью языка/темы */
      #appShell:not(.hidden) {
        min-height: 100vh;
        display: flex;
        flex-direction: column;
      }
      #appShell > main.main-container {
        flex: 1 0 auto;
        width: 100%;
        padding-bottom: 24px;
      }
      .portal-legal-footer {
        width: 100%;
        max-width: 1460px;
        margin: 0 auto;
        padding: 12px 24px 28px;
        box-sizing: border-box;
      }
      .portal-legal-inner {
        width: 100%;
        max-width: none;
        padding-top: 14px;
        border-top: 1px solid var(--border);
        display: flex;
        flex-direction: column;
        gap: 7px;
      }
      .portal-legal-row {
        display: flex;
        align-items: flex-start;
        gap: 8px;
        font-size: 11.5px;
        line-height: 1.48;
        color: var(--text-muted);
      }
      .portal-legal-row svg {
        flex-shrink: 0;
        margin-top: 2px;
        opacity: 0.78;
      }
      .portal-legal-row.sec svg {
        color: #10b981;
        opacity: 0.95;
      }
      @media (max-width: 1780px) {
        .portal-legal-footer {
          padding: 14px 24px 78px;
        }
      }
      @media (max-width: 768px) {
        .portal-legal-footer {
          padding: 14px 16px 86px;
        }
      }


      /* ---------- 11. ДИНАМИЧНЫЙ ЛОГОТИП (HOVER OUTLINED -> FILLED, ДЕНЬ РОЖДЕНИЯ, НОВЫЙ ГОД) ---------- */
      .brand-logo {
        position: relative;
        transition: background-color 0.32s cubic-bezier(0.22, 1, 0.36, 1),
                    background 0.32s cubic-bezier(0.22, 1, 0.36, 1),
                    box-shadow 0.32s cubic-bezier(0.22, 1, 0.36, 1),
                    transform 0.28s cubic-bezier(0.22, 1, 0.36, 1) !important;
      }
      .topbar-brand:hover .brand-logo,
      .brand-logo:hover {
        background: #2563eb !important;
        background-color: #2563eb !important;
        box-shadow: 0 6px 18px rgba(37, 99, 235, 0.34);
        transform: translateY(-1px) scale(1.03);
      }
      .brand-logo .logo-svg-stack {
        position: relative;
        width: 20px;
        height: 20px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
      }
      .brand-logo:not(.sm) .logo-svg-stack {
        width: 26px;
        height: 26px;
      }
      .brand-logo .logo-svg-layer {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        transition: opacity 0.28s cubic-bezier(0.22, 1, 0.36, 1),
                    transform 0.28s cubic-bezier(0.22, 1, 0.36, 1);
      }
      .brand-logo .logo-svg-layer.is-outlined {
        opacity: 1;
        transform: scale(1);
      }
      .brand-logo .logo-svg-layer.is-filled {
        opacity: 0;
        transform: scale(0.88);
      }
      .topbar-brand:hover .brand-logo .logo-svg-layer.is-outlined,
      .brand-logo:hover .logo-svg-layer.is-outlined {
        opacity: 0;
        transform: scale(0.88);
      }
      .topbar-brand:hover .brand-logo .logo-svg-layer.is-filled,
      .brand-logo:hover .logo-svg-layer.is-filled {
        opacity: 1;
        transform: scale(1);
      }
      .brand-logo.logo-mode-birthday .logo-svg-layer.is-single-filled {
        opacity: 1;
        transform: scale(1);
      }
      .topbar-brand:hover .brand-logo.logo-mode-birthday .logo-svg-layer.is-single-filled,
      .brand-logo.logo-mode-birthday:hover .logo-svg-layer.is-single-filled {
        transform: scale(1.1) rotate(-6deg);
      }

      /* ---------- 12. ОБНОВЛЁННЫЕ ПЛАШКИ ЧАТОВ И СЧЁТЧИКИ НЕПРОЧИТАННЫХ ---------- */
      #chatTabsBar .chat-tab-pill.chat-type-pill {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 4px 8px 4px 10px;
      }
      .chat-type-icon {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
      }
      .chat-type-active-name {
        max-width: 92px;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        font-size: 12px;
        font-weight: 700;
      }
      /* Счётчик количества чат-комнат в стиле виджета Google Drive */
      .chat-room-cnt-pill {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-width: 22px;
        height: 20px;
        padding: 0 7px;
        border-radius: 999px;
        font-size: 11px;
        font-weight: 700;
        line-height: 1;
        background: var(--surface);
        color: var(--text);
        border: 1px solid var(--border);
        transition: all 0.16s ease;
      }
      .chat-tab-pill.chat-type-pill.active .chat-room-cnt-pill {
        background: rgba(255, 255, 255, 0.22);
        color: #ffffff;
        border-color: rgba(255, 255, 255, 0.35);
      }
      .chat-tab-pill.chat-type-pill.direct-pill:not(.active) .chat-room-cnt-pill {
        background: rgba(37, 99, 235, 0.1);
        color: #2563eb;
        border-color: rgba(37, 99, 235, 0.24);
      }
      .chat-tab-pill.chat-type-pill.group-pill:not(.active) .chat-room-cnt-pill {
        background: rgba(16, 185, 129, 0.12);
        color: #059669;
        border-color: rgba(16, 185, 129, 0.28);
      }
      body.dark .chat-tab-pill.chat-type-pill.direct-pill:not(.active) .chat-room-cnt-pill {
        background: rgba(59, 130, 246, 0.18);
        color: #60a5fa;
        border-color: rgba(59, 130, 246, 0.34);
      }
      body.dark .chat-tab-pill.chat-type-pill.group-pill:not(.active) .chat-room-cnt-pill {
        background: rgba(16, 185, 129, 0.18);
        color: #34d399;
        border-color: rgba(16, 185, 129, 0.34);
      }
      /* Плашка с количеством непрочитанных сообщений */
      .chat-unread-pill {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-width: 20px;
        height: 20px;
        padding: 0 6px;
        border-radius: 999px;
        background: var(--accent, #ff6b3d);
        color: #ffffff;
        font-size: 11px;
        font-weight: 800;
        line-height: 1;
        box-shadow: 0 2px 8px rgba(255, 107, 61, 0.35);
        flex-shrink: 0;
        cursor: help;
      }
      .chat-unread-pill.in-tab {
        min-width: 18px;
        height: 18px;
        padding: 0 5px;
        font-size: 10.5px;
        background: #ef4444;
        box-shadow: 0 2px 6px rgba(239, 68, 68, 0.35);
      }
      .chat-tab-pill.active .chat-unread-pill.in-tab {
        background: #ffffff;
        color: var(--accent, #ff6b3d);
        box-shadow: none;
      }
      .chat-dd-item-right {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        margin-left: auto;
        flex-shrink: 0;
      }


      /* ---------- 13. ОФОРМЛЕНИЕ TELEGRAM-ПОСТОВ (MARKDOWN, ЦИТАТЫ, ПЛАШКА ИСТОЧНИКА, КНОПКА WORD) ---------- */
      .tg-post-body-md {
        font-size: 14px;
        line-height: 1.58;
        color: var(--text);
        word-break: break-word;
      }
      .tg-post-body-md p {
        margin: 0 0 8px 0;
      }
      .tg-post-body-md p:last-child {
        margin-bottom: 0;
      }
      .tg-post-body-md strong {
        font-weight: 700;
      }
      .tg-post-body-md em {
        font-style: italic;
      }
      .tg-post-body-md code {
        font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
        font-size: 12.5px;
        padding: 1px 5px;
        border-radius: 5px;
        background: var(--surface-alt);
        border: 1px solid var(--border);
      }
      .tg-md-link {
        color: #0284c7;
        font-weight: 600;
        text-decoration: none;
        border-bottom: 1px solid rgba(2, 132, 199, 0.28);
        transition: color 0.15s ease, border-color 0.15s ease;
      }
      .tg-md-link:hover {
        color: #0369a1;
        border-bottom-color: #0369a1;
      }
      body.dark .tg-md-link {
        color: #38bdf8;
        border-bottom-color: rgba(56, 189, 248, 0.35);
      }
      .tg-md-quote {
        position: relative;
        margin: 10px 0;
        padding: 10px 30px 10px 14px;
        border-left: 3.5px solid #2AABEE;
        border-radius: 6px 12px 12px 6px;
        background: rgba(42, 171, 238, 0.08);
        color: var(--text);
        font-size: 13.5px;
        line-height: 1.55;
      }
      body.dark .tg-md-quote {
        background: rgba(42, 171, 238, 0.13);
        border-left-color: #38bdf8;
      }
      .tg-md-quote::after {
        content: "”";
        position: absolute;
        top: 4px;
        right: 10px;
        font-size: 22px;
        line-height: 1;
        font-weight: 800;
        color: rgba(42, 171, 238, 0.45);
        pointer-events: none;
      }
      .tg-md-quote p {
        margin: 0 0 5px 0;
      }
      .tg-md-quote p:last-child {
        margin-bottom: 0;
      }
      .btn-tg-docx {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 32px;
        height: 32px;
        border-radius: 10px;
        border: 1px solid rgba(37, 99, 235, 0.22);
        background: rgba(37, 99, 235, 0.08);
        cursor: pointer;
        transition: background 0.16s ease, border-color 0.16s ease, transform 0.15s ease;
      }
      .btn-tg-docx:hover:not(:disabled) {
        background: rgba(37, 99, 235, 0.16);
        border-color: rgba(37, 99, 235, 0.42);
        transform: translateY(-1px);
      }
      .btn-tg-docx:disabled {
        opacity: 0.5;
        cursor: wait;
      }

      /* Оформленные пустые состояния (Empty States) */
      .empty-state-rich {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        text-align: center;
        padding: 40px 20px;
        background: var(--surface);
        border: 1px dashed var(--border);
        border-radius: var(--radius-lg, 18px);
        gap: 10px;
      }
      .empty-state-icon {
        width: 48px;
        height: 48px;
        border-radius: 14px;
        background: var(--surface-alt);
        border: 1px solid var(--border);
        color: var(--accent);
        display: inline-flex;
        align-items: center;
        justify-content: center;
      }
      .empty-state-title {
        font-size: 15px;
        font-weight: 700;
        color: var(--text);
      }
      .empty-state-desc {
        font-size: 13px;
        color: var(--text-muted);
        max-width: 420px;
        line-height: 1.45;
      }
      .empty-state-actions {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        flex-wrap: wrap;
        margin-top: 4px;
      }
    `;
    document.head.appendChild(style);
  }

  // ---------- 2. ОФОРМЛЕННЫЕ ПУСТЫЕ СОСТОЯНИЯ (EMPTY STATES) ----------
  const EMPTY_ICONS = {
    search: `<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M10 10m-7 0a7 7 0 1 0 14 0a7 7 0 1 0 -14 0"/><path d="M21 21l-6 -6"/></svg>`,
    diary: `<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M6 4h11a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-11a1 1 0 0 1 -1 -1v-14a1 1 0 0 1 1 -1m3 0v18"/><path d="M13 8l2 0"/><path d="M13 12l2 0"/></svg>`,
    users: `<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M9 7m-4 0a4 4 0 1 0 8 0a4 4 0 1 0 -8 0"/><path d="M3 21v-2a4 4 0 0 1 4 -4h4a4 4 0 0 1 4 4v2"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/><path d="M21 21v-2a4 4 0 0 0 -3 -3.85"/></svg>`
  };

  window.renderEmptyStateHtml = function({ icon = "search", title = "", desc = "", actionHtml = "" } = {}) {
    return `
      <div class="empty-state-rich">
        <div class="empty-state-icon">${EMPTY_ICONS[icon] || EMPTY_ICONS.search}</div>
        ${title ? `<div class="empty-state-title">${title}</div>` : ""}
        ${desc ? `<div class="empty-state-desc">${desc}</div>` : ""}
        ${actionHtml ? `<div class="empty-state-actions">${actionHtml}</div>` : ""}
      </div>
    `;
  };

  function upgradePlainEmptyStates() {
    document.querySelectorAll(".empty-state:not([data-upgraded='1'])").forEach(el => {
      const txt = (el.textContent || "").trim();
      if (!txt) return;
      el.setAttribute("data-upgraded", "1");
      const inDiaries = !!el.closest("#diariesContentArea");
      const inStudents = !!el.closest("#studentsContentArea");
      let actionHtml = "";
      if (inStudents && activeStudentSubtab === "all") {
        actionHtml = `<button type="button" class="btn-export sm" onclick="resetStudentListFilters()">${t("Сбросить фильтры", "Filtrlarni tozalaş")}</button>`;
        if (canEditStudent(null)) {
          actionHtml += `<button type="button" class="btn-orange sm" onclick="openStudentModal()">+ ${t("Добавить студента", "Talaba qöşiş")}</button>`;
        }
      } else if (inDiaries) {
        if (activeDiarySubtab === "monitoring") {
          actionHtml = `<button type="button" class="btn-orange sm" onclick="openMonitoringModal()">+ ${t("Добавить первую запись", "Birinçi qaydni qöşiş")}</button>`;
        } else if (activeDiarySubtab === "dorm") {
          actionHtml = `<button type="button" class="btn-orange sm" onclick="openDormLogModal()">+ ${t("Зафиксировать проверку", "Tekşiruvni qayd etiş")}</button>`;
        } else if (activeDiarySubtab === "rent") {
          actionHtml = `<button type="button" class="btn-orange sm" onclick="openRentLogModal()">+ ${t("Зафиксировать проверку", "Tekşiruvni qayd etiş")}</button>`;
        }
      }
      el.outerHTML = renderEmptyStateHtml({
        icon: inDiaries ? "diary" : (inStudents ? "users" : "search"),
        title: t("Записей не найдено", "Yozuvlar topilmadi"),
        desc: txt,
        actionHtml
      });
    });
  }

  // ---------- 3. ШКАЛА ЗАПОЛНЕННОСТИ БАЗЫ (DATA HEALTH) ----------
  function hasParentContacts(s) {
    return Array.isArray(s.family) && s.family.some(m => m && (String(m.phone || "").trim() || String(m.name || "").trim()));
  }
  function hasHousingAddress(s) {
    if (s.housingType === "dorm") return Boolean(String(s.room || "").trim());
    return Boolean(String(s.address || "").trim());
  }
  function isStudentCardComplete(s) {
    return Boolean(s.photo) && Boolean(s.birthDate) && hasParentContacts(s) && hasHousingAddress(s) && getMissingStudentTextFields(s).length === 0;
  }

  window.toggleStudentDataGapFilter = function(gapKey) {
    studentListFilters.dataGap = (studentListFilters.dataGap === gapKey) ? "all" : gapKey;
    paginationState.students = 1;
    renderDataHealthBar();
    renderStudentsAllTable();
  };

  window.renderDataHealthBar = function() {
    const toolbar = document.getElementById("studentsAllToolbar");
    if (!toolbar) return;
    let host = document.getElementById("studentsDataHealthHost");
    if (!host) {
      host = document.createElement("div");
      host.id = "studentsDataHealthHost";
      toolbar.parentNode.insertBefore(host, toolbar);
    }

    const students = getRoleScopedStudents();
    const total = students.length;
    if (!total) {
      host.innerHTML = "";
      return;
    }

    const completeCnt = students.filter(isStudentCardComplete).length;
    const pct = Math.round((completeCnt / total) * 100);
    const noPhoto = students.filter(s => !s.photo).length;
    const noBirth = students.filter(s => !s.birthDate).length;
    const noParents = students.filter(s => !hasParentContacts(s)).length;
    const noAddr = students.filter(s => !hasHousingAddress(s)).length;
    const fillColor = pct >= 85 ? "#10b981" : (pct >= 60 ? "#f59e0b" : "#ef4444");
    const curGap = studentListFilters.dataGap || "all";

    const chip = (key, label, cnt) => `
      <button type="button" class="dh-chip ${curGap === key ? 'active' : ''} ${cnt === 0 ? 'ok' : ''}" onclick="toggleStudentDataGapFilter('${key}')">
        <span>${label}</span>
        <span class="dh-chip-cnt">${cnt}</span>
      </button>
    `;

    host.innerHTML = `
      <div class="data-health-bar">
        <div class="data-health-left">
          <div class="data-health-pct">${pct}%</div>
          <div class="data-health-track"><div class="data-health-fill" style="width:${pct}%; background:${fillColor};"></div></div>
          <span class="st-meta">${t("анкет заполнено полностью", "anketalar töliq töldirilgan")} (${completeCnt}/${total})</span>
        </div>
        <div class="data-health-chips">
          ${chip("no_photo", t("Без фото", "Rasmsiz"), noPhoto)}
          ${chip("no_birth", t("Без даты рождения", "Tuğilgan sanasiz"), noBirth)}
          ${chip("no_parents", t("Без контактов родителей", "Ota-ona kontaktisiz"), noParents)}
          ${chip("no_address", t("Без адреса", "Manzilsiz"), noAddr)}
        </div>
      </div>
    `;
  };

  const _origGetFilteredSt = window.getFilteredStudentsForTable;
  window.getFilteredStudentsForTable = function() {
    let list = _origGetFilteredSt.apply(this, arguments);
    const gap = studentListFilters.dataGap || "all";
    if (gap === "no_photo") list = list.filter(s => !s.photo);
    else if (gap === "no_birth") list = list.filter(s => !s.birthDate);
    else if (gap === "no_parents") list = list.filter(s => !hasParentContacts(s));
    else if (gap === "no_address") list = list.filter(s => !hasHousingAddress(s));
    return list;
  };

  const _origRenderStTable = window.renderStudentsAllTable;
  window.renderStudentsAllTable = function() {
    _origRenderStTable.apply(this, arguments);
    const resetBtn = document.getElementById("stFilterResetBtn");
    if (resetBtn && studentListFilters.dataGap && studentListFilters.dataGap !== "all") {
      resetBtn.classList.remove("hidden");
    }
    transformStudentRowActionsToDropdown();
    upgradePlainEmptyStates();
  };

  const _origResetStFilters = window.resetStudentListFilters;
  window.resetStudentListFilters = function() {
    studentListFilters.dataGap = "all";
    _origResetStFilters.apply(this, arguments);
    renderDataHealthBar();
  };

  // ---------- 4. ПАСПОРТ ГРУППЫ (МОДАЛКА + DOCX) ----------
  let _activePassportGroup = "";

  function getAvailablePassportGroups() {
    const set = new Set();
    getRoleScopedStudents().forEach(s => { if (s.group) set.add(s.group); });
    return [...set].sort((a, b) => a.localeCompare(b));
  }

  function buildGroupPassportData(groupName) {
    const students = getRoleScopedStudents().filter(s => s.group === groupName);
    const males = students.filter(s => s.gender !== "Ж").length;
    const females = students.filter(s => s.gender === "Ж").length;
    const leader = students.find(s => s.isLeader);
    const qalqon = students.filter(s => s.isQalqon);
    const dorm = students.filter(s => s.housingType === "dorm");
    const rent = students.filter(s => s.housingType === "rent");
    const rel = students.filter(s => s.housingType === "relatives");
    const own = students.filter(s => s.housingType === "own");
    const social = students.filter(s => Array.isArray(s.social) && s.social.length > 0);
    const employed = students.filter(s => s.employed === true);
    const volunteers = students.filter(s => getStudentVolunteers(s).length > 0);
    const stIds = new Set(students.map(s => s.id));
    const debtors = collectDebtorsRecords().filter(d => stIds.has(d.studentId) || d.group === groupName);
    const activeMon = (appState.monitoring || []).filter(m => m.status === "active" && stIds.has(m.studentId));
    const tutors = [...new Set(students.map(s => s.tutorId).filter(Boolean))]
      .map(id => (appState.users || []).find(u => u.id === id)?.name)
      .filter(Boolean);
    const courses = [...new Set(students.map(s => s.course).filter(Boolean))];
    return {
      groupName, students, males, females, leader, qalqon,
      dorm, rent, rel, own, social, employed, volunteers,
      debtors, activeMon, tutors, courses
    };
  }

  function ensureGroupPassportModal() {
    let modal = document.getElementById("groupPassportModal");
    if (modal) return modal;
    modal = document.createElement("div");
    modal.id = "groupPassportModal";
    modal.className = "modal-backdrop hidden";
    modal.style.zIndex = "1380";
    modal.innerHTML = `
      <div class="modal-box lg">
        <div class="modal-head">
          <div style="display:flex; align-items:center; gap:12px; flex-wrap:wrap;">
            <h3 class="modal-title" id="gpModalTitle">${t("Паспорт группы", "Guruh pasporti")}</h3>
            <div class="custom-select" id="gpGroupSelectWrap" style="min-width:160px;"></div>
          </div>
          <button type="button" class="icon-circle-btn sm" onclick="closeModal('groupPassportModal')">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6l-12 12"/><path d="M6 6l12 12"/></svg>
          </button>
        </div>
        <div class="modal-body" id="gpModalBody"></div>
        <div class="modal-foot">
          <button type="button" class="btn-export" onclick="closeModal('groupPassportModal')">${t("Закрыть", "Yopiş")}</button>
          <button type="button" class="btn-blue" onclick="exportGroupPassportDocx()">
            ${getBrandIconSvg("word", 16, 16)}
            <span>${t("Скачать паспорт (DOCX)", "Pasportni yuklab oliş (DOCX)")}</span>
          </button>
        </div>
      </div>
    `;
    document.body.appendChild(modal);
    return modal;
  }

  window.openGroupPassportModal = function(preferredGroup = "") {
    const groups = getAvailablePassportGroups();
    if (!groups.length) {
      showToast(t("Нет групп со студентами", "Talabali guruhlar topilmadi"));
      return;
    }
    const picked = preferredGroup || (studentListFilters.group !== "all" ? studentListFilters.group : groups[0]);
    _activePassportGroup = groups.includes(picked) ? picked : groups[0];
    const modal = ensureGroupPassportModal();

    const opts = groups.map(g => ({ value: g, label: g }));
    const onGrpChange = (val) => {
      _activePassportGroup = val;
      renderCustomSelect("gpGroupSelectWrap", opts, val, onGrpChange);
      renderGroupPassportBody(val);
    };
    renderCustomSelect("gpGroupSelectWrap", opts, _activePassportGroup, onGrpChange);
    renderGroupPassportBody(_activePassportGroup);
    modal.classList.remove("hidden");
  };

  function renderGroupPassportBody(groupName) {
    const body = document.getElementById("gpModalBody");
    if (!body) return;
    const d = buildGroupPassportData(groupName);
    const totalDebt = d.debtors.reduce((acc, x) => acc + (Number(x.amount) || 0), 0);

    body.innerHTML = `
      <div class="st-meta mb-12">
        ${t("Курс", "Kurs")}: <strong>${d.courses.join(", ") || "—"}</strong> •
        ${t("Тютор", "Tyutor")}: <strong>${d.tutors.join(", ") || "—"}</strong>
      </div>
      <div class="gp-kpi-grid">
        <div class="gp-kpi-box">
          <div class="st-meta">${t("Всего студентов", "Jami talabalar")}</div>
          <div class="gp-kpi-val">${d.students.length}</div>
          <div class="st-meta">${t("М", "E")}: ${d.males} • ${t("Ж", "A")}: ${d.females}</div>
        </div>
        <div class="gp-kpi-box">
          <div class="st-meta">${t("Трудоустроены", "Iş bilan band")}</div>
          <div class="gp-kpi-val">${d.employed.length}</div>
          <div class="st-meta">${d.students.length ? Math.round((d.employed.length / d.students.length) * 100) : 0}%</div>
        </div>
        <div class="gp-kpi-box">
          <div class="st-meta">${t("Соцреестр / Мониторинг", "Ijtimoiy / Monitoring")}</div>
          <div class="gp-kpi-val">${d.social.length} / ${d.activeMon.length}</div>
          <div class="st-meta">${t("Волонтёры", "Volontyorlar")}: ${d.volunteers.length}</div>
        </div>
        <div class="gp-kpi-box">
          <div class="st-meta">${t("Должники", "Qarzdorlar")}</div>
          <div class="gp-kpi-val" style="color:${d.debtors.length ? '#ef4444' : '#10b981'};">${d.debtors.length}</div>
          <div class="st-meta">${totalDebt ? formatSalaryUZS(totalDebt) : t("Без долгов", "Qarz yöq")}</div>
        </div>
      </div>

      <div class="gp-section">
        <div class="gp-section-title">${t("Актив группы", "Guruh faollari")}</div>
        <div><strong>${t("Староста", "Guruh sardori")}:</strong> ${d.leader ? `${d.leader.name} (${d.leader.phone || "—"})` : t("Не назначен", "Tayinlanmagan")}</div>
        <div class="mt-6"><strong>Qalqon (${d.qalqon.length}):</strong> ${d.qalqon.length ? d.qalqon.map(s => s.name).join(", ") : "—"}</div>
      </div>

      <div class="gp-section">
        <div class="gp-section-title">${t("Распределение по жилью", "Turar joy böyiça taqsimot")}</div>
        <div class="checkbox-chips">
          <span class="badge-pill">${t("Общежитие", "Yotoqxona")}: ${d.dorm.length}</span>
          <span class="badge-pill rent">${t("Съемная кв.", "Ijara xonadon")}: ${d.rent.length}</span>
          <span class="badge-pill rel">${t("У родственников", "Qarindoşinikida")}: ${d.rel.length}</span>
          <span class="badge-pill house">${t("Свой дом", "Öz uyi")}: ${d.own.length}</span>
        </div>
      </div>

      <div class="gp-section">
        <div class="gp-section-title">${t("Социальный реестр", "Ijtimoiy reestr")} (${d.social.length})</div>
        <div>${d.social.length ? d.social.map(s => `• ${s.name} — ${(s.social || []).map(c => getLabelFromDict(SOCIAL_CATEGORIES, c)).join(", ")}`).join("<br/>") : "—"}</div>
      </div>

      <div class="gp-section">
        <div class="gp-section-title">${t("Должники и активный мониторинг", "Qarzdorlar va faol monitoring")}</div>
        <div><strong>${t("Должники", "Qarzdorlar")}:</strong> ${d.debtors.length ? d.debtors.map(x => `${x.studentName} (${formatSalaryUZS(x.amount)})`).join("; ") : t("Нет", "Yöq")}</div>
        <div class="mt-6"><strong>${t("На мониторинге", "Monitoringda")}:</strong> ${d.activeMon.length ? d.activeMon.map(m => `${m.studentName} — ${getLabelFromDict(MONITORING_CATEGORIES, m.category)}`).join("; ") : t("Нет", "Yöq")}</div>
      </div>
    `;
  }

  window.exportGroupPassportDocx = function() {
    if (!_activePassportGroup) return;
    const d = buildGroupPassportData(_activePassportGroup);
    const todayStr = new Date().toLocaleDateString("ru-RU");
    const parts = [];
    parts.push(docxPara(docxRun(`${t("ПАСПОРТ УЧЕБНОЙ ГРУППЫ", "ÖQUV GURUHI PASPORTI")} ${d.groupName}`, { bold: true, sz: 30 }), { align: "center", after: 80 }));
    parts.push(docxPara(docxRun(`${t("По состоянию на", "Sana")}: ${todayStr} | ${t("Курс", "Kurs")}: ${d.courses.join(", ") || "—"} | ${t("Тютор", "Tyutor")}: ${d.tutors.join(", ") || "—"}`, { sz: 22, color: "555555" }), { align: "center", after: 180 }));

    const addLine = (label, val) => parts.push(docxPara(docxRun(`${label}: `, { bold: true, sz: 24 }) + docxRun(String(val || "—"), { sz: 24 }), { after: 80 }));
    addLine(t("Численность группы", "Talabalar soni"), `${d.students.length} (${t("Муж.", "Erkak")}: ${d.males}, ${t("Жен.", "Ayol")}: ${d.females})`);
    addLine(t("Староста группы", "Guruh sardori"), d.leader ? `${d.leader.name} (${d.leader.phone || "—"})` : t("Не назначен", "Tayinlanmagan"));
    addLine(t("Участники Qalqon", "Qalqon a’zolari"), d.qalqon.length ? d.qalqon.map(s => s.name).join(", ") : "0");
    addLine(t("Распределение по жилью", "Turar joy"), `${t("Общежитие", "Yotoqxona")}: ${d.dorm.length}; ${t("Аренда", "Ijara")}: ${d.rent.length}; ${t("У родственников", "Qarindoşinikida")}: ${d.rel.length}; ${t("Свой дом", "Öz uyi")}: ${d.own.length}`);
    addLine(t("Трудоустроенные", "Iş bilan band"), d.employed.length ? `${d.employed.length} (${d.employed.map(s => `${s.name}${s.empOrg ? ` — ${s.empOrg}` : ""}`).join("; ")})` : "0");
    addLine(t("Социальный реестр", "Ijtimoiy reestr"), d.social.length ? d.social.map(s => `${s.name} (${(s.social || []).map(c => getLabelFromDict(SOCIAL_CATEGORIES, c)).join(", ")})`).join("; ") : t("Нет", "Yöq"));
    addLine(t("Волонтёры", "Volontyorlar"), d.volunteers.length ? d.volunteers.map(s => s.name).join(", ") : "0");
    addLine(t("Должники", "Qarzdorlar"), d.debtors.length ? d.debtors.map(x => `${x.studentName} — ${formatSalaryUZS(x.amount)}`).join("; ") : t("Нет", "Yöq"));
    addLine(t("Активный мониторинг", "Faol monitoring"), d.activeMon.length ? d.activeMon.map(m => `${m.studentName} (${getLabelFromDict(MONITORING_CATEGORIES, m.category)})`).join("; ") : t("Нет", "Yöq"));

    const blob = buildSimpleTemplateDocxBlob(parts.join(""));
    triggerDownload(URL.createObjectURL(blob), `Passport_${d.groupName}_${new Date().toISOString().slice(0, 10)}.docx`);
    showToast(t("Паспорт группы выгружен в DOCX", "Guruh pasporti DOCX formatida yuklab olindi"));
  };

  // ---------- 5. АВТОНОМНЫЙ ГЕНЕРАТОР QR-КОДОВ КОМНАТ ОБЩЕЖИТИЯ (ISO 18004, V1–V6, ECC-L) ----------
  const QR_VER_L = [
    null,
    [21, 19, 7, 1, []],
    [25, 34, 10, 1, [6, 18]],
    [29, 55, 15, 1, [6, 22]],
    [33, 80, 20, 1, [6, 26]],
    [37, 108, 26, 1, [6, 30]],
    [41, 136, 18, 2, [6, 34]]
  ];
  const QR_FORMAT_L_MASK0 = 0x77c4;

  function qrGfMul(x, y) {
    let r = 0;
    while (y) {
      if (y & 1) r ^= x;
      x <<= 1;
      if (x & 0x100) x ^= 0x11d;
      y >>= 1;
    }
    return r;
  }

  function qrRsEc(data, ecLen) {
    let gen = [1], root = 1;
    for (let d = 0; d < ecLen; d++) {
      const nxt = new Array(gen.length + 1).fill(0);
      for (let i = 0; i < gen.length; i++) {
        nxt[i] ^= gen[i];
        nxt[i + 1] ^= qrGfMul(gen[i], root);
      }
      gen = nxt;
      root = qrGfMul(root, 2);
    }
    const rem = data.concat(new Array(ecLen).fill(0));
    for (let i = 0; i < data.length; i++) {
      const coef = rem[i];
      if (coef !== 0) {
        for (let j = 0; j < gen.length; j++) rem[i + j] ^= qrGfMul(gen[j], coef);
      }
    }
    return rem.slice(data.length);
  }

  function buildQrSvg(text) {
    const raw = Array.from(new TextEncoder().encode(String(text || "")));
    let ver = 0;
    for (let v = 1; v <= 6; v++) {
      if (raw.length <= QR_VER_L[v][1] - 2) { ver = v; break; }
    }
    if (!ver) return "";
    const [size, totalDataCw, ecPerBlk, numBlks, alignPos] = QR_VER_L[ver];

    const bits = [];
    const pushBits = (val, n) => { for (let i = n - 1; i >= 0; i--) bits.push((val >> i) & 1); };
    pushBits(0b0100, 4);
    pushBits(raw.length, 8);
    raw.forEach(b => pushBits(b, 8));
    pushBits(0, Math.min(4, totalDataCw * 8 - bits.length));
    while (bits.length % 8 !== 0) bits.push(0);

    const dataCw = [];
    for (let i = 0; i < bits.length; i += 8) {
      let b = 0;
      for (let j = 0; j < 8; j++) b = (b << 1) | bits[i + j];
      dataCw.push(b);
    }
    const pad = [0xec, 0x11];
    for (let p = 0; dataCw.length < totalDataCw; p++) dataCw.push(pad[p & 1]);

    const blkLen = totalDataCw / numBlks;
    const dBlks = [], eBlks = [];
    for (let b = 0; b < numBlks; b++) {
      const blk = dataCw.slice(b * blkLen, (b + 1) * blkLen);
      dBlks.push(blk);
      eBlks.push(qrRsEc(blk, ecPerBlk));
    }
    const finalCw = [];
    for (let i = 0; i < blkLen; i++) for (let b = 0; b < numBlks; b++) finalCw.push(dBlks[b][i]);
    for (let i = 0; i < ecPerBlk; i++) for (let b = 0; b < numBlks; b++) finalCw.push(eBlks[b][i]);

    const mat = Array.from({ length: size }, () => new Uint8Array(size));
    const isFunc = Array.from({ length: size }, () => new Uint8Array(size));
    const setF = (r, c, v) => { mat[r][c] = v ? 1 : 0; isFunc[r][c] = 1; };
    const finder = (r0, c0) => {
      for (let dr = -1; dr <= 7; dr++) for (let dc = -1; dc <= 7; dc++) {
        const r = r0 + dr, c = c0 + dc;
        if (r >= 0 && r < size && c >= 0 && c < size) {
          const d = Math.max(Math.abs(dr - 3), Math.abs(dc - 3));
          setF(r, c, d !== 2 && d !== 4);
        }
      }
    };
    finder(0, 0); finder(0, size - 7); finder(size - 7, 0);
    alignPos.forEach(r0 => alignPos.forEach(c0 => {
      if ((r0 === 6 && c0 === 6) || (r0 === 6 && c0 === size - 7) || (r0 === size - 7 && c0 === 6)) return;
      for (let dr = -2; dr <= 2; dr++) for (let dc = -2; dc <= 2; dc++) {
        setF(r0 + dr, c0 + dc, Math.max(Math.abs(dr), Math.abs(dc)) !== 1);
      }
    }));
    for (let i = 8; i < size - 8; i++) { setF(6, i, i % 2 === 0); setF(i, 6, i % 2 === 0); }
    setF(size - 8, 8, 1);
    for (let i = 0; i < 9; i++) if (i !== 6) { isFunc[8][i] = 1; isFunc[i][8] = 1; }
    for (let i = 0; i < 8; i++) { isFunc[8][size - 1 - i] = 1; isFunc[size - 1 - i][8] = 1; }

    const allBits = [];
    finalCw.forEach(cw => { for (let i = 7; i >= 0; i--) allBits.push((cw >> i) & 1); });
    let bi = 0, up = true;
    for (let col = size - 1; col > 0; col -= 2) {
      if (col === 6) col--;
      for (let k = 0; k < size; k++) {
        const r = up ? (size - 1 - k) : k;
        for (const dc of [0, -1]) {
          const c = col + dc;
          if (!isFunc[r][c]) mat[r][c] = bi < allBits.length ? allBits[bi++] : 0;
        }
      }
      up = !up;
    }
    for (let r = 0; r < size; r++) for (let c = 0; c < size; c++) {
      if (!isFunc[r][c] && ((r + c) % 2 === 0)) mat[r][c] ^= 1;
    }
    const fmt = QR_FORMAT_L_MASK0;
    for (let i = 0; i < 6; i++) mat[8][i] = (fmt >> (14 - i)) & 1;
    mat[8][7] = (fmt >> 8) & 1; mat[8][8] = (fmt >> 7) & 1; mat[7][8] = (fmt >> 6) & 1;
    for (let i = 0; i < 6; i++) mat[5 - i][8] = (fmt >> (5 - i)) & 1;
    for (let i = 0; i < 8; i++) mat[8][size - 1 - i] = (fmt >> i) & 1;
    for (let i = 0; i < 7; i++) mat[size - 7 + i][8] = (fmt >> (14 - i)) & 1;

    const q = 4, vb = size + q * 2;
    let dPath = "";
    for (let r = 0; r < size; r++) for (let c = 0; c < size; c++) {
      if (mat[r][c]) dPath += `M${c + q},${r + q}h1v1h-1z`;
    }
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${vb} ${vb}" shape-rendering="crispEdges"><rect width="${vb}" height="${vb}" fill="#fff"/><path d="${dPath}" fill="#111827"/></svg>`;
  }

  window.openDormQrCodesModal = function() {
    const dormStudents = getRoleScopedStudents().filter(s => s.housingType === "dorm" && String(s.room || "").trim());
    const rooms = [...new Set(dormStudents.map(s => String(s.room).trim()))].sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
    if (!rooms.length) {
      showToast(t("Нет комнат общежития для генерации QR", "QR yaratish uçun yotoqxona xonalari topilmadi"));
      return;
    }
    let modal = document.getElementById("dormQrSheetModal");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "dormQrSheetModal";
      modal.className = "modal-backdrop hidden";
      modal.style.zIndex = "1385";
      modal.innerHTML = `
        <div class="modal-box lg">
          <div class="modal-head">
            <h3 class="modal-title">${t("QR-коды комнат общежития", "Yotoqxona xonalari QR-kodlari")}</h3>
            <button type="button" class="icon-circle-btn sm" onclick="closeModal('dormQrSheetModal')">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6l-12 12"/><path d="M6 6l12 12"/></svg>
            </button>
          </div>
          <div class="modal-body">
            <p class="card-sub mb-12">${t("Отсканируйте QR-код камерой телефона — откроется сразу дневник выбранной комнаты.", "QR-kodni telefon kamerasi bilan skanerlang — tanlangan xona kundaligi darhol oçiladi.")}</p>
            <div class="qr-grid-sheet" id="dormQrGridSheet"></div>
          </div>
          <div class="modal-foot">
            <button type="button" class="btn-export" onclick="closeModal('dormQrSheetModal')">${t("Закрыть", "Yopiş")}</button>
            <button type="button" class="btn-orange" onclick="printDormQrSheet()">${t("Печать листа A4 / PDF", "A4 varaq çop etiş / PDF")}</button>
          </div>
        </div>
      `;
      document.body.appendChild(modal);
    }

    const baseUrl = `${window.location.origin}${window.location.pathname}`;
    document.getElementById("dormQrGridSheet").innerHTML = rooms.map(r => {
      const url = `${baseUrl}?dormRoom=${encodeURIComponent(r)}`;
      const cnt = dormStudents.filter(s => String(s.room).trim() === r).length;
      return `
        <div class="qr-room-card">
          <div style="font-weight:800; font-size:15px;">${t("Комната №", "Xona №")} ${r}</div>
          <div class="qr-room-svg-box">${buildQrSvg(url)}</div>
          <div class="st-meta">${t("Жильцов", "Xonadoşlar")}: ${cnt}</div>
        </div>
      `;
    }).join("");
    modal.classList.remove("hidden");
  };

  window.printDormQrSheet = function() {
    const gridHtml = document.getElementById("dormQrGridSheet")?.innerHTML || "";
    const w = window.open("", "_blank");
    if (!w) return;
    w.document.write(`<!doctype html><html><head><meta charset="utf-8"><title>QR — MyTutors</title><style>
      body{font-family:system-ui,sans-serif;padding:16px;color:#111}
      .grid{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}
      .qr-room-card{border:1px dashed #94a3b8;border-radius:10px;padding:12px;text-align:center;break-inside:avoid}
      .qr-room-svg-box{width:140px;height:140px;margin:8px auto}
      .qr-room-svg-box svg{width:100%;height:100%}
      .st-meta{font-size:12px;color:#475569}
    </style></head><body><div class="grid">${gridHtml}</div><script>window.onload=()=>window.print();<\/script></body></html>`);
    w.document.close();
  };

  const _qrRoomParam = new URLSearchParams(window.location.search).get("dormRoom");
  if (_qrRoomParam) window._pendingQrDormRoom = _qrRoomParam.trim();

  function tryOpenPendingQrRoom() {
    if (!window._pendingQrDormRoom || !currentUser) return;
    const roomNum = window._pendingQrDormRoom;
    window._pendingQrDormRoom = null;
    try {
      const cleanUrl = `${window.location.origin}${window.location.pathname}`;
      window.history.replaceState({}, "", cleanUrl);
    } catch (_) {}

    activeDiarySubtab = "dorm";
    dormListFilters = { search: "", tutors: [], rooms: [roomNum], categories: [], dateFrom: "", dateTo: "" };
    switchTab("diaries");
    setTimeout(() => {
      const match = (appState.dormLogs || []).find(d => String(d.room || "").trim() === roomNum);
      if (match && typeof expandDiaryCardById === "function") {
        expandDiaryCardById(match.id);
      } else if (typeof openDormRoomDetailModal === "function") {
        openDormRoomDetailModal(roomNum);
      }
    }, 150);
  }

  const _origChess = window.renderDormChessboardHtml;
  window.renderDormChessboardHtml = function(list) {
    const html = _origChess.apply(this, arguments);
    const qrBtn = `<button type="button" class="btn-export sm" style="margin-left:auto;" onclick="openDormQrCodesModal()">
      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4m0 1a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v4a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1z"/><path d="M14 4m0 1a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v4a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1z"/><path d="M4 14m0 1a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v4a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1z"/><path d="M14 14h3v3h-3z"/><path d="M20 14v.01"/><path d="M14 20h3"/><path d="M20 17v3"/></svg>
      <span>${t("QR-коды комнат", "Xonalar QR-kodlari")}</span>
    </button>`;
    return html.replace("</span>\n    </div>", `</span>${qrBtn}\n    </div>`);
  };

  // ---------- 6. АВТОМАТИЧЕСКИЙ ЖУРНАЛ ИЗМЕНЕНИЙ В ИСТОРИИ СТУДЕНТА ----------
  function formatHousingShort(s, lang) {
    const oz = lang === "oz";
    if (s.housingType === "dorm") return `${oz ? "Yotoqxona, xona" : "Общежитие, комн."} ${s.room || "—"}`;
    if (s.housingType === "rent") return `${oz ? "Ijara xonadon" : "Съемная кв."}${s.address ? ` (${s.address})` : ""}`;
    if (s.housingType === "relatives") return oz ? "Qarindoşinikida" : "У родственников";
    return oz ? "Öz uyi" : "Свой дом";
  }

  function appendStudentChangeEntries(oldSt, newSt) {
    const existing = Array.isArray(oldSt.changeLog) ? [...oldSt.changeLog] : [];
    const startLen = existing.length;
    const nowDate = new Date().toISOString().slice(0, 10);
    const nowTime = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    const pushLog = (textRu, textOz) => {
      existing.unshift({
        id: `chg_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
        date: nowDate,
        time: nowTime,
        authorId: currentUser ? currentUser.id : "",
        textRu,
        textOz
      });
    };

    if (oldSt.housingType !== newSt.housingType || (oldSt.housingType === "dorm" && String(oldSt.room || "") !== String(newSt.room || ""))) {
      pushLog(
        `Переселён: ${formatHousingShort(oldSt, "ru")} → ${formatHousingShort(newSt, "ru")}`,
        `Köçirildi: ${formatHousingShort(oldSt, "oz")} → ${formatHousingShort(newSt, "oz")}`
      );
    }
    if ((oldSt.studyForm || "contract") !== (newSt.studyForm || "contract")) {
      const fRu = STUDY_FORMS.find(f => f.value === (oldSt.studyForm || "contract"))?.ru || oldSt.studyForm;
      const tRu = STUDY_FORMS.find(f => f.value === (newSt.studyForm || "contract"))?.ru || newSt.studyForm;
      const fOz = STUDY_FORMS.find(f => f.value === (oldSt.studyForm || "contract"))?.oz || oldSt.studyForm;
      const tOz = STUDY_FORMS.find(f => f.value === (newSt.studyForm || "contract"))?.oz || newSt.studyForm;
      pushLog(`Форма обучения: ${fRu} → ${tRu}`, `Ta’lim şakli: ${fOz} → ${tOz}`);
    }
    if (oldSt.tutorId !== newSt.tutorId) {
      const oldTr = (appState.users || []).find(u => u.id === oldSt.tutorId)?.name || "—";
      const newTr = (appState.users || []).find(u => u.id === newSt.tutorId)?.name || "—";
      pushLog(`Смена тютора: ${oldTr} → ${newTr}`, `Tyutor almashtirildi: ${oldTr} → ${newTr}`);
    }
    if (oldSt.group !== newSt.group || String(oldSt.course) !== String(newSt.course)) {
      pushLog(
        `Перевод: ${oldSt.group} (${oldSt.course} курс) → ${newSt.group} (${newSt.course} курс)`,
        `Ötkazildi: ${oldSt.group} (${oldSt.course}-kurs) → ${newSt.group} (${newSt.course}-kurs)`
      );
    }
    newSt.changeLog = existing.slice(0, 60);
    return existing.length > startLen;
  }

  const _origSaveStudent = window.saveStudent;
  window.saveStudent = function() {
    const editId = document.getElementById("editStudentId")?.value || "";
    const oldCopy = editId ? JSON.parse(JSON.stringify((appState.students || []).find(s => s.id === editId) || null)) : null;
    _origSaveStudent.apply(this, arguments);
    if (oldCopy) {
      const updated = (appState.students || []).find(s => s.id === editId);
      if (updated) {
        const added = appendStudentChangeEntries(oldCopy, updated);
        if (added) {
          saveState();
          syncSpecificTutorFolder(updated.tutorId);
        }
      }
    }
  };

  const _origCollectTimeline = window.collectStudentTimelineEvents;
  window.collectStudentTimelineEvents = function(studentId) {
    const events = _origCollectTimeline.apply(this, arguments);
    const st = (appState.students || []).find(s => s.id === studentId);
    if (st && Array.isArray(st.changeLog)) {
      st.changeLog.forEach(ch => {
        events.push({
          group: "changes",
          tabKey: "",
          recId: "",
          date: ch.date || "",
          time: ch.time || "",
          color: "#6366f1",
          badge: t("Системное изменение", "Tizimli özgariş"),
          text: currentLang === "oz" ? (ch.textOz || ch.textRu) : (ch.textRu || ch.textOz),
          authorId: ch.authorId || ""
        });
      });
      events.sort((a, b) => `${b.date} ${b.time}`.localeCompare(`${a.date} ${a.time}`));
    }
    return events;
  };

  const _origRenderTimeline = window.renderStudentTimeline;
  window.renderStudentTimeline = function(studentId) {
    _origRenderTimeline.apply(this, arguments);
    const bar = document.querySelector("#stModalTimelineTab .pill-tabs-sm");
    if (bar && !bar.querySelector("[data-chg-tab='1']")) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.setAttribute("data-chg-tab", "1");
      btn.className = `pill-sm ${activeStudentTimelineFilter === "changes" ? "active" : ""}`;
      btn.textContent = t("Изменения", "Özgarişlar");
      btn.onclick = () => { activeStudentTimelineFilter = "changes"; renderStudentTimeline(studentId); };
      bar.appendChild(btn);
    }
  };

  // ---------- 7. СКЕЛЕТОНЫ ЗАГРУЗКИ ПРИ СИНХРОНИЗАЦИИ С GOOGLE DRIVE ----------
  function setDriveSyncSkeleton(isLoading) {
    const shell = document.getElementById("appShell");
    if (shell) shell.classList.toggle("drive-sync-skeleton", Boolean(isLoading));
  }

  const _origLoadDrive = window.loadFromGoogleDrive;
  window.loadFromGoogleDrive = async function() {
    setDriveSyncSkeleton(true);
    try {
      return await _origLoadDrive.apply(this, arguments);
    } finally {
      setDriveSyncSkeleton(false);
      tryOpenPendingQrRoom();
    }
  };

  // Интеграция в раздел «Студенты» и наблюдение за пустыми состояниями
  const _origRenderStudentsSection = window.renderStudentsSection;
  window.renderStudentsSection = function() {
    _origRenderStudentsSection.apply(this, arguments);
    if (activeStudentSubtab === "all") {
      renderDataHealthBar();
      const filtersBar = document.querySelector("#studentsAllToolbar .st-all-filters");
      if (filtersBar && !document.getElementById("stGroupPassportBtn")) {
        const gpBtn = document.createElement("button");
        gpBtn.type = "button";
        gpBtn.id = "stGroupPassportBtn";
        gpBtn.className = "btn-export";
        gpBtn.style.height = "40px";
        gpBtn.onclick = () => openGroupPassportModal();
        gpBtn.innerHTML = `${getBrandIconSvg("word", 16, 16)}<span>${t("Паспорт группы", "Guruh pasporti")}</span>`;
        filtersBar.insertBefore(gpBtn, document.getElementById("stExportCsvBtn"));
      }
    }
    upgradePlainEmptyStates();
  };


  // ---------- 8. ВЫПАДАЮЩИЙ СПИСОК «СКАЧАТЬ» В ТАБЛИЦЕ СТУДЕНТОВ ----------
  let _activeStDlBtn = null;

  function closeStudentRowDownloadMenu() {
    const menu = document.getElementById("stRowDownloadMenu");
    if (menu) menu.classList.add("hidden");
    if (_activeStDlBtn) {
      _activeStDlBtn.classList.remove("open");
      _activeStDlBtn = null;
    }
  }

  function ensureStudentRowDownloadMenu() {
    let menu = document.getElementById("stRowDownloadMenu");
    if (menu) return menu;
    menu = document.createElement("div");
    menu.id = "stRowDownloadMenu";
    menu.className = "st-dl-portal-menu hidden";
    menu.addEventListener("click", (e) => e.stopPropagation());
    document.body.appendChild(menu);

    document.addEventListener("click", (e) => {
      if (!e.target.closest("#stRowDownloadMenu") && !e.target.closest(".st-dl-trigger")) {
        closeStudentRowDownloadMenu();
      }
    });
    window.addEventListener("scroll", closeStudentRowDownloadMenu, true);
    window.addEventListener("resize", closeStudentRowDownloadMenu);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeStudentRowDownloadMenu();
    });
    return menu;
  }

  window.toggleStudentRowDownloadMenu = function(e, studentId, btnEl) {
    if (e) e.stopPropagation();
    const menu = ensureStudentRowDownloadMenu();
    if (_activeStDlBtn === btnEl && !menu.classList.contains("hidden")) {
      closeStudentRowDownloadMenu();
      return;
    }
    closeStudentRowDownloadMenu();

    const safeId = String(studentId || "").replace(/'/g, "\\'");
    menu.innerHTML = `
      <button type="button" class="st-dl-menu-item" data-act="card">
        ${getBrandIconSvg("word", 16, 16)}
        <span>${t("Карточка студента", "Talaba kartoçkasi")}</span>
      </button>
      <button type="button" class="st-dl-menu-item" data-act="docs">
        ${getBrandIconSvg("word", 16, 16)}
        <span>${t("Шаблоны документов", "Hujjat şablonlari")}</span>
      </button>
      <button type="button" class="st-dl-menu-item" data-act="tg">
        ${getBrandIconSvg("telegram", 16, 16)}
        <span>${t("Шаблоны сообщений Telegram", "Telegram xabar şablonlari")}</span>
      </button>
    `;

    menu.querySelector('[data-act="card"]').onclick = () => {
      closeStudentRowDownloadMenu();
      if (typeof exportStudentCardDocx === "function") exportStudentCardDocx(studentId);
    };
    menu.querySelector('[data-act="docs"]').onclick = () => {
      closeStudentRowDownloadMenu();
      if (typeof openStudentDocTemplatesModal === "function") openStudentDocTemplatesModal(studentId);
    };
    menu.querySelector('[data-act="tg"]').onclick = () => {
      closeStudentRowDownloadMenu();
      if (typeof openTgQuickMsgModal === "function") openTgQuickMsgModal(studentId);
    };

    menu.classList.remove("hidden");
    const rect = btnEl.getBoundingClientRect();
    const menuW = menu.offsetWidth || 240;
    const menuH = menu.offsetHeight || 132;
    let left = rect.right - menuW;
    if (left < 12) left = 12;
    if (left + menuW > window.innerWidth - 12) left = window.innerWidth - menuW - 12;

    let top = rect.bottom + 6;
    if (top + menuH > window.innerHeight - 12 && rect.top - menuH - 6 > 12) {
      top = rect.top - menuH - 6;
    }

    menu.style.left = `${Math.round(left)}px`;
    menu.style.top = `${Math.round(top)}px`;

    btnEl.classList.add("open");
    _activeStDlBtn = btnEl;
  };

  function transformStudentRowActionsToDropdown() {
    const tableWrap = document.getElementById("studentsAllTableContainer");
    if (!tableWrap) return;
    tableWrap.querySelectorAll(".st-row-actions").forEach(box => {
      if (box.dataset.dlDropdownReady === "1") return;
      const firstBtn = box.querySelector("button[onclick]");
      const onclickStr = firstBtn ? (firstBtn.getAttribute("onclick") || "") : "";
      const m = onclickStr.match(/\(['"]([^'"]+)['"]\)/);
      if (!m || !m[1]) return;
      const stId = m[1];
      const safeId = stId.replace(/'/g, "\\'");

      box.dataset.dlDropdownReady = "1";
      box.innerHTML = `
        <button type="button" class="st-dl-trigger" onclick="toggleStudentRowDownloadMenu(event, '${safeId}', this)">
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2 -2v-2"/><path d="M7 11l5 5l5 -5"/><path d="M12 4l0 12"/></svg>
          <span>${t("Скачать", "Yuklab oliş")}</span>
          <svg class="st-dl-chev" xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6l6 -6"/></svg>
        </button>
      `;
    });
  }

  // ---------- 9. ДИСКЛЕЙМЕР О ШИФРОВАНИИ И АВТОРСКИХ ПРАВАХ НАД ПАНЕЛЬЮ ЯЗЫКА И ТЕМЫ ----------
  function renderPortalLegalDisclaimer() {
    const appShell = document.getElementById("appShell");
    if (!appShell) return;
    let footer = document.getElementById("portalLegalDisclaimer");
    if (!footer) {
      footer = document.createElement("footer");
      footer.id = "portalLegalDisclaimer";
      footer.className = "portal-legal-footer";
      appShell.appendChild(footer);
    }

    const secText = t(
      "Все данные портала защищены и передаются в усиленном режиме шифрования (Ultra Encryption) на базе защищённой облачной инфраструктуры Google Apps Script, Firebase и Cloudflare.",
      "Portalning barça ma’lumotlari Google Apps Script, Firebase va Cloudflare himoyalangan bulut infratuzilmasi asosida kuçaytirilgan şifrlaş (Ultra Encryption) rejimida himoyalanadi va uzatiladi."
    );
    const legalText = t(
      "Логотипы и иконки Microsoft Office (Excel и Word), Google Drive и Telegram являются собственностью соответствующих правообладателей и используются исключительно для визуального обозначения форматов файлов, облачной синхронизации и способов связи.",
      "Microsoft Office (Excel va Word), Google Drive hamda Telegram logotiplari va ikonkalari tegişli huquq egalarining mulki bölib, faqat fayl formatlari, bulutli sinxronizatsiya va aloqa usullarini vizual belgilaş maqsadida qöllaniladi."
    );

    footer.innerHTML = `
      <div class="portal-legal-inner">
        <div class="portal-legal-row sec">
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a12 12 0 0 0 8.5 3a12 12 0 0 1 -8.5 15a12 12 0 0 1 -8.5 -15a12 12 0 0 0 8.5 -3"/><path d="M9 12l2 2l4 -4"/></svg>
          <span>${secText}</span>
        </div>
        <div class="portal-legal-row">
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0"/><path d="M14 9.75a3.016 3.016 0 0 0 -4.163 .173a2.993 2.993 0 0 0 0 4.154a3.016 3.016 0 0 0 4.163 .173"/></svg>
          <span>${legalText}</span>
        </div>
      </div>
    `;
  }

  const _origSetLanguage = window.setLanguage;
  if (typeof _origSetLanguage === "function") {
    window.setLanguage = function(lang) {
      _origSetLanguage.apply(this, arguments);
      renderPortalLegalDisclaimer();
      updateDynamicPortalLogo();
      if (typeof chatDrawerOpen !== "undefined" && chatDrawerOpen && typeof renderChatTabsBar === "function") {
        renderChatTabsBar();
      }
    };
  }


  // ---------- 10. ОГРАНИЧЕНИЕ ВЫСОТЫ ТАБЛИЦЫ KPI-РЕЙТИНГА ДО 6 СТРОК ----------
  function fitTutorKpiTableHeight() {
    const root = document.getElementById("tutorKpiRatingContainer");
    if (!root) return;
    root.querySelectorAll(".table-responsive").forEach(wrap => {
      const table = wrap.querySelector("table.data-table");
      if (!table) return;
      const rows = table.querySelectorAll("tbody tr");
      if (rows.length <= 6) {
        wrap.style.maxHeight = "";
        return;
      }
      const thead = table.querySelector("thead");
      const headH = thead ? thead.getBoundingClientRect().height : 40;
      let sixRowsH = 0;
      for (let i = 0; i < 6; i++) {
        sixRowsH += rows[i].getBoundingClientRect().height;
      }
      if (headH > 0 && sixRowsH > 0) {
        wrap.style.maxHeight = `${Math.ceil(headH + sixRowsH)}px`;
      }
    });
  }

  const _origRenderTutorKpi = window.renderTutorKpiRating;
  if (typeof _origRenderTutorKpi === "function") {
    window.renderTutorKpiRating = function() {
      _origRenderTutorKpi.apply(this, arguments);
      requestAnimationFrame(fitTutorKpiTableHeight);
    };
  }


  // ---------- 11. ДИНАМИЧНЫЙ ЛОГОТИП (HOVER, ДЕНЬ РОЖДЕНИЯ ПОЛЬЗОВАТЕЛЯ, НОВЫЙ ГОД) ----------
  const LOGO_SVGS = {
    schoolOutlined: `<svg class="logo-svg-layer is-outlined" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 9l-10 -4l-10 4l10 4l10 -4v6"/><path d="M6 10.6v5.4a6 3 0 0 0 12 0v-5.4"/></svg>`,
    schoolFilled: `<svg class="logo-svg-layer is-filled" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12.37 4.07l10 4a1 1 0 0 1 0 1.86l-10 4a1 1 0 0 1 -.74 0l-10 -4a1 1 0 0 1 0 -1.86l10 -4a1 1 0 0 1 .74 0z"/><path d="M21 10.6v4.4a1 1 0 1 0 2 0v-5.2l-2 .8z"/><path d="M5.2 12.35l6.43 2.57a1 1 0 0 0 .74 0l6.43 -2.57v3.65c0 2.28 -3.02 3.8 -6.8 3.8s-6.8 -1.52 -6.8 -3.8v-3.65z"/></svg>`,
    giftFilled: `<svg class="logo-svg-layer is-single-filled icon icon-tabler icons-tabler-filled icon-tabler-gift" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path stroke="none" d="M0 0h24v24H0z" fill="none" /><path d="M11 14v8h-4a3 3 0 0 1 -3 -3v-4a1 1 0 0 1 1 -1h6zm8 0a1 1 0 0 1 1 1v4a3 3 0 0 1 -3 3h-4v-8h6zm-2.5 -12a3.5 3.5 0 0 1 3.163 5h.337a2 2 0 0 1 2 2v1a2 2 0 0 1 -2 2h-7v-5h-2v5h-7a2 2 0 0 1 -2 -2v-1a2 2 0 0 1 2 -2h.337a3.486 3.486 0 0 1 -.337 -1.5c0 -1.933 1.567 -3.5 3.483 -3.5c1.755 -.03 3.312 1.092 4.381 2.934l.136 .243c1.033 -1.914 2.56 -3.114 4.291 -3.175l.209 -.002zm-9 2a1.5 1.5 0 0 0 0 3h3.143c-.741 -1.905 -1.949 -3.02 -3.143 -3zm8.983 0c-1.18 -.02 -2.385 1.096 -3.126 3h3.143a1.5 1.5 0 1 0 -.017 -3z" /></svg>`,
    treeOutlined: `<svg class="logo-svg-layer is-outlined" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l4 4l-2 1l4 4l-3 1l4 4h-14l4 -4l-3 -1l4 -4l-2 -1z"/><path d="M14 17v3a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1v-3"/></svg>`,
    treeFilled: `<svg class="logo-svg-layer is-filled" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.2a1 1 0 0 1 .71 .29l4 4a1 1 0 0 1 -.26 1.6l-.84 .42l3.1 3.1a1 1 0 0 1 -.39 1.66l-1.26 .42l2.65 2.65a1 1 0 0 1 -.71 1.71h-4v2a2 2 0 0 1 -2 2h-2a2 2 0 0 1 -2 -2v-2h-4a1 1 0 0 1 -.71 -1.71l2.65 -2.65l-1.26 -.42a1 1 0 0 1 -.39 -1.66l3.1 -3.1l-.84 -.42a1 1 0 0 1 -.26 -1.6l4 -4a1 1 0 0 1 .71 -.29z"/></svg>`
  };

  function isCurrentUserBirthdayToday() {
    if (window.__FORCE_USER_BIRTHDAY === true) return true;
    if (window.__FORCE_USER_BIRTHDAY === false) return false;
    if (!currentUser || !currentUser.birthDate) return false;
    return typeof getDaysUntilBirthday === "function" && getDaysUntilBirthday(currentUser.birthDate) === 0;
  }

  window.updateDynamicPortalLogo = function() {
    const isBday = isCurrentUserBirthdayToday();
    const isNY = typeof isNewYearGarlandPeriod === "function" && isNewYearGarlandPeriod();
    const mode = isBday ? "birthday" : (isNY ? "newyear" : "default");

    let innerHtml = "";
    let tipText = "";
    if (mode === "birthday") {
      innerHtml = `<span class="logo-svg-stack">${LOGO_SVGS.giftFilled}</span>`;
      const uName = (currentUser && currentUser.name) ? currentUser.name : "";
      tipText = uName
        ? t(`С Днём рождения, ${uName}!`, `Tuğilgan kuningiz bilan, ${uName}!`)
        : t("С Днём рождения!", "Tuğilgan kun muborak!");
    } else if (mode === "newyear") {
      innerHtml = `<span class="logo-svg-stack">${LOGO_SVGS.treeOutlined}${LOGO_SVGS.treeFilled}</span>`;
      tipText = t("С Новым годом!", "Yangi yil muborak!");
    } else {
      innerHtml = `<span class="logo-svg-stack">${LOGO_SVGS.schoolOutlined}${LOGO_SVGS.schoolFilled}</span>`;
    }

    document.querySelectorAll(".brand-logo").forEach(logoEl => {
      if (logoEl.dataset.logoMode !== mode) {
        logoEl.dataset.logoMode = mode;
        logoEl.classList.toggle("logo-mode-birthday", mode === "birthday");
        logoEl.classList.toggle("logo-mode-newyear", mode === "newyear");
        logoEl.innerHTML = innerHtml;
      }
      const brandWrap = logoEl.closest(".topbar-brand") || logoEl;
      if (tipText) {
        if (brandWrap.hasAttribute("data-smart-title")) {
          brandWrap.setAttribute("data-smart-title", tipText);
        } else {
          brandWrap.setAttribute("title", tipText);
        }
      } else {
        brandWrap.removeAttribute("title");
        brandWrap.removeAttribute("data-smart-title");
      }
    });
  };

  window.testUserBirthdayLogo = function(state = true) {
    window.__FORCE_USER_BIRTHDAY = state; // true | false | null (авто по дате)
    updateDynamicPortalLogo();
    return state ? "User birthday gift logo enabled" : "User birthday gift logo reset";
  };

  const _origUpdateHeaderGreeting = window.updateHeaderAndGreeting;
  if (typeof _origUpdateHeaderGreeting === "function") {
    window.updateHeaderAndGreeting = function() {
      _origUpdateHeaderGreeting.apply(this, arguments);
      updateDynamicPortalLogo();
    };
  }

  const _origTestNyGarland = window.testNewYearGarland;
  if (typeof _origTestNyGarland === "function") {
    window.testNewYearGarland = function(state = true) {
      const res = _origTestNyGarland.apply(this, arguments);
      updateDynamicPortalLogo();
      return res;
    };
  }

  const _origSetTestFestiveDate = window.setTestFestiveDate;
  if (typeof _origSetTestFestiveDate === "function") {
    window.setTestFestiveDate = function(isoDate = null) {
      window.__FORCE_USER_BIRTHDAY = null;
      const res = _origSetTestFestiveDate.apply(this, arguments);
      updateDynamicPortalLogo();
      return res;
    };
  }

  // ---------- 12. ИКОНКИ И СЧЁТЧИКИ ЧАТОВ + ПЛАШКИ НЕПРОЧИТАННЫХ СООБЩЕНИЙ ----------
  const CHAT_DIRECT_ICON_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M8 7a4 4 0 1 0 8 0a4 4 0 0 0 -8 0"/><path d="M6 21v-2a4 4 0 0 1 4 -4h4a4 4 0 0 1 4 4v2"/></svg>`;
  const CHAT_GROUP_ICON_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a2 2 0 1 0 4 0a2 2 0 0 0 -4 0"/><path d="M8 21v-1a2 2 0 0 1 2 -2h4a2 2 0 0 1 2 2v1"/><path d="M15 5a2 2 0 1 0 4 0a2 2 0 0 0 -4 0"/><path d="M17 10h2a2 2 0 0 1 2 2v1"/><path d="M5 5a2 2 0 1 0 4 0a2 2 0 0 0 -4 0"/><path d="M3 13v-1a2 2 0 0 1 2 -2h2"/></svg>`;

  function getMsgNumericTs(m) {
    if (!m) return 0;
    if (m.ts) return Number(m.ts) || 0;
    const match = String(m.id || "").match(/msg_(\d+)/);
    return match ? Number(match[1]) || 0 : 0;
  }

  window.getChatUnreadCount = function(chat) {
    if (!chat || !currentUser) return 0;
    if (typeof chatDrawerOpen !== "undefined" && chatDrawerOpen && activeChatTabId === chat.id) {
      return 0;
    }
    const msgs = Array.isArray(chat.messages) ? chat.messages : [];
    if (!msgs.length) return 0;
    const receipts = (chat.readReceipts && typeof chat.readReceipts === "object") ? chat.readReceipts : {};
    const lastReadTs = Number(receipts[currentUser.id]) || 0;
    return msgs.filter(m => m && m.senderId !== currentUser.id && getMsgNumericTs(m) > lastReadTs).length;
  };

  function getTotalUnreadChatMessages() {
    if (!currentUser || typeof getVisibleChatsForMe !== "function") return 0;
    return getVisibleChatsForMe().reduce((sum, c) => sum + getChatUnreadCount(c), 0);
  }

  const _origUpdateChatIndicators = window.updateChatIndicators;
  if (typeof _origUpdateChatIndicators === "function") {
    window.updateChatIndicators = function() {
      _origUpdateChatIndicators.apply(this, arguments);
      if (!currentUser) return;
      const myActiveTasks = typeof getMyActiveAssignedTasks === "function" ? getMyActiveAssignedTasks() : [];
      const unreadNotifs = (appState.notifications || []).filter(n => n.userId === currentUser.id && !n.read);
      const unreadMsgs = getTotalUnreadChatMessages();
      const totalCount = unreadNotifs.length + myActiveTasks.length + unreadMsgs;

      const badgeEl = document.getElementById("chatLauncherBadge");
      if (badgeEl) {
        badgeEl.textContent = totalCount;
        badgeEl.classList.toggle("hidden", totalCount === 0);
      }
      const mBadge = document.getElementById("mobileChatBadge");
      if (mBadge) {
        mBadge.textContent = totalCount;
        mBadge.classList.toggle("hidden", totalCount === 0);
      }
      const pulseEl = document.getElementById("chatLauncherPulse");
      if (pulseEl && unreadMsgs > 0) pulseEl.classList.remove("hidden");
      const mPulse = document.getElementById("mobileChatPulse");
      if (mPulse && unreadMsgs > 0) mPulse.classList.remove("hidden");
    };
  }

  window.renderChatTabsBar = function() {
    const bar = document.getElementById("chatTabsBar");
    if (!bar || !currentUser) return;

    const myActiveTasks = getMyActiveAssignedTasks();
    const chats = getVisibleChatsForMe();
    const directChats = chats
      .filter(c => c.type !== "group")
      .sort((a, b) => getChatLastActivity(b) - getChatLastActivity(a));
    const groupChats = chats
      .filter(c => c.type === "group")
      .sort((a, b) => getChatLastActivity(b) - getChatLastActivity(a));

    const activeChat = chats.find(c => c.id === activeChatTabId);
    const isDirectActive = Boolean(activeChat && activeChat.type !== "group");
    const isGroupActive = Boolean(activeChat && activeChat.type === "group");

    const directUnreadTotal = directChats.reduce((sum, c) => sum + getChatUnreadCount(c), 0);
    const groupUnreadTotal = groupChats.reduce((sum, c) => sum + getChatUnreadCount(c), 0);

    const directTip = directUnreadTotal > 0
      ? `${t("Личные чаты", "Şaxsiy çatlar")} • ${t("Новых сообщений", "Yangi xabarlar")}: ${directUnreadTotal}`
      : `${t("Личные чаты", "Şaxsiy çatlar")} (${directChats.length})`;
    const groupTip = groupUnreadTotal > 0
      ? `${t("Групповые чаты", "Guruh çatlari")} • ${t("Новых сообщений", "Yangi xabarlar")}: ${groupUnreadTotal}`
      : `${t("Групповые чаты", "Guruh çatlari")} (${groupChats.length})`;

    const renderMenuItems = (list, emptyText) => {
      if (!list.length) {
        return `<div class="st-meta" style="padding:8px 10px; text-align:center;">${emptyText}</div>`;
      }
      return list.map(c => {
        const otherId = c.type !== "group" ? (c.members || []).find(id => id !== currentUser.id) : null;
        const otherUser = otherId ? appState.users.find(u => u.id === otherId) : null;
        const labelHtml = otherUser
          ? renderUserBadgeHtml(otherUser)
          : `<span class="chat-dd-item-name">${getChatDisplayName(c)}</span>`;
        const unread = getChatUnreadCount(c);
        const unreadTip = t(
          `Новых непрочитанных сообщений: ${unread}`,
          `Öqilmagan yangi xabarlar soni: ${unread}`
        );
        const unreadBadgeHtml = unread > 0
          ? `<span class="chat-unread-pill" title="${unreadTip}">${unread}</span>`
          : "";
        return `
          <div class="chat-dd-item ${activeChatTabId === c.id ? 'active' : ''}" onclick="selectChatTab('${c.id}')">
            ${labelHtml}
            <span class="chat-dd-item-right">
              ${unreadBadgeHtml}
              <button type="button" class="chat-tab-del" data-del-trigger="1" onclick="event.stopPropagation(); deleteChatById('${c.id}', this)" title="${t("Удалить чат", "Çatni öçiriş")}">×</button>
            </span>
          </div>
        `;
      }).join("");
    };

    bar.innerHTML = `
      <div class="chat-tab-pill tasks-tab ${activeChatTabId === 'tasks' ? 'active' : ''}" onclick="selectChatTab('tasks')">
        ${myActiveTasks.length > 0 ? '<span class="chat-pulse-dot"></span>' : ''}
        <span>${t("Задания", "Vazifalar")}</span>
      </div>

      <div class="chat-dd-wrap">
        <button type="button" class="chat-tab-pill chat-type-pill direct-pill ${isDirectActive ? 'active' : ''}" title="${directTip}" onclick="toggleChatHeaderDropdown('chatDirectDdMenu', event)">
          <span class="chat-type-icon">${CHAT_DIRECT_ICON_SVG}</span>
          ${isDirectActive ? `<span class="chat-type-active-name">${getChatDisplayName(activeChat)}</span>` : ""}
          <span class="chat-room-cnt-pill" title="${t("Количество личных чатов", "Şaxsiy çatlar soni")}">${directChats.length}</span>
          ${directUnreadTotal > 0 ? `<span class="chat-unread-pill in-tab" title="${t(`Новых непрочитанных сообщений: ${directUnreadTotal}`, `Öqilmagan yangi xabarlar: ${directUnreadTotal}`)}">${directUnreadTotal}</span>` : ""}
          <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M6 9l6 6l6 -6"/></svg>
        </button>
        <div class="chat-dd-menu hidden" id="chatDirectDdMenu" onclick="event.stopPropagation()">
          ${renderMenuItems(directChats, t("Нет личных чатов", "Şaxsiy çatlar yöq"))}
        </div>
      </div>

      <div class="chat-dd-wrap">
        <button type="button" class="chat-tab-pill chat-type-pill group-pill ${isGroupActive ? 'active' : ''}" title="${groupTip}" onclick="toggleChatHeaderDropdown('chatGroupDdMenu', event)">
          <span class="chat-type-icon">${CHAT_GROUP_ICON_SVG}</span>
          ${isGroupActive ? `<span class="chat-type-active-name">${getChatDisplayName(activeChat)}</span>` : ""}
          <span class="chat-room-cnt-pill" title="${t("Количество групповых чатов", "Guruh çatlari soni")}">${groupChats.length}</span>
          ${groupUnreadTotal > 0 ? `<span class="chat-unread-pill in-tab" title="${t(`Новых непрочитанных сообщений: ${groupUnreadTotal}`, `Öqilmagan yangi xabarlar: ${groupUnreadTotal}`)}">${groupUnreadTotal}</span>` : ""}
          <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M6 9l6 6l6 -6"/></svg>
        </button>
        <div class="chat-dd-menu hidden" id="chatGroupDdMenu" onclick="event.stopPropagation()">
          ${renderMenuItems(groupChats, t("Нет групп", "Guruhlar yöq"))}
        </div>
      </div>
    `;
  };

  const _origMarkChatRead = window.markChatContainerRead;
  if (typeof _origMarkChatRead === "function") {
    window.markChatContainerRead = function(scopeType, container) {
      const prevTs = (container && currentUser && container.readReceipts)
        ? (Number(container.readReceipts[currentUser.id]) || 0)
        : 0;
      _origMarkChatRead.apply(this, arguments);
      const nextTs = (container && currentUser && container.readReceipts)
        ? (Number(container.readReceipts[currentUser.id]) || 0)
        : 0;
      if (nextTs > prevTs && typeof updateChatIndicators === "function") {
        updateChatIndicators();
      }
    };
  }


  // ---------- 13. TELEGRAM MARKDOWN, ОЧИСТКА ЭМОДЗИ, УМНЫЙ УЗБЕКСКИЙ (CAMBRIDGE EN + RU), ПЛАШКА ИСТОЧНИКА И DOCX ----------
  const CAMBRIDGE_CACHE_KEY = "mytutors_cambridge_en_cache_v1";
  let cambridgeWordCache = {};
  try {
    cambridgeWordCache = JSON.parse(localStorage.getItem(CAMBRIDGE_CACHE_KEY) || "{}") || {};
  } catch (_) {
    cambridgeWordCache = {};
  }

  // Базовый локальный словарь английских слов с "ch" / "sh" (мгновенный фолбэк + кэш)
  const LOCAL_ENGLISH_CH_SH = new Set([
    "english","school","schools","research","researcher","researchers","workshop","workshops",
    "exchange","exchanges","scholarship","scholarships","championship","championships","champion",
    "channel","channels","challenge","challenges","challenging","change","changes","changed","changing",
    "check","checks","checked","checking","checklist","checkpoint","child","children","childhood",
    "choose","choosing","choice","choices","chosen","church","churches","chair","chairman","chairperson",
    "chapter","chapters","character","characters","characteristic","charity","chart","charts","chat","chats",
    "cheap","cheaper","chef","chefs","chemical","chemicals","chemistry","chess","chief","china","chinese",
    "chocolate","chrome","chronic","chronicle","machine","machines","machinery","match","matches","matched",
    "march","launch","launched","launching","watch","watches","watched","watching","search","searches","searched",
    "searching","reach","reaches","reached","reaching","outreach","teach","teaches","teacher","teachers","teaching",
    "speech","speeches","branch","branches","each","much","such","which","rich","touch","touched","touching",
    "coach","coaches","coaching","approach","approaches","attach","attached","attachment","catch","catching",
    "patch","pitch","sketch","switch","stretch","architecture","architect","architectural","archive","archives",
    "schedule","scheduled","technology","technologies","technical","technique","techniques","psychology",
    "psychological","psychologist","echo","chaos","mechanic","mechanical","orchestra","scheme","scholar",
    "scholars","share","shares","shared","sharing","shop","shops","shopping","short","shorter","shortage",
    "show","shows","showed","shown","showing","showcase","showroom","she","should","shall","shape","shapes",
    "sharp","sheet","sheets","shelf","shell","shelter","shift","shine","shining","ship","ships","shipping",
    "shirt","shock","shoe","shoes","shoot","shooting","shore","shot","shoulder","shout","shower","shut",
    "cash","crash","dash","dashboard","flash","fresh","fish","fishing","dish","dishes","wish","wishes","wished",
    "wash","washing","push","pushing","rush","bush","brush","crush","finish","finished","finishing","publish",
    "published","publisher","publishing","establish","established","establishment","british","spanish","turkish",
    "polish","swedish","danish","finnish","irish","scottish","fashion","hashtag","hashtags","leadership",
    "partnership","partnerships","fellowship","internship","internships","membership","citizenship","friendship",
    "relationship","relationships","ownership","sponsorship","mentorship","entrepreneurship","scholarship",
    "sunshine","handshake","offshore","screenshot","photoshop","spreadsheet","slideshow","refresh","accomplish",
    "accomplished","distinguish","stylish","bachelor","benchmark","blockchain","brochure","chancellor","charter",
    "cheer","cheers","cheese","chest","chip","chips","choir","chorus","chunk","detach","dispatch","enrich",
    "fetch","glitch","inch","kitchen","lunch","merchant","orchard","parachute","peach","punch","purchase",
    "ranch","sandwich","scratch","stomach","voucher","yacht","anchor","cache","sriutch","oismun","mun"
  ]);

  // Короткие узбекские корни с ch/sh, которые всегда относятся к узбекскому (защита от редких сленговых совпадений)
  const UZBEK_FORCE_CH_SH = new Set([
    "ish","ishlar","ishlari","ishlash","bosh","boshqa","yosh","yoshlar","yoshlari","yoshlarning",
    "tosh","toshkent","qosh","qoshma","osh","shosh","choy","shoh","sher","shart","shahar","shahri",
    "uch","uchun","kuch","kuchli","kech","kecha","hech","och","ochish","ich","ichki","tush","qush",
    "xush","qish","tish","ishtirok","tashkil","tashkilot","tashabbus","mashgulot","mashq","shaxsiy",
    "sharoit","shakl","shakllantirish","rivojlantirish","oshirish","yashil","yashash","qo'shma","qöshma",
    "shtat","shtatlari","qizish","chora","choralar","chiqish","chekish","kichik","kechikish","uchrashuv",
    "ulashib","qilish","bo'lish","bölash","etish","olish","berish","kelish","ketish","yurish","turish",
    "ko'rish","körish","bilish","topish","qolish","o'qish","öqish","yozish","chizish","yetakchilik",
    "xizmatchi","o'quvchi","öquvchi","o'qituvchi","öqituvchi","talabalarimiz","barcha","qancha","necha",
    "shunday","shuningdek","shu","ushbu","mana","chiroyli","ishonch","ishonchli","tinish","tinch","tinchlik"
  ]);

  function saveCambridgeCache() {
    try {
      localStorage.setItem(CAMBRIDGE_CACHE_KEY, JSON.stringify(cambridgeWordCache));
    } catch (_) {}
  }

  function stripTelegramEmojis(str) {
    if (!str || typeof str !== "string") return "";
    let out = str;
    try {
      // Удаляем эмодзи, пиктограммы, флаги, вариационные селекторы, ZWJ и декоративные символы
      out = out
        .replace(/[\u{1F1E6}-\u{1F1FF}]{2}/gu, "")
        .replace(/(?:[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{2300}-\u{23FF}\u{2B00}-\u{2BFF}\u{FE0E}\u{FE0F}\u{200D}\u{20E3}]|\p{Extended_Pictographic})+/gu, "");
    } catch (_) {
      out = out.replace(/[\uD800-\uDBFF][\uDC00-\uDFFF]|[\u2600-\u27BF\uFE0F\u200D]/g, "");
    }
    // Аккуратно чистим лишние пробелы по строкам, сохраняя > для цитат и переносы строк
    return out
      .split("\n")
      .map(line => {
        const isQuote = /^\s*>/.test(line);
        if (isQuote) {
          return "> " + line.replace(/^\s*>\s*/, "").replace(/[ \t]{2,}/g, " ").trim();
        }
        return line.replace(/[ \t]{2,}/g, " ").trim();
      })
      .join("\n")
      .replace(/\n{3,}/g, "\n\n")
      .trim();
  }

  function decodeHtmlEntitiesClient(str) {
    const txt = document.createElement("textarea");
    txt.innerHTML = String(str || "");
    return txt.value;
  }

  function tgHtmlToMarkdown(rawHtml) {
    if (!rawHtml || typeof rawHtml !== "string") return "";
    const parser = new DOMParser();
    const doc = parser.parseFromString(`<div>${rawHtml}</div>`, "text/html");
    const root = doc.body.firstChild;
    if (!root) return stripTelegramEmojis(rawHtml);

    function walk(node) {
      if (!node) return "";
      if (node.nodeType === Node.TEXT_NODE) {
        return node.nodeValue || "";
      }
      if (node.nodeType !== Node.ELEMENT_NODE) return "";

      const tag = node.tagName.toLowerCase();
      // Пропускаем Telegram-эмодзи контейнеры
      if (tag === "tg-emoji" || (tag === "i" && (node.className || "").includes("emoji"))) {
        return "";
      }
      if (tag === "br") return "\n";

      let inner = "";
      node.childNodes.forEach(ch => { inner += walk(ch); });

      if (tag === "b" || tag === "strong") {
        const cleaned = stripTelegramEmojis(inner);
        if (!cleaned.trim()) return "";
        const lead = /^\s/.test(cleaned) ? " " : "";
        const trail = /\s$/.test(cleaned) ? " " : "";
        return `${lead}**${cleaned.trim()}**${trail}`;
      }
      if (tag === "i" || tag === "em") {
        const cleaned = stripTelegramEmojis(inner);
        if (!cleaned.trim()) return "";
        const lead = /^\s/.test(cleaned) ? " " : "";
        const trail = /\s$/.test(cleaned) ? " " : "";
        return `${lead}*${cleaned.trim()}*${trail}`;
      }
      if (tag === "code") {
        const c = inner.trim();
        return c ? `\`${c}\`` : "";
      }
      if (tag === "pre") {
        const c = inner.trim();
        return c ? `\n\`\`\`\n${c}\n\`\`\`\n` : "";
      }
      if (tag === "blockquote") {
        const qLines = stripTelegramEmojis(inner)
          .split("\n")
          .map(l => l.trim())
          .filter(Boolean)
          .map(l => `> ${l}`)
          .join("\n");
        return qLines ? `\n${qLines}\n` : "";
      }
      if (tag === "a") {
        const href = (node.getAttribute("href") || "").trim();
        const label = stripTelegramEmojis(inner).trim();
        if (!label) return "";
        // Хэштеги Telegram оставляем обычным текстом (#Tag), не внешней ссылкой ?q=...
        if (label.startsWith("#") && (!href || href.includes("?q="))) {
          return label;
        }
        // @канал -> [@канал](https://t.me/канал)
        if (/^@[A-Za-z0-9_]{3,}$/.test(label)) {
          const uname = label.slice(1);
          return `[${label}](https://t.me/${uname})`;
        }
        if (/^https?:\/\//i.test(href)) {
          if (label === href) return href;
          return `[${label}](${href})`;
        }
        return label;
      }
      if (tag === "p" || tag === "div") {
        return inner ? `${inner}\n` : "";
      }
      return inner;
    }

    let md = walk(root);
    md = stripTelegramEmojis(md);
    md = linkifyTelegramMentionsInMarkdown(md);
    return md;
  }

  function linkifyTelegramMentionsInMarkdown(mdText) {
    if (!mdText) return "";
    // Защищаем уже существующие Markdown-ссылки [..](..) и сырые URL https://...
    const guards = [];
    let safe = String(mdText).replace(/\[[^\]]+\]\([^)]+\)|https?:\/\/[^\s<>"')]+/g, (m) => {
      const id = `__MGUARD_${guards.length}__`;
      guards.push(m);
      return id;
    });
    // Переводим @username (не email) в [@username](https://t.me/username)
    safe = safe.replace(/(^|[^A-Za-z0-9_@])@([A-Za-z][A-Za-z0-9_]{3,31})\b/g, (_, pre, uname) => {
      return `${pre}[@${uname}](https://t.me/${uname})`;
    });
    return safe.replace(/__MGUARD_(\d+)__/g, (_, i) => guards[Number(i)] || "");
  }

  async function verifyEnglishWordsViaCambridge(words) {
    const unknown = [];
    const checked = new Map();
    words.forEach(w => {
      const low = w.toLowerCase();
      if (UZBEK_FORCE_CH_SH.has(low) || /^ishoq/i.test(low)) {
        checked.set(low, false);
      } else if (LOCAL_ENGLISH_CH_SH.has(low)) {
        checked.set(low, true);
      } else if (Object.prototype.hasOwnProperty.call(cambridgeWordCache, low)) {
        checked.set(low, Boolean(cambridgeWordCache[low]));
      } else {
        unknown.push(low);
      }
    });

    const uniqueUnknown = [...new Set(unknown)].slice(0, 25);
    if (uniqueUnknown.length && typeof TELEGRAM_WORKER_URL === "string" && TELEGRAM_WORKER_URL.startsWith("http")) {
      try {
        const endpoint = `${TELEGRAM_WORKER_URL.replace(/\/+$/, "")}/cambridge?words=${encodeURIComponent(uniqueUnknown.join(","))}`;
        const ctrl = new AbortController();
        const timer = setTimeout(() => ctrl.abort(), 5000);
        const res = await fetch(endpoint, { method: "GET", signal: ctrl.signal });
        clearTimeout(timer);
        if (res.ok) {
          const data = await res.json();
          if (data && data.ok && data.results && typeof data.results === "object") {
            Object.entries(data.results).forEach(([w, isEn]) => {
              const low = w.toLowerCase();
              const val = Boolean(isEn) && !UZBEK_FORCE_CH_SH.has(low);
              cambridgeWordCache[low] = val;
              checked.set(low, val);
            });
            saveCambridgeCache();
          }
        }
      } catch (err) {
        console.warn("Cambridge Dictionary check fallback to local dict:", err);
      }
    }
    return checked;
  }

  function convertSingleUzbekWord(word, englishMap) {
    if (!word) return word;
    // Русский / кириллица — не трогаем вообще
    if (/[А-Яа-яЁё]/.test(word)) return word;
    // Защита Ishoq*
    if (/^ishoq/i.test(word)) return word;
    // Аббревиатуры полностью в верхнем регистре без апострофа (напр. OISMUN, SRIUTCH, UNESCO)
    if (/^[A-Z0-9-]{2,}$/.test(word) && !/SH|CH/.test(word)) return word;
    // Проверяем базовую форму слова в Cambridge / локальной базе английских слов
    const alphaOnly = word.toLowerCase().replace(/[^a-z]/g, "");
    const isEnglish = englishMap && (
      englishMap.get(alphaOnly) === true ||
      (alphaOnly.endsWith("s") && alphaOnly.length > 4 && englishMap.get(alphaOnly.slice(0, -1)) === true) ||
      (alphaOnly.endsWith("ed") && alphaOnly.length > 5 && englishMap.get(alphaOnly.slice(0, -2)) === true) ||
      (alphaOnly.endsWith("ing") && alphaOnly.length > 6 && englishMap.get(alphaOnly.slice(0, -3)) === true)
    );
    if (isEnglish) return word;

    let res = word;
    res = res.replace(/O['`‘’ʻʼ]/g, "Ö").replace(/o['`‘’ʻʼ]/g, "ö");
    res = res.replace(/G['`‘’ʻʼ]/g, "Ğ").replace(/g['`‘’ʻʼ]/g, "ğ");
    res = res.replace(/SH/g, "Ş").replace(/Sh/g, "Ş").replace(/sh/g, "ş");
    res = res.replace(/CH/g, "Ç").replace(/Ch/g, "Ç").replace(/ch/g, "ç");
    return res;
  }

  function detectIfPredominantlyEnglishSegment(text) {
    // Если строка/фраза в скобках явно на английском (например "(Model United Nations)")
    const enStop = /\b(the|and|for|with|from|united|nations|international|university|student|life|hub|model|tourism|cultural|heritage|english|global|event|conference|forum|youth|center|centre)\b/gi;
    const matches = (text.match(enStop) || []).length;
    const words = (text.match(/[A-Za-z]+/g) || []).length;
    return words >= 2 && matches >= 2 && (matches / words) >= 0.4;
  }

  window.smartConvertPostToNewUzbekAsync = async function(rawText) {
    if (!rawText || typeof rawText !== "string") return "";
    let text = stripTelegramEmojis(rawText);
    text = linkifyTelegramMentionsInMarkdown(text);

    // 1. Временно защищаем URL, @mentions, #теги, код и URL-часть Markdown-ссылок
    const protectedTokens = [];
    const protect = (m) => {
      const key = `__TGPROT_${protectedTokens.length}__`;
      protectedTokens.push(m);
      return key;
    };

    // Защищаем код, URL внутри ](url), сырые URL и #хэштеги
    let work = text
      .replace(/```[\s\S]*?```|`[^`\n]+`/g, protect)
      .replace(/\]\((https?:\/\/[^)]+)\)/g, (full, url) => `](${protect(url)})`)
      .replace(/https?:\/\/[^\s<>"')]+/g, protect)
      .replace(/#[A-Za-z0-9_А-Яа-яЁёÖöĞğŞşÇç'‘’\-]+/g, protect)
      .replace(/@[A-Za-z][A-Za-z0-9_]{2,31}/g, protect);

    // Собираем кандидаты латинских слов с ch/sh для проверки через Cambridge Dictionary
    const candidates = new Set();
    const wordRe = /[A-Za-z]+(?:['`‘’ʻʼ][A-Za-z]+)*/g;
    let m;
    while ((m = wordRe.exec(work)) !== null) {
      const w = m[0];
      if (/ch|sh/i.test(w) && !/['`‘’ʻʼ]/.test(w)) {
        candidates.add(w.toLowerCase());
      }
    }

    const englishMap = await verifyEnglishWordsViaCambridge([...candidates]);

    // Обрабатываем построчно: если строка целиком на русском (кириллица) или чисто английская фраза — не трогаем
    const lines = work.split("\n").map(line => {
      const hasCyr = /[А-Яа-яЁё]/.test(line);
      const hasLat = /[A-Za-z]/.test(line.replace(/__TGPROT_\d+__/g, ""));
      if (hasCyr && !hasLat) return line;
      if (!hasCyr && detectIfPredominantlyEnglishSegment(line.replace(/__TGPROT_\d+__/g, ""))) {
        return line;
      }
      return line.replace(/[A-Za-z]+(?:['`‘’ʻʼ][A-Za-z]+)*/g, (w) => {
        if (w.startsWith("TGPROT")) return w;
        return convertSingleUzbekWord(w, englishMap);
      });
    });

    work = lines.join("\n");
    work = work.replace(/__TGPROT_(\d+)__/g, (_, i) => protectedTokens[Number(i)] || "");
    return work;
  };

  function escapeHtmlFast(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderInlineMarkdownToHtml(line) {
    const tokens = [];
    const stash = (html) => {
      const k = `__ILTOK_${tokens.length}__`;
      tokens.push(html);
      return k;
    };

    let s = escapeHtmlFast(line);

    // Inline code
    s = s.replace(/`([^`\n]+)`/g, (_, code) => stash(`<code>${code}</code>`));

    // Markdown links [label](https://...)
    s = s.replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, (_, label, url) => {
      const innerFormatted = label
        .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
        .replace(/(^|[^*])\*([^*\n]+)\*/g, "$1<em>$2</em>");
      return stash(`<a href="${url}" target="_blank" rel="noopener noreferrer" class="tg-md-link" title="${url}">${innerFormatted}</a>`);
    });

    // Сырые URL
    s = s.replace(/(https?:\/\/[^\s<>"')]+)/g, (url) => {
      return stash(`<a href="${url}" target="_blank" rel="noopener noreferrer" class="tg-md-link">${url}</a>`);
    });

    // Необернутые @username -> кликабельная ссылка https://t.me/username
    s = s.replace(/(^|[^A-Za-z0-9_@])@([A-Za-z][A-Za-z0-9_]{3,31})\b/g, (_, pre, uname) => {
      const url = `https://t.me/${uname}`;
      return `${pre}${stash(`<a href="${url}" target="_blank" rel="noopener noreferrer" class="tg-md-link" title="${url}">@${uname}</a>`)}`;
    });

    // Полужирный + курсив (***text***)
    s = s.replace(/\*\*\*([^*\n]+?)\*\*\*/g, "<strong><em>$1</em></strong>");
    // Полужирный (**text**)
    s = s.replace(/\*\*([^*\n]+?)\*\*/g, "<strong>$1</strong>");
    // Курсив (*text*)
    s = s.replace(/(^|[^*])\*([^*\n]+?)\*(?!\*)/g, "$1<em>$2</em>");

    return s.replace(/__ILTOK_(\d+)__/g, (_, i) => tokens[Number(i)] || "");
  }

  window.renderTelegramMarkdownHtml = function(rawText) {
    const cleaned = stripTelegramEmojis(rawText || "");
    if (!cleaned) return "";
    const lines = cleaned.split("\n");
    const blocks = [];
    let quoteBuf = [];
    let paraBuf = [];

    const flushQuote = () => {
      if (!quoteBuf.length) return;
      blocks.push(`<blockquote class="tg-md-quote">${quoteBuf.map(l => `<p>${renderInlineMarkdownToHtml(l)}</p>`).join("")}</blockquote>`);
      quoteBuf = [];
    };
    const flushPara = () => {
      if (!paraBuf.length) return;
      blocks.push(`<p>${paraBuf.map(l => renderInlineMarkdownToHtml(l)).join("<br/>")}</p>`);
      paraBuf = [];
    };

    lines.forEach(line => {
      const trimmed = line.trim();
      if (!trimmed) {
        flushQuote();
        flushPara();
        return;
      }
      if (/^>\s?/.test(trimmed)) {
        flushPara();
        quoteBuf.push(trimmed.replace(/^>\s?/, ""));
      } else {
        flushQuote();
        paraBuf.push(trimmed);
      }
    });
    flushQuote();
    flushPara();
    return blocks.join("");
  };

  // Перехватываем parseTelegramPost для полного импорта Markdown + очистки эмодзи + умного узбекского
  window.parseTelegramPost = async function() {
    const url = document.getElementById("tgUrlInput").value.trim();
    const dateInput = document.getElementById("tgDateInput");
    const textInput = document.getElementById("tgTextInput");
    let postDate = dateInput.value || new Date().toISOString().slice(0, 10);
    let manualText = textInput.value.trim();
    let parsedMd = "";
    let images = [];

    if (!url) {
      showToast(t("Введите ссылку на публикацию в Telegram", "Telegram post havolasini kiriting"));
      return;
    }

    showToast(t("Загрузка и форматирование поста из Telegram...", "Telegram post yuklanmoqda va formatlanmoqda..."));

    try {
      const endpoint = `${TELEGRAM_WORKER_URL.replace(/\/+$/, "")}/tg?url=${encodeURIComponent(url)}`;
      const res = await fetch(endpoint, { method: "GET", redirect: "follow" });
      const data = await res.json();

      if (data && data.ok) {
        if (!manualText) {
          if (data.html) {
            parsedMd = tgHtmlToMarkdown(data.html);
          } else if (data.markdown) {
            parsedMd = stripTelegramEmojis(data.markdown);
          } else if (data.text) {
            parsedMd = stripTelegramEmojis(data.text);
          }
        }
        if (data.date) postDate = data.date;
        if (Array.isArray(data.images)) {
          images = data.images.filter(isRealPostPhoto);
        }
      }
    } catch (err) {
      console.warn("Ошибка парсинга через Cloudflare Worker:", err);
    }

    let finalText = manualText || parsedMd;
    if (!finalText) {
      finalText = t(
        `Публикация из канала [@studlifeuniv](https://t.me/studlifeuniv). Проведено воспитательно-просветительское мероприятие со студентами университета.`,
        `[@studlifeuniv](https://t.me/studlifeuniv) kanalidagi naşr. Universitet talabalari bilan ma’naviy-ma’rifiy tadbir ötkazildi.`
      );
    } else {
      finalText = await smartConvertPostToNewUzbekAsync(finalText);
    }

    const chosenAuthorId = getEffectiveNewPostAuthorId();
    const groupTags = selectedPostGroups.map(g => normalizeTagInput(g)).filter(Boolean);
    const mergedTags = [...new Set([...selectedNewPostTags, ...groupTags])];

    appState.tgPosts.unshift({
      id: `post_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      authorId: chosenAuthorId,
      groups: [...selectedPostGroups],
      collaborators: [...selectedPostCollabs],
      url,
      date: postDate,
      text: finalText,
      isMarkdown: true,
      tags: mergedTags,
      images
    });

    selectedPostAuthorId = currentUser.id;
    tgAuthorSearchQuery = "";
    selectedPostGroups = [];
    tgGroupsSearchQuery = "";
    selectedPostCollabs = [];
    tgCollabSearchQuery = "";
    recordRecentTags(mergedTags);
    saveState();
    syncSpecificTutorFolder(chosenAuthorId);
    document.getElementById("tgUrlInput").value = "";
    textInput.value = "";
    renderTelegramSection();
    showToast(t("Пост загружен с сохранением оформления и очисткой", "Post formatlaş va tozalangan holda qöşildi"));
  };

  // ---------- 14. ЭКСПОРТ КОНКРЕТНОГО ПОСТА TELEGRAM В DOCX (СО СТИЛЯМИ, ССЫЛКАМИ, ЦИТАТАМИ И ФОТО В ИСХОДНОМ РАЗМЕРЕ) ----------
  function parseInlineMdRunsForDocx(line, registerHyperlink) {
    // Возвращает XML-строку из <w:r> и <w:hyperlink>
    const segments = [];
    // Сначала разбиваем на ссылки [label](url), сырые URL и @mentions
    const linkRe = /\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)|(https?:\/\/[^\s<>"')]+)|(^|[^A-Za-z0-9_@])(@[A-Za-z][A-Za-z0-9_]{3,31})\b/g;
    let lastIdx = 0;
    let m;
    while ((m = linkRe.exec(line)) !== null) {
      if (m.index > lastIdx) {
        segments.push({ type: "text", val: line.slice(lastIdx, m.index) });
      }
      if (m[1] && m[2]) {
        segments.push({ type: "link", label: m[1], url: m[2] });
      } else if (m[3]) {
        segments.push({ type: "link", label: m[3], url: m[3] });
      } else if (m[5]) {
        if (m[4]) segments.push({ type: "text", val: m[4] });
        segments.push({ type: "link", label: m[5], url: `https://t.me/${m[5].slice(1)}` });
      }
      lastIdx = linkRe.lastIndex;
    }
    if (lastIdx < line.length) {
      segments.push({ type: "text", val: line.slice(lastIdx) });
    }

    const renderStyledRuns = (str, baseOpts = {}) => {
      let xml = "";
      const styleRe = /\*\*\*([^*\n]+?)\*\*\*|\*\*([^*\n]+?)\*\*|\*([^*\n]+?)\*|`([^`\n]+?)`/g;
      let li = 0;
      let sm;
      while ((sm = styleRe.exec(str)) !== null) {
        if (sm.index > li) {
          xml += docxRun(str.slice(li, sm.index), baseOpts);
        }
        if (sm[1] !== undefined) {
          xml += docxRun(sm[1], { ...baseOpts, bold: true, italic: true });
        } else if (sm[2] !== undefined) {
          xml += docxRun(sm[2], { ...baseOpts, bold: true });
        } else if (sm[3] !== undefined) {
          xml += docxRun(sm[3], { ...baseOpts, italic: true });
        } else if (sm[4] !== undefined) {
          xml += docxRun(sm[4], { ...baseOpts, color: "334155" });
        }
        li = styleRe.lastIndex;
      }
      if (li < str.length) {
        xml += docxRun(str.slice(li), baseOpts);
      }
      return xml;
    };

    return segments.map(seg => {
      if (seg.type === "link") {
        const rId = registerHyperlink(seg.url);
        const runXml = renderStyledRuns(seg.label, { sz: 24, color: "2563EB" })
          .replace(/<w:rPr>/g, `<w:rPr><w:u w:val="single"/>`);
        return `<w:hyperlink r:id="${rId}" w:history="1">${runXml}</w:hyperlink>`;
      }
      return renderStyledRuns(seg.val, { sz: 24 });
    }).join("");
  }

  function docxQuotePara(runsXml) {
    return `<w:p><w:pPr><w:pBdr><w:left w:val="single" w:sz="18" w:space="10" w:color="2AABEE"/></w:pBdr><w:shd w:val="clear" w:color="auto" w:fill="F0F8FF"/><w:spacing w:before="60" w:after="60" w:line="260" w:lineRule="auto"/><w:ind w:left="360" w:right="180"/></w:pPr>${runsXml}</w:p>`;
  }

  function detectImageDimensionsFromBytes(bytes, mime) {
    return new Promise((resolve) => {
      try {
        const blob = new Blob([bytes], { type: mime || "image/jpeg" });
        const objUrl = URL.createObjectURL(blob);
        const img = new Image();
        img.onload = () => {
          const w = img.naturalWidth || img.width || 800;
          const h = img.naturalHeight || img.height || 600;
          URL.revokeObjectURL(objUrl);
          resolve({ width: w, height: h });
        };
        img.onerror = () => {
          URL.revokeObjectURL(objUrl);
          resolve({ width: 800, height: 600 });
        };
        img.src = objUrl;
      } catch (_) {
        resolve({ width: 800, height: 600 });
      }
    });
  }

  async function fetchOriginalImageBytesForDocx(imgUrl) {
    const urlsToTry = [];
    if (typeof TELEGRAM_WORKER_URL === "string" && TELEGRAM_WORKER_URL.startsWith("http") && /^https?:\/\//i.test(imgUrl)) {
      urlsToTry.push(`${TELEGRAM_WORKER_URL.replace(/\/+$/, "")}/img?url=${encodeURIComponent(imgUrl)}`);
    }
    urlsToTry.push(imgUrl);

    for (const target of urlsToTry) {
      try {
        const res = await fetch(target, { method: "GET", mode: "cors" });
        if (!res.ok) continue;
        const ct = (res.headers.get("content-type") || "").toLowerCase();
        const buf = await res.arrayBuffer();
        const bytes = new Uint8Array(buf);
        if (bytes.length < 100) continue;

        let ext = "jpg";
        let mime = "image/jpeg";
        if (ct.includes("png") || (bytes[0] === 0x89 && bytes[1] === 0x50)) {
          ext = "png"; mime = "image/png";
        } else if (ct.includes("webp") || (bytes[0] === 0x52 && bytes[1] === 0x49 && bytes[8] === 0x57)) {
          // Word старых версий не любит webp — конвертируем lossless в PNG в исходном разрешении!
          const converted = await convertWebpBytesToPngOriginalSize(bytes);
          if (converted) return converted;
          continue;
        }
        const dims = await detectImageDimensionsFromBytes(bytes, mime);
        return { bytes, ext, mime, width: dims.width, height: dims.height };
      } catch (_) {}
    }
    return null;
  }

  function convertWebpBytesToPngOriginalSize(webpBytes) {
    return new Promise((resolve) => {
      try {
        const blob = new Blob([webpBytes], { type: "image/webp" });
        const url = URL.createObjectURL(blob);
        const img = new Image();
        img.onload = () => {
          const w = img.naturalWidth || img.width;
          const h = img.naturalHeight || img.height;
          const c = document.createElement("canvas");
          c.width = w;
          c.height = h;
          const ctx = c.getContext("2d");
          ctx.drawImage(img, 0, 0, w, h);
          URL.revokeObjectURL(url);
          c.toBlob(async (pngBlob) => {
            if (!pngBlob) { resolve(null); return; }
            const ab = await pngBlob.arrayBuffer();
            resolve({ bytes: new Uint8Array(ab), ext: "png", mime: "image/png", width: w, height: h });
          }, "image/png");
        };
        img.onerror = () => { URL.revokeObjectURL(url); resolve(null); };
        img.src = url;
      } catch (_) {
        resolve(null);
      }
    });
  }

  window.exportTelegramPostDocx = async function(postId, btnEl) {
    const post = (appState.tgPosts || []).find(p => p.id === postId);
    if (!post) return;

    if (btnEl) btnEl.disabled = true;
    showToast(t("Формирование DOCX документа с изображениями...", "Rasmlar bilan DOCX hujjat tayyorlanmoqda..."));

    try {
      const rels = [];
      let nextRelNum = 1;
      const registerHyperlink = (url) => {
        const existing = rels.find(r => r.type === "hyperlink" && r.target === url);
        if (existing) return existing.id;
        const id = `rId${nextRelNum++}`;
        rels.push({ id, type: "hyperlink", target: url });
        return id;
      };

      const authorUser = (appState.users || []).find(u => u.id === post.authorId);
      const authorName = authorUser ? authorUser.name : t("Неизвестный автор", "Noma’lum muallif");
      const collabs = Array.isArray(post.collaborators) ? post.collaborators.map(c => c.name).filter(Boolean) : [];
      const tagsStr = Array.isArray(post.tags) && post.tags.length ? post.tags.join("  ") : "";

      const bodyParts = [];

      // Шапка документа: Источник (кликабельная ссылка), дата, автор
      if (post.url) {
        const srcRid = registerHyperlink(post.url);
        const srcLinkXml = `<w:hyperlink r:id="${srcRid}" w:history="1">${docxRun(post.url, { sz: 22, color: "2563EB" }).replace(/<w:rPr>/g, `<w:rPr><w:u w:val="single"/>`)}</w:hyperlink>`;
        bodyParts.push(docxPara(
          docxRun(`${t("Источник", "Manba")}: `, { bold: true, sz: 22, color: "475569" }) + srcLinkXml +
          docxRun(`   |   ${t("Дата", "Sana")}: ${post.date || "—"}`, { sz: 22, color: "475569" }),
          { after: 60 }
        ));
      }
      bodyParts.push(docxPara(
        docxRun(`${t("Автор", "Muallif")}: `, { bold: true, sz: 22, color: "475569" }) +
        docxRun(authorName + (collabs.length ? ` (${t("совместно с", "hamkorlikda")}: ${collabs.join(", ")})` : ""), { sz: 22, color: "475569" }),
        { after: tagsStr ? 60 : 140, borderBottom: !tagsStr }
      ));
      if (tagsStr) {
        bodyParts.push(docxPara(docxRun(tagsStr, { italic: true, sz: 20, color: "2563EB" }), { after: 140, borderBottom: true }));
      }

      // Очищенный и нормализованный текст поста (Markdown -> OOXML)
      const cleanMd = await smartConvertPostToNewUzbekAsync(post.text || "");
      const lines = cleanMd.split("\n");
      lines.forEach(line => {
        const trimmed = line.trim();
        if (!trimmed) {
          bodyParts.push(docxPara(docxRun("", { sz: 12 }), { before: 0, after: 60 }));
          return;
        }
        if (/^>\s?/.test(trimmed)) {
          const qText = trimmed.replace(/^>\s?/, "");
          const runsXml = parseInlineMdRunsForDocx(qText, registerHyperlink);
          bodyParts.push(docxQuotePara(runsXml));
        } else {
          const runsXml = parseInlineMdRunsForDocx(trimmed, registerHyperlink);
          bodyParts.push(docxPara(runsXml, { before: 20, after: 80, line: 276 }));
        }
      });

      // Скачиваем и прикрепляем изображения в конце документа (оригинальные байты без сжатия!)
      const rawImgs = (post.images || []).filter(isRealPostPhoto);
      const mediaEntries = [];
      const extsUsed = new Set();
      let docPrId = 10;

      if (rawImgs.length) {
        const loadedImgs = [];
        for (const imgUrl of rawImgs) {
          const obj = await fetchOriginalImageBytesForDocx(imgUrl);
          if (obj) loadedImgs.push(obj);
        }

        if (loadedImgs.length) {
          bodyParts.push(docxPara(
            docxRun(t("Прикреплённые изображения", "Biriktirilgan rasmlar"), { bold: true, sz: 24, color: "334155" }),
            { before: 200, after: 120, borderBottom: true }
          ));

          // Рабочая ширина листа A4 с полями 2см слева/справа: 17 см ≈ 6120000 EMU
          const maxPageWidthEmu = 6050000;
          const maxPageHeightEmu = 8200000;

          loadedImgs.forEach((im, idx) => {
            const imgNum = idx + 1;
            const fileName = `media/tg_img_${imgNum}.${im.ext}`;
            const rId = `rId${nextRelNum++}`;
            rels.push({ id: rId, type: "image", target: fileName });
            mediaEntries.push({ name: `word/${fileName}`, data: im.bytes });
            extsUsed.add(im.ext);

            // Исконный размер в EMU (1px @ 96dpi = 9525 EMU), с аккуратным вписыванием в лист A4 если оригинал шире страницы
            let cx = Math.round(im.width * 9525);
            let cy = Math.round(im.height * 9525);
            if (cx > maxPageWidthEmu) {
              const k = maxPageWidthEmu / cx;
              cx = Math.round(cx * k);
              cy = Math.round(cy * k);
            }
            if (cy > maxPageHeightEmu) {
              const k = maxPageHeightEmu / cy;
              cx = Math.round(cx * k);
              cy = Math.round(cy * k);
            }

            const curId = docPrId++;
            const drawingXml = `<w:r><w:drawing><wp:inline distT="0" distB="0" distL="0" distR="0"><wp:extent cx="${cx}" cy="${cy}"/><wp:effectExtent l="0" t="0" r="0" b="0"/><wp:docPr id="${curId}" name="PostImage${imgNum}"/><wp:cNvGraphicFramePr><a:graphicFrameLocks xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" noChangeAspect="1"/></wp:cNvGraphicFramePr><a:graphic xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main"><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:pic xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:nvPicPr><pic:cNvPr id="${curId}" name="tg_img_${imgNum}.${im.ext}"/><pic:cNvPicPr/></pic:nvPicPr><pic:blipFill><a:blip r:embed="${rId}"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill><pic:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="${cx}" cy="${cy}"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></pic:spPr></pic:pic></a:graphicData></a:graphic></wp:inline></w:drawing></w:r>`;

            bodyParts.push(docxPara(drawingXml, { align: "center", before: 80, after: 140 }));
          });
        }
      }

      const documentXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing">
  <w:body>
    ${bodyParts.join("")}
    <w:sectPr>
      <w:pgSz w:w="11906" w:h="16838"/>
      <w:pgMar w:top="1134" w:right="1134" w:bottom="1134" w:left="1134" w:header="708" w:footer="708" w:gutter="0"/>
    </w:sectPr>
  </w:body>
</w:document>`;

      const extTypesXml = [...extsUsed].map(ext => {
        const mime = ext === "png" ? "image/png" : "image/jpeg";
        return `  <Default Extension="${ext}" ContentType="${mime}"/>`;
      }).join("\n");

      const contentTypesXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
${extTypesXml}
  <Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>
</Types>`;

      const rootRelsXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>
</Relationships>`;

      const docRelsItems = rels.map(r => {
        if (r.type === "hyperlink") {
          return `  <Relationship Id="${r.id}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/hyperlink" Target="${docxXmlEsc(r.target)}" TargetMode="External"/>`;
        }
        return `  <Relationship Id="${r.id}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="${r.target}"/>`;
      }).join("\n");

      const docRelsXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
${docRelsItems}
</Relationships>`;

      const zipEntries = [
        { name: "[Content_Types].xml", data: contentTypesXml },
        { name: "_rels/.rels", data: rootRelsXml },
        { name: "word/_rels/document.xml.rels", data: docRelsXml },
        { name: "word/document.xml", data: documentXml },
        ...mediaEntries
      ];

      const blob = buildDocxZipBlob(zipEntries);
      const idSlug = (post.url || "").split("/").filter(Boolean).slice(-2).join("_").replace(/[^A-Za-z0-9_-]/g, "") || post.id;
      const dlUrl = URL.createObjectURL(blob);
      triggerDownload(dlUrl, `Telegram_Post_${idSlug}_${post.date || "doc"}.docx`);
      setTimeout(() => URL.revokeObjectURL(dlUrl), 5000);
      showToast(t("Пост выгружен в Word (DOCX)", "Post Word (DOCX) formatida yuklab olindi"));
    } catch (err) {
      console.error("Ошибка экспорта поста в DOCX:", err);
      showToast(t("Не удалось сформировать DOCX", "DOCX faylni yaratib bölmadi"));
    } finally {
      if (btnEl) btnEl.disabled = false;
    }
  };

  // Апгрейд карточек Telegram-постов после renderTelegramSection():
  // 1) Ссылка -> красивая Telegram-плашка «Открыть источник» с тултипом URL
  // 2) Кнопка MS Word рядом с удалением
  // 3) Рендер Markdown (полужирный, курсив, ссылки, @каналы, цитаты, без эмодзи)
  function enhanceRenderedTelegramPosts() {
    const listEl = document.getElementById("tgPostsList");
    if (!listEl) return;

    listEl.querySelectorAll(".post-card").forEach(card => {
      if (card.dataset.tgEnhanced === "1") return;
      card.dataset.tgEnhanced = "1";

      // Определяем ID поста по кнопкам edit/delete или по data-post-id у .post-images или по URL
      let postId = "";
      const imgBox = card.querySelector(".post-images[data-post-id]");
      if (imgBox) postId = imgBox.getAttribute("data-post-id") || "";
      if (!postId) {
        const actBtn = card.querySelector("button[onclick*='openEditTgPostModal'], button[onclick*='deleteTgPost']");
        const oc = actBtn ? (actBtn.getAttribute("onclick") || "") : "";
        const m = oc.match(/\(['"]([^'"]+)['"]/);
        if (m && m[1]) postId = m[1];
      }
      const headLink = card.querySelector(".post-head a[href]");
      const postUrl = headLink ? (headLink.getAttribute("href") || "").trim() : "";

      const postObj = postId
        ? (appState.tgPosts || []).find(p => p.id === postId)
        : (appState.tgPosts || []).find(p => p.url === postUrl);
      if (!postObj) return;
      postId = postObj.id;

      // 1. Заменяем ссылку в шапке на Telegram-плашку «Открыть источник» (в стиле .phone-tg-pill)
      const headLeft = card.querySelector(".post-head > div:first-child");
      if (headLeft && postObj.url) {
        const safeUrl = postObj.url.replace(/"/g, "&quot;");
        headLeft.innerHTML = `
          <a href="${safeUrl}" target="_blank" rel="noopener noreferrer" class="phone-tg-pill" title="${safeUrl}">
            ${getBrandIconSvg("telegram", 14, 14)}
            <span>${t("Открыть источник", "Manbani oçiş")}</span>
          </a>
          <span class="st-meta">• ${postObj.date || ""}</span>
        `;
      }

      // 2. Добавляем кнопку скачивания DOCX с иконкой MS Word рядом с кнопкой удаления
      const actionsBox = card.querySelector(".post-head-actions");
      if (actionsBox && !actionsBox.querySelector(".btn-tg-docx")) {
        const docBtn = document.createElement("button");
        docBtn.type = "button";
        docBtn.className = "btn-tg-docx";
        docBtn.setAttribute("title", t("Скачать пост в Word (DOCX)", "Postni Word (DOCX) formatida yuklab oliş"));
        docBtn.innerHTML = getBrandIconSvg("word", 16, 16);
        docBtn.onclick = () => exportTelegramPostDocx(postId, docBtn);

        const delBtn = actionsBox.querySelector(".btn-del-icon");
        if (delBtn) {
          actionsBox.insertBefore(docBtn, delBtn);
        } else {
          actionsBox.appendChild(docBtn);
        }
      }

      // 3. Преобразуем текст поста в оформленный Markdown HTML (без эмодзи, с цитатами, ссылками и @каналами)
      const bodyP = card.querySelector(":scope > p");
      if (bodyP) {
        const mdWrap = document.createElement("div");
        mdWrap.className = "tg-post-body-md";
        mdWrap.innerHTML = renderTelegramMarkdownHtml(postObj.text || "");
        bodyP.replaceWith(mdWrap);
      }
    });
  }

  const _origRenderTgSection = window.renderTelegramSection;
  if (typeof _origRenderTgSection === "function") {
    window.renderTelegramSection = function() {
      _origRenderTgSection.apply(this, arguments);
      enhanceRenderedTelegramPosts();
    };
  }

  const _origRenderAll = window.renderAllViews;
  window.renderAllViews = function() {
    _origRenderAll.apply(this, arguments);
    transformStudentRowActionsToDropdown();
    enhanceRenderedTelegramPosts();
    renderPortalLegalDisclaimer();
    updateDynamicPortalLogo();
    upgradePlainEmptyStates();
    requestAnimationFrame(fitTutorKpiTableHeight);
  };

  ensureEnhancementsStyles();
  renderPortalLegalDisclaimer();
  updateDynamicPortalLogo();
  transformStudentRowActionsToDropdown();
  enhanceRenderedTelegramPosts();
  if (typeof updateChatIndicators === "function") updateChatIndicators();
  requestAnimationFrame(fitTutorKpiTableHeight);
  window.addEventListener("resize", fitTutorKpiTableHeight);
  const shellEl = document.getElementById("appShell");
  if (shellEl && typeof MutationObserver !== "undefined") {
    const emptyObs = new MutationObserver(() => {
      transformStudentRowActionsToDropdown();
      enhanceRenderedTelegramPosts();
      upgradePlainEmptyStates();
      fitTutorKpiTableHeight();
    });
    emptyObs.observe(shellEl, { childList: true, subtree: true });
  }
  if (currentUser) tryOpenPendingQrRoom();
})();
