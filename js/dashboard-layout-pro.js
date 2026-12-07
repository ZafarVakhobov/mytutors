// ==================== DASHBOARD LAYOUT PRO (js/dashboard-layout-pro.js) ====================
// 1. «Индекс риска» + «Пульс групп» в одну строку (экономия места).
// 2. Модаль «Тихие студенты»: современный заголовок, аккуратный скроллбар внутри окна.
// 3. Кнопка «Настройка виджетов» рядом со сворачиванием: гибкое скрытие/показ виджетов
//    дашборда в реальном времени, без перезагрузки (сохраняется per-user).
(function initDashboardLayoutPro() {
  if (window.__dashboardLayoutProLoaded) return;
  window.__dashboardLayoutProLoaded = true;

  const HIDDEN_KEY_PREFIX = "mytutors_dash_hidden_widgets_v1_";
  const ROW_ID = "dashRiskPulseRow";

  // ---------- 0. ХЕЛПЕРЫ ----------
  function tr(ru, oz) {
    if (typeof window.t === "function") { try { return window.t(ru, oz); } catch (_) {} }
    return (typeof currentLang !== "undefined" && currentLang === "oz") ? oz : ru;
  }
  function isOz() { return typeof currentLang !== "undefined" && currentLang === "oz"; }
  function esc(s) {
    return String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function getMe() { try { return typeof currentUser !== "undefined" ? currentUser : null; } catch (_) { return null; } }
  function sound(kind) { try { if (window.portalUiSounds) window.portalUiSounds.play(kind || "tap"); } catch (_) {} }
  function getDash() { return document.getElementById("view-dashboard"); }

  const IC = {
    sliders: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 21v-7"/><path d="M4 10v-7"/><path d="M12 21v-9"/><path d="M12 8v-5"/><path d="M20 21v-5"/><path d="M20 12v-9"/><path d="M1 14h6"/><path d="M9 8h6"/><path d="M17 16h6"/></svg>`,
    kpi: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><path d="M7 15l4 -6l4 3l5 -7"/></svg>`,
    charts: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0"/><path d="M12 3v9l6.3 6.3"/></svg>`,
    route: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 17m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/><path d="M17 7m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/><path d="M5 17h6a4 4 0 0 0 4 -4v-2a4 4 0 0 1 4 -4h0"/></svg>`,
    calendar: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5m0 2a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2z"/><path d="M16 3v4"/><path d="M8 3v4"/><path d="M4 11h16"/></svg>`,
    news: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 6h3a2 2 0 0 1 2 2v11a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2h9a2 2 0 0 1 2 2v14"/><path d="M8 8h4"/><path d="M8 12h4"/><path d="M8 16h4"/></svg>`,
    alert: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 9v4"/><path d="M10.363 3.591l-8.106 13.534a1.914 1.914 0 0 0 1.636 2.871h16.214a1.914 1.914 0 0 0 1.636 -2.87l-8.106 -13.536a1.914 1.914 0 0 0 -3.274 0z"/><path d="M12 16h.01"/></svg>`,
    traffic: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"/><path d="M12 12m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"/><path d="M12 21m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"/></svg>`,
    pulse: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12h4l3 8l4 -16l3 8h4"/></svg>`,
    plan: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5h-2a2 2 0 0 0 -2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-12a2 2 0 0 0 -2 -2h-2"/><path d="M9 3m0 2a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2v0a2 2 0 0 1 -2 2h-2a2 2 0 0 1 -2 -2z"/><path d="M9 12l2 2l4 -4"/></svg>`,
    camera: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 7h1a2 2 0 0 0 2 -2a1 1 0 0 1 1 -1h6a1 1 0 0 1 1 1a2 2 0 0 0 2 2h1a2 2 0 0 1 2 2v9a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-9a2 2 0 0 1 2 -2"/><path d="M9 13a3 3 0 1 0 6 0a3 3 0 0 0 -6 0"/></svg>`,
    trophy: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 21h8"/><path d="M12 17v4"/><path d="M7 4h10"/><path d="M17 4v8a5 5 0 0 1 -10 0v-8"/><path d="M5 9m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/><path d="M19 9m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/></svg>`,
    history: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 8v4l3 3"/><path d="M3.05 11a9 9 0 1 1 .5 4m-.5 5v-5h5"/></svg>`,
    gift: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8m0 1a1 1 0 0 1 1 -1h16a1 1 0 0 1 1 1v2a1 1 0 0 1 -1 1h-16a1 1 0 0 1 -1 -1z"/><path d="M12 8v13"/><path d="M19 12v7a2 2 0 0 1 -2 2h-10a2 2 0 0 1 -2 -2v-7"/><path d="M7.5 8a2.5 2.5 0 0 1 0 -5a4.8 8 0 0 1 4.5 5a4.8 8 0 0 1 4.5 -5a2.5 2.5 0 0 1 0 5"/></svg>`,
    feed: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6h16"/><path d="M4 12h10"/><path d="M4 18h7"/><path d="M18 15l3 3l-3 3"/></svg>`,
    close: `<svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6l-12 12"/><path d="M6 6l12 12"/></svg>`
  };

  // ---------- 1. РЕЕСТР ВИДЖЕТОВ ДАШБОРДА ----------
  function findGroupPulseContainer() {
    const ids = ["clGroupPulseHost", "clGroupPulseWidget", "clGroupPulseContainer", "groupPulseContainer"];
    for (const id of ids) {
      const el = document.getElementById(id);
      if (el) return el;
    }
    const dash = getDash();
    if (!dash) return null;
    const titles = dash.querySelectorAll(".card-title");
    for (const t of titles) {
      if (/pulsi|пульс\s+групп/i.test(t.textContent || "")) {
        let el = t;
        while (el.parentElement && el.parentElement !== dash) el = el.parentElement;
        if (el.parentElement === dash) return el;
      }
    }
    return null;
  }

  const WIDGETS = [
    { id: "kpiGrid",      sel: ".kpi-grid",                       icon: IC.kpi,     c: "#ff6b3d", group: "main",
      ru: "KPI-карточки", oz: "KPI kartalari", dRu: "Студенты, посты, волонтёры, мониторинг", dOz: "Talabalar, postlar, volontyorlar, monitoring" },
    { id: "chartsGrid",   sel: ".charts-grid",                    icon: IC.charts,  c: "#2563eb", group: "main",
      ru: "Графики", oz: "Grafiklar", dRu: "Активность по месяцам и распределение студентов", dOz: "Oylik faollik va talabalar taqsimoti" },
    { id: "semesterRibbon", sel: "#clSemesterRibbonHost",         icon: IC.route,   c: "#7c3aed", group: "main",
      ru: "Лента учебного года", oz: "Öquv yili lentasi", dRu: "Фазы года, обратный отсчёт, действия", dOz: "Yil fazalari, sanoq, amallar" },
    { id: "myDay",        sel: "#atmMyDaySection",                icon: IC.calendar,c: "#0ea5e9", group: "main",
      ru: "Мой день", oz: "Mening kunim", dRu: "Дни рождения, дедлайны, обходы, непрочитанные", dOz: "Tuğilgan kunlar, muddatlar, obxodlar" },
    { id: "newsTicker",   sel: "#atmNewsTickerBar",               icon: IC.news,    c: "#f59e0b", group: "main",
      ru: "Лента новостей", oz: "Yangiliklar lentasi", dRu: "Бегущая строка RSS и Telegram-каналов", dOz: "RSS va Telegram kanallari satiri" },
    { id: "attention",    sel: "#attentionAlertsContainer",       icon: IC.alert,   c: "#ef4444", group: "mon",
      ru: "Требует внимания", oz: "E’tibor talab qiladi", dRu: "Контроль сроков проверок и полноты базы", dOz: "Tekşiruv muddatlari nazorati" },
    { id: "risk",         sel: "#riskTrafficLightContainer",      icon: IC.traffic, c: "#10b981", group: "mon",
      ru: "Индекс риска", oz: "Xavf indeksi", dRu: "Светофор рисков студентов", dOz: "Talabalar xavf svetofori" },
    { id: "groupPulse",   find: findGroupPulseContainer,          icon: IC.pulse,   c: "#06b6d4", group: "mon",
      ru: "Пульс групп", oz: "Guruhlar pulsi", dRu: "Кто «остывает»: активность групп за 12 недель", dOz: "Qaysi guruhlar «sovyapti»: 12 hafta faolligi" },
    { id: "inspectionPlan", sel: "#inspectionPlanContainer",      icon: IC.plan,    c: "#d97706", group: "mon",
      ru: "План-график обходов", oz: "Obxodlar rejasi", dRu: "Контроль 30 дней по комнатам и аренде", dOz: "30 kunlik nazorat" },
    { id: "visitPhotos",  sel: "#visitPhotosFeedContainer",       icon: IC.camera,  c: "#8b5cf6", group: "mon",
      ru: "Лента фото обходов", oz: "Obxod rasmlari", dRu: "Горизонтальная карусель фотографий", dOz: "Fotosuratlar karuseli" },
    { id: "socialRating", sel: "#saDashboardRatingWidgetContainer", icon: IC.trophy,c: "#db2777", group: "rate",
      ru: "Рейтинг соц. активности", oz: "Ijtimoiy faollik reytingi", dRu: "ТОП-5 и кандидаты на грант (№186)", dOz: "TOP-5 va grantga nomzodlar (186)" },
    { id: "tutorKpi",     sel: "#tutorKpiRatingContainer",        icon: IC.trophy,  c: "#059669", group: "rate",
      ru: "KPI-рейтинг", oz: "KPI reytingi", dRu: "Таблицы эффективности сотрудников (№656)", dOz: "Xodimlar samaradorligi (656)" },
    { id: "kpiHistory",   sel: "#kpiHistoryChartContainer",       icon: IC.history, c: "#6366f1", group: "rate",
      ru: "История KPI", oz: "KPI tarixi", dRu: "Динамика KPI по месяцам", dOz: "Oylar böyiça KPI dinamikasi" },
    { id: "birthdays",    sel: "#birthdaysWidgetContainer",       icon: IC.gift,    c: "#ec4899", group: "rate",
      ru: "Дни рождения (7 дней)", oz: "Tuğilgan kunlar (7 kun)", dRu: "Студенты и сотрудники", dOz: "Talabalar va xodimlar" },
    { id: "activityFeed", sel: "#activityFeedContainer",          icon: IC.feed,    c: "#64748b", group: "rate",
      ru: "Что нового", oz: "Sönggi özgarişlar", dRu: "Лента действий сотрудников", dOz: "Xodimlar harakatlari lentasi" }
  ];

  function resolveWidgetEl(w) {
    if (w.find) { try { return w.find(); } catch (_) { return null; } }
    if (w.sel) {
      if (w.sel.startsWith("#")) return document.getElementById(w.sel.slice(1));
      const dash = getDash();
      return dash ? dash.querySelector(w.sel) : null;
    }
    return null;
  }

  // ---------- 2. СОСТОЯНИЕ СКРЫТЫХ ВИДЖЕТОВ (PER-USER) ----------
  let _stateUserId = "";
  let _hidden = new Set();

  function loadHiddenState() {
    const me = getMe();
    const uid = me ? me.id : "";
    if (uid === _stateUserId) return;
    _stateUserId = uid;
    _hidden = new Set();
    if (!uid) return;
    try {
      const arr = JSON.parse(localStorage.getItem(HIDDEN_KEY_PREFIX + uid) || "[]");
      if (Array.isArray(arr)) arr.forEach(id => { if (WIDGETS.some(w => w.id === id)) _hidden.add(id); });
    } catch (_) {}
  }
  function saveHiddenState() {
    if (!_stateUserId) return;
    try { localStorage.setItem(HIDDEN_KEY_PREFIX + _stateUserId, JSON.stringify([..._hidden])); } catch (_) {}
  }

  // ---------- 3. СТИЛИ ----------
  function ensureStyles() {
    let st = document.getElementById("dashLayoutProStyles");
    if (!st) {
      st = document.createElement("style");
      st.id = "dashLayoutProStyles";
      document.head.appendChild(st);
    }
    st.textContent = `
      /* ===== 1. ОБЩАЯ СТРОКА: ИНДЕКС РИСКА + ПУЛЬС ГРУПП ===== */
      #${ROW_ID} {
        display: grid;
        grid-template-columns: minmax(300px, 0.72fr) minmax(0, 1.28fr);
        gap: 20px;
        align-items: stretch;
        margin: 0 0 20px;
      }
      #${ROW_ID} > * { min-width: 0; margin: 0 !important; }
      #${ROW_ID} > * > .bento-card { height: 100%; box-sizing: border-box; }
      #${ROW_ID}.single { grid-template-columns: 1fr; }
      @media (max-width: 1100px) {
        #${ROW_ID} { grid-template-columns: 1fr; }
      }
      @media (min-width: 1101px) {
        #${ROW_ID}:not(.single) .risk-strip-card {
          flex-direction: column;
          align-items: stretch;
          justify-content: flex-start;
          gap: 16px;
        }
        #${ROW_ID}:not(.single) .risk-strip-card .risk-pills-row {
          flex-direction: column;
          align-items: stretch;
          gap: 10px;
          margin-top: auto;
        }
        #${ROW_ID}:not(.single) .risk-stat-pill {
          width: 100%;
          height: 46px;
          justify-content: flex-start;
          padding: 0 15px;
          font-size: 13.5px;
          border-radius: 13px;
        }
        #${ROW_ID}:not(.single) .risk-stat-pill .risk-dot { width: 10px; height: 10px; }
      }

      /* ===== 2. МОДАЛЬ «ТИХИЕ СТУДЕНТЫ»: ЗАГОЛОВОК + СКРОЛЛ ===== */
      .clq-pro-box {
        overflow: hidden !important;
        border-radius: 22px !important;
        display: flex;
        flex-direction: column;
      }
      .clq-pro-head {
        background: linear-gradient(120deg, rgba(16,185,129,0.10), rgba(56,189,248,0.07) 60%, transparent);
        border-bottom: 1px solid var(--border) !important;
        padding: 16px 20px !important;
      }
      body.dark .clq-pro-head {
        background: linear-gradient(120deg, rgba(16,185,129,0.16), rgba(56,189,248,0.10) 60%, transparent);
      }
      .clq-pro-head-left { display: flex; align-items: center; gap: 13px; min-width: 0; }
      .clq-pro-ico {
        width: 44px; height: 44px; border-radius: 14px; flex-shrink: 0;
        display: inline-flex; align-items: center; justify-content: center; color: #fff;
        background: linear-gradient(135deg, #10b981, #0ea5e9);
        box-shadow: 0 8px 20px rgba(16,185,129,0.32);
      }
      .clq-pro-head .modal-title { font-size: 16px !important; letter-spacing: -0.01em; }
      .clq-pro-head .st-meta, .clq-pro-head .card-sub { font-size: 12px; }
      .clq-pro-head .icon-circle-btn { background: var(--surface); flex-shrink: 0; }
      .clq-pro-box .modal-body { min-height: 0; padding: 14px 16px 18px 20px !important; }
      .clq-pro-list,
      .clq-pro-box .modal-body {
        scrollbar-width: thin !important;
        scrollbar-color: rgba(100,116,139,0.38) transparent !important;
        overscroll-behavior: contain;
        scrollbar-gutter: stable;
      }
      body.dark .clq-pro-list,
      body.dark .clq-pro-box .modal-body {
        scrollbar-color: rgba(148,163,184,0.30) transparent !important;
      }
      .clq-pro-list::-webkit-scrollbar,
      .clq-pro-box .modal-body::-webkit-scrollbar { width: 6px !important; height: 6px !important; }
      .clq-pro-list::-webkit-scrollbar-track,
      .clq-pro-box .modal-body::-webkit-scrollbar-track { background: transparent !important; }
      .clq-pro-list::-webkit-scrollbar-thumb,
      .clq-pro-box .modal-body::-webkit-scrollbar-thumb {
        background: rgba(100,116,139,0.34) !important;
        border-radius: 999px !important;
      }
      .clq-pro-list::-webkit-scrollbar-thumb:hover,
      .clq-pro-box .modal-body::-webkit-scrollbar-thumb:hover {
        background: rgba(var(--accent-rgb,255,107,61),0.62) !important;
      }
      body.dark .clq-pro-list::-webkit-scrollbar-thumb,
      body.dark .clq-pro-box .modal-body::-webkit-scrollbar-thumb {
        background: rgba(148,163,184,0.28) !important;
      }
      .clq-pro-list { max-height: min(62vh, 560px); padding-right: 8px; }
      .clq-pro-row { border-radius: 12px !important; transition: border-color .15s ease, transform .15s ease, box-shadow .15s ease; }
      .clq-pro-row:hover {
        border-color: rgba(var(--accent-rgb,255,107,61),0.45) !important;
        transform: translateY(-1px);
        box-shadow: 0 6px 16px rgba(15,23,42,0.06);
      }

      /* ===== 3. НАСТРОЙКА ВИДЖЕТОВ ===== */
      #dashWidgetSettingsModal { z-index: 1470 !important; }
      #dashWidgetSettingsModal .modal-box { max-width: 640px; width: min(95vw, 640px); overflow: hidden; }
      .dws-head {
        display: flex; align-items: center; justify-content: space-between; gap: 12px;
        padding: 16px 20px;
        background: linear-gradient(120deg, rgba(var(--accent-rgb,255,107,61),0.10), rgba(56,189,248,0.06) 65%, transparent);
        border-bottom: 1px solid var(--border);
      }
      .dws-head-left { display: flex; align-items: center; gap: 13px; min-width: 0; }
      .dws-head-ico {
        width: 44px; height: 44px; border-radius: 14px; flex-shrink: 0; color: #fff;
        display: inline-flex; align-items: center; justify-content: center;
        background: linear-gradient(135deg, var(--accent,#ff6b3d), #f59e0b);
        box-shadow: 0 8px 20px rgba(var(--accent-rgb,255,107,61),0.32);
      }
      .dws-title { font-size: 16px; font-weight: 800; color: var(--text); letter-spacing: -0.01em; }
      .dws-sub { font-size: 12px; color: var(--text-muted); margin-top: 2px; }
      .dws-counter-chip {
        display: inline-flex; align-items: center; gap: 5px; height: 26px; padding: 0 11px;
        border-radius: 999px; font-size: 11.5px; font-weight: 800; white-space: nowrap;
        background: rgba(var(--accent-rgb,255,107,61),0.12);
        border: 1px solid rgba(var(--accent-rgb,255,107,61),0.3);
        color: var(--accent,#ff6b3d); font-variant-numeric: tabular-nums;
      }
      .dws-quick-row { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; padding: 12px 20px 0; }
      .dws-body { padding: 12px 20px 18px; overflow-y: auto; max-height: min(62vh, 560px); scrollbar-width: thin; scrollbar-color: rgba(100,116,139,0.35) transparent; }
      .dws-section-title {
        font-size: 10.5px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.06em;
        color: var(--text-muted); margin: 12px 2px 7px;
      }
      .dws-section-title:first-child { margin-top: 0; }
      .dws-row {
        display: flex; align-items: center; gap: 12px;
        padding: 10px 12px; border-radius: 14px;
        background: var(--surface-alt); border: 1px solid var(--border);
        margin-bottom: 7px; transition: border-color .16s ease, opacity .2s ease;
      }
      .dws-row:hover { border-color: rgba(var(--accent-rgb,255,107,61),0.4); }
      .dws-ico {
        width: 36px; height: 36px; border-radius: 11px; flex-shrink: 0;
        display: inline-flex; align-items: center; justify-content: center;
        color: var(--c1, var(--accent)); background: color-mix(in srgb, var(--c1, var(--accent)) 13%, transparent);
        transition: filter .2s ease, opacity .2s ease;
      }
      .dws-txt { flex: 1; min-width: 0; }
      .dws-name { font-size: 13px; font-weight: 700; color: var(--text); line-height: 1.25; }
      .dws-desc { font-size: 11px; color: var(--text-muted); margin-top: 1px; line-height: 1.3; }
      .dws-row.off .dws-ico { filter: grayscale(0.85); opacity: 0.5; }
      .dws-row.off .dws-name, .dws-row.off .dws-desc { opacity: 0.55; }
      .dws-switch {
        position: relative; width: 40px; height: 23px; border-radius: 999px; flex-shrink: 0;
        border: none; background: var(--border); cursor: pointer; transition: background .2s ease;
      }
      .dws-switch::after {
        content: ""; position: absolute; top: 2.5px; left: 2.5px; width: 18px; height: 18px;
        border-radius: 50%; background: #fff; box-shadow: 0 1px 3px rgba(15,23,42,0.3);
        transition: transform .22s cubic-bezier(.22,1,.36,1);
      }
      .dws-switch.on { background: var(--accent,#ff6b3d); }
      .dws-switch.on::after { transform: translateX(17px); }
      .dws-foot {
        display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap;
        padding: 13px 20px; border-top: 1px solid var(--border);
      }
      @media (prefers-reduced-motion: reduce) {
        .dws-switch::after, .clq-pro-row, .dws-row { transition: none !important; }
      }
    `;
  }

  // ---------- 4. ОБЪЕДИНЕНИЕ «РИСК + ПУЛЬС» В ОДНУ СТРОКУ ----------
  function ensureRiskPulseRow() {
    const dash = getDash();
    const risk = document.getElementById("riskTrafficLightContainer");
    if (!dash || !risk) return;
    const pulse = findGroupPulseContainer();

    let row = document.getElementById(ROW_ID);
    if (!row) {
      row = document.createElement("div");
      row.id = ROW_ID;
      risk.parentNode.insertBefore(row, risk);
    }
    if (risk.parentElement !== row) row.appendChild(risk);
    if (pulse && pulse.parentElement !== row) row.appendChild(pulse);
    updateRowVisibility(row, pulse);
  }

  function updateRowVisibility(row, pulse) {
    row = row || document.getElementById(ROW_ID);
    if (!row) return;
    pulse = pulse || findGroupPulseContainer();
    const riskVisible = !_hidden.has("risk");
    const pulseVisible = pulse && !_hidden.has("groupPulse");
    const visibleCnt = (riskVisible ? 1 : 0) + (pulseVisible ? 1 : 0);
    row.style.display = visibleCnt === 0 ? "none" : "";
    row.classList.toggle("single", visibleCnt === 1);
  }

  // ---------- 5. ПРИМЕНЕНИЕ ВИДИМОСТИ ВИДЖЕТОВ ----------
  function applyVisibility() {
    WIDGETS.forEach(w => {
      const el = resolveWidgetEl(w);
      if (!el) return;
      el.style.display = _hidden.has(w.id) ? "none" : "";
    });
    updateRowVisibility();
  }

  function notifyChartsResize() {
    clearTimeout(notifyChartsResize._t);
    notifyChartsResize._t = setTimeout(() => {
      try { window.dispatchEvent(new Event("resize")); } catch (_) {}
    }, 80);
  }

  // ---------- 6. МОДАЛЬ «ТИХИЕ СТУДЕНТЫ» ----------
  function findQuietModal() {
    const ids = ["clQuietStudentsModal", "clQuietModal", "clGroupPulseModal", "clPulseQuietModal"];
    for (const id of ids) {
      const m = document.getElementById(id);
      if (m && !m.classList.contains("hidden")) return m;
    }
    const modals = document.querySelectorAll(".modal-backdrop:not(.hidden)");
    for (const m of modals) {
      const title = m.querySelector(".modal-title");
      if (title && /tinch talabalar|тихие студенты|quiet students/i.test(title.textContent || "")) return m;
    }
    return null;
  }

  function enhanceQuietModal() {
    const modal = findQuietModal();
    if (!modal) return;
    const box = modal.querySelector(".modal-box");
    if (!box) return;
    box.classList.add("clq-pro-box");

    const head = box.querySelector(".modal-head");
    if (head && !head.classList.contains("clq-pro-head")) {
      head.classList.add("clq-pro-head");
      const left = head.firstElementChild;
      if (left) {
        left.classList.add("clq-pro-head-left");
        const ico = document.createElement("span");
        ico.className = "clq-pro-ico";
        ico.innerHTML = IC.pulse.replace('width="16" height="16"', 'width="21" height="21"');
        left.insertBefore(ico, left.firstChild);
      }
    }

    const candidates = [box.querySelector(".modal-body"), ...box.querySelectorAll("div, ul, section")].filter(Boolean);
    candidates.forEach(el => {
      let cs;
      try { cs = getComputedStyle(el); } catch (_) { return; }
      if (/(auto|scroll)/.test(cs.overflowY)) {
        el.classList.add("clq-pro-list");
        el.querySelectorAll(":scope > *").forEach(row => {
          if (row.querySelector && row.querySelector("button")) row.classList.add("clq-pro-row");
        });
      }
    });
  }

  // ---------- 7. КНОПКА И МОДАЛКА НАСТРОЙКИ ВИДЖЕТОВ ----------
  function ensureSettingsButton() {
    const bar = document.getElementById("dashboardFilters");
    if (!bar || !getMe()) return;
    let btn = document.getElementById("dashWidgetSettingsBtn");
    if (!btn) {
      btn = document.createElement("button");
      btn.type = "button";
      btn.id = "dashWidgetSettingsBtn";
      btn.className = "btn-export";
      btn.style.height = "40px";
      btn.onclick = () => window.openDashboardWidgetSettings();
      bar.appendChild(btn);
    }
    const collapseBtn = document.getElementById("dashToggleAllWidgetsBtn");
    if (collapseBtn && collapseBtn.parentElement === bar) {
      if (btn.previousElementSibling !== collapseBtn) collapseBtn.insertAdjacentElement("afterend", btn);
    }
    const lbl = tr("Настройка виджетов", "Vidjetlarni sozlaş");
    if (btn.dataset.lbl !== lbl) {
      btn.dataset.lbl = lbl;
      btn.innerHTML = `${IC.sliders}<span>${esc(lbl)}</span>`;
      btn.setAttribute("title", tr("Выберите, какие виджеты показывать на дашборде", "Boshqaruv panelida qaysi vidjetlar körinişini tanlang"));
    }
  }

  function getGroupTitle(g) {
    if (g === "main") return tr("Основные блоки", "Asosiy bloklar");
    if (g === "mon") return tr("Мониторинг и контроль", "Monitoring va nazorat");
    return tr("Рейтинги и активность", "Reytinglar va faollik");
  }

  function renderSettingsBody() {
    const modal = document.getElementById("dashWidgetSettingsModal");
    if (!modal) return;
    const body = modal.querySelector(".dws-body");
    const counter = modal.querySelector(".dws-counter-chip");
    if (!body) return;
    const visibleCnt = WIDGETS.length - _hidden.size;
    if (counter) counter.textContent = `${visibleCnt} / ${WIDGETS.length}`;

    let html = "";
    ["main", "mon", "rate"].forEach(g => {
      html += `<div class="dws-section-title">${esc(getGroupTitle(g))}</div>`;
      WIDGETS.filter(w => w.group === g).forEach(w => {
        const on = !_hidden.has(w.id);
        html += `
          <div class="dws-row ${on ? "" : "off"}" data-dws-row="${w.id}">
            <span class="dws-ico" style="--c1:${w.c};">${w.icon}</span>
            <span class="dws-txt">
              <span class="dws-name">${esc(tr(w.ru, w.oz))}</span>
              <span class="dws-desc">${esc(tr(w.dRu, w.dOz))}</span>
            </span>
            <button type="button" class="dws-switch ${on ? "on" : ""}" role="switch" aria-checked="${on}" data-dws-toggle="${w.id}" title="${on ? tr("Скрыть виджет", "Vidjetni yashiriş") : tr("Показать виджет", "Vidjetni körsatiş")}"></button>
          </div>
        `;
      });
    });
    body.innerHTML = html;

    body.querySelectorAll("[data-dws-toggle]").forEach(sw => {
      sw.addEventListener("click", () => {
        const id = sw.getAttribute("data-dws-toggle");
        if (_hidden.has(id)) _hidden.delete(id); else _hidden.add(id);
        saveHiddenState();
        applyVisibility();
        notifyChartsResize();
        sound("tap");
        const on = !_hidden.has(id);
        sw.classList.toggle("on", on);
        sw.setAttribute("aria-checked", String(on));
        const row = body.querySelector(`[data-dws-row="${id}"]`);
        if (row) row.classList.toggle("off", !on);
        if (counter) counter.textContent = `${WIDGETS.length - _hidden.size} / ${WIDGETS.length}`;
      });
    });
  }

  window.openDashboardWidgetSettings = function() {
    loadHiddenState();
    ensureStyles();
    let modal = document.getElementById("dashWidgetSettingsModal");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "dashWidgetSettingsModal";
      modal.className = "modal-backdrop hidden";
      modal.addEventListener("click", (e) => { if (e.target === modal) modal.classList.add("hidden"); });
      document.body.appendChild(modal);
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && !modal.classList.contains("hidden")) modal.classList.add("hidden");
      });
    }
    modal.innerHTML = `
      <div class="modal-box" onclick="event.stopPropagation()">
        <div class="dws-head">
          <div class="dws-head-left">
            <span class="dws-head-ico">${IC.sliders.replace('width="16" height="16"', 'width="21" height="21"')}</span>
            <div>
              <div class="dws-title">${tr("Настройка дашборда", "Boshqaruv panelini sozlaş")}</div>
              <div class="dws-sub">${tr("Изменения применяются мгновенно и сохраняются для вашего профиля", "Özgarişlar darhol qöllanadi va profilingiz uçun saqlanadi")}</div>
            </div>
          </div>
          <div style="display:inline-flex; align-items:center; gap:8px;">
            <span class="dws-counter-chip"></span>
            <button type="button" class="icon-circle-btn sm" id="dwsCloseBtn">${IC.close}</button>
          </div>
        </div>
        <div class="dws-quick-row">
          <button type="button" class="btn-export sm" id="dwsShowAllBtn">${tr("Показать все", "Barçasini körsatiş")}</button>
          <button type="button" class="btn-export sm" id="dwsHideAllBtn">${tr("Скрыть все", "Barçasini yashiriş")}</button>
        </div>
        <div class="dws-body"></div>
        <div class="dws-foot">
          <button type="button" class="btn-export" id="dwsResetBtn">${tr("Сбросить по умолчанию", "Standart holatga qaytariş")}</button>
          <button type="button" class="btn-orange" id="dwsDoneBtn">${tr("Готово", "Tayyor")}</button>
        </div>
      </div>
    `;
    const close = () => { modal.classList.add("hidden"); sound("tap"); };
    modal.querySelector("#dwsCloseBtn").onclick = close;
    modal.querySelector("#dwsDoneBtn").onclick = close;
    modal.querySelector("#dwsShowAllBtn").onclick = () => {
      _hidden.clear(); saveHiddenState(); applyVisibility(); notifyChartsResize(); sound("save"); renderSettingsBody();
    };
    modal.querySelector("#dwsHideAllBtn").onclick = () => {
      WIDGETS.forEach(w => _hidden.add(w.id)); saveHiddenState(); applyVisibility(); notifyChartsResize(); sound("tap"); renderSettingsBody();
    };
    modal.querySelector("#dwsResetBtn").onclick = () => {
      _hidden.clear(); saveHiddenState(); applyVisibility(); notifyChartsResize(); sound("save"); renderSettingsBody();
    };
    renderSettingsBody();
    modal.classList.remove("hidden");
    sound("tap");
  };

  // ---------- 8. ХУКИ И СИНХРОНИЗАЦИЯ ----------
  let _busy = false;
  function syncAll() {
    if (_busy) return;
    _busy = true;
    try {
      if (!getMe()) return;
      loadHiddenState();
      ensureStyles();
      ensureRiskPulseRow();
      applyVisibility();
      ensureSettingsButton();
      enhanceQuietModal();
    } finally {
      requestAnimationFrame(() => { _busy = false; });
    }
  }

  function wrap(fnName) {
    const orig = window[fnName];
    if (typeof orig !== "function" || orig.__dlpWrapped) return;
    const w = function() {
      const res = orig.apply(this, arguments);
      try { syncAll(); } catch (_) {}
      return res;
    };
    w.__dlpWrapped = true;
    window[fnName] = w;
  }
  wrap("renderDashboard");
  wrap("renderAllViews");
  wrap("setLanguage");

  if (typeof MutationObserver !== "undefined") {
    let t = null;
    const obs = new MutationObserver(() => {
      if (_busy || t) return;
      t = setTimeout(() => { t = null; syncAll(); }, 120);
    });
    obs.observe(document.body, { childList: true, subtree: true });
  }

  ensureStyles();
  if (getMe()) syncAll();
})();