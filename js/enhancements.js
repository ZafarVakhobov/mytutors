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


      /* Фикс панели фильтров и поиска во вкладке «Все студенты» (ровная 2-строчная сетка для всех ролей, включая тюторов) */
      .st-all-toolbar {
        display: flex;
        flex-wrap: wrap;
        align-items: flex-start;
        gap: 10px;
      }
      .st-search-group {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 8px;
        flex: 1 1 360px;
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
        flex: 0 1 auto;
      }
      #studentsAllToolbar {
        flex-direction: column;
        align-items: stretch;
        gap: 10px;
      }
      #studentsAllToolbar .st-search-group {
        flex: 0 0 auto;
        width: 100%;
      }
      #studentsAllToolbar .st-search-box {
        flex: 1 1 280px;
      }
      #studentsAllToolbar .st-all-filters {
        flex: 0 0 auto;
        width: 100%;
      }
      #studentsAllToolbar #stGroupPassportBtn {
        margin-left: auto;
      }
      @media (max-width: 1120px) {
        #studentsAllToolbar #stGroupPassportBtn {
          margin-left: 0;
        }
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
        align-items: center;
        justify-content: space-between;
        gap: 20px;
      }
      .portal-legal-texts {
        display: flex;
        flex-direction: column;
        gap: 7px;
        flex: 1;
        min-width: 0;
      }
      .portal-author-sig-wrap {
        flex-shrink: 0;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        padding: 4px 6px;
        border-radius: 10px;
        cursor: pointer;
        user-select: none;
        transition: transform 0.22s cubic-bezier(0.22, 1, 0.36, 1);
      }
      .portal-author-sig-wrap:hover {
        background: transparent;
        transform: translateY(-2px) scale(1.04);
      }
      .portal-author-sig-img {
        display: block;
        height: 40px;
        width: auto;
        aspect-ratio: 256 / 158.47;
        opacity: 0.8;
        transition: opacity 0.22s ease, filter 0.22s ease;
        pointer-events: none;
      }
      .portal-author-sig-wrap:hover .portal-author-sig-img {
        opacity: 1;
        filter: none;
      }
      body.dark .portal-author-sig-wrap:hover .portal-author-sig-img {
        filter: brightness(1.15);
      }
      @media (max-width: 768px) {
        .portal-legal-inner {
          flex-direction: column;
          align-items: flex-start;
          gap: 12px;
        }
        .portal-author-sig-img {
          height: 36px;
        }
      }
      .author-hc-name-row {
        display: inline-flex;
        align-items: center;
        gap: 5px;
      }
      .author-verified-badge {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        color: var(--accent, #ff6b3d);
        flex-shrink: 0;
        transition: color 0.2s ease;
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


      /* ---------- 15. КОМАНДНАЯ ПАЛИТРА CTRL+K ---------- */
      .cmd-hints-bar {
        display: flex;
        flex-direction: column;
        gap: 10px;
        padding: 14px 6px 6px;
      }
      .cmd-hints-title {
        font-size: 11px;
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 0.05em;
        color: var(--text-muted);
      }
      .cmd-hints-pills {
        display: flex;
        flex-wrap: wrap;
        gap: 7px;
      }
      .cmd-hint-chip {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 6px 11px;
        border-radius: 10px;
        border: 1px solid var(--border);
        background: var(--surface-alt);
        color: var(--text);
        font-family: inherit;
        font-size: 12px;
        font-weight: 600;
        cursor: pointer;
        transition: border-color 0.15s ease, background 0.15s ease, color 0.15s ease, transform 0.15s ease;
      }
      .cmd-hint-chip:hover {
        border-color: var(--accent);
        color: var(--accent);
        background: rgba(255, 107, 61, 0.08);
        transform: translateY(-1px);
      }
      .cmd-hint-chip code {
        font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
        font-size: 11.5px;
        color: var(--accent);
        font-weight: 700;
      }
      .gs-item.gs-kbd-active {
        background: rgba(255, 107, 61, 0.1) !important;
        border-color: rgba(255, 107, 61, 0.42) !important;
        box-shadow: 0 0 0 1px rgba(255, 107, 61, 0.18);
      }
      .gs-cmd-icon {
        width: 32px;
        height: 32px;
        border-radius: 9px;
        background: var(--surface-alt);
        border: 1px solid var(--border);
        color: var(--accent);
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
      }

      /* ---------- 16. LIGHTBOX PRO (ЗУМ, ПОВОРОТ 90°, СКАЧИВАНИЕ, СТРЕЛКИ) ---------- */
      #lightboxModal {
        user-select: none;
      }
      #lightboxModal #lightboxImg {
        transition: transform 0.18s cubic-bezier(0.22, 1, 0.36, 1);
        transform-origin: center center;
        will-change: transform;
        cursor: zoom-in;
      }
      #lightboxModal #lightboxImg.lb-zoomed {
        cursor: grab;
      }
      #lightboxModal #lightboxImg.lb-dragging {
        transition: none !important;
        cursor: grabbing;
      }
      .lb-pro-toolbar {
        position: fixed;
        top: 18px;
        left: 50%;
        transform: translateX(-50%);
        z-index: 2100;
        display: flex;
        align-items: center;
        gap: 6px;
        padding: 6px 10px;
        border-radius: 999px;
        background: rgba(15, 23, 42, 0.72);
        backdrop-filter: blur(14px);
        -webkit-backdrop-filter: blur(14px);
        border: 1px solid rgba(255, 255, 255, 0.16);
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.35);
        color: #ffffff;
      }
      .lb-pro-btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 5px;
        height: 32px;
        min-width: 32px;
        padding: 0 8px;
        border: none;
        border-radius: 999px;
        background: rgba(255, 255, 255, 0.08);
        color: #ffffff;
        font-family: inherit;
        font-size: 12px;
        font-weight: 600;
        cursor: pointer;
        transition: background 0.15s ease, transform 0.15s ease;
      }
      .lb-pro-btn:hover {
        background: rgba(255, 255, 255, 0.22);
        transform: translateY(-1px);
      }
      .lb-pro-sep {
        width: 1px;
        height: 18px;
        background: rgba(255, 255, 255, 0.18);
        margin: 0 2px;
      }
      .lb-pro-counter {
        font-size: 12px;
        font-weight: 700;
        padding: 0 6px;
        color: rgba(255, 255, 255, 0.92);
        white-space: nowrap;
      }
      .lb-pro-nav {
        position: fixed;
        top: 50%;
        transform: translateY(-50%);
        z-index: 2100;
        width: 44px;
        height: 44px;
        border-radius: 50%;
        border: 1px solid rgba(255, 255, 255, 0.2);
        background: rgba(15, 23, 42, 0.65);
        backdrop-filter: blur(12px);
        -webkit-backdrop-filter: blur(12px);
        color: #ffffff;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        transition: background 0.16s ease, transform 0.16s ease;
      }
      .lb-pro-nav:hover {
        background: rgba(255, 107, 61, 0.88);
        border-color: transparent;
        transform: translateY(-50%) scale(1.06);
      }
      .lb-pro-nav.prev { left: 22px; }
      .lb-pro-nav.next { right: 22px; }
      @media (max-width: 640px) {
        .lb-pro-nav.prev { left: 10px; width: 38px; height: 38px; }
        .lb-pro-nav.next { right: 10px; width: 38px; height: 38px; }
        .lb-pro-toolbar { top: 12px; padding: 5px 8px; gap: 4px; }
      }

      /* ---------- 17. АУДИТОР ДУБЛЕЙ ---------- */
      .dup-group-card {
        padding: 13px 15px;
        border-radius: 14px;
        background: var(--surface-alt);
        border: 1px solid var(--border);
        margin-bottom: 10px;
      }
      .dup-group-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        flex-wrap: wrap;
        margin-bottom: 10px;
      }
      .dup-group-key {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        font-size: 13px;
        font-weight: 800;
        color: var(--text);
      }
      .dup-item-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        flex-wrap: wrap;
        padding: 9px 11px;
        border-radius: 10px;
        background: var(--surface);
        border: 1px solid var(--border);
        margin-bottom: 6px;
      }
      .dup-item-row:last-child {
        margin-bottom: 0;
      }
      .dup-item-actions {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        flex-shrink: 0;
      }

      /* ---------- 18. МАТОВОЕ СТЕКЛО (BACKDROP-FILTER BLUR) + ДИНАМИЧЕСКАЯ ТЕНЬ ШАПКИ ---------- */
      header.topbar {
        background: rgba(255, 255, 255, 0.8) !important;
        backdrop-filter: blur(14px) saturate(165%);
        -webkit-backdrop-filter: blur(14px) saturate(165%);
        transition: box-shadow 0.25s ease, background-color 0.25s ease, border-color 0.25s ease;
      }
      body.dark header.topbar {
        background: rgba(24, 27, 35, 0.78) !important;
      }
      header.topbar.topbar-scrolled {
        box-shadow: 0 10px 28px rgba(15, 23, 42, 0.085);
        border-bottom-color: rgba(148, 163, 184, 0.28);
      }
      body.dark header.topbar.topbar-scrolled {
        box-shadow: 0 12px 32px rgba(0, 0, 0, 0.42);
        border-bottom-color: rgba(148, 163, 184, 0.16);
      }
      .modal-backdrop {
        backdrop-filter: blur(6px);
        -webkit-backdrop-filter: blur(6px);
      }

      /* ---------- 19. КНОПКА «НАВЕРХ» С КОЛЬЦОМ ПРОГРЕССА ПРОКРУТКИ ---------- */
      .scroll-top-progress-btn {
        position: fixed;
        right: 22px;
        bottom: 78px;
        z-index: 880;
        width: 44px;
        height: 44px;
        padding: 0;
        border: none;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.88);
        backdrop-filter: blur(10px);
        -webkit-backdrop-filter: blur(10px);
        color: var(--text);
        box-shadow: 0 8px 22px rgba(15, 23, 42, 0.14);
        display: inline-flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        opacity: 0;
        pointer-events: none;
        transform: translateY(12px) scale(0.92);
        transition: opacity 0.22s ease, transform 0.22s ease, color 0.16s ease, box-shadow 0.16s ease;
      }
      body.dark .scroll-top-progress-btn {
        background: rgba(24, 27, 35, 0.88);
        box-shadow: 0 10px 26px rgba(0, 0, 0, 0.45);
      }
      .scroll-top-progress-btn.visible {
        opacity: 1;
        pointer-events: auto;
        transform: translateY(0) scale(1);
      }
      .scroll-top-progress-btn:hover {
        color: var(--accent);
        transform: translateY(-2px) scale(1.04);
        box-shadow: 0 12px 26px rgba(255, 107, 61, 0.24);
      }
      .scroll-top-ring {
        position: absolute;
        inset: 0;
        width: 44px;
        height: 44px;
        transform: rotate(-90deg);
        pointer-events: none;
      }
      .scroll-top-ring-track {
        fill: none;
        stroke: var(--border);
        stroke-width: 2.6;
      }
      .scroll-top-ring-fill {
        fill: none;
        stroke: var(--accent, #ff6b3d);
        stroke-width: 2.6;
        stroke-linecap: round;
        transition: stroke-dashoffset 0.08s linear;
      }
      @media (max-width: 768px) {
        .scroll-top-progress-btn {
          right: 14px;
          bottom: 76px;
          width: 40px;
          height: 40px;
        }
        .scroll-top-ring {
          width: 40px;
          height: 40px;
        }
      }


      /* ---------- 21. КРУГОВОЙ ПЕРЕХОД ТЕМЫ (VIEW TRANSITIONS API + FALLBACK) ---------- */
      ::view-transition-old(root),
      ::view-transition-new(root) {
        animation: none;
        mix-blend-mode: normal;
      }
      ::view-transition-old(root) {
        z-index: 1;
      }
      ::view-transition-new(root) {
        z-index: 9999;
      }
      html.theme-smooth-fade,
      html.theme-smooth-fade body,
      html.theme-smooth-fade .bento-card,
      html.theme-smooth-fade header.topbar,
      html.theme-smooth-fade .modal-box {
        transition: background-color 0.32s ease, color 0.32s ease, border-color 0.32s ease !important;
      }

      /* ---------- 22. ТОСТЫ 2.0 СО СТАТУСАМИ И ТАЙМЕРОМ (ПО ЦЕНТРУ ВНИЗУ) ---------- */
      #toastMsg {
        position: fixed !important;
        left: 50% !important;
        right: auto !important;
        bottom: 22px !important;
        transform: translateX(-50%) !important;
        z-index: 2600 !important;
        min-width: 240px;
        max-width: min(92vw, 480px);
        padding: 11px 16px 14px !important;
        border-radius: 14px !important;
        background: rgba(20, 23, 31, 0.86) !important;
        backdrop-filter: blur(14px) saturate(160%);
        -webkit-backdrop-filter: blur(14px) saturate(160%);
        border: 1px solid rgba(255, 255, 255, 0.14) !important;
        color: #f8fafc !important;
        box-shadow: 0 14px 36px rgba(15, 23, 42, 0.26) !important;
        overflow: hidden !important;
        pointer-events: auto;
        align-items: center;
        gap: 10px;
        font-size: 13px !important;
        font-weight: 600 !important;
        line-height: 1.4;
      }
      body.dark #toastMsg {
        background: rgba(24, 28, 39, 0.9) !important;
        border-color: rgba(148, 163, 184, 0.22) !important;
        box-shadow: 0 16px 40px rgba(0, 0, 0, 0.5) !important;
      }
      #toastMsg:not(.hidden) {
        display: inline-flex !important;
        animation: toast2PopIn 0.22s cubic-bezier(0.22, 1, 0.36, 1);
      }
      @keyframes toast2PopIn {
        from { opacity: 0; transform: translate(-50%, 10px) scale(0.96); }
        to { opacity: 1; transform: translate(-50%, 0) scale(1); }
      }
      .toast2-icon {
        width: 22px;
        height: 22px;
        border-radius: 50%;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
      }
      .toast2-icon.success { background: rgba(16, 185, 129, 0.2); color: #34d399; }
      .toast2-icon.warning { background: rgba(245, 158, 11, 0.22); color: #fbbf24; }
      .toast2-icon.error   { background: rgba(239, 68, 68, 0.22); color: #f87171; }
      .toast2-icon.loading { background: rgba(56, 189, 248, 0.2); color: #38bdf8; }
      .toast2-icon.loading svg { animation: toast2Spin 0.9s linear infinite; }
      @keyframes toast2Spin {
        from { transform: rotate(0deg); }
        to { transform: rotate(360deg); }
      }
      .toast2-text {
        flex: 1;
        word-break: break-word;
      }
      .toast2-progress {
        position: absolute;
        left: 0;
        right: 0;
        bottom: 0;
        height: 3px;
        transform-origin: left center;
        animation: toast2Shrink var(--toast-dur, 3200ms) linear forwards;
      }
      .toast2-progress.success { background: linear-gradient(90deg, #10b981, #34d399); }
      .toast2-progress.warning { background: linear-gradient(90deg, #f59e0b, #fbbf24); }
      .toast2-progress.error   { background: linear-gradient(90deg, #ef4444, #f87171); }
      .toast2-progress.loading { background: linear-gradient(90deg, #38bdf8, var(--accent, #ff6b3d)); }
      @keyframes toast2Shrink {
        from { transform: scaleX(1); }
        to { transform: scaleX(0); }
      }

      /* ---------- 23. ПОЛОСА СЕТЕВОЙ АКТИВНОСТИ ПО ВЕРХНЕМУ КРАЮ (TOP PROGRESS BAR) ---------- */
      .portal-top-progress {
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        height: 2px;
        z-index: 2700;
        pointer-events: none;
        opacity: 0;
        transition: opacity 0.22s ease;
      }
      .portal-top-progress.active {
        opacity: 1;
      }
      .portal-top-progress-fill {
        height: 100%;
        width: 0%;
        background: linear-gradient(90deg, var(--accent, #ff6b3d), #38bdf8, var(--accent, #ff6b3d));
        background-size: 200% 100%;
        box-shadow: 0 0 10px rgba(var(--accent-rgb, 255, 107, 61), 0.7);
        transition: width 0.24s cubic-bezier(0.22, 1, 0.36, 1);
        animation: topBarShimmer 1.4s linear infinite;
      }
      @keyframes topBarShimmer {
        0% { background-position: 0% 50%; }
        100% { background-position: 200% 50%; }
      }

      /* ---------- 24. ПАЛИТРА АКЦЕНТНОГО ЦВЕТА (ACCENT PICKER) ---------- */
      :root {
        --accent-rgb: 255, 107, 61;
      }
      .accent-picker-wrap {
        display: inline-flex;
        align-items: center;
        gap: 4px;
      }
      .accent-picker-btn {
        position: relative;
        width: 34px;
        height: 34px;
        border-radius: 50%;
        border: 1px solid var(--border);
        background: var(--surface-alt);
        display: inline-flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        transition: border-color 0.18s ease, transform 0.18s ease, background 0.18s ease;
      }
      .accent-picker-btn:hover,
      .accent-picker-btn.open {
        border-color: var(--accent);
        transform: scale(1.04);
      }
      .accent-picker-dot {
        width: 14px;
        height: 14px;
        border-radius: 50%;
        background: var(--accent, #ff6b3d);
        box-shadow: 0 0 0 2.5px var(--surface), 0 0 0 4px rgba(var(--accent-rgb, 255, 107, 61), 0.35);
        transition: background 0.2s ease, box-shadow 0.2s ease;
      }
      .accent-picker-tray {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        max-width: 0;
        opacity: 0;
        overflow: hidden;
        padding: 0;
        pointer-events: none;
        transition: max-width 0.28s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.2s ease, padding 0.25s ease;
      }
      .accent-picker-tray.open {
        max-width: 170px;
        opacity: 1;
        padding: 0 4px 0 4px;
        pointer-events: auto;
      }
      .accent-swatch {
        width: 20px;
        height: 20px;
        border-radius: 50%;
        border: 2px solid transparent;
        cursor: pointer;
        flex-shrink: 0;
        transition: transform 0.16s ease, box-shadow 0.16s ease;
      }
      .accent-swatch:hover {
        transform: scale(1.16);
      }
      .accent-swatch.active {
        box-shadow: 0 0 0 2px var(--surface), 0 0 0 4px var(--sw-c);
        transform: scale(1.08);
      }
      /* Аккуратная привязка кастомного акцента к ключевым элементам при выборе не-дефолтного цвета */
      html[data-portal-accent]:not([data-portal-accent="orange"]) .btn-orange {
        background: var(--accent) !important;
        box-shadow: 0 6px 16px rgba(var(--accent-rgb), 0.28);
      }
      html[data-portal-accent]:not([data-portal-accent="orange"]) .btn-orange:hover {
        background: var(--accent-hover, var(--accent)) !important;
      }
      html[data-portal-accent]:not([data-portal-accent="orange"]) .brand-logo {
        background: var(--accent) !important;
      }
      html[data-portal-accent="blue"] .topbar-brand:hover .brand-logo,
      html[data-portal-accent="blue"] .brand-logo:hover {
        background: #4f46e5 !important;
        box-shadow: 0 6px 18px rgba(79, 70, 229, 0.36);
      }
      html[data-portal-accent]:not([data-portal-accent="orange"]) .chat-tab-pill.active,
      html[data-portal-accent]:not([data-portal-accent="orange"]) .page-btn.active {
        background: var(--accent) !important;
        border-color: var(--accent) !important;
      }
      html[data-portal-accent]:not([data-portal-accent="orange"]) .dh-chip.active {
        background: rgba(var(--accent-rgb), 0.14);
        border-color: var(--accent);
        color: var(--accent);
      }

      /* ---------- 25. МЯГКИЙ ГРАДИЕНТНЫЙ ФОН (MESH AURA) НА ЭКРАНЕ ВХОДА ---------- */
      #authScreen {
        position: relative;
        overflow: hidden;
      }
      #authScreen > :not(.auth-mesh-aura) {
        position: relative;
        z-index: 2;
      }
      .auth-mesh-aura {
        position: absolute;
        inset: 0;
        z-index: 0;
        pointer-events: none;
        overflow: hidden;
      }
      .auth-mesh-aura span {
        position: absolute;
        border-radius: 50%;
        filter: blur(76px);
        opacity: 0.42;
        will-change: transform;
      }
      body.dark .auth-mesh-aura span {
        opacity: 0.22;
      }
      .auth-mesh-aura span:nth-child(1) {
        width: 46vw;
        height: 46vw;
        max-width: 560px;
        max-height: 560px;
        top: -14%;
        left: -8%;
        background: radial-gradient(circle, rgba(var(--accent-rgb, 255, 107, 61), 0.65) 0%, rgba(255, 180, 120, 0) 72%);
        animation: meshDriftA 19s ease-in-out infinite alternate;
      }
      .auth-mesh-aura span:nth-child(2) {
        width: 44vw;
        height: 44vw;
        max-width: 540px;
        max-height: 540px;
        bottom: -16%;
        right: -6%;
        background: radial-gradient(circle, rgba(56, 189, 248, 0.58) 0%, rgba(37, 99, 235, 0) 72%);
        animation: meshDriftB 23s ease-in-out infinite alternate;
      }
      .auth-mesh-aura span:nth-child(3) {
        width: 36vw;
        height: 36vw;
        max-width: 440px;
        max-height: 440px;
        top: 38%;
        left: 44%;
        background: radial-gradient(circle, rgba(168, 85, 247, 0.44) 0%, rgba(168, 85, 247, 0) 72%);
        animation: meshDriftC 27s ease-in-out infinite alternate;
      }
      @keyframes meshDriftA {
        0% { transform: translate3d(0, 0, 0) scale(1); }
        100% { transform: translate3d(9%, 11%, 0) scale(1.12); }
      }
      @keyframes meshDriftB {
        0% { transform: translate3d(0, 0, 0) scale(1); }
        100% { transform: translate3d(-10%, -8%, 0) scale(1.14); }
      }
      @keyframes meshDriftC {
        0% { transform: translate3d(0, 0, 0) scale(0.95); }
        100% { transform: translate3d(-12%, 8%, 0) scale(1.1); }
      }
      @media (prefers-reduced-motion: reduce) {
        .auth-mesh-aura span { animation: none !important; }
      }

      /* ---------- 26. СТЕКЛЯННЫЕ СКРОЛЛБАРЫ (CUSTOM THIN SCROLLBARS) ---------- */
      * {
        scrollbar-width: thin;
        scrollbar-color: rgba(100, 116, 139, 0.34) transparent;
      }
      body.dark * {
        scrollbar-color: rgba(148, 163, 184, 0.28) transparent;
      }
      ::-webkit-scrollbar {
        width: 6px;
        height: 6px;
      }
      ::-webkit-scrollbar-track {
        background: transparent;
      }
      ::-webkit-scrollbar-thumb {
        background: rgba(100, 116, 139, 0.28);
        border-radius: 999px;
      }
      ::-webkit-scrollbar-thumb:hover {
        background: rgba(var(--accent-rgb, 255, 107, 61), 0.62);
      }
      body.dark ::-webkit-scrollbar-thumb {
        background: rgba(148, 163, 184, 0.24);
      }
      body.dark ::-webkit-scrollbar-thumb:hover {
        background: rgba(var(--accent-rgb, 255, 107, 61), 0.72);
      }
      .top-nav::-webkit-scrollbar {
        display: none;
      }

      /* ---------- 27. ВСПЛЫВАЮЩАЯ МИНИ-КАРТОЧКА СТУДЕНТА (HOVER CARD) ---------- */
      .st-hover-card {
        position: fixed;
        z-index: 1520;
        width: 326px;
        max-width: calc(100vw - 24px);
        padding: 13px;
        border-radius: 16px;
        background: rgba(255, 255, 255, 0.94);
        backdrop-filter: blur(16px) saturate(165%);
        -webkit-backdrop-filter: blur(16px) saturate(165%);
        border: 1px solid var(--border);
        box-shadow: 0 18px 44px rgba(15, 23, 42, 0.16);
        color: var(--text);
        animation: stHoverCardIn 0.16s cubic-bezier(0.22, 1, 0.36, 1);
      }
      body.dark .st-hover-card {
        background: rgba(24, 27, 35, 0.94);
        box-shadow: 0 20px 48px rgba(0, 0, 0, 0.52);
      }
      @keyframes stHoverCardIn {
        from { opacity: 0; transform: translateY(5px) scale(0.97); }
        to { opacity: 1; transform: translateY(0) scale(1); }
      }
      .st-hc-top {
        display: flex;
        align-items: flex-start;
        gap: 11px;
      }
      .st-hc-photo {
        width: 54px;
        height: 72px;
        border-radius: 10px;
        overflow: hidden;
        flex-shrink: 0;
        background: var(--surface-alt);
        border: 1px solid var(--border);
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 16px;
        font-weight: 800;
        color: var(--text-muted);
      }
      .st-hc-photo img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
      }
      .st-hc-info {
        flex: 1;
        min-width: 0;
      }
      .st-hc-name {
        font-size: 13.5px;
        font-weight: 800;
        line-height: 1.3;
        color: var(--text);
        margin-bottom: 3px;
      }
      .st-hc-meta {
        font-size: 12px;
        color: var(--text-muted);
        line-height: 1.4;
      }
      .st-hc-housing {
        margin-top: 6px;
        font-size: 12px;
        color: var(--text);
        padding: 5px 8px;
        border-radius: 8px;
        background: var(--surface-alt);
        border: 1px solid var(--border);
        line-height: 1.35;
      }
      .st-hc-badges {
        display: flex;
        flex-wrap: wrap;
        gap: 5px;
        margin-top: 9px;
      }
      .st-hc-foot {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        margin-top: 10px;
        padding-top: 9px;
        border-top: 1px solid var(--border);
      }
      .st-hc-open-btn {
        padding: 5px 10px;
        border-radius: 8px;
        border: 1px solid var(--border);
        background: var(--surface-alt);
        color: var(--text);
        font-family: inherit;
        font-size: 12px;
        font-weight: 600;
        cursor: pointer;
        transition: border-color 0.15s ease, color 0.15s ease;
      }
      .st-hc-open-btn:hover {
        border-color: var(--accent);
        color: var(--accent);
      }


      /* Кликабельная фраза о шифровании в футере + модальное окно безопасности */
      .legal-sec-trigger {
        display: inline;
        padding: 0;
        margin: 0;
        border: none;
        border-bottom: 1px dotted transparent;
        background: transparent;
        color: inherit;
        font: inherit;
        line-height: inherit;
        cursor: pointer;
        transition: color 0.16s ease, border-color 0.16s ease;
      }
      .legal-sec-trigger:hover,
      .legal-sec-trigger:focus-visible {
        color: var(--text);
        border-bottom-color: #10b981;
        outline: none;
      }
      #securityInfoModal .modal-box {
        max-width: 500px;
        overflow: hidden;
      }
      .sec-modal-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 14px;
        padding: 18px 20px;
        background: linear-gradient(135deg, rgba(16, 185, 129, 0.11) 0%, rgba(56, 189, 248, 0.08) 100%);
        border-bottom: 1px solid var(--border);
      }
      body.dark .sec-modal-head {
        background: linear-gradient(135deg, rgba(16, 185, 129, 0.16) 0%, rgba(56, 189, 248, 0.11) 100%);
      }
      .sec-modal-head-left {
        display: flex;
        align-items: center;
        gap: 12px;
      }
      .sec-modal-shield {
        width: 42px;
        height: 42px;
        border-radius: 13px;
        background: linear-gradient(135deg, #10b981, #059669);
        color: #ffffff;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        box-shadow: 0 6px 16px rgba(16, 185, 129, 0.28);
      }
      .sec-modal-title {
        font-size: 16px;
        font-weight: 800;
        color: var(--text);
        margin: 0;
        line-height: 1.25;
      }
      .sec-modal-sub {
        font-size: 12px;
        color: var(--text-muted);
        margin-top: 2px;
      }
      .sec-modal-body {
        padding: 18px 20px;
        display: flex;
        flex-direction: column;
        gap: 12px;
      }
      .sec-info-lead {
        font-size: 13.5px;
        font-weight: 600;
        color: var(--text);
        line-height: 1.5;
        margin: 0;
      }
      .sec-info-card {
        padding: 12px 14px;
        border-radius: 12px;
        background: var(--surface-alt);
        border: 1px solid var(--border);
        display: flex;
        flex-direction: column;
        gap: 10px;
      }
      .sec-info-p {
        font-size: 13px;
        line-height: 1.52;
        color: var(--text-muted);
        margin: 0;
      }
      .sec-info-p strong {
        color: var(--text);
        font-weight: 700;
      }
      .sec-tech-code {
        display: inline-block;
        padding: 1px 6px;
        border-radius: 6px;
        background: var(--surface);
        border: 1px solid var(--border);
        font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
        font-size: 11.5px;
        font-weight: 700;
        color: var(--text);
      }
      .sec-modal-foot {
        padding: 12px 20px 16px;
        border-top: 1px solid var(--border);
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
      }
      .sec-verified-pill {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 4px 10px;
        border-radius: 999px;
        background: rgba(16, 185, 129, 0.12);
        color: #059669;
        font-size: 11.5px;
        font-weight: 700;
      }
      body.dark .sec-verified-pill {
        background: rgba(16, 185, 129, 0.18);
        color: #34d399;
      }
      .sec-verified-pill.is-decrypting {
        background: rgba(56, 189, 248, 0.14);
        color: #0284c7;
      }
      body.dark .sec-verified-pill.is-decrypting {
        background: rgba(56, 189, 248, 0.2);
        color: #38bdf8;
      }
      .sec-verified-pill.is-decrypting svg {
        animation: toast2Spin 0.85s linear infinite;
      }
      .sec-modal-body.is-decrypting .sec-tech-code {
        border-color: rgba(16, 185, 129, 0.42);
        color: #059669;
      }
      body.dark .sec-modal-body.is-decrypting .sec-tech-code {
        border-color: rgba(52, 211, 153, 0.42);
        color: #34d399;
      }

      /* Пункт Mindmap в меню профиля и скрытие плашки синхронизации Google Drive */
      .portal-drive-pill-hidden {
        display: none !important;
      }
      .profile-mindmap-menu-item {
        text-decoration: none !important;
      }
      .profile-mindmap-menu-item .pm-mind-label {
        flex: 1;
        text-align: left;
      }
      .profile-mindmap-menu-item .pm-ext-icon {
        margin-left: auto;
        opacity: 0.48;
        flex-shrink: 0;
        transition: opacity 0.16s ease, transform 0.16s ease;
      }
      .profile-mindmap-menu-item:hover .pm-ext-icon {
        opacity: 0.95;
        transform: translate(1px, -1px);
      }

      /* ---------- 32-36. УПРАВЛЕНИЕ БАЗОЙ 1300+: ПРЕСЕТЫ, BULK ACTIONS, КОНТЕКСТНОЕ МЕНЮ, УМНЫЙ ПОИСК СУБВКЛАДОК ---------- */
      /* Панель сохранённых пресетов фильтров */
      .st-presets-bar {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 6px;
        margin-bottom: 12px;
        padding: 9px 12px;
        border-radius: 14px;
        background: var(--surface);
        border: 1px solid var(--border);
      }
      .st-presets-label {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        font-size: 11.5px;
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 0.04em;
        color: var(--text-muted);
        margin-right: 4px;
        white-space: nowrap;
      }
      .st-preset-chip {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        height: 29px;
        padding: 0 11px;
        border-radius: 999px;
        border: 1px solid var(--border);
        background: var(--surface-alt);
        color: var(--text);
        font-family: inherit;
        font-size: 12px;
        font-weight: 600;
        cursor: pointer;
        white-space: nowrap;
        transition: all 0.15s ease;
      }
      .st-preset-chip:hover {
        border-color: var(--accent);
        color: var(--accent);
      }
      .st-preset-chip.active {
        background: rgba(var(--accent-rgb, 255, 107, 61), 0.14);
        border-color: var(--accent);
        color: var(--accent);
      }
      .st-preset-chip .st-preset-cnt {
        padding: 1px 6px;
        border-radius: 999px;
        font-size: 10.5px;
        font-weight: 700;
        background: var(--surface);
        color: var(--text-muted);
        border: 1px solid var(--border);
      }
      .st-preset-chip.active .st-preset-cnt {
        background: var(--accent);
        color: #ffffff;
        border-color: transparent;
      }
      .st-preset-del {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 16px;
        height: 16px;
        margin-left: 2px;
        margin-right: -4px;
        border-radius: 50%;
        border: none;
        background: transparent;
        color: var(--text-muted);
        font-size: 13px;
        line-height: 1;
        cursor: pointer;
        padding: 0;
        transition: background 0.14s ease, color 0.14s ease;
      }
      .st-preset-del:hover {
        background: rgba(239, 68, 68, 0.16);
        color: #ef4444;
      }
      .st-preset-save-btn {
        margin-left: auto;
        display: inline-flex;
        align-items: center;
        gap: 5px;
        height: 29px;
        padding: 0 11px;
        border-radius: 999px;
        border: 1px dashed var(--accent);
        background: rgba(var(--accent-rgb, 255, 107, 61), 0.06);
        color: var(--accent);
        font-family: inherit;
        font-size: 12px;
        font-weight: 700;
        cursor: pointer;
        white-space: nowrap;
        transition: background 0.15s ease, transform 0.15s ease;
      }
      .st-preset-save-btn:hover {
        background: rgba(var(--accent-rgb, 255, 107, 61), 0.14);
        transform: translateY(-1px);
      }

      /* Умный поиск и фильтры в подвкладках (Жильё, Соцреестр, Волонтёры, Занятость) */
      .st-subtab-smart-bar {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 8px;
        padding: 10px 12px;
        margin: 12px 0 14px;
        border-radius: 16px;
        background: var(--surface);
        border: 1px solid var(--border);
        overflow: visible !important;
        position: relative;
        z-index: 15;
      }
      .st-subtab-search-wrap {
        position: relative;
        flex: 1 1 260px;
        min-width: 210px;
        display: flex;
        align-items: center;
      }
      .st-subtab-search-wrap > svg {
        position: absolute;
        left: 12px;
        color: var(--text-muted);
        pointer-events: none;
      }
      .st-subtab-search-input {
        width: 100%;
        height: 40px;
        padding: 0 32px 0 36px;
        border-radius: 12px;
        border: 1px solid var(--border);
        background: var(--surface-alt);
        color: var(--text);
        font-family: inherit;
        font-size: 13px;
        outline: none;
        transition: border-color 0.16s ease, box-shadow 0.16s ease, background 0.16s ease;
      }
      .st-subtab-search-input:focus {
        border-color: var(--accent);
        background: var(--surface);
        box-shadow: 0 0 0 3px rgba(var(--accent-rgb, 255, 107, 61), 0.14);
      }
      .st-subtab-search-clear {
        position: absolute;
        right: 8px;
        width: 22px;
        height: 22px;
        border-radius: 50%;
        border: none;
        background: var(--border);
        color: var(--text);
        display: inline-flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        padding: 0;
        transition: background 0.14s ease, color 0.14s ease;
      }
      .st-subtab-search-clear:hover {
        background: var(--accent);
        color: #ffffff;
      }
      .st-subtab-cselect {
        min-width: 145px;
        flex: 0 0 auto;
        position: relative;
      }
      .st-subtab-cselect.is-active > button,
      .st-subtab-cselect.is-active .cs-trigger {
        border-color: var(--accent) !important;
        color: var(--accent) !important;
      }
      .st-subtab-count-pill {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        height: 32px;
        padding: 0 11px;
        border-radius: 999px;
        background: var(--surface-alt);
        border: 1px solid var(--border);
        font-size: 12px;
        font-weight: 700;
        color: var(--text-muted);
        white-space: nowrap;
        margin-left: auto;
      }
      .st-subtab-count-pill strong {
        color: var(--text);
      }
      .st-subtab-reset-btn {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        height: 34px;
        padding: 0 11px;
        border-radius: 10px;
        border: 1px solid rgba(239, 68, 68, 0.3);
        background: rgba(239, 68, 68, 0.08);
        color: #ef4444;
        font-family: inherit;
        font-size: 12px;
        font-weight: 700;
        cursor: pointer;
        white-space: nowrap;
        transition: background 0.14s ease, border-color 0.14s ease;
      }
      .st-subtab-reset-btn:hover {
        background: rgba(239, 68, 68, 0.16);
        border-color: #ef4444;
      }
      #studentsContentArea .student-card.st-subtab-card-hidden,
      .st-subtab-card-hidden {
        display: none !important;
      }

      /* Растягивание поля поиска в «Должники» и «Выпускники» на всю доступную ширину */
      .st-stretch-search-row {
        display: flex !important;
        align-items: center !important;
        flex-wrap: wrap !important;
        gap: 10px !important;
        width: 100% !important;
        max-width: none !important;
        box-sizing: border-box !important;
      }
      .st-stretch-search-box {
        flex: 1 1 260px !important;
        max-width: none !important;
        width: auto !important;
        min-width: 240px !important;
      }
      .st-stretch-search-box input,
      .st-stretch-search-inner {
        width: 100% !important;
        max-width: none !important;
        box-sizing: border-box !important;
      }

      /* Скрытие бесполезной вкладки «Расписание (HEMIS)» */
      .portal-subtab-hidden {
        display: none !important;
      }

      /* Фикс подчёркивания имени студента: подчёркивается строго сам текст (underline), а не прямоугольный блок */
      #studentsContentArea .data-table .st-name-clickable,
      #studentsAllTableContainer .st-name-clickable {
        border-bottom: none !important;
        text-decoration-line: underline !important;
        text-decoration-style: dotted !important;
        text-decoration-color: rgba(148, 163, 184, 0.72) !important;
        text-decoration-thickness: 1.4px !important;
        text-underline-offset: 3px !important;
        text-decoration-skip-ink: auto;
      }
      #studentsContentArea .data-table .st-name-clickable:hover,
      #studentsAllTableContainer .st-name-clickable:hover {
        border-bottom: none !important;
        text-decoration-color: var(--accent, #ff6b3d) !important;
      }

      /* Дизайнерские текстовые поля и подписи в модалках enhancements */
      .eh-field-group {
        display: flex;
        flex-direction: column;
        gap: 7px;
      }
      .eh-field-label {
        display: block;
        font-size: 11.5px;
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 0.04em;
        color: var(--text-muted);
      }
      .eh-text-input {
        display: block;
        width: 100%;
        box-sizing: border-box;
        height: 42px;
        padding: 0 14px;
        border-radius: 12px;
        border: 1px solid var(--border);
        background: var(--surface-alt);
        color: var(--text);
        font-family: inherit;
        font-size: 13.5px;
        font-weight: 500;
        outline: none;
        transition: border-color 0.16s ease, box-shadow 0.16s ease, background-color 0.16s ease;
      }
      .eh-text-input:focus {
        border-color: var(--accent, #ff6b3d);
        background: var(--surface);
        box-shadow: 0 0 0 3px rgba(var(--accent-rgb, 255, 107, 61), 0.14);
      }

      /* Выравнивание текста по левому краю сразу правее иконок в фильтре по реакциям */
      .eh-react-filter-menu .eh-react-filter-item {
        display: flex !important;
        align-items: center !important;
        justify-content: flex-start !important;
        gap: 10px !important;
        text-align: left !important;
      }
      .eh-react-filter-menu .eh-react-filter-item > * {
        flex-shrink: 0;
      }
      .eh-react-filter-menu .eh-react-filter-item > :nth-child(2) {
        margin-left: 0 !important;
        margin-right: auto !important;
        text-align: left !important;
        flex: 1 1 auto;
      }
      .eh-react-filter-menu .eh-react-filter-item > :nth-child(3) {
        margin-left: auto !important;
      }

      /* Чекбоксы и выделение строк для массовых действий (Bulk Actions) */
      .bulk-cb-col {
        width: 40px !important;
        min-width: 40px !important;
        max-width: 40px !important;
        text-align: center !important;
        padding-left: 10px !important;
        padding-right: 6px !important;
      }
      .bulk-cb-input {
        width: 17px;
        height: 17px;
        border-radius: 5px;
        accent-color: var(--accent, #ff6b3d);
        cursor: pointer;
        vertical-align: middle;
        margin: 0;
      }
      .data-table tbody tr.bulk-row-selected {
        background: rgba(var(--accent-rgb, 255, 107, 61), 0.09) !important;
      }
      body.dark .data-table tbody tr.bulk-row-selected {
        background: rgba(var(--accent-rgb, 255, 107, 61), 0.15) !important;
      }

      /* Всплывающая нижняя стеклянная панель массовых действий */
      .bulk-action-bar {
        position: fixed;
        left: 50%;
        bottom: 24px;
        transform: translateX(-50%);
        z-index: 1480;
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 8px;
        max-width: min(95vw, 960px);
        padding: 10px 14px;
        border-radius: 18px;
        background: rgba(15, 23, 42, 0.88);
        backdrop-filter: blur(18px) saturate(170%);
        -webkit-backdrop-filter: blur(18px) saturate(170%);
        border: 1px solid rgba(255, 255, 255, 0.16);
        box-shadow: 0 18px 46px rgba(15, 23, 42, 0.34);
        color: #f8fafc;
        animation: bulkBarPopIn 0.2s cubic-bezier(0.22, 1, 0.36, 1);
      }
      @keyframes bulkBarPopIn {
        from { opacity: 0; transform: translate(-50%, 14px) scale(0.97); }
        to { opacity: 1; transform: translate(-50%, 0) scale(1); }
      }
      .bulk-count-pill {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        height: 32px;
        padding: 0 12px;
        border-radius: 999px;
        background: var(--accent, #ff6b3d);
        color: #ffffff;
        font-size: 12.5px;
        font-weight: 800;
        white-space: nowrap;
      }
      .bulk-bar-sep {
        width: 1px;
        height: 22px;
        background: rgba(255, 255, 255, 0.18);
        margin: 0 2px;
      }
      .bulk-act-btn {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        height: 32px;
        padding: 0 11px;
        border-radius: 10px;
        border: 1px solid rgba(255, 255, 255, 0.14);
        background: rgba(255, 255, 255, 0.08);
        color: #f8fafc;
        font-family: inherit;
        font-size: 12.5px;
        font-weight: 600;
        cursor: pointer;
        white-space: nowrap;
        transition: background 0.15s ease, border-color 0.15s ease, transform 0.15s ease;
      }
      .bulk-act-btn:hover {
        background: rgba(255, 255, 255, 0.18);
        border-color: rgba(255, 255, 255, 0.32);
        transform: translateY(-1px);
      }
      .bulk-act-btn.select-all-btn {
        border-style: dashed;
        border-color: rgba(56, 189, 248, 0.55);
        color: #7dd3fc;
      }
      .bulk-act-btn.select-all-btn:hover {
        background: rgba(56, 189, 248, 0.18);
        color: #ffffff;
      }
      .bulk-act-btn.close-btn {
        width: 32px;
        padding: 0;
        justify-content: center;
        color: rgba(248, 250, 252, 0.78);
      }
      .bulk-act-btn.close-btn:hover {
        background: rgba(239, 68, 68, 0.25);
        border-color: rgba(239, 68, 68, 0.55);
        color: #fca5a5;
      }
      @media (max-width: 768px) {
        .bulk-action-bar {
          bottom: 74px;
          padding: 9px 10px;
          gap: 6px;
        }
      }

      /* Контекстное меню по правому клику на строке / карточке студента */
      .st-ctx-menu {
        position: fixed;
        z-index: 1620;
        min-width: 248px;
        max-width: min(92vw, 290px);
        padding: 6px;
        border-radius: 15px;
        background: rgba(255, 255, 255, 0.96);
        backdrop-filter: blur(18px) saturate(170%);
        -webkit-backdrop-filter: blur(18px) saturate(170%);
        border: 1px solid var(--border);
        box-shadow: 0 18px 46px rgba(15, 23, 42, 0.2);
        display: flex;
        flex-direction: column;
        gap: 2px;
        animation: stDlPopIn 0.13s ease-out;
      }
      body.dark .st-ctx-menu {
        background: rgba(24, 27, 35, 0.96);
        box-shadow: 0 20px 50px rgba(0, 0, 0, 0.55);
      }
      .st-ctx-head {
        padding: 7px 10px 8px;
        margin-bottom: 3px;
        border-bottom: 1px solid var(--border);
      }
      .st-ctx-name {
        font-size: 13px;
        font-weight: 800;
        color: var(--text);
        line-height: 1.3;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .st-ctx-sub {
        font-size: 11.5px;
        color: var(--text-muted);
        margin-top: 2px;
      }
      .st-ctx-sep {
        height: 1px;
        background: var(--border);
        margin: 4px 6px;
      }
      .st-ctx-item {
        display: flex;
        align-items: center;
        gap: 9px;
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
        transition: background 0.13s ease, color 0.13s ease;
      }
      .st-ctx-item:hover {
        background: var(--surface-alt);
        color: var(--accent);
      }
      .st-ctx-item.danger {
        color: #dc2626;
      }
      .st-ctx-item.danger:hover {
        background: rgba(239, 68, 68, 0.12);
        color: #dc2626;
      }
      body.dark .st-ctx-item.danger {
        color: #f87171;
      }
      body.dark .st-ctx-item.danger:hover {
        background: rgba(239, 68, 68, 0.2);
        color: #fca5a5;
      }
      .bulk-act-btn.danger-btn {
        border-color: rgba(239, 68, 68, 0.48);
        background: rgba(239, 68, 68, 0.18);
        color: #fecaca;
      }
      .bulk-act-btn.danger-btn:hover {
        background: #ef4444;
        border-color: #ef4444;
        color: #ffffff;
      }
      .st-ctx-item svg {
        flex-shrink: 0;
      }
      .st-ctx-hint {
        margin-left: auto;
        font-size: 11px;
        color: var(--text-muted);
        font-weight: 500;
        max-width: 96px;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      /* Модальные окна массовых операций */
      .bulk-modal-chips {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        margin-top: 8px;
        max-height: 150px;
        overflow-y: auto;
      }
      .bulk-choice-chip {
        padding: 6px 11px;
        border-radius: 10px;
        border: 1px solid var(--border);
        background: var(--surface-alt);
        color: var(--text);
        font-family: inherit;
        font-size: 12.5px;
        font-weight: 600;
        cursor: pointer;
        transition: all 0.14s ease;
      }
      .bulk-choice-chip:hover,
      .bulk-choice-chip.active {
        border-color: var(--accent);
        background: rgba(var(--accent-rgb, 255, 107, 61), 0.14);
        color: var(--accent);
      }

      /* ---------- 38. ОДНОСТРАНИЧНАЯ СВОДКА ДЛЯ РУКОВОДСТВА (EXECUTIVE ONE-PAGER A4 / PDF) ---------- */
      .exec-op-btn {
        display: inline-flex;
        align-items: center;
        gap: 7px;
        height: 40px;
        padding: 0 14px;
        border-radius: 12px;
        border: 1px solid rgba(var(--accent-rgb, 255, 107, 61), 0.34);
        background: rgba(var(--accent-rgb, 255, 107, 61), 0.09);
        color: var(--accent, #ff6b3d);
        font-family: inherit;
        font-size: 13px;
        font-weight: 700;
        cursor: pointer;
        white-space: nowrap;
        transition: background 0.16s ease, border-color 0.16s ease, transform 0.15s ease, box-shadow 0.16s ease;
      }
      .exec-op-btn:hover {
        background: var(--accent, #ff6b3d);
        border-color: var(--accent, #ff6b3d);
        color: #ffffff;
        transform: translateY(-1px);
        box-shadow: 0 8px 20px rgba(var(--accent-rgb, 255, 107, 61), 0.25);
      }
      #execOnePagerModal .modal-box {
        max-width: 900px;
      }
      .exec-op-preview-wrap {
        background: var(--surface-alt);
        border-radius: 14px;
        padding: 16px;
        border: 1px solid var(--border);
        overflow-x: auto;
      }
      .exec-op-sheet {
        background: #ffffff;
        color: #0f172a;
        border-radius: 12px;
        border: 1px solid #e2e8f0;
        padding: 22px 24px;
        box-shadow: 0 10px 30px rgba(15, 23, 42, 0.08);
        font-family: inherit;
        min-width: 680px;
      }
      .exec-op-head {
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        gap: 16px;
        padding-bottom: 12px;
        border-bottom: 2px solid #0f172a;
        margin-bottom: 14px;
      }
      .exec-op-uni {
        font-size: 10.5px;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.06em;
        color: #475569;
        margin-bottom: 3px;
      }
      .exec-op-title {
        font-size: 18px;
        font-weight: 800;
        color: #0f172a;
        line-height: 1.2;
        margin: 0;
      }
      .exec-op-meta {
        text-align: right;
        font-size: 11px;
        color: #475569;
        line-height: 1.45;
        flex-shrink: 0;
      }
      .exec-op-meta strong {
        color: #0f172a;
      }
      .exec-op-kpi-grid {
        display: grid;
        grid-template-columns: repeat(6, minmax(0, 1fr));
        gap: 8px;
        margin-bottom: 14px;
      }
      .exec-op-kpi {
        padding: 10px 10px;
        border-radius: 10px;
        background: #f8fafc;
        border: 1px solid #e2e8f0;
      }
      .exec-op-kpi-lbl {
        font-size: 9.5px;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.04em;
        color: #64748b;
        line-height: 1.25;
      }
      .exec-op-kpi-val {
        font-size: 18px;
        font-weight: 800;
        color: #0f172a;
        margin-top: 3px;
        line-height: 1.15;
      }
      .exec-op-kpi-sub {
        font-size: 10px;
        color: #64748b;
        margin-top: 3px;
        line-height: 1.25;
      }
      .exec-op-two-col {
        display: grid;
        grid-template-columns: 1.05fr 1fr;
        gap: 12px;
        margin-bottom: 14px;
      }
      .exec-op-panel {
        padding: 12px 14px;
        border-radius: 11px;
        background: #f8fafc;
        border: 1px solid #e2e8f0;
      }
      .exec-op-panel-title {
        font-size: 11px;
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 0.05em;
        color: #334155;
        margin-bottom: 9px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
      }
      .exec-op-bar-row {
        display: grid;
        grid-template-columns: 124px 1fr 78px;
        align-items: center;
        gap: 8px;
        margin-bottom: 7px;
        font-size: 11.5px;
      }
      .exec-op-bar-row:last-child {
        margin-bottom: 0;
      }
      .exec-op-bar-track {
        height: 8px;
        border-radius: 999px;
        background: #e2e8f0;
        overflow: hidden;
      }
      .exec-op-bar-fill {
        height: 100%;
        border-radius: 999px;
      }
      .exec-op-bar-num {
        text-align: right;
        font-weight: 700;
        color: #0f172a;
        font-size: 11px;
        white-space: nowrap;
      }
      .exec-op-dh-head {
        display: flex;
        align-items: center;
        gap: 12px;
        margin-bottom: 9px;
      }
      .exec-op-dh-grid {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 6px;
      }
      .exec-op-dh-item {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 5px 8px;
        border-radius: 8px;
        background: #ffffff;
        border: 1px solid #e2e8f0;
        font-size: 11px;
        color: #334155;
      }
      .exec-op-dh-item strong {
        font-size: 11.5px;
      }
      .exec-op-table {
        width: 100%;
        border-collapse: collapse;
        font-size: 11px;
      }
      .exec-op-table th {
        text-align: left;
        padding: 6px 8px;
        background: #f1f5f9;
        color: #334155;
        font-weight: 800;
        font-size: 10px;
        text-transform: uppercase;
        letter-spacing: 0.03em;
        border-bottom: 1.5px solid #cbd5e1;
      }
      .exec-op-table td {
        padding: 6px 8px;
        border-bottom: 1px solid #e2e8f0;
        color: #0f172a;
      }
      .exec-op-table tr:last-child td {
        border-bottom: none;
      }
      .exec-op-score-pill {
        display: inline-block;
        padding: 2px 7px;
        border-radius: 999px;
        font-weight: 800;
        font-size: 10.5px;
      }
      .exec-op-foot {
        margin-top: 14px;
        padding-top: 10px;
        border-top: 1px solid #cbd5e1;
        display: flex;
        align-items: center;
        justify-content: space-between;
        font-size: 10.5px;
        color: #64748b;
      }

      /* ---------- 39. ВЫБОР ЛОКАЦИИ СЪЁМНОЙ КВАРТИРЫ НА КАРТЕ OSM (САМАРКАНД) ---------- */
      .rent-map-input-row {
        display: flex !important;
        align-items: center !important;
        gap: 8px !important;
        width: 100% !important;
      }
      .rent-map-input-row > input {
        flex: 1 1 auto !important;
        min-width: 0 !important;
        width: auto !important;
      }
      .rent-map-pick-btn {
        position: relative;
        flex: 0 0 auto;
        width: 42px;
        height: 42px;
        padding: 0;
        border-radius: 12px;
        border: 1px solid var(--border);
        background: var(--surface-alt);
        color: var(--text);
        display: inline-flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        transition: all 0.16s ease;
      }
      .rent-map-pick-btn:hover {
        border-color: var(--accent, #ff6b3d);
        background: rgba(var(--accent-rgb, 255, 107, 61), 0.12);
        color: var(--accent, #ff6b3d);
        transform: translateY(-1px);
      }
      .rent-map-pick-btn.has-coords {
        border-color: rgba(16, 185, 129, 0.55);
        background: rgba(16, 185, 129, 0.1);
        color: #059669;
      }
      body.dark .rent-map-pick-btn.has-coords {
        color: #34d399;
      }
      .rent-map-pick-btn.has-coords::after {
        content: "";
        position: absolute;
        top: 5px;
        right: 5px;
        width: 7px;
        height: 7px;
        border-radius: 50%;
        background: #10b981;
        box-shadow: 0 0 0 2px var(--surface);
      }
      #rentMapPickerModal {
        z-index: 1580 !important;
      }
      #rentMapPickerModal .modal-box {
        max-width: 860px;
        width: min(94vw, 860px);
        overflow: hidden;
      }
      .rmp-toolbar {
        display: flex;
        align-items: center;
        gap: 8px;
        flex-wrap: wrap;
        margin-bottom: 10px;
      }
      .rmp-search-wrap {
        position: relative;
        flex: 1 1 260px;
        display: flex;
        align-items: center;
        gap: 8px;
      }
      .rmp-map-stage {
        position: relative;
        width: 100%;
        height: min(58vh, 460px);
        min-height: 320px;
        border-radius: 14px;
        overflow: hidden;
        border: 1px solid var(--border);
        background: var(--surface-alt);
      }
      #rentOsmMapCanvas {
        width: 100%;
        height: 100%;
        z-index: 1;
        cursor: crosshair;
      }
      .rmp-hint-pill {
        position: absolute;
        top: 12px;
        left: 50%;
        transform: translateX(-50%);
        z-index: 450;
        display: inline-flex;
        align-items: center;
        gap: 7px;
        padding: 7px 14px;
        border-radius: 999px;
        background: rgba(15, 23, 42, 0.84);
        backdrop-filter: blur(10px);
        -webkit-backdrop-filter: blur(10px);
        color: #f8fafc;
        font-size: 12px;
        font-weight: 600;
        pointer-events: none;
        white-space: nowrap;
        max-width: calc(100% - 90px);
        overflow: hidden;
        text-overflow: ellipsis;
        box-shadow: 0 8px 22px rgba(15, 23, 42, 0.25);
      }
      .rmp-confirm-overlay {
        position: absolute;
        inset: 0;
        z-index: 520;
        background: rgba(15, 23, 42, 0.34);
        backdrop-filter: blur(3px);
        -webkit-backdrop-filter: blur(3px);
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 16px;
        animation: stDlPopIn 0.16s ease-out;
      }
      .rmp-confirm-overlay.hidden {
        display: none !important;
      }
      .rmp-confirm-card {
        width: min(100%, 400px);
        padding: 18px 20px;
        border-radius: 16px;
        background: var(--surface);
        border: 1px solid var(--border);
        box-shadow: 0 22px 54px rgba(15, 23, 42, 0.32);
        color: var(--text);
        display: flex;
        flex-direction: column;
        gap: 11px;
      }
      .rmp-confirm-head {
        display: flex;
        align-items: center;
        gap: 10px;
      }
      .rmp-confirm-ico {
        width: 38px;
        height: 38px;
        border-radius: 12px;
        background: rgba(var(--accent-rgb, 255, 107, 61), 0.14);
        color: var(--accent, #ff6b3d);
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
      }
      .rmp-confirm-title {
        font-size: 15px;
        font-weight: 800;
        color: var(--text);
        margin: 0;
        line-height: 1.25;
      }
      .rmp-confirm-coords {
        font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
        font-size: 12px;
        font-weight: 700;
        color: var(--accent, #ff6b3d);
        padding: 6px 10px;
        border-radius: 9px;
        background: var(--surface-alt);
        border: 1px solid var(--border);
        text-align: center;
      }
      .rmp-confirm-addr {
        font-size: 12.5px;
        line-height: 1.45;
        color: var(--text-muted);
        padding: 8px 10px;
        border-radius: 10px;
        background: var(--surface-alt);
        border: 1px solid var(--border);
      }
      .rmp-confirm-addr strong {
        color: var(--text);
      }
      .rmp-confirm-check {
        display: flex;
        align-items: center;
        gap: 8px;
        font-size: 12px;
        font-weight: 600;
        color: var(--text);
        cursor: pointer;
        user-select: none;
      }
      .rmp-confirm-check input {
        width: 16px;
        height: 16px;
        accent-color: var(--accent, #ff6b3d);
        cursor: pointer;
      }
      .rmp-confirm-actions {
        display: flex;
        align-items: center;
        justify-content: flex-end;
        gap: 8px;
        margin-top: 2px;
      }
      .rmp-custom-pin {
        background: transparent !important;
        border: none !important;
      }

      /* ---------- 40. КОНСТРУКТОР «СРОЧНЫХ ТАБЛИЦ» (ВЫБОР КОЛОНОК + DRAG-AND-DROP + ПРЕСЕТЫ + XLSX/DOCX) ---------- */
      #urgentTableBuilderModal {
        z-index: 1560 !important;
      }
      #urgentTableBuilderModal .modal-box {
        max-width: 1020px;
        width: min(95vw, 1020px);
      }
      .utb-btn-trigger {
        display: inline-flex;
        align-items: center;
        gap: 7px;
        height: 40px;
        padding: 0 13px;
        border-radius: 12px;
        border: 1px solid rgba(var(--accent-rgb, 255, 107, 61), 0.34);
        background: rgba(var(--accent-rgb, 255, 107, 61), 0.08);
        color: var(--accent, #ff6b3d);
        font-family: inherit;
        font-size: 13px;
        font-weight: 700;
        cursor: pointer;
        white-space: nowrap;
        transition: all 0.16s ease;
      }
      .utb-btn-trigger:hover {
        background: var(--accent, #ff6b3d);
        border-color: var(--accent, #ff6b3d);
        color: #ffffff;
        transform: translateY(-1px);
      }
      .utb-section {
        padding: 13px 15px;
        border-radius: 14px;
        background: var(--surface-alt);
        border: 1px solid var(--border);
        margin-bottom: 12px;
      }
      .utb-section-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex-wrap: wrap;
        gap: 8px;
        margin-bottom: 10px;
      }
      .utb-section-title {
        font-size: 11.5px;
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 0.04em;
        color: var(--text-muted);
      }
      .utb-presets-row {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 6px;
      }
      .utb-preset-chip {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        height: 31px;
        padding: 0 11px;
        border-radius: 999px;
        border: 1px solid var(--border);
        background: var(--surface);
        color: var(--text);
        font-family: inherit;
        font-size: 12px;
        font-weight: 600;
        cursor: pointer;
        transition: all 0.15s ease;
      }
      .utb-preset-chip:hover {
        border-color: var(--accent);
        color: var(--accent);
      }
      .utb-preset-chip.active {
        background: rgba(var(--accent-rgb, 255, 107, 61), 0.14);
        border-color: var(--accent);
        color: var(--accent);
      }
      .utb-preset-chip .utb-preset-x {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 16px;
        height: 16px;
        margin-right: -4px;
        border-radius: 50%;
        font-size: 13px;
        color: var(--text-muted);
      }
      .utb-preset-chip .utb-preset-x:hover {
        background: rgba(239, 68, 68, 0.16);
        color: #ef4444;
      }
      .utb-source-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex-wrap: wrap;
        gap: 10px;
        margin-bottom: 10px;
      }
      .utb-seg-group {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        padding: 3px;
        border-radius: 11px;
        background: var(--surface);
        border: 1px solid var(--border);
        flex-wrap: wrap;
      }
      .utb-seg-btn {
        height: 30px;
        padding: 0 11px;
        border: none;
        border-radius: 8px;
        background: transparent;
        color: var(--text-muted);
        font-family: inherit;
        font-size: 12px;
        font-weight: 700;
        cursor: pointer;
        transition: all 0.15s ease;
      }
      .utb-seg-btn.active {
        background: var(--accent, #ff6b3d);
        color: #ffffff;
      }
      .utb-seg-btn:disabled {
        opacity: 0.42;
        cursor: not-allowed;
      }
      .utb-count-badge {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        height: 32px;
        padding: 0 12px;
        border-radius: 999px;
        background: rgba(16, 185, 129, 0.12);
        border: 1px solid rgba(16, 185, 129, 0.32);
        color: #059669;
        font-size: 12.5px;
        font-weight: 700;
      }
      body.dark .utb-count-badge {
        color: #34d399;
      }
      .utb-count-badge.empty {
        background: rgba(239, 68, 68, 0.1);
        border-color: rgba(239, 68, 68, 0.28);
        color: #dc2626;
      }
      body.dark .utb-count-badge.empty {
        color: #f87171;
      }
      .utb-filters-grid {
        display: grid;
        grid-template-columns: repeat(4, minmax(0, 1fr));
        gap: 8px;
      }
      @media (max-width: 820px) {
        .utb-filters-grid {
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }
      }
      .utb-filters-grid .custom-select {
        width: 100%;
      }
      .utb-debt-toggle {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 7px;
        height: 40px;
        padding: 0 11px;
        border-radius: 12px;
        border: 1px solid var(--border);
        background: var(--surface);
        color: var(--text);
        font-family: inherit;
        font-size: 12px;
        font-weight: 600;
        cursor: pointer;
        transition: all 0.15s ease;
      }
      .utb-debt-toggle.active {
        border-color: #ef4444;
        background: rgba(239, 68, 68, 0.1);
        color: #dc2626;
      }
      body.dark .utb-debt-toggle.active {
        color: #f87171;
      }
      .utb-cols-split {
        display: grid;
        grid-template-columns: 1.15fr 1fr;
        gap: 12px;
        margin-bottom: 12px;
      }
      @media (max-width: 820px) {
        .utb-cols-split {
          grid-template-columns: 1fr;
        }
      }
      .utb-col-box {
        padding: 12px 14px;
        border-radius: 14px;
        background: var(--surface-alt);
        border: 1px solid var(--border);
        display: flex;
        flex-direction: column;
        gap: 8px;
        min-width: 0;
      }
      .utb-field-search {
        width: 100%;
        height: 34px;
        padding: 0 11px;
        border-radius: 9px;
        border: 1px solid var(--border);
        background: var(--surface);
        color: var(--text);
        font-family: inherit;
        font-size: 12.5px;
        outline: none;
      }
      .utb-field-search:focus {
        border-color: var(--accent);
      }
      .utb-avail-list {
        max-height: 270px;
        overflow-y: auto;
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 5px;
        padding-right: 2px;
      }
      @media (max-width: 560px) {
        .utb-avail-list {
          grid-template-columns: 1fr;
        }
      }
      .utb-avail-item {
        display: flex;
        align-items: center;
        gap: 7px;
        padding: 6px 8px;
        border-radius: 9px;
        border: 1px solid var(--border);
        background: var(--surface);
        font-size: 12px;
        font-weight: 600;
        color: var(--text);
        cursor: pointer;
        user-select: none;
        transition: border-color 0.14s ease, background 0.14s ease;
      }
      .utb-avail-item:hover {
        border-color: var(--accent);
      }
      .utb-avail-item.checked {
        border-color: rgba(var(--accent-rgb, 255, 107, 61), 0.45);
        background: rgba(var(--accent-rgb, 255, 107, 61), 0.08);
      }
      .utb-avail-item input {
        width: 15px;
        height: 15px;
        accent-color: var(--accent, #ff6b3d);
        margin: 0;
        flex-shrink: 0;
        cursor: pointer;
      }
      .utb-avail-item span {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .utb-order-list {
        max-height: 270px;
        overflow-y: auto;
        display: flex;
        flex-direction: column;
        gap: 5px;
        padding-right: 2px;
      }
      .utb-order-item {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 6px 8px;
        border-radius: 9px;
        border: 1px solid var(--border);
        background: var(--surface);
        font-size: 12.5px;
        font-weight: 600;
        color: var(--text);
        cursor: grab;
        transition: border-color 0.14s ease, transform 0.14s ease, opacity 0.14s ease, box-shadow 0.14s ease;
      }
      .utb-order-item:active {
        cursor: grabbing;
      }
      .utb-order-item.dragging {
        opacity: 0.45;
        transform: scale(0.98);
      }
      .utb-order-item.drag-over-top {
        box-shadow: inset 0 2.5px 0 var(--accent, #ff6b3d);
      }
      .utb-order-item.drag-over-bottom {
        box-shadow: inset 0 -2.5px 0 var(--accent, #ff6b3d);
      }
      .utb-drag-handle {
        display: inline-flex;
        align-items: center;
        color: var(--text-muted);
        flex-shrink: 0;
      }
      .utb-order-num {
        width: 20px;
        height: 20px;
        border-radius: 6px;
        background: var(--surface-alt);
        border: 1px solid var(--border);
        display: inline-flex;
        align-items: center;
        justify-content: center;
        font-size: 10.5px;
        font-weight: 800;
        color: var(--text-muted);
        flex-shrink: 0;
      }
      .utb-order-name {
        flex: 1;
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .utb-order-acts {
        display: inline-flex;
        align-items: center;
        gap: 3px;
        flex-shrink: 0;
      }
      .utb-mini-btn {
        width: 24px;
        height: 24px;
        padding: 0;
        border-radius: 6px;
        border: 1px solid var(--border);
        background: var(--surface-alt);
        color: var(--text-muted);
        display: inline-flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        transition: all 0.13s ease;
      }
      .utb-mini-btn:hover:not(:disabled) {
        border-color: var(--accent);
        color: var(--accent);
      }
      .utb-mini-btn.del:hover {
        border-color: #ef4444;
        background: rgba(239, 68, 68, 0.12);
        color: #ef4444;
      }
      .utb-mini-btn:disabled {
        opacity: 0.35;
        cursor: not-allowed;
      }
      .utb-meta-row {
        display: grid;
        grid-template-columns: 1.5fr auto;
        gap: 10px;
        align-items: end;
        margin-bottom: 12px;
      }
      @media (max-width: 680px) {
        .utb-meta-row {
          grid-template-columns: 1fr;
        }
      }
      .utb-preview-box {
        border-radius: 12px;
        border: 1px solid var(--border);
        background: var(--surface);
        overflow: auto;
        max-height: 210px;
      }
      .utb-preview-table {
        width: 100%;
        border-collapse: collapse;
        font-size: 11.5px;
      }
      .utb-preview-table th {
        position: sticky;
        top: 0;
        background: var(--surface-alt);
        color: var(--text);
        font-weight: 800;
        text-align: left;
        padding: 7px 10px;
        border-bottom: 1px solid var(--border);
        white-space: nowrap;
      }
      .utb-preview-table td {
        padding: 6px 10px;
        border-bottom: 1px solid var(--border);
        color: var(--text);
        white-space: nowrap;
        max-width: 240px;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .utb-preview-table tr:last-child td {
        border-bottom: none;
      }
      .utb-save-preset-inline {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 8px;
        padding: 10px 12px;
        margin-top: 8px;
        border-radius: 11px;
        background: var(--surface);
        border: 1px dashed var(--accent);
      }
      .utb-foot-wrap {
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex-wrap: wrap;
        gap: 8px;
        width: 100%;
      }
      .utb-foot-actions {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 8px;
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
      injectDuplicateAuditorButtons();
      injectUrgentTableBuilderButton();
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

    const secText = currentLang === "oz"
      ? `Portalning barça ma’lumotlari Google Apps Script, Firebase va Cloudflare himoyalangan bulut infratuzilmasi asosida kuçaytirilgan şifrlaş (Ultra Encryption) rejimida <button type="button" class="legal-sec-trigger" onclick="openSecurityInfoModal()">himoyalanadi va uzatiladi</button>.`
      : `Все данные портала <button type="button" class="legal-sec-trigger" onclick="openSecurityInfoModal()">защищены и передаются</button> в усиленном режиме шифрования (Ultra Encryption) на базе защищённой облачной инфраструктуры Google Apps Script, Firebase и Cloudflare.`;
    const legalText = t(
      "Логотипы и иконки Microsoft Office (Excel и Word), Google Drive и Telegram являются собственностью соответствующих правообладателей и используются исключительно для визуального обозначения форматов файлов, облачной синхронизации и способов связи.",
      "Microsoft Office (Excel va Word), Google Drive hamda Telegram logotiplari va ikonkalari tegişli huquq egalarining mulki bölib, faqat fayl formatlari, bulutli sinxronizatsiya va aloqa usullarini vizual belgilaş maqsadida qöllaniladi."
    );

    footer.innerHTML = `
      <div class="portal-legal-inner">
        <div class="portal-legal-texts">
          <div class="portal-legal-row sec">
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a12 12 0 0 0 8.5 3a12 12 0 0 1 -8.5 15a12 12 0 0 1 -8.5 -15a12 12 0 0 0 8.5 -3"/><path d="M9 12l2 2l4 -4"/></svg>
            <span>${secText}</span>
          </div>
          <div class="portal-legal-row">
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0"/><path d="M14 9.75a3.016 3.016 0 0 0 -4.163 .173a2.993 2.993 0 0 0 0 4.154a3.016 3.016 0 0 0 4.163 .173"/></svg>
            <span>${legalText}</span>
          </div>
        </div>
        <div class="portal-author-sig-wrap" id="portalAuthorSigTrigger" role="button" tabindex="0" aria-label="Zafarjon Vaxobov — Admin &amp; Developer">
          <img src="signature.svg" alt="LANIGIRO DESIGN" class="portal-author-sig-img" />
        </div>
      </div>
    `;
    bindAuthorSignatureHoverCard();
  }

  const _origSetLanguage = window.setLanguage;
  if (typeof _origSetLanguage === "function") {
    window.setLanguage = function(lang) {
      _origSetLanguage.apply(this, arguments);
      renderPortalLegalDisclaimer();
      updateDynamicPortalLogo();
      if (typeof syncProfileMenuMindmapAndDrive === "function") syncProfileMenuMindmapAndDrive();
      if (typeof renderFilterPresetsBar === "function") renderFilterPresetsBar();
      if (typeof ensureSubtabSmartToolbar === "function") ensureSubtabSmartToolbar();
      if (typeof renderBulkStudentsActionBar === "function") renderBulkStudentsActionBar();
      if (typeof normalizeExcelCsvButtonLabels === "function") normalizeExcelCsvButtonLabels(document);
      if (typeof hideHemisScheduleSubtab === "function") hideHemisScheduleSubtab();
      if (typeof stretchSubtabSearchInputs === "function") stretchSubtabSearchInputs();
      if (typeof fixReactionFilterMenuAlignment === "function") fixReactionFilterMenuAlignment();
      if (typeof injectExecutiveOnePagerButton === "function") injectExecutiveOnePagerButton();
      if (typeof patchStudentHousingModalUi === "function") patchStudentHousingModalUi();
      if (typeof injectUrgentTableBuilderButton === "function") injectUrgentTableBuilderButton();
      const stBtn = document.getElementById("scrollTopProgressBtn");
      if (stBtn) stBtn.setAttribute(stBtn.hasAttribute("data-smart-title") ? "data-smart-title" : "title", t("Наверх", "Yuqoriga"));
      const uDupBtn = document.getElementById("usersDupAuditorBtn");
      if (uDupBtn) {
        const sp = uDupBtn.querySelector("span");
        if (sp) sp.textContent = t("Аудитор дублей", "Dublikatlar auditori");
      }
      updateAccentPickerTitles();
      if (document.getElementById("securityInfoModal") && !document.getElementById("securityInfoModal").classList.contains("hidden")) renderSecurityInfoModalContent(true);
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
      if (typeof syncProfileMenuMindmapAndDrive === "function") syncProfileMenuMindmapAndDrive();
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


  // ---------- 15. КОМАНДНАЯ ПАЛИТРА CTRL+K С БЫСТРЫМИ КОМАНДАМИ (/) ----------
  window.exportQuickInspectionActDocx = function(dateFilter = "") {
    const cleanDate = String(dateFilter || "").trim();
    const dormLogs = isLeadershipRole()
      ? (appState.dormLogs || [])
      : (appState.dormLogs || []).filter(d => isUserInvolvedInLog(d, currentUser.id));
    const rentLogs = isLeadershipRole()
      ? (appState.rentLogs || [])
      : (appState.rentLogs || []).filter(r => isUserInvolvedInLog(r, currentUser.id));

    const cutoffMs = Date.now() - 30 * 86400000;
    const rows = [];

    const collectEntries = (list, kind) => {
      list.forEach(rec => {
        const entries = Array.isArray(rec.entries) && rec.entries.length
          ? rec.entries
          : [{ date: rec.date || "", category: rec.category || "", text: rec.notes || "", authorId: rec.tutorId }];
        entries.forEach(ent => {
          const d = String(ent.date || "").slice(0, 10);
          if (cleanDate) {
            if (!d.startsWith(cleanDate)) return;
          } else if (d) {
            const ts = new Date(d).getTime();
            if (!isNaN(ts) && ts < cutoffMs) return;
          }
          const author = (appState.users || []).find(u => u.id === (ent.authorId || rec.tutorId));
          rows.push({
            date: d || "—",
            kind: kind === "dorm" ? t("Общежитие", "Yotoqxona") : t("Аренда", "Ijara"),
            place: kind === "dorm"
              ? `${t("Комн. №", "Xona №")} ${rec.room || "—"}`
              : `${rec.studentName || "—"}${rec.address ? ` (${rec.address})` : ""}`,
            category: getLabelFromDict(DORM_CHECK_CATEGORIES, ent.category || rec.category || ""),
            text: ent.text || "",
            author: author ? author.name : "—"
          });
        });
      });
    };

    collectEntries(dormLogs, "dorm");
    collectEntries(rentLogs, "rent");
    rows.sort((a, b) => b.date.localeCompare(a.date));

    if (!rows.length) {
      if (typeof exportMonthlyTutorReportDocx === "function") {
        showToast(t("Записей обхода за период нет — формируем ежемесячный отчёт DOCX...", "Davr böyiça obxod qaydlari yöq — oylik DOCX hisobot tayyorlanmoqda..."));
        exportMonthlyTutorReportDocx();
      } else {
        showToast(t("Записей проверок жилья за выбранный период не найдено", "Tanlangan davrda turar joy tekşiruvlari topilmadi"));
      }
      return;
    }

    const todayStr = new Date().toLocaleDateString("ru-RU");
    const periodLabel = cleanDate || t("последние 30 дней", "oxirgi 30 kun");
    const parts = [];
    parts.push(docxPara(docxRun(t("СВОДНЫЙ АКТ ОБХОДА ЖИЛЬЯ СТУДЕНТОВ", "TALABALAR TURAR JOYINI ÖRGANIŞ YIĞMA DALOLATNOMASI"), { bold: true, sz: 28 }), { align: "center", after: 60 }));
    parts.push(docxPara(docxRun(`${t("Период", "Davr")}: ${periodLabel}  |  ${t("Сформировано", "Tuzilgan sana")}: ${todayStr}  |  ${t("Всего проверок", "Jami tekşiruvlar")}: ${rows.length}`, { sz: 22, color: "475569" }), { align: "center", after: 180 }));

    rows.forEach((r, i) => {
      parts.push(docxPara(
        docxRun(`${i + 1}. [${r.date}] ${r.kind} — ${r.place}`, { bold: true, sz: 24 }) +
        (r.category ? docxRun(` (${r.category})`, { italic: true, sz: 22, color: "2563EB" }) : ""),
        { before: 60, after: 30 }
      ));
      parts.push(docxPara(
        docxRun(`${r.text || "—"} `, { sz: 22 }) +
        docxRun(`(${t("Проверил", "Tekşiruvçi")}: ${r.author})`, { italic: true, sz: 20, color: "64748B" }),
        { left: 260, after: 80 }
      ));
    });

    parts.push(docxPara(docxRun("", { sz: 20 }), { before: 180, after: 80 }));
    parts.push(docxPara(docxRun(`${t("Тютор / Ответственный", "Tyutor / Mas’ul")}: ______________________   (${currentUser ? currentUser.name : ""})`, { sz: 24 }), { after: 80 }));
    parts.push(docxPara(docxRun(`${t("Комендант / Руководитель", "Komendant / Rahbar")}: ______________________`, { sz: 24 }), { after: 60 }));

    const blob = buildSimpleTemplateDocxBlob(parts.join(""));
    triggerDownload(URL.createObjectURL(blob), `Akt_obhoda_${cleanDate || new Date().toISOString().slice(0, 10)}.docx`);
    showToast(`${t("Акт обхода выгружен в DOCX", "Örganiş dalolatnomasi DOCX da yuklandi")} (${rows.length})`);
  };

  function getCommandPaletteCatalog() {
    const cmds = [
      {
        cmd: "/таблица",
        aliases: ["/таблица", "/jadval", "/конструктор", "/export", "/table"],
        title: t("Конструктор «Срочных таблиц» (Excel / DOCX)", "«Tezkor jadvallar» konstruktori (Excel / DOCX)"),
        hint: t("Выбор нужных столбцов, порядок drag-and-drop и сохранение пресетов", "Kerakli ustunlarni tanlaş, drag-and-drop tartib va şablonlar"),
        badge: "XLSX/DOCX",
        icon: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 5a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v14a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-14z"/><path d="M3 10h18"/><path d="M10 3v18"/></svg>`,
        run: () => openUrgentTableBuilderModal()
      },
      {
        cmd: "/паспорт",
        aliases: ["/паспорт", "/pasport", "/passport"],
        title: t("Паспорт группы (сводка и DOCX)", "Guruh pasporti (hisobot va DOCX)"),
        hint: t("Пример: /паспорт FLG-125", "Masalan: /pasport FLG-125"),
        badge: "DOCX",
        icon: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 3v4a1 1 0 0 0 1 1h4"/><path d="M17 21h-10a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2h7l5 5v11a2 2 0 0 1 -2 2z"/><path d="M9 13l6 0"/><path d="M9 17l6 0"/></svg>`,
        run: (arg) => {
          const groups = getAvailablePassportGroups();
          const a = (arg || "").trim().toLowerCase();
          const matched = a ? groups.find(g => g.toLowerCase().includes(a)) : "";
          openGroupPassportModal(matched || "");
        }
      },
      {
        cmd: "/сводка",
        aliases: ["/сводка", "/hisobot", "/onepager", "/pdf", "/отчет"],
        title: t("Сводка для руководства (Executive One-Pager A4 / PDF)", "Rahbariyat uçun yiğma hisobot (A4 / PDF)"),
        hint: t("KPI, жильё, Data Health и рейтинг тюторов на 1 листе A4", "KPI, turar joy, Data Health va tyutorlar reytingi 1 varaq A4 da"),
        badge: "A4/PDF",
        icon: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 3v4a1 1 0 0 0 1 1h4"/><path d="M17 21h-10a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2h7l5 5v11a2 2 0 0 1 -2 2z"/><path d="M9 17l0 -5"/><path d="M12 17l0 -1"/><path d="M15 17l0 -3"/></svg>`,
        run: () => openExecutiveOnePagerModal()
      },
      {
        cmd: "/qr",
        aliases: ["/qr", "/кьюар", "/комнаты", "/xonalar"],
        title: t("QR-коды комнат общежития", "Yotoqxona xonalari QR-kodlari"),
        hint: t("Генерация листа A4 с QR-кодами комнат", "Xonalar QR-kodlari A4 varaqini yaratiş"),
        badge: "QR",
        icon: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4m0 1a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v4a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1z"/><path d="M14 4m0 1a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v4a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1z"/><path d="M4 14m0 1a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v4a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1z"/><path d="M14 14h3v3h-3z"/><path d="M14 20h3"/><path d="M20 17v3"/></svg>`,
        run: () => openDormQrCodesModal()
      },
      {
        cmd: "/тема",
        aliases: ["/тема", "/mavzu", "/theme", "/dark", "/light"],
        title: t("Переключить светлую / тёмную тему", "Yoruğ / qoronği mavzuni almaştiriş"),
        hint: t("Мгновенная смена оформления", "Mavzuni darhol özgartiriş"),
        badge: "UI",
        icon: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3c.132 0 .263 0 .393 0a7.5 7.5 0 0 0 7.92 12.446a9 9 0 1 1 -8.313 -12.454z"/></svg>`,
        run: () => toggleTheme()
      },
      {
        cmd: "/акт",
        aliases: ["/акт", "/akt", "/act", "/обход"],
        title: t("Сводный акт обхода жилья (DOCX)", "Turar joy örganiş dalolatnomasi (DOCX)"),
        hint: t("Пример: /акт или /акт 2026-11-30", "Masalan: /akt yoki /akt 2026-11-30"),
        badge: "DOCX",
        icon: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 5h-2a2 2 0 0 0 -2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-12a2 2 0 0 0 -2 -2h-2"/><path d="M9 3m0 2a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2v0a2 2 0 0 1 -2 2h-2a2 2 0 0 1 -2 -2z"/><path d="M9 12l2 2l4 -4"/></svg>`,
        run: (arg) => exportQuickInspectionActDocx(arg)
      },
      {
        cmd: "/новый студент",
        aliases: ["/новый студент", "/новый", "/yangi talaba", "/yangi", "/new"],
        title: t("Создать карточку нового студента", "Yangi talaba kartasini yaratiş"),
        hint: t("Пример: /новый студент Каримов А.", "Masalan: /yangi talaba Karimov A."),
        badge: "+",
        icon: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M8 7a4 4 0 1 0 8 0a4 4 0 0 0 -8 0"/><path d="M16 19h6"/><path d="M19 16v6"/><path d="M6 21v-2a4 4 0 0 1 4 -4h4"/></svg>`,
        run: (arg) => openStudentModal(null, arg || "")
      },
      {
        cmd: "/язык",
        aliases: ["/язык", "/til", "/lang"],
        title: t("Переключить язык (RU ↔ ÖZ)", "Tilni almaştiriş (RU ↔ ÖZ)"),
        hint: t("Смена языка интерфейса", "Interfeys tilini özgartiriş"),
        badge: "RU/ÖZ",
        icon: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 5h7"/><path d="M9 3v2c0 4.418 -2.239 8 -5 8"/><path d="M5 9c0 2.144 2.952 3.908 6.7 4"/><path d="M12 20l4 -9l4 9"/><path d="M19.1 18h-6.2"/></svg>`,
        run: () => setLanguage(currentLang === "oz" ? "ru" : "oz")
      },
      {
        cmd: "/синхрон",
        aliases: ["/синхрон", "/sync", "/обновить", "/yangilaş"],
        title: t("Синхронизировать базу с Google Drive", "Bazani Google Drive dan yangilaş"),
        hint: t("Принудительная загрузка актуальной базы", "Baza ma’lumotlarini qayta yuklaş"),
        badge: "Drive",
        icon: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 11a8.1 8.1 0 0 0 -15.5 -2m-.5 -4v4h4"/><path d="M4 13a8.1 8.1 0 0 0 15.5 2m.5 4v-4h-4"/></svg>`,
        run: () => manualRefreshFromDrive()
      }
    ];

    if (hasAdminPrivileges()) {
      cmds.splice(5, 0, {
        cmd: "/дубли",
        aliases: ["/дубли", "/дубликаты", "/dublikat", "/dupes"],
        title: t("Аудитор дублей (ПИНФЛ, Телефон, HEMIS ID)", "Dublikatlar auditori (JŞŞIR, Telefon, HEMIS ID)"),
        hint: t("Поиск и чистка дублирующихся студентов", "Takroriy talabalarni topiş va tozalaş"),
        badge: "Admin",
        icon: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M8 8m0 2a2 2 0 0 1 2 -2h8a2 2 0 0 1 2 2v8a2 2 0 0 1 -2 2h-8a2 2 0 0 1 -2 -2z"/><path d="M16 8v-2a2 2 0 0 0 -2 -2h-8a2 2 0 0 0 -2 2v8a2 2 0 0 0 2 2h2"/></svg>`,
        run: () => openDuplicateAuditorModal()
      });
    }
    return cmds;
  }

  let _cmdPaletteExecMap = [];
  let _gsActiveIndex = 0;

  window.execCommandPaletteItem = function(idx) {
    const fn = _cmdPaletteExecMap[idx];
    closeModal("globalSearchModal");
    if (typeof fn === "function") fn();
  };

  window.fillGlobalSearchCommand = function(cmdText) {
    const inp = document.getElementById("globalSearchInput");
    if (!inp) return;
    inp.value = cmdText;
    inp.focus();
    renderGlobalSearchResults(cmdText);
  };

  function updateGlobalSearchHighlight() {
    const items = document.querySelectorAll("#globalSearchResults .gs-item");
    if (!items.length) return;
    _gsActiveIndex = ((_gsActiveIndex % items.length) + items.length) % items.length;
    items.forEach((el, i) => {
      const isAct = i === _gsActiveIndex;
      el.classList.toggle("gs-kbd-active", isAct);
      if (isAct) el.scrollIntoView({ block: "nearest" });
    });
  }

  function bindGlobalSearchKeyboardNav() {
    const inp = document.getElementById("globalSearchInput");
    if (!inp || inp.dataset.cmdKbdBound === "1") return;
    inp.dataset.cmdKbdBound = "1";
    inp.addEventListener("keydown", (e) => {
      const items = document.querySelectorAll("#globalSearchResults .gs-item");
      if (e.key === "ArrowDown") {
        if (!items.length) return;
        e.preventDefault();
        _gsActiveIndex = (_gsActiveIndex + 1) % items.length;
        updateGlobalSearchHighlight();
      } else if (e.key === "ArrowUp") {
        if (!items.length) return;
        e.preventDefault();
        _gsActiveIndex = (_gsActiveIndex - 1 + items.length) % items.length;
        updateGlobalSearchHighlight();
      } else if (e.key === "Enter") {
        if (!items.length) return;
        e.preventDefault();
        const target = items[_gsActiveIndex] || items[0];
        if (target) target.click();
      } else if (e.key === "Escape") {
        closeModal("globalSearchModal");
      }
    });
  }

  const _origOpenGlobalSearch = window.openGlobalSearchModal;
  if (typeof _origOpenGlobalSearch === "function") {
    window.openGlobalSearchModal = function() {
      _origOpenGlobalSearch.apply(this, arguments);
      bindGlobalSearchKeyboardNav();
      const inp = document.getElementById("globalSearchInput");
      if (inp) {
        inp.placeholder = t(
          "Поиск или быстрая команда (/паспорт, /qr, /тема, /акт, /новый студент)...",
          "Qidiriş yoki tezkor buyruq (/pasport, /qr, /mavzu, /akt, /yangi talaba)..."
        );
      }
    };
  }

  const _origRenderGlobalSearch = window.renderGlobalSearchResults;
  if (typeof _origRenderGlobalSearch === "function") {
    window.renderGlobalSearchResults = function(rawQuery) {
      const box = document.getElementById("globalSearchResults");
      if (!box) return;
      _cmdPaletteExecMap = [];
      _gsActiveIndex = 0;

      const trimmed = String(rawQuery || "").trim();
      const catalog = getCommandPaletteCatalog();

      // Пустой запрос — показываем кликабельные чипы быстрых команд
      if (!trimmed) {
        box.innerHTML = `
          <div class="cmd-hints-bar">
            <div class="cmd-hints-title">${t("Быстрые команды (начните с /)", "Tezkor buyruqlar (/ bilan boşlang)")}</div>
            <div class="cmd-hints-pills">
              ${catalog.map(c => `
                <button type="button" class="cmd-hint-chip" onclick="fillGlobalSearchCommand('${c.cmd}${c.cmd === '/паспорт' || c.cmd === '/новый студент' ? ' ' : ''}')">
                  <code>${c.cmd}</code>
                  <span>${c.title.split(" (")[0]}</span>
                </button>
              `).join("")}
            </div>
          </div>
          <div class="st-meta" style="text-align:center; padding:14px 10px;">
            ${t("Или введите ФИО студента, группу, комнату, тег или задачу • ↑↓ выбор, Enter — запуск", "Yoki talaba F.I.Ş., guruh, xona, teg yoki vazifa kiriting • ↑↓ tanlaş, Enter — işga tuşiriş")}
          </div>
        `;
        return;
      }

      // Режим команд (начинается с "/")
      if (trimmed.startsWith("/")) {
        const lower = trimmed.toLowerCase();
        const itemsHtml = [];

        // Спец-обработка "/паспорт [группа]" — сразу выводим подходящие группы списком
        const passMatch = lower.match(/^\/(?:паспорт|pasport|passport)(?:\s+(.*))?$/);
        if (passMatch) {
          const grpQuery = (passMatch[1] || "").trim().toLowerCase();
          const groups = getAvailablePassportGroups().filter(g => !grpQuery || g.toLowerCase().includes(grpQuery)).slice(0, 8);
          if (groups.length) {
            groups.forEach(g => {
              const idx = _cmdPaletteExecMap.length;
              _cmdPaletteExecMap.push(() => openGroupPassportModal(g));
              itemsHtml.push(`
                <div class="gs-item" onclick="execCommandPaletteItem(${idx})">
                  <div style="display:flex; align-items:center; gap:10px;">
                    <span class="gs-cmd-icon">${getBrandIconSvg("word", 16, 16)}</span>
                    <div>
                      <div class="gs-item-title">${t("Паспорт группы", "Guruh pasporti")} <strong>${g}</strong></div>
                      <div class="gs-item-sub">${t("Открыть сводку и экспорт DOCX", "Yiğma ma’lumot va DOCX yuklaş")}</div>
                    </div>
                  </div>
                  <span class="badge-pill">Enter ↵</span>
                </div>
              `);
            });
          }
        }

        // Поиск подходящих команд из каталога
        const matchedCmds = catalog.filter(c => {
          return c.aliases.some(al => {
            const alLow = al.toLowerCase();
            return alLow.startsWith(lower) || lower.startsWith(alLow + " ") || lower === alLow || alLow.includes(lower);
          });
        });

        matchedCmds.forEach(c => {
          if (passMatch && c.cmd === "/паспорт" && itemsHtml.length > 0) return;
          // Вычисляем аргумент после совпавшего алиаса
          let arg = "";
          const sortedAliases = [...c.aliases].sort((a, b) => b.length - a.length);
          for (const al of sortedAliases) {
            if (lower.startsWith(al.toLowerCase() + " ")) {
              arg = trimmed.slice(al.length).trim();
              break;
            }
          }
          const idx = _cmdPaletteExecMap.length;
          _cmdPaletteExecMap.push(() => c.run(arg));
          itemsHtml.push(`
            <div class="gs-item" onclick="execCommandPaletteItem(${idx})">
              <div style="display:flex; align-items:center; gap:10px;">
                <span class="gs-cmd-icon">${c.icon}</span>
                <div>
                  <div class="gs-item-title"><code style="color:var(--accent); font-weight:700;">${c.cmd}</code> ${arg ? `<strong>${escapeHtmlFast(arg)}</strong> — ` : "— "}${c.title}</div>
                  <div class="gs-item-sub">${c.hint}</div>
                </div>
              </div>
              <span class="badge-pill">${c.badge}</span>
            </div>
          `);
        });

        if (itemsHtml.length) {
          box.innerHTML = `<div class="gs-group-title">${t("Быстрые команды", "Tezkor buyruqlar")} (${itemsHtml.length})</div>` + itemsHtml.join("");
          updateGlobalSearchHighlight();
        } else {
          box.innerHTML = `<div class="empty-state" style="padding:26px;">${t("Команда не распознана. Доступно: /паспорт, /qr, /тема, /акт, /новый студент", "Buyruq topilmadi. Mavjud: /pasport, /qr, /mavzu, /akt, /yangi talaba")}</div>`;
        }
        return;
      }

      // Обычный глобальный поиск + подсветка клавиатурой
      _origRenderGlobalSearch.apply(this, arguments);
      updateGlobalSearchHighlight();
    };
  }

  // ---------- 16. LIGHTBOX PRO (АЛЬБОМЫ ← →, ЗУМ КОЛЁСИКОМ, ПОВОРОТ 90°, СКАЧИВАНИЕ ОРИГИНАЛА) ----------
  const lbProState = {
    photos: [],
    index: 0,
    zoom: 1,
    rotate: 0,
    tx: 0,
    ty: 0,
    dragging: false,
    dragStartX: 0,
    dragStartY: 0,
    lastCapturedAlbum: null,
    lastCapturedAt: 0
  };

  // Автоперехват альбома до срабатывания onclick="openLightbox(...)"
  document.addEventListener("click", (e) => {
    const img = e.target.closest("img");
    if (!img || img.id === "lightboxImg") return;
    const container = img.closest(".post-images, .diary-media-gallery, .chat-msg-images, .visit-photos-grid, .visit-collage-grid");
    if (!container) {
      lbProState.lastCapturedAlbum = null;
      return;
    }
    const imgs = [...container.querySelectorAll("img")].map(el => el.getAttribute("src") || el.src).filter(Boolean);
    if (imgs.length > 1) {
      const clickedSrc = img.getAttribute("src") || img.src;
      const idx = imgs.indexOf(clickedSrc);
      lbProState.lastCapturedAlbum = { photos: imgs, index: idx >= 0 ? idx : 0 };
      lbProState.lastCapturedAt = Date.now();
    } else {
      lbProState.lastCapturedAlbum = null;
    }
  }, true);

  function applyLightboxProTransform() {
    const imgEl = document.getElementById("lightboxImg");
    if (!imgEl) return;
    if (lbProState.zoom <= 1) {
      lbProState.tx = 0;
      lbProState.ty = 0;
    }
    imgEl.style.transform = `translate3d(${Math.round(lbProState.tx)}px, ${Math.round(lbProState.ty)}px, 0) scale(${lbProState.zoom}) rotate(${lbProState.rotate}deg)`;
    imgEl.classList.toggle("lb-zoomed", lbProState.zoom > 1);
    const zLbl = document.getElementById("lbProZoomVal");
    if (zLbl) zLbl.textContent = `${Math.round(lbProState.zoom * 100)}%`;
  }

  function resetLightboxProView() {
    lbProState.zoom = 1;
    lbProState.rotate = 0;
    lbProState.tx = 0;
    lbProState.ty = 0;
    applyLightboxProTransform();
  }

  function updateLightboxProChrome() {
    const total = lbProState.photos.length;
    const hasMulti = total > 1;
    const prevBtn = document.getElementById("lbProPrevBtn");
    const nextBtn = document.getElementById("lbProNextBtn");
    const cntEl = document.getElementById("lbProCounter");
    const sepEl = document.getElementById("lbProCntSep");

    if (prevBtn) prevBtn.classList.toggle("hidden", !hasMulti);
    if (nextBtn) nextBtn.classList.toggle("hidden", !hasMulti);
    if (cntEl) {
      cntEl.classList.toggle("hidden", !hasMulti);
      cntEl.textContent = `${lbProState.index + 1} / ${total}`;
    }
    if (sepEl) sepEl.classList.toggle("hidden", !hasMulti);
  }

  function navigateLightboxPro(delta) {
    if (lbProState.photos.length <= 1) return;
    const total = lbProState.photos.length;
    lbProState.index = ((lbProState.index + delta) % total + total) % total;

    // Если активна галерея визитов из app.js — синхронизируем и её счётчик/миниатюры
    if (typeof _lbGalleryPhotos !== "undefined" && Array.isArray(_lbGalleryPhotos) && _lbGalleryPhotos.length === total && _lbGalleryPhotos[0] === lbProState.photos[0]) {
      if (typeof selectLightboxGalleryPhoto === "function") {
        selectLightboxGalleryPhoto(lbProState.index);
      }
    } else {
      const imgEl = document.getElementById("lightboxImg");
      if (imgEl) imgEl.src = lbProState.photos[lbProState.index];
    }
    resetLightboxProView();
    updateLightboxProChrome();
  }

  async function downloadCurrentLightboxPhoto() {
    const imgEl = document.getElementById("lightboxImg");
    const src = (lbProState.photos[lbProState.index]) || (imgEl ? imgEl.src : "");
    if (!src) return;

    const ts = new Date().toISOString().slice(0, 10);
    if (src.startsWith("data:")) {
      const ext = src.includes("image/png") ? "png" : "jpg";
      triggerDownload(src, `MyTutors_photo_${ts}.${ext}`);
      showToast(t("Оригинал изображения скачан", "Rasmning asl nusxasi yuklab olindi"));
      return;
    }

    showToast(t("Скачивание оригинала фото...", "Asl rasm yuklab olinmoqda..."));
    const tryUrls = [];
    if (typeof TELEGRAM_WORKER_URL === "string" && TELEGRAM_WORKER_URL.startsWith("http") && /^https?:\/\//i.test(src)) {
      tryUrls.push(`${TELEGRAM_WORKER_URL.replace(/\/+$/, "")}/img?url=${encodeURIComponent(src)}`);
    }
    tryUrls.push(src);

    for (const u of tryUrls) {
      try {
        const res = await fetch(u, { method: "GET", mode: "cors" });
        if (!res.ok) continue;
        const blob = await res.blob();
        if (blob.size < 50) continue;
        const ext = (blob.type || "").includes("png") ? "png" : ((blob.type || "").includes("webp") ? "webp" : "jpg");
        const objUrl = URL.createObjectURL(blob);
        triggerDownload(objUrl, `MyTutors_photo_${ts}_${lbProState.index + 1}.${ext}`);
        setTimeout(() => URL.revokeObjectURL(objUrl), 5000);
        showToast(t("Оригинал изображения скачан", "Rasmning asl nusxasi yuklab olindi"));
        return;
      } catch (_) {}
    }

    // Фолбэк: открыть в новой вкладке
    window.open(src, "_blank", "noopener,noreferrer");
  }

  function ensureLightboxProControls() {
    const modal = document.getElementById("lightboxModal");
    if (!modal || modal.dataset.lbProReady === "1") return;
    modal.dataset.lbProReady = "1";

    const toolbar = document.createElement("div");
    toolbar.className = "lb-pro-toolbar";
    toolbar.addEventListener("click", (e) => e.stopPropagation());
    toolbar.innerHTML = `
      <span class="lb-pro-counter hidden" id="lbProCounter">1 / 1</span>
      <span class="lb-pro-sep hidden" id="lbProCntSep"></span>
      <button type="button" class="lb-pro-btn" id="lbProZoomOut" title="${t("Уменьшить (-)", "Kiçiklaştiriş (-)")}">
        <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M5 12l14 0"/></svg>
      </button>
      <button type="button" class="lb-pro-btn" id="lbProZoomReset" title="${t("Сбросить масштаб (0)", "Masshtabni tiklaş (0)")}">
        <span id="lbProZoomVal">100%</span>
      </button>
      <button type="button" class="lb-pro-btn" id="lbProZoomIn" title="${t("Увеличить (+)", "Kattalaştiriş (+)")}">
        <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 5l0 14"/><path d="M5 12l14 0"/></svg>
      </button>
      <span class="lb-pro-sep"></span>
      <button type="button" class="lb-pro-btn" id="lbProRotateBtn" title="${t("Повернуть на 90° (R)", "90° ga buriş (R)")}">
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19.95 11a8 8 0 1 0 -.5 4m.5 5v-5h-5"/></svg>
        <span>90°</span>
      </button>
      <button type="button" class="lb-pro-btn" id="lbProDownloadBtn" title="${t("Скачать оригинал", "Asl nusxani yuklab oliş")}">
        <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2 -2v-2"/><path d="M7 11l5 5l5 -5"/><path d="M12 4l0 12"/></svg>
        <span>${t("Скачать", "Yuklaş")}</span>
      </button>
    `;

    const prevBtn = document.createElement("button");
    prevBtn.type = "button";
    prevBtn.id = "lbProPrevBtn";
    prevBtn.className = "lb-pro-nav prev hidden";
    prevBtn.setAttribute("title", t("Предыдущее фото (←)", "Oldingi rasm (←)"));
    prevBtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><path d="M15 6l-6 6l6 6"/></svg>`;
    prevBtn.addEventListener("click", (e) => { e.stopPropagation(); navigateLightboxPro(-1); });

    const nextBtn = document.createElement("button");
    nextBtn.type = "button";
    nextBtn.id = "lbProNextBtn";
    nextBtn.className = "lb-pro-nav next hidden";
    nextBtn.setAttribute("title", t("Следующее фото (→)", "Keyingi rasm (→)"));
    nextBtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><path d="M9 6l6 6l-6 6"/></svg>`;
    nextBtn.addEventListener("click", (e) => { e.stopPropagation(); navigateLightboxPro(1); });

    modal.appendChild(toolbar);
    modal.appendChild(prevBtn);
    modal.appendChild(nextBtn);

    document.getElementById("lbProZoomIn").onclick = () => {
      lbProState.zoom = Math.min(4, +(lbProState.zoom + 0.35).toFixed(2));
      applyLightboxProTransform();
    };
    document.getElementById("lbProZoomOut").onclick = () => {
      lbProState.zoom = Math.max(0.5, +(lbProState.zoom - 0.35).toFixed(2));
      applyLightboxProTransform();
    };
    document.getElementById("lbProZoomReset").onclick = resetLightboxProView;
    document.getElementById("lbProRotateBtn").onclick = () => {
      lbProState.rotate = (lbProState.rotate + 90) % 360;
      applyLightboxProTransform();
    };
    document.getElementById("lbProDownloadBtn").onclick = downloadCurrentLightboxPhoto;

    // Зум колёсиком мыши
    modal.addEventListener("wheel", (e) => {
      if (modal.classList.contains("hidden")) return;
      e.preventDefault();
      const delta = e.deltaY < 0 ? 0.2 : -0.2;
      lbProState.zoom = Math.max(0.5, Math.min(4, +(lbProState.zoom + delta).toFixed(2)));
      applyLightboxProTransform();
    }, { passive: false });

    // Перетаскивание увеличенного фото и двойной клик для зума
    const imgEl = document.getElementById("lightboxImg");
    if (imgEl) {
      imgEl.addEventListener("click", (e) => e.stopPropagation());
      imgEl.addEventListener("dblclick", (e) => {
        e.stopPropagation();
        if (lbProState.zoom > 1.05) {
          resetLightboxProView();
        } else {
          lbProState.zoom = 2;
          applyLightboxProTransform();
        }
      });
      imgEl.addEventListener("mousedown", (e) => {
        if (lbProState.zoom <= 1) return;
        e.preventDefault();
        e.stopPropagation();
        lbProState.dragging = true;
        lbProState.dragStartX = e.clientX - lbProState.tx;
        lbProState.dragStartY = e.clientY - lbProState.ty;
        imgEl.classList.add("lb-dragging");
      });
      window.addEventListener("mousemove", (e) => {
        if (!lbProState.dragging) return;
        lbProState.tx = e.clientX - lbProState.dragStartX;
        lbProState.ty = e.clientY - lbProState.dragStartY;
        applyLightboxProTransform();
      });
      window.addEventListener("mouseup", () => {
        if (!lbProState.dragging) return;
        lbProState.dragging = false;
        imgEl.classList.remove("lb-dragging");
      });
    }

    // Управление с клавиатуры (← →, +, -, 0, R, Escape)
    document.addEventListener("keydown", (e) => {
      if (modal.classList.contains("hidden")) return;
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        navigateLightboxPro(-1);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        navigateLightboxPro(1);
      } else if (e.key === "Escape") {
        e.preventDefault();
        modal.classList.add("hidden");
        resetLightboxProView();
      } else if (e.key === "+" || e.key === "=") {
        lbProState.zoom = Math.min(4, +(lbProState.zoom + 0.35).toFixed(2));
        applyLightboxProTransform();
      } else if (e.key === "-") {
        lbProState.zoom = Math.max(0.5, +(lbProState.zoom - 0.35).toFixed(2));
        applyLightboxProTransform();
      } else if (e.key === "0") {
        resetLightboxProView();
      } else if (e.key === "r" || e.key === "R" || e.key === "к" || e.key === "К") {
        lbProState.rotate = (lbProState.rotate + 90) % 360;
        applyLightboxProTransform();
      }
    });
  }

  const _origOpenLightbox = window.openLightbox;
  if (typeof _origOpenLightbox === "function") {
    window.openLightbox = function(src, captionHtml = "") {
      ensureLightboxProControls();
      _origOpenLightbox.apply(this, arguments);

      // Определяем альбом: 1) из кликнутой галереи DOM, 2) из галереи визитов _lbGalleryPhotos, 3) одиночное фото
      const isFreshCapture = lbProState.lastCapturedAlbum && (Date.now() - lbProState.lastCapturedAt) < 400;
      if (isFreshCapture && lbProState.lastCapturedAlbum.photos.includes(src)) {
        lbProState.photos = [...lbProState.lastCapturedAlbum.photos];
        lbProState.index = lbProState.lastCapturedAlbum.index;
      } else if (typeof _lbGalleryPhotos !== "undefined" && Array.isArray(_lbGalleryPhotos) && _lbGalleryPhotos.length > 1 && _lbGalleryPhotos.includes(src)) {
        lbProState.photos = [..._lbGalleryPhotos];
        lbProState.index = _lbGalleryPhotos.indexOf(src);
      } else {
        lbProState.photos = src ? [src] : [];
        lbProState.index = 0;
      }

      resetLightboxProView();
      updateLightboxProChrome();
    };
  }

  // ---------- 17. АУДИТОР ДУБЛЕЙ (ДЛЯ АДМИНА: ПИНФЛ, ТЕЛЕФОН, HEMIS ID) ----------
  let _dupAuditFilter = "all";

  function collectStudentDuplicates() {
    const students = appState.students || [];
    const groups = [];

    const scanByField = (type, labelRu, labelOz, extractor) => {
      const map = new Map();
      students.forEach(s => {
        const key = extractor(s);
        if (!key) return;
        if (!map.has(key)) map.set(key, []);
        map.get(key).push(s);
      });
      map.forEach((arr, key) => {
        if (arr.length > 1) {
          groups.push({ type, label: t(labelRu, labelOz), key, students: arr });
        }
      });
    };

    scanByField("pinfl", "ПИНФЛ", "JŞŞIR", (s) => {
      const d = String(s.pinfl || "").replace(/\D/g, "");
      return d.length >= 6 ? d : "";
    });
    scanByField("phone", "Телефон", "Telefon", (s) => {
      const d = String(s.phone || "").replace(/\D/g, "");
      return d.length >= 9 ? d.slice(-9) : "";
    });
    scanByField("hemis", "HEMIS ID", "HEMIS ID", (s) => {
      const v = String(s.hemisId || "").trim().toLowerCase();
      return v.length >= 4 ? v : "";
    });

    return groups;
  }

  function ensureDuplicateAuditorModal() {
    let modal = document.getElementById("duplicateAuditorModal");
    if (modal) return modal;
    modal = document.createElement("div");
    modal.id = "duplicateAuditorModal";
    modal.className = "modal-backdrop hidden";
    modal.style.zIndex = "1390";
    modal.innerHTML = `
      <div class="modal-box lg">
        <div class="modal-head">
          <div>
            <h3 class="modal-title">${t("Аудитор дублей студентов", "Talabalar dublikatlari auditori")}</h3>
            <div class="st-meta">${t("Мгновенный поиск совпадений по ПИНФЛ, номеру телефона и HEMIS ID", "JŞŞIR, telefon raqami va HEMIS ID böyiça tezkor tekşiruv")}</div>
          </div>
          <button type="button" class="icon-circle-btn sm" onclick="closeModal('duplicateAuditorModal')">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6l-12 12"/><path d="M6 6l12 12"/></svg>
          </button>
        </div>
        <div class="modal-body" id="dupAuditorBody"></div>
        <div class="modal-foot">
          <button type="button" class="btn-export" onclick="closeModal('duplicateAuditorModal')">${t("Закрыть", "Yopiş")}</button>
        </div>
      </div>
    `;
    document.body.appendChild(modal);
    return modal;
  }

  window.renderDuplicateAuditorBody = function() {
    const body = document.getElementById("dupAuditorBody");
    if (!body) return;

    const allGroups = collectStudentDuplicates();
    const pinflCnt = allGroups.filter(g => g.type === "pinfl").length;
    const phoneCnt = allGroups.filter(g => g.type === "phone").length;
    const hemisCnt = allGroups.filter(g => g.type === "hemis").length;

    const filtered = _dupAuditFilter === "all"
      ? allGroups
      : allGroups.filter(g => g.type === _dupAuditFilter);

    const filterHtml = `
      <div class="subtabs-pills mb-14" style="padding-bottom:0;">
        <button type="button" class="subtab-btn ${_dupAuditFilter === 'all' ? 'active' : ''}" onclick="setDupAuditorFilter('all')">${t("Все", "Barçasi")} (${allGroups.length})</button>
        <button type="button" class="subtab-btn ${_dupAuditFilter === 'pinfl' ? 'active' : ''}" onclick="setDupAuditorFilter('pinfl')">${t("ПИНФЛ", "JŞŞIR")} (${pinflCnt})</button>
        <button type="button" class="subtab-btn ${_dupAuditFilter === 'phone' ? 'active' : ''}" onclick="setDupAuditorFilter('phone')">${t("Телефон", "Telefon")} (${phoneCnt})</button>
        <button type="button" class="subtab-btn ${_dupAuditFilter === 'hemis' ? 'active' : ''}" onclick="setDupAuditorFilter('hemis')">HEMIS ID (${hemisCnt})</button>
      </div>
    `;

    if (!filtered.length) {
      body.innerHTML = filterHtml + renderEmptyStateHtml({
        icon: "users",
        title: t("Дубликатов не найдено", "Dublikatlar topilmadi"),
        desc: t("База чиста: совпадений по выбранному критерию нет.", "Baza toza: tanlangan mezon böyiça takroriy yozuvlar yöq.")
      });
      return;
    }

    body.innerHTML = filterHtml + filtered.map(g => {
      const displayKey = g.type === "phone" ? `+998...${g.key}` : g.key;
      const badgeCls = g.type === "pinfl" ? "rent" : (g.type === "hemis" ? "rel" : "");
      return `
        <div class="dup-group-card">
          <div class="dup-group-head">
            <div class="dup-group-key">
              <span class="badge-pill ${badgeCls}">${g.label}</span>
              <span>${escapeHtmlFast(displayKey)}</span>
            </div>
            <span class="st-meta">${t("Совпадений", "Mosliklar")}: <strong>${g.students.length}</strong></span>
          </div>
          ${g.students.map(s => {
            const tr = (appState.users || []).find(u => u.id === s.tutorId);
            const missingCnt = getMissingStudentTextFields(s).length;
            return `
              <div class="dup-item-row">
                <div>
                  <div style="font-weight:700; font-size:13.5px;">${escapeHtmlFast(s.name || "—")}</div>
                  <div class="st-meta">
                    ${s.group || "—"} • ${s.course || "—"} ${t("курс", "kurs")} • ${t("Тютор", "Tyutor")}: ${tr ? tr.name : "—"}
                    ${s.phone ? ` • ${s.phone}` : ""}
                    ${missingCnt ? ` • ${t("пробелов", "böş maydon")}: ${missingCnt}` : ` • ${t("анкета полная", "anketa töliq")}`}
                  </div>
                </div>
                <div class="dup-item-actions">
                  <button type="button" class="btn-export sm" onclick="closeModal('duplicateAuditorModal'); openStudentModal('${s.id}')">${t("Открыть", "Oçiş")}</button>
                  <button type="button" class="btn-del-icon" data-del-trigger="1" onclick="deleteStudent('${s.id}', this, () => renderDuplicateAuditorBody())" title="${t("Удалить дубликат", "Dublikatni öçiriş")}">
                    <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 7l16 0"/><path d="M10 11l0 6"/><path d="M14 11l0 6"/><path d="M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2 -2l1 -12"/><path d="M9 7v-3a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v3"/></svg>
                  </button>
                </div>
              </div>
            `;
          }).join("")}
        </div>
      `;
    }).join("");
  };

  window.setDupAuditorFilter = function(f) {
    _dupAuditFilter = f;
    renderDuplicateAuditorBody();
  };

  window.openDuplicateAuditorModal = function() {
    if (!hasAdminPrivileges()) {
      showToast(t("Доступно только администраторам", "Faqat administratorlar uçun"));
      return;
    }
    _dupAuditFilter = "all";
    const modal = ensureDuplicateAuditorModal();
    renderDuplicateAuditorBody();
    modal.classList.remove("hidden");
  };

  function injectDuplicateAuditorButtons() {
    if (!hasAdminPrivileges()) return;
    const dupIconSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 8m0 2a2 2 0 0 1 2 -2h8a2 2 0 0 1 2 2v8a2 2 0 0 1 -2 2h-8a2 2 0 0 1 -2 -2z"/><path d="M16 8v-2a2 2 0 0 0 -2 -2h-8a2 2 0 0 0 -2 2v8a2 2 0 0 0 2 2h2"/></svg>`;

    // 1. Вкладка «Студенты» (рядом с Паспортом группы)
    const stFiltersBar = document.querySelector("#studentsAllToolbar .st-all-filters");
    if (stFiltersBar && !document.getElementById("stDupAuditorBtn")) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.id = "stDupAuditorBtn";
      btn.className = "btn-export";
      btn.style.height = "40px";
      btn.onclick = openDuplicateAuditorModal;
      btn.innerHTML = `${dupIconSvg}<span>${t("Дубли", "Dublikatlar")}</span>`;
      stFiltersBar.insertBefore(btn, document.getElementById("stExportCsvBtn"));
    }

    // 2. Вкладка «Пользователи» (в шапке рядом с «Открыть новый профиль»)
    const usersHead = document.querySelector("#view-users .page-header");
    if (usersHead && !document.getElementById("usersDupAuditorBtn")) {
      const existingAction = usersHead.querySelector("button");
      let actionsWrap = usersHead.querySelector(".users-head-actions");
      if (!actionsWrap && existingAction) {
        actionsWrap = document.createElement("div");
        actionsWrap.className = "users-head-actions";
        actionsWrap.style.cssText = "display:flex; align-items:center; gap:8px; flex-wrap:wrap;";
        existingAction.parentNode.insertBefore(actionsWrap, existingAction);
        actionsWrap.appendChild(existingAction);
      }
      if (actionsWrap) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.id = "usersDupAuditorBtn";
        btn.className = "btn-export";
        btn.style.height = "42px";
        btn.onclick = openDuplicateAuditorModal;
        btn.innerHTML = `${dupIconSvg}<span>${t("Аудитор дублей", "Dublikatlar auditori")}</span>`;
        actionsWrap.insertBefore(btn, actionsWrap.firstChild);
      }
    }
  }

  // ---------- 18 & 19. ДИНАМИЧЕСКАЯ ТЕНЬ ШАПКИ + КНОПКА «НАВЕРХ» С КОЛЬЦОМ ПРОГРЕССА ----------
  const SCROLL_RING_R = 19;
  const SCROLL_RING_C = 2 * Math.PI * SCROLL_RING_R;

  function ensureScrollTopProgressBtn() {
    let btn = document.getElementById("scrollTopProgressBtn");
    if (btn) return btn;
    btn = document.createElement("button");
    btn.type = "button";
    btn.id = "scrollTopProgressBtn";
    btn.className = "scroll-top-progress-btn";
    btn.setAttribute("title", t("Наверх", "Yuqoriga"));
    btn.innerHTML = `
      <svg class="scroll-top-ring" viewBox="0 0 44 44" aria-hidden="true">
        <circle class="scroll-top-ring-track" cx="22" cy="22" r="${SCROLL_RING_R}"></circle>
        <circle class="scroll-top-ring-fill" id="scrollTopRingFill" cx="22" cy="22" r="${SCROLL_RING_R}" stroke-dasharray="${SCROLL_RING_C.toFixed(2)}" stroke-dashoffset="${SCROLL_RING_C.toFixed(2)}"></circle>
      </svg>
      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19l0 -14"/><path d="M6 11l6 -6l6 6"/></svg>
    `;
    btn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
    document.body.appendChild(btn);
    return btn;
  }

  let _scrollRafPending = false;
  function syncScrollVisuals() {
    _scrollRafPending = false;
    const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
    const docH = Math.max(
      document.documentElement.scrollHeight,
      document.body.scrollHeight
    ) - window.innerHeight;

    // Динамическая тень шапки только при прокрутке
    const topbar = document.querySelector("header.topbar");
    if (topbar) {
      topbar.classList.toggle("topbar-scrolled", scrollTop > 8);
    }

    // Кнопка «Наверх» с SVG-кольцом прогресса
    const btn = ensureScrollTopProgressBtn();
    const isAuthed = currentUser && !document.getElementById("appShell")?.classList.contains("hidden");
    const show = Boolean(isAuthed && scrollTop > 260 && docH > 120);
    btn.classList.toggle("visible", show);

    const fill = document.getElementById("scrollTopRingFill");
    if (fill && docH > 0) {
      const progress = Math.max(0, Math.min(1, scrollTop / docH));
      fill.style.strokeDashoffset = (SCROLL_RING_C * (1 - progress)).toFixed(2);
    }
  }

  window.addEventListener("scroll", () => {
    if (!_scrollRafPending) {
      _scrollRafPending = true;
      requestAnimationFrame(syncScrollVisuals);
    }
  }, { passive: true });
  window.addEventListener("resize", syncScrollVisuals, { passive: true });

  // ---------- 20. ПЛАВНЫЙ СЧЁТЧИК ЦИФР (COUNT-UP) НА KPI-КАРТОЧКАХ ДАШБОРДА (350 МС) ----------
  const _kpiPrevValues = {};
  const _kpiRafHandles = {};

  function animateSingleKpiNumber(elId, targetNum) {
    const el = document.getElementById(elId);
    if (!el || isNaN(targetNum)) return;
    if (_kpiRafHandles[elId]) cancelAnimationFrame(_kpiRafHandles[elId]);

    const fromNum = Number.isFinite(_kpiPrevValues[elId]) ? _kpiPrevValues[elId] : 0;
    _kpiPrevValues[elId] = targetNum;

    if (fromNum === targetNum || document.getElementById("appShell")?.classList.contains("drive-sync-skeleton")) {
      el.textContent = String(targetNum);
      return;
    }

    const duration = 350;
    const startTs = performance.now();
    const step = (now) => {
      const tNorm = Math.min(1, (now - startTs) / duration);
      const eased = 1 - Math.pow(1 - tNorm, 3);
      const val = Math.round(fromNum + (targetNum - fromNum) * eased);
      el.textContent = String(val);
      if (tNorm < 1) {
        _kpiRafHandles[elId] = requestAnimationFrame(step);
      } else {
        el.textContent = String(targetNum);
        delete _kpiRafHandles[elId];
      }
    };
    _kpiRafHandles[elId] = requestAnimationFrame(step);
  }

  function animatePairKpiNumbers(elId, targetA, targetB) {
    const el = document.getElementById(elId);
    if (!el || isNaN(targetA) || isNaN(targetB)) return;
    if (_kpiRafHandles[elId]) cancelAnimationFrame(_kpiRafHandles[elId]);

    const prev = _kpiPrevValues[elId] || { a: 0, b: 0 };
    _kpiPrevValues[elId] = { a: targetA, b: targetB };

    if ((prev.a === targetA && prev.b === targetB) || document.getElementById("appShell")?.classList.contains("drive-sync-skeleton")) {
      el.textContent = `${targetA} / ${targetB}`;
      return;
    }

    const duration = 350;
    const startTs = performance.now();
    const step = (now) => {
      const tNorm = Math.min(1, (now - startTs) / duration);
      const eased = 1 - Math.pow(1 - tNorm, 3);
      const curA = Math.round(prev.a + (targetA - prev.a) * eased);
      const curB = Math.round(prev.b + (targetB - prev.b) * eased);
      el.textContent = `${curA} / ${curB}`;
      if (tNorm < 1) {
        _kpiRafHandles[elId] = requestAnimationFrame(step);
      } else {
        el.textContent = `${targetA} / ${targetB}`;
        delete _kpiRafHandles[elId];
      }
    };
    _kpiRafHandles[elId] = requestAnimationFrame(step);
  }

  function runDashboardKpiCountUp() {
    ["kpiTotalStudents", "kpiTotalPosts", "kpiTotalVolunteers"].forEach(id => {
      const el = document.getElementById(id);
      if (!el) return;
      const num = parseInt(String(el.textContent || "").replace(/\D/g, ""), 10);
      if (!isNaN(num)) animateSingleKpiNumber(id, num);
    });
    const pairEl = document.getElementById("kpiMonSocValue");
    if (pairEl) {
      const parts = String(pairEl.textContent || "").split("/");
      if (parts.length === 2) {
        const a = parseInt(parts[0].trim(), 10);
        const b = parseInt(parts[1].trim(), 10);
        if (!isNaN(a) && !isNaN(b)) animatePairKpiNumbers("kpiMonSocValue", a, b);
      }
    }
  }

  const _origRenderDashboard = window.renderDashboard;
  if (typeof _origRenderDashboard === "function") {
    window.renderDashboard = function() {
      _origRenderDashboard.apply(this, arguments);
      runDashboardKpiCountUp();
    };
  }

  const _origRenderAll = window.renderAllViews;
  window.renderAllViews = function() {
    _origRenderAll.apply(this, arguments);
    transformStudentRowActionsToDropdown();
    enhanceRenderedTelegramPosts();
    injectDuplicateAuditorButtons();
    renderPortalLegalDisclaimer();
    updateDynamicPortalLogo();
    if (typeof syncProfileMenuMindmapAndDrive === "function") syncProfileMenuMindmapAndDrive();
    if (typeof renderFilterPresetsBar === "function") renderFilterPresetsBar();
    if (typeof injectBulkCheckboxesIntoStudentsTable === "function") injectBulkCheckboxesIntoStudentsTable();
    if (typeof hideHemisScheduleSubtab === "function") hideHemisScheduleSubtab();
    if (typeof ensureSubtabSmartToolbar === "function") ensureSubtabSmartToolbar();
    if (typeof stretchSubtabSearchInputs === "function") stretchSubtabSearchInputs();
    if (typeof normalizeExcelCsvButtonLabels === "function") normalizeExcelCsvButtonLabels(document);
    if (typeof fixReactionFilterMenuAlignment === "function") fixReactionFilterMenuAlignment();
    if (typeof injectExecutiveOnePagerButton === "function") injectExecutiveOnePagerButton();
    if (typeof patchStudentHousingModalUi === "function") patchStudentHousingModalUi();
      if (typeof injectUrgentTableBuilderButton === "function") injectUrgentTableBuilderButton();
    upgradePlainEmptyStates();
    syncScrollVisuals();
    requestAnimationFrame(fitTutorKpiTableHeight);
  };


  // ---------- 21. КРУГОВОЙ ПЕРЕХОД ТЕМЫ (VIEW TRANSITIONS API + FALLBACK) ----------
  const THEME_STORAGE_KEY = "mytutors_theme_v1";
  let _lastThemeClick = { x: null, y: null, ts: 0 };
  let _isThemeTransitioning = false;

  document.addEventListener("pointerdown", (e) => {
    const btn = e.target.closest("#themeToggleBtn, #mobileThemeToggleBtn");
    if (btn) {
      _lastThemeClick = { x: e.clientX, y: e.clientY, ts: Date.now() };
    }
  }, true);

  function getThemeOriginCoords() {
    if (_lastThemeClick.x !== null && (Date.now() - _lastThemeClick.ts) < 500) {
      return { x: _lastThemeClick.x, y: _lastThemeClick.y };
    }
    const btn = document.getElementById("themeToggleBtn") || document.getElementById("mobileThemeToggleBtn");
    if (btn) {
      const r = btn.getBoundingClientRect();
      if (r.width > 0 && r.height > 0) {
        return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
      }
    }
    return { x: 80, y: window.innerHeight - 40 };
  }

  const _origToggleTheme = window.toggleTheme;
  if (typeof _origToggleTheme === "function") {
    window.toggleTheme = function() {
      const performSwitch = () => {
        _origToggleTheme.apply(this, arguments);
        const isDark = document.body.classList.contains("dark");
        try { localStorage.setItem(THEME_STORAGE_KEY, isDark ? "dark" : "light"); } catch (_) {}
        applyPortalAccent(getSavedPortalAccent(), false);
      };

      const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (_isThemeTransitioning || prefersReduced || typeof document.startViewTransition !== "function") {
        document.documentElement.classList.add("theme-smooth-fade");
        performSwitch();
        setTimeout(() => document.documentElement.classList.remove("theme-smooth-fade"), 350);
        return;
      }

      const { x, y } = getThemeOriginCoords();
      const endRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y)
      );

      _isThemeTransitioning = true;
      try {
        const vt = document.startViewTransition(() => {
          performSwitch();
        });
        vt.ready.then(() => {
          document.documentElement.animate(
            {
              clipPath: [
                `circle(0px at ${Math.round(x)}px ${Math.round(y)}px)`,
                `circle(${Math.ceil(endRadius)}px at ${Math.round(x)}px ${Math.round(y)}px)`
              ]
            },
            {
              duration: 460,
              easing: "cubic-bezier(0.22, 1, 0.36, 1)",
              pseudoElement: "::view-transition-new(root)"
            }
          );
        }).catch(() => {});
        vt.finished.finally(() => { _isThemeTransitioning = false; });
      } catch (_) {
        _isThemeTransitioning = false;
        performSwitch();
      }
    };
  }

  function restoreSavedThemePreference() {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === "dark" && !document.body.classList.contains("dark") && typeof _origToggleTheme === "function") {
        _origToggleTheme();
      }
    } catch (_) {}
  }

  // ---------- 22. ТОСТЫ 2.0 СО СТАТУСАМИ И ТАЙМЕРОМ (ПО ЦЕНТРУ ВНИЗУ) ----------
  const TOAST2_ICONS = {
    success: `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5l10 -10"/></svg>`,
    warning: `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M12 9v4"/><path d="M10.363 3.591l-8.106 13.534a1.914 1.914 0 0 0 1.636 2.871h16.214a1.914 1.914 0 0 0 1.636 -2.87l-8.106 -13.536a1.914 1.914 0 0 0 -3.274 0z"/><path d="M12 16h.01"/></svg>`,
    error: `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6l-12 12"/><path d="M6 6l12 12"/></svg>`,
    loading: `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a9 9 0 1 0 9 9"/></svg>`
  };

  function detectToast2Status(msg) {
    const s = String(msg || "").toLowerCase();
    if (/ошибк|xato|не удалось|bölmadi|некорректн|notöğri|неверн|истекла|tugadi|нет прав|ruxsat|недостаточно/.test(s)) {
      return "error";
    }
    if (/загруз|yuklanmoq|формир|tayyorlanmoq|отправка|yuborilmoq|подсчёт|hisoblanmoq|скачиван|oçilmoqda|\.\.\.$/.test(s)) {
      return "loading";
    }
    if (/укажите|введите|kiriting|сначала|avval|не найден|topilmadi|нет |yöq|пуст|böş|локальн|lokal|подождит|kuting/.test(s)) {
      return "warning";
    }
    return "success";
  }

  window.showToast = function(msg, opts = {}) {
    const toast = document.getElementById("toastMsg");
    if (!toast) return;
    const type = (opts && opts.type) || detectToast2Status(msg);
    const dur = (opts && opts.duration) || (type === "loading" ? 4500 : 3200);

    toast.style.setProperty("--toast-dur", `${dur}ms`);
    toast.innerHTML = `
      <span class="toast2-icon ${type}">${TOAST2_ICONS[type] || TOAST2_ICONS.success}</span>
      <span class="toast2-text">${escapeHtmlFast(String(msg || ""))}</span>
      <span class="toast2-progress ${type}"></span>
    `;

    // Перезапускаем анимацию появления и таймера при повторном вызове
    toast.classList.add("hidden");
    void toast.offsetWidth;
    toast.classList.remove("hidden");

    clearTimeout(window._toastTimer);
    window._toastTimer = setTimeout(() => {
      toast.classList.add("hidden");
    }, dur);
  };

  // ---------- 23. ПОЛОСА СЕТЕВОЙ АКТИВНОСТИ ПО ВЕРХНЕМУ КРАЮ (TOP PROGRESS BAR) ----------
  const topBarState = {
    activeCount: 0,
    pct: 0,
    trickleTimer: null,
    hideTimer: null,
    failsafeTimer: null
  };

  function ensureTopProgressBar() {
    let wrap = document.getElementById("portalTopProgressBar");
    if (wrap) return wrap;
    wrap = document.createElement("div");
    wrap.id = "portalTopProgressBar";
    wrap.className = "portal-top-progress";
    wrap.setAttribute("aria-hidden", "true");
    wrap.innerHTML = `<div class="portal-top-progress-fill" id="portalTopProgressFill"></div>`;
    document.body.appendChild(wrap);
    return wrap;
  }

  function setTopBarWidth(val) {
    topBarState.pct = Math.max(0, Math.min(100, val));
    const fill = document.getElementById("portalTopProgressFill");
    if (fill) fill.style.width = `${topBarState.pct}%`;
  }

  window.portalProgressBar = {
    start() {
      const wrap = ensureTopProgressBar();
      clearTimeout(topBarState.hideTimer);
      clearTimeout(topBarState.failsafeTimer);
      topBarState.activeCount++;

      if (topBarState.activeCount === 1) {
        setTopBarWidth(14);
        wrap.classList.add("active");
        clearInterval(topBarState.trickleTimer);
        topBarState.trickleTimer = setInterval(() => {
          if (topBarState.pct < 86) {
            const step = (90 - topBarState.pct) * 0.14;
            setTopBarWidth(topBarState.pct + Math.max(1.2, step));
          }
        }, 260);
      }

      // Предохранитель на случай обрыва сети (никогда не зависнет)
      topBarState.failsafeTimer = setTimeout(() => {
        topBarState.activeCount = 0;
        window.portalProgressBar.done(true);
      }, 18000);
    },
    done(force = false) {
      if (force) topBarState.activeCount = 0;
      else topBarState.activeCount = Math.max(0, topBarState.activeCount - 1);
      if (topBarState.activeCount > 0) return;

      clearInterval(topBarState.trickleTimer);
      clearTimeout(topBarState.failsafeTimer);
      const wrap = document.getElementById("portalTopProgressBar");
      if (!wrap) return;
      setTopBarWidth(100);
      clearTimeout(topBarState.hideTimer);
      topBarState.hideTimer = setTimeout(() => {
        wrap.classList.remove("active");
        setTimeout(() => {
          if (topBarState.activeCount === 0) setTopBarWidth(0);
        }, 240);
      }, 220);
    },
    pulse() {
      this.start();
      setTimeout(() => this.done(), 420);
    }
  };

  function wrapAsyncWithProgressBar(fnName) {
    const orig = window[fnName];
    if (typeof orig !== "function" || orig.__pbWrapped) return;
    const wrapped = async function() {
      window.portalProgressBar.start();
      try {
        return await orig.apply(this, arguments);
      } finally {
        window.portalProgressBar.done();
      }
    };
    wrapped.__pbWrapped = true;
    window[fnName] = wrapped;
  }

  function wrapSyncWithProgressPulse(fnName) {
    const orig = window[fnName];
    if (typeof orig !== "function" || orig.__pbWrapped) return;
    const wrapped = function() {
      window.portalProgressBar.pulse();
      return orig.apply(this, arguments);
    };
    wrapped.__pbWrapped = true;
    window[fnName] = wrapped;
  }

  [
    "loadFromGoogleDrive",
    "parseTelegramPost",
    "exportTelegramPostDocx",
    "exportStudentCardDocx",
    "exportToGoogleDoc"
  ].forEach(wrapAsyncWithProgressBar);

  [
    "exportGroupPassportDocx",
    "exportQuickInspectionActDocx",
    "exportMonthlyTutorReportDocx",
    "generateStudentTemplateDocx",
    "exportSummaryExcelReport",
    "exportTutorKpiRatingExcel",
    "exportFilteredStudentsToCsv",
    "exportSubtabStudentsToCsv",
    "exportDebtorsToCsv",
    "exportManagementSummaryCsv"
  ].forEach(wrapSyncWithProgressPulse);

  // ---------- 24. ПАЛИТРА АКЦЕНТНОГО ЦВЕТА (ACCENT PICKER) ----------
  const ACCENT_STORAGE_KEY = "mytutors_accent_v1";
  const PORTAL_ACCENTS = [
    { key: "orange",  hex: "#ff6b3d", darkHex: "#ff6b3d", hover: "#e8592c", rgb: "255, 107, 61", ru: "Фирменный оранжевый", oz: "Asosiy töq sariq" },
    { key: "blue",    hex: "#2563eb", darkHex: "#3b82f6", hover: "#1d4ed8", rgb: "37, 99, 235",  ru: "Синий",               oz: "Kök" },
    { key: "emerald", hex: "#10b981", darkHex: "#10b981", hover: "#059669", rgb: "16, 185, 129", ru: "Изумрудный",          oz: "Zumrad" },
    { key: "indigo",  hex: "#6366f1", darkHex: "#818cf8", hover: "#4f46e5", rgb: "99, 102, 241", ru: "Индиго",              oz: "Indigo" },
    { key: "slate",   hex: "#334155", darkHex: "#64748b", hover: "#1e293b", rgb: "51, 65, 85",   ru: "Графитовый",          oz: "Grafit" }
  ];

  function getSavedPortalAccent() {
    try {
      const v = localStorage.getItem(ACCENT_STORAGE_KEY);
      if (PORTAL_ACCENTS.some(a => a.key === v)) return v;
    } catch (_) {}
    return "orange";
  }

  window.applyPortalAccent = function(key, persist = true) {
    const preset = PORTAL_ACCENTS.find(a => a.key === key) || PORTAL_ACCENTS[0];
    const isDark = document.body.classList.contains("dark");
    const activeHex = isDark ? preset.darkHex : preset.hex;

    document.documentElement.setAttribute("data-portal-accent", preset.key);
    document.documentElement.style.setProperty("--accent", activeHex);
    document.documentElement.style.setProperty("--accent-hover", preset.hover);
    document.documentElement.style.setProperty("--accent-rgb", preset.rgb);

    if (persist) {
      try { localStorage.setItem(ACCENT_STORAGE_KEY, preset.key); } catch (_) {}
    }

    document.querySelectorAll(".accent-swatch").forEach(el => {
      el.classList.toggle("active", el.dataset.accentKey === preset.key);
    });
  };

  function ensureAccentPickerControl() {
    const fc = document.getElementById("floatingControls");
    if (!fc || document.getElementById("accentPickerWrap")) return;

    const wrap = document.createElement("div");
    wrap.id = "accentPickerWrap";
    wrap.className = "accent-picker-wrap";
    wrap.innerHTML = `
      <button type="button" class="accent-picker-btn" id="accentPickerBtn" title="${t("Акцентный цвет", "Asosiy rang")}">
        <span class="accent-picker-dot"></span>
      </button>
      <div class="accent-picker-tray" id="accentPickerTray">
        ${PORTAL_ACCENTS.map(a => `
          <button type="button" class="accent-swatch" data-accent-key="${a.key}" style="background:${a.hex}; --sw-c:${a.hex};" title="${t(a.ru, a.oz)}"></button>
        `).join("")}
      </div>
    `;
    fc.appendChild(wrap);

    const btn = document.getElementById("accentPickerBtn");
    const tray = document.getElementById("accentPickerTray");

    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const willOpen = !tray.classList.contains("open");
      tray.classList.toggle("open", willOpen);
      btn.classList.toggle("open", willOpen);
    });

    tray.querySelectorAll(".accent-swatch").forEach(sw => {
      sw.addEventListener("click", (e) => {
        e.stopPropagation();
        applyPortalAccent(sw.dataset.accentKey, true);
        tray.classList.remove("open");
        btn.classList.remove("open");
      });
    });

    document.addEventListener("click", (e) => {
      if (!e.target.closest("#accentPickerWrap")) {
        tray.classList.remove("open");
        btn.classList.remove("open");
      }
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        tray.classList.remove("open");
        btn.classList.remove("open");
      }
    });
  }

  function updateAccentPickerTitles() {
    const btn = document.getElementById("accentPickerBtn");
    if (btn) {
      const tip = t("Акцентный цвет", "Asosiy rang");
      btn.setAttribute(btn.hasAttribute("data-smart-title") ? "data-smart-title" : "title", tip);
    }
    document.querySelectorAll(".accent-swatch").forEach(sw => {
      const preset = PORTAL_ACCENTS.find(a => a.key === sw.dataset.accentKey);
      if (preset) {
        const tip = t(preset.ru, preset.oz);
        sw.setAttribute(sw.hasAttribute("data-smart-title") ? "data-smart-title" : "title", tip);
      }
    });
  }

  // ---------- 25. МЯГКИЙ ГРАДИЕНТНЫЙ ФОН (MESH AURA) НА ЭКРАНЕ ВХОДА ----------
  function ensureAuthMeshAura() {
    const auth = document.getElementById("authScreen");
    if (!auth || auth.querySelector(".auth-mesh-aura")) return;
    const aura = document.createElement("div");
    aura.className = "auth-mesh-aura";
    aura.setAttribute("aria-hidden", "true");
    aura.innerHTML = `<span></span><span></span><span></span>`;
    auth.insertBefore(aura, auth.firstChild);
  }

  // ---------- 27. ВСПЛЫВАЮЩАЯ МИНИ-КАРТОЧКА СТУДЕНТА (HOVER CARD, ЗАДЕРЖКА 350 МС) ----------
  let _hcShowTimer = null;
  let _hcHideTimer = null;
  let _hcActiveEl = null;

  function ensureStudentHoverCardEl() {
    let card = document.getElementById("studentMiniHoverCard");
    if (card) return card;
    card = document.createElement("div");
    card.id = "studentMiniHoverCard";
    card.className = "st-hover-card hidden";
    card.addEventListener("mouseenter", () => {
      clearTimeout(_hcHideTimer);
    });
    card.addEventListener("mouseleave", () => {
      scheduleHideStudentHoverCard();
    });
    document.body.appendChild(card);
    return card;
  }

  function hideStudentHoverCardNow() {
    clearTimeout(_hcShowTimer);
    clearTimeout(_hcHideTimer);
    _hcActiveEl = null;
    const card = document.getElementById("studentMiniHoverCard");
    if (card) card.classList.add("hidden");
  }

  function scheduleHideStudentHoverCard() {
    clearTimeout(_hcShowTimer);
    clearTimeout(_hcHideTimer);
    _hcHideTimer = setTimeout(() => {
      hideStudentHoverCardNow();
    }, 220);
  }

  function findStudentByIdOrName(idHint, nameHint) {
    const students = appState.students || [];
    if (idHint) {
      const byId = students.find(s => s.id === idHint);
      if (byId) return byId;
    }
    const raw = String(nameHint || "").trim();
    if (!raw || raw.length < 3) return null;
    // Убираем суффикс группы вида "Имя (FLG-125)"
    const clean = raw.replace(/\s*\([^)]+\)\s*$/, "").trim().toLowerCase();
    return (
      students.find(s => String(s.name || "").trim().toLowerCase() === clean) ||
      students.find(s => String(s.name || "").trim().toLowerCase() === raw.toLowerCase()) ||
      null
    );
  }

  function resolveStudentFromHoverTarget(el) {
    if (!el || !currentUser) return null;

    // 1. Прямой onclick="openStudentModal('st_...')"
    const oc = el.getAttribute("onclick") || "";
    const m = oc.match(/openStudentModal\(['"]([^'"]+)['"]\)/);
    if (m && m[1]) {
      return findStudentByIdOrName(m[1], el.textContent);
    }

    // 2. Внутри карточки дневника (.diary-card[data-diary-rec-id])
    const diaryCard = el.closest(".diary-card");
    if (diaryCard) {
      const recId = diaryCard.getAttribute("data-diary-rec-id") || "";
      if (recId) {
        const pools = [
          appState.monitoring,
          appState.psychLogs,
          appState.preventiveLogs,
          appState.rentLogs,
          appState.parentMeetings,
          appState.sportLogs,
          appState.dormPedagogueLogs,
          appState.womensCouncilLogs
        ];
        for (const pool of pools) {
          const rec = (pool || []).find(r => r && r.id === recId);
          if (rec && (rec.studentId || rec.studentName)) {
            const st = findStudentByIdOrName(rec.studentId, rec.studentName);
            if (st) return st;
          }
        }
      }
      return findStudentByIdOrName("", el.textContent);
    }

    // 3. Виджет ближайших дней рождения (.bday-chip-card)
    const bdayCard = el.closest(".bday-chip-card");
    if (bdayCard) {
      const nameDiv = bdayCard.querySelector("div > div:first-child");
      const nameTxt = nameDiv ? nameDiv.textContent.trim() : "";
      return findStudentByIdOrName("", nameTxt);
    }

    // 4. Таблица должников или карточка студента
    return findStudentByIdOrName("", el.textContent);
  }

  function renderStudentHoverCardContent(s) {
    const initials = (s.name || "ST").split(" ").map(p => p[0]).join("").slice(0, 2).toUpperCase() || "ST";
    const photoHtml = s.photo
      ? `<img src="${s.photo}" alt="${escapeHtmlFast(s.name)}" />`
      : initials;

    let housingLine = "";
    if (s.housingType === "dorm") {
      housingLine = `${t("Общежитие, комн. №", "Yotoqxona, xona №")} ${s.room || "—"}`;
    } else if (s.housingType === "rent") {
      housingLine = `${t("Съёмная кв.", "Ijara xonadon")}${s.address ? `: ${escapeHtmlFast(s.address)}` : ""}`;
    } else if (s.housingType === "relatives") {
      housingLine = `${t("У родственников", "Qarindoşinikida")}${s.address ? `: ${escapeHtmlFast(s.address)}` : ""}`;
    } else {
      housingLine = `${t("Свой дом", "Öz uyi")}${s.address ? `: ${escapeHtmlFast(s.address)}` : ""}`;
    }

    const monBadges = [];
    if ((appState.monitoring || []).some(m => m.studentId === s.id && m.status === "active")) {
      monBadges.push(`<span class="user-role-pill role-tutor" style="font-size:11px;">${t("Учет у тютора", "Tyutor nazoratida")}</span>`);
    }
    if ((appState.psychLogs || []).some(x => x.studentId === s.id && x.status !== "archived")) {
      monBadges.push(`<span class="user-role-pill role-psychologist" style="font-size:11px;">${t("Учет у психолога", "Psixolog nazoratida")}</span>`);
    }
    if ((appState.preventiveLogs || []).some(x => x.studentId === s.id && x.status !== "archived")) {
      monBadges.push(`<span class="user-role-pill role-inspector" style="font-size:11px;">${t("Учет у инспектора", "Inspektor nazoratida")}</span>`);
    }
    if (!monBadges.length) {
      monBadges.push(`<span class="badge-pill work" style="font-size:11px;">${t("На учете не состоит", "Nazoratda emas")}</span>`);
    }

    const digits = String(s.phone || "").replace(/\D/g, "");
    const tgHtml = digits
      ? `<a href="https://t.me/+${digits}" target="_blank" rel="noopener noreferrer" class="phone-tg-pill">${getBrandIconSvg("telegram", 14, 14)}<span>${escapeHtmlFast(s.phone)}</span></a>`
      : `<span class="st-meta">${t("Телефон не указан", "Telefon yöq")}</span>`;

    const safeId = String(s.id || "").replace(/'/g, "\\'");

    return `
      <div class="st-hc-top">
        <div class="st-hc-photo">${photoHtml}</div>
        <div class="st-hc-info">
          <div class="st-hc-name">${escapeHtmlFast(s.name)}</div>
          <div class="st-hc-meta">${escapeHtmlFast(s.group || "—")} • ${escapeHtmlFast(s.course || "—")} ${t("курс", "kurs")}</div>
          <div class="st-hc-housing">${housingLine}</div>
        </div>
      </div>
      <div class="st-hc-badges">${monBadges.join("")}</div>
      <div class="st-hc-foot">
        ${tgHtml}
        <button type="button" class="st-hc-open-btn" onclick="document.getElementById('studentMiniHoverCard')?.classList.add('hidden'); openStudentModal('${safeId}')">${t("Анкета", "Anketa")}</button>
      </div>
    `;
  }

  function showStudentHoverCardFor(anchorEl, student) {
    const card = ensureStudentHoverCardEl();
    card.innerHTML = renderStudentHoverCardContent(student);
    card.classList.remove("hidden");

    const rect = anchorEl.getBoundingClientRect();
    const cw = card.offsetWidth || 326;
    const ch = card.offsetHeight || 190;
    const pad = 12;

    let left = rect.left;
    if (left + cw + pad > window.innerWidth) {
      left = window.innerWidth - cw - pad;
    }
    if (left < pad) left = pad;

    let top = rect.bottom + 8;
    if (top + ch + pad > window.innerHeight && rect.top - ch - 8 > pad) {
      top = rect.top - ch - 8;
    }
    if (top < pad) top = pad;

    card.style.left = `${Math.round(left)}px`;
    card.style.top = `${Math.round(top)}px`;
  }

  function initStudentHoverCardListeners() {
    if (window.__stHoverCardListenersBound) return;
    window.__stHoverCardListenersBound = true;

    const MATCH_SELECTOR = [
      "#diariesContentArea .diary-card .st-name",
      "#birthdaysWidgetContainer .bday-chip-card",
      "#studentsContentArea .data-table .st-name-clickable",
      "#studentsContentArea .data-table tbody td:first-child strong",
      "#studentsContentArea .student-card .st-name"
    ].join(", ");

    document.addEventListener("mouseover", (e) => {
      if (!currentUser) return;
      const target = e.target.closest(MATCH_SELECTOR);
      if (!target) return;
      if (target === _hcActiveEl) {
        clearTimeout(_hcHideTimer);
        return;
      }
      clearTimeout(_hcShowTimer);
      clearTimeout(_hcHideTimer);
      _hcActiveEl = target;

      _hcShowTimer = setTimeout(() => {
        if (_hcActiveEl !== target || !document.body.contains(target)) return;
        const st = resolveStudentFromHoverTarget(target);
        if (st) {
          showStudentHoverCardFor(target, st);
        }
      }, 350);
    }, true);

    document.addEventListener("mouseout", (e) => {
      if (!_hcActiveEl) return;
      const related = e.relatedTarget;
      const card = document.getElementById("studentMiniHoverCard");
      if (related && (_hcActiveEl.contains(related) || (card && card.contains(related)))) {
        return;
      }
      scheduleHideStudentHoverCard();
    }, true);

    window.addEventListener("scroll", hideStudentHoverCardNow, true);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") hideStudentHoverCardNow();
    });
    document.addEventListener("mousedown", (e) => {
      if (!e.target.closest("#studentMiniHoverCard")) {
        hideStudentHoverCardNow();
      }
    });
  }


  // ---------- 28. ЛИЧНЫЙ ЛОГОТИП АВТОРА В ФУТЕРЕ + ВСПЛЫВАЮЩАЯ КАРТОЧКА ----------
  const AUTHOR_VERIFIED_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" class="icon icon-tabler icons-tabler-filled icon-tabler-rosette-discount-check"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M12.01 2.011a3.2 3.2 0 0 1 2.113 .797l.154 .145l.698 .698a1.2 1.2 0 0 0 .71 .341l.135 .008h1a3.2 3.2 0 0 1 3.195 3.018l.005 .182v1c0 .27 .092 .533 .258 .743l.09 .1l.697 .698a3.2 3.2 0 0 1 .147 4.382l-.145 .154l-.698 .698a1.2 1.2 0 0 0 -.341 .71l-.008 .135v1a3.2 3.2 0 0 1 -3.018 3.195l-.182 .005h-1a1.2 1.2 0 0 0 -.743 .258l-.1 .09l-.698 .697a3.2 3.2 0 0 1 -4.382 .147l-.154 -.145l-.698 -.698a1.2 1.2 0 0 0 -.71 -.341l-.135 -.008h-1a3.2 3.2 0 0 1 -3.195 -3.018l-.005 -.182v-1a1.2 1.2 0 0 0 -.258 -.743l-.09 -.1l-.697 -.698a3.2 3.2 0 0 1 -.147 -4.382l.145 -.154l.698 -.698a1.2 1.2 0 0 0 .341 -.71l.008 -.135v-1l.005 -.182a3.2 3.2 0 0 1 3.013 -3.013l.182 -.005h1a1.2 1.2 0 0 0 .743 -.258l.1 -.09l.698 -.697a3.2 3.2 0 0 1 2.269 -.944zm3.697 7.282a1 1 0 0 0 -1.414 0l-3.293 3.292l-1.293 -1.292l-.094 -.083a1 1 0 0 0 -1.32 1.497l2 2l.094 .083a1 1 0 0 0 1.32 -.083l4 -4l.083 -.094a1 1 0 0 0 -.083 -1.32z"/></svg>`;

  let _authorHcShowTimer = null;
  let _authorHcHideTimer = null;

  function ensureAuthorHoverCardEl() {
    let card = document.getElementById("authorMiniHoverCard");
    if (card) return card;
    card = document.createElement("div");
    card.id = "authorMiniHoverCard";
    card.className = "st-hover-card hidden";
    card.addEventListener("mouseenter", () => {
      clearTimeout(_authorHcHideTimer);
    });
    card.addEventListener("mouseleave", () => {
      scheduleHideAuthorHoverCard();
    });
    document.body.appendChild(card);

    window.addEventListener("scroll", hideAuthorHoverCardNow, true);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") hideAuthorHoverCardNow();
    });
    document.addEventListener("mousedown", (e) => {
      if (!e.target.closest("#authorMiniHoverCard") && !e.target.closest("#portalAuthorSigTrigger")) {
        hideAuthorHoverCardNow();
      }
    });
    return card;
  }

  function hideAuthorHoverCardNow() {
    clearTimeout(_authorHcShowTimer);
    clearTimeout(_authorHcHideTimer);
    const card = document.getElementById("authorMiniHoverCard");
    if (card) card.classList.add("hidden");
  }

  function scheduleHideAuthorHoverCard() {
    clearTimeout(_authorHcShowTimer);
    clearTimeout(_authorHcHideTimer);
    _authorHcHideTimer = setTimeout(() => {
      hideAuthorHoverCardNow();
    }, 220);
  }

  function showAuthorHoverCard(anchorEl) {
    if (!anchorEl) return;
    hideStudentHoverCardNow();
    const card = ensureAuthorHoverCardEl();
    const roleDesc = t(
      "Создатель, дизайнер, кодер и тестировщик портала MyTutors",
      "MyTutors portalining yaratuvçisi, dizayneri, dasturçisi va testlovçisi"
    );

    card.innerHTML = `
      <div class="st-hc-top">
        <div class="st-hc-photo">
          <img src="LANIGIRO5.jpeg" alt="Zafarjon Vaxobov" onerror="this.parentNode.textContent='ZV'" />
        </div>
        <div class="st-hc-info">
          <div class="st-hc-name">
            <span class="author-hc-name-row">
              <span>Zafarjon Vaxobov</span>
              <span class="author-verified-badge">${AUTHOR_VERIFIED_SVG}</span>
            </span>
          </div>
          <div class="st-hc-meta">Admin &amp; Developer</div>
          <div class="st-hc-housing">${roleDesc}</div>
        </div>
      </div>
      <div class="st-hc-foot">
        <a href="https://t.me/lanigiromusic" target="_blank" rel="noopener noreferrer" class="phone-tg-pill">
          ${getBrandIconSvg("telegram", 14, 14)}
          <span>@lanigiromusic</span>
        </a>
      </div>
    `;

    card.classList.remove("hidden");
    const rect = anchorEl.getBoundingClientRect();
    const cw = card.offsetWidth || 326;
    const ch = card.offsetHeight || 168;
    const pad = 12;

    let left = rect.right - cw;
    if (left < pad) left = pad;
    if (left + cw + pad > window.innerWidth) left = window.innerWidth - cw - pad;

    let top = rect.top - ch - 10;
    if (top < pad) top = rect.bottom + 10;

    card.style.left = `${Math.round(left)}px`;
    card.style.top = `${Math.round(top)}px`;
  }

  function bindAuthorSignatureHoverCard() {
    const trigger = document.getElementById("portalAuthorSigTrigger");
    if (!trigger || trigger.dataset.hcBound === "1") return;
    trigger.dataset.hcBound = "1";

    trigger.addEventListener("mouseenter", () => {
      clearTimeout(_authorHcHideTimer);
      clearTimeout(_authorHcShowTimer);
      _authorHcShowTimer = setTimeout(() => {
        showAuthorHoverCard(trigger);
      }, 160);
    });
    trigger.addEventListener("mouseleave", () => {
      scheduleHideAuthorHoverCard();
    });
    trigger.addEventListener("click", (e) => {
      e.stopPropagation();
      const card = document.getElementById("authorMiniHoverCard");
      if (card && !card.classList.contains("hidden")) {
        hideAuthorHoverCardNow();
      } else {
        showAuthorHoverCard(trigger);
      }
    });
  }


  // ---------- 29. МОДАЛЬНОЕ ОКНО «БЕЗОПАСНОЕ ПОДКЛЮЧЕНИЕ» (ПОЯСНЕНИЕ ШИФРОВАНИЯ + ФИКСИРОВАННАЯ ДЕШИФРОВКА 3 СЕК) ----------
  const SEC_CIPHER_POOLS = {
    narrow: "il1!|:;/",
    medium: "abcdefghknopqsuvxyz023456789*+?",
    wide: "ABCDEFGHKLNOPQRSTUVXYZ0123456789#$&+"
  };
  let _secDecryptRafId = 0;
  let _secDecryptRunToken = 0;

  function pickMatchedCipherChar(origCh) {
    if (/\s/.test(origCh)) return origCh;
    let pool = SEC_CIPHER_POOLS.medium;
    if (/^[iljtfr1Iıігьъ.,;:()'"`‘’\-–—•]$/.test(origCh)) {
      pool = SEC_CIPHER_POOLS.narrow;
    } else if (/^[A-ZА-ЯЁÖĞŞÇmwжшщюфы]$/.test(origCh)) {
      pool = SEC_CIPHER_POOLS.wide;
    }
    return pool[Math.floor(Math.random() * pool.length)];
  }

  function stopSecurityTextDecryption() {
    _secDecryptRunToken++;
    if (_secDecryptRafId) {
      cancelAnimationFrame(_secDecryptRafId);
      _secDecryptRafId = 0;
    }
  }

  function unlockSecurityModalDimensions(modal) {
    if (!modal) return;
    const bodyEl = modal.querySelector(".sec-modal-body");
    if (bodyEl) {
      bodyEl.style.height = "";
      bodyEl.style.overflow = "";
      bodyEl.classList.remove("is-decrypting");
    }
    modal.querySelectorAll(".sec-info-card, .sec-info-lead, .sec-info-p").forEach(el => {
      el.style.height = "";
      el.style.minHeight = "";
      el.style.overflow = "";
    });
    modal.querySelectorAll(".sec-tech-code").forEach(el => {
      el.style.width = "";
      el.style.textAlign = "";
    });
  }

  function startSecurityTextDecryption(modal) {
    stopSecurityTextDecryption();
    if (!modal) return;

    const bodyEl = modal.querySelector(".sec-modal-body");
    const pillEl = modal.querySelector(".sec-verified-pill");
    if (!bodyEl) return;

    const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const cards = [...bodyEl.querySelectorAll(".sec-info-card")];
    const blocks = [...bodyEl.querySelectorAll(".sec-info-lead, .sec-info-p")];
    const badges = [...bodyEl.querySelectorAll(".sec-tech-code")];
    if (!blocks.length) return;

    // 1. Замеряем точные размеры финальной вёрстки ДО начала подмены символов
    void bodyEl.offsetHeight;
    const bodyHeight = Math.ceil(bodyEl.getBoundingClientRect().height);
    const cardHeights = cards.map(c => Math.ceil(c.getBoundingClientRect().height));
    const blockHeights = blocks.map(b => Math.ceil(b.getBoundingClientRect().height));
    const badgeWidths = badges.map(b => Math.ceil(b.getBoundingClientRect().width));

    // 2. Жёстко фиксируем высоты блоков/карточек и ширину бейджей (ноль сдвигов вёрстки)
    if (bodyHeight > 0) {
      bodyEl.style.height = `${bodyHeight}px`;
      bodyEl.style.overflow = "hidden";
    }
    cards.forEach((c, idx) => {
      if (cardHeights[idx] > 0) {
        c.style.height = `${cardHeights[idx]}px`;
        c.style.overflow = "hidden";
      }
    });
    blocks.forEach((b, idx) => {
      if (blockHeights[idx] > 0) {
        b.style.height = `${blockHeights[idx]}px`;
        b.style.overflow = "hidden";
      }
    });
    badges.forEach((b, idx) => {
      if (badgeWidths[idx] > 0) {
        b.style.width = `${badgeWidths[idx]}px`;
        b.style.textAlign = "center";
      }
    });

    // 3. Собираем все текстовые узлы строго в порядке чтения (включая strong и .sec-tech-code)
    const entries = [];
    let totalChars = 0;
    blocks.forEach(block => {
      const walker = document.createTreeWalker(block, NodeFilter.SHOW_TEXT, null);
      let node;
      while ((node = walker.nextNode())) {
        const text = node.nodeValue || "";
        if (!text.trim()) continue;
        entries.push({
          node,
          original: text,
          startIndex: totalChars,
          len: text.length,
          scrambled: new Array(text.length)
        });
        totalChars += text.length;
      }
    });

    if (!totalChars) {
      unlockSecurityModalDimensions(modal);
      return;
    }

    // Стартовый кадр из соразмерных по ширине символов, букв и цифр
    entries.forEach(ent => {
      for (let i = 0; i < ent.len; i++) {
        ent.scrambled[i] = pickMatchedCipherChar(ent.original[i]);
      }
      ent.node.nodeValue = ent.scrambled.join("");
    });

    const isOz = currentLang === "oz";
    const verifiedLabel = isOz ? "Sertifikat haqiqiy" : "Сертификат действителен";
    const decodingLabel = isOz ? "Deşifrlanmoqda..." : "Расшифровка...";

    bodyEl.classList.add("is-decrypting");
    if (pillEl) {
      pillEl.classList.add("is-decrypting");
      pillEl.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a9 9 0 1 0 9 9"/></svg>
        <span>${decodingLabel}</span>
      `;
    }

    const runToken = ++_secDecryptRunToken;
    const durationMs = 3000;
    const startTs = performance.now();
    let lastScrambleTick = 0;

    const finishAnimation = () => {
      entries.forEach(ent => {
        ent.node.nodeValue = ent.original;
      });
      unlockSecurityModalDimensions(modal);
      if (pillEl) {
        pillEl.classList.remove("is-decrypting");
        pillEl.innerHTML = `
          <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5l10 -10"/></svg>
          <span>${verifiedLabel}</span>
        `;
      }
      _secDecryptRafId = 0;
    };

    const tick = (now) => {
      if (runToken !== _secDecryptRunToken || modal.classList.contains("hidden")) {
        _secDecryptRafId = 0;
        return;
      }

      const elapsed = now - startTs;
      const rawProgress = Math.min(1, elapsed / durationMs);
      // Плавная волна расшифровки сверху вниз (построчно)
      const easedProgress = rawProgress < 0.08
        ? (rawProgress / 0.08) * 0.04
        : 0.04 + ((rawProgress - 0.08) / 0.92) * 0.96;
      const revealCount = Math.floor(easedProgress * totalChars);

      const shouldMutateGlyphs = (now - lastScrambleTick) >= 45;
      if (shouldMutateGlyphs) lastScrambleTick = now;

      entries.forEach(ent => {
        const endIndex = ent.startIndex + ent.len;
        if (revealCount >= endIndex) {
          if (ent.node.nodeValue !== ent.original) {
            ent.node.nodeValue = ent.original;
          }
          return;
        }
        const localReveal = Math.max(0, revealCount - ent.startIndex);
        let out = localReveal > 0 ? ent.original.slice(0, localReveal) : "";
        for (let i = localReveal; i < ent.len; i++) {
          const origCh = ent.original[i];
          if (/\s/.test(origCh)) {
            out += origCh;
          } else {
            if (shouldMutateGlyphs) {
              ent.scrambled[i] = pickMatchedCipherChar(origCh);
            }
            out += ent.scrambled[i];
          }
        }
        ent.node.nodeValue = out;
      });

      if (rawProgress < 1) {
        _secDecryptRafId = requestAnimationFrame(tick);
      } else {
        finishAnimation();
      }
    };

    _secDecryptRafId = requestAnimationFrame(tick);
  }

  function renderSecurityInfoModalContent(withAnimation = false) {
    const modal = document.getElementById("securityInfoModal");
    if (!modal) return;
    stopSecurityTextDecryption();
    const isOz = currentLang === "oz";

    const titleText = isOz ? "Xavfsiz ulaniş" : "Безопасное подключение";
    const subText = isOz
      ? "mytutors.uz • SSL/TLS sertifikati tasdiqlangan"
      : "mytutors.uz • Сертификат SSL/TLS подтверждён";

    const p1 = isOz
      ? "Uşbu saytga kiritayotgan ma’lumotlaringiz (masalan, rasmlar, parollar va telefon raqamlari) himoyalangan."
      : "Информация, которую вы сообщаете этому сайту (например, фотографии, пароли и номера телефонов), защищена.";

    const p2 = isOz
      ? `Tizim <span class="sec-tech-code">YR1</span> uşbu sertifikatni haqiqatan ham berganligini tekşirdi. Sertifikatning ommaviy audit ma’lumotlari server tomonidan taqdim etilgan va haqiqiy hisoblanadi.`
      : `Система проверила, что <span class="sec-tech-code">YR1</span> действительно выпустил этот сертификат. Сведения публичного аудита сертификата предоставлены сервером и являются действительными.`;

    const p3 = isOz
      ? `<strong>mytutors.uz</strong> bilan ulaniş zamonaviy şifrlaş usullari yordamida himoyalangan.`
      : `Соединение с <strong>mytutors.uz</strong> защищено с помощью современных методов шифрования.`;

    const p4 = isOz
      ? `Ma’lumotlarni uzatiş uçun <span class="sec-tech-code">TLS 1.3</span> protokoli qöllaniladi.`
      : `Для передачи данных используется протокол <span class="sec-tech-code">TLS 1.3</span>.`;

    const p5 = isOz
      ? `Ulaniş <span class="sec-tech-code">AES_128_GCM</span> yordamida şifrlangan va tekşirilgan. Kalitlar almaşinuvi mexanizmi sifatida <span class="sec-tech-code">X25519MLKEM768</span> qöllaniladi.`
      : `Соединение зашифровано и проверено с помощью <span class="sec-tech-code">AES_128_GCM</span>. В качестве механизма обмена ключами используется <span class="sec-tech-code">X25519MLKEM768</span>.`;

    const verifiedLabel = isOz ? "Sertifikat haqiqiy" : "Сертификат действителен";
    const closeLabel = isOz ? "Yopiş" : "Закрыть";

    modal.innerHTML = `
      <div class="modal-box" onclick="event.stopPropagation()">
        <div class="sec-modal-head">
          <div class="sec-modal-head-left">
            <div class="sec-modal-shield">
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a12 12 0 0 0 8.5 3a12 12 0 0 1 -8.5 15a12 12 0 0 1 -8.5 -15a12 12 0 0 0 8.5 -3"/><path d="M9 12l2 2l4 -4"/></svg>
            </div>
            <div>
              <h3 class="sec-modal-title">${titleText}</h3>
              <div class="sec-modal-sub">${subText}</div>
            </div>
          </div>
          <button type="button" class="icon-circle-btn sm" onclick="closeModal('securityInfoModal')" aria-label="${closeLabel}">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6l-12 12"/><path d="M6 6l12 12"/></svg>
          </button>
        </div>
        <div class="sec-modal-body">
          <p class="sec-info-lead">${p1}</p>
          <div class="sec-info-card">
            <p class="sec-info-p">${p2}</p>
            <p class="sec-info-p">${p3}</p>
          </div>
          <div class="sec-info-card">
            <p class="sec-info-p">${p4}</p>
            <p class="sec-info-p">${p5}</p>
          </div>
        </div>
        <div class="sec-modal-foot">
          <span class="sec-verified-pill">
            <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5l10 -10"/></svg>
            <span>${verifiedLabel}</span>
          </span>
          <button type="button" class="btn-export" onclick="closeModal('securityInfoModal')">${closeLabel}</button>
        </div>
      </div>
    `;

    if (withAnimation) {
      startSecurityTextDecryption(modal);
    }
  }

  window.openSecurityInfoModal = function() {
    let modal = document.getElementById("securityInfoModal");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "securityInfoModal";
      modal.className = "modal-backdrop hidden";
      modal.style.zIndex = "1420";
      modal.addEventListener("click", () => {
        stopSecurityTextDecryption();
        closeModal("securityInfoModal");
      });
      document.body.appendChild(modal);
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && !modal.classList.contains("hidden")) {
          stopSecurityTextDecryption();
          closeModal("securityInfoModal");
        }
      });
    }
    modal.classList.remove("hidden");
    renderSecurityInfoModalContent(true);
  };

  // ---------- 30. CLOUDFLARE R2 (ФОТО + ДОКУМЕНТЫ PDF/DOCX/XLSX) + CORS-SAFE DOCX + УМНЫЙ КЭШ ДЛЯ 5 000+ СТУДЕНТОВ ----------
  const R2_MAX_DOC_BYTES = 15 * 1024 * 1024; // 15 МБ (согласовано с Worker v5)
  const R2_MAX_LOCAL_FALLBACK_BYTES = 1.5 * 1024 * 1024; // В локальный base64 допускаются только мелкие файлы <= 1.5 МБ
  const R2_DOC_EXT_TO_MIME = {
    pdf: "application/pdf",
    doc: "application/msword",
    docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    xls: "application/vnd.ms-excel",
    xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    ppt: "application/vnd.ms-powerpoint",
    pptx: "application/vnd.openxmlformats-officedocument.presentationml.presentation",
    txt: "text/plain",
    csv: "text/csv"
  };

  function getWorkerBaseUrl() {
    if (typeof TELEGRAM_WORKER_URL !== "string" || !TELEGRAM_WORKER_URL.startsWith("http")) return "";
    return TELEGRAM_WORKER_URL.replace(/\/+$/, "");
  }

  function normalizeDocDataUrlMime(rawDataUrl, ext) {
    const canonicalMime = R2_DOC_EXT_TO_MIME[ext];
    if (!rawDataUrl || !canonicalMime) return rawDataUrl;
    const commaIdx = rawDataUrl.indexOf(",");
    if (commaIdx === -1) return rawDataUrl;
    const header = rawDataUrl.slice(0, commaIdx);
    const payload = rawDataUrl.slice(commaIdx + 1);
    // На Windows браузеры часто отдают пустой MIME или application/octet-stream для .docx/.xlsx/.csv — нормализуем под Worker v5
    const curMimeMatch = header.match(/^data:([^;]+);base64$/i);
    const curMime = curMimeMatch ? curMimeMatch[1].toLowerCase() : "";
    if (!curMime || curMime === "application/octet-stream" || !Object.values(R2_DOC_EXT_TO_MIME).includes(curMime)) {
      return `data:${canonicalMime};base64,${payload}`;
    }
    return rawDataUrl;
  }

  window.uploadImageToR2 = async function(dataUrl, folder = "misc") {
    if (!dataUrl || typeof dataUrl !== "string") return "";
    if (!dataUrl.startsWith("data:image/")) return dataUrl;
    const workerBase = getWorkerBaseUrl();
    if (!workerBase) return dataUrl;

    const endpoint = `${workerBase}/upload`;
    try {
      if (window.portalProgressBar) window.portalProgressBar.start();
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 25000);
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ dataUrl, folder }),
        signal: ctrl.signal
      });
      clearTimeout(timer);

      if (res.ok) {
        const json = await res.json();
        if (json && json.ok && json.url) {
          return json.url;
        }
      }
    } catch (err) {
      console.warn("R2 image upload fallback to base64:", err);
    } finally {
      if (window.portalProgressBar) window.portalProgressBar.done();
    }
    // Безопасный фолбэк: если R2 временно недоступен — сохраняем сжатое фото локально в base64
    return dataUrl;
  };

  window.uploadDocumentToR2 = async function(file, rawDataUrl, folder = "docs") {
    if (!rawDataUrl || typeof rawDataUrl !== "string") return null;
    const workerBase = getWorkerBaseUrl();
    if (!workerBase) return null;

    const fileName = file && file.name ? String(file.name) : "document.pdf";
    const ext = (fileName.split(".").pop() || "").toLowerCase();
    const normalizedDataUrl = normalizeDocDataUrlMime(rawDataUrl, ext);
    const endpoint = `${workerBase}/upload-file`;

    try {
      if (window.portalProgressBar) window.portalProgressBar.start();
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 60000);
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          dataUrl: normalizedDataUrl,
          folder,
          fileName
        }),
        signal: ctrl.signal
      });
      clearTimeout(timer);

      if (res.ok) {
        const json = await res.json();
        if (json && json.ok && json.url) {
          return {
            name: json.name || fileName,
            size: json.size || (file ? file.size : 0),
            type: json.mime || R2_DOC_EXT_TO_MIME[ext] || (file ? file.type : ""),
            url: json.url,
            dataUrl: json.url,
            data: json.url
          };
        }
      } else {
        console.warn("R2 document upload HTTP error:", res.status);
      }
    } catch (err) {
      console.warn("R2 document upload error:", err);
    } finally {
      if (window.portalProgressBar) window.portalProgressBar.done();
    }
    return null;
  };

  // 30.1. Загрузка фото студента (3:4) в R2
  window.handleStudentPhotoUpload = function(e) {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async () => {
      showToast(t("Обработка и загрузка фото в облако...", "Rasm qayta işlanmoqda va bulutga yuklanmoqda..."));
      const processed = await processStudentPhoto3x4(reader.result, 360, 480);
      const finalUrl = await uploadImageToR2(processed, "students");
      modalStudentState.photo = finalUrl;
      renderStudentPhotoPreview();
      const isCloud = finalUrl.startsWith("http");
      showToast(
        isCloud
          ? t("Фото студента сохранено в Cloudflare R2 (3:4)", "Talaba rasmi Cloudflare R2 ga saqlandi (3:4)")
          : t("Фото студента загружено (формат 3:4, 360×480)", "Talaba rasmi yuklandi (3:4 format, 360×480)")
      );
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  // 30.2. Загрузка фото обходов общежития / съёмных квартир в R2
  window.handleFieldVisitPhoto = function(e, kind) {
    const file = e.target.files && e.target.files[0];
    e.target.value = "";
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = async () => {
        const maxW = 1080;
        const scale = Math.min(1, maxW / img.width);
        const c = document.createElement("canvas");
        c.width = Math.round(img.width * scale);
        c.height = Math.round(img.height * scale);
        c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
        const compressed = c.toDataURL("image/jpeg", 0.78);

        const statusId = kind === "dorm" ? "dormVisitPhotoStatus" : "rentVisitPhotoStatus";
        const statusEl = document.getElementById(statusId);
        if (statusEl) statusEl.textContent = t("Загрузка фото...", "Rasm yuklanmoqda...");

        const finalUrl = await uploadImageToR2(compressed, kind === "dorm" ? "dorm" : "rent");
        if (kind === "dorm") {
          _pendingDormVisitPhoto = finalUrl;
        } else {
          _pendingRentVisitPhoto = finalUrl;
        }
        if (statusEl) statusEl.textContent = t("Фото прикреплено ✓", "Rasm biriktirildi ✓");
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  };

  // 30.3. Загрузка фото и документов (PDF, DOCX, XLSX и др.) в дневники и мониторинг через R2
  const _origHandleDiaryMediaUpload = window.handleDiaryMediaUpload;
  window.handleDiaryMediaUpload = function(e, scope, mediaType) {
    const files = Array.from(e.target.files || []);
    e.target.value = "";
    if (!files.length) return;
    if (!_diaryMediaDraft[scope]) _diaryMediaDraft[scope] = { photos: [], files: [] };

    if (mediaType !== "photos") {
      const remain = Math.max(0, 10 - _diaryMediaDraft[scope].files.length);
      const slice = files.slice(0, remain);
      if (!slice.length) {
        showToast(t("Максимум 10 файлов на запись", "Har bir qaydga maksimal 10 ta fayl"));
        return;
      }

      slice.forEach(file => {
        const ext = (String(file.name || "").split(".").pop() || "").toLowerCase();
        if (!Object.prototype.hasOwnProperty.call(R2_DOC_EXT_TO_MIME, ext)) {
          showToast(
            t(
              `Формат .${ext || "?"} не поддерживается (разрешены: PDF, DOC/DOCX, XLS/XLSX, PPT/PPTX, TXT, CSV)`,
              `.${ext || "?"} formati qöllab-quvvatlanmaydi (ruxsat etilgan: PDF, DOCX, XLSX, PPTX, TXT, CSV)`
            ),
            { type: "warning" }
          );
          return;
        }
        if (file.size > R2_MAX_DOC_BYTES) {
          const mb = (file.size / (1024 * 1024)).toFixed(1);
          showToast(
            t(`Файл «${file.name}» (${mb} МБ) превышает лимит 15 МБ`, `«${file.name}» fayli (${mb} MB) 15 MB limitidan oşdi`),
            { type: "error" }
          );
          return;
        }

        const reader = new FileReader();
        reader.onload = async () => {
          const rawDataUrl = reader.result;
          showToast(t(`Загрузка «${file.name}» в облако...`, `«${file.name}» bulutga yuklanmoqda...`));
          const uploaded = await uploadDocumentToR2(file, rawDataUrl, `diary_${scope}`);
          if (uploaded && uploaded.url) {
            _diaryMediaDraft[scope].files.push(uploaded);
            showToast(t(`Файл «${uploaded.name}» сохранён в Cloudflare R2`, `«${uploaded.name}» Cloudflare R2 ga saqlandi`));
          } else if (file.size <= R2_MAX_LOCAL_FALLBACK_BYTES) {
            const safeDataUrl = normalizeDocDataUrlMime(rawDataUrl, ext);
            _diaryMediaDraft[scope].files.push({
              name: file.name,
              size: file.size,
              type: R2_DOC_EXT_TO_MIME[ext] || file.type || "",
              dataUrl: safeDataUrl,
              data: safeDataUrl
            });
            showToast(t(`Файл «${file.name}» прикреплён локально`, `«${file.name}» lokal biriktirildi`), { type: "warning" });
          } else {
            showToast(
              t(
                `Не удалось загрузить «${file.name}» в Cloudflare R2. Проверьте Worker v5 и повторите попытку`,
                `«${file.name}» faylini Cloudflare R2 ga yuklab bölmadi. Worker v5 ni tekşirib qayta urining`
              ),
              { type: "error" }
            );
            return;
          }
          if (typeof updateDiaryMediaStatusLabel === "function") {
            updateDiaryMediaStatusLabel(scope);
          }
        };
        reader.readAsDataURL(file);
      });
      return;
    }

    const remain = Math.max(0, 10 - _diaryMediaDraft[scope].photos.length);
    const slice = files.slice(0, remain);
    if (!slice.length) {
      showToast(t("Максимум 10 фото на запись", "Har bir qaydga maksimal 10 ta rasm"));
      return;
    }

    showToast(t("Загрузка фото в облако...", "Rasmlar bulutga yuklanmoqda..."));
    slice.forEach(file => {
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = async () => {
          const maxW = 1080;
          const scale = Math.min(1, maxW / img.width);
          const c = document.createElement("canvas");
          c.width = Math.round(img.width * scale);
          c.height = Math.round(img.height * scale);
          c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
          const compressed = c.toDataURL("image/jpeg", 0.76);
          const finalUrl = await uploadImageToR2(compressed, `diary_${scope}`);
          _diaryMediaDraft[scope].photos.push(finalUrl);
          if (typeof updateDiaryMediaStatusLabel === "function") {
            updateDiaryMediaStatusLabel(scope);
          }
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  };

  // 30.4. Корректное открытие R2-документов (PDF в новой вкладке, Office-файлы — скачивание без ухода со страницы)
  const _origRenderDiaryEntryMediaHtml = window.renderDiaryEntryMediaHtml;
  if (typeof _origRenderDiaryEntryMediaHtml === "function") {
    window.renderDiaryEntryMediaHtml = function() {
      let html = _origRenderDiaryEntryMediaHtml.apply(this, arguments);
      if (typeof html === "string" && html.includes("/file/")) {
        html = html.replace(/<a\b([^>]*href=["']https?:\/\/[^"']*\/file\/[^"']*["'][^>]*)>/gi, (full, attrs) => {
          let nextAttrs = attrs;
          if (/\.pdf(?:["']|\?)/i.test(attrs)) {
            nextAttrs = nextAttrs.replace(/\s+download(?:=(["'])[^"']*\1)?/gi, "");
          }
          if (!/\btarget=/i.test(nextAttrs)) {
            nextAttrs += ' target="_blank"';
          }
          if (!/\brel=/i.test(nextAttrs)) {
            nextAttrs += ' rel="noopener noreferrer"';
          }
          return `<a${nextAttrs}>`;
        });
      }
      return html;
    };
  }

  // 30.5. Загрузка аватара профиля пользователя в R2
  window.handleProfilePhotoUpload = function(e) {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      compressAvatarDataUrl(reader.result, async (compressed) => {
        const finalUrl = await uploadImageToR2(compressed, "avatars");
        currentUser.photo = finalUrl;
        const idx = appState.users.findIndex(u => u.id === currentUser.id);
        if (idx !== -1) appState.users[idx].photo = finalUrl;

        saveState();
        syncUsersToGoogleDrive();
        updateHeaderAndGreeting();
        syncProfileCV(true);
        showToast(t("Фото обновлено в профиле, CV и верхнем меню", "Rasm profil, CV va yuqori menyuda yangilandi"));
      });
    };
    reader.readAsDataURL(file);
  };

  // 30.6. Безопасная подгрузка HTTPS-фото (R2) при экспорте карточки студента в DOCX (без ошибок CORS canvas)
  const _origPrepareDocxPhotoBytes = window.prepareDocxPhotoBytes;
  if (typeof _origPrepareDocxPhotoBytes === "function") {
    window.prepareDocxPhotoBytes = async function(photoDataUrl) {
      if (photoDataUrl && /^https?:\/\//i.test(photoDataUrl)) {
        try {
          const res = await fetch(photoDataUrl, { method: "GET", mode: "cors" });
          if (res.ok) {
            const blob = await res.blob();
            const localDataUrl = await new Promise((resolve) => {
              const fr = new FileReader();
              fr.onload = () => resolve(fr.result || "");
              fr.onerror = () => resolve("");
              fr.readAsDataURL(blob);
            });
            if (localDataUrl) {
              return _origPrepareDocxPhotoBytes.call(this, localDataUrl);
            }
          }
        } catch (err) {
          console.warn("DOCX R2 photo fetch fallback:", err);
        }
      }
      return _origPrepareDocxPhotoBytes.apply(this, arguments);
    };
  }

  // 30.7. Умное кэширование localStorage для баз на 1 300 – 5 000+ студентов (очистка тяжёлых base64 во всех дневниках, сохранение ссылок R2)
  window.safeSaveLocalState = function() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
    } catch (e) {
      // Уровень 1: сохраняем всю базу, вырезая тяжёлые base64-данные, но оставляя все короткие ссылки R2 (https://)
      try {
        const stripBase64 = (val) => (typeof val === "string" && val.startsWith("data:") ? "" : val);
        const stripPhotosArr = (arr) => Array.isArray(arr) ? arr.filter(x => typeof x === "string" && !x.startsWith("data:")) : arr;
        const stripFilesArr = (arr) => Array.isArray(arr)
          ? arr.filter(f => {
              if (!f) return false;
              const link = String(f.url || f.dataUrl || f.data || "");
              return !link.startsWith("data:");
            })
          : arr;
        const stripEntry = (en) => {
          if (!en || typeof en !== "object") return en;
          return {
            ...en,
            photo: stripBase64(en.photo),
            photos: stripPhotosArr(en.photos),
            files: stripFilesArr(en.files)
          };
        };
        const stripLogList = (list) => Array.isArray(list)
          ? list.map(item => {
              if (!item || typeof item !== "object") return item;
              return {
                ...item,
                photo: stripBase64(item.photo),
                photos: stripPhotosArr(item.photos),
                files: stripFilesArr(item.files),
                entries: Array.isArray(item.entries) ? item.entries.map(stripEntry) : item.entries
              };
            })
          : list;

        const lite = {
          ...appState,
          students: (appState.students || []).map(s => ({ ...s, photo: stripBase64(s.photo) })),
          dormLogs: stripLogList(appState.dormLogs),
          rentLogs: stripLogList(appState.rentLogs),
          monitoring: stripLogList(appState.monitoring),
          psychLogs: stripLogList(appState.psychLogs),
          preventiveLogs: stripLogList(appState.preventiveLogs),
          parentMeetings: stripLogList(appState.parentMeetings),
          sportLogs: stripLogList(appState.sportLogs),
          dormPedagogueLogs: stripLogList(appState.dormPedagogueLogs),
          womensCouncilLogs: stripLogList(appState.womensCouncilLogs),
          chats: (appState.chats || []).map(c => ({
            ...c,
            messages: (c.messages || []).slice(-30).map(m => ({ ...m, images: [], files: [] }))
          }))
        };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(lite));
      } catch (_) {
        // Уровень 2 (5000+ студентов): не блокируем работу, данные всегда подтянутся из Google Drive
      }
    }
  };


  // ---------- 31. МЕНЮ ПРОФИЛЯ: ПОЛИТИКА КОНФИДЕНЦИАЛЬНОСТИ, КАРТА ПОРТАЛА (MINDMAP) + СКРЫТИЕ ПЛАШКИ GOOGLE DRIVE ----------
  const PRIVACY_PORTAL_URL = "https://mytutors.uz/privacy/";
  const MINDMAP_PORTAL_URL = "https://mytutors.uz/mind";
  const PRIVACY_ICON_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a12 12 0 0 0 8.5 3a12 12 0 0 1 -8.5 15a12 12 0 0 1 -8.5 -15a12 12 0 0 0 8.5 -3"/><path d="M12 11m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"/><path d="M12 12l0 2.5"/></svg>`;
  const MINDMAP_ICON_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round"><path d="M3 15m0 2a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2v2a2 2 0 0 1 -2 2h-2a2 2 0 0 1 -2 -2z"/><path d="M15 15m0 2a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2v2a2 2 0 0 1 -2 2h-2a2 2 0 0 1 -2 -2z"/><path d="M9 3m0 2a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2v2a2 2 0 0 1 -2 2h-2a2 2 0 0 1 -2 -2z"/><path d="M6 15v-1a2 2 0 0 1 2 -2h8a2 2 0 0 1 2 2v1"/><path d="M12 9l0 3"/></svg>`;
  const MINDMAP_EXT_SVG = `<svg class="pm-ext-icon" xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 6h-6a2 2 0 0 0 -2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-6"/><path d="M11 13l9 -9"/><path d="M15 4h5v5"/></svg>`;

  function isProfileLogoutElement(el) {
    if (!el) return false;
    const oc = String(el.getAttribute("onclick") || "");
    const txt = String(el.textContent || "").trim();
    const idCls = `${el.id || ""} ${typeof el.className === "string" ? el.className : ""}`;
    return /logout|signout/i.test(oc) || /logout/i.test(idCls) || /выйти|выход|çiqiş|chiqish|profildan\s+çiq/i.test(txt);
  }

  function isProfileEditCvElement(el) {
    if (!el || el.classList.contains("profile-mindmap-menu-item")) return false;
    const txt = String(el.textContent || "").trim();
    const oc = String(el.getAttribute("onclick") || "");
    if (/cv/i.test(txt) && /профил|profil/i.test(txt)) return true;
    if (/openProfile|editProfile|openMyProfile|openProfileModal/i.test(oc)) return true;
    return false;
  }

  function isProfileMenuDividerEl(el) {
    if (!el || el.nodeType !== 1) return false;
    if (el.tagName === "HR") return true;
    const cls = typeof el.className === "string" ? el.className : "";
    const hasContent = Boolean((el.textContent || "").trim()) || Boolean(el.querySelector("svg, img, button, a, input"));
    if (hasContent) return false;
    if (/divid|sep|line|hr/i.test(cls)) return true;
    if (el.tagName === "DIV" && el.children.length === 0) return true;
    return false;
  }

  function hideGoogleDriveSyncCardInContainer(menuEl, editBtn, logoutBtn) {
    if (!menuEl) return;
    const candidates = new Set();
    menuEl.querySelectorAll("div, section, aside, p, span").forEach(node => {
      if (node === menuEl || node === editBtn || node === logoutBtn) return;
      if (node.classList.contains("profile-mindmap-menu-item")) return;
      if (editBtn && node.contains(editBtn)) return;
      if (logoutBtn && node.contains(logoutBtn)) return;
      if (node.querySelector('a[href*=".pdf"]')) return;

      const txt = String(node.textContent || "").trim();
      const idCls = `${node.id || ""} ${typeof node.className === "string" ? node.className : ""}`;
      const matchesDrive =
        /google\s*drive/i.test(txt) ||
        /mytutors_root/i.test(txt) ||
        /drive.*(sync|sinxron|status|badge|pill|card|box)|sync.*(drive|status|badge|pill|card|box)/i.test(idCls);

      if (!matchesDrive) return;

      // Поднимаемся до контейнера самой плашки Google Drive внутри меню профиля
      let box = node;
      while (box.parentElement && box.parentElement !== menuEl) {
        const p = box.parentElement;
        if (editBtn && p.contains(editBtn)) break;
        if (logoutBtn && p.contains(logoutBtn)) break;
        if (p.querySelector('a[href*=".pdf"]')) break;
        if (p.tagName === "HEADER" || p.id === "appShell" || p === document.body) break;
        box = p;
      }
      if (box && box !== menuEl && (!editBtn || !box.contains(editBtn)) && (!logoutBtn || !box.contains(logoutBtn))) {
        candidates.add(box);
      }
    });

    candidates.forEach(box => {
      if (!box.classList.contains("portal-drive-pill-hidden")) {
        box.classList.add("portal-drive-pill-hidden");
      }
      // Если сверху и снизу от скрытой плашки остались два разделителя подряд — скрываем верхний
      const prev = box.previousElementSibling;
      const next = box.nextElementSibling;
      if (isProfileMenuDividerEl(prev) && isProfileMenuDividerEl(next)) {
        prev.classList.add("portal-drive-pill-hidden");
      }
    });
  }

  window.syncProfileMenuMindmapAndDrive = function() {
    const scopeRoot = document.getElementById("appShell") || document;
    const allBtns = Array.from(scopeRoot.querySelectorAll("button, a, [role='button']"));
    const editButtons = allBtns.filter(isProfileEditCvElement);

    const privacyLabel = t("Политика конфиденциальности", "Maxfiylik siyosati");
    const privacyTitle = t(
      "Открыть политику конфиденциальности портала в новом окне",
      "Portalning maxfiylik siyosatini yangi oynada oçiş"
    );
    const mindLabel = t("Карта портала (Mindmap)", "Portal xaritasi (Mindmap)");
    const mindTitle = t(
      "Открыть интерактивную схему архитектуры портала в новом окне",
      "Portal arxitekturasi interaktiv xaritasini yangi oynada oçiş"
    );

    editButtons.forEach((editBtn, idx) => {
      // Находим контейнер меню профиля, в котором есть и кнопка редактирования профиля, и кнопка выхода
      let menuEl = null;
      let logoutBtn = null;
      let cur = editBtn.parentElement;
      for (let depth = 0; depth < 5 && cur && cur !== document.body; depth++) {
        if (cur.tagName === "HEADER" || cur.id === "appShell") break;
        const foundLogout = Array.from(cur.querySelectorAll("button, a, [role='button']")).find(isProfileLogoutElement);
        if (foundLogout) {
          menuEl = cur;
          logoutBtn = foundLogout;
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

      // 1. Создаём/обновляем кнопку перехода на https://mytutors.uz/mind над кнопкой редактирования профиля и CV
      let mindBtn = parent.querySelector(".profile-mindmap-menu-item:not(.profile-privacy-menu-item)");
      if (!mindBtn) {
        mindBtn = document.createElement("button");
        mindBtn.type = "button";
        if (idx === 0 && !document.getElementById("profileMindmapMenuItem")) {
          mindBtn.id = "profileMindmapMenuItem";
        }
        mindBtn.className = `${editBtn.className || ""} profile-mindmap-menu-item`.trim();

        const sizedIcon = MINDMAP_ICON_SVG.replace('width="18" height="18"', `width="${iconW}" height="${iconH}"`);
        mindBtn.innerHTML = `${sizedIcon}<span class="pm-mind-label"></span>${MINDMAP_EXT_SVG}`;
        mindBtn.addEventListener("click", (e) => {
          e.preventDefault();
          e.stopPropagation();
          window.open(MINDMAP_PORTAL_URL, "_blank", "noopener,noreferrer");
          setTimeout(() => {
            try { document.body.click(); } catch (_) {}
          }, 20);
        });

        parent.insertBefore(mindBtn, editBtn);
      }

      if (mindBtn) {
        const lblEl = mindBtn.querySelector(".pm-mind-label");
        if (lblEl && lblEl.textContent !== mindLabel) {
          lblEl.textContent = mindLabel;
        }
        mindBtn.setAttribute(mindBtn.hasAttribute("data-smart-title") ? "data-smart-title" : "title", mindTitle);
      }

      // 2. Создаём/обновляем кнопку «Политика конфиденциальности» (https://mytutors.uz/privacy/) строго над «Карта портала»
      let privacyBtn = parent.querySelector(".profile-privacy-menu-item");
      if (!privacyBtn) {
        privacyBtn = document.createElement("button");
        privacyBtn.type = "button";
        if (idx === 0 && !document.getElementById("profilePrivacyMenuItem")) {
          privacyBtn.id = "profilePrivacyMenuItem";
        }
        privacyBtn.className = `${editBtn.className || ""} profile-mindmap-menu-item profile-privacy-menu-item`.trim();

        const sizedPrivacyIcon = PRIVACY_ICON_SVG.replace('width="18" height="18"', `width="${iconW}" height="${iconH}"`);
        privacyBtn.innerHTML = `${sizedPrivacyIcon}<span class="pm-mind-label"></span>${MINDMAP_EXT_SVG}`;
        privacyBtn.addEventListener("click", (e) => {
          e.preventDefault();
          e.stopPropagation();
          window.open(PRIVACY_PORTAL_URL, "_blank", "noopener,noreferrer");
          setTimeout(() => {
            try { document.body.click(); } catch (_) {}
          }, 20);
        });
      }

      // Гарантируем строгий порядок: Политика конфиденциальности -> Карта портала -> Редактировать профиль и CV
      if (privacyBtn.nextElementSibling !== (mindBtn || editBtn)) {
        parent.insertBefore(privacyBtn, mindBtn || editBtn);
      }

      if (privacyBtn) {
        const pLblEl = privacyBtn.querySelector(".pm-mind-label");
        if (pLblEl && pLblEl.textContent !== privacyLabel) {
          pLblEl.textContent = privacyLabel;
        }
        privacyBtn.setAttribute(privacyBtn.hasAttribute("data-smart-title") ? "data-smart-title" : "title", privacyTitle);
      }

      // 3. Полностью скрываем плашку статуса синхронизации Google Drive в меню профиля (без удаления из DOM, чтобы не ломать app.js)
      hideGoogleDriveSyncCardInContainer(menuEl, editBtn, logoutBtn);
    });
  };


  // ---------- 32. ГЛОБАЛЬНАЯ ЗАМЕНА НАДПИСЕЙ «Excel / CSV» НА «Excel» (С СОХРАНЕНИЕМ СТИЛЯ И SVG-ИКОНКИ) ----------
  const EXCEL_CSV_RE = /\bExcel\s*\/\s*CSV\b/gi;

  window.normalizeExcelCsvButtonLabels = function(root = document) {
    if (!root || !root.querySelectorAll) return;
    const nodes = root.querySelectorAll("button, a, .btn-export, .btn-excel");
    nodes.forEach(el => {
      if (!el) return;
      // Обновляем только текстовые узлы, не трогая SVG и дочернюю разметку
      const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null);
      let textNode;
      while ((textNode = walker.nextNode())) {
        const val = textNode.nodeValue || "";
        if (EXCEL_CSV_RE.test(val)) {
          EXCEL_CSV_RE.lastIndex = 0;
          textNode.nodeValue = val.replace(EXCEL_CSV_RE, "Excel");
        }
      }
      ["title", "data-smart-title", "aria-label"].forEach(attr => {
        const av = el.getAttribute(attr);
        if (av && EXCEL_CSV_RE.test(av)) {
          EXCEL_CSV_RE.lastIndex = 0;
          el.setAttribute(attr, av.replace(EXCEL_CSV_RE, "Excel"));
        }
      });
    });
  };

  function getSafeExcelIconSvg(size = 16) {
    try {
      if (typeof getBrandIconSvg === "function") {
        const svg = getBrandIconSvg("excel", size, size);
        if (svg && svg.includes("<svg")) return svg;
      }
    } catch (_) {}
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="#16a34a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3v4a1 1 0 0 0 1 1h4"/><path d="M17 21h-10a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2h7l5 5v11a2 2 0 0 1 -2 2z"/><path d="M8 11h8v7h-8z"/><path d="M8 15h8"/><path d="M11 11v7"/></svg>`;
  }

  // Индекс студентов для быстрого O(1) сопоставления карточек и строк (на 1 300 – 5 000+ записях)
  function buildStudentLookupIndex() {
    const byId = new Map();
    const byNormName = new Map();
    const byPhone9 = new Map();
    const list = Array.isArray(appState && appState.students) ? appState.students : [];
    for (let i = 0; i < list.length; i++) {
      const s = list[i];
      if (!s) continue;
      if (s.id) byId.set(String(s.id), s);
      const nn = normalizeSmartSearchText(s.name || "");
      if (nn && !byNormName.has(nn)) byNormName.set(nn, s);
      const digits = String(s.phone || "").replace(/\D/g, "");
      if (digits.length >= 9) {
        const p9 = digits.slice(-9);
        if (!byPhone9.has(p9)) byPhone9.set(p9, s);
      }
    }
    return { byId, byNormName, byPhone9 };
  }

  // Универсальное извлечение студента из строки таблицы или карточки подвкладки (100% надёжность)
  function resolveStudentFromCardOrRow(el, lookupIdx = null) {
    if (!el || !Array.isArray(appState && appState.students)) return null;
    const idx = lookupIdx || buildStudentLookupIndex();

    if (el.dataset && el.dataset.studentId) {
      const direct = idx.byId.get(String(el.dataset.studentId));
      if (direct) return direct;
    }

    // 1. Сканируем все атрибуты onclick и data-id внутри элемента на любой ID существующего студента
    const ocNodes = [el, ...el.querySelectorAll("[onclick], [data-student-id], [data-id]")];
    for (let i = 0; i < ocNodes.length; i++) {
      const node = ocNodes[i];
      const dsId = node.getAttribute("data-student-id") || node.getAttribute("data-id") || "";
      if (dsId && idx.byId.has(dsId)) {
        const found = idx.byId.get(dsId);
        if (el.dataset) el.dataset.studentId = found.id;
        return found;
      }
      const oc = node.getAttribute("onclick") || "";
      if (oc) {
        const qRe = /['"]([^'"]{3,64})['"]/g;
        let qm;
        while ((qm = qRe.exec(oc)) !== null) {
          if (idx.byId.has(qm[1])) {
            const found = idx.byId.get(qm[1]);
            if (el.dataset) el.dataset.studentId = found.id;
            return found;
          }
        }
      }
    }

    // 2. По имени (с нормализацией старого/нового узбекского алфавита и кириллицы/латиницы)
    const nameEl = el.querySelector(".st-name, .st-name-clickable, td:first-child strong, h3, h4, strong, .card-title");
    if (nameEl) {
      const rawName = String(nameEl.textContent || "").replace(/\s*\([^)]+\)\s*$/, "").trim();
      const normName = normalizeSmartSearchText(rawName);
      if (normName && idx.byNormName.has(normName)) {
        const found = idx.byNormName.get(normName);
        if (el.dataset) el.dataset.studentId = found.id;
        return found;
      }
      const fallback = findStudentByIdOrName("", rawName);
      if (fallback) {
        if (el.dataset) el.dataset.studentId = fallback.id;
        return fallback;
      }
    }

    // 3. По номеру телефона в карточке (последние 9 цифр)
    const cardTxt = String(el.textContent || "");
    const phoneMatch = cardTxt.match(/(?:\+?998[\s\-()]*\d{2}[\s\-()]*\d{3}[\s\-()]*\d{2}[\s\-()]*\d{2}|\b\d{9,12}\b)/);
    if (phoneMatch) {
      const p9 = phoneMatch[0].replace(/\D/g, "").slice(-9);
      if (p9.length === 9 && idx.byPhone9.has(p9)) {
        const found = idx.byPhone9.get(p9);
        if (el.dataset) el.dataset.studentId = found.id;
        return found;
      }
    }

    return null;
  }

  // Нормализация текста для умного поиска (Кириллица ↔ Латиница + новый/старый узбекский алфавит)
  const SMART_CYR_TO_LAT = {
    "а":"a","б":"b","в":"v","г":"g","д":"d","е":"e","ё":"yo","ж":"j","з":"z","и":"i","й":"y",
    "к":"k","л":"l","м":"m","н":"n","о":"o","п":"p","р":"r","с":"s","т":"t","у":"u","ф":"f",
    "х":"x","ц":"ts","ч":"ch","ш":"sh","щ":"sh","ъ":"","ы":"i","ь":"","э":"e","ю":"yu","я":"ya",
    "қ":"q","ғ":"g","ҳ":"h","ў":"o"
  };

  function normalizeSmartSearchText(str) {
    let s = String(str || "").toLowerCase();
    s = s.replace(/[öo]['`‘’ʻʼ]?/g, (m) => (m === "ö" || m.length > 1 ? "o" : m));
    s = s.replace(/[ğg]['`‘’ʻʼ]?/g, (m) => (m === "ğ" || m.length > 1 ? "g" : m));
    s = s.replace(/ş/g, "sh").replace(/ç/g, "ch");
    s = s.replace(/['`‘’ʻʼ]/g, "");
    let out = "";
    for (let i = 0; i < s.length; i++) {
      const ch = s[i];
      out += Object.prototype.hasOwnProperty.call(SMART_CYR_TO_LAT, ch) ? SMART_CYR_TO_LAT[ch] : ch;
    }
    return out.replace(/\s+/g, " ").trim();
  }

  function extractCardOwnText(card) {
    if (!card) return "";
    // Исключаем список соседей по комнате («Xonadoşlar» / «Соседи»), чтобы поиск по имени не выдавал чужих соседей
    let txt = String(card.textContent || "");
    txt = txt.replace(/(?:xonado[şs]h?lar|соседи)[\s\S]*?(?=\+998|batafsil|tahrir|подробнее|редактир|$)/gi, " ");
    return txt;
  }

  function getStudentLanguagesListSafe(st, card = null) {
    const out = [];
    if (st) {
      ["languages", "langs", "volLanguages", "volunteerLanguages", "foreignLanguages"].forEach(k => {
        const val = st[k];
        if (Array.isArray(val)) {
          val.forEach(x => { if (x) out.push(String(x).trim()); });
        } else if (typeof val === "string" && val.trim()) {
          val.split(/[,;]+/).forEach(x => { if (x.trim()) out.push(x.trim()); });
        }
      });
    }
    if (!out.length && card) {
      const langRe = /\b(?:tili|язык|ingliz|rus|özbek|ozbek|tojik|xitoy|nemis|fransuz|koreys|yapon|arab|turk|english|russian|uzbek|tajik|chinese)\b/i;
      card.querySelectorAll("span, .badge-pill").forEach(sp => {
        const tVal = String(sp.textContent || "").trim();
        if (tVal && tVal.length <= 28 && langRe.test(tVal)) out.push(tVal);
      });
    }
    return [...new Set(out)];
  }

  function getSafeDictLabel(dictObj, key) {
    try {
      if (Array.isArray(dictObj) && typeof getLabelFromDict === "function") {
        return getLabelFromDict(dictObj, key) || "";
      }
    } catch (_) {}
    return "";
  }

  function buildStudentSmartSearchBlob(st, card = null) {
    const parts = [];
    if (card) parts.push(extractCardOwnText(card));
    try {
      if (st) {
        const tr = (appState.users || []).find(u => u.id === st.tutorId);
        const phoneDigits = String(st.phone || "").replace(/\D/g, "");
        const housingWords = st.housingType === "dorm"
          ? "yotoqxona общежитие dorm"
          : st.housingType === "rent"
            ? "ijara xonadon съемная аренда rent"
            : st.housingType === "relatives"
              ? "qarindoşinikida родственники relatives"
              : "öz uyi свой дом own";
        parts.push(
          st.name || "",
          st.group || "",
          st.course ? `${st.course} курс ${st.course} kurs` : "",
          tr ? (tr.name || "") : "",
          st.phone || "",
          phoneDigits,
          st.hemisId || "",
          st.pinfl || "",
          st.passport || "",
          String(st.passport || "").replace(/\s+/g, ""),
          st.foreignPassport || "",
          String(st.foreignPassport || "").replace(/\s+/g, ""),
          st.foreignPassport ? "выездной красный загранпаспорт xorijga qizil pasport" : "",
          st.room ? `xona ${st.room} комн ${st.room} ${st.room}` : "",
          st.address || "",
          housingWords,
          st.empOrg || "",
          st.empPosition || "",
          st.empAddress || "",
          st.employed === true ? "работает işlaydi iş bilan band" : "не работает işlamaydi"
        );
        if (Array.isArray(st.social)) {
          const socDict = typeof SOCIAL_CATEGORIES !== "undefined" ? SOCIAL_CATEGORIES : null;
          st.social.forEach(c => {
            parts.push(c, getSafeDictLabel(socDict, c));
          });
        }
        if (typeof getStudentVolunteers === "function") {
          const volDict = (typeof window.VOLUNTEER_CATEGORIES !== "undefined" && window.VOLUNTEER_CATEGORIES) ||
            (typeof window.VOLUNTEER_DIRECTIONS !== "undefined" && window.VOLUNTEER_DIRECTIONS) ||
            (typeof window.VOLUNTEER_TYPES !== "undefined" && window.VOLUNTEER_TYPES) ||
            null;
          getStudentVolunteers(st).forEach(v => {
            parts.push(v, getSafeDictLabel(volDict, v));
          });
        }
        const langs = getStudentLanguagesListSafe(st, card);
        if (langs.length) parts.push(...langs);
      }
    } catch (err) {
      console.warn("buildStudentSmartSearchBlob safe fallback:", err);
    }
    return normalizeSmartSearchText(parts.join(" "));
  }

  // ---------- 33. УМНЫЙ ПОИСК И ДИЗАЙНЕРСКИЕ ФИЛЬТРЫ В ПОДВКЛАДКАХ (ЖИЛЬЁ, СОЦРЕЕСТР, ВОЛОНТЁРЫ, ЗАНЯТОСТЬ) ----------
  const SUBTAB_SMART_ALLOWED = new Set(["housing", "social", "volunteers", "employment"]);
  const SUBTAB_SMART_EXCLUDED = new Set(["all", "schedule", "debtors", "debt", "graduates", "alumni"]);
  const _subtabSmartFilters = {};
  let _smartGridCounter = 1;

  function getSubtabSmartState(tabKey) {
    if (!_subtabSmartFilters[tabKey]) {
      _subtabSmartFilters[tabKey] = { q: "", course: "all", group: "all", tutorId: "all", extra: "all" };
    }
    return _subtabSmartFilters[tabKey];
  }

  function isHousingRentMapViewActive(area) {
    if (!area) return false;
    if (area.querySelector(".leaflet-container, [id*='rentMap'], [id*='RentMap'], [id*='housingMap'], [class*='rent-map']")) {
      return area.querySelectorAll(".student-card").length === 0;
    }
    return false;
  }

  function isSubtabSmartEligible(area) {
    if (!area || typeof activeStudentSubtab !== "string") return false;
    if (SUBTAB_SMART_EXCLUDED.has(activeStudentSubtab)) return false;
    if (isHousingRentMapViewActive(area)) return false;
    if (SUBTAB_SMART_ALLOWED.has(activeStudentSubtab)) return true;
    // Если в подвкладке уже есть собственное поле поиска — не добавляем вторую панель
    const hasNativeSearch = Array.from(area.querySelectorAll("input")).some(inp => {
      if (inp.id === "stSubtabSearchInput") return false;
      const itype = String(inp.getAttribute("type") || inp.type || "text").toLowerCase();
      return (itype === "text" || itype === "search") && !inp.closest(".custom-select, .student-card, table, [class*='menu'], [class*='dropdown'], [class*='dd-']");
    });
    if (hasNativeSearch) return false;
    return Boolean(area.querySelector(".student-card"));
  }

  function formatCourseFilterLabel(courseVal) {
    const s = String(courseVal || "").trim();
    if (!s) return "—";
    if (/курс|kurs/i.test(s)) return s;
    return `${s} ${t("курс", "kurs")}`;
  }

  function extractCardCourseFallback(card) {
    const m = String(card.textContent || "").match(/\b([1-6])\s*(?:курс|kurs)\b/i);
    return m ? m[1] : "";
  }

  function extractCardGroupFallback(card) {
    const metaEl = card.querySelector(".st-meta, .card-sub, p");
    const raw = metaEl ? String(metaEl.textContent || "") : String(card.textContent || "");
    const m = raw.match(/\b([A-Za-zА-Яа-я]{2,8}-\d{2,4}[A-Za-z]?)\b/);
    return m ? m[1] : "";
  }

  function getSubtabExtraFilterOptions(tabKey) {
    if (tabKey === "housing") {
      const hMode = typeof activeHousingFilter !== "undefined" ? String(activeHousingFilter || "all") : "all";
      if (hMode === "dorm") {
        return [
          { value: "all", label: t("Статус адреса: все", "Manzil holati: barçasi") },
          { value: "good_dorm", label: t("Хорошие комнаты", "Yaxşi xonalar") },
          { value: "regular_dorm", label: t("Обычные комнаты", "Oddiy xonalar") },
          { value: "has_room", label: t("С номером комнаты", "Xona raqami bor") },
          { value: "no_addr", label: t("Без адреса / комнаты", "Manzil / xonasiz") },
          { value: "has_phone", label: t("С телефоном", "Telefoni bor") }
        ];
      }
      if (hMode === "rent") {
        return [
          { value: "all", label: t("Статус адреса: все", "Manzil holati: barçasi") },
          { value: "good_rent", label: t("Хорошие съемные квартиры", "Yaxşi ijara xonadonlar") },
          { value: "regular_rent", label: t("Обычные съемные квартиры", "Oddiy ijara xonadonlar") },
          { value: "no_addr", label: t("Без адреса / комнаты", "Manzil / xonasiz") },
          { value: "has_phone", label: t("С телефоном", "Telefoni bor") }
        ];
      }
      return [
        { value: "all", label: t("Статус адреса: все", "Manzil holati: barçasi") },
        { value: "good_dorm", label: t("Хорошие комнаты", "Yaxşi xonalar") },
        { value: "good_rent", label: t("Хорошие съемные квартиры", "Yaxşi ijara xonadonlar") },
        { value: "has_room", label: t("С номером комнаты", "Xona raqami bor") },
        { value: "no_addr", label: t("Без адреса / комнаты", "Manzil / xonasiz") },
        { value: "has_phone", label: t("С телефоном", "Telefoni bor") }
      ];
    }
    if (tabKey === "social") {
      return [
        { value: "all", label: t("Любое жильё", "Barça turar joy") },
        { value: "dorm", label: t("В общежитии", "Yotoqxonada") },
        { value: "rent", label: t("На съёмной кв.", "Ijara xonadonda") },
        { value: "employed", label: t("Трудоустроены", "Iş bilan band") }
      ];
    }
    if (tabKey === "volunteers") {
      return [
        { value: "all", label: t("Все волонтёры", "Barça volontyorlar") },
        { value: "polyglot", label: t("Знают 2+ языка", "2+ til biladi") },
        { value: "active_role", label: t("Старосты и Qalqon", "Sardorlar va Qalqon") }
      ];
    }
    // Вкладка «Занятость / Bandlik» без лишнего фильтра по жилью
    return [];
  }

  function matchesSubtabExtraFilter(tabKey, extraVal, st, card) {
    if (!extraVal || extraVal === "all") return true;
    if (!st) return false;
    if (tabKey === "housing") {
      if (extraVal === "good_dorm") {
        return st.housingType === "dorm" && typeof isDormRoomMarkedGood === "function" && isDormRoomMarkedGood(st.room);
      }
      if (extraVal === "regular_dorm") {
        return st.housingType === "dorm" && !(typeof isDormRoomMarkedGood === "function" && isDormRoomMarkedGood(st.room));
      }
      if (extraVal === "good_rent") {
        return st.housingType === "rent" && typeof isStudentRentMarkedGood === "function" && isStudentRentMarkedGood(st);
      }
      if (extraVal === "regular_rent") {
        return st.housingType === "rent" && !(typeof isStudentRentMarkedGood === "function" && isStudentRentMarkedGood(st));
      }
      if (extraVal === "has_room") return st.housingType === "dorm" && Boolean(String(st.room || "").trim());
      if (extraVal === "no_addr") return !hasHousingAddress(st);
      if (extraVal === "has_phone") return Boolean(String(st.phone || "").trim());
    } else if (tabKey === "social") {
      if (extraVal === "dorm") return st.housingType === "dorm";
      if (extraVal === "rent") return st.housingType === "rent";
      if (extraVal === "employed") return st.employed === true;
    } else if (tabKey === "volunteers") {
      if (extraVal === "polyglot") return getStudentLanguagesListSafe(st, card).length >= 2;
      if (extraVal === "active_role") return Boolean(st.isLeader || st.isQalqon);
    }
    return true;
  }

  window.resetSubtabSmartFilters = function(tabKey) {
    const key = tabKey || activeStudentSubtab;
    _subtabSmartFilters[key] = { q: "", course: "all", group: "all", tutorId: "all", extra: "all" };
    const bar = document.getElementById("stSubtabSmartToolbar");
    if (bar) bar.remove();
    ensureSubtabSmartToolbar();
  };

  function applySubtabSmartFilterToCards() {
    const area = document.getElementById("studentsContentArea");
    const bar = document.getElementById("stSubtabSmartToolbar");
    if (!area || !bar) return;

    const tabKey = bar.dataset.subtab || activeStudentSubtab;
    const stFilter = getSubtabSmartState(tabKey);
    const cards = Array.from(area.querySelectorAll(".student-card"));
    const normQ = normalizeSmartSearchText(stFilter.q || "");
    const tokens = normQ ? normQ.split(" ").filter(Boolean) : [];
    const lookupIdx = buildStudentLookupIndex();
    const targetTutorUser = stFilter.tutorId !== "all"
      ? (appState.users || []).find(u => u && u.id === stFilter.tutorId)
      : null;
    const targetTutorNorm = targetTutorUser ? normalizeSmartSearchText(targetTutorUser.name || "") : "";

    let visibleCnt = 0;
    cards.forEach(card => {
      let ok = true;
      try {
        const st = resolveStudentFromCardOrRow(card, lookupIdx);

        if (stFilter.course !== "all") {
          const cVal = st ? String(st.course || "").trim() : extractCardCourseFallback(card);
          if (cVal !== String(stFilter.course).trim()) ok = false;
        }
        if (ok && stFilter.group !== "all") {
          const gVal = st ? String(st.group || "").trim() : extractCardGroupFallback(card);
          if (gVal !== String(stFilter.group).trim()) ok = false;
        }
        if (ok && stFilter.tutorId !== "all") {
          if (st) {
            if (String(st.tutorId || "") !== String(stFilter.tutorId)) ok = false;
          } else if (targetTutorNorm) {
            if (!normalizeSmartSearchText(card.textContent || "").includes(targetTutorNorm)) ok = false;
          } else {
            ok = false;
          }
        }
        if (ok && stFilter.extra !== "all") {
          if (!matchesSubtabExtraFilter(tabKey, stFilter.extra, st, card)) ok = false;
        }
        if (ok && tokens.length) {
          if (!card.dataset.smartBlob) {
            card.dataset.smartBlob = buildStudentSmartSearchBlob(st, card);
          }
          const blob = card.dataset.smartBlob;
          for (let i = 0; i < tokens.length; i++) {
            if (!blob.includes(tokens[i])) {
              ok = false;
              break;
            }
          }
        }
      } catch (err) {
        console.warn("Subtab smart filter card error:", err);
        ok = true;
      }

      card.classList.toggle("st-subtab-card-hidden", !ok);
      card.hidden = !ok;
      if (ok) visibleCnt++;
    });

    const countEl = document.getElementById("stSubtabSmartCount");
    if (countEl) {
      countEl.innerHTML = `${t("Найдено", "Topildi")}: <strong>${visibleCnt}</strong> / ${cards.length}`;
    }

    const hasActive = Boolean(
      (stFilter.q || "").trim() ||
      stFilter.course !== "all" ||
      stFilter.group !== "all" ||
      stFilter.tutorId !== "all" ||
      stFilter.extra !== "all"
    );
    const resetBtn = document.getElementById("stSubtabSmartReset");
    if (resetBtn) resetBtn.classList.toggle("hidden", !hasActive);
    const clearBtn = document.getElementById("stSubtabSearchClear");
    if (clearBtn) clearBtn.classList.toggle("hidden", !(stFilter.q || "").trim());

    const activeMap = {
      stSubtabCourseWrap: stFilter.course !== "all",
      stSubtabGroupWrap: stFilter.group !== "all",
      stSubtabTutorWrap: stFilter.tutorId !== "all",
      stSubtabExtraWrap: stFilter.extra !== "all"
    };
    Object.entries(activeMap).forEach(([id, isAct]) => {
      const el = document.getElementById(id);
      if (el) el.classList.toggle("is-active", Boolean(isAct));
    });

    // Сообщение при 0 результатах умного поиска
    let emptyBox = document.getElementById("stSubtabSmartEmpty");
    if (cards.length > 0 && visibleCnt === 0) {
      if (!emptyBox) {
        emptyBox = document.createElement("div");
        emptyBox.id = "stSubtabSmartEmpty";
        emptyBox.style.marginTop = "12px";
        bar.insertAdjacentElement("afterend", emptyBox);
      }
      emptyBox.innerHTML = renderEmptyStateHtml({
        icon: "search",
        title: t("Совпадений не найдено", "Mos talabalar topilmadi"),
        desc: t("Попробуйте изменить поисковый запрос или сбросить фильтры.", "Qidiruv sörovini özgartirib köring yoki filtrlarni tozalang."),
        actionHtml: `<button type="button" class="btn-export sm" onclick="resetSubtabSmartFilters('${tabKey}')">${t("Сбросить фильтры", "Filtrlarni tozalaş")}</button>`
      });
    } else if (emptyBox) {
      emptyBox.remove();
    }
  }

  window.ensureSubtabSmartToolbar = function() {
    const area = document.getElementById("studentsContentArea");
    if (!area || !isSubtabSmartEligible(area)) {
      const oldBar = document.getElementById("stSubtabSmartToolbar");
      if (oldBar) oldBar.remove();
      const oldEmp = document.getElementById("stSubtabSmartEmpty");
      if (oldEmp) oldEmp.remove();
      return;
    }

    const tabKey = activeStudentSubtab;
    const cards = Array.from(area.querySelectorAll(".student-card"));
    const firstCard = cards[0] || null;
    const gridEl = firstCard ? firstCard.parentElement : null;
    if (gridEl && !gridEl.dataset.smartGridId) {
      gridEl.dataset.smartGridId = String(_smartGridCounter++);
    }
    const gridId = gridEl ? (gridEl.dataset.smartGridId || "0") : "none";

    const housingModeKey = (tabKey === "housing" && typeof activeHousingFilter !== "undefined") ? String(activeHousingFilter || "all") : "";
    const existing = document.getElementById("stSubtabSmartToolbar");
    if (
      existing &&
      existing.dataset.subtab === tabKey &&
      existing.dataset.housingMode === housingModeKey &&
      existing.dataset.gridId === gridId &&
      Number(existing.dataset.cardCount) === cards.length &&
      existing.dataset.lang === currentLang
    ) {
      return;
    }
    if (existing) existing.remove();
    const oldEmpty = document.getElementById("stSubtabSmartEmpty");
    if (oldEmpty) oldEmpty.remove();

    const stFilter = getSubtabSmartState(tabKey);
    const lookupIdx = buildStudentLookupIndex();
    const resolvedStudents = cards.map(c => resolveStudentFromCardOrRow(c, lookupIdx)).filter(Boolean);

    const pool = resolvedStudents.length ? resolvedStudents : getRoleScopedStudents();
    const courses = [...new Set(pool.map(s => String(s.course || "").trim()).filter(Boolean))].sort((a, b) => Number(a) - Number(b));
    const tutorIds = [...new Set(pool.map(s => s.tutorId).filter(Boolean))];
    const tutors = tutorIds
      .map(id => (appState.users || []).find(u => u && u.id === id))
      .filter(Boolean)
      .sort((a, b) => String(a.name || "").localeCompare(String(b.name || "")));

    if (stFilter.course !== "all" && !courses.includes(String(stFilter.course))) stFilter.course = "all";
    if (stFilter.tutorId !== "all" && !tutorIds.includes(stFilter.tutorId)) stFilter.tutorId = "all";

    const extraOpts = getSubtabExtraFilterOptions(tabKey);
    if (!extraOpts.length) stFilter.extra = "all";
    else if (stFilter.extra !== "all" && !extraOpts.some(o => o.value === stFilter.extra)) stFilter.extra = "all";

    const getGroupOptsForCourse = (courseVal) => {
      const gPool = courseVal !== "all" ? pool.filter(s => String(s.course || "").trim() === String(courseVal).trim()) : pool;
      const gList = [...new Set(gPool.map(s => String(s.group || "").trim()).filter(Boolean))].sort((a, b) => a.localeCompare(b));
      return [
        { value: "all", label: t("Все группы", "Barça guruhlar") },
        ...gList.map(g => ({ value: g, label: g }))
      ];
    };

    const initGroupOpts = getGroupOptsForCourse(stFilter.course);
    if (stFilter.group !== "all" && !initGroupOpts.some(o => o.value === stFilter.group)) {
      stFilter.group = "all";
    }

    const searchPlaceholder = tabKey === "housing"
      ? t("Умный поиск: ФИО, группа, комната №, адрес, телефон...", "Aqlli qidiruv: F.I.Ş., guruh, xona №, manzil, telefon...")
      : tabKey === "volunteers"
        ? t("Умный поиск: ФИО, группа, направление, язык, телефон...", "Aqlli qidiruv: F.I.Ş., guruh, yönaliş, til, telefon...")
        : tabKey === "employment"
          ? t("Умный поиск: ФИО, группа, место работы, телефон...", "Aqlli qidiruv: F.I.Ş., guruh, iş joyi, telefon...")
          : t("Умный поиск: ФИО, группа, категория, телефон, HEMIS ID...", "Aqlli qidiruv: F.I.Ş., guruh, toifa, telefon, HEMIS ID...");

    const bar = document.createElement("div");
    bar.id = "stSubtabSmartToolbar";
    bar.className = "st-subtab-smart-bar";
    bar.dataset.subtab = tabKey;
    bar.dataset.housingMode = housingModeKey;
    bar.dataset.gridId = gridId;
    bar.dataset.cardCount = String(cards.length);
    bar.dataset.lang = currentLang;

    bar.innerHTML = `
      <div class="st-subtab-search-wrap">
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M10 10m-7 0a7 7 0 1 0 14 0a7 7 0 1 0 -14 0"/><path d="M21 21l-6 -6"/></svg>
        <input type="text" id="stSubtabSearchInput" class="st-subtab-search-input" value="${escapeHtmlFast(stFilter.q || "")}" placeholder="${searchPlaceholder}" autocomplete="off" />
        <button type="button" id="stSubtabSearchClear" class="st-subtab-search-clear ${(stFilter.q || "").trim() ? "" : "hidden"}" title="${t("Очистить", "Tozalaş")}">
          <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M18 6l-12 12"/><path d="M6 6l12 12"/></svg>
        </button>
      </div>
      <div class="custom-select st-subtab-cselect" id="stSubtabCourseWrap"></div>
      <div class="custom-select st-subtab-cselect" id="stSubtabGroupWrap"></div>
      ${tutors.length > 1 ? `<div class="custom-select st-subtab-cselect" id="stSubtabTutorWrap"></div>` : ""}
      ${extraOpts.length ? `<div class="custom-select st-subtab-cselect" id="stSubtabExtraWrap"></div>` : ""}
      <span class="st-subtab-count-pill" id="stSubtabSmartCount">${t("Найдено", "Topildi")}: <strong>${cards.length}</strong> / ${cards.length}</span>
      <button type="button" id="stSubtabSmartReset" class="st-subtab-reset-btn hidden" onclick="resetSubtabSmartFilters('${tabKey}')">
        <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M18 6l-12 12"/><path d="M6 6l12 12"/></svg>
        <span>${t("Сбросить", "Tozalaş")}</span>
      </button>
    `;

    if (gridEl && gridEl.parentElement === area) {
      area.insertBefore(bar, gridEl);
    } else if (area.children.length >= 2) {
      area.insertBefore(bar, area.children[1]);
    } else {
      area.appendChild(bar);
    }

    // Рендерим все выпадающие списки через фирменный дизайнерский renderCustomSelect
    const courseOpts = [
      { value: "all", label: t("Все курсы", "Barça kurslar") },
      ...courses.map(c => ({ value: String(c), label: formatCourseFilterLabel(c) }))
    ];
    const onGroupChange = (val) => {
      stFilter.group = val;
      if (typeof renderCustomSelect === "function") {
        renderCustomSelect("stSubtabGroupWrap", getGroupOptsForCourse(stFilter.course), val, onGroupChange);
      }
      applySubtabSmartFilterToCards();
    };
    const onCourseChange = (val) => {
      stFilter.course = val;
      stFilter.group = "all";
      if (typeof renderCustomSelect === "function") {
        renderCustomSelect("stSubtabCourseWrap", courseOpts, val, onCourseChange);
        renderCustomSelect("stSubtabGroupWrap", getGroupOptsForCourse(val), "all", onGroupChange);
      }
      applySubtabSmartFilterToCards();
    };
    if (typeof renderCustomSelect === "function") {
      renderCustomSelect("stSubtabCourseWrap", courseOpts, String(stFilter.course), onCourseChange);
      renderCustomSelect("stSubtabGroupWrap", initGroupOpts, stFilter.group, onGroupChange);
    }

    if (tutors.length > 1 && typeof renderCustomSelect === "function") {
      const tutorOpts = [
        { value: "all", label: t("Все тюторы", "Barça tyutorlar") },
        ...tutors.map(u => ({ value: u.id, label: u.name || u.login || u.id }))
      ];
      const onTutorChange = (val) => {
        stFilter.tutorId = val;
        renderCustomSelect("stSubtabTutorWrap", tutorOpts, val, onTutorChange);
        applySubtabSmartFilterToCards();
      };
      renderCustomSelect("stSubtabTutorWrap", tutorOpts, stFilter.tutorId, onTutorChange);
    }

    if (extraOpts.length && typeof renderCustomSelect === "function") {
      const onExtraChange = (val) => {
        stFilter.extra = val;
        renderCustomSelect("stSubtabExtraWrap", extraOpts, val, onExtraChange);
        applySubtabSmartFilterToCards();
      };
      renderCustomSelect("stSubtabExtraWrap", extraOpts, stFilter.extra, onExtraChange);
    }

    const inp = document.getElementById("stSubtabSearchInput");
    const clr = document.getElementById("stSubtabSearchClear");
    if (inp) {
      const handleInputSync = () => {
        stFilter.q = inp.value;
        applySubtabSmartFilterToCards();
      };
      inp.addEventListener("input", handleInputSync);
      inp.addEventListener("search", handleInputSync);
      inp.addEventListener("change", handleInputSync);
    }
    if (clr && inp) {
      clr.addEventListener("click", () => {
        stFilter.q = "";
        inp.value = "";
        inp.focus();
        applySubtabSmartFilterToCards();
      });
    }

    applySubtabSmartFilterToCards();
  };

  // ---------- 34. СОХРАНЁННЫЕ ПРЕСЕТЫ ФИЛЬТРОВ ВО ВКЛАДКЕ «ВСЕ СТУДЕНТЫ» ----------
  const ST_PRESETS_STORAGE_KEY = "mytutors_st_filter_presets_v1";
  let _activeBuiltInPresetKey = "";
  let _activeUserPresetId = "";

  const BUILTIN_STUDENT_PRESETS = [
    {
      key: "rent_no_addr",
      ru: "Аренда без адреса",
      oz: "Manzilsiz ijara",
      test: (s) => s.housingType === "rent" && !String(s.address || "").trim()
    },
    {
      key: "dorm_no_room",
      ru: "Общежитие без комнаты",
      oz: "Xonasiz yotoqxona",
      test: (s) => s.housingType === "dorm" && !String(s.room || "").trim()
    },
    {
      key: "social_any",
      ru: "Соцреестр",
      oz: "Ijtimoiy reestr",
      test: (s) => Array.isArray(s.social) && s.social.length > 0
    },
    {
      key: "volunteers_any",
      ru: "Волонтёры",
      oz: "Volontyorlar",
      test: (s) => typeof getStudentVolunteers === "function" && getStudentVolunteers(s).length > 0
    },
    {
      key: "employed_any",
      ru: "Трудоустроенные",
      oz: "Iş bilan band",
      test: (s) => s.employed === true
    },
    {
      key: "foreign_passport_any",
      ru: "Выездной паспорт",
      oz: "Xorijga çiqiş pasporti",
      test: (s) => Boolean(String(s && s.foreignPassport || "").trim())
    }
  ];

  function loadSavedUserFilterPresets() {
    try {
      const arr = JSON.parse(localStorage.getItem(ST_PRESETS_STORAGE_KEY) || "[]");
      return Array.isArray(arr) ? arr : [];
    } catch (_) {
      return [];
    }
  }

  function saveUserFilterPresets(list) {
    try {
      localStorage.setItem(ST_PRESETS_STORAGE_KEY, JSON.stringify(list.slice(0, 15)));
    } catch (_) {}
  }

  window.toggleBuiltInStudentPreset = function(presetKey) {
    _activeUserPresetId = "";
    _activeBuiltInPresetKey = (_activeBuiltInPresetKey === presetKey) ? "" : presetKey;
    paginationState.students = 1;
    renderFilterPresetsBar();
    renderStudentsAllTable();
  };

  window.applySavedUserFilterPreset = function(presetId) {
    if (_activeUserPresetId === presetId) {
      _activeUserPresetId = "";
      if (typeof resetStudentListFilters === "function") resetStudentListFilters();
      return;
    }
    const preset = loadSavedUserFilterPresets().find(p => p.id === presetId);
    if (!preset || !preset.filters) return;
    _activeBuiltInPresetKey = preset.builtInKey || "";
    _activeUserPresetId = preset.id;
    Object.keys(preset.filters).forEach(k => {
      studentListFilters[k] = Array.isArray(preset.filters[k]) ? [...preset.filters[k]] : preset.filters[k];
    });
    paginationState.students = 1;
    if (typeof renderStudentsSection === "function") renderStudentsSection();
    showToast(`${t("Применён пресет", "Filtr qöllandi")}: «${preset.name}»`);
  };

  window.deleteSavedUserFilterPreset = function(presetId, e) {
    if (e) e.stopPropagation();
    const list = loadSavedUserFilterPresets().filter(p => p.id !== presetId);
    saveUserFilterPresets(list);
    if (_activeUserPresetId === presetId) _activeUserPresetId = "";
    renderFilterPresetsBar();
    showToast(t("Сохранённый фильтр удалён", "Saqlangan filtr öçirildi"));
  };

  window.openSaveFilterPresetModal = function() {
    let modal = document.getElementById("saveFilterPresetModal");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "saveFilterPresetModal";
      modal.className = "modal-backdrop hidden";
      modal.style.zIndex = "1510";
      modal.addEventListener("click", () => closeModal("saveFilterPresetModal"));
      document.body.appendChild(modal);
    }

    const suggestParts = [];
    if (studentListFilters.course && studentListFilters.course !== "all") suggestParts.push(`${studentListFilters.course} ${t("курс", "kurs")}`);
    if (studentListFilters.group && studentListFilters.group !== "all") suggestParts.push(studentListFilters.group);
    if (studentListFilters.housing && studentListFilters.housing !== "all") suggestParts.push(studentListFilters.housing);
    if (studentListFilters.dataGap && studentListFilters.dataGap !== "all") suggestParts.push(studentListFilters.dataGap);
    if (_activeBuiltInPresetKey) {
      const bp = BUILTIN_STUDENT_PRESETS.find(x => x.key === _activeBuiltInPresetKey);
      if (bp) suggestParts.push(t(bp.ru, bp.oz));
    }
    const defaultName = suggestParts.join(" • ") || t("Мой срез", "Mening filtrim");

    modal.innerHTML = `
      <div class="modal-box" style="max-width:440px;" onclick="event.stopPropagation()">
        <div class="modal-head">
          <h3 class="modal-title">${t("Сохранить набор фильтров", "Filtrlar töplamini saqlaş")}</h3>
          <button type="button" class="icon-circle-btn sm" onclick="closeModal('saveFilterPresetModal')">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6l-12 12"/><path d="M6 6l12 12"/></svg>
          </button>
        </div>
        <div class="modal-body">
          <div class="eh-field-group">
            <label class="eh-field-label" for="newFilterPresetNameInput">${t("Название пресета", "Filtr nomi")}</label>
            <input type="text" id="newFilterPresetNameInput" class="eh-text-input" value="${escapeHtmlFast(defaultName)}" maxlength="48" placeholder="${t("Например: 1 курс — Аренда", "Masalan: 1-kurs — Ijara")}" />
          </div>
          <div class="st-meta mt-10">${t("Текущие значения поиска, курса, группы, тютора и пробелов сохранятся в браузере для быстрого вызова в 1 клик.", "Joriy qidiruv, kurs, guruh, tyutor va böş maydonlar filtri 1 bosișda oçiş uçun brauzerda saqlanadi.")}</div>
        </div>
        <div class="modal-foot">
          <button type="button" class="btn-export" onclick="closeModal('saveFilterPresetModal')">${t("Отмена", "Bekor qiliş")}</button>
          <button type="button" class="btn-orange" id="confirmSaveFilterPresetBtn">${t("Сохранить", "Saqlaş")}</button>
        </div>
      </div>
    `;
    modal.classList.remove("hidden");
    const inp = document.getElementById("newFilterPresetNameInput");
    const confirmBtn = document.getElementById("confirmSaveFilterPresetBtn");
    const doSave = () => {
      const name = String(inp ? inp.value : "").trim();
      if (!name) {
        showToast(t("Введите название пресета", "Filtr nomini kiriting"), { type: "warning" });
        return;
      }
      const snapshot = {};
      Object.keys(studentListFilters || {}).forEach(k => {
        const v = studentListFilters[k];
        if (typeof v !== "function") snapshot[k] = Array.isArray(v) ? [...v] : v;
      });
      const list = loadSavedUserFilterPresets();
      const newItem = {
        id: `pr_${Date.now()}`,
        name,
        filters: snapshot,
        builtInKey: _activeBuiltInPresetKey || ""
      };
      list.unshift(newItem);
      saveUserFilterPresets(list);
      _activeUserPresetId = newItem.id;
      closeModal("saveFilterPresetModal");
      renderFilterPresetsBar();
      showToast(`${t("Пресет сохранён", "Filtr saqlandi")}: «${name}»`);
    };
    if (confirmBtn) confirmBtn.onclick = doSave;
    if (inp) {
      inp.focus();
      inp.select();
      inp.addEventListener("keydown", (e) => {
        if (e.key === "Enter") { e.preventDefault(); doSave(); }
      });
    }
  };

  window.renderFilterPresetsBar = function() {
    const toolbar = document.getElementById("studentsAllToolbar");
    if (!toolbar || activeStudentSubtab !== "all") return;
    let host = document.getElementById("stFilterPresetsHost");
    if (!host) {
      host = document.createElement("div");
      host.id = "stFilterPresetsHost";
      toolbar.parentNode.insertBefore(host, toolbar);
    }

    const students = getRoleScopedStudents();
    const userPresets = loadSavedUserFilterPresets();

    const builtInHtml = BUILTIN_STUDENT_PRESETS.map(p => {
      const cnt = students.filter(p.test).length;
      const isAct = _activeBuiltInPresetKey === p.key && !_activeUserPresetId;
      return `
        <button type="button" class="st-preset-chip ${isAct ? "active" : ""}" onclick="toggleBuiltInStudentPreset('${p.key}')">
          <span>${t(p.ru, p.oz)}</span>
          <span class="st-preset-cnt">${cnt}</span>
        </button>
      `;
    }).join("");

    const userHtml = userPresets.map(p => {
      const isAct = _activeUserPresetId === p.id;
      const safeId = String(p.id).replace(/'/g, "\\'");
      return `
        <button type="button" class="st-preset-chip ${isAct ? "active" : ""}" onclick="applySavedUserFilterPreset('${safeId}')">
          <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M9 4h6a2 2 0 0 1 2 2v14l-5 -3l-5 3v-14a2 2 0 0 1 2 -2"/></svg>
          <span>${escapeHtmlFast(p.name)}</span>
          <span class="st-preset-del" role="button" tabindex="0" onclick="deleteSavedUserFilterPreset('${safeId}', event)" title="${t("Удалить пресет", "Filtrni öçiriş")}">×</span>
        </button>
      `;
    }).join("");

    host.innerHTML = `
      <div class="st-presets-bar">
        <span class="st-presets-label">
          <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M4 4h16v2.172a2 2 0 0 1 -.586 1.414l-4.414 4.414v7l-6 2v-8.5l-4.48 -4.928a2 2 0 0 1 -.52 -1.345v-2.227z"/></svg>
          <span>${t("Срезы", "Tezkor filtrlar")}</span>
        </span>
        ${builtInHtml}
        ${userHtml}
        <button type="button" class="st-preset-save-btn" onclick="openSaveFilterPresetModal()">
          <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><path d="M12 5l0 14"/><path d="M5 12l14 0"/></svg>
          <span>${t("Сохранить срез", "Filtrni saqlaş")}</span>
        </button>
      </div>
    `;
  };

  // Подключаем встроенные пресеты к getFilteredStudentsForTable и resetStudentListFilters
  const _v18GetFilteredSt = window.getFilteredStudentsForTable;
  window.getFilteredStudentsForTable = function() {
    let list = _v18GetFilteredSt.apply(this, arguments);
    if (_activeBuiltInPresetKey) {
      const bp = BUILTIN_STUDENT_PRESETS.find(x => x.key === _activeBuiltInPresetKey);
      if (bp) list = list.filter(bp.test);
    }
    return list;
  };

  const _v18ResetStFilters = window.resetStudentListFilters;
  window.resetStudentListFilters = function() {
    _activeBuiltInPresetKey = "";
    _activeUserPresetId = "";
    _v18ResetStFilters.apply(this, arguments);
    renderFilterPresetsBar();
  };

  // ---------- 35. МАССОВЫЕ ДЕЙСТВИЯ В ТАБЛИЦЕ СТУДЕНТОВ (БЕЗ ДУБЛИРОВАНИЯ ЧЕКБОКСОВ APP.JS) ----------
  const _selectedStudentIds = new Set();
  let _lastBulkClickedId = null;

  function pruneDeletedStudentSelections() {
    if (!_selectedStudentIds.size) return;
    const valid = new Set((appState.students || []).map(s => s.id));
    [..._selectedStudentIds].forEach(id => {
      if (!valid.has(id)) _selectedStudentIds.delete(id);
    });
  }

  function isStudentsAllTabVisible() {
    const view = document.getElementById("view-students");
    return Boolean(currentUser && activeStudentSubtab === "all" && view && !view.classList.contains("hidden"));
  }

  window.clearBulkStudentSelection = function(skipAppRerender = false) {
    _selectedStudentIds.clear();
    _lastBulkClickedId = null;
    if (typeof selectedStudentIds !== "undefined" && selectedStudentIds && typeof selectedStudentIds.clear === "function") {
      selectedStudentIds.clear();
    }
    syncBulkCheckboxesUi();
    renderBulkStudentsActionBar();
    if (!skipAppRerender && typeof renderStudentsAllTable === "function") {
      renderStudentsAllTable();
    }
  };

  window.selectAllFilteredStudentsForBulk = function() {
    const filtered = typeof getFilteredStudentsForTable === "function" ? getFilteredStudentsForTable() : [];
    filtered.forEach(s => {
      if (s && s.id) {
        _selectedStudentIds.add(s.id);
        if (typeof selectedStudentIds !== "undefined" && selectedStudentIds && typeof selectedStudentIds.add === "function") {
          selectedStudentIds.add(s.id);
        }
      }
    });
    syncBulkCheckboxesUi();
    renderBulkStudentsActionBar();
    showToast(`${t("Выбраны все студенты по фильтру", "Filtr böyiça barça talabalar tanlandi")}: ${_selectedStudentIds.size}`);
  };

  window.toggleSingleStudentBulkSelect = function(studentId, shiftKey = false) {
    if (!studentId) return;
    const table = document.querySelector("#studentsAllTableContainer table.data-table");
    if (shiftKey && _lastBulkClickedId && table) {
      const rowIds = Array.from(table.querySelectorAll("tbody tr[data-student-id]")).map(r => r.dataset.studentId);
      const a = rowIds.indexOf(_lastBulkClickedId);
      const b = rowIds.indexOf(studentId);
      if (a !== -1 && b !== -1) {
        const shouldSelect = !_selectedStudentIds.has(studentId);
        const [from, to] = a < b ? [a, b] : [b, a];
        for (let i = from; i <= to; i++) {
          if (shouldSelect) _selectedStudentIds.add(rowIds[i]);
          else _selectedStudentIds.delete(rowIds[i]);
        }
        _lastBulkClickedId = studentId;
        syncBulkCheckboxesUi();
        renderBulkStudentsActionBar();
        return;
      }
    }

    if (_selectedStudentIds.has(studentId)) {
      _selectedStudentIds.delete(studentId);
      if (typeof selectedStudentIds !== "undefined" && selectedStudentIds) selectedStudentIds.delete(studentId);
    } else {
      _selectedStudentIds.add(studentId);
      if (typeof selectedStudentIds !== "undefined" && selectedStudentIds) selectedStudentIds.add(studentId);
    }
    _lastBulkClickedId = studentId;
    syncBulkCheckboxesUi();
    renderBulkStudentsActionBar();
  };

  function syncBulkCheckboxesUi() {
    const table = document.querySelector("#studentsAllTableContainer table.data-table");
    if (!table) return;
    const rows = Array.from(table.querySelectorAll("tbody tr[data-student-id]"));
    let checkedOnPage = 0;
    rows.forEach(tr => {
      const id = tr.dataset.studentId;
      const isSel = _selectedStudentIds.has(id);
      tr.classList.toggle("bulk-row-selected", isSel);
      const cb = tr.querySelector('.bulk-row-cb, td:first-child input[type="checkbox"]');
      if (cb && cb.checked !== isSel) cb.checked = isSel;
      if (isSel) checkedOnPage++;
    });
    const masterCb = table.querySelector('.bulk-master-cb, thead th:first-child input[type="checkbox"]');
    if (masterCb) {
      masterCb.checked = rows.length > 0 && checkedOnPage === rows.length;
      masterCb.indeterminate = checkedOnPage > 0 && checkedOnPage < rows.length;
    }
  }

  function injectBulkCheckboxesIntoStudentsTable() {
    const wrap = document.getElementById("studentsAllTableContainer");
    if (!wrap || activeStudentSubtab !== "all") return;
    const table = wrap.querySelector("table.data-table");
    if (!table) return;
    const headRow = table.querySelector("thead tr");
    const bodyRows = Array.from(table.querySelectorAll("tbody tr"));
    if (!headRow || !bodyRows.length) return;

    if (table.dataset.bulkReady !== "1") {
      table.dataset.bulkReady = "1";

      // Проверяем: если в app.js уже есть собственный столбец чекбоксов — подключаемся к нему, не создавая дубль!
      const nativeMasterCb = headRow.querySelector('input[type="checkbox"]:not(.bulk-master-cb)');
      const hasNativeCbs = Boolean(nativeMasterCb || bodyRows.some(tr => tr.querySelector('input[type="checkbox"]:not(.bulk-row-cb)')));

      if (hasNativeCbs) {
        table.dataset.bulkMode = "native";
        // На всякий случай убираем лишние .bulk-cb-col, если они вдруг присутствуют
        table.querySelectorAll(".bulk-cb-col").forEach(el => el.remove());

        if (nativeMasterCb && nativeMasterCb.dataset.bulkHooked !== "1") {
          nativeMasterCb.dataset.bulkHooked = "1";
          nativeMasterCb.addEventListener("change", () => {
            const curRows = Array.from(table.querySelectorAll("tbody tr[data-student-id]"));
            curRows.forEach(tr => {
              const id = tr.dataset.studentId;
              if (!id) return;
              if (nativeMasterCb.checked) _selectedStudentIds.add(id);
              else _selectedStudentIds.delete(id);
            });
            syncBulkCheckboxesUi();
            renderBulkStudentsActionBar();
          });
        }

        bodyRows.forEach(tr => {
          const st = resolveStudentFromCardOrRow(tr);
          if (!st || !st.id) return;
          tr.dataset.studentId = st.id;
          const nativeCb = tr.querySelector('input[type="checkbox"]');
          if (!nativeCb || nativeCb.dataset.bulkHooked === "1") return;
          nativeCb.dataset.bulkHooked = "1";

          if (nativeCb.checked) _selectedStudentIds.add(st.id);

          nativeCb.addEventListener("click", (e) => {
            if (e.shiftKey && _lastBulkClickedId) {
              e.preventDefault();
              e.stopPropagation();
              toggleSingleStudentBulkSelect(st.id, true);
            }
          });
          nativeCb.addEventListener("change", () => {
            if (nativeCb.checked) _selectedStudentIds.add(st.id);
            else _selectedStudentIds.delete(st.id);
            _lastBulkClickedId = st.id;
            syncBulkCheckboxesUi();
            renderBulkStudentsActionBar();
          });
        });
      } else if (!table.querySelector(".bulk-cb-col")) {
        table.dataset.bulkMode = "injected";

        const th = document.createElement("th");
        th.className = "bulk-cb-col";
        th.innerHTML = `<input type="checkbox" class="bulk-cb-input bulk-master-cb" aria-label="${t("Выбрать всех на странице", "Sahifadagi barçasini tanlaş")}" />`;
        headRow.insertBefore(th, headRow.firstChild);

        const masterCb = th.querySelector(".bulk-master-cb");
        masterCb.addEventListener("click", (e) => e.stopPropagation());
        masterCb.addEventListener("change", () => {
          const curRows = Array.from(table.querySelectorAll("tbody tr[data-student-id]"));
          curRows.forEach(tr => {
            const id = tr.dataset.studentId;
            if (!id) return;
            if (masterCb.checked) _selectedStudentIds.add(id);
            else _selectedStudentIds.delete(id);
          });
          syncBulkCheckboxesUi();
          renderBulkStudentsActionBar();
        });

        bodyRows.forEach(tr => {
          const st = resolveStudentFromCardOrRow(tr);
          const td = document.createElement("td");
          td.className = "bulk-cb-col";
          if (st && st.id) {
            tr.dataset.studentId = st.id;
            td.innerHTML = `<input type="checkbox" class="bulk-cb-input bulk-row-cb" aria-label="${escapeHtmlFast(st.name || "")}" />`;
            const cb = td.querySelector(".bulk-row-cb");
            td.addEventListener("click", (e) => {
              e.stopPropagation();
              if (e.target !== cb) {
                toggleSingleStudentBulkSelect(st.id, e.shiftKey);
              }
            });
            cb.addEventListener("click", (e) => {
              e.stopPropagation();
              e.preventDefault();
              toggleSingleStudentBulkSelect(st.id, e.shiftKey);
            });
          }
          tr.insertBefore(td, tr.firstChild);
        });
      }
    }

    if (typeof selectedStudentIds !== "undefined" && selectedStudentIds) {
      _selectedStudentIds.clear();
      selectedStudentIds.forEach(id => _selectedStudentIds.add(id));
    }
    pruneDeletedStudentSelections();
    syncBulkCheckboxesUi();
    renderBulkStudentsActionBar();
  }

  function renderBulkStudentsActionBar() {
    pruneDeletedStudentSelections();
    let bar = document.getElementById("bulkStudentsActionBar");
    const count = _selectedStudentIds.size;
    if (count === 0 || !isStudentsAllTabVisible()) {
      if (bar) bar.classList.add("hidden");
      return;
    }

    if (!bar) {
      bar = document.createElement("div");
      bar.id = "bulkStudentsActionBar";
      bar.className = "bulk-action-bar";
      document.body.appendChild(bar);
    }

    const filteredAll = typeof getFilteredStudentsForTable === "function" ? getFilteredStudentsForTable() : [];
    const showSelectAllBtn = filteredAll.length > count;
    const canReassignTutor = hasAdminPrivileges() || isLeadershipRole();
    const canBulkEdit = canEditStudent(null) || canReassignTutor;

    bar.innerHTML = `
      <span class="bulk-count-pill">
        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12l5 5l10 -10"/></svg>
        <span>${t("Выбрано", "Tanlandi")}: ${count}</span>
      </span>
      ${showSelectAllBtn ? `
        <button type="button" class="bulk-act-btn select-all-btn" onclick="selectAllFilteredStudentsForBulk()">
          <span>${t(`Все по фильтру (${filteredAll.length})`, `Filtr böyiça barçasi (${filteredAll.length})`)}</span>
        </button>
      ` : ""}
      <span class="bulk-bar-sep"></span>
      ${canBulkEdit ? `
        <button type="button" class="bulk-act-btn" onclick="openBulkStudentsEditModal('course')">
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><path d="M12 19l0 -14"/><path d="M6 11l6 -6l6 6"/></svg>
          <span>${t("Курс", "Kurs")}</span>
        </button>
        <button type="button" class="bulk-act-btn" onclick="openBulkStudentsEditModal('group')">
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><path d="M9 7m-4 0a4 4 0 1 0 8 0a4 4 0 1 0 -8 0"/><path d="M3 21v-2a4 4 0 0 1 4 -4h4a4 4 0 0 1 4 4v2"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/><path d="M21 21v-2a4 4 0 0 0 -3 -3.85"/></svg>
          <span>${t("Группа", "Guruh")}</span>
        </button>
      ` : ""}
      ${canReassignTutor ? `
        <button type="button" class="bulk-act-btn" onclick="openBulkStudentsEditModal('tutor')">
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><path d="M8 7a4 4 0 1 0 8 0a4 4 0 0 0 -8 0"/><path d="M6 21v-2a4 4 0 0 1 4 -4h3.5"/><path d="M16 19h6"/><path d="M19 16l3 3l-3 3"/></svg>
          <span>${t("Тютор", "Tyutor")}</span>
        </button>
      ` : ""}
      <button type="button" class="bulk-act-btn" onclick="exportSelectedStudentsToExcel()">
        ${getSafeExcelIconSvg(15)}
        <span>Excel</span>
      </button>
      <button type="button" class="bulk-act-btn" onclick="exportSelectedStudentsToDocx()">
        ${getBrandIconSvg("word", 15, 15)}
        <span>DOCX</span>
      </button>
      <button type="button" class="bulk-act-btn" onclick="openUrgentTableBuilderModal('selected')">
        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><path d="M3 5a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v14a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-14z"/><path d="M3 10h18"/><path d="M10 3v18"/></svg>
        <span>${t("Конструктор", "Konstruktor")}</span>
      </button>
      ${(typeof canDeleteStudent === "function" ? canDeleteStudent(null) : (currentUser && (currentUser.role === "admin" || currentUser.role === "management" || currentUser.role === "tutor"))) ? `
        <button type="button" class="bulk-act-btn danger-btn" onclick="openConfirmDeleteStudentsModal([...getSelectedStudentsObjects().map(s => s.id)])">
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><path d="M4 7l16 0"/><path d="M10 11l0 6"/><path d="M14 11l0 6"/><path d="M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2 -2l1 -12"/><path d="M9 7v-3a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v3"/></svg>
          <span>${t("Удалить", "Öçiriş")}</span>
        </button>
      ` : ""}
      <button type="button" class="bulk-act-btn close-btn" onclick="clearBulkStudentSelection()" title="${t("Снять выделение", "Tanlovni bekor qiliş")}">
        <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><path d="M18 6l-12 12"/><path d="M6 6l12 12"/></svg>
      </button>
    `;
    bar.classList.remove("hidden");
  }

  window.getSelectedStudentsObjects = function getSelectedStudentsObjects() {
    pruneDeletedStudentSelections();
    return (appState.students || []).filter(s => _selectedStudentIds.has(s.id));
  }

  // Нативная генерация чистого XLSX (OOXML) на базе buildDocxZipBlob (с фолбэком на UTF-8 BOM CSV)
  function xlsxEsc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function xlsxColLetter(idx) {
    let s = "";
    let n = idx + 1;
    while (n > 0) {
      const rem = (n - 1) % 26;
      s = String.fromCharCode(65 + rem) + s;
      n = Math.floor((n - 1) / 26);
    }
    return s;
  }

  function buildSimpleXlsxBlob(sheetTitle, headers, rows) {
    if (typeof buildDocxZipBlob !== "function") return null;
    const safeTitle = String(sheetTitle || "Students").replace(/[\\/?*[\]:]/g, "").slice(0, 31) || "Students";
    const allRows = [headers, ...rows];
    const colWidths = headers.map((h, ci) => {
      let maxLen = String(h || "").length;
      rows.slice(0, 200).forEach(r => {
        const l = String(r[ci] ?? "").length;
        if (l > maxLen) maxLen = l;
      });
      return Math.min(48, Math.max(11, maxLen + 3));
    });

    const colsXml = `<cols>${colWidths.map((w, i) => `<col min="${i + 1}" max="${i + 1}" width="${w}" customWidth="1"/>`).join("")}</cols>`;
    const rowsXml = allRows.map((row, rIdx) => {
      const rowNum = rIdx + 1;
      const cellsXml = row.map((val, cIdx) => {
        const ref = `${xlsxColLetter(cIdx)}${rowNum}`;
        const styleAttr = rIdx === 0 ? ' s="1"' : "";
        return `<c r="${ref}" t="inlineStr"${styleAttr}><is><t xml:space="preserve">${xlsxEsc(val)}</t></is></c>`;
      }).join("");
      return `<row r="${rowNum}">${cellsXml}</row>`;
    }).join("");

    const sheetXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">
  ${colsXml}
  <sheetData>${rowsXml}</sheetData>
</worksheet>`;

    const stylesXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">
  <fonts count="2">
    <font><sz val="11"/><name val="Calibri"/></font>
    <font><b/><sz val="11"/><color rgb="FF0F172A"/><name val="Calibri"/></font>
  </fonts>
  <fills count="3">
    <fill><patternFill patternType="none"/></fill>
    <fill><patternFill patternType="gray125"/></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FFF1F5F9"/></patternFill></fill>
  </fills>
  <borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders>
  <cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>
  <cellXfs count="2">
    <xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>
    <xf numFmtId="0" fontId="1" fillId="2" borderId="0" xfId="0" applyFont="1" applyFill="1"/>
  </cellXfs>
</styleSheet>`;

    const workbookXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
  <sheets><sheet name="${xlsxEsc(safeTitle)}" sheetId="1" r:id="rId1"/></sheets>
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

  window.exportSelectedStudentsToExcel = function() {
    const selected = getSelectedStudentsObjects();
    if (!selected.length) return;
    if (window.portalProgressBar) window.portalProgressBar.pulse();

    const headers = [
      "№",
      t("ФИО", "F.I.Ş."),
      t("Группа", "Guruh"),
      t("Курс", "Kurs"),
      t("Пол", "Jinsi"),
      t("Дата рождения", "Tuğilgan sana"),
      t("Телефон", "Telefon"),
      "HEMIS ID",
      t("ID паспорт", "Pasport ID"),
      t("Срок ID паспорта", "Pasport ID muddati"),
      t("Выездной паспорт", "Xorijga çiqiş pasporti"),
      t("Срок выездного паспорта", "Xorijga çiqiş pasporti muddati"),
      t("ПИНФЛ", "JŞŞIR"),
      t("Стоимость контракта (UZS)", "Kontrakt summasi (UZS)"),
      t("Тютор", "Tyutor"),
      t("Жильё", "Turar joy"),
      t("Комната / Адрес", "Xona / Manzil"),
      t("Соцреестр", "Ijtimoiy reestr"),
      t("Занятость", "Bandlik")
    ];

    const rows = selected.map((s, idx) => {
      const tr = (appState.users || []).find(u => u.id === s.tutorId);
      const housingLbl = s.housingType === "dorm"
        ? t("Общежитие", "Yotoqxona")
        : s.housingType === "rent"
          ? t("Съёмная кв.", "Ijara xonadon")
          : s.housingType === "relatives"
            ? t("У родственников", "Qarindoşinikida")
            : t("Свой дом", "Öz uyi");
      const loc = s.housingType === "dorm" ? (s.room ? `№ ${s.room}` : "—") : (s.address || "—");
      const soc = Array.isArray(s.social) && s.social.length
        ? s.social.map(c => getLabelFromDict(SOCIAL_CATEGORIES, c)).join(", ")
        : "—";
      const emp = s.employed ? (s.empOrg || t("Работает", "Işlaydi")) : t("Не работает", "Işlamaydi");
      return [
        String(idx + 1),
        s.name || "",
        s.group || "",
        String(s.course || ""),
        s.gender || "",
        s.birthDate || "",
        s.phone || "",
        s.hemisId || "",
        s.passport || "",
        s.passportExpiry || "",
        s.foreignPassport || "",
        s.foreignPassportExpiry || "",
        s.pinfl || "",
        (s.studyForm === "contract" || s.studyForm === "half_grant" || !s.studyForm) ? (s.contractAmount || "") : "",
        tr ? tr.name : "",
        housingLbl,
        loc,
        soc,
        emp
      ];
    });

    const dateStr = new Date().toISOString().slice(0, 10);
    const xlsxBlob = buildSimpleXlsxBlob(t("Выбранные студенты", "Tanlangan talabalar"), headers, rows);
    if (xlsxBlob) {
      const url = URL.createObjectURL(xlsxBlob);
      triggerDownload(url, `MyTutors_Selected_${selected.length}_${dateStr}.xlsx`);
      setTimeout(() => URL.revokeObjectURL(url), 5000);
      showToast(`${t("Выгружено в Excel (.xlsx)", "Excel (.xlsx) ga yuklandi")}: ${selected.length}`);
      return;
    }

    const csv = "\uFEFF" + [headers, ...rows].map(r => r.map(v => `"${String(v ?? "").replace(/"/g, '""')}"`).join(";")).join("\r\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    triggerDownload(url, `MyTutors_Selected_${selected.length}_${dateStr}.csv`);
    setTimeout(() => URL.revokeObjectURL(url), 5000);
    showToast(`${t("Выгружено в Excel", "Excel ga yuklandi")}: ${selected.length}`);
  };

  window.exportSelectedStudentsToDocx = function() {
    const selected = getSelectedStudentsObjects();
    if (!selected.length) return;
    if (window.portalProgressBar) window.portalProgressBar.pulse();

    const todayStr = new Date().toLocaleDateString("ru-RU");
    const parts = [];
    parts.push(docxPara(docxRun(t("СПИСОК ВЫБРАННЫХ СТУДЕНТОВ", "TANLANGAN TALABALAR RÖYXATI"), { bold: true, sz: 28 }), { align: "center", after: 60 }));
    parts.push(docxPara(docxRun(`${t("Дата", "Sana")}: ${todayStr}  |  ${t("Всего", "Jami")}: ${selected.length}`, { sz: 22, color: "475569" }), { align: "center", after: 180 }));

    selected.forEach((s, i) => {
      const tr = (appState.users || []).find(u => u.id === s.tutorId);
      const housing = formatHousingShort(s, currentLang === "oz" ? "oz" : "ru");
      parts.push(docxPara(
        docxRun(`${i + 1}. ${s.name || "—"}`, { bold: true, sz: 24 }) +
        docxRun(`  (${s.group || "—"}, ${s.course || "—"} ${t("курс", "kurs")})`, { sz: 22, color: "2563EB" }),
        { before: 50, after: 25 }
      ));
      parts.push(docxPara(
        docxRun(
          `${t("Тел.", "Tel.")}: ${s.phone || "—"}  |  HEMIS ID: ${s.hemisId || "—"}  |  ${t("Жильё", "Turar joy")}: ${housing}` +
          (tr ? `  |  ${t("Тютор", "Tyutor")}: ${tr.name}` : ""),
          { sz: 20, color: "475569" }
        ),
        { left: 260, after: 75 }
      ));
    });

    const blob = buildSimpleTemplateDocxBlob(parts.join(""));
    const url = URL.createObjectURL(blob);
    triggerDownload(url, `MyTutors_Selected_${selected.length}_${new Date().toISOString().slice(0, 10)}.docx`);
    setTimeout(() => URL.revokeObjectURL(url), 5000);
    showToast(`${t("Список выгружен в Word (DOCX)", "Röyxat Word (DOCX) da yuklandi")}: ${selected.length}`);
  };

  window.openBulkStudentsEditModal = function(mode) {
    const selected = getSelectedStudentsObjects();
    if (!selected.length) return;

    let modal = document.getElementById("bulkStudentsEditModal");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "bulkStudentsEditModal";
      modal.className = "modal-backdrop hidden";
      modal.style.zIndex = "1515";
      modal.addEventListener("click", () => closeModal("bulkStudentsEditModal"));
      document.body.appendChild(modal);
    }

    let title = "";
    let bodyHtml = "";
    let pickedTutorId = "";

    if (mode === "course") {
      title = `${t("Массовый перевод курса", "Kursni ommaviy ötkaziş")} (${selected.length})`;
      bodyHtml = `
        <div class="st-meta mb-12">${t("Выберите действие для всех выделенных студентов. Изменение автоматически запишется в историю каждого студента.", "Tanlangan barça talabalar uçun amalni tanlang. Özgariş har bir talaba tarixiga avtomatik yoziladi.")}</div>
        <div class="bulk-modal-chips" id="bulkCourseChoices">
          <button type="button" class="bulk-choice-chip active" data-val="next">+1 ${t("курс (на следующий)", "kurs (keyingi kursga)")}</button>
          <button type="button" class="bulk-choice-chip" data-val="1">1 ${t("курс", "kurs")}</button>
          <button type="button" class="bulk-choice-chip" data-val="2">2 ${t("курс", "kurs")}</button>
          <button type="button" class="bulk-choice-chip" data-val="3">3 ${t("курс", "kurs")}</button>
          <button type="button" class="bulk-choice-chip" data-val="4">4 ${t("курс", "kurs")}</button>
        </div>
      `;
    } else if (mode === "group") {
      const groups = getAvailablePassportGroups();
      title = `${t("Массовая смена группы", "Guruhni ommaviy almaştiriş")} (${selected.length})`;
      bodyHtml = `
        <div class="eh-field-group">
          <label class="eh-field-label" for="bulkTargetGroupInput">${t("Новая группа", "Yangi guruh")}</label>
          <input type="text" id="bulkTargetGroupInput" class="eh-text-input" placeholder="${t("Введите или выберите группу ниже...", "Guruh nomini kiriting yoki quyidan tanlang...")}" autocomplete="off" />
        </div>
        ${groups.length ? `
          <div class="bulk-modal-chips" id="bulkGroupChoices">
            ${groups.map(g => `<button type="button" class="bulk-choice-chip" data-val="${escapeHtmlFast(g)}">${escapeHtmlFast(g)}</button>`).join("")}
          </div>
        ` : ""}
      `;
    } else if (mode === "tutor") {
      title = `${t("Переназначить тютора", "Tyutorni qayta tayinlaş")} (${selected.length})`;
      bodyHtml = `
        <div class="eh-field-group">
          <label class="eh-field-label">${t("Выберите нового тютора", "Yangi tyutorni tanlang")}</label>
          <div class="custom-select" id="bulkTargetTutorWrap" style="width:100%;"></div>
        </div>
        <div class="st-meta mt-10">${t("Базы прежнего и нового тютора автоматически синхронизируются с Google Drive.", "Avvalgi va yangi tyutor bazalari Google Drive bilan avtomatik sinxronlaşadi.")}</div>
      `;
    }

    modal.innerHTML = `
      <div class="modal-box" style="max-width:480px; overflow:visible;" onclick="event.stopPropagation()">
        <div class="modal-head">
          <h3 class="modal-title">${title}</h3>
          <button type="button" class="icon-circle-btn sm" onclick="closeModal('bulkStudentsEditModal')">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6l-12 12"/><path d="M6 6l12 12"/></svg>
          </button>
        </div>
        <div class="modal-body" style="overflow:visible;">${bodyHtml}</div>
        <div class="modal-foot">
          <button type="button" class="btn-export" onclick="closeModal('bulkStudentsEditModal')">${t("Отмена", "Bekor qiliş")}</button>
          <button type="button" class="btn-orange" id="bulkEditConfirmBtn">${t("Применить", "Qöllaş")}</button>
        </div>
      </div>
    `;
    modal.classList.remove("hidden");

    let pickedCourse = "next";
    if (mode === "course") {
      modal.querySelectorAll("#bulkCourseChoices .bulk-choice-chip").forEach(btn => {
        btn.addEventListener("click", () => {
          modal.querySelectorAll("#bulkCourseChoices .bulk-choice-chip").forEach(x => x.classList.remove("active"));
          btn.classList.add("active");
          pickedCourse = btn.dataset.val;
        });
      });
    } else if (mode === "group") {
      const inp = document.getElementById("bulkTargetGroupInput");
      modal.querySelectorAll("#bulkGroupChoices .bulk-choice-chip").forEach(btn => {
        btn.addEventListener("click", () => {
          if (inp) inp.value = btn.dataset.val;
          modal.querySelectorAll("#bulkGroupChoices .bulk-choice-chip").forEach(x => x.classList.toggle("active", x === btn));
        });
      });
      if (inp) inp.focus();
    } else if (mode === "tutor") {
      const tutors = (appState.users || []).filter(u => u && (u.role === "tutor" || u.role === "admin" || u.role === "superadmin" || u.role === "dean"));
      const tutorOpts = [
        { value: "", label: t("Выберите из списка", "Röyxatdan tanlang") },
        ...tutors.map(u => ({ value: u.id, label: u.name || u.login || u.id }))
      ];
      const onBulkTutorPick = (val) => {
        pickedTutorId = val;
        renderCustomSelect("bulkTargetTutorWrap", tutorOpts, val, onBulkTutorPick);
      };
      renderCustomSelect("bulkTargetTutorWrap", tutorOpts, "", onBulkTutorPick);
    }

    const confirmBtn = document.getElementById("bulkEditConfirmBtn");
    if (confirmBtn) {
      confirmBtn.onclick = () => {
        let targetGroup = "";
        let targetTutorId = "";
        if (mode === "group") {
          targetGroup = String(document.getElementById("bulkTargetGroupInput")?.value || "").trim();
          if (!targetGroup) {
            showToast(t("Введите название группы", "Guruh nomini kiriting"), { type: "warning" });
            return;
          }
        } else if (mode === "tutor") {
          targetTutorId = String(pickedTutorId || "").trim();
          if (!targetTutorId) {
            showToast(t("Выберите тютора", "Tyutorni tanlang"), { type: "warning" });
            return;
          }
        }

        const affectedTutors = new Set();
        let updatedCount = 0;

        selected.forEach(st => {
          if (!hasAdminPrivileges() && !isLeadershipRole() && typeof canEditStudent === "function" && !canEditStudent(st)) {
            return;
          }
          const oldCopy = JSON.parse(JSON.stringify(st));
          let changed = false;

          if (mode === "course") {
            const curC = parseInt(st.course, 10) || 1;
            const nextC = pickedCourse === "next" ? Math.min(4, curC + 1) : parseInt(pickedCourse, 10);
            if (!isNaN(nextC) && String(st.course) !== String(nextC)) {
              st.course = nextC;
              changed = true;
            }
          } else if (mode === "group") {
            if (st.group !== targetGroup) {
              st.group = targetGroup;
              changed = true;
            }
          } else if (mode === "tutor") {
            if (st.tutorId !== targetTutorId) {
              if (st.tutorId) affectedTutors.add(st.tutorId);
              st.tutorId = targetTutorId;
              changed = true;
            }
          }

          if (changed) {
            appendStudentChangeEntries(oldCopy, st);
            if (st.tutorId) affectedTutors.add(st.tutorId);
            updatedCount++;
          }
        });

        closeModal("bulkStudentsEditModal");
        if (updatedCount > 0) {
          saveState();
          affectedTutors.forEach(tid => {
            if (typeof syncSpecificTutorFolder === "function") syncSpecificTutorFolder(tid);
          });
          clearBulkStudentSelection();
          if (typeof renderStudentsSection === "function") renderStudentsSection();
          showToast(`${t("Обновлено студентов", "Yangilangan talabalar")}: ${updatedCount}`);
        } else {
          showToast(t("Изменений не потребовалось", "Özgariş kiritilmadi"), { type: "warning" });
        }
      };
    }
  };

  // ---------- 36. КОНТЕКСТНОЕ МЕНЮ ПО ПРАВОМУ КЛИКУ НА СТРОКЕ ИЛИ КАРТОЧКЕ СТУДЕНТА ----------
  function closeStudentContextMenu() {
    const m = document.getElementById("stContextMenu");
    if (m) m.classList.add("hidden");
  }

  async function copyTextWithToast(text, label) {
    const clean = String(text || "").trim();
    if (!clean) return;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(clean);
      } else {
        const ta = document.createElement("textarea");
        ta.value = clean;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        ta.remove();
      }
      showToast(`${t("Скопировано", "Nusxalandi")}: ${label} (${clean})`);
    } catch (_) {
      showToast(t("Не удалось скопировать", "Nusxalab bölmadi"), { type: "error" });
    }
  }

  function openMonitoringForStudentQuick(st) {
    if (!st || typeof openMonitoringModal !== "function") return;
    openMonitoringModal();
    setTimeout(() => {
      const modal = document.getElementById("monitoringModal") || document.querySelector(".modal-backdrop:not(.hidden)");
      if (!modal) return;
      const sel = modal.querySelector("select[id*='Student'], select[id*='student']");
      if (sel) {
        const opt = Array.from(sel.options).find(o => o.value === st.id || (o.textContent || "").includes(st.name));
        if (opt) {
          sel.value = opt.value;
          sel.dispatchEvent(new Event("change", { bubbles: true }));
          return;
        }
      }
      const searchInp = modal.querySelector("input[id*='Student'], input[id*='student'], input[type='search']");
      if (searchInp) {
        searchInp.value = st.name || "";
        searchInp.dispatchEvent(new Event("input", { bubbles: true }));
      }
    }, 60);
  }

  function ensureStudentContextMenuEl() {
    let menu = document.getElementById("stContextMenu");
    if (menu) return menu;
    menu = document.createElement("div");
    menu.id = "stContextMenu";
    menu.className = "st-ctx-menu hidden";
    menu.addEventListener("click", (e) => e.stopPropagation());
    document.body.appendChild(menu);

    document.addEventListener("click", closeStudentContextMenu);
    window.addEventListener("scroll", closeStudentContextMenu, true);
    window.addEventListener("resize", closeStudentContextMenu);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeStudentContextMenu();
    });
    return menu;
  }

  function initStudentContextMenuListener() {
    if (window.__stCtxMenuBound) return;
    window.__stCtxMenuBound = true;

    document.addEventListener("contextmenu", (e) => {
      if (!currentUser) return;
      const target = e.target.closest("#studentsContentArea table.data-table tbody tr, #studentsContentArea .student-card");
      if (!target) return;
      const st = resolveStudentFromCardOrRow(target);
      if (!st) return;

      e.preventDefault();
      hideStudentHoverCardNow();
      closeStudentRowDownloadMenu();

      const menu = ensureStudentContextMenuEl();
      const digits = String(st.phone || "").replace(/\D/g, "");
      const isSelected = _selectedStudentIds.has(st.id);

      menu.innerHTML = `
        <div class="st-ctx-head">
          <div class="st-ctx-name">${escapeHtmlFast(st.name || "—")}</div>
          <div class="st-ctx-sub">${escapeHtmlFast(st.group || "—")} • ${escapeHtmlFast(st.course || "—")} ${t("курс", "kurs")}</div>
        </div>
        <button type="button" class="st-ctx-item" data-act="open">
          <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M8 7a4 4 0 1 0 8 0a4 4 0 0 0 -8 0"/><path d="M6 21v-2a4 4 0 0 1 4 -4h4a4 4 0 0 1 4 4v2"/></svg>
          <span>${t("Открыть анкету", "Anketani oçiş")}</span>
        </button>
        ${digits ? `
          <button type="button" class="st-ctx-item" data-act="tg-direct">
            ${getBrandIconSvg("telegram", 15, 15)}
            <span>${t("Написать в Telegram", "Telegramda yoziş")}</span>
          </button>
        ` : ""}
        <button type="button" class="st-ctx-item" data-act="tg-tpl">
          ${getBrandIconSvg("telegram", 15, 15)}
          <span>${t("Шаблоны сообщений Telegram", "Telegram xabar şablonlari")}</span>
        </button>
        <button type="button" class="st-ctx-item" data-act="docx-card">
          ${getBrandIconSvg("word", 15, 15)}
          <span>${t("Скачать карточку (DOCX)", "Talaba kartoçkasi (DOCX)")}</span>
        </button>
        <button type="button" class="st-ctx-item" data-act="docx-tpl">
          ${getBrandIconSvg("word", 15, 15)}
          <span>${t("Шаблоны документов", "Hujjat şablonlari")}</span>
        </button>
        <button type="button" class="st-ctx-item" data-act="monitoring">
          <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 5h-2a2 2 0 0 0 -2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-12a2 2 0 0 0 -2 -2h-2"/><path d="M9 3m0 2a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2v0a2 2 0 0 1 -2 2h-2a2 2 0 0 1 -2 -2z"/><path d="M9 12l2 2l4 -4"/></svg>
          <span>${t("Добавить в мониторинг", "Monitoringga qöşiş")}</span>
        </button>
        ${(st.phone || st.hemisId || st.pinfl || activeStudentSubtab === "all") ? '<div class="st-ctx-sep"></div>' : ""}
        ${st.phone ? `
          <button type="button" class="st-ctx-item" data-act="copy-phone">
            <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M8 8m0 2a2 2 0 0 1 2 -2h8a2 2 0 0 1 2 2v8a2 2 0 0 1 -2 2h-8a2 2 0 0 1 -2 -2z"/><path d="M16 8v-2a2 2 0 0 0 -2 -2h-8a2 2 0 0 0 -2 2v8a2 2 0 0 0 2 2h2"/></svg>
            <span>${t("Копировать телефон", "Telefonni nusxalaş")}</span>
            <span class="st-ctx-hint">${escapeHtmlFast(st.phone)}</span>
          </button>
        ` : ""}
        ${st.hemisId ? `
          <button type="button" class="st-ctx-item" data-act="copy-hemis">
            <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M8 8m0 2a2 2 0 0 1 2 -2h8a2 2 0 0 1 2 2v8a2 2 0 0 1 -2 2h-8a2 2 0 0 1 -2 -2z"/><path d="M16 8v-2a2 2 0 0 0 -2 -2h-8a2 2 0 0 0 -2 2v8a2 2 0 0 0 2 2h2"/></svg>
            <span>${t("Копировать HEMIS ID", "HEMIS ID ni nusxalaş")}</span>
            <span class="st-ctx-hint">${escapeHtmlFast(st.hemisId)}</span>
          </button>
        ` : ""}
        ${st.pinfl ? `
          <button type="button" class="st-ctx-item" data-act="copy-pinfl">
            <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M8 8m0 2a2 2 0 0 1 2 -2h8a2 2 0 0 1 2 2v8a2 2 0 0 1 -2 2h-8a2 2 0 0 1 -2 -2z"/><path d="M16 8v-2a2 2 0 0 0 -2 -2h-8a2 2 0 0 0 -2 2v8a2 2 0 0 0 2 2h2"/></svg>
            <span>${t("Копировать ПИНФЛ", "JŞŞIR ni nusxalaş")}</span>
            <span class="st-ctx-hint">${escapeHtmlFast(st.pinfl)}</span>
          </button>
        ` : ""}
        ${activeStudentSubtab === "all" ? `
          <button type="button" class="st-ctx-item" data-act="toggle-bulk">
            <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 11l3 3l8 -8"/><path d="M20 12v6a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2v-12a2 2 0 0 1 2 -2h9"/></svg>
            <span>${isSelected ? t("Снять выделение", "Tanlovni bekor qiliş") : t("Выбрать для действий", "Ommaviy amalga tanlaş")}</span>
          </button>
        ` : ""}
        ${(typeof canDeleteStudent === "function" ? canDeleteStudent(st) : (currentUser && (currentUser.role === "admin" || currentUser.role === "management" || (currentUser.role === "tutor" && (currentUser.partialAdmin === true || st.tutorId === currentUser.id))))) ? `
          <div class="st-ctx-sep"></div>
          <button type="button" class="st-ctx-item danger" data-act="delete-student">
            <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7l16 0"/><path d="M10 11l0 6"/><path d="M14 11l0 6"/><path d="M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2 -2l1 -12"/><path d="M9 7v-3a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v3"/></svg>
            <span>${t("Удалить студента", "Talabani öçiriş")}</span>
          </button>
        ` : ""}
      `;

      const bind = (act, fn) => {
        const b = menu.querySelector(`[data-act="${act}"]`);
        if (b) b.onclick = () => { closeStudentContextMenu(); fn(); };
      };
      bind("open", () => typeof openStudentModal === "function" && openStudentModal(st.id));
      bind("tg-direct", () => window.open(`https://t.me/+${digits}`, "_blank", "noopener,noreferrer"));
      bind("tg-tpl", () => typeof openTgQuickMsgModal === "function" && openTgQuickMsgModal(st.id));
      bind("docx-card", () => typeof exportStudentCardDocx === "function" && exportStudentCardDocx(st.id));
      bind("docx-tpl", () => typeof openStudentDocTemplatesModal === "function" && openStudentDocTemplatesModal(st.id));
      bind("monitoring", () => openMonitoringForStudentQuick(st));
      bind("copy-phone", () => copyTextWithToast(st.phone, t("Телефон", "Telefon")));
      bind("copy-hemis", () => copyTextWithToast(st.hemisId, "HEMIS ID"));
      bind("copy-pinfl", () => copyTextWithToast(st.pinfl, t("ПИНФЛ", "JŞŞIR")));
      bind("toggle-bulk", () => toggleSingleStudentBulkSelect(st.id, false));
      bind("delete-student", () => {
        if (typeof openConfirmDeleteStudentsModal === "function") {
          openConfirmDeleteStudentsModal([st.id]);
        }
      });

      menu.classList.remove("hidden");
      const mw = menu.offsetWidth || 256;
      const mh = menu.offsetHeight || 280;
      const pad = 10;
      let left = e.clientX;
      let top = e.clientY;
      if (left + mw + pad > window.innerWidth) left = Math.max(pad, window.innerWidth - mw - pad);
      if (top + mh + pad > window.innerHeight) top = Math.max(pad, window.innerHeight - mh - pad);
      menu.style.left = `${Math.round(left)}px`;
      menu.style.top = `${Math.round(top)}px`;
    });
  }

  // ---------- 37. ТОЧЕЧНЫЕ UI-ПРАВКИ (РАСПИСАНИЕ HEMIS, РАСТЯЖКА ПОИСКА, ФИЛЬТР РЕАКЦИЙ) ----------
  window.hideHemisScheduleSubtab = function() {
    const view = document.getElementById("view-students");
    if (!view) return;
    view.querySelectorAll("button, a, .subtab-btn").forEach(btn => {
      if (btn.closest("#studentsContentArea")) return;
      const oc = String(btn.getAttribute("onclick") || "");
      const dt = String(btn.dataset?.subtab || "");
      const txt = String(btn.textContent || "").trim();
      if (
        dt === "schedule" ||
        /['"]schedule['"]/.test(oc) ||
        /dars\s+jadvali|расписание\s*\(hemis\)/i.test(txt)
      ) {
        if (!btn.classList.contains("portal-subtab-hidden")) {
          btn.classList.add("portal-subtab-hidden");
        }
      }
    });
    if (typeof activeStudentSubtab !== "undefined" && activeStudentSubtab === "schedule") {
      activeStudentSubtab = "all";
      if (typeof renderStudentsSection === "function") {
        setTimeout(() => renderStudentsSection(), 0);
      }
    }
  };

  function isSearchBoxAccessoryNode(el) {
    if (!el) return true;
    const tag = el.tagName;
    if (tag === "SVG" || tag === "LABEL" || tag === "I") return true;
    const cls = typeof el.className === "string" ? el.className : "";
    if (/icon|clear|reset/i.test(cls) && !/btn-export|btn-orange|custom-select/i.test(cls)) return true;
    if (tag === "BUTTON" && (el.textContent || "").trim().length <= 2) return true;
    return false;
  }

  window.stretchSubtabSearchInputs = function() {
    const area = document.getElementById("studentsContentArea");
    if (!area || activeStudentSubtab === "all") return;
    if (SUBTAB_SMART_ALLOWED.has(activeStudentSubtab)) return;
    if (document.getElementById("stSubtabSmartToolbar")) return;

    area.querySelectorAll("input").forEach(inp => {
      if (!inp || inp.id === "stSubtabSearchInput") return;
      const itype = String(inp.getAttribute("type") || inp.type || "text").toLowerCase();
      if (itype !== "text" && itype !== "search") return;
      if (inp.closest(".custom-select, .cs-menu, .student-card, table, .modal-box, #stSubtabSmartToolbar, [class*='dropdown'], [class*='menu'], [class*='dd-'], [class*='popover']")) return;
      if (inp.dataset.stretchedReady === "1") return;
      inp.dataset.stretchedReady = "1";

      // Поднимаемся вверх от input, пока не дойдём до строки тулбара с соседними фильтрами (.custom-select / кнопками)
      const chain = [inp];
      let searchSlot = inp;
      let cur = inp.parentElement;

      while (cur && cur !== area && cur !== document.body) {
        const kids = Array.from(cur.children);
        const hasOtherControls = Boolean(
          cur.querySelector(".custom-select, select") ||
          cur.querySelectorAll("input").length > 1 ||
          kids.some(ch => ch !== searchSlot && !isSearchBoxAccessoryNode(ch))
        );
        if (hasOtherControls) break;
        searchSlot = cur;
        chain.push(cur);
        cur = cur.parentElement;
      }

      const row = (cur && cur !== document.body) ? cur : searchSlot.parentElement;
      if (!row || row === area) {
        chain.forEach(node => {
          node.classList.add("st-stretch-search-inner");
          node.style.setProperty("width", "100%", "important");
          node.style.setProperty("max-width", "none", "important");
        });
        return;
      }

      // Растягиваем саму строку тулбара и все обёртки до #studentsContentArea на 100%
      row.classList.add("st-stretch-search-row");
      row.style.setProperty("display", "flex", "important");
      row.style.setProperty("flex-wrap", "wrap", "important");
      row.style.setProperty("align-items", "center", "important");
      row.style.setProperty("gap", "10px", "important");
      row.style.setProperty("width", "100%", "important");
      row.style.setProperty("max-width", "none", "important");
      row.style.setProperty("box-sizing", "border-box", "important");

      let parentUp = row.parentElement;
      while (parentUp && parentUp !== area && parentUp !== document.body) {
        parentUp.style.setProperty("width", "100%", "important");
        parentUp.style.setProperty("max-width", "none", "important");
        parentUp = parentUp.parentElement;
      }

      // Растягиваем слот поиска на всё свободное пространство до выпадающего фильтра справа
      searchSlot.classList.add("st-stretch-search-box");
      searchSlot.style.setProperty("flex", "1 1 260px", "important");
      searchSlot.style.setProperty("min-width", "240px", "important");
      searchSlot.style.setProperty("max-width", "none", "important");
      searchSlot.style.setProperty("width", "auto", "important");

      // Вложенные элементы внутри слота (включая сам <input>) — строго 100% ширины слота
      chain.forEach(node => {
        if (node === searchSlot) return;
        node.classList.add("st-stretch-search-inner");
        node.style.setProperty("width", "100%", "important");
        node.style.setProperty("max-width", "none", "important");
        node.style.setProperty("flex", "1 1 auto", "important");
      });

      // Соседние фильтры (.st-all-filters, .custom-select и др.) занимают только свою ширину и прижимаются к правому краю
      Array.from(row.children).forEach(sib => {
        if (sib !== searchSlot) {
          sib.style.setProperty("flex-grow", "0", "important");
          sib.style.setProperty("flex-shrink", "0", "important");
        }
      });
    });
  };

  window.fixReactionFilterMenuAlignment = function() {
    const root = document;
    const headerRe = /reaksiyalar\s+böyiça\s+filtr|фильтр\s+по\s+реакц/i;
    const reactWordRe = /\b(yoqdi|yoqimli|kulgili|hayrat|ğamgin|ğazab|нравится|супер|смешно|удивление|грусть|злость)\b/i;

    const candidates = root.querySelectorAll("div, section, ul");
    candidates.forEach(box => {
      if (box.id === "appShell" || box.tagName === "MAIN") return;
      const childItems = box.querySelectorAll("button, [role='menuitem'], li");
      if (childItems.length < 3 || childItems.length > 14) return;
      const txt = box.textContent || "";
      if (!headerRe.test(txt)) return;

      // Берём именно ближайший компактный контейнер меню (а не всю страницу)
      if (txt.length > 500) return;

      box.classList.add("eh-react-filter-menu");
      childItems.forEach(item => {
        const itTxt = (item.textContent || "").trim();
        if (reactWordRe.test(itTxt) || item.querySelector("img, svg, span")) {
          item.classList.add("eh-react-filter-item");
        }
      });
    });
  };

  // Хуки синхронизации для этапов 32–37
  const _v18RenderStudentsSection = window.renderStudentsSection;
  window.renderStudentsSection = function() {
    hideHemisScheduleSubtab();
    _v18RenderStudentsSection.apply(this, arguments);
    hideHemisScheduleSubtab();
    if (activeStudentSubtab === "all") {
      renderFilterPresetsBar();
      injectBulkCheckboxesIntoStudentsTable();
    } else {
      renderBulkStudentsActionBar();
      ensureSubtabSmartToolbar();
      stretchSubtabSearchInputs();
    }
    normalizeExcelCsvButtonLabels(document.getElementById("view-students") || document);
  };

  const _v18RenderStTable = window.renderStudentsAllTable;
  window.renderStudentsAllTable = function() {
    _v18RenderStTable.apply(this, arguments);
    const resetBtn = document.getElementById("stFilterResetBtn");
    if (resetBtn && (_activeBuiltInPresetKey || _activeUserPresetId)) {
      resetBtn.classList.remove("hidden");
    }
    injectBulkCheckboxesIntoStudentsTable();
    normalizeExcelCsvButtonLabels(document.getElementById("view-students") || document);
  };

  const _v18SwitchTab = window.switchTab;
  if (typeof _v18SwitchTab === "function") {
    window.switchTab = function() {
      const res = _v18SwitchTab.apply(this, arguments);
      hideHemisScheduleSubtab();
      renderBulkStudentsActionBar();
      normalizeExcelCsvButtonLabels(document);
      fixReactionFilterMenuAlignment();
      return res;
    };
  }


  // ---------- 38. ОДНОСТРАНИЧНАЯ СВОДКА ДЛЯ РУКОВОДСТВА (EXECUTIVE ONE-PAGER A4 / PDF) ----------
  function countLogEntriesLastDays(list, days = 30) {
    const cutoff = Date.now() - days * 86400000;
    let total = 0;
    (list || []).forEach(rec => {
      if (!rec) return;
      const entries = Array.isArray(rec.entries) && rec.entries.length
        ? rec.entries
        : [{ date: rec.date || "" }];
      entries.forEach(ent => {
        const d = String(ent.date || "").slice(0, 10);
        if (!d) { total++; return; }
        const ts = new Date(d).getTime();
        if (isNaN(ts) || ts >= cutoff) total++;
      });
    });
    return total;
  }

  function hasValidRentCoordinates(s) {
    if (!s) return false;
    if (typeof s.lat === "number" && typeof s.lng === "number" && !isNaN(s.lat) && !isNaN(s.lng) && s.lat !== 0 && s.lng !== 0) {
      return true;
    }
    const urlFields = ["mapUrl", "rentMapUrl", "locationUrl", "geoUrl", "mapsUrl", "mapLink", "location", "coords"];
    for (let i = 0; i < urlFields.length; i++) {
      const v = s[urlFields[i]];
      if (v && parseCoordsFromLocationString(String(v))) return true;
    }
    return false;
  }

  function buildExecutiveOnePagerData() {
    const students = typeof getRoleScopedStudents === "function" ? getRoleScopedStudents() : (appState.students || []);
    const total = students.length;
    const males = students.filter(s => s.gender !== "Ж").length;
    const females = students.filter(s => s.gender === "Ж").length;
    const groupsSet = new Set(students.map(s => s.group).filter(Boolean));
    const stIds = new Set(students.map(s => s.id));

    const dorm = students.filter(s => s.housingType === "dorm");
    const rent = students.filter(s => s.housingType === "rent");
    const rel = students.filter(s => s.housingType === "relatives");
    const own = students.filter(s => s.housingType !== "dorm" && s.housingType !== "rent" && s.housingType !== "relatives");
    const dormRoomsCnt = new Set(dorm.map(s => String(s.room || "").trim()).filter(Boolean)).size;
    const rentGeoCnt = rent.filter(hasValidRentCoordinates).length;

    const socialCnt = students.filter(s => Array.isArray(s.social) && s.social.length > 0).length;
    const employedCnt = students.filter(s => s.employed === true).length;
    const volunteersCnt = students.filter(s => typeof getStudentVolunteers === "function" && getStudentVolunteers(s).length > 0).length;
    const activeMon = (appState.monitoring || []).filter(m => m && m.status === "active" && (isLeadershipRole() || stIds.has(m.studentId)));
    const specMonCnt = ((appState.psychLogs || []).filter(x => x && x.status !== "archived" && (isLeadershipRole() || stIds.has(x.studentId))).length) +
      ((appState.preventiveLogs || []).filter(x => x && x.status !== "archived" && (isLeadershipRole() || stIds.has(x.studentId))).length);

    let debtors = [];
    try {
      const rawDebtors = typeof collectDebtorsRecords === "function" ? collectDebtorsRecords() : [];
      debtors = isLeadershipRole() ? rawDebtors : rawDebtors.filter(d => stIds.has(d.studentId));
    } catch (_) {}
    const debtTotalSum = debtors.reduce((acc, d) => acc + (Number(d.amount) || 0), 0);

    const scopedPosts = isLeadershipRole()
      ? (appState.tgPosts || [])
      : (appState.tgPosts || []).filter(p => p && (p.authorId === currentUser?.id || (Array.isArray(p.collaborators) && p.collaborators.some(c => c && c.id === currentUser?.id))));
    const cutoff30 = Date.now() - 30 * 86400000;
    const posts30 = scopedPosts.filter(p => {
      const ts = p && p.date ? new Date(p.date).getTime() : 0;
      return !isNaN(ts) && ts >= cutoff30;
    }).length;

    const scopedDormLogs = isLeadershipRole()
      ? (appState.dormLogs || [])
      : (appState.dormLogs || []).filter(d => typeof isUserInvolvedInLog === "function" ? isUserInvolvedInLog(d, currentUser?.id) : d.tutorId === currentUser?.id);
    const scopedRentLogs = isLeadershipRole()
      ? (appState.rentLogs || [])
      : (appState.rentLogs || []).filter(r => typeof isUserInvolvedInLog === "function" ? isUserInvolvedInLog(r, currentUser?.id) : r.tutorId === currentUser?.id);
    const dormVisits30 = countLogEntriesLastDays(scopedDormLogs, 30);
    const rentVisits30 = countLogEntriesLastDays(scopedRentLogs, 30);

    const completeCnt = students.filter(isStudentCardComplete).length;
    const dhPct = total ? Math.round((completeCnt / total) * 100) : 0;
    const noPhoto = students.filter(s => !s.photo).length;
    const noBirth = students.filter(s => !s.birthDate).length;
    const noParents = students.filter(s => !hasParentContacts(s)).length;
    const noAddr = students.filter(s => !hasHousingAddress(s)).length;

    // Топ-рейтинг тюторов
    const allUsers = appState.users || [];
    const tutorIdsInScope = new Set(students.map(s => s.tutorId).filter(Boolean));
    const tutorCandidates = isLeadershipRole()
      ? allUsers.filter(u => u && (u.role === "tutor" || tutorIdsInScope.has(u.id)))
      : allUsers.filter(u => u && u.id === currentUser?.id);

    const tutorRows = tutorCandidates.map(u => {
      const tStudents = students.filter(s => s.tutorId === u.id);
      const tStIds = new Set(tStudents.map(s => s.id));
      const tComplete = tStudents.filter(isStudentCardComplete).length;
      const tDhPct = tStudents.length ? Math.round((tComplete / tStudents.length) * 100) : 0;
      const tPosts = (appState.tgPosts || []).filter(p => p && (
        p.authorId === u.id ||
        (Array.isArray(p.collaborators) && p.collaborators.some(c => c && c.id === u.id))
      )).length;
      const tDormLogs = (appState.dormLogs || []).filter(d => typeof isUserInvolvedInLog === "function" ? isUserInvolvedInLog(d, u.id) : d.tutorId === u.id);
      const tRentLogs = (appState.rentLogs || []).filter(r => typeof isUserInvolvedInLog === "function" ? isUserInvolvedInLog(r, u.id) : r.tutorId === u.id);
      const tVisits = countLogEntriesLastDays(tDormLogs, 365) + countLogEntriesLastDays(tRentLogs, 365);
      const tMon = (appState.monitoring || []).filter(m => m && m.status === "active" && (m.tutorId === u.id || tStIds.has(m.studentId))).length;

      // Индекс эффективности (0..100): 45% Data Health + 30% Обходы + 25% Telegram-активность
      const dhScore = (tDhPct / 100) * 45;
      const visitsScore = Math.min(30, tVisits * 2.5);
      const postsScore = Math.min(25, tPosts * 2.5);
      const score = Math.round(dhScore + visitsScore + postsScore);

      return {
        name: u.name || u.login || "—",
        stCount: tStudents.length,
        dhPct: tDhPct,
        posts: tPosts,
        visits: tVisits,
        mon: tMon,
        score
      };
    }).sort((a, b) => (b.score - a.score) || (b.stCount - a.stCount)).slice(0, 8);

    return {
      total, males, females, groupsCnt: groupsSet.size,
      dormCnt: dorm.length, dormRoomsCnt,
      rentCnt: rent.length, rentGeoCnt,
      relCnt: rel.length, ownCnt: own.length,
      socialCnt, employedCnt, volunteersCnt,
      activeMonCnt: activeMon.length, specMonCnt,
      debtorsCnt: debtors.length, debtTotalSum,
      postsTotal: scopedPosts.length, posts30,
      dormVisits30, rentVisits30,
      completeCnt, dhPct, noPhoto, noBirth, noParents, noAddr,
      tutorRows
    };
  }

  function renderExecutiveOnePagerSheetHtml(d) {
    const todayStr = new Date().toLocaleDateString("ru-RU");
    const pctOf = (v) => (d.total ? Math.round((v / d.total) * 100) : 0);
    const scopeLbl = isLeadershipRole()
      ? t("Весь университет", "Butun universitet")
      : (currentUser ? currentUser.name : "—");
    const uniName = t(
      "Международный университет туризма и культурного наследия «Шёлковый путь»",
      "“Ipak yöli” turizm va madaniy meros xalqaro universiteti"
    );
    const reportTitle = t(
      "ОДНОСТРАНИЧНАЯ СВОДКА ДЛЯ РУКОВОДСТВА (EXECUTIVE ONE-PAGER)",
      "RAHBARIYAT UÇUN YIĞMA HISOBOT (EXECUTIVE ONE-PAGER)"
    );

    const dhColor = d.dhPct >= 85 ? "#10b981" : (d.dhPct >= 60 ? "#f59e0b" : "#ef4444");
    const ringR = 22;
    const ringC = 2 * Math.PI * ringR;
    const ringDash = (ringC * (1 - d.dhPct / 100)).toFixed(2);
    const debtSumFmt = d.debtTotalSum && typeof formatSalaryUZS === "function"
      ? formatSalaryUZS(d.debtTotalSum)
      : (d.debtTotalSum ? `${d.debtTotalSum.toLocaleString("ru-RU")} UZS` : t("Без долгов", "Qarz yöq"));

    const housingBars = [
      { lbl: t("Общежитие", "Yotoqxona"), cnt: d.dormCnt, color: "#2563eb", extra: `${d.dormRoomsCnt} ${t("комн.", "xona")}` },
      { lbl: t("Съёмная кв.", "Ijara xonadon"), cnt: d.rentCnt, color: "#f97316", extra: `${d.rentGeoCnt} ${t("на карте", "xaritada")}` },
      { lbl: t("У родственников", "Qarindoşinikida"), cnt: d.relCnt, color: "#8b5cf6", extra: "" },
      { lbl: t("Свой дом", "Öz uyi"), cnt: d.ownCnt, color: "#10b981", extra: "" }
    ];

    const scoreBadgeStyle = (sc) => {
      if (sc >= 75) return "background:#dcfce7; color:#15803d;";
      if (sc >= 45) return "background:#fef3c7; color:#b45309;";
      return "background:#fee2e2; color:#b91c1c;";
    };

    const tutorRowsHtml = d.tutorRows.length
      ? d.tutorRows.map((r, idx) => `
          <tr>
            <td style="font-weight:700; color:#64748b; width:28px;">${idx + 1}</td>
            <td style="font-weight:700;">${escapeHtmlFast(r.name)}</td>
            <td style="text-align:center;">${r.stCount}</td>
            <td style="text-align:center; font-weight:700; color:${r.dhPct >= 80 ? "#059669" : (r.dhPct >= 55 ? "#d97706" : "#dc2626")};">${r.dhPct}%</td>
            <td style="text-align:center;">${r.posts}</td>
            <td style="text-align:center;">${r.visits}</td>
            <td style="text-align:center;">${r.mon}</td>
            <td style="text-align:right;"><span class="exec-op-score-pill" style="${scoreBadgeStyle(r.score)}">${r.score} / 100</span></td>
          </tr>
        `).join("")
      : `<tr><td colspan="8" style="text-align:center; color:#64748b; padding:12px;">${t("Нет данных по тюторам", "Tyutorlar böyiça ma’lumot yöq")}</td></tr>`;

    return `
      <div class="exec-op-sheet" id="execOnePagerSheet">
        <div class="exec-op-head">
          <div>
            <div class="exec-op-uni">${uniName}</div>
            <h2 class="exec-op-title">${reportTitle}</h2>
          </div>
          <div class="exec-op-meta">
            <div>${t("Дата", "Sana")}: <strong>${todayStr}</strong></div>
            <div>${t("Охват", "Qamrov")}: <strong>${escapeHtmlFast(scopeLbl)}</strong></div>
            <div>${t("Групп", "Guruhlar")}: <strong>${d.groupsCnt}</strong> • ${t("Тюторов", "Tyutorlar")}: <strong>${d.tutorRows.length}</strong></div>
          </div>
        </div>

        <div class="exec-op-kpi-grid">
          <div class="exec-op-kpi">
            <div class="exec-op-kpi-lbl">${t("Студенты", "Talabalar")}</div>
            <div class="exec-op-kpi-val">${d.total}</div>
            <div class="exec-op-kpi-sub">${t("М", "E")}: ${d.males} • ${t("Ж", "A")}: ${d.females}</div>
          </div>
          <div class="exec-op-kpi">
            <div class="exec-op-kpi-lbl">${t("Соцреестр", "Ijtimoiy reestr")}</div>
            <div class="exec-op-kpi-val">${d.socialCnt}</div>
            <div class="exec-op-kpi-sub">${pctOf(d.socialCnt)}% ${t("от базы", "bazadan")}</div>
          </div>
          <div class="exec-op-kpi">
            <div class="exec-op-kpi-lbl">${t("Мониторинг", "Monitoring")}</div>
            <div class="exec-op-kpi-val">${d.activeMonCnt}</div>
            <div class="exec-op-kpi-sub">${t("Психол./Инсп.", "Psix./Insp.")}: ${d.specMonCnt}</div>
          </div>
          <div class="exec-op-kpi">
            <div class="exec-op-kpi-lbl">${t("Занятость", "Bandlik")}</div>
            <div class="exec-op-kpi-val">${d.employedCnt}</div>
            <div class="exec-op-kpi-sub">${pctOf(d.employedCnt)}% • ${t("Волонт.", "Volont.")}: ${d.volunteersCnt}</div>
          </div>
          <div class="exec-op-kpi">
            <div class="exec-op-kpi-lbl">${t("Посты TG", "TG postlar")}</div>
            <div class="exec-op-kpi-val">${d.postsTotal}</div>
            <div class="exec-op-kpi-sub">${t("За 30 дн.", "30 kunda")}: +${d.posts30}</div>
          </div>
          <div class="exec-op-kpi">
            <div class="exec-op-kpi-lbl">${t("Должники", "Qarzdorlar")}</div>
            <div class="exec-op-kpi-val" style="color:${d.debtorsCnt ? "#dc2626" : "#059669"};">${d.debtorsCnt}</div>
            <div class="exec-op-kpi-sub">${escapeHtmlFast(debtSumFmt)}</div>
          </div>
        </div>

        <div class="exec-op-two-col">
          <div class="exec-op-panel">
            <div class="exec-op-panel-title">
              <span>${t("Распределение по жилью", "Turar joy böyiça taqsimot")}</span>
              <span style="font-weight:600; color:#64748b; text-transform:none;">${t("Обходов за 30 дн.", "30 kunlik obxod")}: ${d.dormVisits30 + d.rentVisits30}</span>
            </div>
            ${housingBars.map(b => {
              const p = pctOf(b.cnt);
              return `
                <div class="exec-op-bar-row">
                  <div style="font-weight:600; color:#334155;">${b.lbl}</div>
                  <div class="exec-op-bar-track"><div class="exec-op-bar-fill" style="width:${p}%; background:${b.color};"></div></div>
                  <div class="exec-op-bar-num">${b.cnt} (${p}%)</div>
                </div>
              `;
            }).join("")}
            <div style="margin-top:9px; padding-top:7px; border-top:1px dashed #cbd5e1; display:flex; justify-content:space-between; font-size:10.5px; color:#475569;">
              <span>${t("Комнат общежития", "Yotoqxona xonalari")}: <strong>${d.dormRoomsCnt}</strong></span>
              <span>${t("Аренда на карте", "Xaritadagi ijara")}: <strong>${d.rentGeoCnt} / ${d.rentCnt}</strong></span>
            </div>
          </div>

          <div class="exec-op-panel">
            <div class="exec-op-panel-title">
              <span>${t("Качество базы (Data Health)", "Baza töliqligi (Data Health)")}</span>
              <span style="font-weight:700; color:${dhColor};">${d.completeCnt} / ${d.total}</span>
            </div>
            <div class="exec-op-dh-head">
              <svg width="56" height="56" viewBox="0 0 56 56" style="flex-shrink:0;">
                <circle cx="28" cy="28" r="${ringR}" fill="none" stroke="#e2e8f0" stroke-width="5.5"></circle>
                <circle cx="28" cy="28" r="${ringR}" fill="none" stroke="${dhColor}" stroke-width="5.5" stroke-linecap="round" stroke-dasharray="${ringC.toFixed(2)}" stroke-dashoffset="${ringDash}" transform="rotate(-90 28 28)"></circle>
                <text x="28" y="32" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0f172a">${d.dhPct}%</text>
              </svg>
              <div style="font-size:11px; color:#475569; line-height:1.4;">
                <strong style="color:#0f172a;">${t("Полностью заполненные анкеты", "Töliq töldirilgan anketalar")}</strong><br/>
                ${t("Проблемные зоны ниже требуют дозаполнения тюторами:", "Quyidagi böş maydonlar tyutorlar tomonidan töldirilişi lozim:")}
              </div>
            </div>
            <div class="exec-op-dh-grid">
              <div class="exec-op-dh-item"><span>${t("Без фото", "Rasmsiz")}</span><strong style="color:${d.noPhoto ? "#dc2626" : "#059669"};">${d.noPhoto}</strong></div>
              <div class="exec-op-dh-item"><span>${t("Без даты рожд.", "Tuğilgan sanasiz")}</span><strong style="color:${d.noBirth ? "#dc2626" : "#059669"};">${d.noBirth}</strong></div>
              <div class="exec-op-dh-item"><span>${t("Без родителей", "Ota-ona kontaktisiz")}</span><strong style="color:${d.noParents ? "#dc2626" : "#059669"};">${d.noParents}</strong></div>
              <div class="exec-op-dh-item"><span>${t("Без адреса", "Manzilsiz")}</span><strong style="color:${d.noAddr ? "#dc2626" : "#059669"};">${d.noAddr}</strong></div>
            </div>
          </div>
        </div>

        <div class="exec-op-panel" style="padding:12px 14px;">
          <div class="exec-op-panel-title">
            <span>${t("Топ-рейтинг активности и качества работы тюторов", "Tyutorlar faolligi va sifat reytingi")}</span>
            <span style="font-weight:600; color:#64748b; text-transform:none;">${t("Топ-8 по индексу эффективности", "Samaradorlik indeksi böyiça Top-8")}</span>
          </div>
          <table class="exec-op-table">
            <thead>
              <tr>
                <th>#</th>
                <th>${t("Тютор", "Tyutor")}</th>
                <th style="text-align:center;">${t("Студ.", "Talaba")}</th>
                <th style="text-align:center;">Data Health</th>
                <th style="text-align:center;">${t("Посты", "Postlar")}</th>
                <th style="text-align:center;">${t("Обходы", "Obxodlar")}</th>
                <th style="text-align:center;">${t("Монит.", "Monit.")}</th>
                <th style="text-align:right;">${t("Индекс", "Indeks")}</th>
              </tr>
            </thead>
            <tbody>${tutorRowsHtml}</tbody>
          </table>
        </div>

        <div class="exec-op-foot">
          <span>mytutors.uz • ${t("Сформировано автоматически", "Avtomatik şakllantirildi")}: ${todayStr}</span>
          <span>${t("Подпись руководителя", "Rahbar imzosi")}: ________________________</span>
        </div>
      </div>
    `;
  }

  window.openExecutiveOnePagerModal = function() {
    let modal = document.getElementById("execOnePagerModal");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "execOnePagerModal";
      modal.className = "modal-backdrop hidden";
      modal.style.zIndex = "1460";
      modal.addEventListener("click", () => closeModal("execOnePagerModal"));
      document.body.appendChild(modal);
    }

    const data = buildExecutiveOnePagerData();
    const sheetHtml = renderExecutiveOnePagerSheetHtml(data);

    modal.innerHTML = `
      <div class="modal-box lg" onclick="event.stopPropagation()">
        <div class="modal-head">
          <div>
            <h3 class="modal-title">${t("Сводка для руководства (Executive One-Pager A4)", "Rahbariyat uçun yiğma hisobot (A4 / PDF)")}</h3>
            <div class="st-meta">${t("Готовый одностраничный лист A4 для печати или сохранения в PDF", "Çop etiş yoki PDF sifatida saqlaş uçun tayyor bir sahifalik A4 hisobot")}</div>
          </div>
          <button type="button" class="icon-circle-btn sm" onclick="closeModal('execOnePagerModal')">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6l-12 12"/><path d="M6 6l12 12"/></svg>
          </button>
        </div>
        <div class="modal-body">
          <div class="exec-op-preview-wrap">${sheetHtml}</div>
        </div>
        <div class="modal-foot">
          <button type="button" class="btn-export" onclick="closeModal('execOnePagerModal')">${t("Закрыть", "Yopiş")}</button>
          <button type="button" class="btn-orange" onclick="printExecutiveOnePagerA4()">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 17h2a2 2 0 0 0 2 -2v-4a2 2 0 0 0 -2 -2h-14a2 2 0 0 0 -2 2v4a2 2 0 0 0 2 2h2"/><path d="M17 9v-4a2 2 0 0 0 -2 -2h-6a2 2 0 0 0 -2 2v4"/><path d="M7 13m0 2a2 2 0 0 1 2 -2h6a2 2 0 0 1 2 2v4a2 2 0 0 1 -2 2h-6a2 2 0 0 1 -2 -2z"/></svg>
            <span>${t("Печать / Сохранить PDF (A4)", "Çop etiş / PDF saqlaş (A4)")}</span>
          </button>
        </div>
      </div>
    `;
    modal.classList.remove("hidden");
  };

  window.printExecutiveOnePagerA4 = function() {
    const sheetEl = document.getElementById("execOnePagerSheet");
    const sheetHtml = sheetEl ? sheetEl.outerHTML : renderExecutiveOnePagerSheetHtml(buildExecutiveOnePagerData());
    const w = window.open("", "_blank");
    if (!w) {
      showToast(t("Разрешите всплывающие окна для печати PDF", "PDF çop etiş uçun pop-up oynalarga ruxsat bering"), { type: "warning" });
      return;
    }
    const dateSlug = new Date().toISOString().slice(0, 10);
    w.document.write(`<!doctype html>
<html lang="${currentLang === "oz" ? "uz" : "ru"}">
<head>
  <meta charset="utf-8" />
  <title>MyTutors_Executive_OnePager_${dateSlug}</title>
  <style>
    @page { size: A4 portrait; margin: 9mm 10mm; }
    * { box-sizing: border-box; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
    body { margin: 0; padding: 0; background: #ffffff; color: #0f172a; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Inter, Arial, sans-serif; }
    .exec-op-sheet { background: #ffffff; color: #0f172a; padding: 0; border: none; box-shadow: none; width: 100%; }
    .exec-op-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 14px; padding-bottom: 10px; border-bottom: 2px solid #0f172a; margin-bottom: 12px; }
    .exec-op-uni { font-size: 9.5px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; color: #475569; margin-bottom: 3px; }
    .exec-op-title { font-size: 16px; font-weight: 800; color: #0f172a; line-height: 1.2; margin: 0; }
    .exec-op-meta { text-align: right; font-size: 10.5px; color: #475569; line-height: 1.45; flex-shrink: 0; }
    .exec-op-meta strong { color: #0f172a; }
    .exec-op-kpi-grid { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 7px; margin-bottom: 12px; }
    .exec-op-kpi { padding: 8px 9px; border-radius: 9px; background: #f8fafc; border: 1px solid #cbd5e1; }
    .exec-op-kpi-lbl { font-size: 8.5px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.04em; color: #64748b; }
    .exec-op-kpi-val { font-size: 16.5px; font-weight: 800; color: #0f172a; margin-top: 3px; line-height: 1.15; }
    .exec-op-kpi-sub { font-size: 9.2px; color: #64748b; margin-top: 2px; }
    .exec-op-two-col { display: grid; grid-template-columns: 1.05fr 1fr; gap: 10px; margin-bottom: 12px; }
    .exec-op-panel { padding: 10px 12px; border-radius: 10px; background: #f8fafc; border: 1px solid #cbd5e1; break-inside: avoid; }
    .exec-op-panel-title { font-size: 10px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.04em; color: #334155; margin-bottom: 8px; display: flex; align-items: center; justify-content: space-between; gap: 8px; }
    .exec-op-bar-row { display: grid; grid-template-columns: 112px 1fr 72px; align-items: center; gap: 7px; margin-bottom: 6px; font-size: 10.5px; }
    .exec-op-bar-row:last-child { margin-bottom: 0; }
    .exec-op-bar-track { height: 7px; border-radius: 999px; background: #e2e8f0; overflow: hidden; }
    .exec-op-bar-fill { height: 100%; border-radius: 999px; }
    .exec-op-bar-num { text-align: right; font-weight: 700; color: #0f172a; font-size: 10px; white-space: nowrap; }
    .exec-op-dh-head { display: flex; align-items: center; gap: 10px; margin-bottom: 8px; }
    .exec-op-dh-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 5px; }
    .exec-op-dh-item { display: flex; align-items: center; justify-content: space-between; padding: 4px 7px; border-radius: 7px; background: #ffffff; border: 1px solid #e2e8f0; font-size: 10px; color: #334155; }
    .exec-op-table { width: 100%; border-collapse: collapse; font-size: 10.5px; }
    .exec-op-table th { text-align: left; padding: 5px 7px; background: #e2e8f0; color: #1e293b; font-weight: 800; font-size: 9.2px; text-transform: uppercase; border-bottom: 1.5px solid #94a3b8; }
    .exec-op-table td { padding: 5.5px 7px; border-bottom: 1px solid #e2e8f0; color: #0f172a; }
    .exec-op-table tr:last-child td { border-bottom: none; }
    .exec-op-score-pill { display: inline-block; padding: 1.5px 6px; border-radius: 999px; font-weight: 800; font-size: 9.5px; }
    .exec-op-foot { margin-top: 12px; padding-top: 8px; border-top: 1px solid #94a3b8; display: flex; align-items: center; justify-content: space-between; font-size: 9.5px; color: #64748b; }
  </style>
</head>
<body>${sheetHtml}<script>window.onload=function(){setTimeout(function(){window.print();},180);};<\/script></body>
</html>`);
    w.document.close();
  };

  window.injectExecutiveOnePagerButton = function() {
    const dash = document.getElementById("view-dashboard");
    if (!dash) return;
    const label = t("Сводка A4 / PDF", "Rahbariyat hisoboti (A4 / PDF)");
    const tip = t(
      "Одностраничный отчёт для руководства (KPI, жильё, Data Health, рейтинг тюторов)",
      "Rahbariyat uçun bir sahifalik hisobot (KPI, turar joy, Data Health, tyutorlar reytingi)"
    );

    let btn = document.getElementById("execOnePagerBtn");
    if (btn) {
      const sp = btn.querySelector("span");
      if (sp && sp.textContent !== label) sp.textContent = label;
      btn.setAttribute(btn.hasAttribute("data-smart-title") ? "data-smart-title" : "title", tip);
      return;
    }

    const head = dash.querySelector(".page-header, .dash-header, .section-header");
    if (!head) return;

    btn = document.createElement("button");
    btn.type = "button";
    btn.id = "execOnePagerBtn";
    btn.className = "exec-op-btn";
    btn.setAttribute("title", tip);
    btn.onclick = () => openExecutiveOnePagerModal();
    btn.innerHTML = `
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3v4a1 1 0 0 0 1 1h4"/><path d="M17 21h-10a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2h7l5 5v11a2 2 0 0 1 -2 2z"/><path d="M9 17l0 -5"/><path d="M12 17l0 -1"/><path d="M15 17l0 -3"/></svg>
      <span>${label}</span>
    `;

    const existingBtn = head.querySelector("button, a.btn-export, a.btn-orange");
    if (existingBtn && existingBtn.parentElement === head) {
      const wrap = document.createElement("div");
      wrap.className = "dash-head-actions";
      wrap.style.cssText = "display:flex; align-items:center; gap:8px; flex-wrap:wrap;";
      head.insertBefore(wrap, existingBtn);
      wrap.appendChild(btn);
      wrap.appendChild(existingBtn);
    } else if (existingBtn && existingBtn.parentElement) {
      existingBtn.parentElement.insertBefore(btn, existingBtn);
    } else {
      head.appendChild(btn);
    }
  };

  // ---------- 39. РУЧНОЙ ВЫБОР МЕТКИ СЪЁМНОЙ КВАРТИРЫ НА КАРТЕ OSM (САМАРКАНД) + ПРАВКА ЗАГОЛОВКА ХОЗЯИНА ----------
  const SAMARKAND_CENTER = [39.6542, 66.9597];
  const LOCATION_PIN_ICON_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11a3 3 0 1 0 6 0a3 3 0 0 0 -6 0"/><path d="M17.657 16.657l-4.243 4.243a2 2 0 0 1 -2.827 0l-4.244 -4.243a8 8 0 1 1 11.314 0z"/></svg>`;

  let _rentPickerLeafletMap = null;
  let _rentPickerMarker = null;
  let _rentPickerDraft = null;
  let _rentPickerTargetInput = null;
  let _rentPickerAddressInput = null;
  let _pendingPickedRentCoords = null;
  let _leafletLoaderPromise = null;

  function parseCoordsFromLocationString(raw) {
    const s = String(raw || "").trim();
    if (!s) return null;

    // 1. Yandex Maps ll=lon,lat или pt=lon,lat (в Узбекистане долгота 56..74, широта 37..46)
    const yandexM = s.match(/[?&](?:ll|pt)=(-?\d+\.\d+)(?:%2C|,)(-?\d+\.\d+)/i);
    if (yandexM) {
      const a = parseFloat(yandexM[1]);
      const b = parseFloat(yandexM[2]);
      if (!isNaN(a) && !isNaN(b)) {
        if (a > 50 && b < 50) return { lat: b, lng: a };
        return { lat: a, lng: b };
      }
    }

    // 2. OpenStreetMap mlat=...&mlon=...
    const osmM = s.match(/mlat=(-?\d+\.\d+).*?mlon=(-?\d+\.\d+)/i);
    if (osmM) {
      const lat = parseFloat(osmM[1]);
      const lng = parseFloat(osmM[2]);
      if (!isNaN(lat) && !isNaN(lng)) return { lat, lng };
    }

    // 3. Google Maps ?q=lat,lng, /@lat,lng, !3dLAT!4dLNG или просто "lat, lng"
    const d34 = s.match(/!3d(-?\d+\.\d+)!4d(-?\d+\.\d+)/);
    if (d34) {
      const lat = parseFloat(d34[1]);
      const lng = parseFloat(d34[2]);
      if (!isNaN(lat) && !isNaN(lng)) return { lat, lng };
    }
    const pairM = s.match(/(-?\d{1,2}\.\d{3,})\s*[,; ]\s*(-?\d{1,3}\.\d{3,})/);
    if (pairM) {
      const a = parseFloat(pairM[1]);
      const b = parseFloat(pairM[2]);
      if (!isNaN(a) && !isNaN(b) && Math.abs(a) <= 90 && Math.abs(b) <= 180) {
        if (a > 50 && b < 50) return { lat: b, lng: a };
        return { lat: a, lng: b };
      }
    }
    return null;
  }

  function ensureLeafletAvailable() {
    if (typeof window.L !== "undefined" && typeof window.L.map === "function") {
      return Promise.resolve(window.L);
    }
    if (_leafletLoaderPromise) return _leafletLoaderPromise;
    _leafletLoaderPromise = new Promise((resolve, reject) => {
      if (!document.querySelector('link[href*="leaflet"]')) {
        const lnk = document.createElement("link");
        lnk.rel = "stylesheet";
        lnk.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
        document.head.appendChild(lnk);
      }
      const sc = document.createElement("script");
      sc.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
      sc.onload = () => (window.L ? resolve(window.L) : reject(new Error("Leaflet init failed")));
      sc.onerror = () => reject(new Error("Leaflet CDN load error"));
      document.head.appendChild(sc);
    });
    return _leafletLoaderPromise;
  }

  function getActiveStudentModalRoot() {
    const editIdEl = document.getElementById("editStudentId");
    if (editIdEl) {
      const m = editIdEl.closest(".modal-backdrop, .modal-box");
      if (m) return m;
    }
    return document.querySelector(".modal-backdrop:not(.hidden) .modal-box");
  }

  function findRentLocationInputInModal(modalRoot) {
    if (!modalRoot) return null;
    const inputs = Array.from(modalRoot.querySelectorAll("input"));
    // 1. По характерному placeholder (https://maps.google.com/...)
    for (const inp of inputs) {
      const ph = String(inp.getAttribute("placeholder") || "").toLowerCase();
      if (ph.includes("maps.google") || ph.includes("yandex") || ph.includes("https://maps")) {
        return inp;
      }
    }
    // 2. По подписи соседнего label
    for (const inp of inputs) {
      const fieldBox = inp.closest(".form-group, .field-group, div");
      const lbl = fieldBox ? fieldBox.querySelector("label") : null;
      const lTxt = lbl ? String(lbl.textContent || "").toLowerCase() : "";
      if (/xaritadagi|на карте|google\s*\/\s*yandex|ссылка.*локац|lokatsiya/i.test(lTxt)) {
        return inp;
      }
    }
    // 3. По ID / name
    for (const inp of inputs) {
      const idName = `${inp.id || ""} ${inp.name || ""}`;
      const itype = String(inp.getAttribute("type") || inp.type || "text").toLowerCase();
      if ((itype === "text" || itype === "url") && /mapUrl|rentMap|locationUrl|geoUrl|mapLink/i.test(idName)) {
        return inp;
      }
    }
    return null;
  }

  function findRentAddressInputInModal(modalRoot, locInput) {
    if (!modalRoot) return null;
    const inputs = Array.from(modalRoot.querySelectorAll("input"));
    for (const inp of inputs) {
      if (inp === locInput) continue;
      const ph = String(inp.getAttribute("placeholder") || "").toLowerCase();
      if (ph.includes("samarqand") || ph.includes("köçasi") || ph.includes("ko'chasi") || ph.includes("улиц")) {
        return inp;
      }
    }
    for (const inp of inputs) {
      if (inp === locInput) continue;
      const fieldBox = inp.closest(".form-group, .field-group, div");
      const lbl = fieldBox ? fieldBox.querySelector("label") : null;
      const lTxt = lbl ? String(lbl.textContent || "").toLowerCase() : "";
      if (/ijara\s+xonadon\s+manzili|адрес\s+(?:съёмн|съемн|прожив)/i.test(lTxt)) {
        return inp;
      }
    }
    return null;
  }

  function syncRentMapPickButtonState(locInput, btn) {
    if (!locInput || !btn) return;
    const hasC = Boolean(parseCoordsFromLocationString(locInput.value));
    btn.classList.toggle("has-coords", hasC);
  }

  window.patchStudentHousingModalUi = function() {
    const modalRoot = getActiveStudentModalRoot();
    if (!modalRoot) return;

    // 1. Убираем слово «паспорт» / «pasport» из заголовка поля информации о хозяине жилья
    modalRoot.querySelectorAll("label, .field-label, .form-label, span, div").forEach(el => {
      if (el.children.length > 0) return;
      const txt = String(el.textContent || "");
      if (!txt) return;
      if (/(?:uy\s+egasi|хозяин|арендодател)/i.test(txt) && /(?:pasport|паспорт)/i.test(txt)) {
        const cleaned = txt
          .replace(/\s*,\s*(?:pasport|паспорт)\b/gi, "")
          .replace(/\b(?:pasport|паспорт)\s*,\s*/gi, "")
          .replace(/\s*\(\s*\)/g, "");
        if (cleaned !== txt) {
          el.textContent = cleaned;
        }
      }
    });

    // 2. Добавляем кнопку ручного выбора метки на карте правее поля ссылки локации
    const locInput = findRentLocationInputInModal(modalRoot);
    if (!locInput) return;

    const btnTip = t("Выбрать точку на карте (Самарканд)", "Xaritadan nuqtani tanlaş (Samarqand)");
    let btn = document.getElementById("stRentMapPickBtn");
    if (locInput.dataset.mapPickReady === "1" && btn && locInput.parentElement && locInput.parentElement.contains(btn)) {
      btn.setAttribute(btn.hasAttribute("data-smart-title") ? "data-smart-title" : "title", btnTip);
      syncRentMapPickButtonState(locInput, btn);
      return;
    }

    locInput.dataset.mapPickReady = "1";
    const row = document.createElement("div");
    row.className = "rent-map-input-row";
    locInput.parentNode.insertBefore(row, locInput);
    row.appendChild(locInput);

    btn = document.createElement("button");
    btn.type = "button";
    btn.id = "stRentMapPickBtn";
    btn.className = "rent-map-pick-btn";
    btn.setAttribute("title", btnTip);
    btn.setAttribute("aria-label", btnTip);
    btn.innerHTML = LOCATION_PIN_ICON_SVG;
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      const addrInp = findRentAddressInputInModal(modalRoot, locInput);
      openRentMapPickerModal(locInput, addrInp);
    });
    row.appendChild(btn);

    locInput.addEventListener("input", () => syncRentMapPickButtonState(locInput, btn));
    locInput.addEventListener("change", () => syncRentMapPickButtonState(locInput, btn));
    syncRentMapPickButtonState(locInput, btn);
  };

  function createRentPickerPinIcon(L) {
    return L.divIcon({
      className: "rmp-custom-pin",
      html: `<svg xmlns="http://www.w3.org/2000/svg" width="38" height="38" viewBox="0 0 24 24" fill="#ff6b3d" stroke="#ffffff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" style="filter:drop-shadow(0 4px 10px rgba(15,23,42,0.38));"><path d="M12 2c-4.4 0 -8 3.4 -8 7.8c0 5.4 6.5 11.1 7.3 11.8a1.1 1.1 0 0 0 1.4 0c.8 -.7 7.3 -6.4 7.3 -11.8c0 -4.4 -3.6 -7.8 -8 -7.8z"/><circle cx="12" cy="9.8" r="2.7" fill="#ffffff" stroke="none"/></svg>`,
      iconSize: [38, 38],
      iconAnchor: [19, 36]
    });
  }

  function showRentMapConfirmOverlay(lat, lng) {
    const overlay = document.getElementById("rentMapConfirmOverlay");
    const coordsEl = document.getElementById("rmpConfirmCoords");
    const addrEl = document.getElementById("rmpConfirmAddr");
    const fillAddrWrap = document.getElementById("rmpFillAddrWrap");
    const fillAddrCb = document.getElementById("rmpFillAddrCb");
    if (!overlay || !coordsEl || !addrEl) return;

    const latStr = Number(lat).toFixed(6);
    const lngStr = Number(lng).toFixed(6);
    _rentPickerDraft = { lat: Number(latStr), lng: Number(lngStr), latStr, lngStr, address: "" };

    coordsEl.textContent = `${latStr}, ${lngStr}`;
    addrEl.innerHTML = `${t("Определение адреса в Самарканде...", "Samarqanddagi manzil aniqlanmoqda...")}`;

    const addrInputEmpty = !_rentPickerAddressInput || !String(_rentPickerAddressInput.value || "").trim();
    if (fillAddrWrap && fillAddrCb) {
      fillAddrWrap.classList.add("hidden");
      fillAddrCb.checked = addrInputEmpty;
    }

    overlay.classList.remove("hidden");

    // Фоновый reverse-geocoding через OpenStreetMap Nominatim (не блокирует нажатие ОК)
    const token = Date.now();
    overlay.dataset.geoToken = String(token);
    const langParam = currentLang === "oz" ? "uz,ru" : "ru,uz";
    fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${encodeURIComponent(latStr)}&lon=${encodeURIComponent(lngStr)}&zoom=18&addressdetails=1&accept-language=${langParam}`)
      .then(r => (r.ok ? r.json() : null))
      .then(data => {
        if (overlay.dataset.geoToken !== String(token)) return;
        if (data && (data.address || data.display_name)) {
          const a = data.address || {};
          const parts = [
            a.city || a.town || a.village || t("г. Самарканд", "Samarqand ş."),
            a.suburb || a.neighbourhood || a.quarter || "",
            a.road || a.pedestrian || a.residential || "",
            a.house_number || ""
          ].filter(Boolean);
          const niceAddr = parts.length >= 2 ? parts.join(", ") : String(data.display_name || "").split(",").slice(0, 3).join(", ").trim();
          if (_rentPickerDraft) _rentPickerDraft.address = niceAddr;
          addrEl.innerHTML = `<strong>${t("Адрес", "Manzil")}:</strong> ${escapeHtmlFast(niceAddr)}`;
          if (fillAddrWrap && _rentPickerAddressInput && niceAddr) {
            fillAddrWrap.classList.remove("hidden");
          }
        } else {
          addrEl.textContent = t("Точка на карте Самарканда выбрана. Нажмите «ОК» для сохранения.", "Samarqand xaritasida nuqta tanlandi. Saqlaş uçun «OK» tugmasini bosing.");
        }
      })
      .catch(() => {
        if (overlay.dataset.geoToken !== String(token)) return;
        addrEl.textContent = t("Точка на карте Самарканда выбрана. Нажмите «ОК» для сохранения.", "Samarqand xaritasida nuqta tanlandi. Saqlaş uçun «OK» tugmasini bosing.");
      });
  }

  window.cancelRentMapConfirmOverlay = function() {
    const overlay = document.getElementById("rentMapConfirmOverlay");
    if (overlay) overlay.classList.add("hidden");
  };

  window.confirmRentMapLocationSelection = function() {
    if (!_rentPickerDraft) return;
    const { lat, lng, latStr, lngStr, address } = _rentPickerDraft;
    const mapUrl = `https://maps.google.com/?q=${latStr},${lngStr}`;

    if (_rentPickerTargetInput) {
      _rentPickerTargetInput.value = mapUrl;
      _rentPickerTargetInput.dispatchEvent(new Event("input", { bubbles: true }));
      _rentPickerTargetInput.dispatchEvent(new Event("change", { bubbles: true }));
      const pickBtn = document.getElementById("stRentMapPickBtn");
      syncRentMapPickButtonState(_rentPickerTargetInput, pickBtn);
    }

    const fillAddrCb = document.getElementById("rmpFillAddrCb");
    if (fillAddrCb && fillAddrCb.checked && address && _rentPickerAddressInput) {
      _rentPickerAddressInput.value = address;
      _rentPickerAddressInput.dispatchEvent(new Event("input", { bubbles: true }));
      _rentPickerAddressInput.dispatchEvent(new Event("change", { bubbles: true }));
    }

    _pendingPickedRentCoords = { lat, lng, url: mapUrl, address: address || "" };
    closeModal("rentMapPickerModal");
    showToast(`${t("Локация добавлена в карточку", "Lokatsiya kartoçkaga qöşildi")} (${latStr}, ${lngStr})`);
  };

  async function searchSamarkandPlaceOnPicker() {
    const qInp = document.getElementById("rmpSearchInput");
    const q = String(qInp ? qInp.value : "").trim();
    if (!q || !_rentPickerLeafletMap) return;
    showToast(t("Поиск на карте Самарканда...", "Samarqand xaritasidan qidirilmoqda..."));
    try {
      const url = `https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&viewbox=66.75,39.78,67.18,39.52&bounded=1&q=${encodeURIComponent(`${q}, Samarkand, Uzbekistan`)}`;
      const res = await fetch(url);
      const arr = res.ok ? await res.json() : [];
      if (Array.isArray(arr) && arr.length > 0) {
        const lat = parseFloat(arr[0].lat);
        const lng = parseFloat(arr[0].lon);
        if (!isNaN(lat) && !isNaN(lng)) {
          _rentPickerLeafletMap.setView([lat, lng], 16);
          placeRentPickerMarker(lat, lng, true);
          return;
        }
      }
      showToast(t("Место в Самарканде не найдено — укажите точку кликом", "Samarqandda joy topilmadi — nuqtani xaritadan bosib tanlang"), { type: "warning" });
    } catch (_) {
      showToast(t("Не удалось выполнить поиск, выберите точку на карте кликом", "Qidirib bölmadi, nuqtani xaritadan bosib tanlang"), { type: "warning" });
    }
  }

  function locateUserOnRentPicker() {
    if (!navigator.geolocation) {
      showToast(t("Геолокация не поддерживается браузером", "Brauzer geolokatsiyani qöllab-quvvatlamaydi"), { type: "warning" });
      return;
    }
    showToast(t("Определение вашего местоположения...", "Joylashuvingiz aniqlanmoqda..."));
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = pos.coords.latitude;
        const lng = pos.coords.longitude;
        if (_rentPickerLeafletMap) {
          _rentPickerLeafletMap.setView([lat, lng], 17);
          placeRentPickerMarker(lat, lng, true);
        }
      },
      () => {
        showToast(t("Не удалось получить GPS-координаты", "GPS koordinatalarini olib bölmadi"), { type: "warning" });
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  }

  function placeRentPickerMarker(lat, lng, openConfirm = true) {
    if (!_rentPickerLeafletMap || typeof window.L === "undefined") return;
    const L = window.L;
    if (_rentPickerMarker) {
      _rentPickerMarker.setLatLng([lat, lng]);
    } else {
      _rentPickerMarker = L.marker([lat, lng], {
        draggable: true,
        icon: createRentPickerPinIcon(L)
      }).addTo(_rentPickerLeafletMap);
      _rentPickerMarker.on("dragend", () => {
        const ll = _rentPickerMarker.getLatLng();
        showRentMapConfirmOverlay(ll.lat, ll.lng);
      });
    }
    if (openConfirm) {
      showRentMapConfirmOverlay(lat, lng);
    }
  }

  window.openRentMapPickerModal = async function(targetLocInput, targetAddrInput) {
    _rentPickerTargetInput = targetLocInput || findRentLocationInputInModal(getActiveStudentModalRoot());
    _rentPickerAddressInput = targetAddrInput || findRentAddressInputInModal(getActiveStudentModalRoot(), _rentPickerTargetInput);

    let modal = document.getElementById("rentMapPickerModal");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "rentMapPickerModal";
      modal.className = "modal-backdrop hidden";
      modal.addEventListener("click", () => closeModal("rentMapPickerModal"));
      document.body.appendChild(modal);
    }

    modal.innerHTML = `
      <div class="modal-box lg" onclick="event.stopPropagation()">
        <div class="modal-head">
          <div>
            <h3 class="modal-title">${t("Указать локацию на карте — Самарканд", "Xaritada lokatsiyani belgilaş — Samarqand")}</h3>
            <div class="st-meta">${t("OpenStreetMap • Кликните по дому или квартире, где проживает студент", "OpenStreetMap • Talaba yaşaydigan uy ustiga bosing")}</div>
          </div>
          <button type="button" class="icon-circle-btn sm" onclick="closeModal('rentMapPickerModal')">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6l-12 12"/><path d="M6 6l12 12"/></svg>
          </button>
        </div>
        <div class="modal-body">
          <div class="rmp-toolbar">
            <div class="rmp-search-wrap">
              <input type="text" id="rmpSearchInput" class="eh-text-input" style="height:38px;" placeholder="${t("Поиск улицы, МФЙ или ориентира в Самарканде...", "Samarqanddagi köça, MFY yoki möljalni qidiriş...")}" />
              <button type="button" class="btn-export sm" style="height:38px;" id="rmpSearchBtn">${t("Найти", "Topiş")}</button>
            </div>
            <button type="button" class="btn-export sm" style="height:38px;" id="rmpGpsBtn" title="${t("Определить текущее местоположение", "Joriy joylaşuvni aniqlash")}">
              <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 12m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"/><path d="M12 12m-8 0a8 8 0 1 0 16 0a8 8 0 1 0 -16 0"/><path d="M12 2l0 2"/><path d="M12 20l0 2"/><path d="M20 12l2 0"/><path d="M2 12l2 0"/></svg>
              <span>${t("Моё место", "Mening joyim")}</span>
            </button>
          </div>

          <div class="rmp-map-stage">
            <div class="rmp-hint-pill">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M9 11a3 3 0 1 0 6 0a3 3 0 0 0 -6 0"/><path d="M17.657 16.657l-4.243 4.243a2 2 0 0 1 -2.827 0l-4.244 -4.243a8 8 0 1 1 11.314 0z"/></svg>
              <span>${t("Нажмите на нужную точку на карте Самарканда", "Samarqand xaritasidan kerakli nuqtani bosing")}</span>
            </div>
            <div id="rentOsmMapCanvas"></div>

            <div class="rmp-confirm-overlay hidden" id="rentMapConfirmOverlay" onclick="event.stopPropagation()">
              <div class="rmp-confirm-card">
                <div class="rmp-confirm-head">
                  <div class="rmp-confirm-ico">${LOCATION_PIN_ICON_SVG}</div>
                  <div>
                    <h4 class="rmp-confirm-title">${t("Подтвердить локацию?", "Lokatsiyani tasdiqlaysizmi?")}</h4>
                    <div class="st-meta">${t("Координаты будут сохранены в карточке студента и появятся на карте съёмного жилья", "Koordinatalar talaba kartoçkasiga kiritiladi va ijara xaritasida körinadi")}</div>
                  </div>
                </div>
                <div class="rmp-confirm-coords" id="rmpConfirmCoords">—</div>
                <div class="rmp-confirm-addr" id="rmpConfirmAddr">—</div>
                <label class="rmp-confirm-check hidden" id="rmpFillAddrWrap">
                  <input type="checkbox" id="rmpFillAddrCb" />
                  <span>${t("Также подставить адрес в поле адреса квартиры", "Manzilni ijara xonadon manzili maydoniga ham yozish")}</span>
                </label>
                <div class="rmp-confirm-actions">
                  <button type="button" class="btn-export sm" onclick="cancelRentMapConfirmOverlay()">${t("Отмена", "Bekor qiliş")}</button>
                  <button type="button" class="btn-orange sm" onclick="confirmRentMapLocationSelection()">OK</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;

    modal.classList.remove("hidden");

    const sBtn = document.getElementById("rmpSearchBtn");
    const sInp = document.getElementById("rmpSearchInput");
    const gBtn = document.getElementById("rmpGpsBtn");
    if (sBtn) sBtn.onclick = searchSamarkandPlaceOnPicker;
    if (sInp) {
      sInp.addEventListener("keydown", (e) => {
        if (e.key === "Enter") { e.preventDefault(); searchSamarkandPlaceOnPicker(); }
      });
    }
    if (gBtn) gBtn.onclick = locateUserOnRentPicker;

    try {
      const L = await ensureLeafletAvailable();
      if (_rentPickerLeafletMap) {
        try { _rentPickerLeafletMap.remove(); } catch (_) {}
        _rentPickerLeafletMap = null;
        _rentPickerMarker = null;
      }

      const existingCoords = _rentPickerTargetInput ? parseCoordsFromLocationString(_rentPickerTargetInput.value) : null;
      const initCenter = existingCoords ? [existingCoords.lat, existingCoords.lng] : SAMARKAND_CENTER;
      const initZoom = existingCoords ? 16 : 13;

      _rentPickerLeafletMap = L.map("rentOsmMapCanvas", {
        center: initCenter,
        zoom: initZoom,
        zoomControl: true
      });

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution: "&copy; OpenStreetMap"
      }).addTo(_rentPickerLeafletMap);

      if (existingCoords) {
        placeRentPickerMarker(existingCoords.lat, existingCoords.lng, false);
      }

      _rentPickerLeafletMap.on("click", (ev) => {
        if (!ev || !ev.latlng) return;
        placeRentPickerMarker(ev.latlng.lat, ev.latlng.lng, true);
      });

      setTimeout(() => {
        if (_rentPickerLeafletMap) _rentPickerLeafletMap.invalidateSize();
      }, 120);
    } catch (err) {
      console.error("OSM Map Picker init error:", err);
      showToast(t("Не удалось загрузить карту OpenStreetMap", "OpenStreetMap xaritasini yuklab bölmadi"), { type: "error" });
    }
  };

  // Определяем, в какие поля app.js сохраняет ссылку на карту и координаты у студентов на аренде
  function syncPickedRentCoordsToStudentRecord(studentObj, picked) {
    if (!studentObj || !picked) return false;
    let changed = false;

    // 1. Определяем используемые ключи URL-локации по существующим записям в базе
    const candidateUrlKeys = ["mapUrl", "rentMapUrl", "locationUrl", "geoUrl", "mapsUrl", "mapLink"];
    const detectedKeys = new Set();
    (appState.students || []).forEach(s => {
      if (!s) return;
      candidateUrlKeys.forEach(k => {
        if (typeof s[k] === "string" && s[k].trim()) detectedKeys.add(k);
      });
    });

    // Проверяем, записал ли app.js уже ссылку из поля input в какой-то из ключей этого студента
    const alreadyHasUrl = Object.values(studentObj).some(v => typeof v === "string" && v.includes(String(picked.lat).slice(0, 6)) && v.includes(String(picked.lng).slice(0, 6)));
    if (!alreadyHasUrl) {
      if (detectedKeys.size > 0) {
        detectedKeys.forEach(k => {
          if (studentObj[k] !== picked.url) {
            studentObj[k] = picked.url;
            changed = true;
          }
        });
      } else {
        studentObj.mapUrl = picked.url;
        changed = true;
      }
    }

    // 2. Дублируем числовые координаты lat/lng (если карта app.js читает их напрямую)
    if (studentObj.lat !== picked.lat || studentObj.lng !== picked.lng) {
      studentObj.lat = picked.lat;
      studentObj.lng = picked.lng;
      changed = true;
    }

    return changed;
  }

  // Хук на openStudentModal: сбрасываем черновик координат и сразу патчим UI модалки
  const _v20OpenStudentModal = window.openStudentModal;
  if (typeof _v20OpenStudentModal === "function") {
    window.openStudentModal = function() {
      _pendingPickedRentCoords = null;
      const res = _v20OpenStudentModal.apply(this, arguments);
      setTimeout(() => patchStudentHousingModalUi(), 20);
      return res;
    };
  }

  // Хук на saveStudent: гарантируем сохранение выбранных на OSM координат и появление метки на карте «Съёмное жильё»
  const _v20SaveStudent = window.saveStudent;
  if (typeof _v20SaveStudent === "function") {
    window.saveStudent = function() {
      const editId = document.getElementById("editStudentId")?.value || "";
      const beforeIds = new Set((appState.students || []).map(s => s && s.id).filter(Boolean));
      const locInp = findRentLocationInputInModal(getActiveStudentModalRoot());
      const rawLocVal = locInp ? String(locInp.value || "").trim() : "";
      const parsedFromInp = parseCoordsFromLocationString(rawLocVal);
      const effectiveCoords = _pendingPickedRentCoords || (parsedFromInp ? {
        lat: Number(parsedFromInp.lat.toFixed(6)),
        lng: Number(parsedFromInp.lng.toFixed(6)),
        url: rawLocVal
      } : null);

      const res = _v20SaveStudent.apply(this, arguments);

      if (effectiveCoords) {
        let savedSt = editId ? (appState.students || []).find(s => s && s.id === editId) : null;
        if (!savedSt) {
          savedSt = (appState.students || []).find(s => s && s.id && !beforeIds.has(s.id)) || null;
        }
        if (savedSt && savedSt.housingType === "rent") {
          const didPatch = syncPickedRentCoordsToStudentRecord(savedSt, effectiveCoords);
          if (didPatch) {
            saveState();
            if (savedSt.tutorId && typeof syncSpecificTutorFolder === "function") {
              syncSpecificTutorFolder(savedSt.tutorId);
            }
          }
        }
        _pendingPickedRentCoords = null;
      }
      return res;
    };
  }

  // Хук на renderDashboard для кнопки Executive One-Pager
  const _v20RenderDashboard = window.renderDashboard;
  if (typeof _v20RenderDashboard === "function") {
    window.renderDashboard = function() {
      const res = _v20RenderDashboard.apply(this, arguments);
      injectExecutiveOnePagerButton();
      return res;
    };
  }

// ---------- 40. КОНСТРУКТОР «СРОЧНЫХ ТАБЛИЦ» (ВЫБОР СТОЛБЦОВ + DRAG-AND-DROP + ПРЕСЕТЫ + XLSX / DOCX) ----------
  const UTB_PRESETS_KEY = "mytutors_urgent_table_presets_v1";

  function getUtbStudentContractDebt(s) {
    if (!s || !s.id) return { amount: 0, paidPct: null, debtPct: null };
    const monRec = (appState.monitoring || []).find(m => {
      if (!m || m.status !== "active" || m.studentId !== s.id) return false;
      if (typeof getMonitoringEffectiveDebtState === "function") {
        const ds = getMonitoringEffectiveDebtState(m);
        return ds.hasDebtRecord && ds.amount > 0;
      }
      return m.category === "Долг по контракту" && Number(m.debtAmount) > 0;
    });
    if (!monRec) return { amount: 0, paidPct: null, debtPct: null };
    const amt = typeof getMonitoringEffectiveDebtState === "function"
      ? getMonitoringEffectiveDebtState(monRec).amount
      : (Number(monRec.debtAmount) || 0);
    const metrics = typeof getStudentContractDebtMetrics === "function"
      ? getStudentContractDebtMetrics(s, amt)
      : null;
    return {
      amount: amt,
      paidPct: metrics ? metrics.paidPct : null,
      debtPct: metrics ? metrics.debtPct : null
    };
  }

  function formatUtbDate(iso) {
    if (!iso) return "";
    if (typeof formatIsoToDDMMYYYY === "function") {
      try { return formatIsoToDDMMYYYY(iso); } catch (_) {}
    }
    const m = String(iso).match(/^(\d{4})-(\d{2})-(\d{2})/);
    return m ? `${m[3]}.${m[2]}.${m[1]}` : String(iso);
  }

  function formatUtbAmount(val) {
    const clean = String(val === undefined || val === null ? "" : val).replace(/\D/g, "");
    if (!clean) return "";
    return clean.replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  }

  function getUtbStudentLangs(s) {
    if (typeof getStudentLanguages === "function") return getStudentLanguages(s);
    return getStudentLanguagesListSafe(s, null);
  }

  function getUtbForeignPassportInfo(s) {
    if (typeof getStudentForeignPassportStatus === "function") {
      return getStudentForeignPassportStatus(s);
    }
    const num = String((s && s.foreignPassport) || "").trim();
    const exp = String((s && s.foreignPassportExpiry) || "").trim();
    if (!num) return { hasPassport: false, isValid: false, isExpired: false, isExpiringSoon: false };
    if (!exp) return { hasPassport: true, isValid: true, isExpired: false, isExpiringSoon: false };
    const ms = new Date(`${exp}T23:59:59`).getTime();
    const days = isNaN(ms) ? 999 : Math.floor((ms - Date.now()) / 86400000);
    return { hasPassport: true, isValid: days >= 0, isExpired: days < 0, isExpiringSoon: days >= 0 && days <= 180 };
  }

  const UTB_COLUMNS_CATALOG = [
    { key: "num", weight: 5, ru: "№", oz: "№", get: (_s, i) => String(i + 1) },
    { key: "name", weight: 22, ru: "Ф.И.О. студента", oz: "Talaba F.I.Ş.", get: (s) => s.name || "" },
    { key: "group", weight: 10, ru: "Группа", oz: "Guruh", get: (s) => s.group || "" },
    { key: "course", weight: 7, ru: "Курс", oz: "Kurs", get: (s) => s.course ? String(s.course) : "" },
    { key: "gender", weight: 7, ru: "Пол", oz: "Jinsi", get: (s) => typeof formatGenderShort === "function" ? formatGenderShort(s.gender) : (s.gender || "") },
    { key: "birthDate", weight: 11, ru: "Дата рождения", oz: "Tuğilgan sana", get: (s) => formatUtbDate(s.birthDate) },
    { key: "phone", weight: 14, ru: "Телефон", oz: "Telefon", get: (s) => s.phone || "" },
    { key: "tutor", weight: 14, ru: "Тютор", oz: "Tyutor", get: (s) => { const u = (appState.users || []).find(x => x.id === s.tutorId); return u ? u.name : ""; } },
    { key: "studyForm", weight: 13, ru: "Форма обучения", oz: "Ta’lim şakli", get: (s) => getLabelFromDict(STUDY_FORMS, s.studyForm || "contract") },
    { key: "contractAmount", weight: 13, ru: "Сумма контракта", oz: "Kontrakt summasi", get: (s) => { const sf = s.studyForm || "contract"; return (sf === "contract" || sf === "half_grant") ? formatUtbAmount(s.contractAmount) : ""; } },
    { key: "contractDebt", weight: 13, ru: "Долг по контракту", oz: "Kontrakt qarzi", get: (s) => { const d = getUtbStudentContractDebt(s); return d.amount > 0 ? formatUtbAmount(d.amount) : ""; } },
    { key: "contractPaidPct", weight: 10, ru: "Оплачено (%)", oz: "Tölangan (%)", get: (s) => { const d = getUtbStudentContractDebt(s); return d.paidPct !== null ? `${d.paidPct}%` : ""; } },
    { key: "passport", weight: 12, ru: "ID паспорт", oz: "Pasport ID", get: (s) => s.passport || "" },
    { key: "passportExpiry", weight: 11, ru: "Срок ID паспорта", oz: "Pasport ID muddati", get: (s) => formatUtbDate(s.passportExpiry) },
    { key: "foreignPassport", weight: 13, ru: "Выездной паспорт", oz: "Xorijga çiqiş pasporti", get: (s) => s.foreignPassport || "" },
    { key: "foreignPassportExpiry", weight: 12, ru: "Срок выездного", oz: "Xorijga çiqiş muddati", get: (s) => formatUtbDate(s.foreignPassportExpiry) },
    { key: "pinfl", weight: 14, ru: "ПИНФЛ (JŞŞIR)", oz: "JŞŞIR (PINFL)", get: (s) => s.pinfl || "" },
    { key: "hemisId", weight: 12, ru: "HEMIS ID", oz: "HEMIS ID", get: (s) => s.hemisId || "" },
    { key: "region", weight: 15, ru: "Регион / Страна", oz: "Hudud / Davlat", get: (s) => s.region || "" },
    { key: "homeAddress", weight: 20, ru: "Адрес по прописке", oz: "Doimiy manzil (propiska)", get: (s) => s.homeAddress || "" },
    { key: "housingType", weight: 12, ru: "Тип жилья", oz: "Turar joy turi", get: (s) => s.housingType === "dorm" ? t("Общежитие", "Yotoqxona") : (s.housingType === "rent" ? t("Съёмная кв.", "Ijara xonadon") : (s.housingType === "relatives" ? t("У родственников", "Qarindoşinikida") : t("Свой дом", "Öz uyi"))) },
    { key: "housingLoc", weight: 18, ru: "Комната / Адрес", oz: "Xona / Manzil", get: (s) => s.housingType === "dorm" ? (s.room ? `${t("Комн.", "Xona")} ${s.room}` : "") : (s.address || "") },
    { key: "landlord", weight: 16, ru: "Владелец / Родственник", oz: "Uy egasi / Qarindoş", get: (s) => s.housingType === "rent" ? (s.landlord || "") : (s.housingType === "relatives" ? (s.relativeHost || "") : "") },
    { key: "social", weight: 16, ru: "Социальный реестр", oz: "Ijtimoiy reestr", get: (s) => Array.isArray(s.social) && s.social.length ? s.social.map(c => getLabelFromDict(SOCIAL_CATEGORIES, c)).join(", ") : "" },
    { key: "volunteer", weight: 16, ru: "Волонтёрство", oz: "Volontyorlik", get: (s) => typeof getStudentVolunteers === "function" ? getStudentVolunteers(s).map(v => getLabelFromDict(VOLUNTEER_DIRECTIONS, v)).join(", ") : "" },
    { key: "languages", weight: 14, ru: "Языки", oz: "Tillar", get: (s) => getUtbStudentLangs(s).map(l => typeof VOLUNTEER_LANGUAGES !== "undefined" ? getLabelFromDict(VOLUNTEER_LANGUAGES, l) : l).join(", ") },
    { key: "employment", weight: 16, ru: "Трудоустройство", oz: "Bandlik / Iş joyi", get: (s) => s.employed ? `${t("Работает", "Işlaydi")}${s.empOrg ? ` (${s.empOrg})` : ""}` : t("Не работает", "Işlamaydi") },
    { key: "marital", weight: 12, ru: "Семейный статус", oz: "Oilaviy holati", get: (s) => s.maritalStatus === "married" ? t("Семейный(ая)", "Oilali") : (s.maritalStatus === "divorced" ? t("Разведён(а)", "Ajraşgan") : t("Не женат / Не замужем", "Turmuş qurmagan")) },
    { key: "parents", weight: 20, ru: "Контакты родителей", oz: "Ota-ona kontaktlari", get: (s) => Array.isArray(s.family) ? s.family.filter(m => m && (m.name || m.phone)).map(m => `${m.relation === "Другое..." ? (m.customRelation || "") : getLabelFromDict(RELATIVE_TYPES, m.relation)}: ${m.name || ""} ${m.phone || ""}`.trim()).join("; ") : "" },
    { key: "monitoring", weight: 15, ru: "Учёт в мониторинге", oz: "Monitoring hisobi", get: (s) => {
      const p = [];
      if ((appState.monitoring || []).some(m => m.studentId === s.id && m.status === "active")) p.push(t("Тютор", "Tyutor"));
      if ((appState.psychLogs || []).some(x => x.studentId === s.id && x.status !== "archived")) p.push(t("Психолог", "Psixolog"));
      if ((appState.preventiveLogs || []).some(x => x.studentId === s.id && x.status !== "archived")) p.push(t("Инспектор", "Inspektor"));
      return p.join(", ");
    }},
    { key: "roles", weight: 11, ru: "Староста / Qalqon", oz: "Sardor / Qalqon", get: (s) => [s.isLeader ? t("Староста", "Sardor") : "", s.isQalqon ? "Qalqon" : ""].filter(Boolean).join(", ") }
  ];

  const UTB_BUILTIN_PRESETS = [
    {
      id: "builtin_mobility",
      builtin: true,
      ru: "Запрос Минвуза — мобильность",
      oz: "Vazirlik — xorijga çiqiş",
      titleRu: "Список студентов для академической мобильности",
      titleOz: "Akademik mobillik uçun talabalar röyxati",
      columns: ["num", "name", "group", "course", "foreignPassport", "foreignPassportExpiry", "languages", "phone"],
      orientation: "landscape",
      filters: { foreignPassport: "valid" }
    },
    {
      id: "builtin_contracts",
      builtin: true,
      ru: "Сводка по контрактам",
      oz: "Kontraktlar hisoboti",
      titleRu: "Сводка по оплате контрактов студентов",
      titleOz: "Talabalar kontrakt tölovi böyiça hisobot",
      columns: ["num", "name", "group", "course", "studyForm", "contractAmount", "contractDebt", "contractPaidPct", "phone", "tutor"],
      orientation: "landscape",
      filters: {}
    },
    {
      id: "builtin_med",
      builtin: true,
      ru: "Список для медпункта / деканата",
      oz: "Tibbiyot / Dekanat röyxati",
      titleRu: "Список студентов (медпункт / деканат)",
      titleOz: "Talabalar röyxati (tibbiyot / dekanat)",
      columns: ["num", "name", "birthDate", "gender", "group", "course", "pinfl", "housingLoc", "phone", "parents"],
      orientation: "landscape",
      filters: {}
    },
    {
      id: "builtin_housing_contacts",
      builtin: true,
      ru: "Контакты и жильё",
      oz: "Kontaktlar va turar joy",
      titleRu: "Контакты и проживание студентов",
      titleOz: "Talabalarning kontaktlari va turar joyi",
      columns: ["num", "name", "group", "phone", "housingType", "housingLoc", "landlord", "region", "tutor"],
      orientation: "landscape",
      filters: {}
    }
  ];

  const utbState = {
    source: "filtered", // "filtered" | "selected" | "all"
    columns: ["num", "name", "group", "course", "foreignPassport", "phone"],
    docTitle: "",
    orientation: "auto", // "auto" | "portrait" | "landscape"
    activePresetId: "",
    fieldSearch: "",
    savePresetOpen: false,
    filters: {
      gender: "all",
      course: "all",
      regionMode: "all",
      language: "all",
      foreignPassport: "all",
      studyForm: "all",
      housing: "all",
      debtOnly: false
    }
  };

  let _utbDragKey = null;

  function loadUtbUserPresets() {
    try {
      const arr = JSON.parse(localStorage.getItem(UTB_PRESETS_KEY) || "[]");
      return Array.isArray(arr) ? arr : [];
    } catch (_) {
      return [];
    }
  }

  function saveUtbUserPresets(list) {
    try {
      localStorage.setItem(UTB_PRESETS_KEY, JSON.stringify(list.slice(0, 20)));
    } catch (_) {}
  }

  function getUtbColumnDef(key) {
    return UTB_COLUMNS_CATALOG.find(c => c.key === key) || null;
  }

  function getUtbColumnLabel(col) {
    return currentLang === "oz" ? col.oz : col.ru;
  }

  function getUtbBaseSourceList(sourceMode) {
    if (sourceMode === "selected") {
      return getSelectedStudentsObjects();
    }
    if (sourceMode === "all") {
      return typeof getRoleScopedStudents === "function" ? getRoleScopedStudents() : (appState.students || []);
    }
    return typeof getFilteredStudentsForTable === "function" ? getFilteredStudentsForTable() : (appState.students || []);
  }

  function getUtbFinalStudentsList() {
    let list = [...getUtbBaseSourceList(utbState.source)];
    const f = utbState.filters;

    if (f.gender !== "all") {
      list = list.filter(s => s.gender === f.gender);
    }
    if (f.course !== "all") {
      list = list.filter(s => String(s.course || "") === String(f.course));
    }
    if (f.regionMode !== "all") {
      const uzSet = new Set(typeof UZ_REGIONS !== "undefined" ? UZ_REGIONS : []);
      const isSam = (reg) => /samarqand|самарканд/i.test(String(reg || ""));
      if (f.regionMode === "samarkand") {
        list = list.filter(s => isSam(s.region));
      } else if (f.regionMode === "uz_other") {
        list = list.filter(s => s.region && uzSet.has(s.region) && !isSam(s.region));
      } else if (f.regionMode === "foreign") {
        list = list.filter(s => s.region && !uzSet.has(s.region));
      } else {
        list = list.filter(s => s.region === f.regionMode);
      }
    }
    if (f.language !== "all") {
      list = list.filter(s => getUtbStudentLangs(s).includes(f.language));
    }
    if (f.foreignPassport !== "all") {
      list = list.filter(s => {
        const info = getUtbForeignPassportInfo(s);
        if (f.foreignPassport === "valid") return info.hasPassport && info.isValid;
        if (f.foreignPassport === "has_any") return info.hasPassport;
        if (f.foreignPassport === "expiring") return info.hasPassport && (info.isExpired || info.isExpiringSoon);
        if (f.foreignPassport === "none") return !info.hasPassport;
        return true;
      });
    }
    if (f.studyForm !== "all") {
      list = list.filter(s => (s.studyForm || "contract") === f.studyForm);
    }
    if (f.housing !== "all") {
      list = list.filter(s => s.housingType === f.housing);
    }
    if (f.debtOnly) {
      list = list.filter(s => getUtbStudentContractDebt(s).amount > 0);
    }

    return list;
  }

  function hasActiveUtbExpressFilters() {
    const f = utbState.filters;
    return Boolean(
      f.gender !== "all" ||
      f.course !== "all" ||
      f.regionMode !== "all" ||
      f.language !== "all" ||
      f.foreignPassport !== "all" ||
      f.studyForm !== "all" ||
      f.housing !== "all" ||
      f.debtOnly
    );
  }

  function resetUtbExpressFilters() {
    utbState.filters = {
      gender: "all",
      course: "all",
      regionMode: "all",
      language: "all",
      foreignPassport: "all",
      studyForm: "all",
      housing: "all",
      debtOnly: false
    };
    renderUtbExpressFilters();
    renderUtbDynamicSections();
  }

  function buildUtbTableData() {
    const cols = utbState.columns.map(getUtbColumnDef).filter(Boolean);
    const students = getUtbFinalStudentsList();
    const headers = cols.map(getUtbColumnLabel);
    const rows = students.map((s, idx) => cols.map(c => String(c.get(s, idx) ?? "")));
    return { cols, students, headers, rows };
  }

  function buildUrgentTableDocxBlob(docTitle, cols, headers, rows, orientationMode) {
    const isLandscape = orientationMode === "landscape" || (orientationMode === "auto" && cols.length > 6);
    const pgW = isLandscape ? 16838 : 11906;
    const pgH = isLandscape ? 11906 : 16838;
    const orientAttr = isLandscape ? ' w:orient="landscape"' : "";
    const marginLR = 850;
    const marginTB = 850;
    const usableW = pgW - marginLR * 2;

    const totalWeight = cols.reduce((acc, c) => acc + (c.weight || 12), 0) || 1;
    const colWidths = cols.map(c => Math.max(460, Math.round(((c.weight || 12) / totalWeight) * usableW)));
    const diffW = usableW - colWidths.reduce((a, b) => a + b, 0);
    if (colWidths.length) colWidths[colWidths.length - 1] += diffW;

    const fontSz = cols.length >= 10 ? 16 : (cols.length >= 8 ? 18 : 20); // half-points (8pt / 9pt / 10pt)
    const headFontSz = Math.min(20, fontSz);

    const makeCell = (text, w, opts = {}) => {
      const fill = opts.fill ? `<w:shd w:val="clear" w:color="auto" w:fill="${opts.fill}"/>` : "";
      const align = opts.align ? `<w:jc w:val="${opts.align}"/>` : "";
      const run = docxRun(String(text || ""), {
        bold: Boolean(opts.bold),
        sz: opts.sz || fontSz,
        color: opts.color || "0F172A"
      });
      return `<w:tc><w:tcPr><w:tcW w:w="${w}" w:type="dxa"/>${fill}<w:vAlign w:val="center"/><w:tcMar><w:top w:w="70" w:type="dxa"/><w:bottom w:w="70" w:type="dxa"/><w:left w:w="95" w:type="dxa"/><w:right w:w="95" w:type="dxa"/></w:tcMar></w:tcPr><w:p><w:pPr>${align}<w:spacing w:before="0" w:after="0" w:line="220" w:lineRule="auto"/></w:pPr>${run}</w:p></w:tc>`;
    };

    const gridColsXml = colWidths.map(w => `<w:gridCol w:w="${w}"/>`).join("");
    const headRowXml = `<w:tr><w:trPr><w:tblHeader/><w:cantSplit/></w:trPr>${headers.map((h, i) => makeCell(h, colWidths[i], { bold: true, fill: "EEF2F7", sz: headFontSz, align: cols[i].key === "num" ? "center" : "left" })).join("")}</w:tr>`;
    const bodyRowsXml = rows.map((row, rIdx) => {
      const fill = rIdx % 2 === 1 ? "F8FAFC" : "";
      const cells = row.map((val, cIdx) => makeCell(val, colWidths[cIdx], { fill, align: cols[cIdx].key === "num" ? "center" : "left" })).join("");
      return `<w:tr><w:trPr><w:cantSplit/></w:trPr>${cells}</w:tr>`;
    }).join("");

    const tblXml = `<w:tbl>
      <w:tblPr>
        <w:tblW w:w="${usableW}" w:type="dxa"/>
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
      <w:tblGrid>${gridColsXml}</w:tblGrid>
      ${headRowXml}
      ${bodyRowsXml}
    </w:tbl>`;

    const todayStr = new Date().toLocaleDateString("ru-RU");
    const titleXml = docxPara(docxRun(docTitle || t("Список студентов", "Talabalar röyxati"), { bold: true, sz: 28, color: "0F172A" }), { align: "center", after: 60 });
    const metaXml = docxPara(docxRun(`${t("Сформировано", "Tuzilgan sana")}: ${todayStr}  |  ${t("Всего записей", "Jami yozuvlar")}: ${rows.length}`, { sz: 20, color: "475569" }), { align: "center", after: 160 });

    const documentXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
  <w:body>
    ${titleXml}
    ${metaXml}
    ${tblXml}
    <w:p><w:pPr><w:spacing w:before="120" w:after="0"/></w:pPr></w:p>
    <w:sectPr>
      <w:pgSz w:w="${pgW}" w:h="${pgH}"${orientAttr}/>
      <w:pgMar w:top="${marginTB}" w:right="${marginLR}" w:bottom="${marginTB}" w:left="${marginLR}" w:header="450" w:footer="450" w:gutter="0"/>
    </w:sectPr>
  </w:body>
</w:document>`;

    const contentTypesXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>
</Types>`;

    const rootRelsXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>
</Relationships>`;

    const zipBlob = buildDocxZipBlob([
      { name: "[Content_Types].xml", data: contentTypesXml },
      { name: "_rels/.rels", data: rootRelsXml },
      { name: "word/document.xml", data: documentXml }
    ]);
    return new Blob([zipBlob], { type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document" });
  }

  function sanitizeUtbFilename(str) {
    const clean = String(str || "MyTutors_Table")
      .replace(/[\\/:*?"<>|]/g, "")
      .replace(/\s+/g, "_")
      .slice(0, 48);
    return clean || "MyTutors_Table";
  }

  window.exportUrgentTableXlsx = function() {
    const { cols, students, headers, rows } = buildUtbTableData();
    if (!cols.length) {
      showToast(t("Выберите хотя бы один столбец", "Kamida bitta ustun tanlang"), { type: "warning" });
      return;
    }
    if (!students.length) {
      showToast(t("По выбранным фильтрам студентов не найдено", "Tanlangan filtrlar böyiça talabalar topilmadi"), { type: "warning" });
      return;
    }
    if (window.portalProgressBar) window.portalProgressBar.pulse();
    const title = (utbState.docTitle || "").trim() || t("Список студентов", "Talabalar röyxati");
    const dateStr = new Date().toISOString().slice(0, 10);
    const fname = `${sanitizeUtbFilename(title)}_${dateStr}.xlsx`;
    const blob = buildSimpleXlsxBlob(title, headers, rows);
    if (blob) {
      const url = URL.createObjectURL(blob);
      triggerDownload(url, fname);
      setTimeout(() => URL.revokeObjectURL(url), 5000);
      showToast(`${t("Таблица выгружена в Excel (.xlsx)", "Jadval Excel (.xlsx) ga yuklandi")}: ${students.length}`);
    } else {
      const csv = "\uFEFF" + [headers, ...rows].map(r => r.map(v => `"${String(v ?? "").replace(/"/g, '""')}"`).join(";")).join("\r\n");
      const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8;" }));
      triggerDownload(url, fname.replace(/\.xlsx$/, ".csv"));
      setTimeout(() => URL.revokeObjectURL(url), 5000);
      showToast(`${t("Таблица выгружена в CSV", "Jadval CSV ga yuklandi")}: ${students.length}`);
    }
  };

  window.exportUrgentTableDocx = function() {
    const { cols, students, headers, rows } = buildUtbTableData();
    if (!cols.length) {
      showToast(t("Выберите хотя бы один столбец", "Kamida bitta ustun tanlang"), { type: "warning" });
      return;
    }
    if (!students.length) {
      showToast(t("По выбранным фильтрам студентов не найдено", "Tanlangan filtrlar böyiça talabalar topilmadi"), { type: "warning" });
      return;
    }
    if (window.portalProgressBar) window.portalProgressBar.pulse();
    const title = (utbState.docTitle || "").trim() || t("Список студентов", "Talabalar röyxati");
    const dateStr = new Date().toISOString().slice(0, 10);
    const blob = buildUrgentTableDocxBlob(title, cols, headers, rows, utbState.orientation);
    const url = URL.createObjectURL(blob);
    triggerDownload(url, `${sanitizeUtbFilename(title)}_${dateStr}.docx`);
    setTimeout(() => URL.revokeObjectURL(url), 5000);
    showToast(`${t("Таблица выгружена в Word (.docx)", "Jadval Word (.docx) ga yuklandi")}: ${students.length}`);
  };

  window.copyUrgentTableTsv = async function() {
    const { cols, students, headers, rows } = buildUtbTableData();
    if (!cols.length || !students.length) {
      showToast(t("Нет данных для копирования", "Nusxalaş uçun ma’lumot yöq"), { type: "warning" });
      return;
    }
    const cleanCell = (v) => String(v ?? "").replace(/[\t\r\n]+/g, " ").trim();
    const tsv = [headers, ...rows].map(r => r.map(cleanCell).join("\t")).join("\n");
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(tsv);
      } else {
        const ta = document.createElement("textarea");
        ta.value = tsv;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        ta.remove();
      }
      showToast(`${t("Таблица скопирована (вставьте в Excel / Google Sheets)", "Jadval nusxalandi (Excel / Google Sheets ga qöying)")} (${students.length})`);
    } catch (_) {
      showToast(t("Не удалось скопировать таблицу", "Jadvalni nusxalab bölmadi"), { type: "error" });
    }
  };

  function applyUtbPresetById(presetId) {
    const allPresets = [...UTB_BUILTIN_PRESETS, ...loadUtbUserPresets()];
    const p = allPresets.find(x => x.id === presetId);
    if (!p) return;
    utbState.activePresetId = p.id;
    utbState.columns = (Array.isArray(p.columns) ? p.columns : []).filter(k => Boolean(getUtbColumnDef(k)));
    if (!utbState.columns.length) utbState.columns = ["num", "name", "group", "phone"];
    utbState.orientation = p.orientation || "auto";
    utbState.docTitle = p.builtin
      ? (currentLang === "oz" ? (p.titleOz || p.oz) : (p.titleRu || p.ru))
      : (p.docTitle || p.name || "");

    utbState.filters = {
      gender: "all",
      course: "all",
      regionMode: "all",
      language: "all",
      foreignPassport: "all",
      studyForm: "all",
      housing: "all",
      debtOnly: false,
      ...(p.filters && typeof p.filters === "object" ? p.filters : {})
    };

    const titleInp = document.getElementById("utbDocTitleInput");
    if (titleInp) titleInp.value = utbState.docTitle;
    renderUtbPresetsBar();
    renderUtbExpressFilters();
    renderUtbColumnsPanels();
    renderUtbDynamicSections();
  }

  function renderUtbPresetsBar() {
    const host = document.getElementById("utbPresetsRow");
    if (!host) return;
    const userPresets = loadUtbUserPresets();

    const builtinHtml = UTB_BUILTIN_PRESETS.map(p => `
      <button type="button" class="utb-preset-chip ${utbState.activePresetId === p.id ? "active" : ""}" data-utb-preset="${p.id}">
        <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 5a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v14a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-14z"/><path d="M3 10h18"/><path d="M10 3v18"/></svg>
        <span>${t(p.ru, p.oz)}</span>
      </button>
    `).join("");

    const userHtml = userPresets.map(p => `
      <button type="button" class="utb-preset-chip ${utbState.activePresetId === p.id ? "active" : ""}" data-utb-preset="${escHtmlAttr(p.id)}">
        <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M9 4h6a2 2 0 0 1 2 2v14l-5 -3l-5 3v-14a2 2 0 0 1 2 -2"/></svg>
        <span>${escapeHtmlFast(p.name)}</span>
        <span class="utb-preset-x" data-utb-del="${escHtmlAttr(p.id)}" title="${t("Удалить пресет", "Şablonni öçiriş")}">×</span>
      </button>
    `).join("");

    const saveBtnHtml = `
      <button type="button" class="st-preset-save-btn" id="utbToggleSavePresetBtn" style="margin-left:auto;">
        <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><path d="M12 5l0 14"/><path d="M5 12l14 0"/></svg>
        <span>${t("Сохранить пресет", "Şablonni saqlaş")}</span>
      </button>
    `;

    host.innerHTML = builtinHtml + userHtml + saveBtnHtml;

    host.querySelectorAll("[data-utb-preset]").forEach(btn => {
      btn.addEventListener("click", (e) => {
        const del = e.target.closest("[data-utb-del]");
        if (del) {
          e.stopPropagation();
          const delId = del.getAttribute("data-utb-del");
          const next = loadUtbUserPresets().filter(x => x.id !== delId);
          saveUtbUserPresets(next);
          if (utbState.activePresetId === delId) utbState.activePresetId = "";
          renderUtbPresetsBar();
          showToast(t("Пресет удалён", "Şablon öçirildi"));
          return;
        }
        applyUtbPresetById(btn.getAttribute("data-utb-preset"));
      });
    });

    const toggleSaveBtn = document.getElementById("utbToggleSavePresetBtn");
    const saveBox = document.getElementById("utbSavePresetInline");
    if (toggleSaveBtn && saveBox) {
      toggleSaveBtn.onclick = () => {
        utbState.savePresetOpen = !utbState.savePresetOpen;
        saveBox.classList.toggle("hidden", !utbState.savePresetOpen);
        if (utbState.savePresetOpen) {
          const inp = document.getElementById("utbNewPresetNameInput");
          if (inp) {
            inp.value = utbState.docTitle || "";
            inp.focus();
            inp.select();
          }
        }
      };
    }
  }

  function escHtmlAttr(s) {
    return String(s ?? "").replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  function renderUtbExpressFilters() {
    const f = utbState.filters;
    const baseStudents = getUtbBaseSourceList("all");

    const genderOpts = [
      { value: "all", label: t("Пол: Все", "Jinsi: Barça") },
      { value: "М", label: t("Мужской (М)", "Erkak (E)") },
      { value: "Ж", label: t("Женский (Ж)", "Ayol (A)") }
    ];
    renderCustomSelect("utbFilterGenderWrap", genderOpts, f.gender, (v) => {
      f.gender = v;
      renderUtbExpressFilters();
      renderUtbDynamicSections();
    });

    const courseOpts = [
      { value: "all", label: t("Курс: Все", "Kurs: Barça") },
      { value: "1", label: `1 ${t("курс", "kurs")}` },
      { value: "2", label: `2 ${t("курс", "kurs")}` },
      { value: "3", label: `3 ${t("курс", "kurs")}` },
      { value: "4", label: `4 ${t("курс", "kurs")}` }
    ];
    renderCustomSelect("utbFilterCourseWrap", courseOpts, f.course, (v) => {
      f.course = v;
      renderUtbExpressFilters();
      renderUtbDynamicSections();
    });

    const uniqueRegions = [...new Set(baseStudents.map(s => s.region).filter(Boolean))].sort((a, b) => a.localeCompare(b));
    const regionOpts = [
      { value: "all", label: t("Регион: Все", "Hudud: Barça") },
      { value: "uz_other", label: t("Из областей (не Самарканд)", "Viloyatlardan (Samarqand emas)") },
      { value: "samarkand", label: t("Самарканд (город/обл.)", "Samarqand (şahar/vil.)") },
      { value: "foreign", label: t("Иностранные студенты", "Xorijiy talabalar") },
      ...uniqueRegions.map(r => ({ value: r, label: r }))
    ];
    renderCustomSelect("utbFilterRegionWrap", regionOpts, f.regionMode, (v) => {
      f.regionMode = v;
      renderUtbExpressFilters();
      renderUtbDynamicSections();
    });

    const langCatalog = typeof getAllVolunteerLanguages === "function"
      ? getAllVolunteerLanguages()
      : (typeof VOLUNTEER_LANGUAGES !== "undefined" ? VOLUNTEER_LANGUAGES.map(l => ({ value: l.value, label: currentLang === "oz" ? l.oz : l.ru })) : []);
    const langOpts = [
      { value: "all", label: t("Язык: Все", "Til: Barçasi") },
      ...langCatalog
    ];
    renderCustomSelect("utbFilterLangWrap", langOpts, f.language, (v) => {
      f.language = v;
      renderUtbExpressFilters();
      renderUtbDynamicSections();
    });

    const fpOpts = [
      { value: "all", label: t("Выездной: Все", "Xorijga çiqiş: Barça") },
      { value: "valid", label: t("Есть (действ.)", "Bor (amal qiluvçi)") },
      { value: "has_any", label: t("Есть (любой)", "Bor (barçasi)") },
      { value: "expiring", label: t("Истекает / просрочен", "Muddati tugamoqda / ötgan") },
      { value: "none", label: t("Нет выездного", "Yöq") }
    ];
    renderCustomSelect("utbFilterFpWrap", fpOpts, f.foreignPassport, (v) => {
      f.foreignPassport = v;
      renderUtbExpressFilters();
      renderUtbDynamicSections();
    });

    const sfOpts = [
      { value: "all", label: t("Обучение: Все", "Ta’lim: Barça") },
      ...(typeof STUDY_FORMS !== "undefined" ? STUDY_FORMS.map(x => ({ value: x.value, label: currentLang === "oz" ? x.oz : x.ru })) : [])
    ];
    renderCustomSelect("utbFilterStudyFormWrap", sfOpts, f.studyForm, (v) => {
      f.studyForm = v;
      renderUtbExpressFilters();
      renderUtbDynamicSections();
    });

    const hOpts = [
      { value: "all", label: t("Жильё: Все", "Turar joy: Barça") },
      { value: "dorm", label: t("Общежитие", "Yotoqxona") },
      { value: "rent", label: t("Съёмная кв.", "Ijara xonadon") },
      { value: "relatives", label: t("У родственников", "Qarindoşinikida") },
      { value: "own", label: t("Свой дом", "Öz uyi") }
    ];
    renderCustomSelect("utbFilterHousingWrap", hOpts, f.housing, (v) => {
      f.housing = v;
      renderUtbExpressFilters();
      renderUtbDynamicSections();
    });

    const debtBtn = document.getElementById("utbDebtOnlyToggleBtn");
    if (debtBtn) {
      debtBtn.classList.toggle("active", Boolean(f.debtOnly));
    }

    const resetBtn = document.getElementById("utbResetExpressFiltersBtn");
    if (resetBtn) {
      resetBtn.classList.toggle("hidden", !hasActiveUtbExpressFilters());
    }
  }

  function renderUtbColumnsPanels() {
    const availHost = document.getElementById("utbAvailColsList");
    const orderHost = document.getElementById("utbOrderColsList");
    const selCountEl = document.getElementById("utbSelectedColsCount");
    if (!availHost || !orderHost) return;

    const q = (utbState.fieldSearch || "").trim().toLowerCase();
    const filteredCatalog = q
      ? UTB_COLUMNS_CATALOG.filter(c => c.ru.toLowerCase().includes(q) || c.oz.toLowerCase().includes(q) || c.key.toLowerCase().includes(q))
      : UTB_COLUMNS_CATALOG;

    availHost.innerHTML = filteredCatalog.map(c => {
      const checked = utbState.columns.includes(c.key);
      return `
        <label class="utb-avail-item ${checked ? "checked" : ""}">
          <input type="checkbox" data-utb-col-cb="${c.key}" ${checked ? "checked" : ""} />
          <span title="${escHtmlAttr(getUtbColumnLabel(c))}">${escapeHtmlFast(getUtbColumnLabel(c))}</span>
        </label>
      `;
    }).join("") || `<div class="st-meta" style="padding:8px;">${t("Поля не найдены", "Maydonlar topilmadi")}</div>`;

    availHost.querySelectorAll("[data-utb-col-cb]").forEach(cb => {
      cb.addEventListener("change", () => {
        const key = cb.getAttribute("data-utb-col-cb");
        if (cb.checked) {
          if (!utbState.columns.includes(key)) utbState.columns.push(key);
        } else {
          utbState.columns = utbState.columns.filter(k => k !== key);
        }
        utbState.activePresetId = "";
        renderUtbPresetsBar();
        renderUtbColumnsPanels();
        renderUtbDynamicSections();
      });
    });

    if (selCountEl) selCountEl.textContent = String(utbState.columns.length);

    if (!utbState.columns.length) {
      orderHost.innerHTML = `<div class="st-meta" style="padding:18px 10px; text-align:center;">${t("Отметьте нужные столбцы слева", "Çap tomondan kerakli ustunlarni belgilang")}</div>`;
      return;
    }

    const dragSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="5" r="1"/><circle cx="9" cy="12" r="1"/><circle cx="9" cy="19" r="1"/><circle cx="15" cy="5" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="15" cy="19" r="1"/></svg>`;
    const upSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M6 15l6 -6l6 6"/></svg>`;
    const downSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M6 9l6 6l6 -6"/></svg>`;
    const xSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><path d="M18 6l-12 12"/><path d="M6 6l12 12"/></svg>`;

    orderHost.innerHTML = utbState.columns.map((key, idx) => {
      const col = getUtbColumnDef(key);
      if (!col) return "";
      return `
        <div class="utb-order-item" draggable="true" data-utb-order-key="${key}">
          <span class="utb-drag-handle" title="${t("Перетащите для смены порядка", "Tartibni özgartiriş uçun sudrang")}">${dragSvg}</span>
          <span class="utb-order-num">${idx + 1}</span>
          <span class="utb-order-name">${escapeHtmlFast(getUtbColumnLabel(col))}</span>
          <div class="utb-order-acts">
            <button type="button" class="utb-mini-btn" data-utb-move="-1" data-utb-idx="${idx}" ${idx === 0 ? "disabled" : ""} title="${t("Выше", "Yuqoriga")}">${upSvg}</button>
            <button type="button" class="utb-mini-btn" data-utb-move="1" data-utb-idx="${idx}" ${idx === utbState.columns.length - 1 ? "disabled" : ""} title="${t("Ниже", "Pastga")}">${downSvg}</button>
            <button type="button" class="utb-mini-btn del" data-utb-remove="${key}" title="${t("Убрать столбец", "Ustunni olib taşlaş")}">${xSvg}</button>
          </div>
        </div>
      `;
    }).join("");

    // Кнопки вверх/вниз/удалить
    orderHost.querySelectorAll("[data-utb-move]").forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const idx = Number(btn.getAttribute("data-utb-idx"));
        const delta = Number(btn.getAttribute("data-utb-move"));
        const target = idx + delta;
        if (target < 0 || target >= utbState.columns.length) return;
        const arr = [...utbState.columns];
        const [moved] = arr.splice(idx, 1);
        arr.splice(target, 0, moved);
        utbState.columns = arr;
        utbState.activePresetId = "";
        renderUtbPresetsBar();
        renderUtbColumnsPanels();
        renderUtbDynamicSections();
      });
    });

    orderHost.querySelectorAll("[data-utb-remove]").forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const key = btn.getAttribute("data-utb-remove");
        utbState.columns = utbState.columns.filter(k => k !== key);
        utbState.activePresetId = "";
        renderUtbPresetsBar();
        renderUtbColumnsPanels();
        renderUtbDynamicSections();
      });
    });

    // HTML5 Drag-and-Drop перестановка столбцов
    orderHost.querySelectorAll(".utb-order-item").forEach(item => {
      item.addEventListener("dragstart", (e) => {
        _utbDragKey = item.getAttribute("data-utb-order-key");
        item.classList.add("dragging");
        if (e.dataTransfer) {
          e.dataTransfer.effectAllowed = "move";
          try { e.dataTransfer.setData("text/plain", _utbDragKey); } catch (_) {}
        }
      });
      item.addEventListener("dragend", () => {
        _utbDragKey = null;
        orderHost.querySelectorAll(".utb-order-item").forEach(el => {
          el.classList.remove("dragging", "drag-over-top", "drag-over-bottom");
        });
      });
      item.addEventListener("dragover", (e) => {
        e.preventDefault();
        if (!_utbDragKey) return;
        const targetKey = item.getAttribute("data-utb-order-key");
        if (targetKey === _utbDragKey) return;
        const rect = item.getBoundingClientRect();
        const isTop = (e.clientY - rect.top) < (rect.height / 2);
        item.classList.toggle("drag-over-top", isTop);
        item.classList.toggle("drag-over-bottom", !isTop);
      });
      item.addEventListener("dragleave", () => {
        item.classList.remove("drag-over-top", "drag-over-bottom");
      });
      item.addEventListener("drop", (e) => {
        e.preventDefault();
        const targetKey = item.getAttribute("data-utb-order-key");
        if (!_utbDragKey || !targetKey || _utbDragKey === targetKey) return;
        const rect = item.getBoundingClientRect();
        const insertBefore = (e.clientY - rect.top) < (rect.height / 2);
        const arr = utbState.columns.filter(k => k !== _utbDragKey);
        let targetIdx = arr.indexOf(targetKey);
        if (targetIdx === -1) return;
        if (!insertBefore) targetIdx += 1;
        arr.splice(targetIdx, 0, _utbDragKey);
        utbState.columns = arr;
        utbState.activePresetId = "";
        renderUtbPresetsBar();
        renderUtbColumnsPanels();
        renderUtbDynamicSections();
      });
    });
  }

  function renderUtbDynamicSections() {
    const { cols, students, headers, rows } = buildUtbTableData();
    const countBadge = document.getElementById("utbResultCountBadge");
    if (countBadge) {
      countBadge.classList.toggle("empty", students.length === 0);
      countBadge.textContent = `${t("В таблице", "Jadvalda")}: ${students.length} ${t("студ.", "talaba")} • ${cols.length} ${t("стлб.", "ustun")}`;
    }

    const srcBtns = document.querySelectorAll("[data-utb-source]");
    srcBtns.forEach(b => b.classList.toggle("active", b.getAttribute("data-utb-source") === utbState.source));

    const orientBtns = document.querySelectorAll("[data-utb-orient]");
    orientBtns.forEach(b => b.classList.toggle("active", b.getAttribute("data-utb-orient") === utbState.orientation));

    const previewBox = document.getElementById("utbPreviewBox");
    if (!previewBox) return;

    if (!cols.length) {
      previewBox.innerHTML = `<div class="st-meta" style="padding:18px; text-align:center;">${t("Выберите столбцы для предпросмотра", "Köriniş uçun ustunlarni tanlang")}</div>`;
      return;
    }
    if (!students.length) {
      previewBox.innerHTML = `<div class="st-meta" style="padding:18px; text-align:center;">${t("По текущим условиям студентов не найдено. Попробуйте ослабить экспресс-фильтры.", "Joriy şartlar böyiça talabalar topilmadi. Tezkor filtrlarni yumşatib köring.")}</div>`;
      return;
    }

    const sample = rows.slice(0, 5);
    previewBox.innerHTML = `
      <table class="utb-preview-table">
        <thead>
          <tr>${headers.map(h => `<th>${escapeHtmlFast(h)}</th>`).join("")}</tr>
        </thead>
        <tbody>
          ${sample.map(r => `<tr>${r.map(v => `<td title="${escHtmlAttr(v)}">${escapeHtmlFast(v || "—")}</td>`).join("")}</tr>`).join("")}
        </tbody>
      </table>
    `;
  }

  window.openUrgentTableBuilderModal = function(preferredSource = "") {
    if (!currentUser) return;
    const filteredCnt = getUtbBaseSourceList("filtered").length;
    const selectedCnt = getUtbBaseSourceList("selected").length;
    const allCnt = getUtbBaseSourceList("all").length;

    if (preferredSource === "selected" && selectedCnt > 0) {
      utbState.source = "selected";
    } else if (preferredSource === "all") {
      utbState.source = "all";
    } else {
      utbState.source = selectedCnt > 0 && preferredSource === "selected" ? "selected" : "filtered";
    }
    if (!utbState.docTitle) {
      utbState.docTitle = t("Список студентов", "Talabalar röyxati");
    }
    utbState.savePresetOpen = false;
    utbState.fieldSearch = "";

    let modal = document.getElementById("urgentTableBuilderModal");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "urgentTableBuilderModal";
      modal.className = "modal-backdrop hidden";
      modal.addEventListener("click", () => closeModal("urgentTableBuilderModal"));
      document.body.appendChild(modal);
    }

    modal.innerHTML = `
      <div class="modal-box lg" onclick="event.stopPropagation()">
        <div class="modal-head">
          <div>
            <h3 class="modal-title">${t("Конструктор «Срочных таблиц»", "«Tezkor jadvallar» konstruktori")}</h3>
            <div class="st-meta">${t("Выберите нужные столбцы, перетащите для порядка и выгрузите чистый Excel или Word за секунды", "Kerakli ustunlarni tanlang, tartibni sudrab özgartiring va bir neça soniyada Excel yoki Word ga yuklang")}</div>
          </div>
          <button type="button" class="icon-circle-btn sm" onclick="closeModal('urgentTableBuilderModal')">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6l-12 12"/><path d="M6 6l12 12"/></svg>
          </button>
        </div>

        <div class="modal-body">
          <!-- 1. Пресеты колонок -->
          <div class="utb-section">
            <div class="utb-section-head">
              <span class="utb-section-title">${t("Готовые и сохранённые пресеты", "Tayyor va saqlangan şablonlar")}</span>
            </div>
            <div class="utb-presets-row" id="utbPresetsRow"></div>
            <div id="utbSavePresetInline" class="utb-save-preset-inline hidden">
              <input type="text" id="utbNewPresetNameInput" class="utb-field-search" style="flex:1 1 220px;" maxlength="48" placeholder="${t("Название пресета (напр. Запрос Минвуза — мобильность)", "Şablon nomi (masalan: Vazirlik — xorijga çiqiş)")}" />
              <label style="display:inline-flex; align-items:center; gap:6px; font-size:12px; font-weight:600; cursor:pointer; user-select:none;">
                <input type="checkbox" id="utbSavePresetWithFilters" style="accent-color:var(--accent);" checked />
                <span>${t("С фильтрами", "Filtrlar bilan")}</span>
              </label>
              <button type="button" class="btn-orange sm" id="utbConfirmSavePresetBtn">${t("Сохранить", "Saqlaş")}</button>
            </div>
          </div>

          <!-- 2. Источник и экспресс-фильтры -->
          <div class="utb-section">
            <div class="utb-source-row">
              <div class="utb-seg-group">
                <button type="button" class="utb-seg-btn" data-utb-source="filtered">${t("Текущий фильтр", "Joriy filtr")} (${filteredCnt})</button>
                <button type="button" class="utb-seg-btn" data-utb-source="selected" ${selectedCnt === 0 ? "disabled" : ""}>${t("Выбранные", "Tanlanganlar")} (${selectedCnt})</button>
                <button type="button" class="utb-seg-btn" data-utb-source="all">${t("Вся база", "Barça baza")} (${allCnt})</button>
              </div>
              <div style="display:inline-flex; align-items:center; gap:8px; flex-wrap:wrap;">
                <button type="button" id="utbResetExpressFiltersBtn" class="btn-export sm hidden">${t("Сбросить фильтры", "Filtrlarni tozalaş")}</button>
                <span class="utb-count-badge" id="utbResultCountBadge"></span>
              </div>
            </div>
            <div class="utb-filters-grid">
              <div class="custom-select" id="utbFilterGenderWrap"></div>
              <div class="custom-select" id="utbFilterCourseWrap"></div>
              <div class="custom-select" id="utbFilterRegionWrap"></div>
              <div class="custom-select" id="utbFilterLangWrap"></div>
              <div class="custom-select" id="utbFilterFpWrap"></div>
              <div class="custom-select" id="utbFilterStudyFormWrap"></div>
              <div class="custom-select" id="utbFilterHousingWrap"></div>
              <button type="button" class="utb-debt-toggle" id="utbDebtOnlyToggleBtn">
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><path d="M12 9v4"/><path d="M10.363 3.591l-8.106 13.534a1.914 1.914 0 0 0 1.636 2.871h16.214a1.914 1.914 0 0 0 1.636 -2.87l-8.106 -13.536a1.914 1.914 0 0 0 -3.274 0z"/><path d="M12 16h.01"/></svg>
                <span>${t("Только должники", "Faqat qarzdorlar")}</span>
              </button>
            </div>
          </div>

          <!-- 3. Выбор столбцов и порядок Drag-and-Drop -->
          <div class="utb-cols-split">
            <div class="utb-col-box">
              <div class="utb-section-head" style="margin-bottom:0;">
                <span class="utb-section-title">${t("Доступные столбцы", "Mavjud ustunlar")}</span>
                <div style="display:inline-flex; gap:6px;">
                  <button type="button" class="btn-export sm" id="utbSelectAllColsBtn">${t("Все", "Barçasi")}</button>
                  <button type="button" class="btn-export sm" id="utbClearColsBtn">${t("Очистить", "Tozalaş")}</button>
                </div>
              </div>
              <input type="text" id="utbFieldSearchInput" class="utb-field-search" placeholder="${t("Поиск столбца (паспорт, язык, контракт)...", "Ustun qidiriş (pasport, til, kontrakt)...")}" autocomplete="off" />
              <div class="utb-avail-list" id="utbAvailColsList"></div>
            </div>

            <div class="utb-col-box">
              <div class="utb-section-head" style="margin-bottom:0;">
                <span class="utb-section-title">${t("Порядок столбцов (перетаскивайте)", "Ustunlar tartibi (sudrab özgartiring)")} (<span id="utbSelectedColsCount">0</span>)</span>
              </div>
              <div class="utb-order-list" id="utbOrderColsList"></div>
            </div>
          </div>

          <!-- 4. Заголовок документа и ориентация DOCX -->
          <div class="utb-meta-row">
            <div class="eh-field-group">
              <label class="eh-field-label" for="utbDocTitleInput">${t("Заголовок таблицы / имя файла", "Jadval sarlavhasi / fayl nomi")}</label>
              <input type="text" id="utbDocTitleInput" class="eh-text-input" style="height:38px;" value="${escHtmlAttr(utbState.docTitle)}" placeholder="${t("Например: Список студентов для мобильности", "Masalan: Mobillik uçun talabalar röyxati")}" />
            </div>
            <div class="eh-field-group">
              <span class="eh-field-label">${t("Ориентация Word (DOCX)", "Word (DOCX) yöni")}</span>
              <div class="utb-seg-group">
                <button type="button" class="utb-seg-btn" data-utb-orient="auto">${t("Авто", "Avto")}</button>
                <button type="button" class="utb-seg-btn" data-utb-orient="portrait">${t("Книжная", "Kitob")}</button>
                <button type="button" class="utb-seg-btn" data-utb-orient="landscape">${t("Альбом", "Albom")}</button>
              </div>
            </div>
          </div>

          <!-- 5. Живой предпросмотр -->
          <div class="utb-section-head" style="margin-bottom:6px;">
            <span class="utb-section-title">${t("Предпросмотр таблицы (первые 5 строк)", "Jadval körinişi (dastlabki 5 qator)")}</span>
          </div>
          <div class="utb-preview-box" id="utbPreviewBox"></div>
        </div>

        <div class="modal-foot">
          <div class="utb-foot-wrap">
            <button type="button" class="btn-export" onclick="closeModal('urgentTableBuilderModal')">${t("Закрыть", "Yopiş")}</button>
            <div class="utb-foot-actions">
              <button type="button" class="btn-export" onclick="copyUrgentTableTsv()" title="${t("Скопировать таблицу для вставки в Excel / Google Sheets", "Excel / Google Sheets ga qöyiş uçun nusxalaş")}">
                <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M8 8m0 2a2 2 0 0 1 2 -2h8a2 2 0 0 1 2 2v8a2 2 0 0 1 -2 2h-8a2 2 0 0 1 -2 -2z"/><path d="M16 8v-2a2 2 0 0 0 -2 -2h-8a2 2 0 0 0 -2 2v8a2 2 0 0 0 2 2h2"/></svg>
                <span>${t("Копировать", "Nusxalaş")}</span>
              </button>
              <button type="button" class="btn-export btn-export-excel" onclick="exportUrgentTableXlsx()">
                ${getSafeExcelIconSvg(17)}
                <span>${t("Скачать Excel (.xlsx)", "Excel yuklaş (.xlsx)")}</span>
              </button>
              <button type="button" class="btn-blue" onclick="exportUrgentTableDocx()">
                ${getBrandIconSvg("word", 16, 16)}
                <span>${t("Скачать Word (.docx)", "Word yuklaş (.docx)")}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    `;

    // Привязка обработчиков модалки
    modal.querySelectorAll("[data-utb-source]").forEach(btn => {
      btn.addEventListener("click", () => {
        if (btn.disabled) return;
        utbState.source = btn.getAttribute("data-utb-source");
        renderUtbDynamicSections();
      });
    });

    modal.querySelectorAll("[data-utb-orient]").forEach(btn => {
      btn.addEventListener("click", () => {
        utbState.orientation = btn.getAttribute("data-utb-orient");
        renderUtbDynamicSections();
      });
    });

    const resetExpBtn = document.getElementById("utbResetExpressFiltersBtn");
    if (resetExpBtn) resetExpBtn.onclick = resetUtbExpressFilters;

    const debtBtn = document.getElementById("utbDebtOnlyToggleBtn");
    if (debtBtn) {
      debtBtn.onclick = () => {
        utbState.filters.debtOnly = !utbState.filters.debtOnly;
        renderUtbExpressFilters();
        renderUtbDynamicSections();
      };
    }

    const searchInp = document.getElementById("utbFieldSearchInput");
    if (searchInp) {
      searchInp.addEventListener("input", () => {
        utbState.fieldSearch = searchInp.value;
        renderUtbColumnsPanels();
      });
    }

    const selAllBtn = document.getElementById("utbSelectAllColsBtn");
    if (selAllBtn) {
      selAllBtn.onclick = () => {
        utbState.columns = UTB_COLUMNS_CATALOG.map(c => c.key);
        utbState.activePresetId = "";
        renderUtbPresetsBar();
        renderUtbColumnsPanels();
        renderUtbDynamicSections();
      };
    }

    const clearColsBtn = document.getElementById("utbClearColsBtn");
    if (clearColsBtn) {
      clearColsBtn.onclick = () => {
        utbState.columns = ["num", "name"];
        utbState.activePresetId = "";
        renderUtbPresetsBar();
        renderUtbColumnsPanels();
        renderUtbDynamicSections();
      };
    }

    const titleInp = document.getElementById("utbDocTitleInput");
    if (titleInp) {
      titleInp.addEventListener("input", () => {
        utbState.docTitle = titleInp.value;
      });
    }

    const savePresetBtn = document.getElementById("utbConfirmSavePresetBtn");
    const newPresetInp = document.getElementById("utbNewPresetNameInput");
    const savePresetAction = () => {
      const name = String(newPresetInp ? newPresetInp.value : "").trim();
      if (!name) {
        showToast(t("Введите название пресета", "Şablon nomini kiriting"), { type: "warning" });
        return;
      }
      if (!utbState.columns.length) {
        showToast(t("Выберите хотя бы один столбец", "Kamida bitta ustun tanlang"), { type: "warning" });
        return;
      }
      const includeFilters = Boolean(document.getElementById("utbSavePresetWithFilters")?.checked);
      const list = loadUtbUserPresets();
      const item = {
        id: `utb_pr_${Date.now()}`,
        builtin: false,
        name,
        docTitle: (utbState.docTitle || "").trim() || name,
        columns: [...utbState.columns],
        orientation: utbState.orientation,
        filters: includeFilters ? { ...utbState.filters } : {}
      };
      list.unshift(item);
      saveUtbUserPresets(list);
      utbState.activePresetId = item.id;
      utbState.savePresetOpen = false;
      const box = document.getElementById("utbSavePresetInline");
      if (box) box.classList.add("hidden");
      renderUtbPresetsBar();
      showToast(`${t("Пресет сохранён", "Şablon saqlandi")}: «${name}»`);
    };
    if (savePresetBtn) savePresetBtn.onclick = savePresetAction;
    if (newPresetInp) {
      newPresetInp.addEventListener("keydown", (e) => {
        if (e.key === "Enter") { e.preventDefault(); savePresetAction(); }
      });
    }

    renderUtbPresetsBar();
    renderUtbExpressFilters();
    renderUtbColumnsPanels();
    renderUtbDynamicSections();
    modal.classList.remove("hidden");
  };

  function injectUrgentTableBuilderButton() {
    if (activeStudentSubtab !== "all") return;
    const filtersBar = document.querySelector("#studentsAllToolbar .st-all-filters");
    if (!filtersBar) return;
    let btn = document.getElementById("stUrgentTableBuilderBtn");
    const langKey = typeof currentLang !== "undefined" ? String(currentLang) : "ru";
    if (btn && btn.parentElement === filtersBar && btn.dataset.utbLang === langKey) {
      return;
    }
    if (!btn) {
      btn = document.createElement("button");
      btn.type = "button";
      btn.id = "stUrgentTableBuilderBtn";
      btn.className = "utb-btn-trigger";
      btn.onclick = () => openUrgentTableBuilderModal("filtered");
      const csvBtn = document.getElementById("stExportCsvBtn");
      if (csvBtn && csvBtn.parentElement === filtersBar) {
        filtersBar.insertBefore(btn, csvBtn);
      } else {
        filtersBar.appendChild(btn);
      }
    }
    const lbl = t("Конструктор таблиц", "Jadval konstruktori");
    const tip = t(
      "Конструктор срочных таблиц: выбор нужных столбцов, порядок и экспорт в Excel / Word",
      "Tezkor jadvallar konstruktori: kerakli ustunlarni tanlaş, tartib va Excel / Word ga yuklaş"
    );
    btn.dataset.utbLang = langKey;
    btn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M3 5a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v14a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-14z"/><path d="M3 10h18"/><path d="M10 3v18"/></svg><span>${lbl}</span>`;
    btn.setAttribute(btn.hasAttribute("data-smart-title") ? "data-smart-title" : "title", tip);
  }

  ensureEnhancementsStyles();
  restoreSavedThemePreference();
  ensureAuthMeshAura();
  ensureTopProgressBar();
  ensureAccentPickerControl();
  applyPortalAccent(getSavedPortalAccent(), false);
  initStudentHoverCardListeners();
  initStudentContextMenuListener();
  ensureScrollTopProgressBtn();
  ensureLightboxProControls();
  bindGlobalSearchKeyboardNav();
  renderPortalLegalDisclaimer();
  updateDynamicPortalLogo();
  syncProfileMenuMindmapAndDrive();
  normalizeExcelCsvButtonLabels(document);
  renderFilterPresetsBar();
  injectBulkCheckboxesIntoStudentsTable();
  hideHemisScheduleSubtab();
  ensureSubtabSmartToolbar();
  stretchSubtabSearchInputs();
  fixReactionFilterMenuAlignment();
  injectExecutiveOnePagerButton();
  patchStudentHousingModalUi();
  transformStudentRowActionsToDropdown();
  enhanceRenderedTelegramPosts();
  injectDuplicateAuditorButtons();
  syncScrollVisuals();
  if (typeof updateChatIndicators === "function") updateChatIndicators();
  requestAnimationFrame(fitTutorKpiTableHeight);
  window.addEventListener("resize", fitTutorKpiTableHeight);
  const shellEl = document.getElementById("appShell");
  if (shellEl && typeof MutationObserver !== "undefined") {
    let _emptyObsRaf = 0;
    const emptyObs = new MutationObserver(() => {
      if (_emptyObsRaf) return;
      _emptyObsRaf = requestAnimationFrame(() => {
        _emptyObsRaf = 0;
        emptyObs.disconnect();
        try {
          transformStudentRowActionsToDropdown();
          enhanceRenderedTelegramPosts();
          syncProfileMenuMindmapAndDrive();
          normalizeExcelCsvButtonLabels(shellEl);
          hideHemisScheduleSubtab();
          if (activeStudentSubtab === "all") {
            injectBulkCheckboxesIntoStudentsTable();
            injectUrgentTableBuilderButton();
          } else {
            ensureSubtabSmartToolbar();
            stretchSubtabSearchInputs();
          }
          fixReactionFilterMenuAlignment();
          injectExecutiveOnePagerButton();
          patchStudentHousingModalUi();
          upgradePlainEmptyStates();
          fitTutorKpiTableHeight();
        } finally {
          emptyObs.observe(shellEl, { childList: true, subtree: true });
        }
      });
    });
    emptyObs.observe(shellEl, { childList: true, subtree: true });
  }
  document.addEventListener("click", (e) => {
    if (e.target && e.target.closest && e.target.closest("header.topbar")) {
      setTimeout(() => {
        if (typeof syncProfileMenuMindmapAndDrive === "function") syncProfileMenuMindmapAndDrive();
      }, 0);
    }
    setTimeout(() => {
      if (typeof fixReactionFilterMenuAlignment === "function") fixReactionFilterMenuAlignment();
    }, 0);
  });
  if (typeof MutationObserver !== "undefined") {
    const modalPatchObs = new MutationObserver(() => {
      patchStudentHousingModalUi();
    });
    modalPatchObs.observe(document.body, { childList: true, subtree: true });
  }
  if (currentUser) tryOpenPendingQrRoom();
})();
