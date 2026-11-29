// ==================== УМНЫЕ ПРАЗДНИЧНЫЕ БАННЕРЫ И ПОДСВЕТКА ДАТ В КАЛЕНДАРЕ (UTC+5, ТАШКЕНТ) ====================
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

  function getLang() {
    return (typeof currentLang !== "undefined" && currentLang === "oz") ? "oz" : "ru";
  }

  function getHolidayLabel(h) {
    return getLang() === "oz" ? h.oz : h.ru;
  }

  function getHolidayByMonthDay(month, day) {
    return HOLIDAY_BANNERS.find(h => h.target[0] === month && h.target[1] === day) || null;
  }

  // Строго ташкентское время (UTC+5)
  function getTashkentNowParts() {
    const nowUtcMs = Date.now();
    const tashkentDate = new Date(nowUtcMs + 5 * 60 * 60 * 1000);
    return {
      year: tashkentDate.getUTCFullYear(),
      month: tashkentDate.getUTCMonth() + 1, // 1..12
      day: tashkentDate.getUTCDate()         // 1..31
    };
  }

  let previewHolidayId = null;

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
  }

  function previewHoliday(id) {
    if (!id || id === "off" || id === "reset") {
      if (id === undefined) {
        console.info(
          "Доступные баннеры:",
          HOLIDAY_BANNERS.map(h => h.id).join(", "),
          "\nПример: previewHoliday('navruz') | Сброс: previewHoliday(null)"
        );
        return;
      }
      previewHolidayId = null;
      applyAllHolidayDecorations();
      console.info("Предпросмотр баннера отключён (режим реального времени UTC+5).");
      return;
    }

    const found = HOLIDAY_BANNERS.find(h => h.id === String(id).trim().toLowerCase());
    if (!found) {
      console.warn("Неизвестный ID. Доступные:", HOLIDAY_BANNERS.map(h => h.id).join(", "));
      return;
    }

    previewHolidayId = found.id;
    applyAllHolidayDecorations();
    console.info(`Включён предпросмотр баннера: ${found.id} (${getHolidayLabel(found)})`);
  }

  window.previewHoliday = previewHoliday;
  window.openHolidayDateInCalendar = openHolidayDateInCalendar;
  window.renderCalendarHolidayBanner = renderCalendarHolidayBanner;

  // Автоматическая привязка к renderCalendarAndBlog без изменения app.js
  if (typeof window.renderCalendarAndBlog === "function") {
    const _origRenderCal = window.renderCalendarAndBlog;
    window.renderCalendarAndBlog = function (...args) {
      const res = _origRenderCal.apply(this, args);
      applyAllHolidayDecorations();
      return res;
    };
  }

  document.addEventListener("DOMContentLoaded", () => {
    applyAllHolidayDecorations();
  });
})();
