// ==================== MYTUTORS · FORUM (js/portal-forum.js) ====================
// Форум портала: ветки-обсуждения и ветки-задания (дублируются в чат-хаб задач).
// Хранилище: Google Drive (forum.json + ежедневные снапшоты), удаления — мягкие.
// Кнопка входа — слева от плашки профиля в шапке. Работает и без облака (локальный режим).
(function initPortalForum() {
  if (window.__pfLoaded) return;
  window.__pfLoaded = true;

  const ROOT_ID = "pfRoot";
  const STYLE_ID = "pfStyles";
  const LS_KEY = "mytutors_forum_local_v1_";
  const API_CACHE = "mytutors_auth_keys_map_v1";
  const Z = 1840;

  /* ---------------- helpers ---------------- */
  function me() { try { return typeof currentUser !== "undefined" ? currentUser : null; } catch (_) { return null; } }
  function st() { try { return (typeof appState !== "undefined" && appState) ? appState : {}; } catch (_) { return {}; } }
  function isOz() { try { return typeof currentLang !== "undefined" && currentLang === "oz"; } catch (_) { return false; } }
  function tr(ru, oz) {
    if (typeof window.t === "function") { try { return window.t(ru, oz); } catch (_) {} }
    return isOz() ? oz : ru;
  }
  function esc(s) { return String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function sound(k) { try { if (window.portalUiSounds) window.portalUiSounds.play(k || "tap"); } catch (_) {} }
  function toast(m) { try { if (typeof showToast === "function") showToast(m); } catch (_) {} }
  function uid(p) { return p + "_" + Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }
  function reduce() { try { return matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (_) { return false; } }
  function allUsers() { const u = st().users; return Array.isArray(u) ? u : []; }
  function userById(id) { return allUsers().find(u => u && u.id === id) || DB.users.find(u => u && u.id === id) || null; }
  function uname(id) { const u = userById(id); return u ? u.name : tr("Неизвестный", "Noma’lum"); }
  function uphoto(id) { const u = userById(id); return u && u.photo ? u.photo : ""; }
  function isAdmin() {
    const u = me(); if (!u) return false;
    return u.role === "admin" || u.partialAdmin === true ||
      /admin|rahbar|leadership|руковод/i.test(String(u.role || "") + " " + String(u.roleTitle || ""));
  }
  function initials(n) {
    const p = String(n || "").trim().split(/\s+/).filter(Boolean);
    return p.length ? (p[0][0] + (p[1] ? p[1][0] : "")).toUpperCase() : "?";
  }
  function dayDiff(iso) {
    const m = String(iso || "").match(/^(\d{4})-(\d{2})-(\d{2})/);
    if (!m) return null;
    const a = new Date(+m[1], +m[2] - 1, +m[3], 12), b = new Date(); b.setHours(12, 0, 0, 0);
    return Math.round((a - b) / 86400000);
  }
  function ago(ts) {
    const d = Math.max(0, Date.now() - Number(ts || 0));
    const m = Math.floor(d / 60000), h = Math.floor(m / 60), dd = Math.floor(h / 24);
    if (m < 1) return tr("только что", "hozirgina");
    if (m < 60) return tr(`${m} мин назад`, `${m} daqiqa oldin`);
    if (h < 24) return tr(`${h} ч назад`, `${h} soat oldin`);
    if (dd < 7) return tr(`${dd} дн назад`, `${dd} kun oldin`);
    const t = new Date(Number(ts));
    return `${String(t.getDate()).padStart(2, "0")}.${String(t.getMonth() + 1).padStart(2, "0")}.${t.getFullYear()}`;
  }
  function fmtDate(iso) { const m = String(iso || "").match(/^(\d{4})-(\d{2})-(\d{2})/); return m ? `${m[3]}.${m[2]}.${m[1]}` : "—"; }

  const CATS = [
    { id: "general", ru: "Общий", oz: "Umumiy", c: "#ff6b3d", i: "chat" },
    { id: "study", ru: "Учёба", oz: "Öquv", c: "#2563eb", i: "book" },
    { id: "dorm", ru: "Общежитие", oz: "Yotoqxona", c: "#0ea5e9", i: "home" },
    { id: "rent", ru: "Аренда", oz: "Ijara", c: "#f59e0b", i: "key" },
    { id: "events", ru: "Мероприятия", oz: "Tadbirlar", c: "#ec4899", i: "star" },
    { id: "tasks", ru: "Задания", oz: "Vazifalar", c: "#7c3aed", i: "check" },
    { id: "ideas", ru: "Идеи", oz: "Ğoyalar", c: "#10b981", i: "bulb" },
    { id: "help", ru: "Помощь", oz: "Yordam", c: "#ef4444", i: "life" }
  ];
  function cat(id) { return CATS.find(c => c.id === id) || CATS[0]; }
  function catName(id) { const c = cat(id); return tr(c.ru, c.oz); }

  const IC = {
    forum: `<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5h13a2 2 0 0 1 2 2v6a2 2 0 0 1 -2 2h-6l-4 3v-3h-3a2 2 0 0 1 -2 -2v-6a2 2 0 0 1 2 -2z"/><path d="M8 9h7"/><path d="M8 12h4"/></svg>`,
    chat: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M8 9h8"/><path d="M8 13h6"/><path d="M18 4a3 3 0 0 1 3 3v8a3 3 0 0 1 -3 3h-5l-5 3v-3h-2a3 3 0 0 1 -3 -3v-8a3 3 0 0 1 3 -3z"/></svg>`,
    book: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M3 19a9 9 0 0 1 9 0a9 9 0 0 1 9 0"/><path d="M3 6a9 9 0 0 1 9 0a9 9 0 0 1 9 0"/><path d="M3 6v13"/><path d="M12 6v13"/><path d="M21 6v13"/></svg>`,
    home: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l-2 0l9 -9l9 9l-2 0"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-7"/><path d="M9 21v-6h6v6"/></svg>`,
    key: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M16.555 3.843l3.602 3.602a2.877 2.877 0 0 1 0 4.069l-2.643 2.643a2.877 2.877 0 0 1 -4.069 0l-.301 -.301l-6.558 6.558a2 2 0 0 1 -1.239 .578l-.175 .008h-1.172a1 1 0 0 1 -.993 -.883l-.007 -.117v-1.172a2 2 0 0 1 .467 -1.284l.119 -.13l.414 -.414h2v-2h2v-2l2.144 -2.144l-.301 -.301a2.877 2.877 0 0 1 0 -4.069l2.643 -2.643a2.877 2.877 0 0 1 4.069 0z"/><path d="M15 9h.01"/></svg>`,
    star: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 17.75l-6.172 3.245l1.179 -6.873l-5 -4.867l6.9 -1l3.086 -6.253l3.086 6.253l6.9 1l-5 4.867l1.179 6.873z"/></svg>`,
    check: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5h-2a2 2 0 0 0 -2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-12a2 2 0 0 0 -2 -2h-2"/><path d="M9 3m0 2a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2v0a2 2 0 0 1 -2 2h-2a2 2 0 0 1 -2 -2z"/><path d="M9 14l2 2l4 -4"/></svg>`,
    bulb: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6"/><path d="M10 21h4"/><path d="M12 3a6 6 0 0 1 4 10.5c-.6 .5 -1 1.2 -1 2v.5h-6v-.5c0 -.8 -.4 -1.5 -1 -2a6 6 0 0 1 4 -10.5z"/></svg>`,
    life: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0"/><path d="M12 12m-4 0a4 4 0 1 0 8 0a4 4 0 1 0 -8 0"/><path d="M15 15l3.35 3.35"/><path d="M9 15l-3.35 3.35"/><path d="M5.65 5.65l3.35 3.35"/><path d="M18.35 5.65l-3.35 3.35"/></svg>`,
    close: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"><path d="M18 6l-12 12"/><path d="M6 6l12 12"/></svg>`,
    search: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"><path d="M10 10m-7 0a7 7 0 1 0 14 0a7 7 0 1 0 -14 0"/><path d="M21 21l-6 -6"/></svg>`,
    plus: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M12 5v14"/><path d="M5 12h14"/></svg>`,
    back: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6l-6 6l6 6"/></svg>`,
    pin: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M15 4.5l-4 4l-4 1.5l-1.5 1.5l7 7l1.5 -1.5l1.5 -4l4 -4"/><path d="M9 15l-4.5 4.5"/><path d="M14.5 4l5.5 5.5"/></svg>`,
    lock: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M5 13a2 2 0 0 1 2 -2h10a2 2 0 0 1 2 2v6a2 2 0 0 1 -2 2h-10a2 2 0 0 1 -2 -2z"/><path d="M11 16a1 1 0 1 0 2 0a1 1 0 0 0 -2 0"/><path d="M8 11v-4a4 4 0 1 1 8 0v4"/></svg>`,
    unlock: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M5 13a2 2 0 0 1 2 -2h10a2 2 0 0 1 2 2v6a2 2 0 0 1 -2 2h-10a2 2 0 0 1 -2 -2z"/><path d="M11 16a1 1 0 1 0 2 0a1 1 0 0 0 -2 0"/><path d="M8 11v-5a4 4 0 0 1 8 0"/></svg>`,
    heart: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M19.5 12.572l-7.5 7.428l-7.5 -7.428a5 5 0 1 1 7.5 -6.566a5 5 0 1 1 7.5 6.572"/></svg>`,
    reply: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M9 14l-4 -4l4 -4"/><path d="M5 10h11a4 4 0 1 1 0 8h-1"/></svg>`,
    edit: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M7 7h-1a2 2 0 0 0 -2 2v9a2 2 0 0 0 2 2h9a2 2 0 0 0 2 -2v-1"/><path d="M20.385 6.585a2.1 2.1 0 0 0 -2.97 -2.97l-8.415 8.385v3h3z"/><path d="M16 5l3 3"/></svg>`,
    trash: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2 -2l1 -12"/><path d="M9 7v-3a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v3"/></svg>`,
    award: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 9m-6 0a6 6 0 1 0 12 0a6 6 0 1 0 -12 0"/><path d="M12 15l3.4 5.89l1.598 -3.233l3.598 .232l-3.4 -5.889"/><path d="M6.802 12l-3.4 5.89l3.598 -.233l1.598 3.232l3.4 -5.889"/></svg>`,
    cloud: `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M6.657 18c-2.572 0 -4.657 -2.086 -4.657 -4.657c0 -2.571 2.085 -4.657 4.657 -4.657c.28 0 .554 .025 .821 .073a6.5 6.5 0 0 1 12.022 3.42c.29 -.038 .585 -.058 .885 -.058c2.209 0 4 1.791 4 4s-1.791 4 -4 4z"/></svg>`,
    disk: `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0"/><path d="M12 12m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"/><path d="M7 12a5 5 0 0 1 5 -5"/></svg>`,
    send: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 14l11 -11"/><path d="M21 3l-6.5 18a.55 .55 0 0 1 -1 0l-3.5 -7l-7 -3.5a.55 .55 0 0 1 0 -1z"/></svg>`,
    clock: `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0"/><path d="M12 7v5l3 2"/></svg>`,
    users: `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M9 7m-4 0a4 4 0 1 0 8 0a4 4 0 1 0 -8 0"/><path d="M3 21v-2a4 4 0 0 1 4 -4h4a4 4 0 0 1 4 4v2"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/><path d="M21 21v-2a4 4 0 0 0 -3 -3.85"/></svg>`,
    refresh: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 11a8.1 8.1 0 0 0 -15.5 -2m-.5 -4v4h4"/><path d="M4 13a8.1 8.1 0 0 0 15.5 2m.5 4v-4h-4"/></svg>`,
    eye: `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M10 12a2 2 0 1 0 4 0a2 2 0 0 0 -4 0"/><path d="M21 12c-2.4 4 -5.4 6 -9 6c-3.6 0 -6.6 -2 -9 -6c2.4 -4 5.4 -6 9 -6c3.6 0 6.6 2 9 6"/></svg>`
  };

  /* ---------------- state ---------------- */
  const DB = { threads: [], posts: [], reads: {}, users: [], seq: 0 };
  const S = { view: "list", cat: "all", q: "", sort: "active", threadId: null, mode: "cloud", loading: false, error: "", replyTo: null, editing: null, undo: null };
  let root = null, pollT = null, lastFocus = null, apiPromise = null;

  /* ---------------- API ---------------- */
  function token() {
    try { if (typeof SESSION_TOKEN_KEY !== "undefined" && SESSION_TOKEN_KEY) { const v = localStorage.getItem(SESSION_TOKEN_KEY); if (v) return v; } } catch (_) {}
    for (const k of ["mytutors_uz_session_token_v1", "mytutors_session_token_v1", "session_token"]) {
      try { const v = localStorage.getItem(k); if (v) return v; } catch (_) {}
    }
    return "";
  }
  function resolveApi() {
    if (apiPromise) return apiPromise;
    apiPromise = new Promise(resolve => {
      try { if (typeof APPS_SCRIPT_URL !== "undefined" && APPS_SCRIPT_URL) return resolve(String(APPS_SCRIPT_URL)); } catch (_) {}
      try {
        const c = JSON.parse(localStorage.getItem(API_CACHE) || "null");
        if (c && c.url) return resolve(String(c.url));
      } catch (_) {}
      fetch(location.origin + "/js/app.js", { cache: "force-cache" })
        .then(r => r.ok ? r.text() : "")
        .then(src => {
          const m = String(src).match(/APPS_SCRIPT_URL\s*=\s*["'`](https:\/\/[^"'`]+)["'`]/);
          resolve(m ? m[1] : "");
        }).catch(() => resolve(""));
    });
    return apiPromise;
  }
  async function call(action, extra) {
    const url = await resolveApi();
    const tk = token();
    if (!url || !tk) throw new Error("NO_CLOUD");
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 15000);
    try {
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(Object.assign({ action, token: tk }, extra || {})),
        signal: ctrl.signal
      });
      const j = await res.json();
      if (!j || j.status !== "ok") throw new Error((j && j.message) || "CLOUD_ERROR");
      return j;
    } finally { clearTimeout(timer); }
  }

  /* ---------------- local mirror ---------------- */
  function lsKey() { const u = me(); return LS_KEY + (u ? u.id : "guest"); }
  function saveLocal() {
    try { localStorage.setItem(lsKey(), JSON.stringify({ threads: DB.threads, posts: DB.posts, reads: DB.reads, seq: DB.seq })); } catch (_) {}
  }
  function loadLocal() {
    try {
      const raw = JSON.parse(localStorage.getItem(lsKey()) || "null");
      if (raw && Array.isArray(raw.threads)) {
        DB.threads = raw.threads; DB.posts = raw.posts || []; DB.reads = raw.reads || {}; DB.seq = raw.seq || 0;
        return true;
      }
    } catch (_) {}
    return false;
  }
  function adopt(j) {
    const f = j.forum || {};
    DB.threads = Array.isArray(f.threads) ? f.threads : [];
    DB.posts = Array.isArray(f.posts) ? f.posts : [];
    DB.reads = f.reads || {};
    DB.seq = f.seq || 0;
    if (Array.isArray(j.users) && j.users.length) DB.users = j.users;
    saveLocal();
  }

  /* ---------------- demo seed (local mode only) ---------------- */
  function seedDemo() {
    const us = allUsers().filter(u => u && u.role !== "admin");
    const pick = i => (us[i % Math.max(1, us.length)] || { id: "u_demo_" + i, name: ["Ş. Zayniddinova", "M. Rahimberdiyeva", "M. Tilavov", "D. Turdiyeva", "S. Isakulov", "N. Boliyeva"][i % 6] }).id;
    if (!us.length) DB.users = ["Ş. Zayniddinova", "M. Rahimberdiyeva", "M. Tilavov", "D. Turdiyeva", "S. Isakulov", "N. Boliyeva"].map((n, i) => ({ id: "u_demo_" + i, name: n }));
    const H = 3600000, now = Date.now();
    const T = (o) => Object.assign({ id: uid("t"), kind: "discussion", pinned: false, locked: false, likes: [], views: 0, deleted: false, tags: [], answerPostId: "" }, o);
    const P = (o) => Object.assign({ id: uid("p"), likes: [], deleted: false, editedAt: 0, replyTo: "" }, o);
    DB.threads = [
      T({ catId: "general", title: tr("Добро пожаловать на форум портала", "Portal forumiga xuş kelibsiz"), body: tr("Здесь обсуждаем всё, что не помещается в чат: длинные разборы, инструкции, идеи. Ветки-задания дублируются в раздел «Задачи», поэтому ничего не теряется.", "Bu yerda çatga siğmaydigan hamma narsani muhokama qilamiz: uzun tahlillar, yöriqnomalar, ğoyalar. Vazifa-mavzular «Vazifalar» bölimida takrorlanadi, şuning uçun hech narsa yoqolmaydi."), authorId: pick(0), createdAt: now - 72 * H, updatedAt: now - 2 * H, pinned: true, views: 148, likes: [pick(1), pick(2), pick(3)] }),
      T({ catId: "tasks", kind: "task", title: tr("Сверка паспортов группы BM-124", "BM-124 guruhi pasportlarini soluştiriş"), body: tr("Нужно проверить срок действия паспортов и внести данные в карточки. Дедлайн — конец недели.", "Pasportlarning amal qiliş muddatini tekşiriş va ma’lumotlarni kartalarga kiritiş kerak. Muddat — hafta oxiri."), authorId: pick(1), createdAt: now - 30 * H, updatedAt: now - 3 * H, views: 64, task: { assignees: [pick(2), pick(3)], deadline: new Date(now + 3 * 86400000).toISOString().slice(0, 10), status: "active", items: [ { id: uid("i"), text: tr("Выгрузить список группы", "Guruh röyxatini yuklab oliş"), done: true, doneBy: pick(2), doneAt: now - 10 * H }, { id: uid("i"), text: tr("Проверить сроки паспортов", "Pasport muddatlarini tekşiriş"), done: false, doneBy: "", doneAt: 0 }, { id: uid("i"), text: tr("Обновить карточки в портале", "Portaldagi kartalarni yangilaş"), done: false, doneBy: "", doneAt: 0 } ] } }),
      T({ catId: "dorm", title: tr("Комната 304: график уборки на месяц", "304-xona: bir oylik tozalaş jadvali"), body: tr("Предлагаю закрепить график за каждой комнатой и повесить QR на дверь — студент отмечает уборку сам.", "Har bir xona uçun jadvalni biriktirişni va eshikka QR ilişni taklif qilaman — talaba tozalaşni özi belgilaydi."), authorId: pick(3), createdAt: now - 26 * H, updatedAt: now - 40 * 60000, views: 91, likes: [pick(0), pick(4)] }),
      T({ catId: "study", title: tr("Как быстро закрывать пробелы в анкетах", "Anketalardagi böşliqlarni tez yopiş"), body: tr("Делюсь приёмом: фильтр «без фото» + массовое редактирование. 20 карточек за 15 минут.", "Usul bilan bölüşaman: «rasmsiz» filtri + ommaviy tahrirlaş. 15 daqiqada 20 karta."), authorId: pick(2), createdAt: now - 50 * H, updatedAt: now - 6 * H, views: 133, likes: [pick(0), pick(1), pick(4), pick(5)] }),
      T({ catId: "tasks", kind: "task", title: tr("Подготовить отчёт по обходам за неделю", "Haftalik obxodlar hisobotini tayyorlaş"), body: tr("Собрать фото и заметки, выгрузить DOCX и приложить ссылку в эту ветку.", "Foto va qaydlarni yiğiş, DOCX yuklab oliş va havolani şu mavzuga qöşiş."), authorId: pick(0), createdAt: now - 20 * H, updatedAt: now - 20 * H, views: 37, task: { assignees: [pick(4)], deadline: new Date(now + 86400000).toISOString().slice(0, 10), status: "active", items: [ { id: uid("i"), text: tr("Собрать фото обходов", "Obxod rasmlarini yiğiş"), done: false, doneBy: "", doneAt: 0 }, { id: uid("i"), text: tr("Выгрузить DOCX", "DOCX yuklab oliş"), done: false, doneBy: "", doneAt: 0 } ] } }),
      T({ catId: "ideas", title: tr("Идея: доска «спасибо» между тюторами", "Ğoya: tyutorlar orasida «rahmat» taxtasi"), body: tr("Короткие благодарности коллегам прямо на дашборде. Поднимает настроение и виден вклад каждого.", "Hamkasblarga qisqa minnatdorçiliklar toğridan-toğri boshqaruv panelida. Kayfiyatni kötaradi va har biriniñ hissası körinadi."), authorId: pick(5), createdAt: now - 12 * H, updatedAt: now - 5 * H, views: 58, likes: [pick(1)] })
    ];
    const t0 = DB.threads[0].id, t2 = DB.threads[2].id, t3 = DB.threads[3].id, t1 = DB.threads[1].id;
    DB.posts = [
      P({ threadId: t0, authorId: pick(1), body: tr("Отлично! Наконец-то место для длинных обсуждений.", "Ajoyib! Nihoyat uzun muhokamalar uçun joy paydo böldi."), createdAt: now - 60 * H, likes: [pick(0), pick(2)] }),
      P({ threadId: t0, authorId: pick(4), body: tr("Подсказка: ветку-задание можно закрыть, когда чек-лист выполнен полностью.", "Maslahat: çek-list töliq bajarilganda vazifa-mavzuni yopiş mumkin."), createdAt: now - 2 * H, likes: [pick(0)] }),
      P({ threadId: t2, authorId: pick(0), body: tr("QR — хорошая идея. Начнём с третьего этажа как пилот.", "QR — yaxşi ğoya. Uçinçi qavatdan pilot sifatida boşlaymiz."), createdAt: now - 20 * H, likes: [pick(3)] }),
      P({ threadId: t2, authorId: pick(5), body: tr("Могу подготовить шаблон графика на неделю.", "Haftalik jadval şablonini tayyorlab bera olaman."), createdAt: now - 40 * 60000 }),
      P({ threadId: t3, authorId: pick(1), body: tr("Подтверждаю: фильтр + массовое редактирование экономят часы.", "Tasdiqlayman: filtr + ommaviy tahrirlaş soatlarni tejaydi."), createdAt: now - 44 * H, likes: [pick(2), pick(0)] }),
      P({ threadId: t3, authorId: pick(3), body: tr("А как быть с фото 3×4? Обрезка автоматом?", "3×4 rasmlar bilan nima qiliş kerak? Avtomatik kesiladimi?"), createdAt: now - 10 * H }),
      P({ threadId: t3, authorId: pick(2), body: tr("Да, при импорте из Google Forms фото режется 3×4 и уходит в R2.", "Ha, Google Forms dan importda rasm 3×4 kesilib R2 ga boradi."), createdAt: now - 6 * H, likes: [pick(3), pick(1), pick(0)] }),
      P({ threadId: t1, authorId: pick(2), body: tr("Список группы выгрузил, приступаю к срокам.", "Guruh röyxatini yukladim, muddatlarga ötyapman."), createdAt: now - 9 * H }),
      P({ threadId: t1, authorId: pick(1), body: tr("Спасибо! Отметь пункт в чек-листе, чтобы прогресс был виден.", "Rahmat! Progress körinişi uçun çek-listdagi bandni belgilang."), createdAt: now - 3 * H })
    ];
    DB.threads[3].answerPostId = DB.posts[6].id;
    DB.reads = {};
    DB.seq = DB.threads.length + DB.posts.length;
    saveLocal();
  }

  /* ---------------- derived ---------------- */
  function liveThreads() { return DB.threads.filter(t => t && !t.deleted); }
  function postsOf(id) { return DB.posts.filter(p => p && p.threadId === id && !p.deleted).sort((a, b) => a.createdAt - b.createdAt); }
  function lastActivity(t) {
    const ps = postsOf(t.id);
    return ps.length ? ps[ps.length - 1].createdAt : t.createdAt;
  }
  function myReads() { const u = me(); return (u && DB.reads[u.id]) || {}; }
  function isUnread(t) {
    const u = me(); if (!u || t.authorId === u.id) return false;
    const r = myReads()[t.id] || 0;
    return lastActivity(t) > r;
  }
  function unreadCount() { return liveThreads().filter(isUnread).length; }
  function taskProgress(t) {
    const it = (t.task && Array.isArray(t.task.items)) ? t.task.items : [];
    const done = it.filter(x => x && x.done).length;
    return { total: it.length, done, pct: it.length ? Math.round(done / it.length * 100) : 0 };
  }
  function filtered() {
    const u = me(); const q = S.q.trim().toLowerCase();
    let list = liveThreads();
    if (S.cat === "mine") list = list.filter(t => u && t.authorId === u.id);
    else if (S.cat === "tasks") list = list.filter(t => t.kind === "task");
    else if (S.cat === "unread") list = list.filter(isUnread);
    else if (S.cat === "pinned") list = list.filter(t => t.pinned);
    else if (S.cat !== "all") list = list.filter(t => t.catId === S.cat);
    if (q) list = list.filter(t => (t.title + " " + t.body + " " + uname(t.authorId)).toLowerCase().includes(q) ||
      postsOf(t.id).some(p => String(p.body).toLowerCase().includes(q)));
    const cmp = {
      active: (a, b) => lastActivity(b) - lastActivity(a),
      new: (a, b) => b.createdAt - a.createdAt,
      popular: (a, b) => (postsOf(b.id).length + (b.likes || []).length * 2 + (b.views || 0) / 10) - (postsOf(a.id).length + (a.likes || []).length * 2 + (a.views || 0) / 10),
      unanswered: (a, b) => postsOf(a.id).length - postsOf(b.id).length
    }[S.sort] || ((a, b) => lastActivity(b) - lastActivity(a));
    list = list.slice().sort(cmp);
    return list.sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0));
  }

  /* ---------------- mutations ---------------- */
  async function mutate(op, payload, optimistic) {
    const backup = { threads: JSON.stringify(DB.threads), posts: JSON.stringify(DB.posts), reads: JSON.stringify(DB.reads) };
    if (optimistic) { try { optimistic(); } catch (_) {} render(); }
    try {
      const j = await call("forum_mutate", { op, payload });
      adopt(j); S.mode = "cloud"; S.error = "";
      render(); updateBadge();
      return true;
    } catch (e) {
      DB.threads = JSON.parse(backup.threads); DB.posts = JSON.parse(backup.posts); DB.reads = JSON.parse(backup.reads);
      if (S.mode === "local") {
        try { optimistic && optimistic(); } catch (_) {}
        DB.seq++; saveLocal(); render(); updateBadge();
        return true;
      }
      S.mode = "local";
      S.error = tr("Облако недоступно — работаем локально", "Bulut mavjud emas — mahalliy işlaymiz");
      try { optimistic && optimistic(); } catch (_) {}
      DB.seq++; saveLocal(); render(); updateBadge();
      return true;
    }
  }
  function showUndo(label, fn) {
    S.undo = { label, fn, t: Date.now() };
    renderUndo();
    setTimeout(() => { if (S.undo && Date.now() - S.undo.t >= 5900) { S.undo = null; renderUndo(); } }, 6100);
  }
  function renderUndo() {
    const bar = root && root.querySelector("#pfUndo");
    if (!bar) return;
    if (!S.undo) { bar.classList.add("off"); bar.innerHTML = ""; return; }
    bar.classList.remove("off");
    bar.innerHTML = `<span>${esc(S.undo.label)}</span><button type="button" id="pfUndoBtn">${esc(tr("Отменить", "Bekor qiliş"))}</button>`;
    bar.querySelector("#pfUndoBtn").onclick = () => { const f = S.undo.fn; S.undo = null; renderUndo(); f(); sound("tap"); };
  }

  /* ---------------- chat-task duplication ---------------- */
  function syncChatTask(t) {
    try {
      if (!t || t.kind !== "task" || !t.task) return;
      const s = st(); if (!Array.isArray(s.tasks)) s.tasks = [];
      const id = "task_" + t.id;
      let ct = s.tasks.find(x => x && x.id === id);
      const items = (t.task.items || []).map(i => ({ id: i.id, text: i.text, done: !!i.done }));
      if (!ct) {
        ct = { id, title: t.title, authorId: t.authorId, assignees: (t.task.assignees || []).slice(), deadline: t.task.deadline || "", status: t.task.status === "done" ? "done" : "active", items, forumThreadId: t.id, createdAt: t.createdAt };
        s.tasks.unshift(ct);
      } else {
        ct.title = t.title; ct.assignees = (t.task.assignees || []).slice();
        ct.deadline = t.task.deadline || ""; ct.items = items;
        ct.status = t.task.status === "done" ? "done" : "active";
      }
      if (typeof saveState === "function") saveState();
      if (typeof syncChatHubToCloud === "function") syncChatHubToCloud();
    } catch (_) {}
  }

  /* ---------------- styles ---------------- */
  function ensureStyles() {
    let s = document.getElementById(STYLE_ID);
    if (!s) { s = document.createElement("style"); s.id = STYLE_ID; document.head.appendChild(s); }
    s.textContent = `
#${ROOT_ID}{
  --a:var(--accent,#ff6b3d); --ar:var(--accent-rgb,255,107,61);
  --a2:var(--a); --a2:color-mix(in srgb,var(--a) 60%,#d946ef);
  --ink:var(--text,#171432); --ink2:var(--text-muted,#6b7280);
  --sf:var(--surface,#fff); --sf2:var(--surface-alt,#f5f6fa); --ln:var(--border,#e8eaf0);
  --ok:#10b981; --warn:#f59e0b; --bad:#ef4444; --info:#2563eb;
  position:fixed!important; inset:0!important; z-index:${Z}!important; display:flex!important;
  align-items:center!important; justify-content:center!important; padding:18px!important;
  background:rgba(16,11,30,.5)!important; -webkit-backdrop-filter:blur(10px); backdrop-filter:blur(10px);
  font-family:'Onest','Manrope',system-ui,-apple-system,'Segoe UI',sans-serif; opacity:0; transition:opacity .24s ease;
}
#${ROOT_ID}.on{opacity:1}
#${ROOT_ID}.off{display:none!important}
body.dark #${ROOT_ID}{background:rgba(5,3,14,.68)!important}
#${ROOT_ID} .pf-shell{position:relative;width:min(97vw,1180px);height:min(93vh,900px);background:var(--sf);color:var(--ink);
  border:1px solid var(--ln);border-radius:24px;box-shadow:0 40px 100px rgba(20,14,50,.3);display:flex;flex-direction:column;overflow:hidden;
  transform:translateY(16px) scale(.98);opacity:0;transition:transform .36s cubic-bezier(.22,1,.36,1),opacity .3s}
#${ROOT_ID}.on .pf-shell{transform:none;opacity:1}
#${ROOT_ID} .pf-shell::before{content:"";position:absolute;inset:0 0 auto 0;height:180px;pointer-events:none;
  background:radial-gradient(60% 100% at 90% -20%,rgba(var(--ar),.18),transparent 62%),radial-gradient(50% 90% at 8% -10%,rgba(37,99,235,.12),transparent 60%)}
#${ROOT_ID} .pf-head{position:relative;z-index:2;display:flex;align-items:center;gap:14px;padding:16px 20px;border-bottom:1px solid var(--ln)}
#${ROOT_ID} .pf-logo{width:40px;height:40px;border-radius:13px;flex:0 0 auto;color:#fff;display:inline-flex;align-items:center;justify-content:center;
  background:linear-gradient(140deg,var(--a),var(--a2));box-shadow:0 10px 22px rgba(var(--ar),.34)}
#${ROOT_ID} .pf-h1{font-size:17px;font-weight:800;letter-spacing:-.015em;line-height:1.15}
#${ROOT_ID} .pf-h2{font-size:11.5px;color:var(--ink2);font-weight:600;margin-top:2px;display:flex;align-items:center;gap:6px;flex-wrap:wrap}
#${ROOT_ID} .pf-mode{display:inline-flex;align-items:center;gap:5px;height:20px;padding:0 8px;border-radius:999px;font-size:10px;font-weight:800;letter-spacing:.02em}
#${ROOT_ID} .pf-mode.cloud{background:rgba(16,185,129,.13);color:#059669;border:1px solid rgba(16,185,129,.28)}
#${ROOT_ID} .pf-mode.local{background:rgba(245,158,11,.15);color:#b45309;border:1px solid rgba(245,158,11,.3)}
body.dark #${ROOT_ID} .pf-mode.cloud{color:#34d399} body.dark #${ROOT_ID} .pf-mode.local{color:#fcd34d}
#${ROOT_ID} .pf-hstat{margin-left:auto;display:flex;align-items:center;gap:8px}
#${ROOT_ID} .pf-stat{display:inline-flex;align-items:center;gap:6px;height:28px;padding:0 11px;border-radius:999px;background:var(--sf2);border:1px solid var(--ln);font-size:11.5px;font-weight:800;color:var(--ink2);font-variant-numeric:tabular-nums}
#${ROOT_ID} .pf-stat b{color:var(--ink)}
#${ROOT_ID} .pf-x{width:34px;height:34px;border-radius:50%;border:1px solid var(--ln);background:var(--sf2);color:var(--ink2);cursor:pointer;display:inline-flex;align-items:center;justify-content:center;transition:.18s}
#${ROOT_ID} .pf-x:hover{background:var(--bad);border-color:var(--bad);color:#fff;transform:rotate(90deg)}
#${ROOT_ID} .pf-main{flex:1;display:flex;min-height:0;position:relative;z-index:2}
#${ROOT_ID} .pf-rail{width:236px;flex:0 0 auto;border-right:1px solid var(--ln);padding:14px 12px;overflow-y:auto;background:var(--sf2)}
#${ROOT_ID} .pf-rail-t{font-size:9.5px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;color:var(--ink2);margin:12px 8px 7px}
#${ROOT_ID} .pf-rail-t:first-child{margin-top:0}
#${ROOT_ID} .pf-nav{display:flex;align-items:center;gap:9px;width:100%;padding:9px 10px;border-radius:11px;border:1px solid transparent;background:transparent;
  font-family:inherit;font-size:12.5px;font-weight:700;color:var(--ink2);cursor:pointer;text-align:left;transition:.16s;margin-bottom:2px}
#${ROOT_ID} .pf-nav:hover{background:var(--sf);border-color:var(--ln);color:var(--ink)}
#${ROOT_ID} .pf-nav.on{background:rgba(var(--ar),.11);border-color:rgba(var(--ar),.3);color:var(--a)}
#${ROOT_ID} .pf-nav .pf-ni{width:24px;height:24px;border-radius:8px;flex:0 0 auto;display:inline-flex;align-items:center;justify-content:center;color:var(--nc,var(--a));background:color-mix(in srgb,var(--nc,var(--a)) 14%,transparent)}
#${ROOT_ID} .pf-nav span.pf-nl{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#${ROOT_ID} .pf-nav b{font-size:10.5px;font-weight:800;color:var(--ink2);font-variant-numeric:tabular-nums}
#${ROOT_ID} .pf-nav.on b{color:var(--a)}
#${ROOT_ID} .pf-content{flex:1;min-width:0;display:flex;flex-direction:column}
#${ROOT_ID} .pf-tools{display:flex;align-items:center;gap:9px;padding:12px 16px;border-bottom:1px solid var(--ln);flex-wrap:wrap}
#${ROOT_ID} .pf-search{position:relative;flex:1;min-width:170px}
#${ROOT_ID} .pf-search svg{position:absolute;left:11px;top:50%;transform:translateY(-50%);color:var(--ink2);pointer-events:none}
#${ROOT_ID} .pf-inp{height:36px;width:100%;border-radius:11px;border:1px solid var(--ln);background:var(--sf2);color:var(--ink);font-family:inherit;font-size:12.5px;font-weight:600;padding:0 12px;outline:none;transition:.16s}
#${ROOT_ID} .pf-search .pf-inp{padding-left:32px}
#${ROOT_ID} .pf-inp:focus{border-color:rgba(var(--ar),.6);box-shadow:0 0 0 3px rgba(var(--ar),.14);background:var(--sf)}
#${ROOT_ID} .pf-sel{height:36px;border-radius:11px;border:1px solid var(--ln);background:var(--sf2);color:var(--ink);font-family:inherit;font-size:12px;font-weight:700;padding:0 30px 0 11px;cursor:pointer;outline:none;appearance:none;
  background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%238b87ad' stroke-width='3' stroke-linecap='round'><path d='M6 9l6 6l6-6'/></svg>");background-repeat:no-repeat;background-position:right 10px center}
#${ROOT_ID} .pf-sel:focus{border-color:rgba(var(--ar),.6)}
#${ROOT_ID} .pf-btn{display:inline-flex;align-items:center;gap:7px;height:36px;padding:0 14px;border-radius:11px;border:1px solid var(--ln);background:var(--sf2);color:var(--ink);font-family:inherit;font-size:12.5px;font-weight:800;cursor:pointer;white-space:nowrap;transition:.16s}
#${ROOT_ID} .pf-btn:hover{border-color:rgba(var(--ar),.45);color:var(--a);transform:translateY(-1px)}
#${ROOT_ID} .pf-btn.pri{background:linear-gradient(135deg,var(--a),var(--a2));border-color:transparent;color:#fff;box-shadow:0 6px 16px rgba(var(--ar),.3)}
#${ROOT_ID} .pf-btn.pri:hover{color:#fff;filter:brightness(1.07);box-shadow:0 10px 22px rgba(var(--ar),.38)}
#${ROOT_ID} .pf-btn.icon{width:36px;padding:0;justify-content:center}
#${ROOT_ID} .pf-scroll{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;padding:12px 16px 18px}
#${ROOT_ID} .pf-scroll,#${ROOT_ID} .pf-rail,#${ROOT_ID} .pf-modal-body,#${ROOT_ID} textarea{scrollbar-width:thin;scrollbar-color:rgba(var(--ar),.34) transparent}
#${ROOT_ID} .pf-scroll::-webkit-scrollbar,#${ROOT_ID} .pf-rail::-webkit-scrollbar,#${ROOT_ID} .pf-modal-body::-webkit-scrollbar,#${ROOT_ID} textarea::-webkit-scrollbar{width:9px;height:9px}
#${ROOT_ID} .pf-scroll::-webkit-scrollbar-track,#${ROOT_ID} .pf-rail::-webkit-scrollbar-track,#${ROOT_ID} .pf-modal-body::-webkit-scrollbar-track,#${ROOT_ID} textarea::-webkit-scrollbar-track{background:transparent}
#${ROOT_ID} .pf-scroll::-webkit-scrollbar-thumb,#${ROOT_ID} .pf-rail::-webkit-scrollbar-thumb,#${ROOT_ID} .pf-modal-body::-webkit-scrollbar-thumb,#${ROOT_ID} textarea::-webkit-scrollbar-thumb{background:rgba(var(--ar),.3);border-radius:99px;border:2px solid transparent;background-clip:padding-box}
#${ROOT_ID} .pf-scroll::-webkit-scrollbar-thumb:hover,#${ROOT_ID} .pf-rail::-webkit-scrollbar-thumb:hover,#${ROOT_ID} textarea::-webkit-scrollbar-thumb:hover{background:rgba(var(--ar),.6);background-clip:padding-box}
#${ROOT_ID} .pf-row{display:flex;gap:12px;padding:13px;border-radius:16px;border:1px solid var(--ln);background:var(--sf2);margin-bottom:9px;cursor:pointer;position:relative;overflow:hidden;
  transition:transform .18s cubic-bezier(.22,1,.36,1),box-shadow .2s,border-color .18s}
#${ROOT_ID} .pf-row:hover{transform:translateY(-2px);box-shadow:0 12px 26px rgba(20,14,50,.1);border-color:rgba(var(--ar),.35)}
#${ROOT_ID} .pf-row::before{content:"";position:absolute;left:0;top:0;bottom:0;width:4px;background:var(--rc,var(--a));opacity:.85}
#${ROOT_ID} .pf-row.unread{background:var(--sf)}
#${ROOT_ID} .pf-av{width:40px;height:40px;border-radius:12px;flex:0 0 auto;overflow:hidden;background:var(--sf);border:1px solid var(--ln);display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:800;color:var(--a)}
#${ROOT_ID} .pf-av img{width:100%;height:100%;object-fit:cover;display:block}
#${ROOT_ID} .pf-av.sm{width:32px;height:32px;border-radius:10px;font-size:11.5px}
#${ROOT_ID} .pf-row-b{flex:1;min-width:0}
#${ROOT_ID} .pf-row-t{font-size:14px;font-weight:800;line-height:1.3;display:flex;align-items:center;gap:7px;flex-wrap:wrap}
#${ROOT_ID} .pf-row-t .pf-dot{width:7px;height:7px;border-radius:50%;background:var(--a);flex:0 0 auto;box-shadow:0 0 0 3px rgba(var(--ar),.18)}
#${ROOT_ID} .pf-row-s{font-size:11.5px;color:var(--ink2);font-weight:600;margin-top:4px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#${ROOT_ID} .pf-meta{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-top:8px}
#${ROOT_ID} .pf-tag{display:inline-flex;align-items:center;gap:5px;height:21px;padding:0 8px;border-radius:999px;font-size:10px;font-weight:800;letter-spacing:.02em;background:color-mix(in srgb,var(--tc,var(--a)) 13%,transparent);color:var(--tc,var(--a));border:1px solid color-mix(in srgb,var(--tc,var(--a)) 28%,transparent)}
#${ROOT_ID} .pf-mi{display:inline-flex;align-items:center;gap:4px;font-size:10.5px;font-weight:700;color:var(--ink2);font-variant-numeric:tabular-nums}
#${ROOT_ID} .pf-row-r{flex:0 0 auto;text-align:right;display:flex;flex-direction:column;align-items:flex-end;gap:6px;min-width:78px}
#${ROOT_ID} .pf-cnt{font-size:19px;font-weight:800;letter-spacing:-.03em;font-variant-numeric:tabular-nums;line-height:1}
#${ROOT_ID} .pf-cnt-l{font-size:9.5px;font-weight:700;color:var(--ink2);text-transform:uppercase;letter-spacing:.06em}
#${ROOT_ID} .pf-tp{width:74px;height:5px;border-radius:99px;background:var(--ln);overflow:hidden}
#${ROOT_ID} .pf-tp i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,var(--a),var(--a2));transition:width .6s cubic-bezier(.22,1,.36,1)}
#${ROOT_ID} .pf-due{display:inline-flex;align-items:center;gap:4px;height:20px;padding:0 8px;border-radius:999px;font-size:10px;font-weight:800;font-variant-numeric:tabular-nums}
#${ROOT_ID} .pf-due.late{background:rgba(239,68,68,.13);color:#dc2626;border:1px solid rgba(239,68,68,.26)}
#${ROOT_ID} .pf-due.today{background:rgba(245,158,11,.15);color:#b45309;border:1px solid rgba(245,158,11,.3)}
#${ROOT_ID} .pf-due.soon{background:rgba(37,99,235,.11);color:#2563eb;border:1px solid rgba(37,99,235,.24)}
#${ROOT_ID} .pf-due.done{background:rgba(16,185,129,.13);color:#059669;border:1px solid rgba(16,185,129,.26)}
body.dark #${ROOT_ID} .pf-due.late{color:#fca5a5} body.dark #${ROOT_ID} .pf-due.today{color:#fcd34d}
body.dark #${ROOT_ID} .pf-due.soon{color:#93c5fd} body.dark #${ROOT_ID} .pf-due.done{color:#34d399}
#${ROOT_ID} .pf-empty{text-align:center;padding:44px 20px;border-radius:20px;border:1.5px dashed var(--ln);background:var(--sf2)}
#${ROOT_ID} .pf-empty-ic{width:58px;height:58px;margin:0 auto 14px;border-radius:19px;display:flex;align-items:center;justify-content:center;color:#fff;background:linear-gradient(140deg,var(--a),var(--a2));box-shadow:0 12px 26px rgba(var(--ar),.3)}
#${ROOT_ID} .pf-empty h4{margin:0;font-size:15px;font-weight:800}
#${ROOT_ID} .pf-empty p{margin:6px 0 14px;font-size:12.5px;color:var(--ink2);font-weight:600;line-height:1.5}
#${ROOT_ID} .pf-skel{height:76px;border-radius:16px;background:linear-gradient(90deg,var(--sf2),var(--ln),var(--sf2));background-size:200% 100%;animation:pfSh 1.3s infinite;margin-bottom:9px}
@keyframes pfSh{to{background-position:-200% 0}}
#${ROOT_ID} .pf-thead{padding:14px;border-radius:18px;border:1px solid var(--ln);background:var(--sf2);margin-bottom:12px}
#${ROOT_ID} .pf-ttl{font-size:19px;font-weight:800;letter-spacing:-.02em;line-height:1.25;margin:8px 0 6px}
#${ROOT_ID} .pf-body{font-size:13.5px;line-height:1.6;color:var(--ink);white-space:pre-wrap;word-break:break-word}
#${ROOT_ID} .pf-acts{display:flex;gap:6px;flex-wrap:wrap;margin-top:12px;padding-top:11px;border-top:1px solid var(--ln)}
#${ROOT_ID} .pf-act{display:inline-flex;align-items:center;gap:6px;height:29px;padding:0 10px;border-radius:9px;border:1px solid var(--ln);background:var(--sf);color:var(--ink2);font-family:inherit;font-size:11px;font-weight:800;cursor:pointer;transition:.15s}
#${ROOT_ID} .pf-act:hover{border-color:rgba(var(--ar),.45);color:var(--a);transform:translateY(-1px)}
#${ROOT_ID} .pf-act.on{background:rgba(var(--ar),.12);border-color:rgba(var(--ar),.35);color:var(--a)}
#${ROOT_ID} .pf-act.danger:hover{border-color:var(--bad);color:var(--bad)}
#${ROOT_ID} .pf-task{padding:13px;border-radius:16px;border:1px solid rgba(var(--ar),.24);background:linear-gradient(125deg,rgba(var(--ar),.09),rgba(var(--ar),.03));margin-bottom:12px}
#${ROOT_ID} .pf-task-h{display:flex;align-items:center;gap:9px;flex-wrap:wrap;margin-bottom:10px}
#${ROOT_ID} .pf-task-t{font-size:10px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;color:var(--a)}
#${ROOT_ID} .pf-chk{display:flex;align-items:flex-start;gap:9px;padding:8px 10px;border-radius:11px;background:var(--sf);border:1px solid var(--ln);margin-bottom:6px;transition:.15s}
#${ROOT_ID} .pf-chk:hover{border-color:rgba(var(--ar),.35)}
#${ROOT_ID} .pf-box{width:19px;height:19px;border-radius:6px;border:2px solid var(--ln);background:var(--sf2);flex:0 0 auto;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;color:#fff;transition:.16s;margin-top:1px}
#${ROOT_ID} .pf-box.on{background:var(--ok);border-color:var(--ok)}
#${ROOT_ID} .pf-chk-t{flex:1;min-width:0;font-size:12.5px;font-weight:600;line-height:1.4}
#${ROOT_ID} .pf-chk.done .pf-chk-t{text-decoration:line-through;opacity:.6}
#${ROOT_ID} .pf-chk-m{font-size:10px;color:var(--ink2);font-weight:700;margin-top:2px}
#${ROOT_ID} .pf-assignees{display:flex;align-items:center;gap:5px;flex-wrap:wrap}
#${ROOT_ID} .pf-post{display:flex;gap:11px;padding:12px;border-radius:15px;border:1px solid var(--ln);background:var(--sf2);margin-bottom:8px;position:relative}
#${ROOT_ID} .pf-post.answer{border-color:rgba(16,185,129,.4);background:rgba(16,185,129,.06)}
#${ROOT_ID} .pf-post-h{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:5px}
#${ROOT_ID} .pf-post-n{font-size:12.5px;font-weight:800}
#${ROOT_ID} .pf-post-t{font-size:10.5px;color:var(--ink2);font-weight:600}
#${ROOT_ID} .pf-quote{border-left:3px solid rgba(var(--ar),.4);padding:5px 9px;margin-bottom:7px;border-radius:0 8px 8px 0;background:var(--sf);font-size:11.5px;color:var(--ink2);font-weight:600}
#${ROOT_ID} .pf-compose{padding:12px 16px;border-top:1px solid var(--ln);background:var(--sf)}
#${ROOT_ID} .pf-reply-to{display:flex;align-items:center;gap:8px;font-size:11px;font-weight:700;color:var(--a);margin-bottom:7px}
#${ROOT_ID} .pf-reply-to button{border:none;background:transparent;color:var(--ink2);cursor:pointer;font-size:14px;line-height:1}
#${ROOT_ID} textarea.pf-ta{width:100%;min-height:74px;max-height:220px;border-radius:13px;border:1px solid var(--ln);background:var(--sf2);color:var(--ink);font-family:inherit;font-size:13px;font-weight:600;line-height:1.5;padding:11px 12px;outline:none;resize:vertical;transition:.16s}
#${ROOT_ID} textarea.pf-ta:focus{border-color:rgba(var(--ar),.6);box-shadow:0 0 0 3px rgba(var(--ar),.14);background:var(--sf)}
#${ROOT_ID} .pf-compose-f{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:8px}
#${ROOT_ID} .pf-hint{font-size:10.5px;color:var(--ink2);font-weight:600}
#${ROOT_ID} .pf-undo{position:absolute;left:50%;bottom:16px;transform:translateX(-50%);z-index:20;display:flex;align-items:center;gap:12px;padding:10px 14px;border-radius:13px;
  background:var(--ink);color:var(--sf);font-size:12px;font-weight:700;box-shadow:0 16px 40px rgba(10,6,26,.4);transition:opacity .2s,transform .2s}
#${ROOT_ID} .pf-undo.off{opacity:0;pointer-events:none;transform:translate(-50%,10px)}
#${ROOT_ID} .pf-undo button{border:none;background:rgba(255,255,255,.16);color:inherit;font-family:inherit;font-size:11.5px;font-weight:800;padding:5px 10px;border-radius:8px;cursor:pointer}
body.dark #${ROOT_ID} .pf-undo{background:#0d0a20;color:#f0eeff;border:1px solid var(--ln)}
#${ROOT_ID} .pf-modal{position:absolute;inset:0;z-index:30;display:flex;align-items:center;justify-content:center;padding:18px;background:rgba(12,8,26,.5);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px)}
#${ROOT_ID} .pf-modal.off{display:none}
#${ROOT_ID} .pf-modal-box{width:min(96%,620px);max-height:92%;background:var(--sf);border:1px solid var(--ln);border-radius:20px;display:flex;flex-direction:column;overflow:hidden;box-shadow:0 30px 70px rgba(10,6,26,.4)}
#${ROOT_ID} .pf-modal-h{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:14px 18px;border-bottom:1px solid var(--ln);background:linear-gradient(120deg,rgba(var(--ar),.1),transparent)}
#${ROOT_ID} .pf-modal-t{font-size:15px;font-weight:800}
#${ROOT_ID} .pf-modal-body{padding:16px 18px;overflow-y:auto;display:flex;flex-direction:column;gap:12px}
#${ROOT_ID} .pf-modal-f{padding:12px 18px;border-top:1px solid var(--ln);display:flex;justify-content:flex-end;gap:8px}
#${ROOT_ID} .pf-lbl{font-size:9.5px;font-weight:800;letter-spacing:.09em;text-transform:uppercase;color:var(--ink2);margin-bottom:5px;display:block}
#${ROOT_ID} .pf-seg{display:flex;gap:6px}
#${ROOT_ID} .pf-seg button{flex:1;height:38px;border-radius:11px;border:1px solid var(--ln);background:var(--sf2);color:var(--ink2);font-family:inherit;font-size:12.5px;font-weight:800;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:7px;transition:.16s}
#${ROOT_ID} .pf-seg button.on{background:rgba(var(--ar),.12);border-color:rgba(var(--ar),.4);color:var(--a)}
#${ROOT_ID} .pf-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px}
#${ROOT_ID} .pf-people{display:flex;flex-wrap:wrap;gap:6px;max-height:132px;overflow-y:auto;padding:2px}
#${ROOT_ID} .pf-person{display:inline-flex;align-items:center;gap:6px;height:30px;padding:0 10px 0 4px;border-radius:999px;border:1px solid var(--ln);background:var(--sf2);color:var(--ink2);font-family:inherit;font-size:11.5px;font-weight:700;cursor:pointer;transition:.15s}
#${ROOT_ID} .pf-person.on{background:rgba(var(--ar),.12);border-color:rgba(var(--ar),.4);color:var(--a)}
#${ROOT_ID} .pf-person i{width:22px;height:22px;border-radius:50%;overflow:hidden;background:var(--sf);display:inline-flex;align-items:center;justify-content:center;font-size:9.5px;font-weight:800;font-style:normal;color:var(--a)}
#${ROOT_ID} .pf-person i img{width:100%;height:100%;object-fit:cover}
#${ROOT_ID} .pf-item-row{display:flex;gap:7px;align-items:center;margin-bottom:6px}
#${ROOT_ID} .pf-item-row .pf-inp{flex:1}
#${ROOT_ID} .pf-err{padding:9px 12px;border-radius:11px;background:rgba(239,68,68,.1);border:1px solid rgba(239,68,68,.28);color:#dc2626;font-size:12px;font-weight:700}
body.dark #${ROOT_ID} .pf-err{color:#fca5a5}
@media (max-width:900px){
  #${ROOT_ID}{padding:0!important}
  #${ROOT_ID} .pf-shell{width:100vw;height:100vh;height:100dvh;border-radius:0;border:none}
  #${ROOT_ID} .pf-main{flex-direction:column}
  #${ROOT_ID} .pf-rail{width:auto;border-right:none;border-bottom:1px solid var(--ln);display:flex;gap:6px;overflow-x:auto;padding:10px 12px;align-items:center}
  #${ROOT_ID} .pf-rail-t{display:none}
  #${ROOT_ID} .pf-nav{width:auto;flex:0 0 auto;margin:0;white-space:nowrap;padding:8px 11px}
  #${ROOT_ID} .pf-nav .pf-nl{max-width:120px}
  #${ROOT_ID} .pf-grid{grid-template-columns:1fr}
  #${ROOT_ID} .pf-hstat .pf-stat{display:none}
  #${ROOT_ID} .pf-row-r{min-width:60px}
}
@media (prefers-reduced-motion:reduce){#${ROOT_ID} *{animation:none!important;transition:none!important}}
.pf-top-btn{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:7px;height:40px;padding:0 14px;border-radius:999px;
  border:1px solid var(--border,#e8eaf0);background:var(--surface,#fff);color:var(--text,#171432);font-family:inherit;font-size:12.5px;font-weight:800;cursor:pointer;
  transition:transform .16s,border-color .16s,box-shadow .2s,color .16s}
.pf-top-btn:hover{transform:translateY(-1px);border-color:rgba(var(--accent-rgb,255,107,61),.5);color:var(--accent,#ff6b3d);box-shadow:0 8px 18px rgba(var(--accent-rgb,255,107,61),.16)}
.pf-top-btn .pf-badge{position:absolute;top:-4px;right:-4px;min-width:19px;height:19px;padding:0 5px;border-radius:999px;background:var(--accent,#ff6b3d);color:#fff;
  font-size:10px;font-weight:800;display:inline-flex;align-items:center;justify-content:center;border:2px solid var(--surface,#fff);font-variant-numeric:tabular-nums}
.pf-top-btn .pf-badge.off{display:none}
@media (max-width:760px){.pf-top-btn{width:40px;padding:0}.pf-top-btn .pf-lbl{display:none}}
`;
  }

  /* ---------------- topbar button ---------------- */
  function findChip() {
    const u = me(); if (!u) return null;
    const header = document.querySelector("header.topbar") || document.querySelector(".topbar");
    if (!header) return null;
    const byClass = Array.from(header.querySelectorAll('[class*="profile"],[class*="user-chip"],[class*="account"]'))
      .find(el => (el.textContent || "").includes(u.name));
    if (byClass) return byClass;
    let node = null;
    Array.from(header.querySelectorAll("span,div,strong,b,p,button,a")).forEach(el => {
      if ((el.textContent || "").trim() !== u.name) return;
      if (Array.from(el.children).some(c => (c.textContent || "").trim() === u.name)) return;
      node = el;
    });
    if (!node) return null;
    let el = node;
    while (el.parentElement && el.parentElement !== header) {
      const p = el.parentElement;
      if (p.querySelectorAll("button").length > 2) break;
      el = p;
    }
    return el === header ? node : el;
  }
  function injectTopButton() {
    if (!me()) return;
    const header = document.querySelector("header.topbar") || document.querySelector(".topbar");
    if (!header || document.getElementById("pfTopBtn")) return;
    const btn = document.createElement("button");
    btn.type = "button"; btn.id = "pfTopBtn"; btn.className = "pf-top-btn";
    btn.innerHTML = `${IC.forum}<span class="pf-lbl">${esc(tr("Форум", "Forum"))}</span><span class="pf-badge off" id="pfTopBadge">0</span>`;
    btn.title = tr("Форум портала", "Portal forumi");
    btn.onclick = () => openForum();
    const chip = findChip();
    if (chip && chip.parentElement) chip.parentElement.insertBefore(btn, chip);
    else {
      const search = header.querySelector('[onclick*="GlobalSearch"],#globalSearchBtn');
      if (search && search.parentElement) search.parentElement.insertBefore(btn, search.nextSibling);
      else header.appendChild(btn);
    }
    updateBadge();
  }
  function updateBadge() {
    const b = document.getElementById("pfTopBadge");
    if (!b) return;
    const n = unreadCount();
    b.textContent = n > 99 ? "99+" : String(n);
    b.classList.toggle("off", n === 0);
  }

  /* ---------------- render: rail ---------------- */
  function renderRail() {
    const rail = root.querySelector("#pfRail");
    if (!rail) return;
    const u = me();
    const counts = {};
    liveThreads().forEach(t => { counts[t.catId] = (counts[t.catId] || 0) + 1; });
    const nav = (id, label, icon, color, count) => `<button type="button" class="pf-nav ${S.cat === id ? "on" : ""}" data-cat="${id}" style="--nc:${color}">
      <span class="pf-ni">${icon}</span><span class="pf-nl">${esc(label)}</span>${count !== null ? `<b>${count}</b>` : ""}</button>`;
    rail.innerHTML =
      `<div class="pf-rail-t">${esc(tr("Ленты", "Lentalar"))}</div>` +
      nav("all", tr("Все темы", "Barça mavzular"), IC.chat, "var(--a)", liveThreads().length) +
      nav("unread", tr("Непрочитанные", "Öqilmagan"), IC.eye, "#2563eb", unreadCount()) +
      nav("tasks", tr("Задания", "Vazifalar"), IC.check, "#7c3aed", liveThreads().filter(t => t.kind === "task").length) +
      nav("mine", tr("Мои темы", "Mening mavzularim"), IC.users, "#0ea5e9", u ? liveThreads().filter(t => t.authorId === u.id).length : 0) +
      nav("pinned", tr("Закреплённые", "Mahkamlangan"), IC.pin, "#f59e0b", liveThreads().filter(t => t.pinned).length) +
      `<div class="pf-rail-t">${esc(tr("Разделы", "Bölimlar"))}</div>` +
      CATS.map(c => nav(c.id, tr(c.ru, c.oz), IC[c.i], c.c, counts[c.id] || 0)).join("");
    rail.querySelectorAll("[data-cat]").forEach(b => b.onclick = () => {
      S.cat = b.dataset.cat; S.view = "list"; S.threadId = null; sound("tap"); render();
    });
  }

  /* ---------------- render: list ---------------- */
  function dueChip(t) {
    if (t.kind !== "task" || !t.task) return "";
    if (t.task.status === "done") return `<span class="pf-due done">${IC.check}${esc(tr("Выполнено", "Bajarilgan"))}</span>`;
    const d = dayDiff(t.task.deadline);
    if (d === null) return "";
    if (d < 0) return `<span class="pf-due late">${IC.clock}${esc(tr(`Просрочено ${Math.abs(d)} дн`, `${Math.abs(d)} kun keçikkan`))}</span>`;
    if (d === 0) return `<span class="pf-due today">${IC.clock}${esc(tr("Сегодня", "Bugun"))}</span>`;
    return `<span class="pf-due soon">${IC.clock}${esc(tr(`${d} дн`, `${d} kun`))}</span>`;
  }
  function renderList() {
    const box = root.querySelector("#pfScroll");
    if (!box) return;
    if (S.loading) { box.innerHTML = Array.from({ length: 5 }).map(() => `<div class="pf-skel"></div>`).join(""); return; }
    const list = filtered();
    if (!list.length) {
      box.innerHTML = `<div class="pf-empty">
        <div class="pf-empty-ic">${IC.forum}</div>
        <h4>${esc(S.q ? tr("Ничего не найдено", "Heç narsa topilmadi") : tr("Здесь пока пусто", "Bu yer hozirça boş"))}</h4>
        <p>${esc(S.q ? tr("Попробуйте другой запрос или раздел.", "Bösqa sörov yoki bölimni sinab köriñ.") : tr("Создайте первую тему — обсуждение или задание с чек-листом.", "Birinçi mavzuni yaratiñ — muhokama yoki çek-listli vazifa."))}</p>
        <button type="button" class="pf-btn pri" id="pfEmptyNew">${IC.plus}${esc(tr("Новая тема", "Yangi mavzu"))}</button>
      </div>`;
      const b = box.querySelector("#pfEmptyNew"); if (b) b.onclick = () => openComposer();
      return;
    }
    box.innerHTML = list.map(t => {
      const c = cat(t.catId), ps = postsOf(t.id), pr = taskProgress(t), un = isUnread(t);
      const last = ps.length ? ps[ps.length - 1] : null;
      return `<div class="pf-row ${un ? "unread" : ""}" data-thread="${esc(t.id)}" style="--rc:${c.c}">
        <div class="pf-av">${uphoto(t.authorId) ? `<img src="${esc(uphoto(t.authorId))}" alt="">` : esc(initials(uname(t.authorId)))}</div>
        <div class="pf-row-b">
          <div class="pf-row-t">${un ? '<span class="pf-dot"></span>' : ""}${t.pinned ? `<span style="color:${c.c};display:inline-flex">${IC.pin}</span>` : ""}${t.locked ? `<span style="color:var(--ink2);display:inline-flex">${IC.lock}</span>` : ""}<span>${esc(t.title)}</span></div>
          <div class="pf-row-s">${esc(String(t.body).slice(0, 120))}</div>
          <div class="pf-meta">
            <span class="pf-tag" style="--tc:${c.c}">${IC[c.i]}${esc(catName(t.catId))}</span>
            ${t.kind === "task" ? `<span class="pf-tag" style="--tc:#7c3aed">${IC.check}${esc(tr("Задание", "Vazifa"))}</span>` : ""}
            ${dueChip(t)}
            <span class="pf-mi">${esc(uname(t.authorId))}</span>
            <span class="pf-mi">${IC.clock}${esc(ago(last ? last.createdAt : t.createdAt))}</span>
            <span class="pf-mi">${IC.eye}${t.views || 0}</span>
            ${(t.likes || []).length ? `<span class="pf-mi">${IC.heart}${t.likes.length}</span>` : ""}
            ${t.answerPostId ? `<span class="pf-tag" style="--tc:#10b981">${IC.award}${esc(tr("Есть решение", "Yeçim bor"))}</span>` : ""}
          </div>
          ${t.kind === "task" && pr.total ? `<div style="display:flex;align-items:center;gap:8px;margin-top:8px"><span class="pf-tp"><i style="width:${pr.pct}%"></i></span><span class="pf-mi">${pr.done}/${pr.total}</span></div>` : ""}
        </div>
        <div class="pf-row-r">
          <div><div class="pf-cnt">${ps.length}</div><div class="pf-cnt-l">${esc(tr("ответов", "javob"))}</div></div>
          ${last ? `<div class="pf-av sm" title="${esc(uname(last.authorId))}">${uphoto(last.authorId) ? `<img src="${esc(uphoto(last.authorId))}" alt="">` : esc(initials(uname(last.authorId)))}</div>` : ""}
        </div>
      </div>`;
    }).join("");
    box.querySelectorAll("[data-thread]").forEach(r => r.onclick = () => openThread(r.dataset.thread));
  }

  /* ---------------- render: thread ---------------- */
  function renderThreadHead() {
    const t = DB.threads.find(x => x.id === S.threadId);
    const box = root.querySelector("#pfThreadHead");
    if (!t || !box) return;
    const c = cat(t.catId), u = me();
    const canMod = u && (t.authorId === u.id || isAdmin());
    const liked = u && (t.likes || []).includes(u.id);
    box.innerHTML = `<div class="pf-thead">
      <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
        <button type="button" class="pf-act" id="pfBack">${IC.back}${esc(tr("К списку", "Röyxatga"))}</button>
        <span class="pf-tag" style="--tc:${c.c}">${IC[c.i]}${esc(catName(t.catId))}</span>
        ${t.kind === "task" ? `<span class="pf-tag" style="--tc:#7c3aed">${IC.check}${esc(tr("Задание", "Vazifa"))}</span>` : ""}
        ${t.pinned ? `<span class="pf-tag" style="--tc:#f59e0b">${IC.pin}${esc(tr("Закреплено", "Mahkamlangan"))}</span>` : ""}
        ${t.locked ? `<span class="pf-tag" style="--tc:#ef4444">${IC.lock}${esc(tr("Закрыто", "Yopilgan"))}</span>` : ""}
      </div>
      <div class="pf-ttl">${esc(t.title)}</div>
      <div style="display:flex;align-items:center;gap:9px;margin-bottom:10px;flex-wrap:wrap">
        <span class="pf-av sm">${uphoto(t.authorId) ? `<img src="${esc(uphoto(t.authorId))}" alt="">` : esc(initials(uname(t.authorId)))}</span>
        <span style="font-size:12.5px;font-weight:800">${esc(uname(t.authorId))}</span>
        <span class="pf-mi">${IC.clock}${esc(ago(t.createdAt))}</span>
        <span class="pf-mi">${IC.eye}${t.views || 0}</span>
      </div>
      <div class="pf-body">${esc(t.body)}</div>
      <div class="pf-acts">
        <button type="button" class="pf-act ${liked ? "on" : ""}" data-a="like">${IC.heart}${(t.likes || []).length}</button>
        ${isAdmin() ? `<button type="button" class="pf-act ${t.pinned ? "on" : ""}" data-a="pin">${IC.pin}${esc(t.pinned ? tr("Открепить", "Mahkamlashni bekor") : tr("Закрепить", "Mahkamlash"))}</button>` : ""}
        ${isAdmin() ? `<button type="button" class="pf-act ${t.locked ? "on" : ""}" data-a="lock">${t.locked ? IC.unlock : IC.lock}${esc(t.locked ? tr("Открыть", "Oçiş") : tr("Закрыть", "Yopiş"))}</button>` : ""}
        ${canMod ? `<button type="button" class="pf-act" data-a="edit">${IC.edit}${esc(tr("Изменить", "Tahrirlaş"))}</button>` : ""}
        ${canMod ? `<button type="button" class="pf-act danger" data-a="del">${IC.trash}${esc(tr("Удалить", "Öçiriş"))}</button>` : ""}
      </div>
    </div>`;
    box.querySelector("#pfBack").onclick = () => { S.view = "list"; S.threadId = null; sound("tap"); render(); };
    box.querySelectorAll("[data-a]").forEach(b => b.onclick = () => threadAction(b.dataset.a, t));
  }
  function renderTaskPanel() {
    const t = DB.threads.find(x => x.id === S.threadId);
    const box = root.querySelector("#pfTask");
    if (!box) return;
    if (!t || t.kind !== "task" || !t.task) { box.innerHTML = ""; return; }
    const pr = taskProgress(t), u = me();
    const canEdit = u && (t.authorId === u.id || isAdmin() || (t.task.assignees || []).includes(u.id));
    box.innerHTML = `<div class="pf-task">
      <div class="pf-task-h">
        <span class="pf-task-t">${esc(tr("Задание", "Vazifa"))}</span>
        ${dueChip(t)}
        <span class="pf-mi">${pr.done}/${pr.total} · ${pr.pct}%</span>
        <span style="flex:1"></span>
        ${canEdit ? `<button type="button" class="pf-act ${t.task.status === "done" ? "on" : ""}" data-ta="status">${IC.check}${esc(t.task.status === "done" ? tr("Вернуть в работу", "İşka qaytariş") : tr("Отметить выполненным", "Bajarilgan deb belgilaş"))}</button>` : ""}
      </div>
      <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:10px">
        <span class="pf-mi">${IC.users}${esc(tr("Исполнители", "Ijroçilar"))}:</span>
        <span class="pf-assignees">${(t.task.assignees || []).map(id => `<span class="pf-tag" style="--tc:var(--a)">${esc(uname(id))}</span>`).join("") || `<span class="pf-mi">${esc(tr("не назначены", "biriktirilmagan"))}</span>`}</span>
        <span class="pf-mi">${IC.clock}${esc(tr("Срок", "Muddat"))}: ${esc(fmtDate(t.task.deadline))}</span>
      </div>
      <div class="pf-tp" style="width:100%;margin-bottom:10px"><i style="width:${pr.pct}%"></i></div>
      ${(t.task.items || []).map(i => `<div class="pf-chk ${i.done ? "done" : ""}">
        <button type="button" class="pf-box ${i.done ? "on" : ""}" data-item="${esc(i.id)}" ${canEdit ? "" : "disabled"} aria-pressed="${!!i.done}">${i.done ? IC.check : ""}</button>
        <span class="pf-chk-t">${esc(i.text)}${i.done && i.doneBy ? `<span class="pf-chk-m">${esc(uname(i.doneBy))} · ${esc(ago(i.doneAt))}</span>` : ""}</span>
        ${canEdit ? `<button type="button" class="pf-act danger" data-itemdel="${esc(i.id)}" title="${esc(tr("Убрать пункт", "Bandni olib taşlaş"))}">${IC.trash}</button>` : ""}
      </div>`).join("")}
      ${canEdit ? `<div class="pf-item-row" style="margin-top:8px"><input class="pf-inp" id="pfNewItem" placeholder="${esc(tr("Новый пункт чек-листа…", "Yangi çek-list bandi…"))}"><button type="button" class="pf-btn" id="pfAddItem">${IC.plus}</button></div>` : ""}
    </div>`;
    const stBtn = box.querySelector('[data-ta="status"]');
    if (stBtn) stBtn.onclick = () => {
      const next = t.task.status === "done" ? "active" : "done";
      mutate("taskStatus", { id: t.id, status: next }, () => { t.task.status = next; t.updatedAt = Date.now(); });
      syncChatTask(t); sound(next === "done" ? "save" : "tap");
    };
    box.querySelectorAll("[data-item]").forEach(b => b.onclick = () => {
      const it = (t.task.items || []).find(x => x.id === b.dataset.item); if (!it || !u) return;
      mutate("taskItem", { id: t.id, itemId: it.id }, () => {
        it.done = !it.done; it.doneBy = it.done ? u.id : ""; it.doneAt = it.done ? Date.now() : 0; t.updatedAt = Date.now();
      });
      syncChatTask(t); sound("tap");
    });
    box.querySelectorAll("[data-itemdel]").forEach(b => b.onclick = () => {
      const id = b.dataset.itemdel;
      mutate("taskItemDel", { id: t.id, itemId: id }, () => { t.task.items = (t.task.items || []).filter(x => x.id !== id); t.updatedAt = Date.now(); });
      syncChatTask(t); sound("tap");
    });
    const add = box.querySelector("#pfAddItem"), inp = box.querySelector("#pfNewItem");
    if (add && inp) {
      const doAdd = () => {
        const v = inp.value.trim(); if (!v) return;
        const item = { id: uid("i"), text: v, done: false, doneBy: "", doneAt: 0 };
        mutate("taskItemAdd", { id: t.id, item }, () => { t.task.items = (t.task.items || []).concat([item]); t.updatedAt = Date.now(); });
        syncChatTask(t); inp.value = ""; sound("tap");
      };
      add.onclick = doAdd;
      inp.onkeydown = e => { if (e.key === "Enter") { e.preventDefault(); doAdd(); } };
    }
  }
  function renderPosts() {
    const t = DB.threads.find(x => x.id === S.threadId);
    const box = root.querySelector("#pfPosts");
    if (!t || !box) return;
    const u = me(), ps = postsOf(t.id);
    if (!ps.length) {
      box.innerHTML = `<div class="pf-empty" style="padding:26px 16px"><h4>${esc(tr("Пока нет ответов", "Hozirça javoblar yöq"))}</h4><p>${esc(tr("Будьте первым — напишите ответ ниже.", "Birinçi böliñ — quyida javob yozing."))}</p></div>`;
      return;
    }
    box.innerHTML = ps.map(p => {
      const mine = u && p.authorId === u.id, canMod = mine || isAdmin();
      const liked = u && (p.likes || []).includes(u.id);
      const isAns = t.answerPostId === p.id;
      const q = p.replyTo ? DB.posts.find(x => x.id === p.replyTo) : null;
      return `<div class="pf-post ${isAns ? "answer" : ""}" data-post="${esc(p.id)}">
        <div class="pf-av sm">${uphoto(p.authorId) ? `<img src="${esc(uphoto(p.authorId))}" alt="">` : esc(initials(uname(p.authorId)))}</div>
        <div style="flex:1;min-width:0">
          <div class="pf-post-h">
            <span class="pf-post-n">${esc(uname(p.authorId))}</span>
            <span class="pf-post-t">${esc(ago(p.createdAt))}${p.editedAt ? " · " + esc(tr("изменено", "tahrirlangan")) : ""}</span>
            ${isAns ? `<span class="pf-tag" style="--tc:#10b981">${IC.award}${esc(tr("Решение", "Yeçim"))}</span>` : ""}
          </div>
          ${q ? `<div class="pf-quote">${esc(uname(q.authorId))}: ${esc(String(q.body).slice(0, 110))}</div>` : ""}
          <div class="pf-body">${esc(p.body)}</div>
          <div class="pf-acts" style="margin-top:9px;padding-top:8px">
            <button type="button" class="pf-act ${liked ? "on" : ""}" data-pa="like">${IC.heart}${(p.likes || []).length}</button>
            ${!t.locked ? `<button type="button" class="pf-act" data-pa="reply">${IC.reply}${esc(tr("Ответить", "Javob"))}</button>` : ""}
            ${u && (t.authorId === u.id || isAdmin()) ? `<button type="button" class="pf-act ${isAns ? "on" : ""}" data-pa="answer">${IC.award}${esc(isAns ? tr("Снять решение", "Yeçimni bekor") : tr("Отметить решением", "Yeçim deb"))}</button>` : ""}
            ${canMod ? `<button type="button" class="pf-act" data-pa="edit">${IC.edit}</button>` : ""}
            ${canMod ? `<button type="button" class="pf-act danger" data-pa="del">${IC.trash}</button>` : ""}
          </div>
        </div>
      </div>`;
    }).join("");
    box.querySelectorAll("[data-post]").forEach(row => {
      const p = DB.posts.find(x => x.id === row.dataset.post);
      row.querySelectorAll("[data-pa]").forEach(b => b.onclick = () => postAction(b.dataset.pa, t, p));
    });
  }
  function renderCompose() {
    const t = DB.threads.find(x => x.id === S.threadId);
    const box = root.querySelector("#pfCompose");
    if (!t || !box) return;
    if (t.locked) {
      box.innerHTML = `<div class="pf-hint" style="display:flex;align-items:center;gap:7px">${IC.lock}${esc(tr("Тема закрыта — новые ответы отключены.", "Mavzu yopilgan — yangi javoblar öçirilgan."))}</div>`;
      return;
    }
    box.innerHTML = `${S.replyTo ? `<div class="pf-reply-to">${IC.reply}<span id="pfReplyLbl"></span><button type="button" id="pfReplyX">✕</button></div>` : ""}
      <textarea class="pf-ta" id="pfTa" placeholder="${esc(tr("Написать ответ… (Ctrl+Enter — отправить)", "Javob yozing… (Ctrl+Enter — yuboriş)"))}"></textarea>
      <div class="pf-compose-f">
        <span class="pf-hint">${esc(tr("Ответ увидят все участники форума", "Javobni forumning Barça a’zolari köradi"))}</span>
        <button type="button" class="pf-btn pri" id="pfSend">${IC.send}${esc(tr("Отправить", "Yuboriş"))}</button>
      </div>`;
    const ta = box.querySelector("#pfTa");
    if (S.replyTo) {
      const q = DB.posts.find(x => x.id === S.replyTo);
      const lbl = box.querySelector("#pfReplyLbl");
      if (lbl && q) lbl.textContent = `${uname(q.authorId)}: ${String(q.body).slice(0, 70)}`;
      const x = box.querySelector("#pfReplyX"); if (x) x.onclick = () => { S.replyTo = null; renderCompose(); };
    }
    const send = () => {
      const v = ta.value.trim(); if (!v) { ta.focus(); return; }
      const u = me(); if (!u) return;
      const p = { id: uid("p"), threadId: t.id, authorId: u.id, body: v, createdAt: Date.now(), editedAt: 0, likes: [], replyTo: S.replyTo || "", deleted: false };
      S.replyTo = null;
      mutate("createPost", { post: p }, () => { DB.posts.push(p); t.updatedAt = p.createdAt; });
      sound("save");
      setTimeout(() => { const sc = root.querySelector("#pfScroll"); if (sc) sc.scrollTop = sc.scrollHeight; }, 60);
    };
    box.querySelector("#pfSend").onclick = send;
    ta.onkeydown = e => { if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) { e.preventDefault(); send(); } };
  }

  /* ---------------- actions ---------------- */
  function threadAction(a, t) {
    const u = me(); if (!u) return;
    if (a === "like") {
      mutate("like", { target: "thread", id: t.id }, () => {
        t.likes = t.likes || [];
        const i = t.likes.indexOf(u.id); if (i >= 0) t.likes.splice(i, 1); else t.likes.push(u.id);
      }); sound("tap");
    } else if (a === "pin") {
      mutate("pin", { id: t.id }, () => { t.pinned = !t.pinned; }); sound("tap");
    } else if (a === "lock") {
      mutate("lock", { id: t.id }, () => { t.locked = !t.locked; }); sound("tap");
    } else if (a === "edit") {
      openComposer(t);
    } else if (a === "del") {
      mutate("deleteThread", { id: t.id }, () => { t.deleted = true; t.deletedAt = Date.now(); t.deletedBy = u.id; });
      S.view = "list"; S.threadId = null; render();
      showUndo(tr("Тема удалена (хранится в архиве)", "Mavzu öçirildi (arxivda saqlanadi)"), () => {
        mutate("restoreThread", { id: t.id }, () => { t.deleted = false; });
      });
      sound("tap");
    }
  }
  function postAction(a, t, p) {
    const u = me(); if (!u) return;
    if (a === "like") {
      mutate("like", { target: "post", id: p.id }, () => {
        p.likes = p.likes || [];
        const i = p.likes.indexOf(u.id); if (i >= 0) p.likes.splice(i, 1); else p.likes.push(u.id);
      }); sound("tap");
    } else if (a === "reply") {
      S.replyTo = p.id; renderCompose();
      const ta = root.querySelector("#pfTa"); if (ta) ta.focus();
    } else if (a === "answer") {
      mutate("answer", { id: t.id, postId: p.id }, () => { t.answerPostId = t.answerPostId === p.id ? "" : p.id; }); sound("save");
    } else if (a === "edit") {
      openEditPost(p);
    } else if (a === "del") {
      mutate("deletePost", { id: p.id }, () => { p.deleted = true; p.deletedAt = Date.now(); p.deletedBy = u.id; });
      showUndo(tr("Ответ удалён (хранится в архиве)", "Javob öçirildi (arxivda saqlanadi)"), () => {
        mutate("restorePost", { id: p.id }, () => { p.deleted = false; });
      });
      sound("tap");
    }
  }

  /* ---------------- composer modal ---------------- */
  function openComposer(editThread) {
    const modal = root.querySelector("#pfModal");
    const u = me(); if (!u || !modal) return;
    const isEdit = !!editThread;
    const draft = {
      kind: isEdit ? editThread.kind : "discussion",
      catId: isEdit ? editThread.catId : (CATS.some(c => c.id === S.cat) ? S.cat : "general"),
      title: isEdit ? editThread.title : "",
      body: isEdit ? editThread.body : "",
      deadline: isEdit && editThread.task ? (editThread.task.deadline || "") : "",
      assignees: isEdit && editThread.task ? (editThread.task.assignees || []).slice() : [],
      items: isEdit && editThread.task ? (editThread.task.items || []).map(i => ({ ...i })) : []
    };
    const people = allUsers().filter(x => x && x.id);
    const paint = () => {
      modal.classList.remove("off");
      modal.innerHTML = `<div class="pf-modal-box">
        <div class="pf-modal-h">
          <div class="pf-modal-t">${esc(isEdit ? tr("Изменить тему", "Mavzuni tahrirlaş") : tr("Новая тема", "Yangi mavzu"))}</div>
          <button type="button" class="pf-x" id="pfCmX">${IC.close}</button>
        </div>
        <div class="pf-modal-body">
          <div>
            <span class="pf-lbl">${esc(tr("Тип ветки", "Mavzu turi"))}</span>
            <div class="pf-seg">
              <button type="button" data-kind="discussion" class="${draft.kind === "discussion" ? "on" : ""}">${IC.chat}${esc(tr("Обсуждение", "Muhokama"))}</button>
              <button type="button" data-kind="task" class="${draft.kind === "task" ? "on" : ""}">${IC.check}${esc(tr("Задание", "Vazifa"))}</button>
            </div>
          </div>
          <div class="pf-grid">
            <div><span class="pf-lbl">${esc(tr("Раздел", "Bölim"))}</span>
              <select class="pf-sel" id="pfCmCat" style="width:100%">${CATS.map(c => `<option value="${c.id}" ${draft.catId === c.id ? "selected" : ""}>${esc(tr(c.ru, c.oz))}</option>`).join("")}</select>
            </div>
            <div><span class="pf-lbl">${esc(tr("Автор", "Muallif"))}</span>
              <div class="pf-inp" style="display:flex;align-items:center;gap:8px;font-weight:700">${esc(u.name)}</div>
            </div>
          </div>
          <div><span class="pf-lbl">${esc(tr("Заголовок", "Sarlavha"))}</span>
            <input class="pf-inp" id="pfCmTitle" value="${esc(draft.title)}" placeholder="${esc(tr("О чём тема?", "Mavzu nima haqida?"))}">
          </div>
          <div><span class="pf-lbl">${esc(tr("Сообщение", "Xabar"))}</span>
            <textarea class="pf-ta" id="pfCmBody" placeholder="${esc(tr("Опишите подробно…", "Batafsil yozing…"))}">${esc(draft.body)}</textarea>
          </div>
          ${draft.kind === "task" ? `
          <div class="pf-grid">
            <div><span class="pf-lbl">${esc(tr("Срок", "Muddat"))}</span><input class="pf-inp" type="date" id="pfCmDue" value="${esc(draft.deadline)}"></div>
            <div><span class="pf-lbl">${esc(tr("Пунктов чек-листа", "Çek-list bandlari"))}</span><div class="pf-inp" style="display:flex;align-items:center;font-weight:800">${draft.items.length}</div></div>
          </div>
          <div><span class="pf-lbl">${esc(tr("Исполнители", "Ijroçilar"))}</span>
            <div class="pf-people">${people.map(p => `<button type="button" class="pf-person ${draft.assignees.includes(p.id) ? "on" : ""}" data-as="${esc(p.id)}"><i>${p.photo ? `<img src="${esc(p.photo)}" alt="">` : esc(initials(p.name))}</i>${esc(p.name)}</button>`).join("") || `<span class="pf-hint">${esc(tr("Список сотрудников пуст", "Xodimlar röyxati boş"))}</span>`}</div>
          </div>
          <div><span class="pf-lbl">${esc(tr("Чек-лист", "Çek-list"))}</span>
            ${draft.items.map((i, ix) => `<div class="pf-item-row"><input class="pf-inp" data-it="${ix}" value="${esc(i.text)}"><button type="button" class="pf-btn icon" data-itdel="${ix}">${IC.trash}</button></div>`).join("")}
            <div class="pf-item-row"><input class="pf-inp" id="pfCmItem" placeholder="${esc(tr("Добавить пункт…", "Band qöşiş…"))}"><button type="button" class="pf-btn icon" id="pfCmAdd">${IC.plus}</button></div>
          </div>` : ""}
          <div id="pfCmErr"></div>
        </div>
        <div class="pf-modal-f">
          <button type="button" class="pf-btn" id="pfCmCancel">${esc(tr("Отмена", "Bekor"))}</button>
          <button type="button" class="pf-btn pri" id="pfCmSave">${IC.send}${esc(isEdit ? tr("Сохранить", "Saqlaş") : tr("Создать тему", "Mavzu yaratiş"))}</button>
        </div>
      </div>`;
      const grab = () => {
        const t = modal.querySelector("#pfCmTitle"), b = modal.querySelector("#pfCmBody"), c = modal.querySelector("#pfCmCat"), d = modal.querySelector("#pfCmDue");
        if (t) draft.title = t.value; if (b) draft.body = b.value; if (c) draft.catId = c.value; if (d) draft.deadline = d.value;
        modal.querySelectorAll("[data-it]").forEach(inp => { const ix = Number(inp.dataset.it); if (draft.items[ix]) draft.items[ix].text = inp.value; });
        const ni = modal.querySelector("#pfCmItem"); if (ni) draft.newItem = ni.value;
      };
      modal.querySelectorAll("[data-kind]").forEach(b => b.onclick = () => { grab(); draft.kind = b.dataset.kind; if (draft.kind === "task" && !CATS.some(c => c.id === draft.catId)) draft.catId = "tasks"; paint(); });
      modal.querySelectorAll("[data-as]").forEach(b => b.onclick = () => {
        grab(); const id = b.dataset.as;
        const i = draft.assignees.indexOf(id); if (i >= 0) draft.assignees.splice(i, 1); else draft.assignees.push(id);
        paint();
      });
      modal.querySelectorAll("[data-itdel]").forEach(b => b.onclick = () => { grab(); draft.items.splice(Number(b.dataset.itdel), 1); paint(); });
      const addBtn = modal.querySelector("#pfCmAdd");
      if (addBtn) {
        const addItem = () => { grab(); const v = String(draft.newItem || "").trim(); if (!v) return; draft.items.push({ id: uid("i"), text: v, done: false, doneBy: "", doneAt: 0 }); draft.newItem = ""; paint(); };
        addBtn.onclick = addItem;
        const ni = modal.querySelector("#pfCmItem");
        if (ni) ni.onkeydown = e => { if (e.key === "Enter") { e.preventDefault(); addItem(); } };
      }
      const close = () => { modal.classList.add("off"); modal.innerHTML = ""; };
      modal.querySelector("#pfCmX").onclick = close;
      modal.querySelector("#pfCmCancel").onclick = close;
      modal.onclick = e => { if (e.target === modal) close(); };
      modal.querySelector("#pfCmSave").onclick = () => {
        grab();
        const err = modal.querySelector("#pfCmErr");
        if (!draft.title.trim() || !draft.body.trim()) {
          err.innerHTML = `<div class="pf-err">${esc(tr("Заполните заголовок и сообщение.", "Sarlavha va xabarni töldiring."))}</div>`;
          return;
        }
        if (isEdit) {
          const patch = { title: draft.title.trim(), body: draft.body.trim(), catId: draft.catId, kind: draft.kind };
          if (draft.kind === "task") patch.task = { assignees: draft.assignees.slice(), deadline: draft.deadline, items: draft.items.filter(i => i.text.trim()), status: (editThread.task && editThread.task.status) || "active" };
          mutate("updateThread", { id: editThread.id, patch }, () => { Object.assign(editThread, patch); editThread.updatedAt = Date.now(); });
          if (draft.kind === "task") syncChatTask(editThread);
          close(); sound("save");
        } else {
          const t = {
            id: uid("t"), catId: draft.kind === "task" ? (draft.catId === "general" ? "tasks" : draft.catId) : draft.catId,
            kind: draft.kind, title: draft.title.trim(), body: draft.body.trim(), authorId: u.id,
            createdAt: Date.now(), updatedAt: Date.now(), pinned: false, locked: false, likes: [], views: 1, tags: [], answerPostId: "", deleted: false
          };
          if (draft.kind === "task") t.task = { assignees: draft.assignees.slice(), deadline: draft.deadline, items: draft.items.filter(i => i.text.trim()), status: "active" };
          mutate("createThread", { thread: t }, () => { DB.threads.unshift(t); });
          if (t.kind === "task") syncChatTask(t);
          close(); sound("save");
          openThread(t.id, true);
        }
      };
      const f = modal.querySelector("#pfCmTitle"); if (f) f.focus();
    };
    paint();
  }
  function openEditPost(p) {
    const modal = root.querySelector("#pfModal");
    modal.classList.remove("off");
    modal.innerHTML = `<div class="pf-modal-box" style="max-width:540px">
      <div class="pf-modal-h"><div class="pf-modal-t">${esc(tr("Изменить ответ", "Javobni tahrirlaş"))}</div><button type="button" class="pf-x" id="pfEpX">${IC.close}</button></div>
      <div class="pf-modal-body"><textarea class="pf-ta" id="pfEpTa" style="min-height:140px">${esc(p.body)}</textarea></div>
      <div class="pf-modal-f"><button type="button" class="pf-btn" id="pfEpC">${esc(tr("Отмена", "Bekor"))}</button><button type="button" class="pf-btn pri" id="pfEpS">${esc(tr("Сохранить", "Saqlaş"))}</button></div>
    </div>`;
    const close = () => { modal.classList.add("off"); modal.innerHTML = ""; };
    modal.querySelector("#pfEpX").onclick = close;
    modal.querySelector("#pfEpC").onclick = close;
    modal.onclick = e => { if (e.target === modal) close(); };
    modal.querySelector("#pfEpS").onclick = () => {
      const v = modal.querySelector("#pfEpTa").value.trim(); if (!v) return;
      mutate("updatePost", { id: p.id, body: v }, () => { p.body = v; p.editedAt = Date.now(); });
      close(); sound("save");
    };
    modal.querySelector("#pfEpTa").focus();
  }

  /* ---------------- open / render ---------------- */
  function openThread(id, skipView) {
    S.threadId = id; S.view = "thread"; S.replyTo = null;
    const t = DB.threads.find(x => x.id === id);
    if (t) {
      const u = me();
      mutate("read", { threadId: id }, () => {
        t.views = (t.views || 0) + 1;
        if (u) { DB.reads[u.id] = DB.reads[u.id] || {}; DB.reads[u.id][id] = Date.now(); }
      });
    }
    if (!skipView) sound("tap");
    render();
  }
  function render() {
    if (!root || root.classList.contains("off")) return;
    renderRail();
    const listWrap = root.querySelector("#pfListWrap");
    const threadWrap = root.querySelector("#pfThreadWrap");
    if (S.view === "list") {
      listWrap.style.display = ""; threadWrap.style.display = "none";
      renderList();
    } else {
      listWrap.style.display = "none"; threadWrap.style.display = "";
      renderThreadHead(); renderTaskPanel(); renderPosts(); renderCompose();
    }
    const st1 = root.querySelector("#pfStatT"), st2 = root.querySelector("#pfStatP"), mode = root.querySelector("#pfMode");
    if (st1) st1.textContent = liveThreads().length;
    if (st2) st2.textContent = DB.posts.filter(p => !p.deleted).length;
    if (mode) {
      mode.className = "pf-mode " + (S.mode === "cloud" ? "cloud" : "local");
      mode.innerHTML = (S.mode === "cloud" ? IC.cloud : IC.disk) + esc(S.mode === "cloud" ? tr("Google Drive", "Google Drive") : tr("Локально", "Mahalliy"));
    }
    const sub = root.querySelector("#pfSub");
    if (sub) sub.textContent = S.error || tr("Ветки, задания и обсуждения команды", "Jamoa mavzulari, vazifalari va muhokamalari");
    renderUndo(); updateBadge();
  }
  async function refresh(soft) {
    if (!soft) { S.loading = true; render(); }
    try {
      const j = await call("forum_load", {});
      adopt(j); S.mode = "cloud"; S.error = "";
    } catch (e) {
      const had = loadLocal();
      S.mode = "local";
      if (!had) seedDemo();
      S.error = tr("Облако недоступно — локальный режим, данные сохраняются в браузере", "Bulut mavjud emas — mahalliy rejim, ma’lumotlar brauzerda saqlanadi");
    }
    S.loading = false; render();
  }
  function buildShell() {
    if (root) return root;
    ensureStyles();
    root = document.createElement("div");
    root.id = ROOT_ID; root.className = "modal-backdrop off";
    root.setAttribute("role", "dialog"); root.setAttribute("aria-modal", "true");
    root.addEventListener("click", e => { if (e.target === root) closeForum(); });
    document.body.appendChild(root);
    return root;
  }
  function openForum() {
    const u = me(); if (!u) return;
    buildShell();
    lastFocus = document.activeElement;
    root.innerHTML = `<div class="pf-shell">
      <div class="pf-head">
        <span class="pf-logo">${IC.forum}</span>
        <div style="min-width:0">
          <div class="pf-h1">${esc(tr("Форум портала", "Portal forumi"))}</div>
          <div class="pf-h2"><span class="pf-mode cloud" id="pfMode"></span><span id="pfSub"></span></div>
        </div>
        <div class="pf-hstat">
          <span class="pf-stat">${IC.chat}<b id="pfStatT">0</b> ${esc(tr("тем", "mavzu"))}</span>
          <span class="pf-stat">${IC.reply}<b id="pfStatP">0</b> ${esc(tr("ответов", "javob"))}</span>
          <button type="button" class="pf-btn icon" id="pfRefresh" title="${esc(tr("Обновить", "Yangilaş"))}">${IC.refresh}</button>
          <button type="button" class="pf-x" id="pfClose" aria-label="${esc(tr("Закрыть", "Yopiş"))}">${IC.close}</button>
        </div>
      </div>
      <div class="pf-main">
        <div class="pf-rail" id="pfRail"></div>
        <div class="pf-content">
          <div id="pfListWrap" style="display:flex;flex-direction:column;min-height:0;flex:1">
            <div class="pf-tools">
              <span class="pf-search">${IC.search}<input class="pf-inp" id="pfQ" placeholder="${esc(tr("Поиск по темам и ответам…", "Mavzu va javoblardan qidiriş…"))}"></span>
              <select class="pf-sel" id="pfSort">
                <option value="active">${esc(tr("Активные", "Faol"))}</option>
                <option value="new">${esc(tr("Новые", "Yangi"))}</option>
                <option value="popular">${esc(tr("Популярные", "Ommabop"))}</option>
                <option value="unanswered">${esc(tr("Без ответа", "Javobsiz"))}</option>
              </select>
              <button type="button" class="pf-btn pri" id="pfNew">${IC.plus}${esc(tr("Новая тема", "Yangi mavzu"))}</button>
            </div>
            <div class="pf-scroll" id="pfScroll"></div>
          </div>
          <div id="pfThreadWrap" style="display:none;flex-direction:column;min-height:0;flex:1">
            <div class="pf-scroll" id="pfThreadScroll">
              <div id="pfThreadHead"></div><div id="pfTask"></div><div id="pfPosts"></div>
            </div>
            <div class="pf-compose" id="pfCompose"></div>
          </div>
        </div>
      </div>
      <div class="pf-undo off" id="pfUndo"></div>
      <div class="pf-modal off" id="pfModal"></div>
    </div>`;
    root.classList.remove("off");
    requestAnimationFrame(() => root.classList.add("on"));
    root.querySelector("#pfClose").onclick = closeForum;
    root.querySelector("#pfRefresh").onclick = () => { refresh(true); sound("tap"); };
    root.querySelector("#pfNew").onclick = () => openComposer();
    const q = root.querySelector("#pfQ");
    q.value = S.q;
    q.oninput = () => { S.q = q.value; renderList(); };
    const sort = root.querySelector("#pfSort");
    sort.value = S.sort;
    sort.onchange = () => { S.sort = sort.value; renderList(); sound("tap"); };
    S.view = "list"; S.threadId = null;
    refresh(false);
    if (pollT) clearInterval(pollT);
    pollT = setInterval(() => { if (!document.hidden && root && !root.classList.contains("off") && S.mode === "cloud") refresh(true); }, 25000);
    setTimeout(() => { const c = root.querySelector("#pfClose"); if (c) c.focus({ preventScroll: true }); }, 80);
    sound("tap");
  }
  function closeForum() {
    if (!root || root.classList.contains("off")) return;
    root.classList.remove("on"); sound("tap");
    if (pollT) { clearInterval(pollT); pollT = null; }
    setTimeout(() => { root.classList.add("off"); root.innerHTML = ""; if (lastFocus && lastFocus.focus) { try { lastFocus.focus({ preventScroll: true }); } catch (_) {} } }, reduce() ? 0 : 240);
  }

  document.addEventListener("keydown", e => {
    if (!root || root.classList.contains("off")) return;
    if (e.key === "Escape") {
      const m = root.querySelector("#pfModal");
      if (m && !m.classList.contains("off")) { m.classList.add("off"); m.innerHTML = ""; return; }
      e.preventDefault(); closeForum();
    }
    if (e.key === "/" && !/input|textarea|select/i.test((document.activeElement || {}).tagName || "")) {
      const q = root.querySelector("#pfQ"); if (q) { e.preventDefault(); q.focus(); }
    }
  });
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && root && !root.classList.contains("off") && S.mode === "cloud") refresh(true);
  });

  let bindT = null;
  function scheduleBind() { if (bindT) return; bindT = setTimeout(() => { bindT = null; try { injectTopButton(); } catch (_) {} }, 200); }
  if (typeof MutationObserver !== "undefined") new MutationObserver(scheduleBind).observe(document.body, { childList: true, subtree: true });
  ["renderAllViews", "updateHeaderAndGreeting", "setLanguage", "renderDashboard"].forEach(fn => {
    const orig = window[fn];
    if (typeof orig !== "function" || orig.__pfWrapped) return;
    const w = function () {
      const r = orig.apply(this, arguments);
      try {
        scheduleBind();
        const b = document.getElementById("pfTopBtn");
        if (b) { const l = b.querySelector(".pf-lbl"); if (l) l.textContent = tr("Форум", "Forum"); b.title = tr("Форум портала", "Portal forumi"); }
        if (root && !root.classList.contains("off")) {
          const h1 = root.querySelector(".pf-h1"); if (h1) h1.textContent = tr("Форум портала", "Portal forumi");
          render();
        }
      } catch (_) {}
      return r;
    };
    w.__pfWrapped = true; window[fn] = w;
  });

  const origGS = window.renderGlobalSearchResults;
  if (typeof origGS === "function" && !origGS.__pfWrapped) {
    const w = function (q) {
      const s = String(q || "").trim().toLowerCase();
      const box = document.getElementById("globalSearchResults");
      if (box && (s.startsWith("/форум") || s.startsWith("/forum"))) {
        box.innerHTML = `<div class="gs-group-title">${esc(tr("Форум", "Forum"))}</div>
          <div class="gs-item" onclick="closeModal('globalSearchModal'); window.openPortalForum();">
            <div><div class="gs-item-title">${esc(tr("Открыть форум портала", "Portal forumini oçiş"))}</div>
            <div class="gs-item-sub">${esc(tr("Ветки, задания, обсуждения команды", "Mavzular, vazifalar, jamoa muhokamalari"))}</div></div>
            <span class="badge-pill">${esc(tr("Форум", "Forum"))}</span></div>`;
        return;
      }
      return origGS.apply(this, arguments);
    };
    w.__pfWrapped = true; window.renderGlobalSearchResults = w;
  }

  window.openPortalForum = openForum;
  window.closePortalForum = closeForum;

  ensureStyles();
  loadLocal();
  scheduleBind();
  if (me()) { injectTopButton(); resolveApi().then(u => { if (u && token()) call("forum_load", {}).then(j => { adopt(j); S.mode = "cloud"; updateBadge(); }).catch(() => {}); }); }
})();