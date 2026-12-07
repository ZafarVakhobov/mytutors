// ==================== SEMESTER RIBBON PRO (js/semester-ribbon-pro.js) ====================
// Лента учебного года. Подключается после js/portal-care-lab.js.
// v3 «Native»: виджет приведён к общему языку портала — спокойная bento-карточка
// без радужных полей и градиентных плашек: фазы читаются тонкими рельсами,
// точками и цветом текста; кнопки и сворачивание — штатные классы портала.
// Функциональность сохранена полностью: выбор фазы, отсчёт, прогресс года и фазы,
// действия фазы, сворачивание с сохранением, точный указатель «сегодня».
(function initSemesterRibbonPro() {
  if (window.__semesterRibbonProLoaded) return;
  window.__semesterRibbonProLoaded = true;

  const COLLAPSE_KEY = "mytutors_srp_collapsed_v1";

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
  function dayMs() { return 86400000; }
  function sound(kind) { try { if (window.portalUiSounds) window.portalUiSounds.play(kind || "tap"); } catch (_) {} }
  function toast(msg) { try { if (typeof showToast === "function") showToast(msg); } catch (_) {} }

  const MONTHS_RU = ["янв", "фев", "мар", "апр", "мая", "июн", "июл", "авг", "сен", "окт", "ноя", "дек"];
  const MONTHS_OZ = ["yan", "fev", "mar", "apr", "may", "iyn", "iyl", "avg", "sen", "okt", "noy", "dek"];
  function fmtDay(d) {
    const m = isOz() ? MONTHS_OZ : MONTHS_RU;
    return `${d.getDate()} ${m[d.getMonth()]}`;
  }
  function fmtRange(a, b) { return `${fmtDay(a)} — ${fmtDay(b)}`; }

  // ---------- 1. ИКОНКИ (компактные, как в остальных виджетах) ----------
  const IC = {
    route: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M3 17m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/><path d="M17 7m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/><path d="M5 17h6a4 4 0 0 0 4 -4v-2a4 4 0 0 1 4 -4h0"/></svg>`,
    users: `<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 7m-4 0a4 4 0 1 0 8 0a4 4 0 1 0 -8 0"/><path d="M3 21v-2a4 4 0 0 1 4 -4h4a4 4 0 0 1 4 4v2"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/><path d="M21 21v-2a4 4 0 0 0 -3 -3.85"/></svg>`,
    book: `<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 19a9 9 0 0 1 9 0a9 9 0 0 1 9 0"/><path d="M3 6a9 9 0 0 1 9 0a9 9 0 0 1 9 0"/><path d="M3 6l0 13"/><path d="M12 6l0 13"/><path d="M21 6l0 13"/></svg>`,
    snow: `<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v20"/><path d="M4.5 7l15 10"/><path d="M19.5 7l-15 10"/><path d="M9 4l3 2l3 -2"/><path d="M9 20l3 -2l3 2"/></svg>`,
    leaf: `<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 21c.5 -4.5 2.5 -8 7 -10"/><path d="M9 18c6.218 0 10.5 -3.288 11 -12v-2h-4.014c-9 0 -11.986 4 -12 9c0 1 0 3 2 5h3z"/></svg>`,
    trophy: `<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 21l8 0"/><path d="M12 17l0 4"/><path d="M7 4l10 0"/><path d="M17 4v8a5 5 0 0 1 -10 0v-8"/><path d="M5 9m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/><path d="M19 9m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/></svg>`,
    cap: `<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 9l-10 -4l-10 4l10 4l10 -4v6"/><path d="M6 10.6v5.4a6 3 0 0 0 12 0v-5.4"/></svg>`,
    check: `<svg xmlns="http://www.w3.org/2000/svg" width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5l10 -10"/></svg>`,
    chev: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6l6 -6"/></svg>`,
    clock: `<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0"/><path d="M12 7l0 5l3 3"/></svg>`,
    arrow: `<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l14 0"/><path d="M13 18l6 -6"/><path d="M13 6l6 6"/></svg>`
  };

  // ---------- 2. ФАЗЫ УЧЕБНОГО ГОДА ----------
  const PHASES = [
    {
      id: "adapt", ru: "Адаптация", oz: "Moslaşuv", from: [9, 1], to: [10, 31],
      c1: "#d97706", rgb: "217,119,6", icon: IC.users,
      copyRu: "Первокурсники входят в ритм: расселение, знакомство с группой, первые пульс-опросы и мягкий мониторинг.",
      copyOz: "Birinçi kurs talabalari ritmga kiradi: joylaşiş, guruh bilan tanışış, birinçi puls-sörovnomalar va ehtiyotkor monitoring.",
      actions: [["openDormPlacementWizardModal", "Мастер расселения", "Joylaştiriş ustasi"], ["openPulsePollModal", "Пульс-опрос", "Puls-sörovnoma"], ["goMonitoring", "Мониторинг", "Monitoring"]]
    },
    {
      id: "rhythm", ru: "Учебный ритм", oz: "Öqiş ritmi", from: [11, 1], to: [12, 14],
      c1: "#2563eb", rgb: "37,99,235", icon: IC.book,
      copyRu: "Время регулярных обходов и перекличек: держите температуру групп и не теряйте «тихих» студентов.",
      copyOz: "Muntazam obxodlar va yöqlamalar vaqti: guruhlar holatini kuzatib boring, «tinch» talabalarni unutib qöymang.",
      actions: [["openAttendanceRollCallModal", "Перекличка", "Yöqlama"], ["goDorm", "Обходы ТТЖ", "TTJ obxodi"], ["goRent", "Обходы аренды", "Ijara obxodi"]]
    },
    {
      id: "session", ru: "Зимняя сессия", oz: "Qişki sessiya", from: [12, 15], to: [1, 31],
      c1: "#7c3aed", rgb: "124,58,237", icon: IC.snow,
      copyRu: "Стресс и тревожность на пике: психологические беседы, забытые кейсы и профилактика раньше, чем последствия.",
      copyOz: "Stress va xavotir yuqori: psixologik suhbatlar, unutilgan holatlar va oqibatlardan oldin profilaktika.",
      actions: [["goPsych", "Психолог", "Psixolog"], ["openForgottenCasesModal", "Забытые кейсы", "Unutilgan holatlar"], ["goPreventive", "Профилактика", "Profilaktika"]]
    },
    {
      id: "spring", ru: "Весенний семестр", oz: "Bahorgi semestr", from: [2, 1], to: [4, 30],
      c1: "#059669", rgb: "5,150,105", icon: IC.leaf,
      copyRu: "Семестр активности: волонтёрство, кружки, культурные визиты — копите баллы социального индекса.",
      copyOz: "Faollik semestri: volontyorlik, tögaraklar, madaniy taşriflar — ijtimoiy indeks ballarini töplang.",
      actions: [["openSocialActivityRatingModal", "Соц. рейтинг", "Ijtimoiy reyting"], ["goVolunteers", "Волонтёры", "Volontyorlar"], ["openCardStudioModal", "Открытки", "Tabriknoma"]]
    },
    {
      id: "grants", ru: "Итоги и гранты", oz: "Yakun va grantlar", from: [5, 1], to: [7, 10],
      c1: "#db2777", rgb: "219,39,119", icon: IC.trophy,
      copyRu: "До 10 июля — подтверждающие документы на гранты. Сверьте рейтинг, ведомость и должников по контракту.",
      copyOz: "10-iyulgaça — grant hujjatlari. Reyting, qaydnoma va kontrakt qarzdorlarini tekşiring.",
      actions: [["openSocialActivityRatingModal", "Кандидаты на грант", "Grant nomzodlari"], ["exportSocialRatingDocx", "Ведомость DOCX", "Qaydnoma DOCX"], ["goDebtors", "Должники", "Qarzdorlar"]]
    },
    {
      id: "summer", ru: "Выпуск и каникулы", oz: "Bitiruv va ta’til", from: [7, 11], to: [8, 31],
      c1: "#0284c7", rgb: "2,132,199", icon: IC.cap,
      copyRu: "Закройте год: перевод выпускников в архив, бэкап базы и спокойная подготовка к сентябрю.",
      copyOz: "Yilni yoping: bitiruvçilarni arxivga, baza zaxirasi va sentabrga xotirjam tayyorgarlik.",
      actions: [["goAlumni", "Выпускники", "Bitiruvçilar"], ["openBackupSyncHubModal", "Бэкап базы", "Baza zaxirasi"], ["exportSummaryExcelReport", "Сводный Excel", "Yiğma Excel"]]
    }
  ];

  function phaseDates(y) {
    return PHASES.map(p => {
      const sy = p.from[0] >= 9 ? y : y + 1;
      const ey = p.to[0] >= 9 ? y : y + 1;
      return {
        ...p,
        start: new Date(sy, p.from[0] - 1, p.from[1], 0, 0, 0),
        end: new Date(ey, p.to[0] - 1, p.to[1], 23, 59, 59)
      };
    });
  }

  const _state = { selectedId: "", collapsed: false, rendering: false };
  try { _state.collapsed = localStorage.getItem(COLLAPSE_KEY) === "1"; } catch (_) {}

  // ---------- 3. СТИЛИ (в языке портала: surface / border / muted / accent) ----------
  function ensureStyles() {
    let st = document.getElementById("srpRibbonStyles");
    if (!st) {
      st = document.createElement("style");
      st.id = "srpRibbonStyles";
      document.head.appendChild(st);
    }
    st.textContent = `
      #clSemesterRibbonHost { margin: 20px 0 0; }

      /* Карточка — обычная bento, без аур и зерна */
      .srp-card { position: relative; overflow: hidden; }
      .srp-card::before {
        content: ""; position: absolute; left: 0; right: 0; top: 0; height: 2px;
        background: linear-gradient(90deg, rgba(var(--srp-rgb), .5), rgba(var(--srp-rgb), 0) 62%);
        pointer-events: none;
      }

      /* Шапка */
      .srp-head { align-items: center; gap: 12px; flex-wrap: wrap; margin-bottom: 12px; }
      .srp-head-left { display: flex; align-items: center; gap: 11px; min-width: 0; }
      .srp-ico {
        width: 32px; height: 32px; border-radius: 10px; flex-shrink: 0;
        display: inline-flex; align-items: center; justify-content: center;
        color: var(--srp-c1);
        background: rgba(var(--srp-rgb), .11);
        border: 1px solid rgba(var(--srp-rgb), .22);
      }
      .srp-title { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; margin: 0; }
      .srp-year {
        font-size: 10.5px; font-weight: 800; padding: 2px 8px; border-radius: 999px;
        background: var(--surface-alt); border: 1px solid var(--border); color: var(--text-muted);
        font-variant-numeric: tabular-nums; letter-spacing: .01em;
      }
      .srp-sub { margin: 3px 0 0; }
      .srp-sub strong { color: var(--text); font-weight: 700; }
      .srp-head-right { display: inline-flex; align-items: center; gap: 6px; flex-wrap: wrap; flex-shrink: 0; }

      /* Спокойные чипы вместо градиентных плашек */
      .srp-chip {
        display: inline-flex; align-items: center; gap: 6px; height: 28px; padding: 0 11px;
        border-radius: 999px; background: var(--surface-alt); border: 1px solid var(--border);
        font-size: 11.5px; font-weight: 700; color: var(--text-muted); white-space: nowrap;
        font-variant-numeric: tabular-nums;
      }
      .srp-chip strong { color: var(--srp-c1); font-weight: 800; }
      .srp-chip small { font-size: 10px; font-weight: 700; opacity: .85; }
      .srp-ring-chip { padding: 0 11px 0 6px; }
      .srp-ring-chip svg { display: block; flex-shrink: 0; }
      .srp-count-dot {
        width: 6px; height: 6px; border-radius: 50%; background: var(--srp-c1); flex-shrink: 0;
        animation: srpBreathe 2.6s ease-in-out infinite;
      }
      @keyframes srpBreathe {
        0%,100% { box-shadow: 0 0 0 0 rgba(var(--srp-rgb), .4); }
        55% { box-shadow: 0 0 0 4px rgba(var(--srp-rgb), 0); }
      }
      .srp-collapse svg { transition: transform .28s cubic-bezier(.22,1,.36,1); }
      .srp-card.is-collapsed .srp-collapse svg { transform: rotate(-180deg); }

      /* Сворачивание */
      .srp-body { display: grid; grid-template-rows: 1fr; opacity: 1;
        transition: grid-template-rows .34s cubic-bezier(.22,1,.36,1), opacity .24s ease; }
      .srp-card.is-collapsed .srp-body { grid-template-rows: 0fr; opacity: 0; }
      .srp-body-inner { min-height: 0; overflow: hidden; }

      /* Дорожка фаз: тонкие рельсы, цвет — акцентом, а не полем */
      .srp-trackwrap { overflow-x: auto; overflow-y: hidden; padding: 2px 2px 4px; margin: 0 -2px; }
      .srp-trackwrap::-webkit-scrollbar { height: 6px; }
      .srp-trackwrap::-webkit-scrollbar-track { background: var(--surface-alt); border-radius: 99px; }
      .srp-trackwrap::-webkit-scrollbar-thumb { background: rgba(var(--accent-rgb,255,107,61), .38); border-radius: 99px; }
      .srp-trackwrap::-webkit-scrollbar-thumb:hover { background: rgba(var(--accent-rgb,255,107,61), .62); }
      .srp-trackwrap { scrollbar-width: thin; scrollbar-color: rgba(var(--accent-rgb,255,107,61), .42) var(--surface-alt); }
      .srp-track { position: relative; min-width: 660px; padding-top: 26px; }
      .srp-segs { display: flex; gap: 8px; }
      .srp-seg {
        flex: 1 1 0; min-width: 0; display: flex; flex-direction: column; gap: 6px;
        border: none; background: transparent; padding: 0; cursor: pointer;
        font-family: inherit; text-align: center;
        animation: srpSegIn .34s cubic-bezier(.22,1,.36,1) both; animation-delay: calc(var(--i) * 45ms);
      }
      @keyframes srpSegIn { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: translateY(0); } }
      .srp-seg-rail {
        position: relative; height: 8px; border-radius: 999px; background: var(--surface-alt);
        box-shadow: inset 0 0 0 1px var(--border);
        transition: box-shadow .2s ease, background .2s ease;
      }
      .srp-seg-fill {
        position: absolute; left: 0; top: 0; bottom: 0; border-radius: 999px;
        background: rgba(var(--rgb), .42);
        transition: width .45s cubic-bezier(.22,1,.36,1), background .2s ease;
      }
      .srp-seg.is-current .srp-seg-rail { background: rgba(var(--rgb), .16); }
      .srp-seg.is-current .srp-seg-fill { background: rgba(var(--rgb), .92); }
      .srp-seg.is-future .srp-seg-fill { background: transparent; }
      .srp-seg.is-selected .srp-seg-rail {
        box-shadow: inset 0 0 0 1px rgba(var(--rgb), .35), 0 0 0 2px var(--surface), 0 0 0 3px rgba(var(--rgb), .45);
      }
      .srp-seg:hover .srp-seg-rail {
        box-shadow: inset 0 0 0 1px rgba(var(--rgb), .45), 0 2px 8px rgba(var(--rgb), .16);
      }
      .srp-seg.is-selected:hover .srp-seg-rail {
        box-shadow: inset 0 0 0 1px rgba(var(--rgb), .4), 0 0 0 2px var(--surface), 0 0 0 3px rgba(var(--rgb), .6);
      }
      .srp-seg-check {
        position: absolute; right: 1px; top: 50%; transform: translateY(-50%);
        width: 12px; height: 12px; border-radius: 50%;
        background: var(--surface); border: 1px solid rgba(var(--rgb), .45); color: var(--c1);
        display: none; align-items: center; justify-content: center; pointer-events: none;
      }
      .srp-seg.is-done .srp-seg-check { display: inline-flex; }
      .srp-seg-name {
        display: inline-flex; align-items: center; justify-content: center; gap: 5px;
        font-size: 11px; font-weight: 700; color: var(--text-muted);
        white-space: nowrap; overflow: hidden; transition: color .18s ease;
      }
      .srp-seg-name span { overflow: hidden; text-overflow: ellipsis; }
      .srp-seg-dot { width: 6px; height: 6px; border-radius: 50%; background: rgba(var(--rgb), .32); flex-shrink: 0; transition: background .2s ease; }
      .srp-seg.is-done .srp-seg-dot { background: rgba(var(--rgb), .6); }
      .srp-seg.is-done .srp-seg-name { color: var(--text); }
      .srp-seg.is-current .srp-seg-dot, .srp-seg.is-selected .srp-seg-dot { background: var(--c1); }
      .srp-seg.is-current .srp-seg-name, .srp-seg.is-selected .srp-seg-name, .srp-seg:hover .srp-seg-name { color: var(--c1); font-weight: 800; }
      .srp-seg-dates {
        font-size: 9.5px; font-weight: 600; color: var(--text-muted); opacity: .78;
        font-variant-numeric: tabular-nums; white-space: nowrap;
      }
      body.dark .srp-seg-fill { background: rgba(var(--rgb), .55); }
      body.dark .srp-seg.is-current .srp-seg-rail { background: rgba(var(--rgb), .24); }
      body.dark .srp-seg.is-current .srp-seg-fill { background: rgba(var(--rgb), 1); }
      body.dark .srp-seg.is-current .srp-seg-name,
      body.dark .srp-seg.is-selected .srp-seg-name,
      body.dark .srp-seg:hover .srp-seg-name { color: var(--text); }

      /* Указатель «сегодня» — тихая метка вместо яркого пузыря */
      .srp-needle {
        position: absolute; top: 0; height: 42px; transform: translateX(-50%);
        display: flex; flex-direction: column; align-items: center; z-index: 3; pointer-events: none;
        animation: srpNeedleIn .34s cubic-bezier(.22,1,.36,1) .2s both;
      }
      @keyframes srpNeedleIn { from { opacity: 0; transform: translate(-50%, -5px); } to { opacity: 1; transform: translate(-50%, 0); } }
      .srp-needle-lbl {
        font-size: 9.5px; font-weight: 800; color: var(--srp-c1);
        padding: 2px 7px; border-radius: 999px; background: var(--surface);
        border: 1px solid rgba(var(--srp-rgb), .38); white-space: nowrap; font-variant-numeric: tabular-nums;
      }
      .srp-needle-line { flex: 1; width: 2px; border-radius: 2px; margin-top: 3px;
        background: linear-gradient(to bottom, rgba(var(--srp-rgb), .65), rgba(var(--srp-rgb), .12)); }
      .srp-needle-dot {
        width: 7px; height: 7px; border-radius: 50%; background: var(--srp-c1);
        border: 2px solid var(--surface); margin-top: -2px;
        box-shadow: 0 0 0 2px rgba(var(--srp-rgb), .22);
      }

      /* Панель фазы — штатный внутренний блок, как в других виджетах */
      .srp-panel {
        margin-top: 12px; display: flex; align-items: center; gap: 14px; flex-wrap: wrap;
        padding: 12px 14px; border-radius: 14px;
        background: var(--surface-alt);
        border: 1px solid var(--border);
        border-left: 3px solid rgba(var(--srp-rgb), .7);
      }
      .srp-panel.srp-swap { animation: srpPanelIn .26s cubic-bezier(.22,1,.36,1); }
      @keyframes srpPanelIn { from { opacity: 0; transform: translateY(5px); } to { opacity: 1; transform: translateY(0); } }
      .srp-panel-main { flex: 1 1 260px; min-width: 0; }
      .srp-panel-top { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; margin-bottom: 4px; }
      .srp-panel-ico { display: inline-flex; color: var(--srp-c1); flex-shrink: 0; }
      .srp-panel-name { font-size: 13.5px; font-weight: 800; color: var(--text); }
      .srp-panel-dates {
        font-size: 10.5px; font-weight: 800; padding: 2px 8px; border-radius: 999px;
        background: rgba(var(--srp-rgb), .12); border: 1px solid rgba(var(--srp-rgb), .26);
        color: var(--srp-c1); font-variant-numeric: tabular-nums;
      }
      body.dark .srp-panel-dates { background: rgba(var(--srp-rgb), .26); color: var(--text); }
      .srp-panel-daycount { font-size: 10.5px; font-weight: 700; color: var(--text-muted); display: inline-flex; align-items: center; gap: 4px; }
      .srp-panel-copy { font-size: 12.5px; color: var(--text-muted); line-height: 1.5; margin: 0; }
      .srp-panel-progress { margin-top: 8px; height: 4px; border-radius: 999px; background: rgba(var(--srp-rgb), .16); overflow: hidden; }
      .srp-panel-progress > div { height: 100%; border-radius: inherit; background: rgba(var(--srp-rgb), .85); transition: width .45s cubic-bezier(.22,1,.36,1); }
      .srp-panel-actions { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }
      .srp-act { display: inline-flex; align-items: center; gap: 6px; white-space: nowrap; }
      .srp-act svg { flex-shrink: 0; opacity: .7; }
      .srp-act:hover svg { opacity: 1; }

      @media (max-width: 760px) {
        .srp-panel { align-items: flex-start; }
        .srp-panel-actions { width: 100%; }
        .srp-act { flex: 1 1 auto; justify-content: center; }
        .srp-chip { height: 26px; font-size: 11px; }
      }
      @media (prefers-reduced-motion: reduce) {
        .srp-seg, .srp-needle, .srp-panel.srp-swap, .srp-count-dot { animation: none !important; }
        .srp-body, .srp-seg-fill, .srp-panel-progress > div, .srp-collapse svg { transition: none !important; }
      }
    `;
  }

  // ---------- 4. РАЗМЕЩЕНИЕ (между графиками и «Требует внимания») ----------
  function getHost() {
    const dash = document.getElementById("view-dashboard");
    if (!dash) return null;
    let host = document.getElementById("clSemesterRibbonHost");
    if (!host) {
      host = document.createElement("div");
      host.id = "clSemesterRibbonHost";
    }
    const anchor = document.getElementById("attentionAlertsContainer");
    const charts = dash.querySelector(".charts-grid");
    if (anchor && anchor.parentNode) {
      if (host.nextElementSibling !== anchor || host.parentNode !== anchor.parentNode) {
        anchor.parentNode.insertBefore(host, anchor);
      }
    } else if (charts && charts.parentNode) {
      if (host.previousElementSibling !== charts || host.parentNode !== charts.parentNode) {
        charts.insertAdjacentElement("afterend", host);
      }
    } else if (!host.parentNode) {
      dash.appendChild(host);
    }
    return host;
  }

  // ---------- 5. ДЕЙСТВИЯ ФАЗ ----------
  function runAction(fn) {
    sound("tap");
    const goDiary = (sub) => {
      try {
        if (typeof activeDiarySubtab !== "undefined") activeDiarySubtab = sub;
        if (typeof switchTab === "function") switchTab("diaries");
      } catch (_) {}
    };
    const goStudents = (sub) => {
      try {
        if (typeof activeStudentSubtab !== "undefined") activeStudentSubtab = sub;
        if (typeof switchTab === "function") switchTab("students", sub);
      } catch (_) {}
    };
    const map = {
      goMonitoring: () => goDiary("monitoring"),
      goDorm: () => goDiary("dorm"),
      goRent: () => goDiary("rent"),
      goPsych: () => goDiary("psych"),
      goPreventive: () => goDiary("preventive"),
      goVolunteers: () => goStudents("volunteers"),
      goDebtors: () => goStudents("debtors"),
      goAlumni: () => goStudents("alumni")
    };
    if (map[fn]) { map[fn](); return; }
    if (typeof window[fn] === "function") { window[fn](); return; }
    toast(tr("Действие недоступно в текущей роли", "Amal joriy rolda mavjud emas"));
  }

  // ---------- 6. РЕНДЕР ----------
  function render() {
    if (!getMe()) return;
    ensureStyles();
    const host = getHost();
    if (!host) return;

    const now = new Date();
    const y = now.getMonth() >= 8 ? now.getFullYear() : now.getFullYear() - 1;
    const phases = phaseDates(y);
    const totalSpan = phases[phases.length - 1].end.getTime() - phases[0].start.getTime();
    const yearPct = Math.max(0, Math.min(100, ((now.getTime() - phases[0].start.getTime()) / totalSpan) * 100));
    let curIdx = phases.findIndex(p => now >= p.start && now <= p.end);
    if (curIdx === -1) curIdx = now < phases[0].start ? 0 : phases.length - 1;
    const cur = phases[curIdx];
    if (!_state.selectedId || !phases.some(p => p.id === _state.selectedId)) _state.selectedId = cur.id;
    const sel = phases.find(p => p.id === _state.selectedId) || cur;

    const next = phases[curIdx + 1] || null;
    const nextStart = next ? next.start : new Date(y + 1, 8, 1);
    const nextNameRaw = next ? tr(next.ru, next.oz) : tr("нового учебного года", "yangi öquv yili");
    const nextNameCap = nextNameRaw.charAt(0).toUpperCase() + nextNameRaw.slice(1);
    const nextDays = Math.max(0, Math.ceil((nextStart.getTime() - now.getTime()) / dayMs()));
    const countdownHtml = isOz()
      ? `«${esc(nextNameCap)}»ga <strong>${nextDays}</strong> kun qoldi`
      : `${tr("до", "gaça")} «${esc(nextNameRaw)}»: <strong>${nextDays}</strong> ${tr("дн.", "kun")}`;

    const curDayNum = Math.max(1, Math.floor((now.getTime() - cur.start.getTime()) / dayMs()) + 1);
    const curTotalDays = Math.round((cur.end.getTime() - cur.start.getTime()) / dayMs()) + 1;
    const dayPart = isOz()
      ? `<strong>${curDayNum}</strong>/${curTotalDays}-${tr("kun", "kun")}`
      : `${tr("день", "kun")} <strong>${curDayNum}</strong> ${tr("из", "dan")} ${curTotalDays}`;

    const ringPct = Math.round(yearPct);
    const ringTitle = isOz() ? `Öquv yilining ${ringPct}%i ötdi` : `Учебный год пройден на ${ringPct}%`;
    const ringInner = isOz()
      ? `<small>${tr("yilning", "yilning")}</small><strong>${ringPct}%i</strong>`
      : `<strong>${ringPct}%</strong><small>${tr("года", "yil")}</small>`;
    const ringR = 8, ringC = 2 * Math.PI * ringR;
    const ringOff = (ringC * (1 - yearPct / 100)).toFixed(2);

    const segsHtml = phases.map((p, i) => {
      const days = Math.round((p.end.getTime() - p.start.getTime()) / dayMs()) + 1;
      const isCur = p.id === cur.id;
      const isDone = now > p.end;
      const stateCls = isCur ? "is-current" : (isDone ? "is-done" : "is-future");
      const selCls = p.id === sel.id ? " is-selected" : "";
      const elapsed = Math.max(0, Math.min(days, Math.floor((now.getTime() - p.start.getTime()) / dayMs()) + 1));
      const fillW = isDone ? 100 : (isCur ? Math.round((elapsed / days) * 100) : 0);
      const tip = `${tr(p.ru, p.oz)} • ${fmtRange(p.start, p.end)}`;
      return `
        <button type="button" class="srp-seg ${stateCls}${selCls}" data-srp-phase="${p.id}"
          aria-pressed="${p.id === sel.id}" title="${esc(tip)}"
          style="flex-grow:${days}; --i:${i}; --c1:${p.c1}; --rgb:${p.rgb};">
          <span class="srp-seg-rail">
            <span class="srp-seg-fill" style="width:${fillW}%;"></span>
            <span class="srp-seg-check">${IC.check}</span>
          </span>
          <span class="srp-seg-name"><span class="srp-seg-dot"></span><span>${esc(tr(p.ru, p.oz))}</span></span>
          <span class="srp-seg-dates">${esc(fmtRange(p.start, p.end))}</span>
        </button>
      `;
    }).join("");

    const selDays = Math.round((sel.end.getTime() - sel.start.getTime()) / dayMs()) + 1;
    const selElapsed = Math.max(0, Math.min(selDays, Math.floor((now.getTime() - sel.start.getTime()) / dayMs()) + 1));
    const selIsCurrent = sel.id === cur.id;
    const selIsDone = now > sel.end;
    const selPct = selIsDone ? 100 : (selIsCurrent ? Math.round((selElapsed / selDays) * 100) : 0);
    const selDayCountText = isOz() ? `${selElapsed}/${selDays}-kun` : `${tr("день", "kun")} ${selElapsed}/${selDays}`;
    const actionsHtml = sel.actions.map(([fn, ru, oz]) => {
      const exists = typeof window[fn] === "function" || fn.startsWith("go");
      return `<button type="button" class="btn-export sm srp-act" data-srp-act="${fn}" ${exists ? "" : "disabled"}>${IC.arrow}<span>${esc(tr(ru, oz))}</span></button>`;
    }).join("");

    _state.rendering = true;
    host.innerHTML = `
      <section class="bento-card srp-card ${_state.collapsed ? "is-collapsed" : ""}" id="srpCard"
        style="--srp-c1:${sel.c1}; --srp-rgb:${sel.rgb};">
        <div class="card-head srp-head">
          <div class="srp-head-left">
            <span class="srp-ico">${IC.route}</span>
            <div style="min-width:0;">
              <h3 class="card-title srp-title">
                <span>${tr("Лента учебного года", "Öquv yili lentasi")}</span>
                <span class="srp-year">${y}/${y + 1}</span>
              </h3>
              <p class="card-sub srp-sub">${tr("Сегодня", "Bugun")} <strong>${esc(fmtDay(now))}</strong> • ${esc(tr(cur.ru, cur.oz))} — ${dayPart}</p>
            </div>
          </div>
          <div class="dash-widget-head-right srp-head-right">
            <span class="srp-chip srp-ring-chip" title="${esc(ringTitle)}">
              <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="${ringR}" fill="none" stroke="var(--border)" stroke-width="3"></circle>
                <circle cx="12" cy="12" r="${ringR}" fill="none" stroke="${sel.c1}" stroke-width="3" stroke-linecap="round"
                  stroke-dasharray="${ringC.toFixed(2)}" stroke-dashoffset="${ringOff}" transform="rotate(-90 12 12)"></circle>
              </svg>
              ${ringInner}
            </span>
            <span class="srp-chip srp-count"><span class="srp-count-dot"></span>${countdownHtml}</span>
            <button type="button" class="dash-widget-toggle-btn srp-collapse" id="srpCollapseBtn"
              aria-expanded="${!_state.collapsed}" title="${tr("Свернуть / развернуть", "Yiğish / oçiş")}">${IC.chev}</button>
          </div>
        </div>
        <div class="srp-body">
          <div class="srp-body-inner">
            <div class="srp-trackwrap">
              <div class="srp-track" id="srpTrack">
                <div class="srp-segs" id="srpSegs">${segsHtml}</div>
                <div class="srp-needle" id="srpNeedle" style="left:-999px;">
                  <span class="srp-needle-lbl">${esc(fmtDay(now))}</span>
                  <span class="srp-needle-line"></span>
                  <span class="srp-needle-dot"></span>
                </div>
              </div>
            </div>
            <div class="srp-panel srp-swap" id="srpPanel">
              <div class="srp-panel-main">
                <div class="srp-panel-top">
                  <span class="srp-panel-ico">${sel.icon}</span>
                  <span class="srp-panel-name">${esc(tr(sel.ru, sel.oz))}</span>
                  <span class="srp-panel-dates">${esc(fmtRange(sel.start, sel.end))}</span>
                  ${selIsCurrent ? `<span class="srp-panel-daycount">${IC.clock}<span>${selDayCountText}</span></span>` : ""}
                </div>
                <p class="srp-panel-copy">${esc(tr(sel.copyRu, sel.copyOz))}</p>
                ${(selIsCurrent || selIsDone) ? `<div class="srp-panel-progress"><div style="width:${selPct}%;"></div></div>` : ""}
              </div>
              <div class="srp-panel-actions">${actionsHtml}</div>
            </div>
          </div>
        </div>
      </section>
    `;
    requestAnimationFrame(() => { _state.rendering = false; });

    host.querySelectorAll("[data-srp-phase]").forEach(btn => {
      btn.addEventListener("click", () => {
        _state.selectedId = btn.dataset.srpPhase;
        sound("tap");
        render();
      });
    });
    host.querySelectorAll("[data-srp-act]").forEach(btn => {
      btn.addEventListener("click", () => runAction(btn.dataset.srpAct));
    });
    const colBtn = document.getElementById("srpCollapseBtn");
    if (colBtn) {
      colBtn.addEventListener("click", () => {
        _state.collapsed = !_state.collapsed;
        try { localStorage.setItem(COLLAPSE_KEY, _state.collapsed ? "1" : "0"); } catch (_) {}
        const card = document.getElementById("srpCard");
        if (card) card.classList.toggle("is-collapsed", _state.collapsed);
        colBtn.setAttribute("aria-expanded", String(!_state.collapsed));
        sound("tap");
        if (!_state.collapsed) requestAnimationFrame(positionNeedle);
      });
    }

    positionNeedle();
    requestAnimationFrame(positionNeedle);
    setTimeout(positionNeedle, 140);
  }

  function positionNeedle() {
    const track = document.getElementById("srpTrack");
    const segs = document.getElementById("srpSegs");
    const needle = document.getElementById("srpNeedle");
    if (!track || !segs || !needle) return;
    const now = new Date();
    const y = now.getMonth() >= 8 ? now.getFullYear() : now.getFullYear() - 1;
    const phases = phaseDates(y);
    let curIdx = phases.findIndex(p => now >= p.start && now <= p.end);
    if (curIdx === -1) curIdx = now < phases[0].start ? 0 : phases.length - 1;
    const cur = phases[curIdx];
    const segEl = segs.children[curIdx];
    if (!segEl) return;
    const frac = Math.max(0, Math.min(1, (now.getTime() - cur.start.getTime()) / (cur.end.getTime() - cur.start.getTime())));
    const trackRect = track.getBoundingClientRect();
    const segRect = segEl.getBoundingClientRect();
    const x = (segRect.left - trackRect.left) + frac * segRect.width;
    needle.style.left = `${Math.round(x)}px`;
  }

  // ---------- 7. ХУКИ И СТРАХОВКА ----------
  function wrap(fnName) {
    const orig = window[fnName];
    if (typeof orig !== "function" || orig.__srpWrapped) return;
    const w = function () {
      const res = orig.apply(this, arguments);
      try { render(); } catch (_) {}
      return res;
    };
    w.__srpWrapped = true;
    window[fnName] = w;
  }

  window.setClPhase = function (id) {
    _state.selectedId = id;
    render();
  };

  wrap("renderDashboard");
  wrap("setLanguage");
  wrap("renderAllViews");

  window.addEventListener("resize", () => requestAnimationFrame(positionNeedle), { passive: true });

  if (typeof MutationObserver !== "undefined") {
    let guardTimer = null;
    const obs = new MutationObserver(() => {
      if (_state.rendering || guardTimer) return;
      const host = document.getElementById("clSemesterRibbonHost");
      if (!host) return;
      if (host.querySelector(".cl-ribbon") || !host.querySelector(".srp-card")) {
        guardTimer = setTimeout(() => { guardTimer = null; render(); }, 30);
      }
    });
    obs.observe(document.body, { childList: true, subtree: true });
  }

  if (getMe()) render();
  else {
    const bootObs = new MutationObserver(() => {
      if (getMe() && document.getElementById("view-dashboard")) {
        render();
        bootObs.disconnect();
      }
    });
    bootObs.observe(document.body, { childList: true, subtree: true });
  }
})();
