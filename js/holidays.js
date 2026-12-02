// ==================== УМНЫЕ ПРАЗДНИЧНЫЕ БАННЕРЫ, ПОДСВЕТКА КАЛЕНДАРЯ И ПРАЗДНИЧНАЯ ШАПКА ДАШБОРДА (UTC+5, ТАШКЕНТ) ====================
(function () {
  const HOLIDAY_BANNERS = [
    {
      id: "newyear",
      file: "holidays/banner-newyear.png",
      start: [12, 26],
      end: [1, 7],
      target: [1, 1],
      crossYear: true,
      ru: "Новый год (1 января)",
      oz: "Yangi yil bayrami (1-yanvar)"
    },
    {
      id: "14jan",
      file: "holidays/banner-14jan.png",
      start: [1, 12],
      end: [1, 14],
      target: [1, 14],
      ru: "День защитников Родины (14 января)",
      oz: "Vatan himoyaçilari kuni (14-yanvar)"
    },
    {
      id: "8march",
      file: "holidays/banner-8march.png",
      start: [3, 7],
      end: [3, 8],
      target: [3, 8],
      ru: "Международный женский день (8 марта)",
      oz: "Xalqaro xotin-qizlar kuni (8-mart)"
    },
    {
      id: "navruz",
      file: "holidays/banner-navruz.png",
      start: [3, 19],
      end: [3, 21],
      target: [3, 21],
      ru: "Праздник Навруз (21 марта)",
      oz: "Navröz bayrami (21-mart)"
    },
    {
      id: "9may",
      file: "holidays/banner-9may.png",
      start: [5, 8],
      end: [5, 9],
      target: [5, 9],
      ru: "День памяти и почестей (9 мая)",
      oz: "Xotira va qadrlaş kuni (9-may)"
    },
    {
      id: "mustaqillik",
      file: "holidays/banner-mustaqillik.png",
      start: [8, 30],
      end: [9, 3],
      target: [9, 1],
      ru: "День независимости Республики Узбекистан (1 сентября)",
      oz: "Özbekiston Respublikasi Mustaqilligi kuni (1-sentabr)"
    },
    {
      id: "1oct",
      file: "holidays/banner-1oct.png",
      start: [9, 30],
      end: [10, 1],
      target: [10, 1],
      ru: "День учителей и наставников (1 октября)",
      oz: "Öqituvçi va murabbiylar kuni (1-oktabr)"
    },
    {
      id: "8dec",
      file: "holidays/banner-8dec.png",
      start: [12, 6],
      end: [12, 8],
      target: [12, 8],
      ru: "День Конституции Республики Узбекистан (8 декабря)",
      oz: "Özbekiston Respublikasi Konstitutsiyasi kuni (8-dekabr)"
    }
  ];

  const HOLIDAY_SPARKLE_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l2.35 6.65L21 11l-6.65 2.35L12 20l-2.35-6.65L3 11l6.65-2.35L12 2z"/></svg>`;

  // Векторные иконки (без эмодзи) для праздничного приветствия на дашборде
  const HERO_ICONS = {
    confetti: `<svg class="hol-inline-ico hol-ico-confetti" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20l5.5 -13.5l8 8z" fill="#fbbf24" stroke="#d97706"/><path d="M8.5 9.5l6 6" stroke="#ea580c"/><path d="M14 4l1 2" stroke="#ec4899" stroke-width="2.1"/><path d="M19 6l-1.5 1.5" stroke="#3b82f6" stroke-width="2.1"/><path d="M20 12l-2 -.5" stroke="#10b981" stroke-width="2.1"/><circle cx="17.5" cy="9.5" r="1" fill="#f97316" stroke="none"/><circle cx="11.5" cy="5" r="1" fill="#8b5cf6" stroke="none"/></svg>`,
    cake: `<svg class="hol-inline-ico hol-ico-cake" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 20h18v-8a3 3 0 0 0 -3 -3h-12a3 3 0 0 0 -3 3v8z" fill="rgba(251,146,60,0.18)"/><path d="M3 14.8c.31 .24 .68 .37 1.07 .37c.88 0 1.6 -.65 1.93 -1.42c.33 .77 1.05 1.42 1.93 1.42c.88 0 1.6 -.65 1.93 -1.42c.33 .77 1.05 1.42 1.93 1.42c.88 0 1.6 -.65 1.93 -1.42c.33 .77 1.05 1.42 1.93 1.42c.88 0 1.6 -.65 1.93 -1.42c.33 .77 1.05 1.42 1.93 1.42c.39 0 .76 -.13 1.07 -.37"/><path d="M12 4v5"/><path d="M8 6v3"/><path d="M16 6v3"/></svg>`,
    pineTree: `<svg class="hol-inline-ico hol-ico-tree" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 2.2l3.8 5.2h-2.1l3.6 5.1h-2.4l3.9 5.5H5.2l3.9 -5.5H6.7l3.6 -5.1H8.2L12 2.2z" fill="#15803d" stroke="#166534" stroke-width="1.1" stroke-linejoin="round"/><rect x="10.6" y="18" width="2.8" height="3.6" rx="0.8" fill="#92400e"/><circle cx="12" cy="7.5" r="1" fill="#fbbf24"/><circle cx="10.2" cy="11.5" r="1" fill="#ef4444"/><circle cx="13.8" cy="12.5" r="1" fill="#38bdf8"/><circle cx="11.4" cy="15.4" r="1" fill="#facc15"/><circle cx="14.4" cy="15.8" r="0.9" fill="#f43f5e"/></svg>`,
    snowflake: `<svg class="hol-inline-ico hol-ico-snow" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 4l2 1l2 -1"/><path d="M12 2v6.5l3 1.72"/><path d="M17.928 6.268l.134 2.232l1.866 1.232"/><path d="M20.66 7l-5.629 3.25l.01 3.458"/><path d="M19.928 14.268l-1.866 1.232l-.134 2.232"/><path d="M20.66 17l-5.629 -3.25l-2.99 1.738"/><path d="M14 20l-2 -1l-2 1"/><path d="M12 22v-6.5l-3 -1.72"/><path d="M6.072 17.732l-.134 -2.232l-1.866 -1.232"/><path d="M3.34 17l5.629 -3.25l-.01 -3.458"/><path d="M4.072 9.732l1.866 -1.232l.134 -2.232"/><path d="M3.34 7l5.629 3.25l2.99 -1.738"/></svg>`
  };

  function getLang() {
    return (typeof currentLang !== "undefined" && currentLang === "oz") ? "oz" : "ru";
  }

  function tr(ru, oz) {
    return getLang() === "oz" ? oz : ru;
  }

  function escHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getHolidayLabel(h) {
    return getLang() === "oz" ? h.oz : h.ru;
  }

  function getHolidayByMonthDay(month, day) {
    return HOLIDAY_BANNERS.find(h => h.target[0] === month && h.target[1] === day) || null;
  }

  // Строго ташкентское время (UTC+5), с поддержкой тестовой даты __TEST_FESTIVE_DATE
  function getTashkentNowParts() {
    if (window.__TEST_FESTIVE_DATE && /^\d{4}-\d{2}-\d{2}$/.test(String(window.__TEST_FESTIVE_DATE).trim())) {
      const p = String(window.__TEST_FESTIVE_DATE).trim().split("-");
      return {
        year: parseInt(p[0], 10),
        month: parseInt(p[1], 10),
        day: parseInt(p[2], 10)
      };
    }
    const nowUtcMs = Date.now();
    const tashkentDate = new Date(nowUtcMs + 5 * 60 * 60 * 1000);
    return {
      year: tashkentDate.getUTCFullYear(),
      month: tashkentDate.getUTCMonth() + 1, // 1..12
      day: tashkentDate.getUTCDate()         // 1..31
    };
  }

  let previewHolidayId = null;
  let previewDashHeroMode = null; // null (авто) | "birthday" | "newyear" | "none"

  function getActiveHolidayBanner() {
    const { year, month, day } = getTashkentNowParts();

    if (previewHolidayId) {
      const found = HOLIDAY_BANNERS.find(h => h.id === previewHolidayId);
      if (found) {
        return {
          ...found,
          targetYear: found.crossYear && month === 12 ? year + 1 : year
        };
      }
    }
    const md = month * 100 + day;

    for (const h of HOLIDAY_BANNERS) {
      const startMd = h.start[0] * 100 + h.start[1];
      const endMd = h.end[0] * 100 + h.end[1];

      if (h.crossYear) {
        // 26 декабря n-года (00:00) — 7 января (n+1)-года (23:59)
        if (md >= startMd) {
          return { ...h, targetYear: year + 1 };
        }
        if (md <= endMd) {
          return { ...h, targetYear: year };
        }
      } else {
        if (md >= startMd && md <= endMd) {
          return { ...h, targetYear: year };
        }
      }
    }
    return null;
  }

  // ==================== ПРАЗДНИЧНАЯ КАСТОМИЗАЦИЯ ШАПКИ ДАШБОРДА (ДЕНЬ РОЖДЕНИЯ / НОВЫЙ ГОД) ====================
  function ensureFestiveHeroStyles() {
    if (document.getElementById("holDashHeroStyles")) return;
    const style = document.createElement("style");
    style.id = "holDashHeroStyles";
    style.textContent = `
      /* Контейнер шапки: сохраняем overflow:visible ради выпадающих фильтров, а декор клипуем во внутреннем слое */
      #view-dashboard .page-header.hol-hero-festive {
        position: relative !important;
        overflow: visible !important;
        isolation: isolate;
        border-radius: 18px;
        transition: border-color 0.35s ease, box-shadow 0.35s ease, background 0.35s ease;
      }
      #view-dashboard .page-header.hol-hero-festive > :not(.hol-dash-decor-layer) {
        position: relative;
        z-index: 2;
      }
      #view-dashboard .page-header.hol-hero-festive::before {
        opacity: 0 !important;
      }
      .hol-dash-decor-layer {
        position: absolute;
        inset: 0;
        border-radius: inherit;
        overflow: hidden;
        pointer-events: none;
        z-index: 0;
      }

      /* --- ТЕМА 1: ДЕНЬ РОЖДЕНИЯ ПОЛЬЗОВАТЕЛЯ --- */
      #view-dashboard .page-header.hol-hero-birthday {
        background: linear-gradient(108deg, #fff4ea 0%, #fffaf5 36%, #eef8ff 72%, #e6f4ff 100%) !important;
        border-color: rgba(251, 146, 60, 0.34) !important;
        box-shadow: 0 8px 26px rgba(251, 146, 60, 0.11), 0 2px 8px rgba(56, 189, 248, 0.08);
      }
      body.dark #view-dashboard .page-header.hol-hero-birthday {
        background: linear-gradient(112deg, rgba(66, 36, 26, 0.96) 0%, rgba(30, 32, 46, 0.97) 52%, rgba(22, 43, 62, 0.96) 100%) !important;
        border-color: rgba(251, 146, 60, 0.34) !important;
        box-shadow: 0 10px 28px rgba(0, 0, 0, 0.38);
      }

      /* --- ТЕМА 2: НОВЫЙ ГОД --- */
      #view-dashboard .page-header.hol-hero-newyear {
        background: linear-gradient(108deg, #deeffc 0%, #edf6fe 42%, #f4f9ff 72%, #dfeefb 100%) !important;
        border-color: rgba(56, 189, 248, 0.38) !important;
        box-shadow: 0 8px 26px rgba(56, 189, 248, 0.13), inset 0 1px 0 rgba(255, 255, 255, 0.72);
      }
      body.dark #view-dashboard .page-header.hol-hero-newyear {
        background: linear-gradient(112deg, rgba(16, 35, 58, 0.97) 0%, rgba(22, 34, 52, 0.97) 52%, rgba(19, 44, 68, 0.97) 100%) !important;
        border-color: rgba(56, 189, 248, 0.34) !important;
        box-shadow: 0 10px 28px rgba(0, 0, 0, 0.42);
      }

      /* Читаемость и контраст элементов управления поверх праздничного фона */
      #view-dashboard .page-header.hol-hero-festive .atm-weather-pill,
      #view-dashboard .page-header.hol-hero-festive .atm-fx-pill,
      #view-dashboard .page-header.hol-hero-festive .custom-select .cs-trigger {
        background: rgba(255, 255, 255, 0.88);
        backdrop-filter: blur(8px);
        -webkit-backdrop-filter: blur(8px);
      }
      body.dark #view-dashboard .page-header.hol-hero-festive .atm-weather-pill,
      body.dark #view-dashboard .page-header.hol-hero-festive .atm-fx-pill,
      body.dark #view-dashboard .page-header.hol-hero-festive .custom-select .cs-trigger {
        background: rgba(24, 27, 36, 0.84);
      }
      #view-dashboard .page-header.hol-hero-festive .btn-export,
      #view-dashboard .page-header.hol-hero-festive .exec-op-btn {
        backdrop-filter: blur(8px);
        -webkit-backdrop-filter: blur(8px);
      }

      /* Заголовок и подзаголовок со встроенными векторными иконками */
      .hol-inline-ico {
        display: inline-block;
        vertical-align: -0.18em;
        margin-left: 7px;
        flex-shrink: 0;
      }
      .hol-ico-cake {
        color: #ea580c;
        vertical-align: -0.16em;
        margin-left: 5px;
      }
      body.dark .hol-ico-cake {
        color: #fb923c;
      }
      .hol-ico-snow {
        color: #0284c7;
        vertical-align: -0.16em;
        margin-left: 5px;
      }
      body.dark .hol-ico-snow {
        color: #38bdf8;
      }
      .hol-sub-festive-accent {
        font-weight: 600;
        color: #c2410c;
      }
      body.dark .hol-sub-festive-accent {
        color: #fdba74;
      }
      #view-dashboard .page-header.hol-hero-newyear .hol-sub-festive-accent {
        color: #0369a1;
      }
      body.dark #view-dashboard .page-header.hol-hero-newyear .hol-sub-festive-accent {
        color: #7dd3fc;
      }

      /* Позиционирование SVG-декора */
      .hol-bday-garland-svg {
        position: absolute;
        top: -2px;
        left: 0;
        width: 100%;
        height: 44px;
        opacity: 0.92;
      }
      .hol-bday-right-svg {
        position: absolute;
        top: 0;
        right: -4px;
        height: 100%;
        width: 340px;
        opacity: 0.94;
      }
      body.dark .hol-bday-garland-svg,
      body.dark .hol-bday-right-svg {
        opacity: 0.72;
      }
      .hol-bday-confetti-svg {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        opacity: 0.88;
      }
      body.dark .hol-bday-confetti-svg {
        opacity: 0.62;
      }

      .hol-ny-lights-svg {
        position: absolute;
        top: -2px;
        left: 0;
        width: 100%;
        height: 52px;
      }
      .hol-ny-branch-svg {
        position: absolute;
        top: -6px;
        right: -8px;
        height: calc(100% + 12px);
        width: 340px;
        opacity: 0.95;
      }
      body.dark .hol-ny-branch-svg {
        opacity: 0.78;
      }
      .hol-ny-snow-svg {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        opacity: 0.9;
      }

      /* Деликатные плавные анимации */
      @keyframes holBulbGlow {
        0%, 100% { opacity: 0.72; transform: scale(0.95); }
        50% { opacity: 1; transform: scale(1.12); }
      }
      @keyframes holFloatGentle {
        0%, 100% { transform: translateY(0px); }
        50% { transform: translateY(-4px); }
      }
      @keyframes holSnowDrift {
        0%, 100% { transform: translate3d(0, 0, 0); opacity: 0.75; }
        50% { transform: translate3d(3px, 5px, 0); opacity: 1; }
      }
      .hol-bulb-a { transform-box: fill-box; transform-origin: center; animation: holBulbGlow 2.8s ease-in-out infinite; }
      .hol-bulb-b { transform-box: fill-box; transform-origin: center; animation: holBulbGlow 3.4s ease-in-out 0.9s infinite; }
      .hol-bulb-c { transform-box: fill-box; transform-origin: center; animation: holBulbGlow 2.5s ease-in-out 1.5s infinite; }
      .hol-float-a { animation: holFloatGentle 4.8s ease-in-out infinite; }
      .hol-float-b { animation: holFloatGentle 5.6s ease-in-out 0.7s infinite; }
      .hol-snow-a { animation: holSnowDrift 5.2s ease-in-out infinite; }
      .hol-snow-b { animation: holSnowDrift 6.4s ease-in-out 1.2s infinite; }

      @media (max-width: 900px) {
        .hol-bday-right-svg,
        .hol-ny-branch-svg {
          width: 210px;
          opacity: 0.42;
        }
      }
      @media (prefers-reduced-motion: reduce) {
        .hol-bulb-a, .hol-bulb-b, .hol-bulb-c,
        .hol-float-a, .hol-float-b,
        .hol-snow-a, .hol-snow-b {
          animation: none !important;
        }
      }
    `;
    document.head.appendChild(style);
  }

  function isCurrentUserBirthdayNow() {
    if (window.__FORCE_USER_BIRTHDAY === true) return true;
    if (window.__FORCE_USER_BIRTHDAY === false) return false;
    if (typeof currentUser === "undefined" || !currentUser || !currentUser.birthDate) return false;
    const raw = String(currentUser.birthDate).trim();
    const m = raw.match(/^\d{4}-(\d{2})-(\d{2})/);
    if (!m) return false;
    const bMonth = parseInt(m[1], 10);
    const bDay = parseInt(m[2], 10);
    const { month, day } = getTashkentNowParts();
    return bMonth === month && bDay === day;
  }

  function isNewYearHeroPeriodNow() {
    if (window.__FORCE_NY_GARLAND === true) return true;
    if (window.__FORCE_NY_GARLAND === false) return false;
    if (previewHolidayId === "newyear") return true;
    const { month, day } = getTashkentNowParts();
    return (month === 12 && day >= 25) || (month === 1 && day <= 10);
  }

  function getActiveDashboardHeroMode() {
    if (previewDashHeroMode === "none") return null;
    if (previewDashHeroMode === "birthday") return "birthday";
    if (previewDashHeroMode === "newyear") return "newyear";
    // Приоритет: персональный День рождения пользователя > Новый год
    if (isCurrentUserBirthdayNow()) return "birthday";
    if (isNewYearHeroPeriodNow()) return "newyear";
    return null;
  }

  function buildBirthdayDecorSvgHtml() {
    return `
      <!-- Верхняя гирлянда из флажков -->
      <svg class="hol-bday-garland-svg" viewBox="0 0 1200 44" preserveAspectRatio="none" aria-hidden="true">
        <path d="M-10,4 Q160,28 330,6 T670,8 T1010,10 T1210,4" fill="none" stroke="rgba(148,163,184,0.45)" stroke-width="1.4"/>
        <polygon points="18,8 46,12 29,31" fill="#fb923c" opacity="0.82"/>
        <polygon points="56,13 84,16 68,35" fill="#60a5fa" opacity="0.82"/>
        <polygon points="94,17 122,19 107,38" fill="#f472b6" opacity="0.78"/>
        <polygon points="134,19 162,19 148,39" fill="#fbbf24" opacity="0.85"/>
        <polygon points="174,18 202,16 190,36" fill="#38bdf8" opacity="0.8"/>
        <polygon points="214,15 242,12 230,32" fill="#fb7185" opacity="0.78"/>
        <polygon points="256,10 284,7 272,27" fill="#34d399" opacity="0.75"/>

        <polygon points="366,7 394,11 378,29" fill="#f472b6" opacity="0.74"/>
        <polygon points="406,12 434,15 418,34" fill="#fbbf24" opacity="0.8"/>
        <polygon points="446,16 474,18 459,36" fill="#60a5fa" opacity="0.78"/>
        <polygon points="486,18 514,18 500,37" fill="#fb923c" opacity="0.8"/>
        <polygon points="526,17 554,15 541,34" fill="#a78bfa" opacity="0.72"/>
        <polygon points="566,14 594,10 582,29" fill="#38bdf8" opacity="0.76"/>
        <polygon points="606,9 634,6 622,25" fill="#fb7185" opacity="0.76"/>

        <polygon points="712,9 740,13 724,31" fill="#fb923c" opacity="0.76"/>
        <polygon points="752,14 780,17 764,35" fill="#60a5fa" opacity="0.78"/>
        <polygon points="792,17 820,18 806,36" fill="#fbbf24" opacity="0.82"/>
        <polygon points="832,17 860,15 847,34" fill="#f472b6" opacity="0.76"/>
        <polygon points="872,13 900,10 887,29" fill="#34d399" opacity="0.74"/>
        <polygon points="914,8 942,6 929,25" fill="#fb7185" opacity="0.76"/>
      </svg>

      <!-- Серпантин и лёгкое конфетти -->
      <svg class="hol-bday-confetti-svg" viewBox="0 0 1200 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <path class="hol-float-a" d="M295,12 c10,8 -8,18 4,26 c10,6 -4,14 2,20" fill="none" stroke="#38bdf8" stroke-width="2.4" stroke-linecap="round" opacity="0.75"/>
        <path class="hol-float-b" d="M845,10 c12,10 -10,18 6,28 c10,7 -6,15 3,22" fill="none" stroke="#f59e0b" stroke-width="2.6" stroke-linecap="round" opacity="0.8"/>
        <path class="hol-float-a" d="M905,18 c-8,10 10,16 -4,26 c-8,6 6,12 -2,18" fill="none" stroke="#ec4899" stroke-width="2.4" stroke-linecap="round" opacity="0.72"/>
        <rect x="342" y="34" width="11" height="4.5" rx="2" fill="#f97316" transform="rotate(-24 342 34)" opacity="0.72"/>
        <rect x="468" y="48" width="10" height="4" rx="2" fill="#ec4899" transform="rotate(28 468 48)" opacity="0.65"/>
        <rect x="646" y="36" width="11" height="4.5" rx="2" fill="#3b82f6" transform="rotate(-18 646 36)" opacity="0.68"/>
        <rect x="748" y="44" width="10" height="4" rx="2" fill="#10b981" transform="rotate(34 748 44)" opacity="0.7"/>
        <rect x="812" y="76" width="12" height="4.5" rx="2" fill="#f43f5e" transform="rotate(-32 812 76)" opacity="0.62"/>
        <rect x="880" y="96" width="11" height="4.5" rx="2" fill="#8b5cf6" transform="rotate(22 880 96)" opacity="0.6"/>
        <circle cx="388" cy="28" r="3" fill="#fbbf24" opacity="0.8"/>
        <circle cx="590" cy="42" r="2.6" fill="#38bdf8" opacity="0.75"/>
        <circle cx="718" cy="30" r="3.2" fill="#f472b6" opacity="0.75"/>
        <circle cx="792" cy="58" r="2.6" fill="#fb923c" opacity="0.78"/>
        <circle cx="868" cy="48" r="3" fill="#38bdf8" opacity="0.75"/>
      </svg>

      <!-- Правая композиция: воздушные шары и подарки -->
      <svg class="hol-bday-right-svg" viewBox="0 0 340 180" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">
        <defs>
          <radialGradient id="holBalPeach" cx="35%" cy="30%" r="68%">
            <stop offset="0%" stop-color="#fed7aa"/>
            <stop offset="55%" stop-color="#fb923c"/>
            <stop offset="100%" stop-color="#ea580c"/>
          </radialGradient>
          <radialGradient id="holBalBlue" cx="35%" cy="30%" r="68%">
            <stop offset="0%" stop-color="#bae6fd"/>
            <stop offset="55%" stop-color="#38bdf8"/>
            <stop offset="100%" stop-color="#0284c7"/>
          </radialGradient>
          <radialGradient id="holBalPink" cx="35%" cy="30%" r="68%">
            <stop offset="0%" stop-color="#fbcfe8"/>
            <stop offset="55%" stop-color="#f472b6"/>
            <stop offset="100%" stop-color="#db2777"/>
          </radialGradient>
          <radialGradient id="holBalGold" cx="35%" cy="30%" r="68%">
            <stop offset="0%" stop-color="#fef08a"/>
            <stop offset="58%" stop-color="#fbbf24"/>
            <stop offset="100%" stop-color="#d97706"/>
          </radialGradient>
        </defs>

        <!-- Ниточки шаров -->
        <path d="M236,96 C230,122 246,138 242,166" fill="none" stroke="rgba(148,163,184,0.55)" stroke-width="1.3"/>
        <path d="M278,76 C284,110 268,134 274,166" fill="none" stroke="rgba(148,163,184,0.55)" stroke-width="1.3"/>
        <path d="M312,102 C304,126 314,142 308,170" fill="none" stroke="rgba(148,163,184,0.55)" stroke-width="1.3"/>

        <!-- Воздушные шары -->
        <g class="hol-float-b">
          <ellipse cx="278" cy="46" rx="28" ry="33" fill="url(#holBalPeach)"/>
          <ellipse cx="268" cy="34" rx="7" ry="11" fill="rgba(255,255,255,0.42)" transform="rotate(-18 268 34)"/>
          <polygon points="274,78 282,78 278,83" fill="#ea580c"/>
        </g>
        <g class="hol-float-a">
          <ellipse cx="236" cy="70" rx="22" ry="26" fill="url(#holBalPink)"/>
          <ellipse cx="228" cy="60" rx="5.5" ry="9" fill="rgba(255,255,255,0.4)" transform="rotate(-16 228 60)"/>
          <polygon points="233,96 239,96 236,100" fill="#db2777"/>
        </g>
        <g class="hol-float-b">
          <ellipse cx="312" cy="74" rx="24" ry="29" fill="url(#holBalBlue)"/>
          <ellipse cx="303" cy="63" rx="6" ry="10" fill="rgba(255,255,255,0.42)" transform="rotate(-16 303 63)"/>
          <polygon points="309,103 315,103 312,107" fill="#0284c7"/>
        </g>
        <g class="hol-float-a">
          <ellipse cx="332" cy="40" rx="18" ry="22" fill="url(#holBalGold)" opacity="0.9"/>
          <ellipse cx="326" cy="32" rx="4.5" ry="7" fill="rgba(255,255,255,0.45)" transform="rotate(-15 326 32)"/>
        </g>

        <!-- Подарочные коробки в правом нижнем углу -->
        <g opacity="0.92">
          <rect x="210" y="138" width="54" height="44" rx="6" fill="#fda4af" stroke="#f43f5e" stroke-width="1"/>
          <rect x="207" y="131" width="60" height="11" rx="4" fill="#fb7185"/>
          <rect x="232" y="131" width="10" height="51" fill="#fde047"/>
          <path d="M237,131 c-10,-12 -22,-3 -12,4 M237,131 c10,-12 22,-3 12,4" fill="none" stroke="#facc15" stroke-width="2.6" stroke-linecap="round"/>

          <rect x="272" y="146" width="46" height="36" rx="5" fill="#93c5fd" stroke="#3b82f6" stroke-width="1"/>
          <rect x="269" y="140" width="52" height="10" rx="4" fill="#60a5fa"/>
          <rect x="291" y="140" width="8" height="42" fill="#f472b6"/>
          <path d="M295,140 c-8,-10 -18,-2 -9,3 M295,140 c8,-10 18,-2 9,3" fill="none" stroke="#f472b6" stroke-width="2.4" stroke-linecap="round"/>
        </g>
      </svg>
    `;
  }

  function buildNewYearDecorSvgHtml() {
    return `
      <!-- Верхняя новогодняя гирлянда с мягким свечением -->
      <svg class="hol-ny-lights-svg" viewBox="0 0 1200 52" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <radialGradient id="holBulbGold" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#fffbeb"/>
            <stop offset="45%" stop-color="#fde047"/>
            <stop offset="100%" stop-color="rgba(250,204,21,0)"/>
          </radialGradient>
          <radialGradient id="holBulbIce" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#ffffff"/>
            <stop offset="48%" stop-color="#7dd3fc"/>
            <stop offset="100%" stop-color="rgba(56,189,248,0)"/>
          </radialGradient>
        </defs>
        <path d="M-10,6 Q150,36 310,10 T630,12 T950,12 T1210,6" fill="none" stroke="rgba(51,65,85,0.42)" stroke-width="1.5"/>
        <circle class="hol-bulb-a" cx="46" cy="17" r="10" fill="url(#holBulbGold)"/>
        <circle class="hol-bulb-b" cx="110" cy="24" r="9" fill="url(#holBulbIce)"/>
        <circle class="hol-bulb-c" cx="176" cy="24" r="10" fill="url(#holBulbGold)"/>
        <circle class="hol-bulb-a" cx="244" cy="18" r="9" fill="url(#holBulbIce)"/>
        <circle class="hol-bulb-b" cx="352" cy="14" r="10" fill="url(#holBulbGold)"/>
        <circle class="hol-bulb-c" cx="426" cy="22" r="9" fill="url(#holBulbIce)"/>
        <circle class="hol-bulb-a" cx="500" cy="23" r="10" fill="url(#holBulbGold)"/>
        <circle class="hol-bulb-b" cx="574" cy="17" r="9" fill="url(#holBulbIce)"/>
        <circle class="hol-bulb-c" cx="684" cy="15" r="10" fill="url(#holBulbGold)"/>
        <circle class="hol-bulb-a" cx="760" cy="22" r="9" fill="url(#holBulbIce)"/>
        <circle class="hol-bulb-b" cx="834" cy="22" r="10" fill="url(#holBulbGold)"/>
        <circle class="hol-bulb-c" cx="908" cy="16" r="9" fill="url(#holBulbIce)"/>
      </svg>

      <!-- Падающие векторные снежинки и искры -->
      <svg class="hol-ny-snow-svg" viewBox="0 0 1200 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <g class="hol-snow-a" stroke="rgba(14,165,233,0.42)" stroke-width="1.5" stroke-linecap="round">
          <g transform="translate(360,36) scale(0.85)"><path d="M0,-10 V10 M-8.6,-5 L8.6,5 M-8.6,5 L8.6,-5"/></g>
          <g transform="translate(690,42) scale(1.1)"><path d="M0,-10 V10 M-8.6,-5 L8.6,5 M-8.6,5 L8.6,-5"/></g>
          <g transform="translate(835,112) scale(0.9)"><path d="M0,-10 V10 M-8.6,-5 L8.6,5 M-8.6,5 L8.6,-5"/></g>
        </g>
        <g class="hol-snow-b" stroke="rgba(255,255,255,0.85)" stroke-width="1.6" stroke-linecap="round">
          <g transform="translate(515,28) scale(0.75)"><path d="M0,-10 V10 M-8.6,-5 L8.6,5 M-8.6,5 L8.6,-5"/></g>
          <g transform="translate(770,74) scale(0.7)"><path d="M0,-10 V10 M-8.6,-5 L8.6,5 M-8.6,5 L8.6,-5"/></g>
          <g transform="translate(610,136) scale(0.65)"><path d="M0,-10 V10 M-8.6,-5 L8.6,5 M-8.6,5 L8.6,-5"/></g>
        </g>
        <circle cx="430" cy="48" r="2.4" fill="rgba(255,255,255,0.82)"/>
        <circle cx="640" cy="30" r="2.2" fill="rgba(56,189,248,0.42)"/>
        <circle cx="742" cy="26" r="2.8" fill="rgba(255,255,255,0.9)"/>
        <circle cx="812" cy="54" r="2.1" fill="rgba(56,189,248,0.45)"/>
        <circle cx="888" cy="148" r="2.5" fill="rgba(255,255,255,0.85)"/>
      </svg>

      <!-- Правая композиция: заснеженные еловые ветки и новогодние шары -->
      <svg class="hol-ny-branch-svg" viewBox="0 0 340 190" preserveAspectRatio="xMaxYMin slice" aria-hidden="true">
        <defs>
          <radialGradient id="holOrnSilver" cx="35%" cy="30%" r="68%">
            <stop offset="0%" stop-color="#ffffff"/>
            <stop offset="52%" stop-color="#cbd5e1"/>
            <stop offset="100%" stop-color="#64748b"/>
          </radialGradient>
          <radialGradient id="holOrnBlue" cx="35%" cy="30%" r="68%">
            <stop offset="0%" stop-color="#e0f2fe"/>
            <stop offset="52%" stop-color="#38bdf8"/>
            <stop offset="100%" stop-color="#0369a1"/>
          </radialGradient>
          <radialGradient id="holOrnGold" cx="35%" cy="30%" r="68%">
            <stop offset="0%" stop-color="#fef9c3"/>
            <stop offset="55%" stop-color="#fbbf24"/>
            <stop offset="100%" stop-color="#b45309"/>
          </radialGradient>
        </defs>

        <!-- Еловые ветви (хвоя + иней) -->
        <g stroke-linecap="round">
          <path d="M342,8 C286,18 228,16 174,6" stroke="#1e4640" stroke-width="4.5" fill="none"/>
          <path d="M342,16 C292,42 252,62 204,88" stroke="#1b4332" stroke-width="4.2" fill="none"/>
          <path d="M342,26 C310,64 294,102 276,144" stroke="#1e4640" stroke-width="3.8" fill="none"/>

          <!-- Хвоя (тёмно-хвойная и заснеженная) -->
          <g stroke="#2d6a4f" stroke-width="2.2">
            <path d="M196,9 l-12,13 M212,11 l-10,16 M228,12 l-12,18 M246,13 l-10,19 M264,14 l-12,20 M282,14 l-10,21 M302,13 l-12,21 M320,12 l-10,22"/>
            <path d="M220,78 l-18,-2 M234,70 l-20,-4 M248,62 l-20,-5 M264,53 l-18,-6 M280,44 l-18,-6 M298,34 l-16,-7"/>
            <path d="M236,71 l8,18 M252,61 l10,18 M268,51 l12,18 M286,41 l14,18 M304,31 l14,18"/>
            <path d="M286,124 l-18,-8 M294,106 l-19,-8 M302,88 l-19,-9 M312,70 l-18,-9 M322,52 l-18,-9"/>
            <path d="M292,112 l18,8 M300,94 l18,8 M310,76 l18,8 M318,58 l18,8"/>
          </g>
          <g stroke="rgba(241,245,249,0.92)" stroke-width="1.9">
            <path d="M190,12 l-9,9 M218,14 l-8,12 M240,16 l-9,13 M270,16 l-8,14 M296,15 l-9,15"/>
            <path d="M228,74 l-14,-2 M254,59 l-14,-4 M284,42 l-14,-5 M298,96 l-14,-6 M314,66 l-14,-6"/>
          </g>
        </g>

        <!-- Подвесы и ёлочные шары -->
        <line x1="252" y1="58" x2="252" y2="96" stroke="#94a3b8" stroke-width="1.3"/>
        <g class="hol-float-a">
          <rect x="247" y="93" width="10" height="5" rx="1.5" fill="#94a3b8"/>
          <circle cx="252" cy="113" r="17" fill="url(#holOrnBlue)"/>
          <ellipse cx="246" cy="106" rx="4.5" ry="6.5" fill="rgba(255,255,255,0.48)" transform="rotate(-22 246 106)"/>
        </g>

        <line x1="302" y1="88" x2="302" y2="124" stroke="#94a3b8" stroke-width="1.3"/>
        <g class="hol-float-b">
          <rect x="296" y="121" width="12" height="6" rx="1.8" fill="#cbd5e1"/>
          <circle cx="302" cy="144" r="20" fill="url(#holOrnSilver)"/>
          <ellipse cx="295" cy="136" rx="5.5" ry="7.5" fill="rgba(255,255,255,0.62)" transform="rotate(-20 295 136)"/>
        </g>

        <line x1="208" y1="15" x2="208" y2="42" stroke="#94a3b8" stroke-width="1.2"/>
        <g class="hol-float-b">
          <rect x="204" y="40" width="8" height="4" rx="1.2" fill="#d97706"/>
          <circle cx="208" cy="54" r="11.5" fill="url(#holOrnGold)"/>
          <ellipse cx="204" cy="49" rx="3" ry="4.5" fill="rgba(255,255,255,0.52)" transform="rotate(-20 204 49)"/>
        </g>
      </svg>
    `;
  }

  function applyDashboardFestiveHero() {
    ensureFestiveHeroStyles();
    const dash = document.getElementById("view-dashboard");
    if (!dash) return;
    const head = dash.querySelector(".page-header, .dash-header, .section-header");
    const greetEl = document.getElementById("welcomeGreeting");
    const subEl = head ? head.querySelector(".page-subtitle") : null;
    if (!head || !greetEl) return;

    const mode = getActiveDashboardHeroMode();
    const userName = (typeof currentUser !== "undefined" && currentUser && currentUser.name) ? currentUser.name : "";
    const baseSub = (typeof I18N !== "undefined" && I18N[getLang()] && I18N[getLang()].dash_sub)
      ? I18N[getLang()].dash_sub
      : tr("Сводная аналитика воспитательной и тюторской деятельности", "Tarbiyaviy va tyutorlik faoliyatining yiğma tahlili");

    let decorLayer = head.querySelector(":scope > .hol-dash-decor-layer");

    if (!mode) {
      const wasFestive = head.classList.contains("hol-hero-festive");
      head.classList.remove("hol-hero-festive", "hol-hero-birthday", "hol-hero-newyear");
      head.removeAttribute("data-hol-hero-mode");
      if (decorLayer) decorLayer.remove();
      if (wasFestive) {
        if (userName) {
          greetEl.textContent = `${tr("Добро пожаловать", "Xuş kelibsiz")}, ${userName}`;
        }
        if (subEl) {
          subEl.textContent = baseSub;
        }
      }
      return;
    }

    head.classList.add("hol-hero-festive");
    head.classList.toggle("hol-hero-birthday", mode === "birthday");
    head.classList.toggle("hol-hero-newyear", mode === "newyear");

    if (!decorLayer) {
      decorLayer = document.createElement("div");
      decorLayer.className = "hol-dash-decor-layer";
      decorLayer.setAttribute("aria-hidden", "true");
      head.insertBefore(decorLayer, head.firstChild);
    }

    if (head.getAttribute("data-hol-hero-mode") !== mode) {
      head.setAttribute("data-hol-hero-mode", mode);
      decorLayer.innerHTML = mode === "birthday"
        ? buildBirthdayDecorSvgHtml()
        : buildNewYearDecorSvgHtml();
    }

    const safeName = escHtml(userName);
    if (mode === "birthday") {
      const bdayTitle = safeName
        ? tr(`С Днём рождения, ${safeName}!`, `Tuğilgan kuningiz muborak, ${safeName}!`)
        : tr("С Днём рождения!", "Tuğilgan kuningiz muborak!");
      greetEl.innerHTML = `${bdayTitle}${HERO_ICONS.confetti}`;

      if (subEl) {
        const bdayWish = tr(
          "Поздравляем Вас от души и сердца с этим особенным днём!",
          "Sizni tuğilgan kuningiz bilan çin yurakdan tabriklaymiz!"
        );
        subEl.innerHTML = `${escHtml(baseSub)} • <span class="hol-sub-festive-accent">${escHtml(bdayWish)}</span>${HERO_ICONS.cake}`;
      }
    } else if (mode === "newyear") {
      const nyTitle = safeName
        ? tr(`С Новым годом, ${safeName}!`, `Yangi yilingiz bilan, ${safeName}!`)
        : tr("С Новым годом!", "Yangi yilingiz bilan!");
      greetEl.innerHTML = `${nyTitle}${HERO_ICONS.pineTree}`;

      if (subEl) {
        const { month } = getTashkentNowParts();
        const nyWish = month === 1
          ? tr("С наступившим Новым годом! Пусть год будет успешным!", "Yangi yil qutluğ va omadli bölsin!")
          : tr("С наступающим Новым годом! Пусть он принесёт успехи!", "Kirib kelayotgan Yangi yil qutluğ bölsin!");
        subEl.innerHTML = `${escHtml(baseSub)} • <span class="hol-sub-festive-accent">${escHtml(nyWish)}</span>${HERO_ICONS.snowflake}`;
      }
    }
  }

  function openHolidayDateInCalendar(targetYear, targetMonth, targetDay) {
    const y = Number(targetYear);
    const m = Number(targetMonth); // 1..12
    const d = Number(targetDay);
    if (!y || !m || !d) return;

    calYear = y;
    calMonth = m - 1;
    selectedCalDate = `${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`;

    if (typeof renderCalendarAndBlog === "function") {
      renderCalendarAndBlog();
    }
    const calEl = document.getElementById("calMonthTitle");
    if (calEl) {
      calEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }

  function decorateHolidayCellsInGrid() {
    const grid = document.getElementById("calDaysGrid");
    if (!grid) return;

    const cells = grid.querySelectorAll(".cal-day-cell");
    cells.forEach(cell => {
      const onclickAttr = cell.getAttribute("onclick") || "";
      const m = onclickAttr.match(/selectCalDate\('(\d{4})-(\d{2})-(\d{2})'\)/);
      if (!m) return;

      const monthNum = parseInt(m[2], 10);
      const dayNum = parseInt(m[3], 10);
      const holiday = getHolidayByMonthDay(monthNum, dayNum);
      if (!holiday) return;

      const label = getHolidayLabel(holiday);
      const safeLabel = label.replace(/"/g, "&quot;");

      cell.classList.add("is-holiday");
      if (!cell.querySelector(".cal-holiday-badge")) {
        const badge = document.createElement("span");
        badge.className = "cal-holiday-badge";
        badge.setAttribute("title", label);
        badge.innerHTML = HOLIDAY_SPARKLE_SVG;
        cell.appendChild(badge);
      }
      cell.setAttribute("title", safeLabel);
    });
  }

  function decorateSelectedDayHolidayCard() {
    const listEl = document.getElementById("selectedDayEventsList");
    if (!listEl || typeof selectedCalDate !== "string") return;

    const parts = selectedCalDate.split("-");
    if (parts.length !== 3) return;
    const monthNum = parseInt(parts[1], 10);
    const dayNum = parseInt(parts[2], 10);
    const holiday = getHolidayByMonthDay(monthNum, dayNum);
    if (!holiday) return;

    const label = getHolidayLabel(holiday);
    const pillText = getLang() === "oz" ? "Davlat bayrami" : "Государственный праздник";

    const card = document.createElement("div");
    card.className = "day-event-row cal-holiday-event-row";
    card.innerHTML = `
      <div style="min-width:0; flex:1;">
        <div class="cal-holiday-event-title">
          <span class="cal-holiday-inline-icon">${HOLIDAY_SPARKLE_SVG}</span>
          <span>${label}</span>
        </div>
      </div>
      <span class="badge-pill cal-holiday-event-pill">${pillText}</span>
    `;

    // Если список был пуст («На выбранную дату событий нет»), заменяем заглушку; иначе ставим первой строкой
    if (listEl.children.length === 1 && listEl.firstElementChild.classList.contains("st-meta")) {
      listEl.innerHTML = "";
    }
    listEl.insertBefore(card, listEl.firstChild);
  }

  function renderCalendarHolidayBanner() {
    const wrap = document.getElementById("calHolidayBannerWrap");
    if (!wrap) return;

    const active = getActiveHolidayBanner();
    if (!active) {
      wrap.classList.add("hidden");
      wrap.innerHTML = "";
      return;
    }

    const titleText = getHolidayLabel(active);
    const safeTitle = titleText.replace(/"/g, "&quot;");

    wrap.classList.remove("hidden");
    wrap.innerHTML = `
      <button type="button"
        class="cal-holiday-banner"
        title="${safeTitle}"
        aria-label="${safeTitle}"
        onclick="window.openHolidayDateInCalendar(${active.targetYear}, ${active.target[0]}, ${active.target[1]})">
        <img src="${active.file}" alt="${safeTitle}" loading="lazy" />
      </button>
    `;
  }

  function applyAllHolidayDecorations() {
    renderCalendarHolidayBanner();
    decorateHolidayCellsInGrid();
    decorateSelectedDayHolidayCard();
    applyDashboardFestiveHero();
  }

  function previewDashHero(mode) {
    const clean = mode === null || mode === undefined ? null : String(mode).trim().toLowerCase();
    if (!clean || clean === "off" || clean === "reset" || clean === "auto") {
      previewDashHeroMode = null;
      applyDashboardFestiveHero();
      console.info("Шапка дашборда переведена в авто-режим по дате (UTC+5).");
      return;
    }
    if (clean === "birthday" || clean === "newyear" || clean === "none") {
      previewDashHeroMode = clean;
      applyDashboardFestiveHero();
      console.info(`Включён предпросмотр шапки дашборда: ${clean}`);
      return;
    }
    console.warn("Доступные режимы previewDashHero: 'birthday', 'newyear', 'none', null (авто).");
  }

  function previewHoliday(id) {
    if (!id || id === "off" || id === "reset") {
      if (id === undefined) {
        console.info(
          "Доступные режимы:",
          [...HOLIDAY_BANNERS.map(h => h.id), "birthday"].join(", "),
          "\nПримеры: previewHoliday('birthday') | previewHoliday('newyear') | Сброс: previewHoliday(null)"
        );
        return;
      }
      previewHolidayId = null;
      previewDashHeroMode = null;
      applyAllHolidayDecorations();
      console.info("Предпросмотр праздников и шапки отключён (режим реального времени UTC+5).");
      return;
    }

    const cleanId = String(id).trim().toLowerCase();
    if (cleanId === "birthday") {
      previewDashHeroMode = "birthday";
      applyAllHolidayDecorations();
      console.info("Включён предпросмотр праздничной шапки: День рождения (Tuğilgan kun)");
      return;
    }

    const found = HOLIDAY_BANNERS.find(h => h.id === cleanId);
    if (!found) {
      console.warn("Неизвестный ID. Доступные:", [...HOLIDAY_BANNERS.map(h => h.id), "birthday"].join(", "));
      return;
    }

    previewHolidayId = found.id;
    previewDashHeroMode = found.id === "newyear" ? "newyear" : null;
    applyAllHolidayDecorations();
    console.info(`Включён предпросмотр баннера: ${found.id} (${getHolidayLabel(found)})`);
  }

  window.previewHoliday = previewHoliday;
  window.previewDashHero = previewDashHero;
  window.applyDashboardFestiveHero = applyDashboardFestiveHero;
  window.openHolidayDateInCalendar = openHolidayDateInCalendar;
  window.renderCalendarHolidayBanner = renderCalendarHolidayBanner;

  // Автоматическая привязка к ключевым рендерам портала без изменения app.js / portal-atmosphere.js
  function hookPortalFunction(fnName, afterFn) {
    const orig = window[fnName];
    if (typeof orig !== "function" || orig.__holWrapped) return;
    const wrapped = function (...args) {
      const res = orig.apply(this, args);
      try { afterFn(); } catch (_) {}
      return res;
    };
    wrapped.__holWrapped = true;
    window[fnName] = wrapped;
  }

  hookPortalFunction("renderCalendarAndBlog", applyAllHolidayDecorations);
  hookPortalFunction("updateHeaderAndGreeting", applyDashboardFestiveHero);
  hookPortalFunction("renderDashboard", applyDashboardFestiveHero);
  hookPortalFunction("setLanguage", applyAllHolidayDecorations);
  hookPortalFunction("testNewYearGarland", applyDashboardFestiveHero);
  hookPortalFunction("testUserBirthdayLogo", applyDashboardFestiveHero);
  hookPortalFunction("setTestFestiveDate", applyAllHolidayDecorations);

  document.addEventListener("DOMContentLoaded", () => {
    applyAllHolidayDecorations();
  });

  // Сразу применяем, если скрипт подгрузился уже после DOMContentLoaded
  if (document.readyState !== "loading") {
    applyAllHolidayDecorations();
  }
})();
