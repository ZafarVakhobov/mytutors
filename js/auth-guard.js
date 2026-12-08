// ==================== AUTH GUARD v2 (js/auth-guard.js) ====================
// Умный страж: не редиректит на /auth/, если токен в localStorage присутствует —
// значит это штатное временное состояние app.js во время восстановления сессии.
(function initAuthGuard() {
  if (window.__authGuardLoaded) return;
  window.__authGuardLoaded = true;

  var TOKEN_KEY = "mytutors_uz_session_token_v1";
  var JUST_LOGGED_KEY = "mytutors_just_logged_in_v1";
  var ROOT = location.origin + "/";
  var AUTH_URL = ROOT + "auth/";

  var SCRIPTS = [
    "js/app.js",
    "js/enhancements.js",
    "js/portal-atmosphere.js",
    "js/holidays.js",
    "js/portal-ops-tools.js",
    "js/portal-twin-xray.js",
    "js/portal_new_features.js",
    "js/gsheets-auto-import.js",
    "js/portal-care-lab.js",
    "js/semester-ribbon-pro.js",
    "js/dashboard-layout-pro.js",
    "js/portal-live-ops.js",
    "js/portal-data-studio.js",
	"js/execution-report-pro.js"
  ];

  function getToken() {
    try { return localStorage.getItem(TOKEN_KEY) || ""; } catch (_) { return ""; }
  }

  function goAuth(suffix) {
    try { localStorage.removeItem(TOKEN_KEY); } catch (_) {}
    location.replace(AUTH_URL + (suffix || ""));
  }

  // 1. Если токена НЕТ — сразу на /auth/
  if (!getToken()) { goAuth(); return; }

  // 2. Минималистичный splash на время загрузки модулей
  var splash = document.createElement("div");
  splash.id = "authGuardSplash";
  splash.style.cssText = "position:fixed;inset:0;z-index:9999;display:flex;flex-direction:column;gap:14px;align-items:center;justify-content:center;background:var(--bg,#f2f3f6);font:700 13px/1.4 system-ui,sans-serif;color:#6b7280;";
  splash.innerHTML =
    '<span style="width:46px;height:46px;border-radius:13px;background:linear-gradient(135deg,#ff8a5c,#ff5a24);display:inline-flex;align-items:center;justify-content:center;color:#fff;box-shadow:0 8px 20px rgba(255,107,61,.35);">' +
    '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 9l-10 -4l-10 4l10 4l10 -4v6"/><path d="M6 10.6v5.4a6 3 0 0 0 12 0v-5.4"/></svg></span>' +
    '<span style="width:26px;height:26px;border-radius:50%;border:3px solid rgba(255,107,61,.25);border-top-color:#ff6b3d;animation:agspin .7s linear infinite;"></span>' +
    "<span>MyTutors…</span>" +
    '<style>@keyframes agspin{to{transform:rotate(360deg)}}</style>';
  (document.body || document.documentElement).appendChild(splash);

  function killSplash() {
    var s = document.getElementById("authGuardSplash");
    if (s) s.remove();
  }

  function loadChain(i) {
    if (i >= SCRIPTS.length) {
      killSplash();
      installSessionWatchers();
      return;
    }
    var sc = document.createElement("script");
    sc.src = SCRIPTS[i];
    sc.onload = function () { loadChain(i + 1); };
    sc.onerror = function () {
      if (SCRIPTS[i] === "js/app.js") { killSplash(); splashFail(); return; }
      loadChain(i + 1);
    };
    document.body.appendChild(sc);
  }

  function splashFail() {
    var d = document.createElement("div");
    d.style.cssText = "position:fixed;inset:0;z-index:9999;display:flex;align-items:center;justify-content:center;background:#f2f3f6;font:700 14px/1.5 system-ui,sans-serif;color:#dc2626;text-align:center;padding:20px;";
    d.textContent = "Не удалось загрузить ядро портала. Обновите страницу.";
    document.body.appendChild(d);
  }

  function installSessionWatchers() {
    // Флаг «только что вошёл через /auth/» — даём app.js 30 секунд на полное восстановление,
    // в течение которых НЕ редиректим даже при появлении #authScreen.
    var justLogged = false;
    try { justLogged = sessionStorage.getItem(JUST_LOGGED_KEY) === "1"; } catch (_) {}
    var graceUntil = justLogged ? (Date.now() + 30000) : 0;
    if (justLogged) {
      setTimeout(function () {
        try { sessionStorage.removeItem(JUST_LOGGED_KEY); } catch (_) {}
      }, 31000);
    }

    // Длительная задержка перед первой проверкой — app.js нужно время
    // на loadFromGoogleDrive() и синхронизацию чата.
    var startWatchAt = Date.now() + 8000;

    var poll = setInterval(function () {
      if (Date.now() < startWatchAt) return;
      var auth = document.getElementById("authScreen");
      if (!auth) return;

      var check = function () {
        // Если сейчас льготный период после логина — не трогаем
        if (Date.now() < graceUntil) return;
        // Если authScreen скрыт — всё в порядке
        if (auth.classList.contains("hidden")) return;
        // КЛЮЧЕВАЯ ПРОВЕРКА: если токен в localStorage ЕСТЬ — значит app.js
        // ещё восстанавливает сессию (loadFromGoogleDrive), НЕ редиректим.
        if (getToken()) return;
        // Токена нет + форма видима — реально протухшая сессия
        clearInterval(poll);
        goAuth("?expired=1");
      };

      check();
      if (typeof MutationObserver !== "undefined") {
        new MutationObserver(check).observe(auth, { attributes: true, attributeFilter: ["class"] });
      } else {
        setInterval(check, 700);
      }
      clearInterval(poll);
    }, 400);

    // Выход из профиля всегда возвращает на /auth/
    var pollLogout = setInterval(function () {
      if (typeof window.logout === "function" && !window.logout.__agWrapped) {
        var orig = window.logout;
        var w = function () {
          var r = orig.apply(this, arguments);
          setTimeout(function () { goAuth(); }, 60);
          return r;
        };
        w.__agWrapped = true;
        window.logout = w;
        clearInterval(pollLogout);
      }
    }, 300);
  }

  loadChain(0);
})();
