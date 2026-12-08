// ==================== AUTH GUARD v3 (js/auth-guard.js) ====================
// Единственный скрипт в index.html. Сам подключает все модули портала.
// ПЕТЛЯ ИСКЛЮЧЕНА: guard НИКОГДА не редиректит на /auth/, если в localStorage
// есть живой токен сессии (под ключом, который использует app.js).
// Ключ сессии обнаруживается автоматически из исходника app.js и кэшируется.
(function initAuthGuard() {
  if (window.__authGuardLoaded) return;
  window.__authGuardLoaded = true;

  var KEYMAP_CACHE = "mytutors_auth_keys_map_v1";
  var FALLBACK_TOKEN_KEYS = [
    "mytutors_uz_session_token_v1",
    "mytutors_session_token_v1",
    "session_token",
    "mytutors_token_v1"
  ];
  var AUTH_URL = location.origin + "/auth/";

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


  // ---------- обнаружение настоящих ключей app.js ----------
  function readKeyMapCache() {
    try {
      var raw = JSON.parse(localStorage.getItem(KEYMAP_CACHE) || "null");
      if (raw && raw.ts && (Date.now() - raw.ts) < 24 * 3600 * 1000 && raw.token) return raw;
    } catch (_) {}
    return null;
  }
  function parseKeysFromSource(src) {
    var m = src.match(/(?:const|let|var)\s+SESSION_TOKEN_KEY\s*=\s*["'`]([^"'`]+)["'`]/);
    var c = src.match(/(?:const|let|var)\s+CHAT_KEY_STORAGE\s*=\s*["'`]([^"'`]+)["'`]/);
    var u = src.match(/(?:const|let|var)\s+SESSION_USER_KEY\s*=\s*["'`]([^"'`]+)["'`]/);
    if (!m) m = src.match(/["'`](mytutors[^"'`_]*_[a-z0-9_]*token[a-z0-9_]*|mytutors[a-z0-9_]*session[a-z0-9_]*|session_token[a-z0-9_]*)["'`]/i);
    return {
      token: m ? m[1] : "",
      chat: c ? c[1] : "",
      user: u ? u[1] : "",
      ts: Date.now()
    };
  }
  function discoverKeys(cb) {
    var cached = readKeyMapCache();
    if (cached) { cb(cached); return; }
    fetch("js/app.js", { cache: "force-cache" })
      .then(function (r) { return r.ok ? r.text() : ""; })
      .then(function (src) {
        var km = src ? parseKeysFromSource(src) : { token: "", chat: "", user: "", ts: Date.now() };
        if (km.token) { try { localStorage.setItem(KEYMAP_CACHE, JSON.stringify(km)); } catch (_) {} }
        cb(km);
      })
      .catch(function () { cb({ token: "", chat: "", user: "", ts: Date.now() }); });
  }
  function tokenKeyList(km) {
    var list = [];
    if (km && km.token) list.push(km.token);
    FALLBACK_TOKEN_KEYS.forEach(function (k) { if (list.indexOf(k) === -1) list.push(k); });
    return list;
  }
  function readToken(km) {
    var keys = tokenKeyList(km);
    for (var i = 0; i < keys.length; i++) {
      try {
        var v = localStorage.getItem(keys[i]);
        if (v) return { key: keys[i], value: v };
      } catch (_) {}
    }
    return null;
  }

  function goAuth(suffix) {
    location.replace(AUTH_URL + (suffix || ""));
  }

  discoverKeys(function (km) {
    var found = readToken(km);

    // 1) Токена нет вообще — единственная причина уходить на /auth/
    if (!found) { goAuth(); return; }

    // 2) Синхронизация: если app.js ждёт токен под своим ключом, а он лежит под fallback-ключом — копируем
    if (km.token && found.key !== km.token) {
      try { localStorage.setItem(km.token, found.value); } catch (_) {}
    }

    // 3) Splash и цепочка загрузки модулей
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
    function splashFail() {
      killSplash();
      var d = document.createElement("div");
      d.style.cssText = "position:fixed;inset:0;z-index:9999;display:flex;align-items:center;justify-content:center;background:#f2f3f6;font:700 14px/1.5 system-ui,sans-serif;color:#dc2626;text-align:center;padding:20px;";
      d.textContent = "Не удалось загрузить ядро портала. Обновите страницу.";
      document.body.appendChild(d);
    }

    function loadChain(i) {
      if (i >= SCRIPTS.length) {
        killSplash();
        installLogoutHook(km);
        return;
      }
      var sc = document.createElement("script");
      sc.src = SCRIPTS[i];
      sc.onload = function () { loadChain(i + 1); };
      sc.onerror = function () {
        if (SCRIPTS[i] === "js/app.js") { splashFail(); return; }
        loadChain(i + 1);
      };
      document.body.appendChild(sc);
    }

    // 4) Только перехват выхода: logout всегда уводит на /auth/ и чистит все ключи
      function installLogoutHook(km2) {
      var keys = tokenKeyList(km2);

      // ⚡ Подстраховка: если app.js по какой-то причине не скрыл authScreen,
      // пробуем форсировать восстановление сессии вручную.
      setTimeout(function () {
        var auth = document.getElementById("authScreen");
        var shell = document.getElementById("appShell");
        if (!auth || !shell || auth.classList.contains("hidden")) return;
        var token = null, savedId = null;
        try { token = localStorage.getItem("mytutors_uz_session_token_v1"); } catch (_) {}
        try { savedId = localStorage.getItem("mytutors_uz_session_user_v1"); } catch (_) {}
        if (token && savedId && typeof window.restoreSession === "function") {
          try { window.restoreSession(); } catch (_) {}
        }
      }, 1200);

      var poll = setInterval(function () {
        if (typeof window.logout === "function" && !window.logout.__agWrapped) {
          var orig = window.logout;
          var w = function () {
            var r = orig.apply(this, arguments);
            setTimeout(function () {
              keys.forEach(function (k) { try { localStorage.removeItem(k); } catch (_) {} });
              goAuth();
            }, 60);
            return r;
          };
          w.__agWrapped = true;
          window.logout = w;
          clearInterval(poll);
        }
      }, 300);
      setTimeout(function () { clearInterval(poll); }, 20000);
    }

    loadChain(0);
  });
})();
