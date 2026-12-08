// ==================== DASHBOARD LAYOUT PRO v4 (js/dashboard-layout-pro.js) ====================
// Компоновка + кастомизация + WOW-пакет:
//  1. Парные строки виджетов, ровный ритм, нижний ряд кнопок, ghost-фото, модал «Тихие студенты».
//  2. Настройка видимости виджетов per-user (мгновенно, без перезагрузки).
//  3. WOW: сторис «Итоги недели» (авто-слайды, конфетти, экспорт PNG-карточки).
//  4. WOW: spotlight-подсветка + 3D-tilt KPI/бенто-карточек, ripple на кнопках, каскадные появления.
//  5. WOW: «Умные инсайты» — живая лента подсказок из данных с реальными действиями.
(function initDashboardLayoutPro() {
  if (window.__dashboardLayoutProLoaded) return;
  window.__dashboardLayoutProLoaded = true;

  const HIDDEN_KEY_PREFIX = "mytutors_dash_hidden_widgets_v1_";
  const WRAPPED_SEEN_PREFIX = "mytutors_wrapped_seen_v1_";
  const ROW_ID = "dashRiskPulseRow";
  const FEED_ROW_ID = "dashFeedBdayRow";
  const BTN_ROW_ID = "dlpWidgetBtnRow";
  const BDAY_PAGE_SIZE = 6;

  // ---------- 0. ХЕЛПЕРЫ ----------
  function tr(ru, oz) {
    if (typeof window.t === "function") { try { return window.t(ru, oz); } catch (_) {} }
    return (typeof currentLang !== "undefined" && currentLang === "oz") ? oz : ru;
  }
  function esc(s) {
    return String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function getMe() { try { return typeof currentUser !== "undefined" ? currentUser : null; } catch (_) { return null; } }
  function getStateSafe() { try { return (typeof appState !== "undefined" && appState) ? appState : {}; } catch (_) { return {}; } }
  function scopedStudents() {
    try { if (typeof getRoleScopedStudents === "function") return getRoleScopedStudents() || []; } catch (_) {}
    const st = getStateSafe();
    return Array.isArray(st.students) ? st.students : [];
  }
  function sound(kind) { try { if (window.portalUiSounds) window.portalUiSounds.play(kind || "tap"); } catch (_) {} }
  function getDash() { return document.getElementById("view-dashboard"); }
  function reduceMotion() { try { return window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (_) { return false; } }
  function coarsePointer() { try { return window.matchMedia("(pointer: coarse)").matches; } catch (_) { return false; } }
  function weekKey() {
    const d = new Date();
    const onejan = new Date(d.getFullYear(), 0, 1);
    const week = Math.ceil((((d - onejan) / 86400000) + onejan.getDay() + 1) / 7);
    return `${d.getFullYear()}-W${week}`;
  }

  const _dlp = { bdayPage: 0 };

  const IC = {
    sliders: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 21v-7"/><path d="M4 10v-7"/><path d="M12 21v-9"/><path d="M12 8v-5"/><path d="M20 21v-5"/><path d="M20 12v-9"/><path d="M1 14h6"/><path d="M9 8h6"/><path d="M17 16h6"/></svg>`,
    sparkles: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 5.1l5.1 1.9l-5.1 1.9l-1.9 5.1l-1.9 -5.1l-5.1 -1.9l5.1 -1.9z"/><path d="M5 3v4"/><path d="M3 5h4"/><path d="M19 17v4"/><path d="M17 19h4"/></svg>`,
    bulb: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6"/><path d="M10 21h4"/><path d="M12 3a6 6 0 0 1 4 10.5c-.6 .5 -1 1.2 -1 2v.5h-6v-.5c0 -.8 -.4 -1.5 -1 -2a6 6 0 0 1 4 -10.5z"/></svg>`,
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
    photoOff: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M15 8h.01"/><path d="M3 6a3 3 0 0 1 3 -3h12a3 3 0 0 1 3 3v12a3 3 0 0 1 -3 3h-12a3 3 0 0 1 -3 -3v-12z"/><path d="M3 16l5 -5c.928 -.893 2.072 -.893 3 0l5 5"/><path d="M14 14l1 -1c.928 -.893 2.072 -.893 3 0l3 3"/></svg>`,
    trophy: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 21h8"/><path d="M12 17v4"/><path d="M7 4h10"/><path d="M17 4v8a5 5 0 0 1 -10 0v-8"/><path d="M5 9m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/><path d="M19 9m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/></svg>`,
    history: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 8v4l3 3"/><path d="M3.05 11a9 9 0 1 1 .5 4m-.5 5v-5h5"/></svg>`,
    gift: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8m0 1a1 1 0 0 1 1 -1h16a1 1 0 0 1 1 1v2a1 1 0 0 1 -1 1h-16a1 1 0 0 1 -1 -1z"/><path d="M12 8v13"/><path d="M19 12v7a2 2 0 0 1 -2 2h-10a2 2 0 0 1 -2 -2v-7"/><path d="M7.5 8a2.5 2.5 0 0 1 0 -5a4.8 8 0 0 1 4.5 5a4.8 8 0 0 1 4.5 -5a2.5 2.5 0 0 1 0 5"/></svg>`,
    feed: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6h16"/><path d="M4 12h10"/><path d="M4 18h7"/><path d="M18 15l3 3l-3 3"/></svg>`,
    chevL: `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6l-6 6l6 6"/></svg>`,
    chevR: `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6l-6 6"/></svg>`,
    close: `<svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6l-12 12"/><path d="M6 6l12 12"/></svg>`,
    download: `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2 -2v-2"/><path d="M7 11l5 5l5 -5"/><path d="M12 4l0 12"/></svg>`
  };

  // ---------- 1. РЕЕСТР ВИДЖЕТОВ ----------
  function findGroupPulseContainer() {
    const ids = ["clGroupPulseHost", "clGroupPulseWidget", "clGroupPulseContainer", "groupPulseContainer"];
    for (const id of ids) { const el = document.getElementById(id); if (el) return el; }
    const dash = getDash();
    if (!dash) return null;
    for (const t of dash.querySelectorAll(".card-title")) {
      if (/pulsi|пульс\s+групп/i.test(t.textContent || "")) {
        let el = t;
        while (el.parentElement && el.parentElement !== dash) el = el.parentElement;
        if (el.parentElement === dash) return el;
      }
    }
    return null;
  }

  const WIDGETS = [
    { id: "kpiGrid", sel: ".kpi-grid", icon: IC.kpi, c: "#ff6b3d", group: "main", ru: "KPI-карточки", oz: "KPI kartalari", dRu: "Студенты, посты, волонтёры, мониторинг", dOz: "Talabalar, postlar, volontyorlar, monitoring" },
    { id: "chartsGrid", sel: ".charts-grid", icon: IC.charts, c: "#2563eb", group: "main", ru: "Графики", oz: "Grafiklar", dRu: "Активность по месяцам и распределение студентов", dOz: "Oylik faollik va talabalar taqsimoti" },
    { id: "insights", find: () => document.getElementById("dlpInsightsBar"), icon: IC.bulb, c: "#f59e0b", group: "main", ru: "Умные инсайты", oz: "Aqlli maslahatlar", dRu: "Живые подсказки из данных с действиями", dOz: "Ma’lumotlardan jonli maslahatlar" },
    { id: "semesterRibbon", sel: "#clSemesterRibbonHost", icon: IC.route, c: "#7c3aed", group: "main", ru: "Лента учебного года", oz: "Öquv yili lentasi", dRu: "Фазы года, обратный отсчёт, действия", dOz: "Yil fazalari, sanoq, amallar" },
    { id: "myDay", sel: "#atmMyDaySection", icon: IC.calendar, c: "#0ea5e9", group: "main", ru: "Мой день", oz: "Mening kunim", dRu: "Дни рождения, дедлайны, обходы, непрочитанные", dOz: "Tuğilgan kunlar, muddatlar, obxodlar" },
    { id: "newsTicker", sel: "#atmNewsTickerBar", icon: IC.news, c: "#f59e0b", group: "main", ru: "Лента новостей", oz: "Yangiliklar lentasi", dRu: "Бегущая строка RSS и Telegram-каналов", dOz: "RSS va Telegram kanallari satiri" },
    { id: "attention", sel: "#attentionAlertsContainer", icon: IC.alert, c: "#ef4444", group: "mon", ru: "Требует внимания", oz: "E’tibor talab qiladi", dRu: "Контроль сроков проверок и полноты базы", dOz: "Tekşiruv muddatlari nazorati" },
    { id: "risk", sel: "#riskTrafficLightContainer", icon: IC.traffic, c: "#10b981", group: "mon", ru: "Индекс риска", oz: "Xavf indeksi", dRu: "Светофор рисков студентов", dOz: "Talabalar xavf svetofori" },
    { id: "groupPulse", find: findGroupPulseContainer, icon: IC.pulse, c: "#06b6d4", group: "mon", ru: "Пульс групп", oz: "Guruhlar pulsi", dRu: "Кто «остывает»: активность групп за 12 недель", dOz: "Qaysi guruhlar «sovyapti»: 12 hafta faolligi" },
    { id: "inspectionPlan", sel: "#inspectionPlanContainer", icon: IC.plan, c: "#d97706", group: "mon", ru: "План-график обходов", oz: "Obxodlar rejasi", dRu: "Контроль 30 дней по комнатам и аренде", dOz: "30 kunlik nazorat" },
    { id: "visitPhotos", sel: "#visitPhotosFeedContainer", icon: IC.camera, c: "#8b5cf6", group: "mon", ru: "Лента фото обходов", oz: "Obxod rasmlari", dRu: "Горизонтальная карусель фотографий", dOz: "Fotosuratlar karuseli" },
    { id: "socialRating", sel: "#saDashboardRatingWidgetContainer", icon: IC.trophy, c: "#db2777", group: "rate", ru: "Рейтинг соц. активности", oz: "Ijtimoiy faollik reytingi", dRu: "ТОП-5 и кандидаты на грант (№186)", dOz: "TOP-5 va grantga nomzodlar (186)" },
    { id: "tutorKpi", sel: "#tutorKpiRatingContainer", icon: IC.trophy, c: "#059669", group: "rate", ru: "KPI-рейтинг", oz: "KPI reytingi", dRu: "Таблицы эффективности сотрудников (№656)", dOz: "Xodimlar samaradorligi (656)" },
    { id: "kpiHistory", sel: "#kpiHistoryChartContainer", icon: IC.history, c: "#6366f1", group: "rate", ru: "История KPI", oz: "KPI tarixi", dRu: "Динамика KPI по месяцам", dOz: "Oylar böyiça KPI dinamikasi" },
    { id: "birthdays", sel: "#birthdaysWidgetContainer", icon: IC.gift, c: "#ec4899", group: "rate", ru: "Дни рождения (7 дней)", oz: "Tuğilgan kunlar (7 kun)", dRu: "Студенты и сотрудники", dOz: "Talabalar va xodimlar" },
    { id: "activityFeed", sel: "#activityFeedContainer", icon: IC.feed, c: "#64748b", group: "rate", ru: "Что нового", oz: "Sönggi özgarişlar", dRu: "Лента действий сотрудников", dOz: "Xodimlar harakatlari lentasi" }
  ];
  const CONTAINER_IDS = new Set([
    "attentionAlertsContainer", "riskTrafficLightContainer", "inspectionPlanContainer",
    "visitPhotosFeedContainer", "saDashboardRatingWidgetContainer", "tutorKpiRatingContainer",
    "kpiHistoryChartContainer", "birthdaysWidgetContainer", "activityFeedContainer"
  ]);

  function resolveWidgetEl(w) {
    if (w.find) { try { return w.find(); } catch (_) { return null; } }
    if (w.sel) {
      if (w.sel.startsWith("#")) return document.getElementById(w.sel.slice(1));
      const dash = getDash();
      return dash ? dash.querySelector(w.sel) : null;
    }
    return null;
  }

  // ---------- 2. СОСТОЯНИЕ СКРЫТЫХ ВИДЖЕТОВ ----------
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
    if (!st) { st = document.createElement("style"); st.id = "dashLayoutProStyles"; document.head.appendChild(st); }
    st.textContent = `
      /* ===== РИТМ ДАШБОРДА ===== */
      #view-dashboard > * { margin-top: 0 !important; margin-bottom: 0 !important; }
      #view-dashboard > * + * { margin-top: 20px !important; }
      @media (max-width: 760px) { #view-dashboard > * + * { margin-top: 14px !important; } }
      #view-dashboard [data-i18n="btn_monthly_docx"],
      #view-dashboard button[onclick*="exportMonthlyTutorReportDocx"] { display: none !important; }

      /* ===== НИЖНИЙ РЯД КНОПОК ===== */
      #${BTN_ROW_ID} { display:flex; align-items:center; gap:10px; flex-wrap:wrap; width:100%; flex:0 0 100%; padding-top:2px; }
      #${BTN_ROW_ID} > button { flex:0 0 auto; }
      #dashWrappedBtn {
        background: linear-gradient(135deg, var(--accent,#ff6b3d), #d946ef) !important;
        color:#fff !important; border:none !important; position:relative;
        box-shadow: 0 6px 16px rgba(217,70,239,.28);
      }
      #dashWrappedBtn:hover { filter:brightness(1.08); transform:translateY(-1px); color:#fff !important; }
      #dashWrappedBtn .dlp-new-dot {
        position:absolute; top:5px; right:7px; width:8px; height:8px; border-radius:50%;
        background:#fde047; box-shadow:0 0 0 0 rgba(253,224,71,.7); animation:dlpPulseDot 1.6s infinite;
      }
      @keyframes dlpPulseDot { 0%{box-shadow:0 0 0 0 rgba(253,224,71,.7)} 70%{box-shadow:0 0 0 7px rgba(253,224,71,0)} 100%{box-shadow:0 0 0 0 rgba(253,224,71,0)} }

      /* ===== ПАРНЫЕ СТРОКИ ===== */
      #${ROW_ID} { display:grid; grid-template-columns:minmax(300px,.72fr) minmax(0,1.28fr); gap:20px; align-items:stretch; }
      #${ROW_ID} > * { min-width:0; margin:0 !important; }
      #${ROW_ID} > * > .bento-card { height:100%; box-sizing:border-box; }
      #${ROW_ID}.single { grid-template-columns:1fr; }
      @media (max-width:1100px){ #${ROW_ID}{grid-template-columns:1fr;} }
      @media (min-width:1101px){
        #${ROW_ID}:not(.single) .risk-strip-card { flex-direction:column; align-items:stretch; justify-content:flex-start; gap:16px; }
        #${ROW_ID}:not(.single) .risk-strip-card .risk-pills-row { flex-direction:column; align-items:stretch; gap:10px; margin-top:auto; }
        #${ROW_ID}:not(.single) .risk-stat-pill { width:100%; height:46px; justify-content:flex-start; padding:0 15px; font-size:13.5px; border-radius:13px; }
        #${ROW_ID}:not(.single) .risk-stat-pill .risk-dot { width:10px; height:10px; }
      }
      #${FEED_ROW_ID} { display:grid; grid-template-columns:minmax(0,1.32fr) minmax(0,1fr); gap:20px; align-items:stretch; }
      #${FEED_ROW_ID} > * { min-width:0; margin:0 !important; }
      #${FEED_ROW_ID} > * > .bento-card { height:100%; box-sizing:border-box; display:flex; flex-direction:column; }
      #${FEED_ROW_ID}.single { grid-template-columns:1fr; }
      @media (max-width:1100px){ #${FEED_ROW_ID}{grid-template-columns:1fr;} }
      #${FEED_ROW_ID} .activity-feed-list { flex:1 1 auto; height:420px; min-height:0; max-height:none; }
      #${FEED_ROW_ID} .bday-list-row { display:flex; flex-direction:column; gap:8px; margin-top:10px; flex:1 1 auto; min-height:0; }
      #${FEED_ROW_ID} .bday-chip-card { width:100%; min-width:0; flex:0 0 auto; }
      .dlp-bday-pager { display:flex; align-items:center; justify-content:flex-end; gap:8px; margin-top:12px; padding-top:10px; border-top:1px solid var(--border); }
      .dlp-bday-page-info { font-size:12px; font-weight:700; color:var(--text-muted); min-width:44px; text-align:center; font-variant-numeric:tabular-nums; }
      .dlp-bday-arrow { width:30px; height:30px; border-radius:999px; border:1px solid var(--border); background:var(--surface); color:var(--text); display:inline-flex; align-items:center; justify-content:center; cursor:pointer; transition:border-color .15s, color .15s, background .15s, opacity .15s; }
      .dlp-bday-arrow:hover:not(:disabled){ border-color:var(--accent,#ff6b3d); color:var(--accent,#ff6b3d); background:var(--surface-alt); }
      .dlp-bday-arrow:disabled{ opacity:.38; cursor:not-allowed; }

   /* ===== ВНИМАНИЕ / ФОТО ===== */
   /* Адаптивный ряд плашек: всегда занимает всю ширину виджета.
      auto-fit подбирает число колонок под фактическое количество карточек,
      поэтому «Faol vazifalar» не уедет узкой на вторую строку. */
   #attentionAlertsContainer .attention-grid {
     grid-template-columns: repeat(auto-fit, minmax(min(180px, 100%), 1fr)) !important;
   }
   #attentionAlertsContainer .attention-card { min-width:0; }
   /* Мобильная версия: плашки идут столбцом друг за другом */
   @media (max-width:640px){ #attentionAlertsContainer .attention-grid { grid-template-columns:1fr !important; } }
   
      .dlp-photo-ghost-strip { cursor:default !important; }
      .dlp-photo-ghost {
        flex:0 0 215px; width:215px; height:158px; border-radius:14px; border:1.5px dashed var(--border);
        background:repeating-linear-gradient(-45deg, rgba(148,163,184,.05) 0 10px, transparent 10px 20px), var(--surface-alt);
        display:flex; flex-direction:column; align-items:center; justify-content:center; gap:9px;
        color:var(--text-muted); text-align:center; padding:12px; cursor:default; user-select:none;
      }
      .dlp-photo-ghost svg{opacity:.55} .dlp-photo-ghost span{font-size:12px;font-weight:700;line-height:1.35;opacity:.8} .dlp-photo-ghost small{font-size:10.5px;font-weight:600;opacity:.6}

      /* ===== МОДАЛЬ «ТИХИЕ СТУДЕНТЫ» ===== */
      .clq-pro-box { overflow:hidden !important; border-radius:22px !important; display:flex; flex-direction:column; }
      .clq-pro-head { background:linear-gradient(120deg, rgba(16,185,129,.10), rgba(56,189,248,.07) 60%, transparent); border-bottom:1px solid var(--border) !important; padding:16px 20px !important; }
      body.dark .clq-pro-head { background:linear-gradient(120deg, rgba(16,185,129,.16), rgba(56,189,248,.10) 60%, transparent); }
      .clq-pro-head-left { display:flex; align-items:center; gap:13px; min-width:0; }
      .clq-pro-ico { width:44px; height:44px; border-radius:14px; flex-shrink:0; display:inline-flex; align-items:center; justify-content:center; color:#fff; background:linear-gradient(135deg,#10b981,#0ea5e9); box-shadow:0 8px 20px rgba(16,185,129,.32); }
      .clq-pro-head .modal-title{font-size:16px !important;letter-spacing:-.01em} .clq-pro-head .st-meta,.clq-pro-head .card-sub{font-size:12px}
      .clq-pro-head .icon-circle-btn{background:var(--surface);flex-shrink:0}
      .clq-pro-box .modal-body{min-height:0;padding:14px 16px 18px 20px !important}
      .clq-pro-list,.clq-pro-box .modal-body{scrollbar-width:thin !important;scrollbar-color:rgba(100,116,139,.38) transparent !important;overscroll-behavior:contain;scrollbar-gutter:stable}
      body.dark .clq-pro-list,body.dark .clq-pro-box .modal-body{scrollbar-color:rgba(148,163,184,.30) transparent !important}
      .clq-pro-list::-webkit-scrollbar,.clq-pro-box .modal-body::-webkit-scrollbar{width:6px !important;height:6px !important}
      .clq-pro-list::-webkit-scrollbar-track,.clq-pro-box .modal-body::-webkit-scrollbar-track{background:transparent !important}
      .clq-pro-list::-webkit-scrollbar-thumb,.clq-pro-box .modal-body::-webkit-scrollbar-thumb{background:rgba(100,116,139,.34) !important;border-radius:999px !important}
      .clq-pro-list::-webkit-scrollbar-thumb:hover,.clq-pro-box .modal-body::-webkit-scrollbar-thumb:hover{background:rgba(var(--accent-rgb,255,107,61),.62) !important}
      body.dark .clq-pro-list::-webkit-scrollbar-thumb,body.dark .clq-pro-box .modal-body::-webkit-scrollbar-thumb{background:rgba(148,163,184,.28) !important}
      .clq-pro-list{max-height:min(62vh,560px);padding-right:8px}
      .clq-pro-row{border-radius:12px !important;transition:border-color .15s,transform .15s,box-shadow .15s}
      .clq-pro-row:hover{border-color:rgba(var(--accent-rgb,255,107,61),.45) !important;transform:translateY(-1px);box-shadow:0 6px 16px rgba(15,23,42,.06)}

      /* ===== НАСТРОЙКА ВИДЖЕТОВ ===== */
      #dashWidgetSettingsModal{z-index:1470 !important}
      #dashWidgetSettingsModal .modal-box{max-width:640px;width:min(95vw,640px);overflow:hidden}
      .dws-head{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:16px 20px;background:linear-gradient(120deg,rgba(var(--accent-rgb,255,107,61),.10),rgba(56,189,248,.06) 65%,transparent);border-bottom:1px solid var(--border)}
      .dws-head-left{display:flex;align-items:center;gap:13px;min-width:0}
      .dws-head-ico{width:44px;height:44px;border-radius:14px;flex-shrink:0;color:#fff;display:inline-flex;align-items:center;justify-content:center;background:linear-gradient(135deg,var(--accent,#ff6b3d),#f59e0b);box-shadow:0 8px 20px rgba(var(--accent-rgb,255,107,61),.32)}
      .dws-title{font-size:16px;font-weight:800;color:var(--text);letter-spacing:-.01em}
      .dws-sub{font-size:12px;color:var(--text-muted);margin-top:2px}
      .dws-counter-chip{display:inline-flex;align-items:center;gap:5px;height:26px;padding:0 11px;border-radius:999px;font-size:11.5px;font-weight:800;white-space:nowrap;background:rgba(var(--accent-rgb,255,107,61),.12);border:1px solid rgba(var(--accent-rgb,255,107,61),.3);color:var(--accent,#ff6b3d);font-variant-numeric:tabular-nums}
      .dws-quick-row{display:flex;align-items:center;gap:6px;flex-wrap:wrap;padding:12px 20px 0}
      .dws-body{padding:12px 20px 18px;overflow-y:auto;max-height:min(62vh,560px);scrollbar-width:thin;scrollbar-color:rgba(100,116,139,.35) transparent}
      .dws-section-title{font-size:10.5px;font-weight:800;text-transform:uppercase;letter-spacing:.06em;color:var(--text-muted);margin:12px 2px 7px}
      .dws-section-title:first-child{margin-top:0}
      .dws-row{display:flex;align-items:center;gap:12px;padding:10px 12px;border-radius:14px;background:var(--surface-alt);border:1px solid var(--border);margin-bottom:7px;transition:border-color .16s,opacity .2s}
      .dws-row:hover{border-color:rgba(var(--accent-rgb,255,107,61),.4)}
      .dws-ico{width:36px;height:36px;border-radius:11px;flex-shrink:0;display:inline-flex;align-items:center;justify-content:center;color:var(--c1,var(--accent));background:color-mix(in srgb,var(--c1,var(--accent)) 13%,transparent);transition:filter .2s,opacity .2s}
      .dws-txt{flex:1;min-width:0}
      .dws-name{font-size:13px;font-weight:700;color:var(--text);line-height:1.25}
      .dws-desc{font-size:11px;color:var(--text-muted);margin-top:1px;line-height:1.3}
      .dws-row.off .dws-ico{filter:grayscale(.85);opacity:.5}
      .dws-row.off .dws-name,.dws-row.off .dws-desc{opacity:.55}
      .dws-switch{position:relative;width:40px;height:23px;border-radius:999px;flex-shrink:0;border:none;background:var(--border);cursor:pointer;transition:background .2s}
      .dws-switch::after{content:"";position:absolute;top:2.5px;left:2.5px;width:18px;height:18px;border-radius:50%;background:#fff;box-shadow:0 1px 3px rgba(15,23,42,.3);transition:transform .22s cubic-bezier(.22,1,.36,1)}
      .dws-switch.on{background:var(--accent,#ff6b3d)} .dws-switch.on::after{transform:translateX(17px)}
      .dws-foot{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;padding:13px 20px;border-top:1px solid var(--border)}

      /* ===== WOW: SPOTLIGHT + TILT ===== */
      #view-dashboard .bento-card, #view-dashboard .kpi-card { position:relative; }
      #view-dashboard .bento-card::after {
        content:""; position:absolute; inset:0; border-radius:inherit; pointer-events:none; z-index:1;
        background:radial-gradient(460px circle at var(--dlp-mx,50%) var(--dlp-my,50%), rgba(var(--accent-rgb,255,107,61),.08), transparent 62%);
        opacity:0; transition:opacity .3s ease;
      }
      #view-dashboard .bento-card:hover::after { opacity:1; }
      #view-dashboard .kpi-card {
        transform:perspective(900px) rotateX(var(--dlp-rx,0deg)) rotateY(var(--dlp-ry,0deg)) translateY(var(--dlp-ty,0px));
        transition:transform .16s ease-out, box-shadow .22s ease; will-change:transform;
      }
      #view-dashboard .kpi-card:hover { --dlp-ty:-4px; box-shadow:0 18px 34px rgba(0,0,0,.18); }
      #view-dashboard .kpi-card::after {
        content:""; position:absolute; inset:0; border-radius:inherit; pointer-events:none;
        background:radial-gradient(380px circle at var(--dlp-mx,50%) var(--dlp-my,50%), rgba(255,255,255,.16), transparent 60%);
        opacity:0; transition:opacity .25s;
      }
      #view-dashboard .kpi-card:hover::after { opacity:1; }

      /* ===== WOW: RIPPLE + КАСКАД ===== */
      .btn-orange,.btn-blue,.btn-green,.btn-dark { position:relative; overflow:hidden; }
      .dlp-ripple { position:absolute; border-radius:50%; background:rgba(255,255,255,.35); transform:scale(0); animation:dlpRipple .55s ease-out forwards; pointer-events:none; }
      @keyframes dlpRipple { to { transform:scale(2.6); opacity:0; } }
      @keyframes dlpRise { from { opacity:0; transform:translateY(10px); } to { opacity:1; transform:none; } }
      @media (prefers-reduced-motion: no-preference) {
        #view-dashboard.active > * { animation:dlpRise .5s cubic-bezier(.22,1,.36,1) both; }
        #view-dashboard.active > *:nth-child(2){animation-delay:.05s} #view-dashboard.active > *:nth-child(3){animation-delay:.1s}
        #view-dashboard.active > *:nth-child(4){animation-delay:.15s} #view-dashboard.active > *:nth-child(5){animation-delay:.2s}
        #view-dashboard.active > *:nth-child(6){animation-delay:.24s} #view-dashboard.active > *:nth-child(7){animation-delay:.28s}
        #view-dashboard.active > *:nth-child(8){animation-delay:.32s} #view-dashboard.active > *:nth-child(n+9){animation-delay:.36s}
      }

      /* ===== WOW: УМНЫЕ ИНСАЙТЫ ===== */
      #dlpInsightsBar {
        display:flex; align-items:center; gap:12px; padding:10px 14px; border-radius:16px; position:relative; overflow:hidden;
        background:linear-gradient(120deg, rgba(var(--accent-rgb,255,107,61),.08), rgba(56,189,248,.06) 55%, rgba(16,185,129,.06));
        border:1px solid rgba(var(--accent-rgb,255,107,61),.22);
      }
      #dlpInsightsBar::before { content:""; position:absolute; left:0; top:0; bottom:0; width:3px; background:var(--ins-c,#ff6b3d); }
      .dlp-ins-ico { width:34px; height:34px; border-radius:10px; display:inline-flex; align-items:center; justify-content:center; color:#fff; background:var(--ins-c,#ff6b3d); box-shadow:0 6px 14px color-mix(in srgb, var(--ins-c,#ff6b3d) 35%, transparent); flex-shrink:0; }
      .dlp-ins-body { flex:1; min-width:0; }
      .dlp-ins-kicker { font-size:10px; font-weight:800; text-transform:uppercase; letter-spacing:.06em; color:var(--ins-c,#ff6b3d); }
      .dlp-ins-text { font-size:13px; font-weight:600; color:var(--text); line-height:1.35; }
      .dlp-ins-text strong { color:var(--ins-c,#ff6b3d); }
      .dlp-ins-act { flex-shrink:0; height:32px; padding:0 12px; border-radius:10px; border:1px solid color-mix(in srgb, var(--ins-c,#ff6b3d) 45%, transparent); background:color-mix(in srgb, var(--ins-c,#ff6b3d) 10%, transparent); color:var(--ins-c,#ff6b3d); font-family:inherit; font-size:12px; font-weight:700; cursor:pointer; white-space:nowrap; transition:all .15s; }
      .dlp-ins-act:hover { background:var(--ins-c,#ff6b3d); color:#fff; }
      .dlp-ins-dots { display:flex; align-items:center; gap:4px; flex-shrink:0; }
      .dlp-ins-dot { width:6px; height:6px; border-radius:999px; background:var(--border); border:none; padding:0; cursor:pointer; transition:all .2s; }
      .dlp-ins-dot.on { width:16px; background:var(--ins-c,#ff6b3d); }
      .dlp-ins-close { width:26px; height:26px; border-radius:8px; border:none; background:transparent; color:var(--text-muted); display:inline-flex; align-items:center; justify-content:center; cursor:pointer; flex-shrink:0; }
      .dlp-ins-close:hover { background:var(--surface-alt); color:var(--text); }
      .dlp-ins-fade { animation:dlpInsFade .35s ease; }
      @keyframes dlpInsFade { from { opacity:0; transform:translateY(4px); } to { opacity:1; transform:none; } }
      @media (max-width:640px){ .dlp-ins-dots{display:none} .dlp-ins-text{font-size:12px} }

      /* ===== WOW: СТОРИС «ИТОГИ НЕДЕЛИ» ===== */
      #dlpWrappedModal { position:fixed; inset:0; z-index:1700; background:rgba(8,10,16,.9); backdrop-filter:blur(10px); -webkit-backdrop-filter:blur(10px); display:flex; align-items:center; justify-content:center; padding:18px; }
      #dlpWrappedModal.hidden { display:none !important; }
      .dlp-story-card { width:min(94vw,430px); height:min(88vh,720px); border-radius:26px; position:relative; overflow:hidden; color:#fff; display:flex; flex-direction:column; box-shadow:0 30px 80px rgba(0,0,0,.5); background:linear-gradient(160deg,var(--st-a,#ff6b3d),var(--st-b,#d946ef)); }
      .dlp-story-card::before { content:""; position:absolute; width:340px; height:340px; border-radius:50%; top:-120px; right:-120px; background:radial-gradient(circle,rgba(255,255,255,.22),transparent 70%); filter:blur(6px); pointer-events:none; }
      .dlp-story-card::after { content:""; position:absolute; width:300px; height:300px; border-radius:50%; bottom:-110px; left:-100px; background:radial-gradient(circle,rgba(0,0,0,.25),transparent 70%); pointer-events:none; }
      .dlp-story-progress { display:flex; gap:5px; padding:14px 16px 0; position:relative; z-index:4; }
      .dlp-story-seg { flex:1; height:3px; border-radius:999px; background:rgba(255,255,255,.28); overflow:hidden; cursor:pointer; border:none; padding:0; }
      .dlp-story-seg i { display:block; height:100%; width:0%; background:#fff; border-radius:999px; }
      .dlp-story-top { display:flex; align-items:center; justify-content:space-between; padding:12px 16px 0; position:relative; z-index:4; }
      .dlp-story-brand { display:inline-flex; align-items:center; gap:7px; font-size:12px; font-weight:800; letter-spacing:.04em; opacity:.92; }
      .dlp-story-close { width:32px; height:32px; border-radius:50%; border:none; background:rgba(255,255,255,.16); color:#fff; display:inline-flex; align-items:center; justify-content:center; cursor:pointer; }
      .dlp-story-close:hover { background:rgba(255,255,255,.3); }
      .dlp-story-body { flex:1; display:flex; flex-direction:column; justify-content:center; padding:22px 28px 30px; position:relative; z-index:3; }
      .dlp-story-kicker { font-size:12px; font-weight:800; text-transform:uppercase; letter-spacing:.12em; opacity:.85; margin-bottom:10px; }
      .dlp-story-title { font-size:24px; font-weight:800; line-height:1.2; margin-bottom:14px; }
      .dlp-story-big { font-size:64px; font-weight:800; line-height:1; letter-spacing:-.02em; font-variant-numeric:tabular-nums; text-shadow:0 6px 24px rgba(0,0,0,.25); }
      .dlp-story-big small { font-size:22px; font-weight:700; opacity:.85; }
      .dlp-story-sub { font-size:14px; line-height:1.5; opacity:.92; margin-top:12px; }
      .dlp-story-chips { display:flex; flex-wrap:wrap; gap:8px; margin-top:16px; }
      .dlp-story-chip { padding:7px 12px; border-radius:12px; background:rgba(255,255,255,.16); backdrop-filter:blur(4px); font-size:12.5px; font-weight:700; }
      .dlp-story-chip strong { font-size:15px; }
      .dlp-story-list { display:flex; flex-direction:column; gap:8px; margin-top:14px; }
      .dlp-story-list-row { display:flex; align-items:center; justify-content:space-between; gap:10px; padding:9px 12px; border-radius:12px; background:rgba(255,255,255,.14); font-size:13px; font-weight:700; }
      .dlp-story-actions { display:flex; gap:8px; margin-top:20px; flex-wrap:wrap; }
      .dlp-story-btn { display:inline-flex; align-items:center; gap:7px; height:42px; padding:0 16px; border-radius:12px; border:none; font-family:inherit; font-size:13px; font-weight:800; cursor:pointer; transition:transform .15s, filter .15s; }
      .dlp-story-btn:hover { transform:translateY(-1px); filter:brightness(1.06); }
      .dlp-story-btn.light { background:#fff; color:#0f172a; }
      .dlp-story-btn.ghost { background:rgba(255,255,255,.18); color:#fff; }
      .dlp-story-nav { position:absolute; top:0; bottom:0; width:32%; z-index:2; background:transparent; border:none; cursor:pointer; }
      .dlp-story-nav.prev { left:0; } .dlp-story-nav.next { right:0; }
      .dlp-story-hint { position:absolute; bottom:10px; left:0; right:0; text-align:center; font-size:10.5px; opacity:.6; z-index:3; pointer-events:none; }
      .dlp-confetti { position:absolute; top:-14px; width:8px; height:12px; border-radius:2px; z-index:1; animation:dlpFall linear forwards; pointer-events:none; }
      @keyframes dlpFall { to { transform:translateY(780px) rotate(560deg); opacity:0; } }
      @media (prefers-reduced-motion: reduce) {
        .dws-switch::after,.clq-pro-row,.dws-row,.dlp-bday-arrow,.dlp-ripple,.dlp-confetti,#dashWrappedBtn .dlp-new-dot { animation:none !important; transition:none !important; }
        #view-dashboard .kpi-card { transform:none !important; }
      }
    `;
  }

  // ---------- 4. ПАРНЫЕ СТРОКИ ----------
  function ensurePairRow(rowId, firstId, secondEl, updateFn) {
    const dash = getDash();
    const first = document.getElementById(firstId);
    if (!dash || !first) return null;
    let row = document.getElementById(rowId);
    if (!row) { row = document.createElement("div"); row.id = rowId; first.parentNode.insertBefore(row, first); }
    if (first.parentElement !== row) row.appendChild(first);
    if (secondEl && secondEl.parentElement !== row) row.appendChild(secondEl);
    if (updateFn) updateFn(row, secondEl);
    return row;
  }
  function ensureRiskPulseRow() { ensurePairRow(ROW_ID, "riskTrafficLightContainer", findGroupPulseContainer(), updateRiskRowVisibility); }
  function updateRiskRowVisibility(row, pulse) {
    row = row || document.getElementById(ROW_ID);
    if (!row) return;
    pulse = pulse || findGroupPulseContainer();
    const cnt = (!_hidden.has("risk") ? 1 : 0) + ((pulse && !_hidden.has("groupPulse")) ? 1 : 0);
    row.style.display = cnt === 0 ? "none" : "";
    row.classList.toggle("single", cnt === 1);
  }
  function ensureFeedBdayRow() { ensurePairRow(FEED_ROW_ID, "activityFeedContainer", document.getElementById("birthdaysWidgetContainer"), updateFeedRowVisibility); }
  function updateFeedRowVisibility(row, bday) {
    row = row || document.getElementById(FEED_ROW_ID);
    if (!row) return;
    bday = bday || document.getElementById("birthdaysWidgetContainer");
    const cnt = (!_hidden.has("activityFeed") ? 1 : 0) + ((bday && !_hidden.has("birthdays") && bday.innerHTML.trim() !== "") ? 1 : 0);
    row.style.display = cnt === 0 ? "none" : "";
    row.classList.toggle("single", cnt === 1);
  }

  // ---------- 5. ВИДИМОСТЬ ----------
  function applyVisibility() {
    WIDGETS.forEach(w => {
      const el = resolveWidgetEl(w);
      if (!el) return;
      const isContainer = el.id && CONTAINER_IDS.has(el.id);
      const isEmpty = isContainer && el.innerHTML.trim() === "";
      el.style.display = (_hidden.has(w.id) || isEmpty) ? "none" : "";
    });
    updateRiskRowVisibility();
    updateFeedRowVisibility();
  }
  function notifyChartsResize() {
    clearTimeout(notifyChartsResize._t);
    notifyChartsResize._t = setTimeout(() => { try { window.dispatchEvent(new Event("resize")); } catch (_) {} }, 80);
  }

  // ---------- 6. НИЖНИЙ РЯД КНОПОК (+ «ИТОГИ НЕДЕЛИ») ----------
  function getWidgetBtnRow() {
    const bar = document.getElementById("dashboardFilters");
    const collapseBtn = document.getElementById("dashToggleAllWidgetsBtn");
    const host = bar || (collapseBtn ? collapseBtn.parentElement : null);
    if (!host) return null;
    let row = document.getElementById(BTN_ROW_ID);
    if (!row) { row = document.createElement("div"); row.id = BTN_ROW_ID; host.appendChild(row); }
    else if (row.parentElement !== host) host.appendChild(row);
    return row;
  }
  function wrappedSeenKey() { const me = getMe(); return me ? WRAPPED_SEEN_PREFIX + me.id + "_" + weekKey() : ""; }
  function ensureStoriesButton() {
    const row = getWidgetBtnRow();
    if (!row || !getMe()) return;
    let btn = document.getElementById("dashWrappedBtn");
    if (!btn) {
      btn = document.createElement("button");
      btn.type = "button"; btn.id = "dashWrappedBtn"; btn.className = "btn-export";
      btn.style.height = "40px";
      btn.onclick = () => window.openPortalWrapped();
      row.appendChild(btn);
    }
    if (row.firstElementChild !== btn) row.insertBefore(btn, row.firstElementChild);
    const lbl = tr("Итоги недели", "Hafta yakunlari");
    let seen = false;
    try { seen = localStorage.getItem(wrappedSeenKey()) === "1"; } catch (_) {}
    const sig = lbl + (seen ? "1" : "0");
    if (btn.dataset.sig !== sig) {
      btn.dataset.sig = sig;
      btn.innerHTML = `${IC.sparkles}<span>${esc(lbl)}</span>${seen ? "" : '<span class="dlp-new-dot"></span>'}`;
      btn.setAttribute("title", tr("Ваша неделя в портале — красивая сторис-сводка", "Portaldagi haftangiz — çiroyli storis-xulosa"));
    }
  }
  function ensureWidgetButtonsRow() {
    const row = getWidgetBtnRow();
    if (!row) return;
    ensureStoriesButton();
    const collapseBtn = document.getElementById("dashToggleAllWidgetsBtn");
    const settingsBtn = document.getElementById("dashWidgetSettingsBtn");
    if (collapseBtn && collapseBtn.parentElement !== row) row.appendChild(collapseBtn);
    if (settingsBtn && settingsBtn.parentElement !== row) row.appendChild(settingsBtn);
    if (collapseBtn && settingsBtn && collapseBtn.nextElementSibling !== settingsBtn) collapseBtn.insertAdjacentElement("afterend", settingsBtn);
  }
  function hideMonthlyDocxButton() {
    const dash = getDash();
    if (!dash) return;
    dash.querySelectorAll('[data-i18n="btn_monthly_docx"], button[onclick*="exportMonthlyTutorReportDocx"]').forEach(btn => {
      btn.classList.add("hidden"); btn.setAttribute("aria-hidden", "true"); btn.tabIndex = -1;
    });
  }

  // ---------- 7. ВНИМАНИЕ / ДНИ РОЖДЕНИЯ / ФОТО ----------
function fixAttentionGridWidth() {
  const grid = document.querySelector("#attentionAlertsContainer .attention-grid");
  if (!grid) return;
  // Inline !important перебивает ЛЮБОЙ внешний auto-fill/repeat !important
  // (в т.ч. стиль самого виджета «требует внимания»). auto-fit схлопывает
  // пустые колонки → ряд всегда на всю ширину; перенесённая плашка тоже
  // тянется на весь ряд. Число карточек браузер считает сам.
  const narrow = window.matchMedia("(max-width:640px)").matches;
  grid.style.setProperty("grid-template-columns",
    narrow ? "1fr" : "repeat(auto-fit,minmax(min(180px,100%),1fr))", "important");
  grid.style.setProperty("gap", narrow ? "10px" : "12px", "important");
}
  function applyBdayPage() {
    const card = document.querySelector("#birthdaysWidgetContainer .bento-card");
    if (!card) return;
    const list = card.querySelector(".bday-list-row");
    if (!list) return;
    const chips = Array.from(list.querySelectorAll(".bday-chip-card"));
    const pages = Math.max(1, Math.ceil(chips.length / BDAY_PAGE_SIZE));
    _dlp.bdayPage = Math.max(0, Math.min(pages - 1, _dlp.bdayPage));
    const start = _dlp.bdayPage * BDAY_PAGE_SIZE;
    chips.forEach((chip, i) => { chip.style.display = (i >= start && i < start + BDAY_PAGE_SIZE) ? "" : "none"; });
    let pager = card.querySelector(".dlp-bday-pager");
    if (pages <= 1) { if (pager) pager.remove(); return; }
    if (!pager) {
      pager = document.createElement("div");
      pager.className = "dlp-bday-pager";
      pager.innerHTML = `
        <button type="button" class="dlp-bday-arrow" data-dlp-bday="-1" title="${tr("Предыдущая страница", "Oldingi sahifa")}">${IC.chevL}</button>
        <span class="dlp-bday-page-info"></span>
        <button type="button" class="dlp-bday-arrow" data-dlp-bday="1" title="${tr("Следующая страница", "Keyingi sahifa")}">${IC.chevR}</button>`;
      list.insertAdjacentElement("afterend", pager);
    }
    const info = pager.querySelector(".dlp-bday-page-info");
    if (info) info.textContent = `${_dlp.bdayPage + 1} / ${pages}`;
    const prev = pager.querySelector('[data-dlp-bday="-1"]');
    const next = pager.querySelector('[data-dlp-bday="1"]');
    if (prev) prev.disabled = _dlp.bdayPage === 0;
    if (next) next.disabled = _dlp.bdayPage >= pages - 1;
  }
  document.addEventListener("click", (e) => {
    const btn = e.target && e.target.closest ? e.target.closest("[data-dlp-bday]") : null;
    if (!btn || btn.disabled) return;
    e.stopPropagation();
    _dlp.bdayPage += Number(btn.getAttribute("data-dlp-bday")) || 0;
    sound("tap"); applyBdayPage();
  });
let _attnResizeT = null;
window.addEventListener("resize", () => {
  if (_attnResizeT) clearTimeout(_attnResizeT);
  _attnResizeT = setTimeout(fixAttentionGridWidth, 120);
}, { passive: true });
  
  function buildGhostStripHtml(count = 4) {
    const label = tr("Пока фото нет…", "Hozirça foto yöq…");
    const sub = tr("Обходы с фото появятся здесь", "Fotoli obxodlar shu yerda körinadi");
    let tiles = "";
    for (let i = 0; i < count; i++) tiles += `<div class="dlp-photo-ghost" aria-hidden="true">${IC.photoOff}<span>${esc(label)}</span><small>${esc(sub)}</small></div>`;
    return `<div class="visit-photos-strip dlp-photo-ghost-strip">${tiles}</div>`;
  }
  function decorateVisitPhotosFeed() {
    const container = document.getElementById("visitPhotosFeedContainer");
    if (!container) return;
    if (!container.innerHTML.trim()) {
      container.innerHTML = `<div class="bento-card"><div class="card-head" style="margin-bottom:8px; align-items:center;"><div><h3 class="card-title">${tr("Лента фотографий обходов", "Tekşiruv rasmlari lentasi")}</h3><p class="card-sub">${tr("Нажмите на фото для просмотра подробностей и перехода к карточке проверки", "Batafsil ma’lumot va tekşiruv kartasiga ötiş uçun rasm ustiga bosing")}</p></div></div><div class="visit-feed-carousel-wrap">${buildGhostStripHtml(4)}</div></div>`;
      return;
    }
    const wrap = container.querySelector(".visit-feed-carousel-wrap");
    if (!wrap) return;
    const strip = wrap.querySelector(".visit-photos-strip");
    if (!(strip && strip.querySelector(".visit-feed-item"))) wrap.innerHTML = buildGhostStripHtml(4);
  }

  // ---------- 8. МОДАЛЬ «ТИХИЕ СТУДЕНТЫ» ----------
  function findQuietModal() {
    for (const id of ["clQuietStudentsModal", "clQuietModal", "clGroupPulseModal", "clPulseQuietModal"]) {
      const m = document.getElementById(id);
      if (m && !m.classList.contains("hidden")) return m;
    }
    for (const m of document.querySelectorAll(".modal-backdrop:not(.hidden)")) {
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
    [box.querySelector(".modal-body"), ...box.querySelectorAll("div, ul, section")].filter(Boolean).forEach(el => {
      let cs; try { cs = getComputedStyle(el); } catch (_) { return; }
      if (/(auto|scroll)/.test(cs.overflowY)) {
        el.classList.add("clq-pro-list");
        el.querySelectorAll(":scope > *").forEach(row => { if (row.querySelector && row.querySelector("button")) row.classList.add("clq-pro-row"); });
      }
    });
  }

  // ---------- 9. НАСТРОЙКА ВИДЖЕТОВ ----------
  function ensureSettingsButton() {
    if (!getMe()) return;
    const host = getWidgetBtnRow() || document.getElementById("dashboardFilters");
    if (!host) return;
    let btn = document.getElementById("dashWidgetSettingsBtn");
    if (!btn) {
      btn = document.createElement("button");
      btn.type = "button"; btn.id = "dashWidgetSettingsBtn"; btn.className = "btn-export";
      btn.style.height = "40px";
      btn.onclick = () => window.openDashboardWidgetSettings();
      host.appendChild(btn);
    } else if (btn.parentElement !== host) host.appendChild(btn);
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
    if (counter) counter.textContent = `${WIDGETS.length - _hidden.size} / ${WIDGETS.length}`;
    let html = "";
    ["main", "mon", "rate"].forEach(g => {
      html += `<div class="dws-section-title">${esc(getGroupTitle(g))}</div>`;
      WIDGETS.filter(w => w.group === g).forEach(w => {
        const on = !_hidden.has(w.id);
        html += `<div class="dws-row ${on ? "" : "off"}" data-dws-row="${w.id}">
          <span class="dws-ico" style="--c1:${w.c};">${w.icon}</span>
          <span class="dws-txt"><span class="dws-name">${esc(tr(w.ru, w.oz))}</span><span class="dws-desc">${esc(tr(w.dRu, w.dOz))}</span></span>
          <button type="button" class="dws-switch ${on ? "on" : ""}" role="switch" aria-checked="${on}" data-dws-toggle="${w.id}" title="${on ? tr("Скрыть виджет", "Vidjetni yashiriş") : tr("Показать виджет", "Vidjetni körsatiş")}"></button>
        </div>`;
      });
    });
    body.innerHTML = html;
    body.querySelectorAll("[data-dws-toggle]").forEach(sw => {
      sw.addEventListener("click", () => {
        const id = sw.getAttribute("data-dws-toggle");
        if (_hidden.has(id)) _hidden.delete(id); else _hidden.add(id);
        saveHiddenState(); applyVisibility(); notifyChartsResize(); sound("tap");
        const on = !_hidden.has(id);
        sw.classList.toggle("on", on); sw.setAttribute("aria-checked", String(on));
        const row = body.querySelector(`[data-dws-row="${id}"]`);
        if (row) row.classList.toggle("off", !on);
        if (counter) counter.textContent = `${WIDGETS.length - _hidden.size} / ${WIDGETS.length}`;
      });
    });
  }
  window.openDashboardWidgetSettings = function() {
    loadHiddenState(); ensureStyles();
    let modal = document.getElementById("dashWidgetSettingsModal");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "dashWidgetSettingsModal"; modal.className = "modal-backdrop hidden";
      modal.addEventListener("click", (e) => { if (e.target === modal) modal.classList.add("hidden"); });
      document.body.appendChild(modal);
      document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !modal.classList.contains("hidden")) modal.classList.add("hidden"); });
    }
    modal.innerHTML = `
      <div class="modal-box" onclick="event.stopPropagation()">
        <div class="dws-head">
          <div class="dws-head-left">
            <span class="dws-head-ico">${IC.sliders.replace('width="16" height="16"', 'width="21" height="21"')}</span>
            <div><div class="dws-title">${tr("Настройка дашборда", "Boshqaruv panelini sozlaş")}</div>
            <div class="dws-sub">${tr("Изменения применяются мгновенно и сохраняются для вашего профиля", "Özgarişlar darhol qöllanadi va profilingiz uçun saqlanadi")}</div></div>
          </div>
          <div style="display:inline-flex; align-items:center; gap:8px;"><span class="dws-counter-chip"></span><button type="button" class="icon-circle-btn sm" id="dwsCloseBtn">${IC.close}</button></div>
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
      </div>`;
    const close = () => { modal.classList.add("hidden"); sound("tap"); };
    modal.querySelector("#dwsCloseBtn").onclick = close;
    modal.querySelector("#dwsDoneBtn").onclick = close;
    const applyAll = (hide) => {
      if (hide) WIDGETS.forEach(w => _hidden.add(w.id)); else _hidden.clear();
      saveHiddenState(); applyVisibility(); notifyChartsResize(); sound(hide ? "tap" : "save"); renderSettingsBody();
    };
    modal.querySelector("#dwsShowAllBtn").onclick = () => applyAll(false);
    modal.querySelector("#dwsHideAllBtn").onclick = () => applyAll(true);
    modal.querySelector("#dwsResetBtn").onclick = () => applyAll(false);
    renderSettingsBody();
    modal.classList.remove("hidden"); sound("tap");
  };

  // ---------- 10. WOW: УМНЫЕ ИНСАЙТЫ ----------
  const _ins = { list: [], idx: 0, timer: null, paused: false, lastBuild: 0, sig: "", dismissed: false };
  function buildInsights() {
    const me = getMe();
    if (!me) return [];
    const st = getStateSafe();
    const students = scopedStudents();
    const out = [];
    const now = Date.now(), day = 86400000;
    const bdaysToday = [], bdaysSoon = [];
    if (typeof getDaysUntilBirthday === "function") {
      students.forEach(s => {
        const d = getDaysUntilBirthday(s.birthDate);
        if (d === 0) bdaysToday.push(s);
        else if (d > 0 && d <= 3) bdaysSoon.push(s);
      });
    }
    if (bdaysToday.length) {
      out.push({
        c: "#ec4899", icon: IC.gift,
        text: tr(`Сегодня день рождения у <strong>${bdaysToday.length}</strong> студ. — не забудьте поздравить!`, `Bugun <strong>${bdaysToday.length}</strong> talabaning tuğilgan kuni — tabriklaşni unutmang!`),
        act: tr("Открытка", "Tabriknoma"),
        fn: () => { if (typeof window.openCardStudioModal === "function") window.openCardStudioModal({ preset: "birthday", name: bdaysToday[0].name, sub: bdaysToday[0].group || "", photo: bdaysToday[0].photo || "" }); }
      });
    }
    let red = 0;
    if (typeof computeStudentRisk === "function") {
      students.forEach(s => { try { if (computeStudentRisk(s).level === "red") red++; } catch (_) {} });
    }
    if (red > 0) {
      out.push({
        c: "#ef4444", icon: IC.traffic,
        text: tr(`<strong>${red}</strong> студ. в красной зоне риска — начните с них сегодня.`, `<strong>${red}</strong> talaba qizil xavf zonasida — bugün oşalardan boşlang.`),
        act: tr("Открыть список", "Röyxatni oçiş"),
        fn: () => { if (typeof window.openStudentsByRisk === "function") window.openStudentsByRisk("red"); }
      });
    }
    const roomLast = new Map();
    (st.dormLogs || []).forEach(d => {
      const r = String(d && d.room || "").trim();
      if (!r) return;
      (d.entries || []).forEach(e => { const ts = e && e.date ? new Date(e.date).getTime() : 0; if (ts > (roomLast.get(r) || 0)) roomLast.set(r, ts); });
      if (d.date) { const ts = new Date(d.date).getTime(); if (ts > (roomLast.get(r) || 0)) roomLast.set(r, ts); }
    });
    const rooms = [...new Set(students.filter(s => s.housingType === "dorm" && s.room).map(s => String(s.room).trim()))];
    const overdueRooms = rooms.filter(r => { const ts = roomLast.get(r) || 0; return !ts || (now - ts) > 30 * day; }).length;
    if (overdueRooms > 0) {
      out.push({
        c: "#d97706", icon: IC.plan,
        text: tr(`<strong>${overdueRooms}</strong> комнат без обхода более 30 дней — запланируйте визит.`, `<strong>${overdueRooms}</strong> xona 30 kundan ortiq tekşirilmagan — taşrifni rejalang.`),
        act: tr("План обходов", "Obxod rejasi"),
        fn: () => { const el = document.getElementById("inspectionPlanContainer"); if (el) el.scrollIntoView({ behavior: "smooth", block: "center" }); }
      });
    }
    let incomplete = 0;
    if (typeof getMissingStudentTextFields === "function") {
      students.forEach(s => { try { if (getMissingStudentTextFields(s).length > 0) incomplete++; } catch (_) {} });
    }
    if (incomplete > 0) {
      out.push({
        c: "#2563eb", icon: IC.feed,
        text: tr(`<strong>${incomplete}</strong> карточек с пробелами — 5 минут на дозаполнение поднимут Data Health.`, `<strong>${incomplete}</strong> kartada böş maydonlar bor — 5 daqiqa töldiriş Data Health ni oşiradi.`),
        act: tr("Открыть", "Oçiş"),
        fn: () => { if (typeof window.openIncompleteStudentsAttentionModal === "function") window.openIncompleteStudentsAttentionModal(); }
      });
    }
    if (bdaysSoon.length) {
      out.push({
        c: "#8b5cf6", icon: IC.calendar,
        text: tr(`В ближайшие 3 дня — <strong>${bdaysSoon.length}</strong> дней рождения. Подготовьте открытки заранее.`, `Yaqin 3 kunda — <strong>${bdaysSoon.length}</strong> tuğilgan kun. Tabriknomalarni oldindan tayyorlang.`),
        act: tr("К виджету", "Vidjetga"),
        fn: () => { const el = document.getElementById("birthdaysWidgetContainer"); if (el) el.scrollIntoView({ behavior: "smooth", block: "center" }); }
      });
    }
    const cutoffIso = new Date(now - 7 * day).toISOString().slice(0, 10);
    const myPostsWeek = (st.tgPosts || []).filter(p => p && p.authorId === me.id && String(p.date || "") >= cutoffIso).length;
    if (myPostsWeek === 0) {
      out.push({
        c: "#0ea5e9", icon: IC.news,
        text: tr("На этой неделе ещё не было ваших постов — поделитесь событием группы!", "Bu hafta hali sizning postlaringiz yöq — guruh yangiligi bilan ulaşing!"),
        act: tr("Добавить пост", "Post qöşiş"),
        fn: () => { if (typeof window.switchTab === "function") window.switchTab("telegram"); }
      });
    }
    if (!out.length) {
      out.push({
        c: "#10b981", icon: IC.sparkles,
        text: tr("Все системы в норме: обходы актуальны, рисков нет. Отличная работа!", "Barça tizimlar joyida: obxodlar dolzarb, xavflar yöq. Ajoyib iş!"),
        act: tr("Итоги недели", "Hafta yakunlari"),
        fn: () => window.openPortalWrapped()
      });
    }
    return out.slice(0, 6);
  }
  function renderInsightSlide() {
    const bar = document.getElementById("dlpInsightsBar");
    if (!bar || !_ins.list.length) return;
    _ins.idx = ((_ins.idx % _ins.list.length) + _ins.list.length) % _ins.list.length;
    const it = _ins.list[_ins.idx];
    bar.style.setProperty("--ins-c", it.c);
    const body = bar.querySelector(".dlp-ins-body");
    const ico = bar.querySelector(".dlp-ins-ico");
    const act = bar.querySelector(".dlp-ins-act");
    if (ico) ico.innerHTML = it.icon;
    if (body) {
      body.classList.remove("dlp-ins-fade"); void body.offsetWidth; body.classList.add("dlp-ins-fade");
      body.innerHTML = `<div class="dlp-ins-kicker">${tr("Умный инсайт", "Aqlli maslahat")} • ${_ins.idx + 1}/${_ins.list.length}</div><div class="dlp-ins-text">${it.text}</div>`;
    }
    if (act) { act.textContent = it.act; act.onclick = (e) => { e.stopPropagation(); sound("tap"); try { it.fn(); } catch (_) {} }; }
    bar.querySelectorAll(".dlp-ins-dot").forEach((d, i) => d.classList.toggle("on", i === _ins.idx));
  }
  function ensureInsightsBar() {
    const dash = getDash();
    const me = getMe();
    if (!dash || !me) return;
    const head = dash.querySelector(".page-header, .dash-header, .section-header");
    if (!head) return;
    let bar = document.getElementById("dlpInsightsBar");
    if (!bar) {
      bar = document.createElement("div");
      bar.id = "dlpInsightsBar";
      head.insertAdjacentElement("afterend", bar);
      bar.addEventListener("mouseenter", () => { _ins.paused = true; });
      bar.addEventListener("mouseleave", () => { _ins.paused = false; });
    }
    if (_ins.dismissed) { bar.style.display = "none"; return; }
    const st = getStateSafe();
    const sig = `${typeof currentLang !== "undefined" ? currentLang : "ru"}|${scopedStudents().length}|${(st.auditLog || []).length}|${new Date().toDateString()}`;
    if (!bar.dataset.ready || sig !== _ins.sig || (Date.now() - _ins.lastBuild) > 30000) {
      _ins.sig = sig; _ins.lastBuild = Date.now();
      _ins.list = buildInsights();
      _ins.idx = 0;
      bar.dataset.ready = "1";
      bar.innerHTML = `
        <span class="dlp-ins-ico"></span>
        <div class="dlp-ins-body"></div>
        <button type="button" class="dlp-ins-act"></button>
        <div class="dlp-ins-dots">${_ins.list.map((_, i) => `<button type="button" class="dlp-ins-dot" data-ins-dot="${i}" aria-label="${i + 1}"></button>`).join("")}</div>
        <button type="button" class="dlp-ins-close" title="${tr("Скрыть подсказки", "Maslahatlarni yashiriş")}">${IC.close}</button>`;
      bar.querySelectorAll("[data-ins-dot]").forEach(d => {
        d.onclick = () => { _ins.idx = Number(d.dataset.insDot); renderInsightSlide(); };
      });
      bar.querySelector(".dlp-ins-close").onclick = () => { _ins.dismissed = true; bar.style.display = "none"; sound("tap"); };
      renderInsightSlide();
    }
    if (!_ins.timer) {
      _ins.timer = setInterval(() => {
        if (_ins.paused || document.hidden || _ins.dismissed || _ins.list.length <= 1) return;
        const dashEl = getDash();
        if (!dashEl || dashEl.classList.contains("hidden")) return;
        _ins.idx++; renderInsightSlide();
      }, 7000);
    }
  }

  // ---------- 11. WOW: СТОРИС «ИТОГИ НЕДЕЛИ» ----------
  const _story = { slides: [], idx: 0, elapsed: 0, playing: true, raf: 0, lastTs: 0, data: null, DUR: 6500 };
  function collectWrappedData() {
    const me = getMe();
    const st = getStateSafe();
    const students = scopedStudents();
    const now = Date.now(), day = 86400000;
    const cutoff = now - 7 * day;
    const cutoffIso = new Date(cutoff).toISOString().slice(0, 10);
    const myAudit = (st.auditLog || []).filter(a => a && a.actorId === me.id && (Number(a.ts) || 0) >= cutoff).length;
    let diary = 0, visits = 0;
    ["monitoring", "parentMeetings", "psychLogs", "preventiveLogs", "sportLogs", "dormPedagogueLogs", "womensCouncilLogs"].forEach(k => {
      (st[k] || []).forEach(r => (r.entries || []).forEach(e => { if (e && e.authorId === me.id && String(e.date || "") >= cutoffIso) diary++; }));
    });
    ["dormLogs", "rentLogs"].forEach(k => {
      (st[k] || []).forEach(r => (r.entries || []).forEach(e => { if (e && e.authorId === me.id && String(e.date || "") >= cutoffIso) visits++; }));
    });
    const posts = (st.tgPosts || []).filter(p => p && p.authorId === me.id && String(p.date || "") >= cutoffIso).length;
    const dorm = students.filter(s => s.housingType === "dorm").length;
    const rent = students.filter(s => s.housingType === "rent").length;
    const vols = students.filter(s => typeof getStudentVolunteers === "function" && getStudentVolunteers(s).length > 0).length;
    const bdays = [];
    if (typeof getDaysUntilBirthday === "function") {
      students.forEach(s => { const d = getDaysUntilBirthday(s.birthDate); if (d >= 0 && d <= 7) bdays.push({ name: s.name, d }); });
      bdays.sort((a, b) => a.d - b.d);
    }
    let kpi = null;
    if (me.role === "tutor" && typeof computeTutorKpiMetrics === "function") { try { kpi = computeTutorKpiMetrics(me).total; } catch (_) {} }
    const fmt = (d) => `${String(d.getDate()).padStart(2, "0")}.${String(d.getMonth() + 1).padStart(2, "0")}`;
    return {
      name: me.name || "", students: students.length, dorm, rent, vols,
      actions: myAudit + diary, diary, visits, posts, bdays, kpi,
      period: `${fmt(new Date(cutoff))} — ${fmt(new Date(now))}`
    };
  }
  function buildStorySlides(d) {
    const S = [];
    S.push({
      a: "#ff6b3d", b: "#d946ef", confetti: true,
      kicker: tr("Ваша неделя в портале", "Portaldagi haftangiz"),
      title: tr(`Привет, ${d.name.split(" ")[0] || d.name}!`, `Salom, ${d.name.split(" ")[0] || d.name}!`),
      big: null,
      sub: tr(`Собрали ваши итоги за ${d.period}. Листайте — впереди самое интересное.`, `${d.period} davridagi yakunlaringizni tayyorladik. Varaqlang — eng qiziği oldinda.`),
      chips: [`${tr("Студентов", "Talabalar")}: <strong>${d.students}</strong>`, `${tr("Действий", "Amallar")}: <strong>${d.actions}</strong>`]
    });
    S.push({
      a: "#2563eb", b: "#06b6d4",
      kicker: tr("Ваш контингент", "Sizning kontingentingiz"),
      title: tr("Студенты под вашим крылом", "Qanotingiz ostidagi talabalar"),
      big: d.students,
      sub: tr("Каждый из них — чья-то большая мечта. Вы помогаете ей сбыться.", "Har biri — kimningdir katta orzusi. Siz uni amalga oşirişga yordam berasiz."),
      chips: [`${tr("Общежитие", "Yotoqxona")}: <strong>${d.dorm}</strong>`, `${tr("Аренда", "Ijara")}: <strong>${d.rent}</strong>`, `${tr("Волонтёры", "Volontyorlar")}: <strong>${d.vols}</strong>`]
    });
    S.push({
      a: "#059669", b: "#10b981",
      kicker: tr("Работа с людьми", "Odamlar bilan iş"),
      title: tr("Записей и бесед за неделю", "Hafta davomidagi yozuv va suhbatlar"),
      big: d.diary,
      sub: tr(`Плюс ${d.actions - d.diary} системных действий — карточки, правки, переводы. Итого ${d.actions} касаний за неделю.`, `Yana ${d.actions - d.diary} tizimli amal — kartalar, tahrirlar, ötkazişlar. Jami haftada ${d.actions} teginiş.`),
      chips: [`${tr("Всего действий", "Jami amallar")}: <strong>${d.actions}</strong>`]
    });
    S.push({
      a: "#d97706", b: "#f59e0b",
      kicker: tr("Забота о быте", "Turmuş ğamxörligi"),
      title: tr("Обходов жилья за неделю", "Hafta davomidagi turar joy obxodlari"),
      big: d.visits,
      sub: d.visits > 0
        ? tr("Вы были рядом, когда это важно. Студенты это чувствуют.", "Muhim paytda yonida böldingiz. Talabalar buni his qilişadi.")
        : tr("На этой неделе обходов не было — план-график подскажет, кого навестить.", "Bu hafta obxodlar bölmadi — reja-grafik kimni köriş kerakligini aytadi."),
      chips: []
    });
    S.push({
      a: "#7c3aed", b: "#6366f1",
      kicker: tr("Голос группы", "Guruh ovozi"),
      title: tr("Постов в Telegram за неделю", "Hafta davomidagi Telegram postlari"),
      big: d.posts,
      sub: d.bdays.length
        ? tr(`А впереди ещё ${d.bdays.length} дней рождения — отличный повод для тёплого поста.`, `Oldinda yana ${d.bdays.length} tuğilgan kun bor — iliq post uçun ajoyib bahona.`)
        : tr("Рассказывайте о жизни групп — это мотивирует студентов.", "Guruhlar hayoti haqida aytib boring — bu talabalarni ruhlantiradi."),
      list: d.bdays.slice(0, 4).map(b => ({
        left: b.name, right: b.d === 0 ? tr("сегодня!", "bugun!") : tr(`через ${b.d} дн.`, `${b.d} kundan söng`)
      }))
    });
    S.push({
      a: "#0f172a", b: "#312e81", confetti: true, finale: true,
      kicker: tr("Итог недели", "Hafta yakuni"),
      title: d.kpi !== null ? tr("Ваш KPI и общая энергия", "Sizning KPI va umumiy energiya") : tr("Спасибо за вашу работу!", "İşingiz uçun rahmat!"),
      big: d.kpi !== null ? d.kpi : d.actions,
      bigSuffix: d.kpi !== null ? "/ 100" : "",
      sub: tr("Сохраните карточку итогов и поделитесь с коллегами — вы это заслужили.", "Yakunlar kartoçkasini saqlang va hamkasblar bilan ulaşing — siz bunga loyiqsiz."),
      chips: [
        `${tr("Студенты", "Talabalar")}: <strong>${d.students}</strong>`,
        `${tr("Действия", "Amallar")}: <strong>${d.actions}</strong>`,
        `${tr("Обходы", "Obxodlar")}: <strong>${d.visits}</strong>`,
        `${tr("Посты", "Postlar")}: <strong>${d.posts}</strong>`
      ]
    });
    return S;
  }
  function storyCountUp(el, target, suffix) {
    if (!el) return;
    if (reduceMotion()) { el.innerHTML = `${target}${suffix ? ` <small>${suffix}</small>` : ""}`; return; }
    const start = performance.now(), dur = 750;
    const step = (now) => {
      const p = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      el.innerHTML = `${Math.round(target * eased)}${suffix ? ` <small>${suffix}</small>` : ""}`;
      if (p < 1 && el.isConnected) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }
  function spawnStoryConfetti(card) {
    if (reduceMotion()) return;
    const hues = ["#fde047", "#38bdf8", "#34d399", "#f472b6", "#a78bfa", "#fb923c"];
    for (let i = 0; i < 26; i++) {
      const s = document.createElement("span");
      s.className = "dlp-confetti";
      s.style.left = `${Math.random() * 100}%`;
      s.style.background = hues[i % hues.length];
      s.style.animationDuration = `${2.4 + Math.random() * 1.8}s`;
      s.style.animationDelay = `${Math.random() * 0.8}s`;
      card.appendChild(s);
      setTimeout(() => s.remove(), 5200);
    }
  }
  function renderStorySlide() {
    const modal = document.getElementById("dlpWrappedModal");
    if (!modal) return;
    const card = modal.querySelector(".dlp-story-card");
    const s = _story.slides[_story.idx];
    if (!card || !s) return;
    card.style.setProperty("--st-a", s.a);
    card.style.setProperty("--st-b", s.b);
    card.querySelectorAll(".dlp-story-seg").forEach((seg, i) => {
      const fill = seg.querySelector("i");
      if (fill) fill.style.width = i < _story.idx ? "100%" : "0%";
    });
    const body = card.querySelector(".dlp-story-body");
    body.innerHTML = `
      <div class="dlp-story-kicker">${esc(s.kicker)}</div>
      <div class="dlp-story-title">${esc(s.title)}</div>
      ${s.big !== null && s.big !== undefined ? `<div class="dlp-story-big" id="dlpStoryBig">0</div>` : ""}
      ${s.sub ? `<div class="dlp-story-sub">${esc(s.sub)}</div>` : ""}
      ${s.chips && s.chips.length ? `<div class="dlp-story-chips">${s.chips.map(c => `<span class="dlp-story-chip">${c}</span>`).join("")}</div>` : ""}
      ${s.list && s.list.length ? `<div class="dlp-story-list">${s.list.map(r => `<div class="dlp-story-list-row"><span>${esc(r.left)}</span><span>${esc(r.right)}</span></div>`).join("")}</div>` : ""}
      ${s.finale ? `<div class="dlp-story-actions">
        <button type="button" class="dlp-story-btn light" id="dlpStoryShareBtn">${IC.download}<span>${tr("Карточка PNG", "PNG kartoçka")}</span></button>
        <button type="button" class="dlp-story-btn ghost" id="dlpStoryDoneBtn">${tr("Закрыть", "Yopiş")}</button>
      </div>` : ""}`;
    if (s.big !== null && s.big !== undefined) storyCountUp(body.querySelector("#dlpStoryBig"), s.big, s.bigSuffix || "");
    if (s.confetti) spawnStoryConfetti(card);
    const shareBtn = body.querySelector("#dlpStoryShareBtn");
    if (shareBtn) shareBtn.onclick = (e) => { e.stopPropagation(); exportWrappedPng(); };
    const doneBtn = body.querySelector("#dlpStoryDoneBtn");
    if (doneBtn) doneBtn.onclick = (e) => { e.stopPropagation(); closePortalWrapped(); };
    _story.elapsed = 0;
    sound("tap");
  }
  function storyLoop(ts) {
    const modal = document.getElementById("dlpWrappedModal");
    if (!modal || modal.classList.contains("hidden")) { _story.raf = 0; return; }
    _story.raf = requestAnimationFrame(storyLoop);
    if (!_story.lastTs) { _story.lastTs = ts; return; }
    const dt = ts - _story.lastTs;
    _story.lastTs = ts;
    if (!_story.playing || document.hidden) return;
    _story.elapsed += dt;
    const seg = modal.querySelectorAll(".dlp-story-seg")[_story.idx];
    const fill = seg ? seg.querySelector("i") : null;
    if (fill) fill.style.width = `${Math.min(100, (_story.elapsed / _story.DUR) * 100)}%`;
    if (_story.elapsed >= _story.DUR) {
      if (_story.idx < _story.slides.length - 1) { _story.idx++; renderStorySlide(); }
      else { _story.playing = false; if (fill) fill.style.width = "100%"; }
    }
  }
  function closePortalWrapped() {
    const modal = document.getElementById("dlpWrappedModal");
    if (modal) modal.classList.add("hidden");
    if (_story.raf) { cancelAnimationFrame(_story.raf); _story.raf = 0; }
    _story.lastTs = 0;
    sound("tap");
  }
  window.openPortalWrapped = function() {
    const me = getMe();
    if (!me) return;
    ensureStyles();
    _story.data = collectWrappedData();
    _story.slides = buildStorySlides(_story.data);
    _story.idx = 0; _story.elapsed = 0; _story.playing = true; _story.lastTs = 0;
    let modal = document.getElementById("dlpWrappedModal");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "dlpWrappedModal"; modal.className = "hidden";
      document.body.appendChild(modal);
    }
    modal.innerHTML = `
      <div class="dlp-story-card">
        <div class="dlp-story-progress">${_story.slides.map((_, i) => `<button type="button" class="dlp-story-seg" data-story-seg="${i}"><i></i></button>`).join("")}</div>
        <div class="dlp-story-top">
          <span class="dlp-story-brand">${IC.sparkles}<span>MyTutors • ${esc(_story.data.period)}</span></span>
          <button type="button" class="dlp-story-close" id="dlpStoryCloseBtn">${IC.close}</button>
        </div>
        <div class="dlp-story-body"></div>
        <button type="button" class="dlp-story-nav prev" id="dlpStoryPrev" aria-label="${tr("Назад", "Orqaga")}"></button>
        <button type="button" class="dlp-story-nav next" id="dlpStoryNext" aria-label="${tr("Вперёд", "Oldinga")}"></button>
        <div class="dlp-story-hint">${tr("Удерживайте для паузы • ← → для навигации", "Pauza uçun bosib turing • ← → navigatsiya")}</div>
      </div>`;
    modal.classList.remove("hidden");
    const card = modal.querySelector(".dlp-story-card");
    modal.querySelector("#dlpStoryCloseBtn").onclick = closePortalWrapped;
    modal.querySelector("#dlpStoryPrev").onclick = () => { if (_story.idx > 0) { _story.idx--; _story.playing = true; renderStorySlide(); } };
    modal.querySelector("#dlpStoryNext").onclick = () => {
      if (_story.idx < _story.slides.length - 1) { _story.idx++; _story.playing = true; renderStorySlide(); }
      else closePortalWrapped();
    };
    modal.querySelectorAll("[data-story-seg]").forEach(seg => {
      seg.onclick = (e) => { e.stopPropagation(); _story.idx = Number(seg.dataset.storySeg); _story.playing = true; renderStorySlide(); };
    });
    card.addEventListener("pointerdown", (e) => { if (!e.target.closest("button")) _story.playing = false; });
    card.addEventListener("pointerup", () => { _story.playing = true; });
    card.addEventListener("pointerleave", () => { _story.playing = true; });
    modal.onclick = (e) => { if (e.target === modal) closePortalWrapped(); };
    renderStorySlide();
    if (!_story.raf) _story.raf = requestAnimationFrame(storyLoop);
    try { localStorage.setItem(wrappedSeenKey(), "1"); } catch (_) {}
    ensureStoriesButton();
  };
  document.addEventListener("keydown", (e) => {
    const modal = document.getElementById("dlpWrappedModal");
    if (!modal || modal.classList.contains("hidden")) return;
    if (e.key === "Escape") closePortalWrapped();
    else if (e.key === "ArrowRight") { if (_story.idx < _story.slides.length - 1) { _story.idx++; _story.playing = true; renderStorySlide(); } }
    else if (e.key === "ArrowLeft") { if (_story.idx > 0) { _story.idx--; _story.playing = true; renderStorySlide(); } }
  });
  function exportWrappedPng() {
    const d = _story.data;
    if (!d) return;
    const W = 1080, H = 1350;
    const c = document.createElement("canvas");
    c.width = W; c.height = H;
    const ctx = c.getContext("2d");
    const bg = ctx.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, "#0f172a"); bg.addColorStop(1, "#312e81");
    ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
    const accent = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim() || "#ff6b3d";
    ctx.fillStyle = accent; ctx.fillRect(0, 0, W, 10);
    const glow = ctx.createRadialGradient(W * 0.8, 220, 40, W * 0.8, 220, 480);
    glow.addColorStop(0, "rgba(217,70,239,0.28)"); glow.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = glow; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = "rgba(255,255,255,0.65)";
    ctx.font = "800 26px Onest, system-ui, sans-serif";
    ctx.fillText("MYTUTORS • " + tr("ИТОГИ НЕДЕЛИ", "HAFTA YAKUNLARI"), 72, 110);
    ctx.fillStyle = "#ffffff";
    ctx.font = "800 58px Onest, system-ui, sans-serif";
    ctx.fillText(String(d.name).slice(0, 30), 72, 196);
    ctx.fillStyle = "rgba(255,255,255,0.75)";
    ctx.font = "600 30px Onest, system-ui, sans-serif";
    ctx.fillText(d.period, 72, 248);
    const stats = [
      [tr("Студенты", "Talabalar"), d.students, "#38bdf8"],
      [tr("Действия", "Amallar"), d.actions, "#34d399"],
      [tr("Обходы", "Obxodlar"), d.visits, "#fbbf24"],
      [tr("Посты", "Postlar"), d.posts, "#f472b6"]
    ];
    stats.forEach((s, i) => {
      const x = 72 + (i % 2) * 480, y = 330 + Math.floor(i / 2) * 300;
      ctx.fillStyle = "rgba(255,255,255,0.08)";
      ctx.beginPath();
      if (ctx.roundRect) ctx.roundRect(x, y, 440, 260, 28); else ctx.rect(x, y, 440, 260);
      ctx.fill();
      ctx.fillStyle = s[2];
      ctx.font = "800 96px Onest, system-ui, sans-serif";
      ctx.fillText(String(s[1]), x + 36, y + 140);
      ctx.fillStyle = "rgba(255,255,255,0.8)";
      ctx.font = "700 30px Onest, system-ui, sans-serif";
      ctx.fillText(s[0], x + 36, y + 200);
    });
    if (d.kpi !== null) {
      ctx.fillStyle = accent;
      ctx.font = "800 40px Onest, system-ui, sans-serif";
      ctx.fillText(`KPI: ${d.kpi} / 100`, 72, 1030);
    }
    if (d.bdays.length) {
      ctx.fillStyle = "rgba(255,255,255,0.75)";
      ctx.font = "600 28px Onest, system-ui, sans-serif";
      ctx.fillText(tr(`Впереди ${d.bdays.length} дней рождения 🎂`, `Oldinda ${d.bdays.length} tuğilgan kun 🎂`).replace("🎂", ""), 72, 1090);
    }
    ctx.fillStyle = "rgba(255,255,255,0.5)";
    ctx.font = "600 24px Onest, system-ui, sans-serif";
    ctx.fillText("mytutors.uz • SRIUTCH • Samarkand", 72, H - 72);
    const a = document.createElement("a");
    a.download = `MyTutors_Week_${new Date().toISOString().slice(0, 10)}.png`;
    a.href = c.toDataURL("image/png");
    a.click();
    sound("save");
    if (typeof showToast === "function") showToast(tr("Карточка итогов сохранена (PNG)", "Yakunlar kartoçkasi saqlandi (PNG)"));
  }

  // ---------- 12. WOW: SPOTLIGHT / TILT / RIPPLE ----------
  function initSpotlightTilt() {
    if (reduceMotion() || coarsePointer() || window.__dlpSpotlightBound) return;
    window.__dlpSpotlightBound = true;
    let raf = 0, lastEvt = null, lastCard = null;
    const resetCard = (card) => {
      if (!card) return;
      card.style.removeProperty("--dlp-mx"); card.style.removeProperty("--dlp-my");
      card.style.removeProperty("--dlp-rx"); card.style.removeProperty("--dlp-ry");
    };
    const apply = () => {
      raf = 0;
      const e = lastEvt;
      if (!e || !e.target || !e.target.closest) return;
      const card = e.target.closest("#view-dashboard .bento-card, #view-dashboard .kpi-card");
      if (card !== lastCard) { resetCard(lastCard); lastCard = card; }
      if (!card) return;
      const r = card.getBoundingClientRect();
      if (!r.width || !r.height) return;
      const x = e.clientX - r.left, y = e.clientY - r.top;
      card.style.setProperty("--dlp-mx", `${x}px`);
      card.style.setProperty("--dlp-my", `${y}px`);
      if (card.classList.contains("kpi-card")) {
        card.style.setProperty("--dlp-ry", `${(((x / r.width) - 0.5) * 6).toFixed(2)}deg`);
        card.style.setProperty("--dlp-rx", `${((0.5 - (y / r.height)) * 6).toFixed(2)}deg`);
      }
    };
    document.addEventListener("pointermove", (e) => {
      lastEvt = e;
      if (!raf) raf = requestAnimationFrame(apply);
    }, { passive: true });
    document.addEventListener("pointerleave", () => { resetCard(lastCard); lastCard = null; }, true);
  }
  function initRipple() {
    if (window.__dlpRippleBound) return;
    window.__dlpRippleBound = true;
    document.addEventListener("pointerdown", (e) => {
      if (reduceMotion()) return;
      const b = e.target && e.target.closest ? e.target.closest(".btn-orange,.btn-blue,.btn-green,.btn-dark") : null;
      if (!b) return;
      const r = b.getBoundingClientRect();
      const d = Math.max(r.width, r.height);
      const s = document.createElement("span");
      s.className = "dlp-ripple";
      s.style.width = s.style.height = `${d}px`;
      s.style.left = `${e.clientX - r.left - d / 2}px`;
      s.style.top = `${e.clientY - r.top - d / 2}px`;
      b.appendChild(s);
      s.addEventListener("animationend", () => s.remove());
    }, { passive: true });
  }

  // ---------- 13. ХУКИ И СИНХРОНИЗАЦИЯ ----------
  let _busy = false;
  function syncAll() {
    if (_busy) return;
    _busy = true;
    try {
      if (!getMe()) return;
      loadHiddenState();
      ensureStyles();
      hideMonthlyDocxButton();
      ensureRiskPulseRow();
      ensureFeedBdayRow();
      decorateVisitPhotosFeed();
      applyBdayPage();
      fixAttentionGridWidth();
      ensureInsightsBar();
      applyVisibility();
      ensureSettingsButton();
      ensureWidgetButtonsRow();
      enhanceQuietModal();
    } finally {
      requestAnimationFrame(() => { _busy = false; });
    }
  }
  function wrap(fnName, afterFn) {
    const orig = window[fnName];
    if (typeof orig !== "function" || orig.__dlpWrapped) return;
    const w = function() {
      const res = orig.apply(this, arguments);
      try { if (afterFn) afterFn(); } catch (_) {}
      try { syncAll(); } catch (_) {}
      return res;
    };
    w.__dlpWrapped = true;
    window[fnName] = w;
  }
  wrap("renderDashboard");
  wrap("renderAllViews");
  wrap("setLanguage", () => { _ins.sig = ""; });
  wrap("renderBirthdaysWidget", applyBdayPage);
  wrap("renderVisitPhotosFeed", decorateVisitPhotosFeed);
  wrap("renderAttentionAlerts", fixAttentionGridWidth);

  if (typeof MutationObserver !== "undefined") {
    let t = null;
    const obs = new MutationObserver(() => {
      if (_busy || t) return;
      t = setTimeout(() => { t = null; syncAll(); }, 120);
    });
    obs.observe(document.body, { childList: true, subtree: true });
  }

  ensureStyles();
  initSpotlightTilt();
  initRipple();
  if (getMe()) syncAll();
})();
