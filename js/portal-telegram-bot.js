// ==================== MYTUTORS TELEGRAM BOT CLIENT (js/portal-telegram-bot.js) ====================
// Клиентский модуль портала: привязка Telegram-аккаунта, настройки уведомлений,
// генерация событий для бота, deep-link из бота в портал.
// Серверная часть: Cloudflare Worker workers/telegram-bot.js (вебхук + рассылка).
(function initPortalTelegramBot() {
  if (window.__portalTelegramBotLoaded) return;
  window.__portalTelegramBotLoaded = true;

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
  function getState() { try { return (typeof appState !== "undefined" && appState) ? appState : {}; } catch (_) { return {}; } }
  function saveStateSafe() { try { if (typeof saveState === "function") saveState(); } catch (_) {} }
  function toast(msg, opts) { try { if (typeof showToast === "function") showToast(msg, opts); } catch (_) {} }
  function sound(k) { try { if (window.portalUiSounds) window.portalUiSounds.play(k); } catch (_) {} }
  function hasAdmin() {
    try { if (typeof hasAdminPrivileges === "function") return hasAdminPrivileges(); } catch (_) {}
    const m = getMe(); return m && (m.role === "admin");
  }
  function isoToday() { return new Date().toISOString().slice(0, 10); }
  function parseDay(s) {
    const m = String(s || "").match(/^(\d{4})-(\d{2})-(\d{2})/);
    if (!m) return null;
    const d = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]), 12);
    return isNaN(d.getTime()) ? null : d;
  }
  function daysBetween(a, b) {
    return Math.round((b.getTime() - a.getTime()) / 86400000);
  }
  function dormEntriesOf(d) {
    try { if (typeof getDormLogEntries === "function") return getDormLogEntries(d); } catch (_) {}
    return (d && d.entries) || [];
  }
  function rentEntriesOf(r) {
    try { if (typeof getRentLogEntries === "function") return getRentLogEntries(r); } catch (_) {}
    return (r && r.entries) || [];
  }
  function lastEntryTs(entries) {
    let ts = 0;
    (entries || []).forEach(e => {
      const d = parseDay(e && e.date);
      if (d) ts = Math.max(ts, d.getTime());
    });
    return ts;
  }
  function scopedStudents() {
    try { if (typeof getRoleScopedStudents === "function") return getRoleScopedStudents() || []; } catch (_) {}
    const st = getState(); return Array.isArray(st.students) ? st.students : [];
  }

  // ---------- 1. КОНСТАНТЫ И СОСТОЯНИЕ ----------
  const BOT_SETTINGS_KEY = "mytutors_tg_bot_settings_v1";
  const BOT_QUEUE_KEY = "mytutors_tg_bot_queue_v1";
  const BOT_LAST_DIGEST_KEY = "mytutors_tg_bot_last_digest_v1";
  const DEFAULT_PREFS = {
    enabled: true,
    morningDigest: true,   // утренний дайджест в 08:00
    criticalAlerts: true,  // конфликт / истёк дедлайн / снятие с мониторинга
    birthdays: true,       // дни рождения студентов (за 1 день)
    taskReminders: true,   // напоминания о дедлайнах заданий
    overdues: true,        // просроченные обходы (раз в день)
    digestHour: 8,         // час дайджеста (локальное время)
    lang: "auto"           // auto = язык портала, ru/oz = фиксированный
  };

  let _botSettings = null;
  function loadBotSettings() {
    const me = getMe();
    if (!me) return { ...DEFAULT_PREFS };
    try {
      const raw = JSON.parse(localStorage.getItem(BOT_SETTINGS_KEY + "_" + me.id) || "null");
      if (raw && typeof raw === "object") {
        return { ...DEFAULT_PREFS, ...raw };
      }
    } catch (_) {}
    return { ...DEFAULT_PREFS };
  }
  function saveBotSettings(s) {
    const me = getMe();
    if (!me) return;
    _botSettings = s;
    try { localStorage.setItem(BOT_SETTINGS_KEY + "_" + me.id, JSON.stringify(s)); } catch (_) {}
  }

  function enqueueBotEvent(ev) {
    try {
      const q = JSON.parse(localStorage.getItem(BOT_QUEUE_KEY) || "[]");
      q.push({ ...ev, ts: Date.now(), id: "ev_" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6) });
      // ограничиваем очередь 200 событиями
      while (q.length > 200) q.shift();
      localStorage.setItem(BOT_QUEUE_KEY, JSON.stringify(q));
    } catch (_) {}
  }
  function flushBotQueue() {
    try {
      const q = JSON.parse(localStorage.getItem(BOT_QUEUE_KEY) || "[]");
      if (!q.length) return;
      // отправка в Apps Script / Worker
      const me = getMe();
      if (!me) return;
      const payload = {
        action: "bot_flush",
        userId: me.id,
        userName: me.name,
        events: q
      };
      fetchBot(payload).then(res => {
        if (res && res.status === "ok") {
          localStorage.setItem(BOT_QUEUE_KEY, "[]");
        }
      }).catch(() => {});
    } catch (_) {}
  }

  function fetchBot(payload) {
    try {
      if (typeof APPS_SCRIPT_URL !== "undefined" && APPS_SCRIPT_URL) {
        return fetch(APPS_SCRIPT_URL, {
          method: "POST",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify(payload)
        }).then(r => r.json()).catch(() => ({}));
      }
    } catch (_) {}
    return Promise.resolve({});
  }

  // ---------- 2. МОДАЛКА ПРИВЯЗКИ И НАСТРОЕК ----------
  const TG_IC = {
    bot: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M7 7h10a4 4 0 0 1 4 4v1a4 4 0 0 1 -4 4h-10a4 4 0 0 1 -4 -4v-1a4 4 0 0 1 4 -4z"/><path d="M9 11v2"/><path d="M15 11v2"/><path d="M12 4v3"/><path d="M8 4h8"/></svg>`,
    link: `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M10 14a5 5 0 0 0 7 0l3 -3a5 5 0 0 0 -7 -7l-1 1"/><path d="M14 10a5 5 0 0 0 -7 0l-3 3a5 5 0 0 0 7 7l1 -1"/></svg>`,
    bell: `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M10 5a2 2 0 0 1 4 0a7 7 0 0 1 4 6v3a4 4 0 0 0 2 3h-16a4 4 0 0 0 2 -3v-3a7 7 0 0 1 4 -6"/><path d="M9 17v1a3 3 0 0 0 6 0v-1"/></svg>`,
    sun: `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 12m-4 0a4 4 0 1 0 8 0a4 4 0 1 0 -8 0"/><path d="M3 12h1"/><path d="M20 12h1"/><path d="M12 3v1"/><path d="M12 20v1"/></svg>`,
    bolt: `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2l-10 12h7l-1 8l10 -12h-7z"/></svg>`,
    gift: `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8m0 1a1 1 0 0 1 1 -1h16a1 1 0 0 1 1 1v2a1 1 0 0 1 -1 1h-16a1 1 0 0 1 -1 -1z"/><path d="M12 8v13"/><path d="M19 12v7a2 2 0 0 1 -2 2h-10a2 2 0 0 1 -2 -2v-7"/></svg>`,
    check: `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M9 12l2 2l4 -4"/><path d="M12 21a9 9 0 1 0 -9 -9"/></svg>`,
    home: `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l-2 0l9 -9l9 9l-2 0"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-7"/></svg>`
  };

  function ensureBotStyles() {
    if (document.getElementById("tgBotStyles")) return;
    const st = document.createElement("style");
    st.id = "tgBotStyles";
    st.textContent = `
            #tgBotModal{z-index:1580 !important; overflow-y:auto; padding:18px 0;}
      #tgBotModal .modal-box{
        max-width:580px; width:min(95vw,580px);
        max-height:min(92vh,880px);
        display:flex; flex-direction:column; overflow:hidden;
        margin:auto;
      }
      #tgBotModal .tgb-head{flex:0 0 auto;}
      #tgBotModal .tgb-body{
        flex:1 1 auto; min-height:0;
        overflow-y:auto; overscroll-behavior:contain;
        scrollbar-width:thin; scrollbar-color:rgba(34,158,217,.45) var(--surface-alt);
      }
      #tgBotModal .tgb-body::-webkit-scrollbar{width:7px}
      #tgBotModal .tgb-body::-webkit-scrollbar-track{background:var(--surface-alt);border-radius:99px}
      #tgBotModal .tgb-body::-webkit-scrollbar-thumb{background:rgba(34,158,217,.4);border-radius:99px}
      #tgBotModal .tgb-body::-webkit-scrollbar-thumb:hover{background:rgba(34,158,217,.65)}
      #tgBotModal .tgb-foot{flex:0 0 auto;}
      #tgBotModal .custom-select .cs-trigger{height:34px;padding:0 12px;font-size:12.5px;font-weight:700;border-radius:10px;}
      #tgBotModal .custom-select .cs-menu{max-height:240px;overflow-y:auto;border-radius:12px;}
      #tgBotModal .custom-select .cs-option{font-size:12.5px;font-weight:600;}
      .tgb-head{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:15px 20px;border-bottom:1px solid var(--border);
        background:linear-gradient(120deg,rgba(34,158,217,.10),rgba(34,158,217,.03) 60%,transparent)}
      .tgb-head-left{display:flex;align-items:center;gap:12px;min-width:0}
      .tgb-ico{width:44px;height:44px;border-radius:14px;flex-shrink:0;color:#fff;display:inline-flex;align-items:center;justify-content:center;
        background:linear-gradient(135deg,#229ED9,#1a7ab0);box-shadow:0 8px 20px rgba(34,158,217,.3)}
      .tgb-body{padding:18px 20px}
      .tgb-step{padding:14px;border-radius:14px;background:var(--surface-alt);border:1px solid var(--border);margin-bottom:12px}
      .tgb-step-num{display:inline-flex;align-items:center;justify-content:center;width:24px;height:24px;border-radius:50%;
        background:linear-gradient(135deg,#229ED9,#1a7ab0);color:#fff;font-size:12px;font-weight:800;margin-right:8px;flex-shrink:0}
      .tgb-step-title{font-size:13px;font-weight:800;color:var(--text);display:flex;align-items:center;gap:6px;margin-bottom:6px}
      .tgb-step-text{font-size:12.5px;color:var(--text-muted);line-height:1.5}
      .tgb-link-box{margin-top:10px;padding:10px 12px;border-radius:11px;background:var(--surface);border:1px dashed rgba(34,158,217,.4);
        display:flex;align-items:center;gap:8px;font-size:12.5px;font-weight:700;color:#229ED9;cursor:pointer;word-break:break-all}
      .tgb-link-box:hover{background:rgba(34,158,217,.06)}
      .tgb-status{display:inline-flex;align-items:center;gap:6px;padding:3px 10px;border-radius:999px;font-size:11px;font-weight:800}
      .tgb-status.ok{background:rgba(16,185,129,.13);color:#059669}
      .tgb-status.off{background:var(--surface-alt);color:var(--text-muted);border:1px solid var(--border)}
      .tgb-prefs{display:flex;flex-direction:column;gap:7px;margin-top:10px}
      .tgb-pref-row{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:9px 11px;border-radius:11px;
        background:var(--surface);border:1px solid var(--border)}
      .tgb-pref-left{display:flex;align-items:center;gap:10px;min-width:0}
      .tgb-pref-ico{width:28px;height:28px;border-radius:9px;flex-shrink:0;display:inline-flex;align-items:center;justify-content:center;
        background:rgba(34,158,217,.1);color:#229ED9}
      .tgb-pref-name{font-size:12.5px;font-weight:700;color:var(--text)}
      .tgb-pref-desc{font-size:10.5px;color:var(--text-muted);margin-top:1px}
      .tgb-foot{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;padding:12px 20px;border-top:1px solid var(--border)}
      .tgb-test-btn{display:inline-flex;align-items:center;gap:6px;height:34px;padding:0 13px;border-radius:11px;border:1px solid rgba(34,158,217,.35);
        background:var(--surface);color:var(--text);font-family:inherit;font-size:12px;font-weight:700;cursor:pointer}
      .tgb-test-btn:hover{border-color:#229ED9;color:#229ED9}
    `;
    document.head.appendChild(st);
  }

  function getBotUsername() {
    // Задаётся админом при деплое Worker, можно хранить в appState.meta
    const st = getState();
    return (st.meta && st.meta.telegramBotUsername) ? st.meta.telegramBotUsername : "MyTutorsHelperBot";
  }

  function getStartLink() {
    const me = getMe();
    if (!me) return "";
    const bot = getBotUsername();
    // токен привязки = userId, бот сопоставит его с Telegram chat_id
    const token = btoa(String(me.id) + ":" + String(me.role || "")).replace(/=+$/, "");
    return `https://t.me/${bot}?start=${token}`;
  }

  function getUserTelegramChatId() {
    const me = getMe();
    if (!me) return null;
    const st = getState();
    const u = (st.users || []).find(x => x.id === me.id);
    return (u && u.telegramChatId) ? String(u.telegramChatId) : null;
  }

  window.openTelegramBotSettingsModal = function () {
    const me = getMe();
    if (!me) return;
    ensureBotStyles();
    const settings = loadBotSettings();
    _botSettings = settings;
    let modal = document.getElementById("tgBotModal");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "tgBotModal";
      modal.className = "modal-backdrop hidden";
      modal.addEventListener("click", e => { if (e.target === modal) modal.classList.add("hidden"); });
      document.body.appendChild(modal);
    }
    const linked = getUserTelegramChatId();
    const startLink = getStartLink();
        const hourOptions = [6, 7, 8, 9, 10, 11, 12].map(h => ({
      value: String(h),
      label: `${String(h).padStart(2, "0")}:00`
    }));

    const prefRow = (key, icon, nameRu, nameOz, descRu, descOz) => `
      <div class="tgb-pref-row">
        <span class="tgb-pref-left">
          <span class="tgb-pref-ico">${icon}</span>
          <span style="min-width:0;">
            <span class="tgb-pref-name">${esc(tr(nameRu, nameOz))}</span>
            <span class="tgb-pref-desc" style="display:block;">${esc(tr(descRu, descOz))}</span>
          </span>
        </span>
        <button type="button" class="tgb-test-btn" data-tgb-pref="${esc(key)}" style="height:28px;padding:0 10px;">
          ${settings[key] ? esc(tr("Вкл", "Yoq")) : esc(tr("Выкл", "Öç"))}
        </button>
      </div>
    `;

    modal.innerHTML = `
      <div class="modal-box" onclick="event.stopPropagation()">
        <div class="tgb-head">
          <div class="tgb-head-left">
            <span class="tgb-ico">${TG_IC.bot}</span>
            <div>
              <div style="font-size:16px;font-weight:800;color:var(--text);display:flex;align-items:center;gap:8px;">
                ${tr("Telegram-бот портала", "Portal Telegram-bot")}
                <span class="tgb-status ${linked ? "ok" : "off"}">${linked ? tr("подключён", "ulangan") : tr("не подключён", "ulanmagan")}</span>
              </div>
              <div style="font-size:12px;color:var(--text-muted);margin-top:2px;">${tr("Бот сам напоминает, уведомляет и принимает быстрые команды", "Bot özi eslatadi, bildiradi va tezkor buyruqlarni qabul qiladi")}</div>
            </div>
          </div>
          <button type="button" class="icon-circle-btn sm" onclick="document.getElementById('tgBotModal').classList.add('hidden')">×</button>
        </div>
        <div class="tgb-body">
          <div class="tgb-step">
            <div class="tgb-step-title"><span class="tgb-step-num">1</span>${tr("Привязать Telegram-аккаунт", "Telegram akkauntni ulaş")}</div>
            <div class="tgb-step-text">
              ${linked
                ? tr("Ваш Telegram уже привязан. Бот отправляет уведомления на ваш аккаунт.", "Sizning Telegram allaqaçon ulangan. Bot bildirişnomalarni akkauntingizga yuboradi.")
                : tr("Нажмите кнопку — откроется бот в Telegram. Нажмите «Start», и бот запомнит ваш аккаунт.", "Tugmani bosing — Telegram da bot oçiladi. «Start» ni bosing, bot akkauntingizni eslab qoladi.")}
            </div>
            <a class="tgb-link-box" href="${esc(startLink)}" target="_blank" rel="noopener noreferrer" onclick="window.markTgBotLinkClicked && window.markTgBotLinkClicked()">
              ${TG_IC.link}<span>${esc(startLink.replace("https://", ""))}</span>
            </a>
            ${linked ? `<button type="button" class="tgb-test-btn" style="margin-top:8px;" id="tgbTestMsgBtn">${TG_IC.bolt}<span>${tr("Отправить тестовое сообщение", "Sinov xabar yuboriş")}</span></button>` : ""}
          </div>

          <div class="tgb-step">
            <div class="tgb-step-title"><span class="tgb-step-num">2</span>${tr("Настроить уведомления", "Bildirişnomalarni sozlaş")}</div>
            <div class="tgb-step-text">${tr("Выберите, о чём бот будет уведомлять Вас в Telegram.", "Bot Sizga qaysi hodisalar haqida Telegram da bildirişi kerakligini tanlang.")}</div>
            <div class="tgb-prefs">
              ${prefRow("morningDigest", TG_IC.sun,
                "Утренний дайджест", "Ertalabgi dayjest",
                "Сводка дня в " + settings.digestHour + ":00: просрочки, ДР, новые посты",
                settings.digestHour + ":00 da kunlik svodka: muddati ötganlar, TK, yangi postlar")}
              ${prefRow("criticalAlerts", TG_IC.bolt,
                "Критические события", "Kritik hodisalar",
                "Конфликт в комнате, истёк дедлайн, снятие с мониторинга",
                "Xonada mojaro, muddatlar tugaşi, monitoringdan oliş")}
              ${prefRow("birthdays", TG_IC.gift,
                "Дни рождения студентов", "Talabalar tuğilgan kunlari",
                "Напоминание за день до дня рождения",
                "Tuğilgan kundan bir kun oldin eslatma")}
              ${prefRow("taskReminders", TG_IC.check,
                "Напоминания о заданиях", "Vazifalar eslatmalari",
                "За день до дедлайна и в день дедлайна",
                "Muddatdan bir kun oldin va muddat kuni")}
              ${prefRow("overdues", TG_IC.home,
                "Просроченные обходы", "Muddati ötgan obxodlar",
                "Раз в день: комнаты и квартиры без проверки >30 дней",
                "Kuniga bir marta: >30 kun tekşirilmagan TTJdagi xonalar va xonadonlar")}
            </div>
                        <div style="margin-top:12px;display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
              <label style="font-size:12px;font-weight:700;color:var(--text);">${tr("Час дайджеста:", "Dayjest vaqti:")}</label>
              <div class="custom-select" id="tgbDigestHourWrap" style="min-width:118px;flex:0 0 auto;"></div>
            </div>
          </div>

          <div class="tgb-step">
            <div class="tgb-step-title"><span class="tgb-step-num">3</span>${tr("Быстрые команды в боте", "Botdagi tezkor buyruqlar")}</div>
            <div class="tgb-step-text">
                          <div style="font-family:monospace;font-size:11.5px;line-height:1.9;color:var(--text);">
              ${(isOz()
                ? [
                    ["/obxod 304", "304-xona obxod şaklini oçiş"],
                    ["/post", "yangi post yaratiş"],
                    ["/yöqlama 12-23", "guruh yöqlamasi"],
                    ["/dayjest", "hozir svodkani oliş"],
                    ["/status", "muddati ötganlar va vazifalarim"],
                    ["/lang", "tilni özgartiriş"],
                    ["/ajratiş", "akkauntni BOTdan ajratiş"]
                  ]
                : [
                    ["/обход 304", "открыть форму обхода комнаты 304"],
                    ["/пост", "черновик нового поста"],
                    ["/перекличка 12-23", "запустить перекличку группы"],
                    ["/дайджест", "получить сводку сейчас"],
                    ["/статус", "мои просрочки и задания"],
                    ["/lang", "сменить язык"],
                    ["/отвязать", "отвязать аккаунт"]
                  ]
              ).map(([cm, ds]) => `<code>${cm}</code> — ${esc(tr(ds, ds))}`).join("<br>")}
            </div>
            </div>
          </div>
        </div>
        <div class="tgb-foot">
          <span class="st-meta">${tr("Настройки сохраняются локально для вашего профиля.", "Sozlamalar profilingiz uçun mahalliy saqlanadi.")}</span>
          <button type="button" class="btn-orange" onclick="document.getElementById('tgBotModal').classList.add('hidden')">${tr("Готово", "Tayyor")}</button>
        </div>
      </div>
    `;
    modal.classList.remove("hidden");

    // Обработчики
    modal.querySelectorAll("[data-tgb-pref]").forEach(btn => {
      btn.onclick = () => {
        const key = btn.getAttribute("data-tgb-pref");
        _botSettings[key] = !_botSettings[key];
        saveBotSettings(_botSettings);
        btn.textContent = _botSettings[key] ? tr("Вкл", "Yoq") : tr("Выкл", "Öç");
        sound("tap");
      };
    });
        const digestDescEl = modal.querySelector('[data-tgb-pref="morningDigest"]')
      ?.closest(".tgb-pref-row")?.querySelector(".tgb-pref-desc");
    if (digestDescEl) digestDescEl.id = "tgbDigestDesc";
    const setDigestHour = (h) => {
      _botSettings.digestHour = Number(h);
      saveBotSettings(_botSettings);
      const el = document.getElementById("tgbDigestDesc");
      if (el) el.textContent = isOz()
        ? `${String(h).padStart(2, "0")}:00 da kunlik svodka: muddati ötganlar, TK, yangi postlar`
        : `Сводка дня в ${String(h).padStart(2, "0")}:00: просрочки, ДР, новые посты`;
    };
        if (typeof renderCustomSelect === "function") {
      const renderDigestHourSelect = () => {
        renderCustomSelect("tgbDigestHourWrap", hourOptions, String(_botSettings.digestHour), (val) => {
          setDigestHour(val);
          renderDigestHourSelect(); // перерисовываем триггер с новым значением
          sound("tap");
        });
      };
      renderDigestHourSelect();
    } else {
      // страховка, если фирменный селект недоступен
      const wrap = document.getElementById("tgbDigestHourWrap");
      if (wrap) {
        wrap.innerHTML = `<select class="form-input" style="width:118px;height:34px;">${hourOptions.map(o =>
          `<option value="${o.value}" ${Number(o.value) === settings.digestHour ? "selected" : ""}>${o.label}</option>`).join("")}</select>`;
        wrap.querySelector("select").onchange = (e) => { setDigestHour(e.target.value); sound("tap"); };
      }
    }
    const testBtn = document.getElementById("tgbTestMsgBtn");
    if (testBtn) testBtn.onclick = () => {
      const me = getMe();
      enqueueBotEvent({
        kind: "test",
        userId: me.id,
        textRu: "Тестовое сообщение от портала MyTutors — бот работает!",
        textOz: "MyTutors portalidan sinov xabari — bot işlayapti!"
      });
      flushBotQueue();
      toast(tr("Тестовое сообщение отправлено в Telegram", "Sinov xabari Telegram ga yuborildi"));
      sound("save");
    };
  };

  window.markTgBotLinkClicked = function () {
    // после перехода по ссылке бот получит /start и запомнит chat_id
    toast(tr("Откройте бота и нажмите Start в Telegram", "Telegram da botni oçib, Start tugmasini bosing"));
  };

  // ---------- 3. ИСТОЧНИКИ ДАННЫХ ДЛЯ ДАЙДЖЕСТА ----------
  function collectOverdueHousing() {
    const st = getState();
    const students = scopedStudents();
    const now = Date.now(), day = 86400000, cut = now - 30 * day;
    const overdueDormRooms = new Map();
    students.filter(s => s.housingType === "dorm" && s.room).forEach(s => {
      const r = String(s.room).trim();
      if (!overdueDormRooms.has(r)) overdueDormRooms.set(r, []);
      overdueDormRooms.get(r).push(s);
    });
    const dormList = [];
    overdueDormRooms.forEach((residents, room) => {
      let last = 0;
      (st.dormLogs || []).filter(d => String(d.room || "").trim() === room)
        .forEach(d => dormEntriesOf(d).forEach(e => { const d2 = parseDay(e && e.date); if (d2) last = Math.max(last, d2.getTime()); }));
      if (!last || last < cut) {
        const days = last ? Math.floor((now - last) / day) : null;
        dormList.push({ room, residents, days });
      }
    });
    const rentList = [];
    (st.rentLogs || []).forEach(r => {
      const residents = (r.residents || []).filter(x => x && students.some(s => s.id === x.id));
      if (!residents.length) return;
      let last = 0;
      rentEntriesOf(r).forEach(e => { const d = parseDay(e && e.date); if (d) last = Math.max(last, d.getTime()); });
      if (!last || last < cut) {
        const days = last ? Math.floor((now - last) / day) : null;
        rentList.push({ address: r.address || tr("квартира", "xonadon"), residents, days });
      }
    });
    return { dormList, rentList };
  }

  function collectUpcomingBirthdays(within = 1) {
    const today = new Date();
    const students = scopedStudents();
    const res = [];
    students.forEach(s => {
      const bd = s.birthDate;
      if (!bd) return;
      const d = parseDay(bd);
      if (!d) return;
      const thisYear = new Date(today.getFullYear(), d.getMonth(), d.getDate(), 12);
      if (thisYear.getTime() < today.getTime()) thisYear.setFullYear(thisYear.getFullYear() + 1);
      const diff = daysBetween(today, thisYear);
      if (diff >= 0 && diff <= within) {
        res.push({ name: s.name, group: s.group || "", diff, date: bd });
      }
    });
    res.sort((a, b) => a.diff - b.diff);
    return res;
  }

  function collectMyOverdueTasks() {
    const me = getMe();
    if (!me) return [];
    const st = getState();
    const today = new Date(); today.setHours(0,0,0,0);
    return (st.tasks || []).filter(t =>
      t && t.status === "active" &&
      Array.isArray(t.assignees) && t.assignees.includes(me.id) &&
      t.deadline && parseDay(t.deadline) && parseDay(t.deadline).getTime() < today.getTime()
    );
  }

  function collectRecentPosts(days = 7) {
    const st = getState();
    const cut = Date.now() - days * 86400000;
    return (st.tgPosts || []).filter(p => {
      const d = parseDay(p && p.date);
      return d && d.getTime() >= cut;
    });
  }

  // ---------- 4. ГЕНЕРАЦИЯ СОБЫТИЙ (ХУКИ) ----------
  function emitCriticalEvent(kind, payload) {
    const me = getMe();
    if (!me) return;
    const s = loadBotSettings();
    if (!s.enabled || !s.criticalAlerts) return;
    enqueueBotEvent({ kind: "critical_" + kind, userId: me.id, ...payload });
    flushBotQueue();
  }

  // Хук на запись в дневник ТТЖ с конфликтом
  function wrapDormConflictDetection() {
    const fns = ["saveDormLog", "addDormQuickEntry"];
    fns.forEach(fnName => {
      const orig = window[fnName];
      if (typeof orig !== "function" || orig.__tgbWrapped) return;
      const w = function () {
        const res = orig.apply(this, arguments);
        try {
          const rec = arguments[0];
          const entry = (rec && rec.entries && rec.entries[rec.entries.length - 1]) || {};
          const cat = String(entry.category || "").toLowerCase();
          if (/конфликт|mojaro|проблем|muammo/i.test(cat)) {
            emitCriticalEvent("dorm_conflict", {
              room: rec.room || "",
              textRu: `Конфликт в комнате №${rec.room}. Требуется внимание.`,
              textOz: `№${rec.room} xonada mojaro. E’tibor kerak.`,
              deepLink: `diaries:dorm:${rec.id}`
            });
          }
        } catch (_) {}
        return res;
      };
      w.__tgbWrapped = true;
      window[fnName] = w;
    });
  }

  // Хук на снятие с мониторинга — позитивное событие
  function wrapMonitoringResolution() {
    const fns = ["addMonitoringEntry"];
    fns.forEach(fnName => {
      const orig = window[fnName];
      if (typeof orig !== "function" || orig.__tgbWrappedRes) return;
      const w = function () {
        const rec = (getState().monitoring || []).find(m => m.id === arguments[0]);
        const wasActive = rec && rec.status === "active";
        const res = orig.apply(this, arguments);
        try {
          const posInput = document.getElementById("posCheck_" + arguments[0]);
          if (wasActive && posInput && posInput.checked) {
            const s = loadBotSettings();
            if (s.enabled && s.criticalAlerts && rec) {
              const student = (getState().students || []).find(x => x.id === rec.studentId);
              enqueueBotEvent({
                kind: "resolved", userId: getMe().id,
                textRu: `Студент ${student ? student.name : ""} снят с мониторинга — положительный исход.`,
                textOz: `${student ? student.name : ""} monitoringdan olindi — ijobiy natija.`,
                deepLink: `student:${rec.studentId}`
              });
              flushBotQueue();
            }
          }
        } catch (_) {}
        return res;
      };
      w.__tgbWrappedRes = true;
      window[fnName] = w;
    });
  }

  // Хук на назначение задания — уведомить исполнителей
    // Хук на создание задания — уведомить исполнителей через бота
  function wrapTaskCreation() {
    const orig = window.saveNewTask;
    if (typeof orig !== "function" || orig.__tgbWrappedTask) return;
    const w = function () {
      const beforeTopId = (getState().tasks || [])[0] ? getState().tasks[0].id : "";
      const res = orig.apply(this, arguments);
      try {
        const me = getMe();
        const st = getState();
        const top = (st.tasks || [])[0];
        // Новая задача добавляется через unshift — если id первой изменился, это она
        if (me && top && top.id !== beforeTopId && top.authorId === me.id) {
          (top.assignees || []).forEach(uid => {
            if (uid === me.id) return;
            enqueueBotEvent({
              kind: "task_assigned", targetUserId: uid, authorId: me.id,
              taskId: top.id, title: top.title, deadline: top.deadline || "",
              textRu: `📌 ${me.name} назначил(а) вам задание: «${top.title}»${top.deadline ? " — дедлайн " + String(top.deadline).replace("T", " ") : ""}`,
              textOz: `📌 ${me.name} sizga vazifa biriktirdi: «${top.title}»${top.deadline ? " — muddat " + String(top.deadline).replace("T", " ") : ""}`,
              deepLink: `tasks:${top.id}`
            });
          });
          flushBotQueue();
        }
      } catch (_) {}
      return res;
    };
    w.__tgbWrappedTask = true;
    window.saveNewTask = w;
  }

  // ---------- 5. УТРЕННИЙ ДАЙДЖЕСТ ----------
  function shouldSendDigestNow() {
    const me = getMe();
    if (!me) return false;
    const s = loadBotSettings();
    if (!s.enabled || !s.morningDigest) return false;
    const now = new Date();
    if (now.getHours() !== s.digestHour) return false;
    try {
      const last = localStorage.getItem(BOT_LAST_DIGEST_KEY + "_" + me.id);
      if (last === isoToday()) return false;
    } catch (_) {}
    return true;
  }
  function buildDigestText() {
    const me = getMe();
    const isOzLang = isOz();
    const overdue = collectOverdueHousing();
    const bdays = collectUpcomingBirthdays(1);
    const tasks = collectMyOverdueTasks();
    const posts = collectRecentPosts(7);

    const lines = [];
    lines.push(isOzLang
      ? `Salom, ${me.name}! Bugungi svodka:`
      : `Привет, ${me.name}! Сводка дня:`);
    lines.push("");

    if (overdue.dormList.length + overdue.rentList.length > 0) {
      lines.push(isOzLang ? "🏠 Muddati ötgan obxodlar:" : "🏠 Просроченные обходы:");
      overdue.dormList.slice(0, 5).forEach(o => {
        const daysLbl = o.days === null
          ? (isOzLang ? "tekşirilmagan" : "не проверялось")
          : (isOzLang ? `${o.days} kun oldin` : `${o.days} дн. назад`);
        lines.push(`  • ${isOzLang ? "TTJ №" : "ТТЖ №"}${o.room} — ${daysLbl}`);
      });
      overdue.rentList.slice(0, 3).forEach(o => {
        const daysLbl = o.days === null
          ? (isOzLang ? "tekşirilmagan" : "не проверялось")
          : (isOzLang ? `${o.days} kun oldin` : `${o.days} дн. назад`);
        lines.push(`  • ${esc(o.address)} — ${daysLbl}`);
      });
      lines.push("");
    }

    if (bdays.length) {
      lines.push(isOzLang ? "🎂 Tuğilgan kunlar:" : "🎂 Дни рождения:");
      bdays.slice(0, 5).forEach(b => {
        lines.push(`  • ${esc(b.name)} (${esc(b.group)}) — ${b.diff === 0 ? (isOzLang ? "bugun!" : "сегодня!") : (isOzLang ? `${b.diff} kundan söng` : `через ${b.diff} дн.`)}`);
      });
      lines.push("");
    }

    if (tasks.length) {
      lines.push(isOzLang ? "⏰ Muddati ötgan vazifalar:" : "⏰ Просроченные задания:");
      tasks.slice(0, 5).forEach(t => {
        lines.push(`  • ${esc(t.title)} — ${esc(t.deadline || "—")}`);
      });
      lines.push("");
    }

    if (posts.length) {
      lines.push(isOzLang ? `📢 Hafta davomida ${posts.length} ta Telegram post` : `📢 ${posts.length} постов Telegram за неделю`);
    }

    lines.push("");
    lines.push(isOzLang
      ? "Batafsil — portalda. /status buyrug‘i bilan batafsil."
      : "Подробности — в портале. Команда /status для деталей.");

    return lines.join("\n");
  }

  function trySendMorningDigest() {
    if (!shouldSendDigestNow()) return;
    const me = getMe();
    const text = buildDigestText();
    enqueueBotEvent({
      kind: "digest",
      userId: me.id,
      textRu: text,
      textOz: text,
      deepLink: "dashboard"
    });
    flushBotQueue();
    try { localStorage.setItem(BOT_LAST_DIGEST_KEY + "_" + me.id, isoToday()); } catch (_) {}
  }

  // ---------- 6. DEEP-LINK ИЗ БОТА В ПОРТАЛ ----------
  function handleBotDeepLink() {
    const params = new URLSearchParams(location.search);
    const cmd = params.get("cmd");
    const arg = params.get("arg");
    if (!cmd) return;
    try { history.replaceState({}, "", location.origin + location.pathname); } catch (_) {}
    setTimeout(() => {
      if (cmd === "dashboard" && typeof switchTab === "function") switchTab("dashboard");
      else if (cmd === "dorm" && typeof switchTab === "function") {
        switchTab("diaries");
        if (typeof activeDiarySubtab !== "undefined") activeDiarySubtab = "dorm";
        if (arg && typeof openDormLogModal === "function") setTimeout(() => openDormLogModal(arg), 300);
      }
      else if (cmd === "tasks" && typeof switchTab === "function") {
        switchTab("calendar");
        if (arg && typeof activeChatTabId !== "undefined") {
          activeChatTabId = "tasks";
          if (typeof activeTaskDiscussionId !== "undefined") activeTaskDiscussionId = arg;
          if (typeof toggleChatDrawer === "function") toggleChatDrawer(true);
        }
      }
      else if (cmd === "student" && typeof openStudentModal === "function") {
        openStudentModal(arg);
      }
      else if (cmd === "rollcall" && typeof openAttendanceRollCallModal === "function") {
        openAttendanceRollCallModal(arg);
      }
      else if (cmd === "newpost" && typeof switchTab === "function") {
        switchTab("telegram");
      }
    }, 400);
  }

  // ---------- 7. ПУНКТ «TELEGRAM-БОТ» В МЕНЮ ПРОФИЛЯ ----------
  // Меню портала строится динамически вокруг кнопки «Редактировать профиль и CV»,
  // поэтому ищем её эвристиками (как portal-atmosphere / portal-ops-tools), а не по id.
  function isProfileEditBtn(el) {
    if (!el || el.classList.contains("tgb-profile-menu-item")) return false;
    const txt = String(el.textContent || "").trim();
    const oc = String(el.getAttribute("onclick") || "");
    if (/cv/i.test(txt) && /профил|profil/i.test(txt)) return true;
    if (/openProfile|editProfile|openMyProfile|openProfileModal/i.test(oc)) return true;
    return false;
  }
  function isProfileLogoutBtn(el) {
    if (!el || el.classList.contains("tgb-profile-menu-item")) return false;
    const oc = String(el.getAttribute("onclick") || "");
    const txt = String(el.textContent || "").trim();
    if (/logout/i.test(oc)) return true;
    if (/выйти|chiqish|çiqish/i.test(txt)) return true;
    return false;
  }
  function injectBotButtonInProfileMenu() {
    if (!getMe()) return;
    const scope = document.querySelector("header.topbar") || document.getElementById("appShell") || document.body;
    const editBtn = Array.from(scope.querySelectorAll("button, a, [role='button']")).find(isProfileEditBtn);
    if (!editBtn || !editBtn.parentElement) return;
    const parent = editBtn.parentElement;
    if (parent.querySelector("#tgbMenuBtn")) return;
    const logoutBtn = Array.from(parent.querySelectorAll("button, a, [role='button']")).find(isProfileLogoutBtn);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.id = "tgbMenuBtn";
    btn.className = String(editBtn.className || "") + " tgb-profile-menu-item";
    btn.style.cssText = "display:flex;align-items:center;gap:8px;text-align:left;";
    btn.innerHTML = `${TG_IC.bot}<span>${tr("Telegram-бот", "Telegram-bot")}</span>`;
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      try { document.body.click(); } catch (_) {}
      setTimeout(() => window.openTelegramBotSettingsModal(), 30);
    });
    if (logoutBtn && logoutBtn.parentElement === parent) parent.insertBefore(btn, logoutBtn);
    else parent.appendChild(btn);
  }

  // ---------- 8. КОМАНДА В ПАЛИТРЕ (Ctrl+K) ----------
  const origGsCmd = window.renderGlobalSearchResults;
  if (typeof origGsCmd === "function" && !origGsCmd.__tgbCmdWrapped) {
    const w = function (q) {
      const s = String(q || "").trim().toLowerCase();
      const box = document.getElementById("globalSearchResults");
      if (box && (s.startsWith("/бот") || s.startsWith("/bot") || s.startsWith("/telegram") || s.startsWith("/телеграм"))) {
        box.innerHTML = `<div class="gs-group-title">${tr("Telegram-бот", "Telegram-bot")}</div>
          <div class="gs-item" onclick="closeModal('globalSearchModal'); window.openTelegramBotSettingsModal();">
            <div><div class="gs-item-title">${tr("Открыть настройки бота", "Bot sozlamalarini oçiş")}</div>
            <div class="gs-item-sub">${tr("Привязка, уведомления, язык, быстрые команды", "Ulash, bildirishnomalar, til, tezkor buyruqlar")}</div></div>
            <span class="badge-pill">${tr("Бот", "Bot")}</span>
          </div>`;
        return;
      }
      return origGsCmd.apply(this, arguments);
    };
    w.__tgbCmdWrapped = true;
    window.renderGlobalSearchResults = w;
  }

  // ---------- 9. ХУКИ И ИНИЦИАЛИЗАЦИЯ ----------
  function wrapForInject(fnName, after) {
    const orig = window[fnName];
    if (typeof orig !== "function" || orig.__tgbInjectWrapped) return;
    const w = function () {
      const res = orig.apply(this, arguments);
      try { after(); } catch (_) {}
      return res;
    };
    w.__tgbInjectWrapped = true;
    window[fnName] = w;
  }

  wrapForInject("renderAllViews", injectBotButtonInProfileMenu);
  wrapForInject("updateHeaderAndGreeting", injectBotButtonInProfileMenu);
  wrapForInject("renderProfileSection", injectBotButtonInProfileMenu);
  wrapForInject("setLanguage", injectBotButtonInProfileMenu);

  // Меню может перестраиваться при каждом открытии — реинжект по клику в шапке
  document.addEventListener("click", (e) => {
    if (e.target && e.target.closest && e.target.closest("header.topbar, .topbar, #appShell header")) {
      setTimeout(injectBotButtonInProfileMenu, 30);
      setTimeout(injectBotButtonInProfileMenu, 260);
    }
  }, true);

  if (typeof MutationObserver !== "undefined") {
    let t = null;
    const obs = new MutationObserver(() => {
      if (t) return;
      t = setTimeout(() => { t = null; injectBotButtonInProfileMenu(); }, 220);
    });
    obs.observe(document.body, { childList: true, subtree: true });
  }

  ensureBotStyles();
  wrapDormConflictDetection();
  wrapMonitoringResolution();
  wrapTaskCreation();
  if (getMe()) {
    injectBotButtonInProfileMenu();
    startDigestChecker();
    handleBotDeepLink();
    flushBotQueue();
  }
})();
