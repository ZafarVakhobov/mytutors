// ==================== SEMESTER RIBBON PRO (js/semester-ribbon-pro.js) ====================
// Редизайн виджета «Лента учебного года» + перенос между графиками и «Требует внимания».
// Подключается после js/portal-care-lab.js. Полностью автономен (работает и без Care Lab).
// v2: отступ сверху, галочка не растягивается при hover, исправлена узбекская грамматика.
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

  // ---------- 1. ИКОНКИ ----------
  const IC = {
    route: `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 17m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/><path d="M17 7m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/><path d="M5 17h6a4 4 0 0 0 4 -4v-2a4 4 0 0 1 4 -4h0"/></svg>`,
    users: `<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 7m-4 0a4 4 0 1 0 8 0a4 4 0 1 0 -8 0"/><path d="M3 21v-2a4 4 0 0 1 4 -4h4a4 4 0 0 1 4 4v2"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/><path d="M21 21v-2a4 4 0 0 0 -3 -3.85"/></svg>`,
    book: `<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 19a9 9 0 0 1 9 0a9 9 0 0 1 9 0"/><path d="M3 6a9 9 0 0 1 9 0a9 9 0 0 1 9 0"/><path d="M3 6l0 13"/><path d="M12 6l0 13"/><path d="M21 6l0 13"/></svg>`,
    snow: `<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 4l2 1l2 -1"/><path d="M12 2v6.5l3 1.72"/><path d="M17.928 6.268l.134 2.232l1.866 1.232"/><path d="M20.66 7l-5.629 3.25l.01 3.458"/><path d="M19.928 14.268l-1.866 1.232l-.134 2.232"/><path d="M20.66 17l-5.629 -3.25l-2.99 1.738"/><path d="M14 20l-2 -1l-2 1"/><path d="M12 22v-6.5l-3 -1.72"/><path d="M6.072 17.732l-.134 -2.232l-1.866 -1.232"/><path d="M3.34 17l5.629 -3.25l-.01 -3.458"/><path d="M4.072 9.732l1.866 -1.232l.134 -2.232"/><path d="M3.34 7l5.629 3.25l2.99 -1.738"/></svg>`,
    leaf: `<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 21c.5 -4.5 2.5 -8 7 -10"/><path d="M9 18c6.218 0 10.5 -3.288 11 -12v-2h-4.014c-9 0 -11.986 4 -12 9c0 1 0 3 2 5h3z"/></svg>`,
    trophy: `<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 21l8 0"/><path d="M12 17l0 4"/><path d="M7 4l10 0"/><path d="M17 4v8a5 5 0 0 1 -10 0v-8"/><path d="M5 9m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/><path d="M19 9m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/></svg>`,
    cap: `<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 9l-10 -4l-10 4l10 4l10 -4v6"/><path d="M6 10.6v5.4a6 3 0 0 0 12 0v-5.4"/></svg>`,
    check: `<svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5l10 -10"/></svg>`,
    chev: `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6l6 -6"/></svg>`,
    clock: `<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0"/><path d="M12 7l0 5l3 3"/></svg>`,
    arrow: `<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l14 0"/><path d="M13 18l6 -6"/><path d="M13 6l6 6"/></svg>`
  };

  // ---------- 2. ФАЗЫ УЧЕБНОГО ГОДА ----------
  const PHASES = [
    {
      id: "adapt", ru: "Адаптация", oz: "Moslaşuv", from: [9, 1], to: [10, 31],
      c1: "#f59e0b", c2: "#d97706", rgb: "245,158,11", icon: IC.users,
      copyRu: "Первокурсники входят в ритм: расселение, знакомство с группой, первые пульс-опросы и мягкий мониторинг.",
      copyOz: "Birinçi kurs talabalari ritmga kiradi: joylaşiş, guruh bilan tanışış, birinçi puls-sörovnomalar va ehtiyotkor monitoring.",
      actions: [["openDormPlacementWizardModal", "Мастер расселения", "Joylaştiriş ustasi"], ["openPulsePollModal", "Пульс-опрос", "Puls-sörovnoma"], ["goMonitoring", "Мониторинг", "Monitoring"]]
    },
    {
      id: "rhythm", ru: "Учебный ритм", oz: "Öqiş ritmi", from: [11, 1], to: [12, 14],
      c1: "#2563eb", c2: "#1d4ed8", rgb: "37,99,235", icon: IC.book,
      copyRu: "Время регулярных обходов и перекличек: держите температуру групп и не теряйте «тихих» студентов.",
      copyOz: "Muntazam obxodlar va yöqlamalar vaqti: guruhlar holatini kuzatib boring, «tinch» talabalarni unutib qöymang.",
      actions: [["openAttendanceRollCallModal", "Перекличка", "Yöqlama"], ["goDorm", "Обходы ТТЖ", "TTJ obxodi"], ["goRent", "Обходы аренды", "Ijara obxodi"]]
    },
    {
      id: "session", ru: "Зимняя сессия", oz: "Qişki sessiya", from: [12, 15], to: [1, 31],
      c1: "#7c3aed", c2: "#6d28d9", rgb: "124,58,237", icon: IC.snow,
      copyRu: "Стресс и тревожность на пике: психологические беседы, забытые кейсы и профилактика раньше, чем последствия.",
      copyOz: "Stress va xavotir yuqori: psixologik suhbatlar, unutilgan holatlar va oqibatlardan oldin profilaktika.",
      actions: [["goPsych", "Психолог", "Psixolog"], ["openForgottenCasesModal", "Забытые кейсы", "Unutilgan holatlar"], ["goPreventive", "Профилактика", "Profilaktika"]]
    },
    {
      id: "spring", ru: "Весенний семестр", oz: "Bahorgi semestr", from: [2, 1], to: [4, 30],
      c1: "#10b981", c2: "#059669", rgb: "16,185,129", icon: IC.leaf,
      copyRu: "Семестр активности: волонтёрство, кружки, культурные визиты — копите баллы социального индекса.",
      copyOz: "Faollik semestri: volontyorlik, tögaraklar, madaniy taşriflar — ijtimoiy indeks ballarini töplang.",
      actions: [["openSocialActivityRatingModal", "Соц. рейтинг", "Ijtimoiy reyting"], ["goVolunteers", "Волонтёры", "Volontyorlar"], ["openCardStudioModal", "Открытки", "Tabriknoma"]]
    },
    {
      id: "grants", ru: "Итоги и гранты", oz: "Yakun va grantlar", from: [5, 1], to: [7, 10],
      c1: "#db2777", c2: "#be185d", rgb: "219,39,119", icon: IC.trophy,
      copyRu: "До 10 июля — подтверждающие документы на гранты. Сверьте рейтинг, ведомость и должников по контракту.",
      copyOz: "10-iyulgaça — grant hujjatlari. Reyting, qaydnoma va kontrakt qarzdorlarini tekşiring.",
      actions: [["openSocialActivityRatingModal", "Кандидаты на грант", "Grant nomzodlari"], ["exportSocialRatingDocx", "Ведомость DOCX", "Qaydnoma DOCX"], ["goDebtors", "Должники", "Qarzdorlar"]]
    },
    {
      id: "summer", ru: "Выпуск и каникулы", oz: "Bitiruv va ta’til", from: [7, 11], to: [8, 31],
      c1: "#0ea5e9", c2: "#0369a1", rgb: "14,165,233", icon: IC.cap,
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

  // ---------- 3. СТИЛИ ----------
  function ensureStyles() {
    let st = document.getElementById("srpRibbonStyles");
    if (!st) {
      st = document.createElement("style");
      st.id = "srpRibbonStyles";
      document.head.appendChild(st);
    }
    st.textContent = `
      #clSemesterRibbonHost { margin: 20px 0; }
      .srp-card {
        position: relative;
        border-radius: 22px;
        background: var(--surface);
        border: 1px solid var(--border);
        overflow: hidden;
        isolation: isolate;
        box-shadow: var(--shadow-sm);
        transition: border-color .3s ease, box-shadow .3s ease;
      }
      .srp-card:hover { box-shadow: 0 14px 38px rgba(15,23,42,.09); }
      body.dark .srp-card:hover { box-shadow: 0 16px 42px rgba(0,0,0,.5); }
      .srp-aura {
        position: absolute; inset: 0; z-index: 0; pointer-events: none;
        background:
          radial-gradient(52% 130% at 6% -10%, rgba(var(--srp-rgb), .16) 0%, rgba(var(--srp-rgb), 0) 62%),
          radial-gradient(46% 120% at 96% 118%, rgba(var(--srp-rgb), .11) 0%, rgba(var(--srp-rgb), 0) 60%),
          radial-gradient(30% 90% at 55% -20%, rgba(var(--accent-rgb,255,107,61), .07) 0%, transparent 70%);
        transition: background .6s ease;
      }
      body.dark .srp-aura {
        background:
          radial-gradient(52% 130% at 6% -10%, rgba(var(--srp-rgb), .22) 0%, rgba(var(--srp-rgb), 0) 62%),
          radial-gradient(46% 120% at 96% 118%, rgba(var(--srp-rgb), .15) 0%, rgba(var(--srp-rgb), 0) 60%);
      }
      .srp-aura::after {
        content: ""; position: absolute; width: 340px; height: 340px; border-radius: 50%;
        left: -90px; top: -160px; filter: blur(60px);
        background: radial-gradient(circle, rgba(var(--srp-rgb), .2), transparent 70%);
        animation: srpDrift 16s ease-in-out infinite alternate;
      }
      @keyframes srpDrift { from { transform: translate3d(0,0,0) scale(1); } to { transform: translate3d(120px,40px,0) scale(1.2); } }
      .srp-grain {
        position: absolute; inset: 0; z-index: 0; pointer-events: none; opacity: .5; mix-blend-mode: overlay;
        background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2'/%3E%3CfeColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 .05 0'/%3E%3C/filter%3E%3Crect width='140' height='140' filter='url(%23n)'/%3E%3C/svg%3E");
      }
      .srp-inner { position: relative; z-index: 1; padding: 16px 18px 18px; }

      /* ----- Шапка ----- */
      .srp-head { display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap; margin-bottom: 14px; }
      .srp-head-left { display: flex; align-items: center; gap: 12px; min-width: 0; }
      .srp-ico {
        width: 42px; height: 42px; border-radius: 13px; flex-shrink: 0;
        display: inline-flex; align-items: center; justify-content: center; color: #fff;
        background: linear-gradient(135deg, var(--srp-c1), var(--srp-c2));
        box-shadow: 0 8px 20px rgba(var(--srp-rgb), .35);
      }
      .srp-title { font-size: 15px; font-weight: 800; color: var(--text); letter-spacing: -.01em; display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
      .srp-year {
        font-size: 11px; font-weight: 800; padding: 2px 9px; border-radius: 999px;
        background: rgba(var(--srp-rgb), .12); border: 1px solid rgba(var(--srp-rgb), .3); color: var(--srp-c1);
        font-variant-numeric: tabular-nums;
      }
      body.dark .srp-year { color: #fff; background: rgba(var(--srp-rgb), .3); }
      .srp-sub { font-size: 12px; color: var(--text-muted); margin-top: 3px; }
      .srp-sub strong { color: var(--text); font-weight: 700; }
      .srp-head-right { display: inline-flex; align-items: center; gap: 8px; flex-wrap: wrap; }
      .srp-ring-chip {
        display: inline-flex; align-items: center; gap: 7px; height: 34px; padding: 0 12px 0 7px;
        border-radius: 999px; background: var(--surface-alt); border: 1px solid var(--border);
        font-size: 12px; font-weight: 800; color: var(--text); font-variant-numeric: tabular-nums;
      }
      .srp-ring-chip svg { display: block; }
      .srp-ring-chip small { font-size: 10px; font-weight: 700; color: var(--text-muted); }
      .srp-countdown {
        display: inline-flex; align-items: center; gap: 7px; height: 34px; padding: 0 13px;
        border-radius: 999px; font-size: 12px; font-weight: 800; color: #fff;
        background: linear-gradient(120deg, var(--srp-c1), var(--srp-c2));
        box-shadow: 0 6px 16px rgba(var(--srp-rgb), .32);
        white-space: nowrap;
      }
      .srp-countdown .srp-live { width: 7px; height: 7px; border-radius: 50%; background: #fff; box-shadow: 0 0 0 0 rgba(255,255,255,.7); animation: srpLive 1.8s ease-in-out infinite; flex-shrink: 0; }
      @keyframes srpLive { 0%,100% { box-shadow: 0 0 0 0 rgba(255,255,255,.65); } 55% { box-shadow: 0 0 0 6px rgba(255,255,255,0); } }
      .srp-collapse-btn {
        width: 34px; height: 34px; border-radius: 11px; border: 1px solid var(--border);
        background: var(--surface-alt); color: var(--text-muted); display: inline-flex; align-items: center; justify-content: center;
        cursor: pointer; transition: all .18s ease;
      }
      .srp-collapse-btn:hover { border-color: var(--srp-c1); color: var(--srp-c1); }
      .srp-collapse-btn svg { transition: transform .28s cubic-bezier(.22,1,.36,1); }
      .srp-card.is-collapsed .srp-collapse-btn svg { transform: rotate(-180deg); }

      /* ----- Тело (сворачивание) ----- */
      .srp-body { display: grid; grid-template-rows: 1fr; transition: grid-template-rows .4s cubic-bezier(.22,1,.36,1), opacity .3s ease; opacity: 1; }
      .srp-card.is-collapsed .srp-body { grid-template-rows: 0fr; opacity: 0; }
      .srp-body-inner { min-height: 0; overflow: hidden; }

      /* ----- Дорожка фаз ----- */
      .srp-trackwrap { overflow-x: auto; overflow-y: hidden; padding: 2px 2px 6px; margin: 0 -2px; }
      .srp-trackwrap::-webkit-scrollbar { height: 7px; }
      .srp-trackwrap::-webkit-scrollbar-track { background: var(--surface-alt); border-radius: 99px; }
      .srp-trackwrap::-webkit-scrollbar-thumb { background: rgba(var(--srp-rgb), .45); border-radius: 99px; }
      .srp-trackwrap::-webkit-scrollbar-thumb:hover { background: rgba(var(--srp-rgb), .75); }
      .srp-trackwrap { scrollbar-width: thin; scrollbar-color: rgba(var(--srp-rgb), .5) var(--surface-alt); }
      .srp-track { position: relative; min-width: 700px; padding-top: 30px; }
      .srp-segs { display: flex; gap: 7px; }
      .srp-seg {
        flex: 1 1 0; min-width: 0; display: flex; flex-direction: column; gap: 7px;
        border: none; background: transparent; padding: 0; cursor: pointer; font-family: inherit; text-align: center;
        animation: srpSegIn .5s cubic-bezier(.22,1,.36,1) both; animation-delay: calc(var(--i) * 70ms);
      }
      @keyframes srpSegIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
      .srp-seg-bar {
        position: relative; height: 13px; border-radius: 999px;
      }
      .srp-seg-fill {
        position: absolute; inset: 0; border-radius: inherit; overflow: hidden;
        background: linear-gradient(120deg, var(--c1), var(--c2));
        transition: transform .18s ease, box-shadow .25s ease, filter .25s ease, opacity .25s ease;
      }
      .srp-seg:hover .srp-seg-fill { transform: scaleY(1.35); }
      .srp-seg.is-future .srp-seg-fill { opacity: .38; filter: saturate(.55); }
      .srp-seg.is-future:hover .srp-seg-fill { opacity: .8; filter: saturate(1); }
      .srp-seg.is-current .srp-seg-fill { box-shadow: 0 4px 16px rgba(var(--rgb), .5); }
      .srp-seg.is-selected .srp-seg-fill { box-shadow: 0 0 0 2.5px var(--surface), 0 0 0 4.5px var(--c1), 0 6px 18px rgba(var(--rgb), .4); }
      .srp-seg-shine { position: absolute; inset: 0; border-radius: inherit; overflow: hidden; pointer-events: none; }
      .srp-seg.is-current .srp-seg-shine::after {
        content: ""; position: absolute; top: 0; bottom: 0; width: 46%;
        background: linear-gradient(100deg, transparent, rgba(255,255,255,.55), transparent);
        animation: srpShine 2.6s ease-in-out infinite;
      }
      @keyframes srpShine { 0% { left: -50%; } 60%,100% { left: 110%; } }
      .srp-seg-check {
        position: absolute; right: 4px; top: 50%; transform: translateY(-50%);
        width: 15px; height: 15px; border-radius: 50%; background: rgba(255,255,255,.94); color: var(--c2);
        display: none; align-items: center; justify-content: center;
        box-shadow: 0 1px 4px rgba(15,23,42,.22);
        pointer-events: none;
      }
      .srp-seg.is-done .srp-seg-check { display: inline-flex; }
      .srp-seg-name {
        display: inline-flex; align-items: center; justify-content: center; gap: 5px;
        font-size: 11px; font-weight: 800; color: var(--text-muted); letter-spacing: .01em;
        transition: color .2s ease; white-space: nowrap; overflow: hidden;
      }
      .srp-seg-name span { overflow: hidden; text-overflow: ellipsis; }
      .srp-seg-name svg { flex-shrink: 0; }
      .srp-seg.is-done .srp-seg-name { color: var(--text); }
      .srp-seg.is-current .srp-seg-name, .srp-seg.is-selected .srp-seg-name { color: var(--c1); }
      body.dark .srp-seg.is-current .srp-seg-name, body.dark .srp-seg.is-selected .srp-seg-name { color: #fff; }
      .srp-seg.is-selected .srp-seg-name svg, .srp-seg.is-current .srp-seg-name svg { color: var(--c1); }
      .srp-seg-dates { font-size: 9.5px; font-weight: 600; color: var(--text-muted); opacity: .8; font-variant-numeric: tabular-nums; white-space: nowrap; }

      /* ----- Указатель «сегодня» ----- */
      .srp-needle {
        position: absolute; top: 0; height: 52px; transform: translateX(-50%);
        display: flex; flex-direction: column; align-items: center; z-index: 3; pointer-events: none;
        animation: srpNeedleIn .6s cubic-bezier(.22,1,.36,1) .35s both;
      }
      @keyframes srpNeedleIn { from { opacity: 0; transform: translate(-50%, -8px); } to { opacity: 1; transform: translate(-50%, 0); } }
      .srp-needle-bubble {
        font-size: 10px; font-weight: 800; color: #fff; padding: 3px 9px; border-radius: 999px;
        background: linear-gradient(120deg, var(--srp-c1), var(--srp-c2));
        box-shadow: 0 5px 14px rgba(var(--srp-rgb), .45); white-space: nowrap; font-variant-numeric: tabular-nums;
      }
      .srp-needle-line { flex: 1; width: 2.5px; border-radius: 2px; margin-top: 3px;
        background: linear-gradient(to bottom, var(--srp-c1), rgba(var(--srp-rgb), .15)); }
      .srp-needle-dot { width: 9px; height: 9px; border-radius: 50%; background: var(--srp-c1);
        border: 2px solid var(--surface); box-shadow: 0 0 0 3px rgba(var(--srp-rgb), .3); margin-top: -2px;
        animation: srpDot 1.9s ease-in-out infinite; }
      @keyframes srpDot { 0%,100% { box-shadow: 0 0 0 3px rgba(var(--srp-rgb), .3); } 55% { box-shadow: 0 0 0 7px rgba(var(--srp-rgb), .08); } }

      /* ----- Панель фазы ----- */
      .srp-panel {
        margin-top: 14px; display: flex; align-items: center; gap: 14px; flex-wrap: wrap;
        padding: 13px 15px; border-radius: 16px;
        background: linear-gradient(120deg, rgba(var(--srp-rgb), .08), rgba(var(--srp-rgb), .03) 55%, var(--surface-alt));
        border: 1px solid rgba(var(--srp-rgb), .28);
      }
      .srp-panel.srp-swap { animation: srpPanelIn .34s cubic-bezier(.22,1,.36,1); }
      @keyframes srpPanelIn { from { opacity: 0; transform: translateY(7px); } to { opacity: 1; transform: translateY(0); } }
      .srp-panel-ico {
        width: 46px; height: 46px; border-radius: 14px; flex-shrink: 0; color: #fff;
        display: inline-flex; align-items: center; justify-content: center;
        background: linear-gradient(135deg, var(--srp-c1), var(--srp-c2));
        box-shadow: 0 8px 20px rgba(var(--srp-rgb), .35);
      }
      .srp-panel-ico svg { width: 20px; height: 20px; }
      .srp-panel-main { flex: 1 1 260px; min-width: 0; }
      .srp-panel-top { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; margin-bottom: 4px; }
      .srp-panel-name { font-size: 14.5px; font-weight: 800; color: var(--text); }
      .srp-panel-dates {
        font-size: 10.5px; font-weight: 800; padding: 2px 9px; border-radius: 999px;
        background: rgba(var(--srp-rgb), .13); border: 1px solid rgba(var(--srp-rgb), .3); color: var(--srp-c1);
        font-variant-numeric: tabular-nums;
      }
      body.dark .srp-panel-dates { color: #fff; background: rgba(var(--srp-rgb), .32); }
      .srp-panel-daycount { font-size: 10.5px; font-weight: 700; color: var(--text-muted); display: inline-flex; align-items: center; gap: 4px; }
      .srp-panel-copy { font-size: 12.5px; color: var(--text-muted); line-height: 1.5; margin: 0; }
      .srp-panel-progress { margin-top: 8px; height: 5px; border-radius: 999px; background: rgba(var(--srp-rgb), .15); overflow: hidden; }
      .srp-panel-progress > div { height: 100%; border-radius: inherit; background: linear-gradient(90deg, var(--srp-c1), var(--srp-c2)); transition: width .5s cubic-bezier(.22,1,.36,1); }
      .srp-panel-actions { display: flex; align-items: center; gap: 7px; flex-wrap: wrap; }
      .srp-act-btn {
        display: inline-flex; align-items: center; gap: 6px; height: 34px; padding: 0 13px;
        border-radius: 11px; border: 1px solid rgba(var(--srp-rgb), .35);
        background: var(--surface); color: var(--text); font-family: inherit; font-size: 12px; font-weight: 700;
        cursor: pointer; white-space: nowrap; transition: all .16s ease;
      }
      .srp-act-btn:hover { background: linear-gradient(120deg, var(--srp-c1), var(--srp-c2)); border-color: transparent; color: #fff; transform: translateY(-1px); box-shadow: 0 6px 16px rgba(var(--srp-rgb), .35); }
      .srp-act-btn:disabled { opacity: .45; cursor: not-allowed; }
      .srp-act-btn svg { flex-shrink: 0; }

      @media (max-width: 760px) {
        .srp-inner { padding: 14px; }
        .srp-panel { align-items: flex-start; }
        .srp-panel-actions { width: 100%; }
        .srp-act-btn { flex: 1 1 auto; justify-content: center; }
        .srp-countdown { white-space: normal; height: auto; min-height: 34px; padding: 6px 13px; line-height: 1.3; text-align: center; }
      }
      @media (prefers-reduced-motion: reduce) {
        .srp-aura::after, .srp-seg, .srp-needle, .srp-needle-dot, .srp-countdown .srp-live,
        .srp-seg.is-current .srp-seg-shine::after { animation: none !important; }
      }
    `;
  }

  // ---------- 4. РАЗМЕЩЕНИЕ ХОСТА (между графиками и «Требует внимания») ----------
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
    const countdownText = isOz()
      ? `«${esc(nextNameCap)}»ga ${nextDays} kun qoldi`
      : `до «${esc(nextNameRaw)}»: ${nextDays} дн.`;

    const curDayNum = Math.max(1, Math.floor((now.getTime() - cur.start.getTime()) / dayMs()) + 1);
    const curTotalDays = Math.round((cur.end.getTime() - cur.start.getTime()) / dayMs()) + 1;
    const dayPart = isOz()
      ? `<strong>${curDayNum}</strong>/${curTotalDays}-kun`
      : `день <strong>${curDayNum}</strong> из ${curTotalDays}`;

    const ringPct = Math.round(yearPct);
    const ringTitle = isOz()
      ? `Öquv yilining ${ringPct}%i ötdi`
      : `Учебный год пройден на ${ringPct}%`;
    const ringInner = isOz()
      ? `<small>yilning</small><span>${ringPct}%i</span>`
      : `<span>${ringPct}%</span><small>года</small>`;

    const ringR = 9, ringC = 2 * Math.PI * ringR;
    const ringOff = (ringC * (1 - yearPct / 100)).toFixed(2);

    const segsHtml = phases.map((p, i) => {
      const days = Math.round((p.end.getTime() - p.start.getTime()) / dayMs()) + 1;
      const stateCls = p.id === cur.id ? "is-current" : (now > p.end ? "is-done" : "is-future");
      const selCls = p.id === sel.id ? " is-selected" : "";
      const tip = `${tr(p.ru, p.oz)} • ${fmtRange(p.start, p.end)}`;
      return `
        <button type="button" class="srp-seg ${stateCls}${selCls}" data-srp-phase="${p.id}"
          style="flex-grow:${days}; --i:${i}; --c1:${p.c1}; --c2:${p.c2}; --rgb:${p.rgb};" title="${esc(tip)}">
          <span class="srp-seg-bar">
            <span class="srp-seg-fill"><span class="srp-seg-shine"></span></span>
            <span class="srp-seg-check">${IC.check}</span>
          </span>
          <span class="srp-seg-name">${p.icon}<span>${esc(tr(p.ru, p.oz))}</span></span>
          <span class="srp-seg-dates">${esc(fmtRange(p.start, p.end))}</span>
        </button>
      `;
    }).join("");

    const selDays = Math.round((sel.end.getTime() - sel.start.getTime()) / dayMs()) + 1;
    const selElapsed = Math.max(0, Math.min(selDays, Math.floor((now.getTime() - sel.start.getTime()) / dayMs()) + 1));
    const selIsCurrent = sel.id === cur.id;
    const selPct = selIsCurrent ? Math.round((selElapsed / selDays) * 100) : (now > sel.end ? 100 : 0);
    const selDayCountText = isOz() ? `${selElapsed}/${selDays}-kun` : `день ${selElapsed}/${selDays}`;
    const actionsHtml = sel.actions.map(([fn, ru, oz]) => {
      const exists = typeof window[fn] === "function" || fn.startsWith("go");
      return `<button type="button" class="srp-act-btn" data-srp-act="${fn}" ${exists ? "" : "disabled"}>${IC.arrow}<span>${esc(tr(ru, oz))}</span></button>`;
    }).join("");

    _state.rendering = true;
    host.innerHTML = `
      <section class="srp-card ${_state.collapsed ? "is-collapsed" : ""}" id="srpCard"
        style="--srp-c1:${sel.c1}; --srp-c2:${sel.c2}; --srp-rgb:${sel.rgb};">
        <div class="srp-aura"></div>
        <div class="srp-grain"></div>
        <div class="srp-inner">
          <header class="srp-head">
            <div class="srp-head-left">
              <span class="srp-ico">${IC.route}</span>
              <div>
                <div class="srp-title">
                  <span>${tr("Лента учебного года", "Öquv yili lentasi")}</span>
                  <span class="srp-year">${y}/${y + 1}</span>
                </div>
                <div class="srp-sub">${tr("Сегодня", "Bugun")} <strong>${esc(fmtDay(now))}</strong> • ${esc(tr(cur.ru, cur.oz))} — ${dayPart}</div>
              </div>
            </div>
            <div class="srp-head-right">
              <span class="srp-ring-chip" title="${esc(ringTitle)}">
                <svg width="24" height="24" viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="${ringR}" fill="none" stroke="var(--border)" stroke-width="3"></circle>
                  <circle cx="12" cy="12" r="${ringR}" fill="none" stroke="${sel.c1}" stroke-width="3" stroke-linecap="round"
                    stroke-dasharray="${ringC.toFixed(2)}" stroke-dashoffset="${ringOff}" transform="rotate(-90 12 12)"></circle>
                </svg>
                ${ringInner}
              </span>
              <span class="srp-countdown"><span class="srp-live"></span>${countdownText}</span>
              <button type="button" class="srp-collapse-btn" id="srpCollapseBtn" title="${tr("Свернуть / развернуть", "Yiğish / oçiş")}">${IC.chev}</button>
            </div>
          </header>
          <div class="srp-body">
            <div class="srp-body-inner">
              <div class="srp-trackwrap">
                <div class="srp-track" id="srpTrack">
                  <div class="srp-segs" id="srpSegs">${segsHtml}</div>
                  <div class="srp-needle" id="srpNeedle" style="left:-999px;">
                    <span class="srp-needle-bubble">${esc(fmtDay(now))}</span>
                    <span class="srp-needle-line"></span>
                    <span class="srp-needle-dot"></span>
                  </div>
                </div>
              </div>
              <div class="srp-panel srp-swap" id="srpPanel">
                <span class="srp-panel-ico">${sel.icon}</span>
                <div class="srp-panel-main">
                  <div class="srp-panel-top">
                    <span class="srp-panel-name">${esc(tr(sel.ru, sel.oz))}</span>
                    <span class="srp-panel-dates">${esc(fmtRange(sel.start, sel.end))}</span>
                    ${selIsCurrent ? `<span class="srp-panel-daycount">${IC.clock}<span>${selDayCountText}</span></span>` : ""}
                  </div>
                  <p class="srp-panel-copy">${esc(tr(sel.copyRu, sel.copyOz))}</p>
                  ${(selIsCurrent || now > sel.end) ? `<div class="srp-panel-progress"><div style="width:${selPct}%;"></div></div>` : ""}
                </div>
                <div class="srp-panel-actions">${actionsHtml}</div>
              </div>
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
        sound("tap");
        if (!_state.collapsed) requestAnimationFrame(positionNeedle);
      });
    }

    positionNeedle();
    requestAnimationFrame(positionNeedle);
    setTimeout(positionNeedle, 120);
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
