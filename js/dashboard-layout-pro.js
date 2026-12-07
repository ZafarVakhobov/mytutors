// ==================== DASHBOARD LAYOUT PRO (js/dashboard-layout-pro.js) ====================
// Единый модуль компоновки и кастомизации дашборда. Подключается после js/semester-ribbon-pro.js.
// v3:
//  1. «Индекс риска» + «Пульс групп» в одну строку; «Что нового» + «Дни рождения» в одну строку
//     с одинаковой высотой карточек и пагинацией дней рождения.
//  2. Ровный вертикальный ритм между ВСЕМИ блоками дашборда (ничего не липнет и не зияет).
//  3. Кнопки виджетов («Свернуть виджеты» + «Настройка виджетов») вынесены в отдельный нижний ряд.
//  4. Убрана кнопка «Отчёт DOCX / Oylik DOCX» из шапки.
//  5. Плашки «Требует внимания» растянуты на всю ширину без пустого трека справа.
//  6. Пустые категории ленты фото получают некликабельные ghost-плашки «Пока фото нет…».
//  7. Модаль «Тихие студенты»: современная шапка + аккуратный скроллбар внутри окна.
//  8. Гибкая настройка видимости виджетов per-user, мгновенно, без перезагрузки.
(function initDashboardLayoutPro() {
  if (window.__dashboardLayoutProLoaded) return;
  window.__dashboardLayoutProLoaded = true;

  const HIDDEN_KEY_PREFIX = "mytutors_dash_hidden_widgets_v1_";
  const ROW_ID = "dashRiskPulseRow";
  const FEED_ROW_ID = "dashFeedBdayRow";
  const BTN_ROW_ID = "dlpWidgetBtnRow";
  const BDAY_PAGE_SIZE = 6;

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

  const _dlp = { bdayPage: 0 };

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
    photoOff: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M15 8h.01"/><path d="M3 6a3 3 0 0 1 3 -3h12a3 3 0 0 1 3 3v12a3 3 0 0 1 -3 3h-12a3 3 0 0 1 -3 -3v-12z"/><path d="M3 16l5 -5c.928 -.893 2.072 -.893 3 0l5 5"/><path d="M14 14l1 -1c.928 -.893 2.072 -.893 3 0l3 3"/></svg>`,
    trophy: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 21h8"/><path d="M12 17v4"/><path d="M7 4h10"/><path d="M17 4v8a5 5 0 0 1 -10 0v-8"/><path d="M5 9m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/><path d="M19 9m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/></svg>`,
    history: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 8v4l3 3"/><path d="M3.05 11a9 9 0 1 1 .5 4m-.5 5v-5h5"/></svg>`,
    gift: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8m0 1a1 1 0 0 1 1 -1h16a1 1 0 0 1 1 1v2a1 1 0 0 1 -1 1h-16a1 1 0 0 1 -1 -1z"/><path d="M12 8v13"/><path d="M19 12v7a2 2 0 0 1 -2 2h-10a2 2 0 0 1 -2 -2v-7"/><path d="M7.5 8a2.5 2.5 0 0 1 0 -5a4.8 8 0 0 1 4.5 5a4.8 8 0 0 1 4.5 -5a2.5 2.5 0 0 1 0 5"/></svg>`,
    feed: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6h16"/><path d="M4 12h10"/><path d="M4 18h7"/><path d="M18 15l3 3l-3 3"/></svg>`,
    chevL: `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6l-6 6l6 6"/></svg>`,
    chevR: `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6l-6 6"/></svg>`,
    close: `<svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6l-12 12"/><path d="M6 6l12 12"/></svg>`
  };

  // ---------- 1. РЕЕСТР ВИДЖЕТОВ ----------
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
    if (!st) {
      st = document.createElement("style");
      st.id = "dashLayoutProStyles";
      document.head.appendChild(st);
    }
    st.textContent = `
      /* ===== 0. ЕДИНЫЙ ВЕРТИКАЛЬНЫЙ РИТМ ДАШБОРДА (20px между всеми блоками) ===== */
      #view-dashboard > * { margin-top: 0 !important; margin-bottom: 0 !important; }
      #view-dashboard > * + * { margin-top: 20px !important; }
      @media (max-width: 760px) {
        #view-dashboard > * + * { margin-top: 14px !important; }
      }

      /* ===== 1. КНОПКА «ОТЧЁТ DOCX / OYLIK DOCX» СКРЫТА ===== */
      #view-dashboard [data-i18n="btn_monthly_docx"],
      #view-dashboard button[onclick*="exportMonthlyTutorReportDocx"] { display: none !important; }

      /* ===== 2. НИЖНИЙ РЯД КНОПОК ВИДЖЕТОВ ===== */
      #${BTN_ROW_ID} {
        display: flex;
        align-items: center;
        gap: 10px;
        flex-wrap: wrap;
        width: 100%;
        flex: 0 0 100%;
        padding-top: 2px;
      }
      #${BTN_ROW_ID} > button { flex: 0 0 auto; }

      /* ===== 3. СТРОКА «ИНДЕКС РИСКА + ПУЛЬС ГРУПП» ===== */
      #${ROW_ID} {
        display: grid;
        grid-template-columns: minmax(300px, 0.72fr) minmax(0, 1.28fr);
        gap: 20px;
        align-items: stretch;
      }
      #${ROW_ID} > * { min-width: 0; margin: 0 !important; }
      #${ROW_ID} > * > .bento-card { height: 100%; box-sizing: border-box; }
      #${ROW_ID}.single { grid-template-columns: 1fr; }
      @media (max-width: 1100px) { #${ROW_ID} { grid-template-columns: 1fr; } }
      @media (min-width: 1101px) {
        #${ROW_ID}:not(.single) .risk-strip-card {
          flex-direction: column; align-items: stretch; justify-content: flex-start; gap: 16px;
        }
        #${ROW_ID}:not(.single) .risk-strip-card .risk-pills-row {
          flex-direction: column; align-items: stretch; gap: 10px; margin-top: auto;
        }
        #${ROW_ID}:not(.single) .risk-stat-pill {
          width: 100%; height: 46px; justify-content: flex-start; padding: 0 15px;
          font-size: 13.5px; border-radius: 13px;
        }
        #${ROW_ID}:not(.single) .risk-stat-pill .risk-dot { width: 10px; height: 10px; }
      }

      /* ===== 4. СТРОКА «ЧТО НОВОГО + ДНИ РОЖДЕНИЯ» (одинаковая высота) ===== */
      #${FEED_ROW_ID} {
        display: grid;
        grid-template-columns: minmax(0, 1.32fr) minmax(0, 1fr);
        gap: 20px;
        align-items: stretch;
      }
      #${FEED_ROW_ID} > * { min-width: 0; margin: 0 !important; }
      #${FEED_ROW_ID} > * > .bento-card {
        height: 100%; box-sizing: border-box;
        display: flex; flex-direction: column;
      }
      #${FEED_ROW_ID}.single { grid-template-columns: 1fr; }
      @media (max-width: 1100px) { #${FEED_ROW_ID} { grid-template-columns: 1fr; } }
      #${FEED_ROW_ID} .activity-feed-list {
        flex: 1 1 auto;
        height: 420px;
        min-height: 0;
        max-height: none;
      }
      #${FEED_ROW_ID} .bday-list-row {
        display: flex; flex-direction: column; gap: 8px;
        margin-top: 10px; flex: 1 1 auto; min-height: 0;
      }
      #${FEED_ROW_ID} .bday-chip-card { width: 100%; min-width: 0; flex: 0 0 auto; }
      .dlp-bday-pager {
        display: flex; align-items: center; justify-content: flex-end; gap: 8px;
        margin-top: 12px; padding-top: 10px; border-top: 1px solid var(--border);
      }
      .dlp-bday-page-info {
        font-size: 12px; font-weight: 700; color: var(--text-muted);
        min-width: 44px; text-align: center; font-variant-numeric: tabular-nums;
      }
      .dlp-bday-arrow {
        width: 30px; height: 30px; border-radius: 999px;
        border: 1px solid var(--border); background: var(--surface); color: var(--text);
        display: inline-flex; align-items: center; justify-content: center; cursor: pointer;
        transition: border-color .15s ease, color .15s ease, background .15s ease, opacity .15s ease;
      }
      .dlp-bday-arrow:hover:not(:disabled) { border-color: var(--accent, #ff6b3d); color: var(--accent, #ff6b3d); background: var(--surface-alt); }
      .dlp-bday-arrow:disabled { opacity: .38; cursor: not-allowed; }

      /* ===== 5. «ТРЕБУЕТ ВНИМАНИЯ»: плашки на всю ширину ===== */
      @media (min-width: 901px) {
        #attentionAlertsContainer .attention-grid {
          grid-template-columns: repeat(var(--dlp-attn-cols, 4), minmax(0, 1fr)) !important;
        }
      }
      #attentionAlertsContainer .attention-card { min-width: 0; }

      /* ===== 6. GHOST-ПЛАШКИ ПУСТОЙ ЛЕНТЫ ФОТО ===== */
      .dlp-photo-ghost-strip { cursor: default !important; }
      .dlp-photo-ghost {
        flex: 0 0 215px; width: 215px; height: 158px;
        border-radius: 14px;
        border: 1.5px dashed var(--border);
        background:
          repeating-linear-gradient(-45deg, rgba(148,163,184,0.05) 0 10px, transparent 10px 20px),
          var(--surface-alt);
        display: flex; flex-direction: column; align-items: center; justify-content: center;
        gap: 9px; color: var(--text-muted); text-align: center; padding: 12px;
        cursor: default; user-select: none;
      }
      .dlp-photo-ghost svg { opacity: .55; }
      .dlp-photo-ghost span { font-size: 12px; font-weight: 700; line-height: 1.35; opacity: .8; }
      .dlp-photo-ghost small { font-size: 10.5px; font-weight: 600; opacity: .6; }

      /* ===== 7. МОДАЛЬ «ТИХИЕ СТУДЕНТЫ» ===== */
      .clq-pro-box { overflow: hidden !important; border-radius: 22px !important; display: flex; flex-direction: column; }
      .clq-pro-head {
        background: linear-gradient(120deg, rgba(16,185,129,0.10), rgba(56,189,248,0.07) 60%, transparent);
        border-bottom: 1px solid var(--border) !important; padding: 16px 20px !important;
      }
      body.dark .clq-pro-head { background: linear-gradient(120deg, rgba(16,185,129,0.16), rgba(56,189,248,0.10) 60%, transparent); }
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
      .clq-pro-list, .clq-pro-box .modal-body {
        scrollbar-width: thin !important;
        scrollbar-color: rgba(100,116,139,0.38) transparent !important;
        overscroll-behavior: contain; scrollbar-gutter: stable;
      }
      body.dark .clq-pro-list, body.dark .clq-pro-box .modal-body { scrollbar-color: rgba(148,163,184,0.30) transparent !important; }
      .clq-pro-list::-webkit-scrollbar, .clq-pro-box .modal-body::-webkit-scrollbar { width: 6px !important; height: 6px !important; }
      .clq-pro-list::-webkit-scrollbar-track, .clq-pro-box .modal-body::-webkit-scrollbar-track { background: transparent !important; }
      .clq-pro-list::-webkit-scrollbar-thumb, .clq-pro-box .modal-body::-webkit-scrollbar-thumb { background: rgba(100,116,139,0.34) !important; border-radius: 999px !important; }
      .clq-pro-list::-webkit-scrollbar-thumb:hover, .clq-pro-box .modal-body::-webkit-scrollbar-thumb:hover { background: rgba(var(--accent-rgb,255,107,61),0.62) !important; }
      body.dark .clq-pro-list::-webkit-scrollbar-thumb, body.dark .clq-pro-box .modal-body::-webkit-scrollbar-thumb { background: rgba(148,163,184,0.28) !important; }
      .clq-pro-list { max-height: min(62vh, 560px); padding-right: 8px; }
      .clq-pro-row { border-radius: 12px !important; transition: border-color .15s ease, transform .15s ease, box-shadow .15s ease; }
      .clq-pro-row:hover { border-color: rgba(var(--accent-rgb,255,107,61),0.45) !important; transform: translateY(-1px); box-shadow: 0 6px 16px rgba(15,23,42,0.06); }

      /* ===== 8. НАСТРОЙКА ВИДЖЕТОВ ===== */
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
      .dws-section-title { font-size: 10.5px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.06em; color: var(--text-muted); margin: 12px 2px 7px; }
      .dws-section-title:first-child { margin-top: 0; }
      .dws-row {
        display: flex; align-items: center; gap: 12px; padding: 10px 12px; border-radius: 14px;
        background: var(--surface-alt); border: 1px solid var(--border); margin-bottom: 7px;
        transition: border-color .16s ease, opacity .2s ease;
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
      .dws-foot { display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; padding: 13px 20px; border-top: 1px solid var(--border); }
      @media (prefers-reduced-motion: reduce) {
        .dws-switch::after, .clq-pro-row, .dws-row, .dlp-bday-arrow { transition: none !important; }
      }
    `;
  }

  // ---------- 4. ПАРНЫЕ СТРОКИ ВИДЖЕТОВ ----------
  function ensurePairRow(rowId, firstId, secondEl, updateFn) {
    const dash = getDash();
    const first = document.getElementById(firstId);
    if (!dash || !first) return null;
    let row = document.getElementById(rowId);
    if (!row) {
      row = document.createElement("div");
      row.id = rowId;
      first.parentNode.insertBefore(row, first);
    }
    if (first.parentElement !== row) row.appendChild(first);
    if (secondEl && secondEl.parentElement !== row) row.appendChild(secondEl);
    if (updateFn) updateFn(row, secondEl);
    return row;
  }

  function ensureRiskPulseRow() {
    ensurePairRow(ROW_ID, "riskTrafficLightContainer", findGroupPulseContainer(), updateRiskRowVisibility);
  }
  function updateRiskRowVisibility(row, pulse) {
    row = row || document.getElementById(ROW_ID);
    if (!row) return;
    pulse = pulse || findGroupPulseContainer();
    const riskVisible = !_hidden.has("risk");
    const pulseVisible = pulse && !_hidden.has("groupPulse");
    const cnt = (riskVisible ? 1 : 0) + (pulseVisible ? 1 : 0);
    row.style.display = cnt === 0 ? "none" : "";
    row.classList.toggle("single", cnt === 1);
  }

  function ensureFeedBdayRow() {
    ensurePairRow(FEED_ROW_ID, "activityFeedContainer", document.getElementById("birthdaysWidgetContainer"), updateFeedRowVisibility);
  }
  function updateFeedRowVisibility(row, bday) {
    row = row || document.getElementById(FEED_ROW_ID);
    if (!row) return;
    bday = bday || document.getElementById("birthdaysWidgetContainer");
    const feedVisible = !_hidden.has("activityFeed");
    const bdayVisible = bday && !_hidden.has("birthdays") && bday.innerHTML.trim() !== "";
    const cnt = (feedVisible ? 1 : 0) + (bdayVisible ? 1 : 0);
    row.style.display = cnt === 0 ? "none" : "";
    row.classList.toggle("single", cnt === 1);
  }

  // ---------- 5. ВИДИМОСТЬ ВИДЖЕТОВ ----------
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
    notifyChartsResize._t = setTimeout(() => {
      try { window.dispatchEvent(new Event("resize")); } catch (_) {}
    }, 80);
  }

  // ---------- 6. НИЖНИЙ РЯД КНОПОК ВИДЖЕТОВ + СКРЫТИЕ «OYLIK DOCX» ----------
  function getWidgetBtnRow() {
    const bar = document.getElementById("dashboardFilters");
    const collapseBtn = document.getElementById("dashToggleAllWidgetsBtn");
    const host = bar || (collapseBtn ? collapseBtn.parentElement : null);
    if (!host) return null;
    let row = document.getElementById(BTN_ROW_ID);
    if (!row) {
      row = document.createElement("div");
      row.id = BTN_ROW_ID;
      host.appendChild(row);
    } else if (row.parentElement !== host) {
      host.appendChild(row);
    }
    return row;
  }

  function ensureWidgetButtonsRow() {
    const row = getWidgetBtnRow();
    if (!row) return;
    const collapseBtn = document.getElementById("dashToggleAllWidgetsBtn");
    const settingsBtn = document.getElementById("dashWidgetSettingsBtn");
    if (collapseBtn && collapseBtn.parentElement !== row) row.appendChild(collapseBtn);
    if (settingsBtn && settingsBtn.parentElement !== row) row.appendChild(settingsBtn);
    if (collapseBtn && settingsBtn && collapseBtn.nextElementSibling !== settingsBtn) {
      collapseBtn.insertAdjacentElement("afterend", settingsBtn);
    }
  }

  function hideMonthlyDocxButton() {
    const dash = getDash();
    if (!dash) return;
    dash.querySelectorAll('[data-i18n="btn_monthly_docx"], button[onclick*="exportMonthlyTutorReportDocx"]').forEach(btn => {
      btn.classList.add("hidden");
      btn.setAttribute("aria-hidden", "true");
      btn.tabIndex = -1;
    });
  }

  // ---------- 7. «ТРЕБУЕТ ВНИМАНИЯ»: равномерная ширина плашек ----------
  function fixAttentionGridWidth() {
    const grid = document.querySelector("#attentionAlertsContainer .attention-grid");
    if (!grid) return;
    const cards = grid.querySelectorAll(":scope > .attention-card");
    const n = Math.max(1, Math.min(6, cards.length || 4));
    grid.style.setProperty("--dlp-attn-cols", String(n));
  }

  // ---------- 8. ДНИ РОЖДЕНИЯ: ПАГИНАЦИЯ + ОДИНАКОВАЯ ВЫСОТА ----------
  function applyBdayPage() {
    const card = document.querySelector("#birthdaysWidgetContainer .bento-card");
    if (!card) return;
    const list = card.querySelector(".bday-list-row");
    if (!list) return;
    const chips = Array.from(list.querySelectorAll(".bday-chip-card"));
    const total = chips.length;
    const pages = Math.max(1, Math.ceil(total / BDAY_PAGE_SIZE));
    if (_dlp.bdayPage >= pages) _dlp.bdayPage = pages - 1;
    if (_dlp.bdayPage < 0) _dlp.bdayPage = 0;
    const start = _dlp.bdayPage * BDAY_PAGE_SIZE;
    chips.forEach((chip, i) => {
      chip.style.display = (i >= start && i < start + BDAY_PAGE_SIZE) ? "" : "none";
    });
    let pager = card.querySelector(".dlp-bday-pager");
    if (pages <= 1) {
      if (pager) pager.remove();
      return;
    }
    if (!pager) {
      pager = document.createElement("div");
      pager.className = "dlp-bday-pager";
      pager.innerHTML = `
        <button type="button" class="dlp-bday-arrow" data-dlp-bday="-1" title="${tr("Предыдущая страница", "Oldingi sahifa")}">${IC.chevL}</button>
        <span class="dlp-bday-page-info"></span>
        <button type="button" class="dlp-bday-arrow" data-dlp-bday="1" title="${tr("Следующая страница", "Keyingi sahifa")}">${IC.chevR}</button>
      `;
      list.insertAdjacentElement("afterend", pager);
    }
    const info = pager.querySelector(".dlp-bday-page-info");
    if (info) info.textContent = `${_dlp.bdayPage + 1} / ${pages}`;
    const prev = pager.querySelector('[data-dlp-bday="-1"]');
    const next = pager.querySelector('[data-dlp-bday="1"]');
    if (prev) prev.disabled = _dlp.bdayPage === 0;
    if (next) next.disabled = _dlp.bdayPage >= pages - 1;
  }

  function decorateBirthdaysWidget() {
    const container = document.getElementById("birthdaysWidgetContainer");
    if (!container) return;
    applyBdayPage();
  }

  document.addEventListener("click", (e) => {
    const btn = e.target && e.target.closest ? e.target.closest("[data-dlp-bday]") : null;
    if (!btn || btn.disabled) return;
    e.stopPropagation();
    _dlp.bdayPage += Number(btn.getAttribute("data-dlp-bday")) || 0;
    sound("tap");
    applyBdayPage();
  });

  // ---------- 9. ЛЕНТА ФОТО: GHOST-ПЛАШКИ ВМЕСТО ПУСТОТЫ ----------
  function buildGhostStripHtml(count = 4) {
    const label = tr("Пока фото нет…", "Hozirça foto yöq…");
    const sub = tr("Обходы с фото появятся здесь", "Fotoli obxodlar shu yerda körinadi");
    let tiles = "";
    for (let i = 0; i < count; i++) {
      tiles += `<div class="dlp-photo-ghost" aria-hidden="true">${IC.photoOff}<span>${esc(label)}</span><small>${esc(sub)}</small></div>`;
    }
    return `<div class="visit-photos-strip dlp-photo-ghost-strip">${tiles}</div>`;
  }

  function decorateVisitPhotosFeed() {
    const container = document.getElementById("visitPhotosFeedContainer");
    if (!container) return;
    if (!container.innerHTML.trim()) {
      container.innerHTML = `
        <div class="bento-card">
          <div class="card-head" style="margin-bottom:8px; align-items:center;">
            <div>
              <h3 class="card-title">${tr("Лента фотографий обходов", "Tekşiruv rasmlari lentasi")}</h3>
              <p class="card-sub">${tr("Нажмите на фото для просмотра подробностей и перехода к карточке проверки", "Batafsil ma’lumot va tekşiruv kartasiga ötiş uçun rasm ustiga bosing")}</p>
            </div>
          </div>
          <div class="visit-feed-carousel-wrap">${buildGhostStripHtml(4)}</div>
        </div>
      `;
      return;
    }
    const wrap = container.querySelector(".visit-feed-carousel-wrap");
    if (!wrap) return;
    const strip = wrap.querySelector(".visit-photos-strip");
    const hasItems = strip && strip.querySelector(".visit-feed-item");
    if (!hasItems) {
      wrap.innerHTML = buildGhostStripHtml(4);
    }
  }

  // ---------- 10. МОДАЛЬ «ТИХИЕ СТУДЕНТЫ» ----------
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

  // ---------- 11. КНОПКА И МОДАЛКА НАСТРОЙКИ ВИДЖЕТОВ ----------
  function ensureSettingsButton() {
    if (!getMe()) return;
    const row = getWidgetBtnRow();
    const bar = document.getElementById("dashboardFilters");
    const host = row || bar;
    if (!host) return;
    let btn = document.getElementById("dashWidgetSettingsBtn");
    if (!btn) {
      btn = document.createElement("button");
      btn.type = "button";
      btn.id = "dashWidgetSettingsBtn";
      btn.className = "btn-export";
      btn.style.height = "40px";
      btn.onclick = () => window.openDashboardWidgetSettings();
      host.appendChild(btn);
    } else if (btn.parentElement !== host) {
      host.appendChild(btn);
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

  // ---------- 12. ХУКИ И СИНХРОНИЗАЦИЯ ----------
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
      decorateBirthdaysWidget();
      fixAttentionGridWidth();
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
  wrap("setLanguage");
  wrap("renderBirthdaysWidget", decorateBirthdaysWidget);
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
  if (getMe()) syncAll();
})();
