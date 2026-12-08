// ==================== AUTH GUARD (js/auth-guard.js) ====================
// Подключается ПЕРВЫМ тегом <script> внутри <body> index.html ВМЕСТО статичного списка скриптов.
// Без валидного токена сессии боевые скрипты не загружаются и не выполняются,
// пользователь уходит на /auth/. После проверки токена модули грузятся цепочкой.
(function initAuthGuard() {
  if (window.__authGuardLoaded) return;
  window.__authGuardLoaded = true;

  var TOKEN_KEY = "mytutors_uz_session_token_v1";
  var ROOT = location.origin + "/";
  var AUTH_URL = ROOT + "auth/";

  // Порядок загрузки модулей портала (совпадает с прежним порядком в index.html)
  var SCRIPTS = [
  	"js/app.js",
	"js/enhancements.js",
	"js/portal-atmosphere.js",
	"js/holidays.js",
	"js/portal-ops-tools.js",
	"js/portal-twin-xray.js",
	"js/portal_new_features.js",
	"js/gsheets-auto-import.js",
	"js/execution-report-pro.js",
	"js/portal-care-lab.js",
	"js/semester-ribbon-pro.js",
	"js/dashboard-layout-pro.js",
	"js/portal-live-ops.js",
	"js/portal-data-studio.js"
  ];

  function goAuth(suffix) {
    location.replace(AUTH_URL + (suffix || ""));
  }

  var token = "";
  try { token = localStorage.getItem(TOKEN_KEY) || ""; } catch (_) {}
  if (!token) { goAuth(); return; }

  // Минималистичный splash на время загрузки модулей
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
      // app.js критичен, остальные модули — опциональны
      if (SCRIPTS[i] === "js/app.js") {
        killSplash();
        splashFail();
        return;
      }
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

  // Если приложение само решило, что сессия невалидна (показало встроенный экран входа) —
  // мгновенно уводим на независимую страницу входа.
  function installSessionWatchers() {
    var poll = setInterval(function () {
      var auth = document.getElementById("authScreen");
      if (auth) {
        clearInterval(poll);
        var check = function () {
          if (!auth.classList.contains("hidden")) goAuth("?expired=1");
        };
        check();
        if (typeof MutationObserver !== "undefined") {
          new MutationObserver(check).observe(auth, { attributes: true, attributeFilter: ["class"] });
        } else {
          setInterval(check, 500);
        }
      }
    }, 300);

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