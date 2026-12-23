// ==================== MYTUTORS · FORUM v7 (js/portal-forum.js) ====================
// v7: системные ветки (Документ-радар) больше не появляются в форуме и не воскресаут.
//  • постоянный реестр системных веток (SYS) — распознавание по id, заголовку и паре;
//  • ветка-клон радара скрывается мгновенно и мягко удаляется на сервере;
//  • чат-задачи, созданные форумом из радара, удаляются с надгробием;
//  • настоящие напоминания радара остаются только в чате;
//  • кнопка «Вычистить системные ветки» с счётчиком в шапке.
(function initPortalForum() {
  if (window.__pfLoaded) return;
  window.__pfLoaded = true;

  const ROOT_ID = "pfRoot";
  const STYLE_ID = "pfStyles";
  const CHAT_STYLE_ID = "pfChatSyncStyles";
  const LS_KEY = "mytutors_forum_local_v1_";
  const LINK_KEY = "mytutors_forum_chat_links_v1";
  const SIG_KEY = "mytutors_forum_sync_sig_v1";
  const PAIR_KEY = "mytutors_forum_task_pairs_v1";
  const DEAD_KEY = "mytutors_forum_dead_tasks_v1";
  const SYS_KEY = "mytutors_forum_system_threads_v1";
  const LEDGER_KEY = "mytutors_r2_asset_ledger_v1";
  const API_CACHE = "mytutors_auth_keys_map_v1";
  const Z = 1840;
  const MAX_ATT = 6;
  const IMG_MAX = 5 * 1024 * 1024;
  const DOC_MAX = 15 * 1024 * 1024;
  const LEDGER_MAX = 500;
  const SYS_TITLE_RE = /документ[\s-]*радар|hujjat\s+radari|doc[\s-]*radar/i;
  const SYS_ID_RE = /^t_.*docradar/i;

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
  function fmtSize(b) {
    const n = Number(b) || 0;
    if (!n) return "";
    if (n < 1024) return n + " B";
    if (n < 1048576) return (n / 1024).toFixed(0) + " KB";
    return (n / 1048576).toFixed(1) + " MB";
  }
  function normTxt(s) { return String(s || "").replace(/\s+/g, " ").trim(); }
  function workerBase() {
    try { if (typeof TELEGRAM_WORKER_URL === "string" && TELEGRAM_WORKER_URL.trim()) return TELEGRAM_WORKER_URL.trim().replace(/\/+$/, ""); } catch (_) {}
    return "https://mytutors-parser.lanigirodesigner.workers.dev";
  }
  function saveChat() {
    try { if (typeof saveState === "function") saveState(); } catch (_) {}
    try { if (typeof syncChatHubToCloud === "function") syncChatHubToCloud(); } catch (_) {}
  }
  function isDataUrl(s) { return /^data:[^;]+;base64,/i.test(String(s || "")); }
  function isHttpUrl(s) { return /^https?:\/\//i.test(String(s || "")); }

  /* ---------------- persistent stores ---------------- */
  let LINKS = { p2c: {}, c2p: {} }, SIGS = {}, PAIR = { t2c: {}, c2t: {} }, DEAD = {}, SYS = {};
  try { const l = JSON.parse(localStorage.getItem(LINK_KEY) || "null"); if (l && typeof l === "object") LINKS = { p2c: l.p2c || {}, c2p: l.c2p || {} }; } catch (_) {}
  try { const g = JSON.parse(localStorage.getItem(SIG_KEY) || "null"); if (g && typeof g === "object") SIGS = g; } catch (_) {}
  try { const p = JSON.parse(localStorage.getItem(PAIR_KEY) || "null"); if (p && typeof p === "object") PAIR = { t2c: p.t2c || {}, c2t: p.c2t || {} }; } catch (_) {}
  try { const d = JSON.parse(localStorage.getItem(DEAD_KEY) || "null"); if (d && typeof d === "object") DEAD = d; } catch (_) {}
  try { const y = JSON.parse(localStorage.getItem(SYS_KEY) || "null"); if (y && typeof y === "object") SYS = y; } catch (_) {}
  function saveLinks() { try { localStorage.setItem(LINK_KEY, JSON.stringify(LINKS)); } catch (_) {} }
  function saveSigs() { try { localStorage.setItem(SIG_KEY, JSON.stringify(SIGS)); } catch (_) {} }
  function savePairs() { try { localStorage.setItem(PAIR_KEY, JSON.stringify(PAIR)); } catch (_) {} }
  function saveDead() { try { localStorage.setItem(DEAD_KEY, JSON.stringify(DEAD)); } catch (_) {} }
  function saveSys() { try { localStorage.setItem(SYS_KEY, JSON.stringify(SYS)); } catch (_) {} }
  function pairSet(tid, cid) { PAIR.t2c[tid] = cid; PAIR.c2t[cid] = tid; savePairs(); }
  function pairDrop(tid) {
    const cid = PAIR.t2c[tid];
    delete PAIR.t2c[tid];
    if (cid) delete PAIR.c2t[cid];
    savePairs();
    return cid;
  }
  function killChat(cid) { if (!cid) return; DEAD[cid] = Date.now(); saveDead(); }
  function markSys(tid) { if (!tid || SYS[tid]) return false; SYS[tid] = Date.now(); saveSys(); return true; }

  /* ---------------- asset ledger ---------------- */
  let LEDGER = {};
  let REUSE_COUNT = 0;
  try {
    const raw = JSON.parse(localStorage.getItem(LEDGER_KEY) || "null");
    if (raw && typeof raw === "object") { LEDGER = raw.map || {}; REUSE_COUNT = Number(raw.reuse) || 0; }
  } catch (_) {}
  function saveLedger() {
    try {
      const keys = Object.keys(LEDGER);
      if (keys.length > LEDGER_MAX) {
        keys.sort((a, b) => (LEDGER[a].ts || 0) - (LEDGER[b].ts || 0));
        keys.slice(0, keys.length - LEDGER_MAX).forEach(k => { delete LEDGER[k]; });
      }
      localStorage.setItem(LEDGER_KEY, JSON.stringify({ map: LEDGER, reuse: REUSE_COUNT }));
    } catch (_) {}
  }
  function fnv(str) {
    let h = 0x811c9dc5;
    const step = Math.max(1, Math.floor(str.length / 200000));
    for (let i = 0; i < str.length; i += step) {
      h ^= str.charCodeAt(i);
      h = (h + ((h << 1) + (h << 4) + (h << 7) + (h << 8) + (h << 24))) >>> 0;
    }
    return ("00000000" + h.toString(16)).slice(-8) + "_" + str.length.toString(16);
  }
  async function hashOf(str) {
    const s = String(str || "");
    try {
      if (window.crypto && crypto.subtle && window.TextEncoder) {
        const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s));
        return Array.from(new Uint8Array(buf)).map(b => ("0" + b.toString(16)).slice(-2)).join("");
      }
    } catch (_) {}
    return fnv(s);
  }
  function ledgerGet(hash) { const e = LEDGER[hash]; return e && isHttpUrl(e.url) ? e : null; }
  function ledgerPut(hash, entry) { LEDGER[hash] = Object.assign({ ts: Date.now() }, entry); saveLedger(); }
  function markReuse(entry) {
    REUSE_COUNT++; saveLedger(); updateReuseChip();
    toast(tr(`♻︎ «${entry.name}» уже в хранилище — повторная загрузка не потребовалась`, `♻︎ «${entry.name}» allaqachon omborda — qayta yuklanmadi`));
  }
  function attIdFor(hash) { return "a_" + String(hash).slice(0, 16); }
  function uploadEndpointOf(u) {
    const s = String(u || "");
    if (!/\/upload(-file)?(\?|$)/i.test(s)) return null;
    return /\/upload-file(\?|$)/i.test(s) ? "file" : "image";
  }
  function installFetchDedupe() {
    if (window.__pfFetchPatched || typeof window.fetch !== "function") return;
    const orig = window.fetch.bind(window);
    window.__pfFetchPatched = true;
    window.fetch = async function (input, init) {
      try {
        const url = typeof input === "string" ? input : (input && input.url) || "";
        const kind = uploadEndpointOf(url);
        const method = String((init && init.method) || (input && input.method) || "GET").toUpperCase();
        const body = init && typeof init.body === "string" ? init.body : null;
        if (kind && method === "POST" && body && body.indexOf("dataUrl") >= 0) {
          let parsed = null;
          try { parsed = JSON.parse(body); } catch (_) {}
          const dataUrl = parsed && parsed.dataUrl;
          if (dataUrl && isDataUrl(dataUrl)) {
            const hash = await hashOf(dataUrl);
            const hit = ledgerGet(hash);
            if (hit) {
              markReuse(hit);
              return new Response(JSON.stringify({ ok: true, url: hit.url, key: hit.key || "", name: hit.name, mime: hit.mime, size: hit.size, reused: true }), { status: 200, headers: { "Content-Type": "application/json" } });
            }
            const res = await orig(input, init);
            try {
              const j = await res.clone().json();
              if (j && j.ok && j.url) {
                ledgerPut(hash, {
                  url: j.url, key: j.key || "", name: j.name || (parsed && parsed.fileName) || (kind === "image" ? "image.jpg" : "file"),
                  mime: j.mime || (dataUrl.match(/^data:([^;]+)/) || [])[1] || "", size: Number(j.size) || 0,
                  kind: kind === "image" ? "image" : "file"
                });
              }
            } catch (_) {}
            return res;
          }
        }
      } catch (_) {}
      return orig(input, init);
    };
  }

  /* ---------------- catalog / icons ---------------- */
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
    forum: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5h13a2 2 0 0 1 2 2v6a2 2 0 0 1 -2 2h-6l-4 3v-3h-3a2 2 0 0 1 -2 -2v-6a2 2 0 0 1 2 -2z"/><path d="M8 9h7"/><path d="M8 12h4"/></svg>`,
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
    chev: `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6l6 -6"/></svg>`,
    pin: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M15 4.5l-4 4l-4 1.5l-1.5 1.5l7 7l1.5 -1.5l1.5 -4l4 -4"/><path d="M9 15l-4.5 4.5"/><path d="M14.5 4l5.5 5.5"/></svg>`,
    lock: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M5 13a2 2 0 0 1 2 -2h10a2 2 0 0 1 2 2v6a2 2 0 0 1 -2 2h-10a2 2 0 0 1 -2 -2z"/><path d="M11 16a1 1 0 1 0 2 0a1 1 0 0 0 -2 0"/><path d="M8 11v-4a4 4 0 1 1 8 0v4"/></svg>`,
    unlock: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M5 13a2 2 0 0 1 2 -2h10a2 2 0 0 1 2 2v6a2 2 0 0 1 -2 2h-10a2 2 0 0 1 -2 -2z"/><path d="M11 16a1 1 0 1 0 2 0a1 1 0 0 0 -2 0"/><path d="M8 11v-5a4 4 0 0 1 8 0"/></svg>`,
    heart: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M19.5 12.572l-7.5 7.428l-7.5 -7.428a5 5 0 1 1 7.5 -6.566a5 5 0 1 1 7.5 6.572"/></svg>`,
    reply: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M9 14l-4 -4l4 -4"/><path d="M5 10h11a4 4 0 1 1 0 8h-1"/></svg>`,
    edit: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M7 7h-1a2 2 0 0 0 -2 2v9a2 2 0 0 0 2 2h9a2 2 0 0 0 2 -2v-1"/><path d="M20.385 6.585a2.1 2.1 0 0 0 -2.97 -2.97l-8.415 8.385v3h3z"/><path d="M16 5l3 3"/></svg>`,
    trash: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2 -2l1 -12"/><path d="M9 7v-3a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v3"/></svg>`,
    broom: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M19 3l-7 7"/><path d="M13 9l-6.5 6.5a3.5 3.5 0 0 0 -1 2.5v3h3a3.5 3.5 0 0 0 2.5 -1l6.5 -6.5"/><path d="M9 13l4 4"/><path d="M5 21l-2 -2"/></svg>`,
    award: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 9m-6 0a6 6 0 1 0 12 0a6 6 0 1 0 -12 0"/><path d="M12 15l3.4 5.89l1.598 -3.233l3.598 .232l-3.4 -5.889"/><path d="M6.802 12l-3.4 5.89l3.598 -.233l1.598 3.232l3.4 -5.889"/></svg>`,
    cloud: `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M6.657 18c-2.572 0 -4.657 -2.086 -4.657 -4.657c0 -2.571 2.085 -4.657 4.657 -4.657c.28 0 .554 .025 .821 .073a6.5 6.5 0 0 1 12.022 3.42c.29 -.038 .585 -.058 .885 -.058c2.209 0 4 1.791 4 4s-1.791 4 -4 4z"/></svg>`,
    disk: `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0"/><path d="M12 12m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"/><path d="M7 12a5 5 0 0 1 5 -5"/></svg>`,
    send: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 14l11 -11"/><path d="M21 3l-6.5 18a.55 .55 0 0 1 -1 0l-3.5 -7l-7 -3.5a.55 .55 0 0 1 0 -1z"/></svg>`,
    clock: `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0"/><path d="M12 7v5l3 2"/></svg>`,
    users: `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M9 7m-4 0a4 4 0 1 0 8 0a4 4 0 1 0 -8 0"/><path d="M3 21v-2a4 4 0 0 1 4 -4h4a4 4 0 0 1 4 4v2"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/><path d="M21 21v-2a4 4 0 0 0 -3 -3.85"/></svg>`,
    refresh: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 11a8.1 8.1 0 0 0 -15.5 -2m-.5 -4v4h4"/><path d="M4 13a8.1 8.1 0 0 0 15.5 2m.5 4v-4h-4"/></svg>`,
    eye: `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M10 12a2 2 0 1 0 4 0a2 2 0 0 0 -4 0"/><path d="M21 12c-2.4 4 -5.4 6 -9 6c-3.6 0 -6.6 -2 -9 -6c2.4 -4 5.4 -6 9 -6c3.6 0 6.6 2 9 6"/></svg>`,
    clip: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M15 7l-6.5 6.5a1.5 1.5 0 0 0 3 3l6.5 -6.5a3 3 0 0 0 -6 -6l-6.5 6.5a4.5 4.5 0 0 0 9 9l6.5 -6.5"/></svg>`,
    file: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3v4a1 1 0 0 0 1 1h4"/><path d="M17 21h-10a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2h7l5 5v11a2 2 0 0 1 -2 2z"/></svg>`,
    dl: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2 -2v-2"/><path d="M7 11l5 5l5 -5"/><path d="M12 4v12"/></svg>`,
    zoom: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 10m-7 0a7 7 0 1 0 14 0a7 7 0 1 0 -14 0"/><path d="M21 21l-6 -6"/><path d="M10 7v6"/><path d="M7 10h6"/></svg>`,
    sync: `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 14l-4 -4l4 -4"/><path d="M5 10h11a4 4 0 1 1 0 8h-1"/></svg>`,
    recycle: `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M7 19h-2a2 2 0 0 1 -1.7 -3l2.3 -4"/><path d="M14 19h5a2 2 0 0 0 1.7 -3l-2.3 -4"/><path d="M9.5 8l2.5 -4l2.5 4"/><path d="M5.6 12l2.4 -4"/><path d="M18.4 12l-2.4 -4"/><path d="M9 19l2 -2l-2 -2"/><path d="M16.5 8l-2.5 .5l.5 -2.5"/></svg>`
  };

  /* ---------------- state ---------------- */
  const DB = { threads: [], posts: [], reads: {}, users: [], seq: 0 };
  const S = { view: "list", cat: "all", q: "", sort: "active", threadId: null, mode: "cloud", loading: false, error: "", replyTo: null, undo: null, postAtt: [], uploading: 0 };
  let root = null, pollT = null, syncPollT = null, decoT = null, lastFocus = null, apiPromise = null, selApis = [], lbState = null, sortSel = null;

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
      try { const c = JSON.parse(localStorage.getItem(API_CACHE) || "null"); if (c && c.url) return resolve(String(c.url)); } catch (_) {}
      fetch(location.origin + "/js/app.js", { cache: "force-cache" })
        .then(r => r.ok ? r.text() : "")
        .then(src => { const m = String(src).match(/APPS_SCRIPT_URL\s*=\s*["'`](https:\/\/[^"'`]+)["'`]/); resolve(m ? m[1] : ""); })
        .catch(() => resolve(""));
    });
    return apiPromise;
  }
  async function call(action, extra) {
    const url = await resolveApi();
    const tk = token();
    if (!url || !tk) throw new Error("NO_CLOUD");
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 20000);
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

  /* ---------------- system thread detection ---------------- */
  function chatTasks() { const s = st(); if (!Array.isArray(s.tasks)) s.tasks = []; return s.tasks; }
  function chatTaskById(id) { return chatTasks().find(x => x && x.id === id) || null; }
  function removeChatTask(id) {
    const arr = chatTasks();
    const i = arr.findIndex(x => x && x.id === id);
    if (i >= 0) { arr.splice(i, 1); return true; }
    return false;
  }
  function isSystemTask(ct) {
    if (!ct) return false;
    if (ct.system === true) return true;
    const o = String(ct.origin || "");
    if (o === "doc-radar" || o === "bot" || o === "system" || o === "auto") return true;
    if (/docradar/i.test(String(ct.id || ""))) return true;
    if (SYS_TITLE_RE.test(String(ct.title || ""))) return true;
    return false;
  }
  function systemThreadMarker(t) {
    if (!t) return false;
    const id = String(t.id || "");
    if (SYS[id]) return true;
    if (SYS_ID_RE.test(id)) return true;
    if (/docradar/i.test(id)) return true;
    if (SYS_TITLE_RE.test(String(t.title || ""))) return true;
    const cid = PAIR.t2c[id];
    const ct = cid ? chatTaskById(cid) : null;
    if (ct && isSystemTask(ct)) return true;
    return false;
  }
  function registerSystemThreads() {
    let n = 0;
    DB.threads.forEach(t => { if (t && t.id && systemThreadMarker(t) && markSys(t.id)) n++; });
    return n;
  }
  function sysPendingCount() { return DB.threads.filter(t => t && SYS[t.id] && !t.deleted).length; }
  function removeSystemChatClones() {
    const arr = chatTasks();
    let removed = 0;
    for (let i = arr.length - 1; i >= 0; i--) {
      const ct = arr[i];
      if (!ct || !isSystemTask(ct)) continue;
      const isClone = !!ct.forumThreadId || !!PAIR.c2t[ct.id] || /^task_t_/i.test(String(ct.id || ""));
      if (!isClone) continue;
      const tid = PAIR.c2t[ct.id] || ct.forumThreadId;
      if (tid) { markSys(tid); delete PAIR.t2c[tid]; delete PAIR.c2t[ct.id]; }
      killChat(ct.id);
      arr.splice(i, 1);
      removed++;
    }
    if (removed) savePairs();
    return removed;
  }

  /* ---------------- local mirror ---------------- */
  function lsKey() { const u = me(); return LS_KEY + (u ? u.id : "guest"); }
  function saveLocal() { try { localStorage.setItem(lsKey(), JSON.stringify({ threads: DB.threads, posts: DB.posts, reads: DB.reads, seq: DB.seq })); } catch (_) {} }
  function loadLocal() {
    try {
      const raw = JSON.parse(localStorage.getItem(lsKey()) || "null");
      if (raw && Array.isArray(raw.threads)) { DB.threads = raw.threads; DB.posts = raw.posts || []; DB.reads = raw.reads || {}; DB.seq = raw.seq || 0; registerSystemThreads(); return true; }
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
    registerSystemThreads();
    saveLocal();
  }

  /* ---------------- demo seed ---------------- */
  function seedDemo() {
    const us = allUsers().filter(u => u && u.role !== "admin");
    const pick = i => (us[i % Math.max(1, us.length)] || { id: "u_demo_" + i }).id;
    if (!us.length) DB.users = ["Ş. Zayniddinova", "M. Rahimberdiyeva", "M. Tilavov", "D. Turdiyeva", "S. Isakulov", "N. Boliyeva"].map((n, i) => ({ id: "u_demo_" + i, name: n }));
    const H = 3600000, now = Date.now();
    const T = o => Object.assign({ id: uid("t"), kind: "discussion", pinned: false, locked: false, likes: [], views: 0, deleted: false, tags: [], answerPostId: "", attachments: [] }, o);
    const P = o => Object.assign({ id: uid("p"), likes: [], deleted: false, editedAt: 0, replyTo: "", attachments: [] }, o);
    DB.threads = [
      T({ catId: "general", title: tr("Добро пожаловать на форум портала", "Portal forumiga xuş kelibsiz"), body: tr("Ветки-задания синхронизированы с чатом: авторы, текст, файлы и картинки. Системные напоминания радара живут только в чате.", "Vazifa-mavzular çat bilan sinxron: mualliflar, matn, fayl va rasmlar. Radar eslatmalari faqat çatda yaşaydi."), authorId: pick(0), createdAt: now - 72 * H, updatedAt: now - 2 * H, pinned: true, views: 148, likes: [pick(1), pick(2)] }),
      T({ catId: "tasks", kind: "task", title: tr("Сверка паспортов группы BM-124", "BM-124 guruhi pasportlarini soluştiriş"), body: tr("Проверить сроки паспортов и внести данные в карточки.", "Pasport muddatlarini tekşiriş va kartalarga kiritiş."), authorId: pick(1), createdAt: now - 30 * H, updatedAt: now - 3 * H, views: 64, task: { assignees: [pick(2)], deadline: new Date(now + 3 * 86400000).toISOString().slice(0, 10), status: "active", items: [{ id: uid("i"), text: tr("Выгрузить список группы", "Guruh röyxatini yuklab oliş"), done: true, doneBy: pick(2), doneAt: now - 10 * H }, { id: uid("i"), text: tr("Проверить сроки", "Muddatlarni tekşiriş"), done: false, doneBy: "", doneAt: 0 }] } }),
      T({ catId: "dorm", title: tr("Комната 304: график уборки", "304-xona: tozalaş jadvali"), body: tr("Предлагаю закрепить график за каждой комнатой и повесить QR на дверь.", "Har bir xona uçun jadvalni biriktiriş va eshikka QR ilişni taklif qilaman."), authorId: pick(3), createdAt: now - 26 * H, updatedAt: now - 40 * 60000, views: 91, likes: [pick(0)] }),
      T({ catId: "study", title: tr("Как быстро закрывать пробелы в анкетах", "Anketalardagi böşliqlarni tez yopiş"), body: tr("Фильтр «без фото» + массовое редактирование: 20 карточек за 15 минут.", "«Rasmsiz» filtri + ommaviy tahrirlaş: 15 daqiqada 20 karta."), authorId: pick(2), createdAt: now - 50 * H, updatedAt: now - 6 * H, views: 133, likes: [pick(0), pick(1)] })
    ];
    const t0 = DB.threads[0].id, t2 = DB.threads[2].id, t3 = DB.threads[3].id;
    DB.posts = [
      P({ threadId: t0, authorId: pick(1), body: tr("Отлично! Наконец-то место для длинных обсуждений.", "Ajoyib! Nihoyat uzun muhokamalar uçun joy."), createdAt: now - 60 * H, likes: [pick(0)] }),
      P({ threadId: t2, authorId: pick(0), body: tr("QR — хорошая идея. Начнём с третьего этажа.", "QR — yaxşi ğoya. Uçinçi qavatdan boşlaymiz."), createdAt: now - 20 * H }),
      P({ threadId: t3, authorId: pick(3), body: tr("А как быть с фото 3×4?", "3×4 rasmlar bilan nima qiliş kerak?"), createdAt: now - 10 * H }),
      P({ threadId: t3, authorId: pick(2), body: tr("При импорте фото режется 3×4 и уходит в R2.", "Importda rasm 3×4 kesilib R2 ga boradi."), createdAt: now - 6 * H, likes: [pick(3)] })
    ];
    DB.threads[3].answerPostId = DB.posts[3].id;
    DB.reads = {}; DB.seq = DB.threads.length + DB.posts.length;
    saveLocal();
  }

  /* ---------------- derived ---------------- */
  function liveThreads() { return DB.threads.filter(t => t && !t.deleted && !SYS[t.id] && !systemThreadMarker(t)); }
  function liveIds() { return new Set(liveThreads().map(t => t.id)); }
  function livePosts() { const ids = liveIds(); return DB.posts.filter(p => p && !p.deleted && ids.has(p.threadId)); }
  function postsOf(id) { return DB.posts.filter(p => p && p.threadId === id && !p.deleted).sort((a, b) => a.createdAt - b.createdAt); }
  function lastActivity(t) { const ps = postsOf(t.id); return ps.length ? ps[ps.length - 1].createdAt : t.createdAt; }
  function myReads() { const u = me(); return (u && DB.reads[u.id]) || {}; }
  function isUnread(t) { const u = me(); if (!u || t.authorId === u.id) return false; return lastActivity(t) > (myReads()[t.id] || 0); }
  function unreadCount() { return liveThreads().filter(isUnread).length; }
  function taskProgress(t) {
    const it = (t.task && Array.isArray(t.task.items)) ? t.task.items : [];
    const done = it.filter(x => x && x.done).length;
    return { total: it.length, done, pct: it.length ? Math.round(done / it.length * 100) : 0 };
  }
  function attsOf(o) { return (o && Array.isArray(o.attachments)) ? o.attachments.filter(a => a && isHttpUrl(a.url)) : []; }
  function attSig(list) { return list.map(a => `${a.url}|${a.name}|${a.size}`).sort().join("~"); }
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
    return list.slice().sort(cmp).sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0));
  }

  /* ---------------- mutations ---------------- */
  async function mutate(op, payload, optimistic, quiet) {
    const backup = { threads: JSON.stringify(DB.threads), posts: JSON.stringify(DB.posts), reads: JSON.stringify(DB.reads) };
    if (optimistic) { try { optimistic(); } catch (_) {} if (!quiet) render(); }
    try {
      const j = await call("forum_mutate", { op, payload });
      adopt(j); S.mode = "cloud"; S.error = "";
      if (!quiet) render();
      updateBadge();
      return true;
    } catch (e) {
      DB.threads = JSON.parse(backup.threads); DB.posts = JSON.parse(backup.posts); DB.reads = JSON.parse(backup.reads);
      registerSystemThreads();
      S.mode = "local";
      S.error = tr("Облако недоступно — работаем локально", "Bulut mavjud emas — mahalliy işlaymiz");
      try { optimistic && optimistic(); } catch (_) {}
      DB.seq++; saveLocal();
      if (!quiet) render();
      updateBadge();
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

  /* ================================================================ *
   * МОСТ СИНХРОНИЗАЦИИ
   * ================================================================ */
  let _syncBusy = false, _syncT = null;
  const _decoHits = new Map();

  function threadForChatTask(ct) {
    if (!ct) return null;
    const tid = PAIR.c2t[ct.id] || ct.forumThreadId || ("t_" + ct.id);
    const t = DB.threads.find(x => x && x.id === tid) || DB.threads.find(x => x && x.id === "t_" + ct.id) || null;
    if (!t || SYS[t.id] || systemThreadMarker(t)) return null;
    return t;
  }
  function chatBox(ct) {
    const s = st();
    if (!s.taskMessages || typeof s.taskMessages !== "object") s.taskMessages = {};
    const pools = [];
    if (Array.isArray(s.taskMessages[ct.id])) pools.push(s.taskMessages[ct.id]);
    if (Array.isArray(ct.messages)) pools.push(ct.messages);
    if (Array.isArray(ct.comments)) pools.push(ct.comments);
    if (Array.isArray(ct.chat)) pools.push(ct.chat);
    const arr = pools[0] || [];
    pools.slice(1).forEach(p => { if (p !== arr) p.forEach(m => { if (m && !arr.some(x => x && x.id === m.id)) arr.push(m); }); });
    s.taskMessages[ct.id] = arr; ct.messages = arr; ct.comments = arr; ct.chat = arr;
    const flat = Array.isArray(s.taskComments) ? s.taskComments : null;
    if (flat) flat.filter(m => m && m.taskId === ct.id).forEach(m => { if (!arr.some(x => x && x.id === m.id)) arr.push(m); });
    return {
      arr,
      push(m) { arr.push(m); if (flat) flat.push(Object.assign({ taskId: ct.id }, m)); },
      remove(id) {
        const i = arr.findIndex(x => x && x.id === id);
        if (i >= 0) arr.splice(i, 1);
        if (flat) { const j = flat.findIndex(x => x && x.id === id); if (j >= 0) flat.splice(j, 1); }
      }
    };
  }
  function msgText(m) { return String((m && (m.text || m.body || m.message)) || ""); }
  function msgTs(m) { return Number((m && (m.ts || m.createdAt || m.time)) || 0) || Date.now(); }
  function msgAuthorId(m) { return String((m && (m.authorId || m.userId || m.from || m.senderId)) || ""); }
  function msgAuthorName(m) {
    const direct = m && (m.authorName || m.userName || m.senderName);
    if (direct) return String(direct);
    const id = msgAuthorId(m);
    return id ? uname(id) : tr("Участник", "A’zo");
  }
  function guessKind(url, mime) {
    if (String(mime || "").startsWith("image/")) return "image";
    if (/\.(png|jpe?g|webp|gif|bmp|avif|heic)(\?|#|$)/i.test(String(url || ""))) return "image";
    if (/\/media\/|\/img\?|googleusercontent|drive\.google/i.test(String(url || "")) && !/\.(pdf|docx?|xlsx?|pptx?|txt|csv)(\?|#|$)/i.test(String(url || ""))) return "image";
    return "file";
  }
  function normAtt(a, fallbackKind) {
    if (!a) return null;
    const url = typeof a === "string" ? a : (a.url || a.href || a.link);
    if (!url || !isHttpUrl(url)) return null;
    const mime = String((typeof a === "object" && (a.mime || a.type)) || "");
    const kind = (typeof a === "object" && a.kind === "image") ? "image" : (fallbackKind || guessKind(url, mime));
    const name = String((typeof a === "object" && (a.name || a.fileName || a.title)) || (kind === "image" ? tr("Изображение", "Rasm") : tr("Файл", "Fayl"))).slice(0, 180);
    const size = Number((typeof a === "object" && (a.size || a.bytes)) || 0);
    const id = String((typeof a === "object" && a.id) || "") || ("a_" + fnv(String(url)).slice(0, 16));
    return { id, name, mime: mime.slice(0, 120), size, url: String(url), kind: kind === "image" ? "image" : "file" };
  }
  function attsFromChatMsg(m) {
    if (!m) return [];
    const out = [];
    const add = (a, kind) => { const n = normAtt(a, kind); if (n && !out.some(x => x.url === n.url)) out.push(n); };
    ["attachments", "files", "media", "uploads", "uploadedFiles"].forEach(k => { if (Array.isArray(m[k])) m[k].forEach(a => add(a)); });
    if (Array.isArray(m.images)) m.images.forEach(a => add(a, "image"));
    ["attachment", "file", "upload"].forEach(k => { if (m[k]) add(m[k]); });
    ["image", "photo", "imageUrl", "photoUrl", "imageSrc"].forEach(k => { if (m[k]) add(m[k], "image"); });
    ["fileUrl", "fileLink", "documentUrl"].forEach(k => { if (m[k]) add(m[k], "file"); });
    return out.slice(0, MAX_ATT);
  }
  function setMsgAtts(m, list) {
    const atts = list.map(a => Object.assign({}, a));
    m.attachments = atts;
    m.images = atts.filter(a => a.kind === "image").map(a => a.url);
    m.files = atts.filter(a => a.kind !== "image").map(a => ({ id: a.id, name: a.name, url: a.url, size: a.size, mime: a.mime }));
    const first = atts.find(a => a.kind === "image");
    m.image = first ? first.url : "";
  }
  function fillAuthorFields(m, authorId) {
    const u = userById(authorId) || {};
    const name = u.name || msgAuthorName(m);
    m.authorId = authorId; m.userId = authorId; m.from = authorId; m.senderId = authorId;
    m.authorName = name; m.userName = name; m.senderName = name; m.author = name; m.name = name;
    m.photo = u.photo || ""; m.avatar = u.photo || "";
  }
  function makeChatMsg(p, t, ct) {
    const m = {
      id: LINKS.p2c[p.id] || uid("cm"),
      taskId: ct.id, forumThreadId: t.id, forumPostId: p.id, origin: "forum",
      text: p.body || "", body: p.body || "", message: p.body || "",
      ts: p.createdAt, createdAt: p.createdAt, time: p.createdAt,
      date: new Date(p.createdAt).toISOString().slice(0, 10),
      editedAt: Number(p.editedAt || 0), deleted: false, likes: []
    };
    fillAuthorFields(m, p.authorId);
    setMsgAtts(m, attsOf(p));
    return m;
  }
  function collectDataUrlAtts(m) {
    const out = [];
    const push = (v, kind, name) => { if (isDataUrl(v)) out.push({ dataUrl: v, kind: kind || guessKind("", (String(v).match(/^data:([^;]+)/) || [])[1]), name: name || "" }); };
    ["attachments", "files", "media", "images", "uploads"].forEach(k => {
      if (Array.isArray(m[k])) m[k].forEach(a => {
        if (typeof a === "string") push(a, k === "images" ? "image" : "");
        else if (a && typeof a === "object") push(a.dataUrl || a.data || a.base64, a.kind, a.name || a.fileName);
      });
    });
    ["attachment", "file", "image", "photo"].forEach(k => {
      const a = m[k];
      if (typeof a === "string") push(a, (k === "image" || k === "photo") ? "image" : "");
      else if (a && typeof a === "object") push(a.dataUrl || a.data || a.base64, a.kind, a.name || a.fileName);
    });
    if (isDataUrl(m.dataUrl)) push(m.dataUrl, "");
    return out;
  }
  async function promoteDataUrl(entry) {
    const hash = await hashOf(entry.dataUrl);
    const hit = ledgerGet(hash);
    if (hit) { markReuse(hit); return { id: attIdFor(hash), name: hit.name, mime: hit.mime, size: hit.size, url: hit.url, kind: hit.kind }; }
    const mime = (entry.dataUrl.match(/^data:([^;]+)/) || [])[1] || "";
    const isImg = entry.kind === "image" || mime.startsWith("image/");
    const size = Math.round((entry.dataUrl.length - entry.dataUrl.indexOf(",") - 1) * 0.75);
    const name = entry.name || (isImg ? "photo.jpg" : "file.bin");
    const endpoint = isImg ? "/upload" : "/upload-file";
    const body = isImg ? { dataUrl: entry.dataUrl, folder: "forum" } : { dataUrl: entry.dataUrl, folder: "forum", fileName: name };
    const res = await fetch(workerBase() + endpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    const j = await res.json();
    if (!j || !j.ok || !j.url) throw new Error("UPLOAD_FAILED");
    const rec = { url: j.url, key: j.key || "", name: j.name || name, mime: j.mime || mime, size: Number(j.size) || size, kind: isImg ? "image" : "file" };
    ledgerPut(hash, rec);
    return { id: attIdFor(hash), name: rec.name, mime: rec.mime, size: rec.size, url: rec.url, kind: rec.kind };
  }
  async function promoteChatDataUrls(limit) {
    let changed = false, done = 0;
    const cap = limit || 4;
    for (const ct of chatTasks()) {
      if (!ct || done >= cap) continue;
      const box = chatBox(ct);
      for (const m of box.arr) {
        if (!m || done >= cap) continue;
        const pending = collectDataUrlAtts(m);
        if (!pending.length) continue;
        const current = attsFromChatMsg(m);
        for (const p of pending) {
          if (done >= cap) break;
          try {
            const att = await promoteDataUrl(p);
            if (!current.some(x => x.url === att.url)) current.push(att);
            done++; changed = true;
          } catch (_) {}
        }
        setMsgAtts(m, current.slice(0, MAX_ATT));
        ["attachments", "files", "media", "images", "uploads"].forEach(k => {
          if (Array.isArray(m[k])) m[k] = m[k].filter(a => {
            const v = typeof a === "string" ? a : (a && (a.dataUrl || a.data || a.base64));
            return !isDataUrl(v);
          });
        });
        ["attachment", "file", "image", "photo", "dataUrl"].forEach(k => {
          const a = m[k];
          const v = typeof a === "string" ? a : (a && (a.dataUrl || a.data || a.base64));
          if (isDataUrl(v)) delete m[k];
        });
        m.editedAt = Date.now();
      }
    }
    if (changed) saveChat();
    return changed;
  }
  function forumSig(t) {
    const k = t.task || {};
    return [t.title || "", k.deadline || "", (k.assignees || []).slice().sort().join(","), k.status || "active",
      (k.items || []).map(i => `${i.id}:${i.text}:${i.done ? 1 : 0}`).join("|")].join("§");
  }
  function chatSig(ct) {
    return [ct.title || "", ct.deadline || "", (ct.assignees || []).slice().sort().join(","), ct.status || "active",
      (ct.items || []).map(i => `${i.id}:${i.text}:${i.done ? 1 : 0}`).join("|")].join("§");
  }
  function taskFromChat(ct) {
    return {
      assignees: (ct.assignees || []).slice(),
      deadline: ct.deadline || "",
      status: ct.status === "done" ? "done" : "active",
      items: (ct.items || []).map(i => ({
        id: i.id || uid("i"), text: String(i.text || ""), done: !!i.done,
        doneBy: i.done ? (i.doneBy || ct.authorId || "") : "", doneAt: i.done ? Number(i.doneAt || Date.now()) : 0
      }))
    };
  }
  function applyForumToChat(t, ct) {
    let dirty = false;
    const k = t.task || {};
    if (ct.forumThreadId !== t.id) { ct.forumThreadId = t.id; dirty = true; }
    if (ct.title !== t.title) { ct.title = t.title; dirty = true; }
    if ((ct.deadline || "") !== (k.deadline || "")) { ct.deadline = k.deadline || ""; dirty = true; }
    if ((ct.assignees || []).slice().sort().join(",") !== (k.assignees || []).slice().sort().join(",")) { ct.assignees = (k.assignees || []).slice(); dirty = true; }
    const wantStatus = k.status === "done" ? "done" : "active";
    if (ct.status !== wantStatus) { ct.status = wantStatus; dirty = true; }
    const nextItems = (k.items || []).map(i => ({ id: i.id, text: i.text, done: !!i.done, doneBy: i.doneBy || "", doneAt: Number(i.doneAt || 0) }));
    if (JSON.stringify(ct.items || []) !== JSON.stringify(nextItems)) { ct.items = nextItems; dirty = true; }
    if (Number(ct.updatedAt || 0) !== Number(t.updatedAt || 0)) { ct.updatedAt = Number(t.updatedAt || t.createdAt || Date.now()); dirty = true; }
    return dirty;
  }
  function resolveChatIdForThread(t) {
    if (PAIR.t2c[t.id]) return PAIR.t2c[t.id];
    if (chatTaskById("task_" + t.id)) return "task_" + t.id;
    if (/^t_/.test(t.id) && chatTaskById(t.id.slice(2))) return t.id.slice(2);
    return "task_" + t.id;
  }
  function ensureChatTask(t) {
    if (SYS[t.id] || systemThreadMarker(t)) { markSys(t.id); return { ct: null, created: false, dead: true }; }
    const cid = resolveChatIdForThread(t);
    if (DEAD[cid]) return { ct: null, created: false, dead: true };
    let ct = chatTaskById(cid);
    if (ct) {
      if (isSystemTask(ct)) { markSys(t.id); return { ct: null, created: false, dead: true }; }
      if (ct.forumThreadId !== t.id) ct.forumThreadId = t.id;
      pairSet(t.id, cid);
      return { ct, created: false };
    }
    ct = {
      id: cid, title: t.title, authorId: t.authorId, forumThreadId: t.id,
      assignees: ((t.task && t.task.assignees) || []).slice(),
      deadline: (t.task && t.task.deadline) || "",
      status: (t.task && t.task.status) === "done" ? "done" : "active",
      items: ((t.task && t.task.items) || []).map(i => ({ id: i.id, text: i.text, done: !!i.done, doneBy: i.doneBy || "", doneAt: Number(i.doneAt || 0) })),
      createdAt: t.createdAt, updatedAt: Number(t.updatedAt || t.createdAt || Date.now())
    };
    chatTasks().unshift(ct);
    pairSet(t.id, cid);
    return { ct, created: true };
  }
  function chatTaskHygiene() {
    const arr = chatTasks();
    let removed = 0;
    const byId = new Set();
    const byThread = new Map();
    const bySystem = new Map();
    for (let i = 0; i < arr.length; i++) {
      const ct = arr[i];
      if (!ct || !ct.id) { arr.splice(i, 1); i--; removed++; continue; }
      if (byId.has(ct.id)) { arr.splice(i, 1); i--; removed++; continue; }
      byId.add(ct.id);
      if (ct.forumThreadId) {
        const canonical = PAIR.t2c[ct.forumThreadId];
        const prev = byThread.get(ct.forumThreadId);
        if (prev) {
          const dropId = (canonical && ct.id === canonical) ? prev : ct.id;
          const dropIdx = arr.findIndex(x => x && x.id === dropId);
          if (dropIdx >= 0) { arr.splice(dropIdx, 1); removed++; if (dropIdx <= i) i--; }
          killChat(dropId);
          if (dropId === prev) byThread.set(ct.forumThreadId, ct.id);
          continue;
        }
        byThread.set(ct.forumThreadId, ct.id);
      }
      if (isSystemTask(ct)) {
        const k = normTxt(ct.title) + "|" + String(ct.deadline || "") + "|" + (ct.assignees || []).slice().sort().join(",");
        const prev = bySystem.get(k);
        if (prev) {
          const dropIdx = arr.findIndex(x => x && x.id === ct.id);
          if (dropIdx >= 0) { arr.splice(dropIdx, 1); removed++; i--; }
          killChat(ct.id);
          continue;
        }
        bySystem.set(k, ct.id);
      }
    }
    return removed;
  }
  function scheduleSync(delay) {
    if (_syncT) clearTimeout(_syncT);
    _syncT = setTimeout(() => { _syncT = null; syncWithChat(); }, delay || 700);
  }

  async function syncWithChat() {
    if (_syncBusy) return;
    const u = me(); if (!u) return;
    if (!Array.isArray(st().tasks) && !DB.threads.length) return;
    _syncBusy = true;
    let chatDirty = false;
    const ops = [];
    try {
      if (registerSystemThreads() > 0) chatDirty = true;
      if (removeSystemChatClones() > 0) chatDirty = true;
      if (chatTaskHygiene() > 0) chatDirty = true;
      try { if (await promoteChatDataUrls(4)) chatDirty = true; } catch (_) {}

      /* мягкое удаление системных веток на сервере */
      let purged = 0;
      DB.threads.forEach(t => {
        if (!t || !t.id || !SYS[t.id] || t.deleted) return;
        if (purged >= 25) return;
        const cid = pairDrop(t.id);
        const ct = cid ? chatTaskById(cid) : null;
        if (ct && ct.forumThreadId === t.id) { delete ct.forumThreadId; chatDirty = true; }
        ops.push({ op: "deleteThread", payload: { id: t.id }, opt: () => { t.deleted = true; t.deletedAt = Date.now(); } });
        purged++;
      });

      /* надгробия */
      const arrNow = chatTasks();
      Object.keys(PAIR.t2c).forEach(tid => {
        const cid = PAIR.t2c[tid];
        const t = DB.threads.find(x => x && x.id === tid);
        if (!t || t.deleted || SYS[tid]) {
          if (chatTaskById(cid)) { removeChatTask(cid); chatDirty = true; }
          killChat(cid);
          return;
        }
        if (t.kind !== "task") return;
        if (arrNow.length > 0 && !chatTaskById(cid) && !DEAD[cid]) killChat(cid);
      });

      /* форум → чат и обратно */
      liveThreads().filter(t => t.kind === "task" && t.task).forEach(t => {
        const { ct, created, dead } = ensureChatTask(t);
        if (dead || !ct) return;
        if (created) chatDirty = true;
        const fs = forumSig(t), cs = chatSig(ct);
        const prev = SIGS[t.id] || {};
        let source = null;
        if (!created && cs !== prev.cs && cs !== fs) source = "chat";
        else if (fs !== cs) source = (fs !== prev.fs) ? "forum" : (Number(ct.updatedAt || 0) > Number(t.updatedAt || 0) ? "chat" : "forum");
        if (source === "forum") { if (applyForumToChat(t, ct)) chatDirty = true; }
        else if (source === "chat") {
          const patch = { title: ct.title, task: taskFromChat(ct) };
          ops.push({ op: "updateThread", payload: { id: t.id, patch }, opt: () => { t.title = patch.title; t.task = patch.task; t.updatedAt = Number(ct.updatedAt || Date.now()); } });
        }
        SIGS[t.id] = {
          fs: source === "chat" ? forumSig({ title: ct.title, task: taskFromChat(ct), updatedAt: t.updatedAt }) : fs,
          cs: source === "forum" ? chatSig(ct) : cs
        };

        const box = chatBox(ct);
        const arr = box.arr;

        postsOf(t.id).forEach(p => {
          let m = arr.find(x => x && x.forumPostId === p.id);
          if (!m && LINKS.p2c[p.id]) m = arr.find(x => x && x.id === LINKS.p2c[p.id]);
          if (!m) { m = makeChatMsg(p, t, ct); box.push(m); chatDirty = true; }
          else {
            if (m.forumPostId !== p.id) { m.forumPostId = p.id; chatDirty = true; }
            if (!m.taskId) { m.taskId = ct.id; chatDirty = true; }
            if (!m.authorName || !m.authorId) { fillAuthorFields(m, p.authorId); chatDirty = true; }
            const pEdited = Number(p.editedAt || 0), mEdited = Number(m.editedAt || 0);
            if (pEdited >= mEdited && normTxt(msgText(m)) !== normTxt(p.body)) {
              m.text = p.body || ""; m.body = p.body || ""; m.message = p.body || ""; m.editedAt = pEdited; chatDirty = true;
            }
            if (pEdited >= mEdited && attSig(attsOf(p)) !== attSig(attsFromChatMsg(m))) { setMsgAtts(m, attsOf(p)); chatDirty = true; }
            else if (!attsFromChatMsg(m).length && attsOf(p).length) { setMsgAtts(m, attsOf(p)); chatDirty = true; }
          }
          LINKS.p2c[p.id] = m.id; LINKS.c2p[m.id] = p.id;
        });

        arr.slice().forEach(m => {
          if (!m) return;
          if (m.deleted) { box.remove(m.id); chatDirty = true; return; }
          const pid = m.forumPostId || LINKS.c2p[m.id];
          if (!pid) {
            const txt = msgText(m).trim();
            const atts = attsFromChatMsg(m);
            if (!txt && !atts.length) return;
            const id = uid("p");
            const post = {
              id, threadId: t.id, authorId: msgAuthorId(m) || u.id, body: txt,
              createdAt: msgTs(m), editedAt: Number(m.editedAt || 0), likes: [], replyTo: "", deleted: false, attachments: atts
            };
            ops.push({ op: "createPost", payload: { post }, opt: () => { DB.posts.push(post); t.updatedAt = Math.max(Number(t.updatedAt || 0), post.createdAt); } });
            m.forumPostId = id;
            if (!m.authorName) fillAuthorFields(m, post.authorId);
            LINKS.c2p[m.id] = id; LINKS.p2c[id] = m.id; chatDirty = true;
            return;
          }
          m.forumPostId = pid; LINKS.c2p[m.id] = pid; LINKS.p2c[pid] = m.id;
          const p = DB.posts.find(x => x && x.id === pid);
          if (!p) return;
          if (p.deleted) { box.remove(m.id); chatDirty = true; return; }
          const mEdited = Number(m.editedAt || 0), pEdited = Number(p.editedAt || 0);
          const mt = msgText(m).trim(), ma = attsFromChatMsg(m);
          const textDiff = normTxt(mt) !== normTxt(p.body);
          const attDiff = attSig(ma) !== attSig(attsOf(p));
          if ((mEdited > pEdited && (textDiff || attDiff)) || (attDiff && ma.length > attsOf(p).length)) {
            ops.push({ op: "updatePost", payload: { id: p.id, body: mt, attachments: ma }, opt: () => { p.body = mt; p.attachments = ma; p.editedAt = Math.max(mEdited, Date.now()); } });
          } else if (attDiff && attsOf(p).length > ma.length && pEdited > mEdited) {
            setMsgAtts(m, attsOf(p)); chatDirty = true;
          }
        });

        DB.posts.filter(p => p && p.threadId === t.id && p.deleted).forEach(p => {
          const mid = LINKS.p2c[p.id];
          if (mid && arr.some(x => x && x.id === mid)) { box.remove(mid); chatDirty = true; }
        });
        Object.keys(LINKS.p2c).forEach(pid => {
          const p = DB.posts.find(x => x && x.id === pid && x.threadId === t.id);
          if (!p || p.deleted) return;
          const mid = LINKS.p2c[pid];
          if (!arr.some(x => x && x.id === mid)) ops.push({ op: "deletePost", payload: { id: pid }, opt: () => { p.deleted = true; p.deletedAt = Date.now(); } });
        });
      });

      /* задачи чата → ветки (системные исключены навсегда) */
      let created = 0;
      chatTasks().forEach(ct => {
        if (!ct || !ct.id || ct.deleted) return;
        if (isSystemTask(ct)) return;
        if (DEAD[ct.id]) return;
        const exist = threadForChatTask(ct);
        if (exist) { pairSet(exist.id, ct.id); return; }
        if (created >= 30) return;
        const tid = "t_" + ct.id;
        if (SYS[tid]) return;
        const th = {
          id: tid, catId: "tasks", kind: "task", title: ct.title || tr("Задача из чата", "Çatdan vazifa"),
          body: String(ct.description || ct.body || ct.title || ""), authorId: ct.authorId || u.id,
          createdAt: Number(ct.createdAt || Date.now()), updatedAt: Number(ct.updatedAt || ct.createdAt || Date.now()),
          pinned: false, locked: false, likes: [], views: 0, tags: [], answerPostId: "", deleted: false,
          attachments: attsFromChatMsg(ct),
          task: taskFromChat(ct)
        };
        if (systemThreadMarker(th)) { markSys(tid); return; }
        ops.push({ op: "createThread", payload: { thread: th }, opt: () => { DB.threads.unshift(th); } });
        ct.forumThreadId = tid;
        pairSet(tid, ct.id);
        chatDirty = true; created++;
        SIGS[tid] = { fs: forumSig(th), cs: chatSig(ct) };
      });

      if (chatDirty) { saveLinks(); saveSigs(); saveChat(); }
      for (const o of ops) { await mutate(o.op, o.payload, o.opt, true); }
      registerSystemThreads();
      saveLinks(); saveSigs(); saveLocal();
      if (ops.length || chatDirty) render();
      scheduleDeco(120);
    } catch (_) {
    } finally { _syncBusy = false; }
  }

  async function purgeSystemNow() {
    const before = sysPendingCount();
    registerSystemThreads();
    render();
    await syncWithChat();
    await refresh(true);
    const left = sysPendingCount();
    sound("save");
    toast(left === 0
      ? tr(`Системные ветки убраны: ${before || 0}`, `Tizim mavzulari tozalandi: ${before || 0}`)
      : tr(`Убрано ${before - left}, осталось ${left} — повторите через пару секунд`, `${before - left} tozalandi, ${left} qoldi — birozdan söng qaytaring`));
  }

  /* ---------------- декорирование чата ---------------- */
  function ensureChatStyles() {
    if (document.getElementById(CHAT_STYLE_ID)) return;
    const s = document.createElement("style");
    s.id = CHAT_STYLE_ID;
    s.textContent = `
.pf-msg-author{display:flex;align-items:center;gap:8px;margin-bottom:6px;font-family:'Onest','Manrope',system-ui,sans-serif}
.pf-msg-author .pf-ma-av{width:24px;height:24px;border-radius:8px;overflow:hidden;flex:0 0 auto;background:var(--surface-alt,#f1f5f9);border:1px solid var(--border,#e8eaf0);display:inline-flex;align-items:center;justify-content:center;font-size:10px;font-weight:800;color:var(--accent,#ff6b3d)}
.pf-msg-author .pf-ma-av img{width:100%;height:100%;object-fit:cover;display:block}
.pf-msg-author .pf-ma-n{font-size:12px;font-weight:800;color:var(--text,#171432)}
.pf-msg-author .pf-ma-t{font-size:10.5px;font-weight:600;color:var(--text-muted,#6b7280)}
.pf-msg-author .pf-ma-b{display:inline-flex;align-items:center;gap:4px;height:18px;padding:0 7px;border-radius:999px;font-size:9.5px;font-weight:800;background:rgba(var(--accent-rgb,255,107,61),.12);color:var(--accent,#ff6b3d);border:1px solid rgba(var(--accent-rgb,255,107,61),.26)}
.pf-msg-media{display:flex;flex-wrap:wrap;gap:7px;margin-top:8px}
.pf-msg-media .pf-mm-img{position:relative;width:92px;height:92px;border-radius:11px;overflow:hidden;border:1px solid var(--border,#e8eaf0);background:var(--surface-alt,#f1f5f9);padding:0;cursor:zoom-in;transition:transform .16s,box-shadow .2s}
.pf-msg-media .pf-mm-img img{width:100%;height:100%;object-fit:cover;display:block}
.pf-msg-media .pf-mm-img:hover{transform:translateY(-2px);box-shadow:0 8px 18px rgba(20,14,50,.18)}
.pf-msg-media .pf-mm-file{display:inline-flex;align-items:center;gap:7px;height:34px;padding:0 11px;border-radius:11px;border:1px solid var(--border,#e8eaf0);background:var(--surface,#fff);color:var(--text,#171432);font-size:11.5px;font-weight:700;text-decoration:none;max-width:250px;transition:.16s}
.pf-msg-media .pf-mm-file:hover{border-color:rgba(var(--accent-rgb,255,107,61),.45);color:var(--accent,#ff6b3d)}
.pf-msg-media .pf-mm-nm{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:140px}
.pf-msg-media .pf-mm-sz{font-size:10px;color:var(--text-muted,#6b7280)}
.pf-cmirror{margin:12px 0 4px;border-radius:16px;border:1px solid rgba(var(--accent-rgb,255,107,61),.26);background:linear-gradient(125deg,rgba(var(--accent-rgb,255,107,61),.07),rgba(var(--accent-rgb,255,107,61),.02));padding:12px;font-family:'Onest','Manrope',system-ui,sans-serif}
.pf-cmirror-h{display:flex;align-items:center;gap:8px;margin-bottom:10px;flex-wrap:wrap}
.pf-cmirror-t{font-size:10px;font-weight:800;letter-spacing:.09em;text-transform:uppercase;color:var(--accent,#ff6b3d)}
.pf-cmirror-c{display:inline-flex;align-items:center;height:19px;padding:0 8px;border-radius:999px;font-size:10px;font-weight:800;background:rgba(var(--accent-rgb,255,107,61),.13);color:var(--accent,#ff6b3d);border:1px solid rgba(var(--accent-rgb,255,107,61),.26)}
.pf-cmirror-open{margin-left:auto;display:inline-flex;align-items:center;gap:6px;height:28px;padding:0 11px;border-radius:9px;border:1px solid rgba(var(--accent-rgb,255,107,61),.32);background:var(--surface,#fff);color:var(--accent,#ff6b3d);font-family:inherit;font-size:11px;font-weight:800;cursor:pointer}
.pf-cmirror-open:hover{background:var(--accent,#ff6b3d);color:#fff}
.pf-cm-row{display:flex;gap:9px;padding:9px 10px;border-radius:12px;background:var(--surface,#fff);border:1px solid var(--border,#e8eaf0);margin-bottom:7px}
.pf-cm-av{width:30px;height:30px;border-radius:9px;overflow:hidden;flex:0 0 auto;background:var(--surface-alt,#f1f5f9);border:1px solid var(--border,#e8eaf0);display:inline-flex;align-items:center;justify-content:center;font-size:11px;font-weight:800;color:var(--accent,#ff6b3d)}
.pf-cm-av img{width:100%;height:100%;object-fit:cover;display:block}
.pf-cm-b{flex:1;min-width:0}
.pf-cm-top{display:flex;align-items:center;gap:7px;flex-wrap:wrap;margin-bottom:3px}
.pf-cm-n{font-size:12px;font-weight:800;color:var(--text,#171432)}
.pf-cm-t{font-size:10.5px;font-weight:600;color:var(--text-muted,#6b7280)}
.pf-cm-tag{display:inline-flex;align-items:center;height:17px;padding:0 6px;border-radius:999px;font-size:9px;font-weight:800;background:rgba(var(--accent-rgb,255,107,61),.12);color:var(--accent,#ff6b3d)}
.pf-cm-x{font-size:12.5px;line-height:1.5;color:var(--text,#171432);white-space:pre-wrap;word-break:break-word}
.pf-lightbox-lite{position:fixed;inset:0;z-index:2500;display:none;align-items:center;justify-content:center;background:rgba(6,4,16,.92);padding:24px}
.pf-lightbox-lite.on{display:flex}
.pf-lightbox-lite img{max-width:92%;max-height:84%;object-fit:contain;border-radius:12px;box-shadow:0 30px 80px rgba(0,0,0,.6)}
.pf-lightbox-lite button{position:absolute;top:16px;right:16px;width:38px;height:38px;border-radius:50%;border:none;background:rgba(255,255,255,.16);color:#fff;cursor:pointer;display:inline-flex;align-items:center;justify-content:center}
.pf-lightbox-lite button:hover{background:#ef4444}
`;
    document.head.appendChild(s);
  }
  function liteLightbox(url, name) {
    ensureChatStyles();
    let box = document.getElementById("pfLiteLb");
    if (!box) {
      box = document.createElement("div");
      box.id = "pfLiteLb"; box.className = "pf-lightbox-lite";
      document.body.appendChild(box);
      box.addEventListener("click", e => { if (e.target === box || e.target.closest("button")) box.classList.remove("on"); });
      document.addEventListener("keydown", e => { if (e.key === "Escape") box.classList.remove("on"); });
    }
    box.innerHTML = `<button type="button" aria-label="${esc(tr("Закрыть", "Yopiş"))}">${IC.close}</button><img src="${esc(url)}" alt="${esc(name || "")}">`;
    box.classList.add("on");
  }
  function mediaHtml(atts, cls) {
    const imgs = atts.filter(a => a.kind === "image"), files = atts.filter(a => a.kind !== "image");
    if (!atts.length) return "";
    return `<div class="${cls}">
      ${imgs.map(a => `<button type="button" class="pf-mm-img" data-pf-lite="${esc(a.url)}" data-pf-name="${esc(a.name)}"><img src="${esc(a.url)}" alt="${esc(a.name)}" loading="lazy"></button>`).join("")}
      ${files.map(a => `<a class="pf-mm-file" href="${esc(a.url)}" target="_blank" rel="noopener noreferrer" download="${esc(a.name)}">${IC.file}<span class="pf-mm-nm">${esc(a.name)}</span>${a.size ? `<span class="pf-mm-sz">${esc(fmtSize(a.size))}</span>` : ""}${IC.dl}</a>`).join("")}
    </div>`;
  }
  function findTaskDiscussionHost() {
    const inputs = Array.from(document.querySelectorAll("textarea, input[type='text']"));
    const ph = /izoh|коммент|hisobot|отчёт|отчет|напишите|xabar|сообщени/i;
    const inp = inputs.find(i => ph.test(String(i.placeholder || "")) && i.offsetParent);
    if (!inp) return null;
    let el = inp.parentElement, hops = 0;
    while (el && hops < 7) {
      let cs; try { cs = getComputedStyle(el); } catch (_) { break; }
      if (/(auto|scroll)/.test(cs.overflowY) && el.clientHeight > 120) return el;
      el = el.parentElement; hops++;
    }
    return inp.parentElement ? inp.parentElement.parentElement : null;
  }
  function decorateChatDom() {
    ensureChatStyles();
    _decoHits.clear();
    const known = [];
    chatTasks().forEach(ct => {
      const t = threadForChatTask(ct);
      if (!t) return;
      chatBox(ct).arr.forEach(m => { if (m && !m.deleted) known.push({ m, t, ct }); });
    });
    if (!known.length) { renderChatMirror(); return; }
    const nodes = Array.from(document.querySelectorAll('[data-msg-id],[data-message-id],[class*="msg"],[class*="message"],[class*="comment"],[class*="bubble"]'))
      .filter(n => n.offsetParent && !n.closest("#" + ROOT_ID));
    nodes.forEach(node => {
      const txt = normTxt(node.textContent);
      if (!txt || txt.length < 2) return;
      const hit = known.find(k => {
        const kt = normTxt(msgText(k.m));
        return kt && kt.length > 1 && (txt === kt || txt.startsWith(kt) || txt.includes(kt));
      });
      if (!hit) return;
      if (Array.from(node.children).some(c => normTxt(c.textContent).includes(normTxt(msgText(hit.m))))) return;
      _decoHits.set(hit.ct.id, (_decoHits.get(hit.ct.id) || 0) + 1);
      const name = msgAuthorName(hit.m);
      const atts = attsFromChatMsg(hit.m);
      if (!node.querySelector(".pf-msg-author") && !normTxt(node.textContent).includes(name)) {
        const aid = msgAuthorId(hit.m);
        const head = document.createElement("div");
        head.className = "pf-msg-author";
        head.innerHTML = `<span class="pf-ma-av">${uphoto(aid) ? `<img src="${esc(uphoto(aid))}" alt="">` : esc(initials(name))}</span>
          <span class="pf-ma-n">${esc(name)}</span>
          <span class="pf-ma-t">${esc(ago(msgTs(hit.m)))}</span>
          ${hit.m.forumPostId ? `<span class="pf-ma-b">${IC.forum}${esc(tr("форум", "forum"))}</span>` : ""}`;
        node.insertBefore(head, node.firstChild);
      }
      const already = Array.from(node.querySelectorAll("img")).map(i => i.src);
      const missing = atts.filter(a => a.kind === "image" ? !already.some(s => s === a.url) : !node.querySelector(`a[href="${a.url}"]`));
      if (missing.length && !node.querySelector(".pf-msg-media")) {
        const wrap = document.createElement("div");
        wrap.innerHTML = mediaHtml(missing, "pf-msg-media");
        const gal = wrap.firstElementChild;
        if (gal) {
          node.appendChild(gal);
          gal.querySelectorAll("[data-pf-lite]").forEach(b => b.onclick = () => liteLightbox(b.dataset.pfLite, b.dataset.pfName));
        }
      }
      if (atts.length) {
        const urls = atts.map(a => a.url);
        const walker = document.createTreeWalker(node, NodeFilter.SHOW_TEXT, null);
        const kill = [];
        let n;
        while ((n = walker.nextNode())) { const v = String(n.nodeValue || ""); if (urls.some(u => v.includes(u))) kill.push(n); }
        kill.forEach(n => {
          let v = String(n.nodeValue || "");
          urls.forEach(u => { v = v.split(u).join(""); });
          v = v.replace(/\n{2,}/g, "\n").trim();
          if (v) n.nodeValue = v; else if (n.parentNode) n.parentNode.removeChild(n);
        });
      }
      node.dataset.pfDeco = "1";
    });
    renderChatMirror();
  }
  function renderChatMirror() {
    const host = findTaskDiscussionHost();
    const old = document.getElementById("pfChatMirror");
    if (!host) { if (old) old.remove(); return; }
    const activeId = (typeof activeTaskDiscussionId !== "undefined" && activeTaskDiscussionId) ? String(activeTaskDiscussionId) : "";
    let ct = activeId ? chatTaskById(activeId) : null;
    if (!ct) {
      const cand = chatTasks().filter(x => x && threadForChatTask(x) && chatBox(x).arr.length);
      ct = cand[cand.length - 1] || null;
    }
    if (!ct) { if (old) old.remove(); return; }
    const t = threadForChatTask(ct);
    if (!t) { if (old) old.remove(); return; }
    const arr = chatBox(ct).arr.filter(m => m && !m.deleted);
    if (!arr.length) { if (old) old.remove(); return; }
    if ((_decoHits.get(ct.id) || 0) >= arr.length) { if (old) old.remove(); return; }
    let panel = old;
    if (!panel) { panel = document.createElement("div"); panel.id = "pfChatMirror"; panel.className = "pf-cmirror"; host.appendChild(panel); }
    else if (panel.parentElement !== host) host.appendChild(panel);
    const sig = arr.map(m => `${m.id}:${msgText(m).length}:${m.editedAt || 0}:${attsFromChatMsg(m).map(a => a.url).join(",")}`).join("|") + "|" + (isOz() ? "oz" : "ru");
    if (panel.dataset.sig === sig) return;
    panel.dataset.sig = sig;
    panel.innerHTML = `<div class="pf-cmirror-h">
        <span class="pf-cmirror-t">${esc(tr("Синхронизированная ветка", "Sinxronlangan mavzu"))}</span>
        <span class="pf-cmirror-c">${arr.length}</span>
        <button type="button" class="pf-cmirror-open" id="pfCmOpen">${IC.forum}${esc(tr("Открыть в форуме", "Forumda oçiş"))}</button>
      </div>
      ${arr.slice(-40).map(m => {
        const name = msgAuthorName(m), aid = msgAuthorId(m), atts = attsFromChatMsg(m);
        return `<div class="pf-cm-row">
          <span class="pf-cm-av">${uphoto(aid) ? `<img src="${esc(uphoto(aid))}" alt="">` : esc(initials(name))}</span>
          <span class="pf-cm-b">
            <span class="pf-cm-top"><span class="pf-cm-n">${esc(name)}</span><span class="pf-cm-t">${esc(ago(msgTs(m)))}</span>
            ${m.origin === "forum" ? `<span class="pf-cm-tag">${esc(tr("из форума", "forumdan"))}</span>` : ""}</span>
            <span class="pf-cm-x">${esc(msgText(m))}</span>
            ${mediaHtml(atts, "pf-msg-media")}
          </span>
        </div>`;
      }).join("")}`;
    const ob = panel.querySelector("#pfCmOpen");
    if (ob) ob.onclick = () => { openForum(); setTimeout(() => openThread(t.id, true), 260); };
    panel.querySelectorAll("[data-pf-lite]").forEach(b => b.onclick = () => liteLightbox(b.dataset.pfLite, b.dataset.pfName));
  }
  function scheduleDeco(delay) {
    if (decoT) clearTimeout(decoT);
    decoT = setTimeout(() => { decoT = null; try { decorateChatDom(); } catch (_) {} }, delay || 200);
  }

  /* ---------------- attachments ---------------- */
  function fileToDataUrl(file) {
    return new Promise((res, rej) => {
      const r = new FileReader();
      r.onload = () => res(String(r.result || ""));
      r.onerror = () => rej(new Error("READ_ERROR"));
      r.readAsDataURL(file);
    });
  }
  function reencodeImage(dataUrl, maxSide) {
    return new Promise(res => {
      const img = new Image();
      img.onload = () => {
        try {
          let w = img.width, h = img.height;
          const k = Math.min(1, (maxSide || 1800) / Math.max(w, h));
          w = Math.round(w * k); h = Math.round(h * k);
          const c = document.createElement("canvas"); c.width = w; c.height = h;
          const ctx = c.getContext("2d");
          ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, w, h);
          ctx.drawImage(img, 0, 0, w, h);
          res(c.toDataURL("image/jpeg", 0.9));
        } catch (_) { res(dataUrl); }
      };
      img.onerror = () => res(dataUrl);
      img.src = dataUrl;
    });
  }
  async function uploadOne(file) {
    const rawType = String(file.type || "").toLowerCase();
    const isImg = rawType.startsWith("image/");
    if (file.size > (isImg ? IMG_MAX : DOC_MAX)) throw new Error(tr("Файл слишком большой", "Fayl juda katta"));
    let dataUrl = await fileToDataUrl(file);
    let mime = rawType, name = file.name || "file", size = file.size;
    if (isImg) {
      const supported = /^image\/(jpeg|jpg|png|webp)$/.test(rawType);
      if (!supported || file.size > 2.5 * 1024 * 1024) {
        dataUrl = await reencodeImage(dataUrl, 1800);
        mime = "image/jpeg"; name = name.replace(/\.[^.]+$/, "") + ".jpg";
        size = Math.round((dataUrl.length - dataUrl.indexOf(",") - 1) * 0.75);
      }
    }
    const hash = await hashOf(dataUrl);
    const hit = ledgerGet(hash);
    if (hit) { markReuse(hit); return { id: attIdFor(hash), name: hit.name, mime: hit.mime, size: hit.size, url: hit.url, kind: hit.kind }; }
    const endpoint = isImg ? "/upload" : "/upload-file";
    const body = isImg ? { dataUrl, folder: "forum" } : { dataUrl, folder: "forum", fileName: name };
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 45000);
    let j = null;
    try {
      const res = await fetch(workerBase() + endpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body), signal: ctrl.signal });
      j = await res.json();
    } finally { clearTimeout(timer); }
    if (!j || !j.ok || !j.url) throw new Error((j && j.error) || tr("Не удалось загрузить файл", "Faylni yuklab bölmadi"));
    const rec = { url: j.url, key: j.key || "", name: j.name || name, mime: j.mime || mime, size: Number(j.size) || size, kind: isImg ? "image" : "file" };
    ledgerPut(hash, rec);
    return { id: attIdFor(hash), name: rec.name, mime: rec.mime, size: rec.size, url: rec.url, kind: rec.kind };
  }
  async function addFiles(files, list, rerender) {
    const arr = Array.from(files || []).filter(Boolean);
    if (!arr.length) return;
    const room = MAX_ATT - list.length;
    if (room <= 0) { toast(tr(`Максимум ${MAX_ATT} вложений`, `Eng köpi ${MAX_ATT} fayl`)); return; }
    for (const f of arr.slice(0, room)) {
      S.uploading++; rerender();
      try {
        const att = await uploadOne(f);
        if (!list.some(x => x.url === att.url)) list.push(att);
        sound("save");
      } catch (e) { toast(`${esc(f.name)}: ${esc(e && e.message || "error")}`); }
      finally { S.uploading--; rerender(); }
    }
  }
  function attPreviewHtml(list, scope) {
    if (!list.length && !S.uploading) return "";
    return `<div class="pf-att-strip">${list.map(a => a.kind === "image"
      ? `<span class="pf-att-thumb"><img src="${esc(a.url)}" alt=""><button type="button" class="pf-att-x" data-att-del="${esc(a.id)}" data-scope="${scope}">✕</button></span>`
      : `<span class="pf-att-chip">${IC.file}<span class="pf-att-nm">${esc(a.name)}</span><span class="pf-att-sz">${esc(fmtSize(a.size))}</span><button type="button" class="pf-att-x" data-att-del="${esc(a.id)}" data-scope="${scope}">✕</button></span>`
    ).join("")}${S.uploading ? `<span class="pf-att-chip up"><span class="pf-spin"></span>${esc(tr("Загрузка…", "Yuklanmoqda…"))}</span>` : ""}</div>`;
  }
  function bindAttPreview(container, list, scope, rerender) {
    container.querySelectorAll(`[data-att-del][data-scope="${scope}"]`).forEach(b => b.onclick = () => {
      const i = list.findIndex(x => x.id === b.dataset.attDel);
      if (i >= 0) list.splice(i, 1);
      sound("tap"); rerender();
    });
  }
  function attViewHtml(o) {
    const list = attsOf(o);
    if (!list.length) return "";
    const imgs = list.filter(a => a.kind === "image"), files = list.filter(a => a.kind !== "image");
    return `<div class="pf-atts">
      ${imgs.length ? `<div class="pf-att-grid">${imgs.map((a, i) => `<button type="button" class="pf-att-img" data-lb="${esc(o.id)}" data-lbi="${i}" title="${esc(a.name)}"><img src="${esc(a.url)}" alt="${esc(a.name)}" loading="lazy"><span class="pf-att-zoom">${IC.zoom}</span></button>`).join("")}</div>` : ""}
      ${files.length ? `<div class="pf-att-files">${files.map(a => `<a class="pf-att-file" href="${esc(a.url)}" target="_blank" rel="noopener noreferrer" download="${esc(a.name)}">${IC.file}<span class="pf-att-nm">${esc(a.name)}</span><span class="pf-att-sz">${esc(fmtSize(a.size))}</span>${IC.dl}</a>`).join("")}</div>` : ""}
    </div>`;
  }
  function bindAttView(container) {
    container.querySelectorAll("[data-lb]").forEach(b => b.onclick = () => {
      const owner = DB.posts.find(p => p.id === b.dataset.lb) || DB.threads.find(t => t.id === b.dataset.lb);
      if (!owner) return;
      openLightbox(attsOf(owner).filter(a => a.kind === "image"), Number(b.dataset.lbi) || 0);
    });
  }
  function openLightbox(imgs, idx) {
    if (!imgs.length || !root) return;
    lbState = { imgs, idx: Math.max(0, Math.min(imgs.length - 1, idx)) };
    let box = root.querySelector("#pfLightbox");
    if (!box) { box = document.createElement("div"); box.id = "pfLightbox"; box.className = "pf-lightbox"; root.appendChild(box); }
    const paint = () => {
      const a = lbState.imgs[lbState.idx];
      box.innerHTML = `<button type="button" class="pf-lb-x" id="pfLbX">${IC.close}</button>
        ${lbState.imgs.length > 1 ? `<button type="button" class="pf-lb-nav prev" id="pfLbP">${IC.back}</button><button type="button" class="pf-lb-nav next" id="pfLbN">${IC.back}</button>` : ""}
        <img src="${esc(a.url)}" alt="${esc(a.name)}">
        <div class="pf-lb-bar"><span>${esc(a.name)} · ${lbState.idx + 1}/${lbState.imgs.length}</span><a href="${esc(a.url)}" target="_blank" rel="noopener noreferrer" download="${esc(a.name)}">${IC.dl}${esc(tr("Скачать", "Yuklab oliş"))}</a></div>`;
      box.querySelector("#pfLbX").onclick = closeLightbox;
      const p = box.querySelector("#pfLbP"), n = box.querySelector("#pfLbN");
      if (p) p.onclick = () => { lbState.idx = (lbState.idx - 1 + lbState.imgs.length) % lbState.imgs.length; paint(); };
      if (n) n.onclick = () => { lbState.idx = (lbState.idx + 1) % lbState.imgs.length; paint(); };
    };
    box.onclick = e => { if (e.target === box) closeLightbox(); };
    paint(); box.classList.add("on");
  }
  function closeLightbox() {
    const box = root && root.querySelector("#pfLightbox");
    if (box) { box.classList.remove("on"); box.innerHTML = ""; }
    lbState = null;
  }

  /* ---------------- custom select ---------------- */
  function closeSelects() { selApis.forEach(s => { try { s.close(); } catch (_) {} }); }
  function pfSelect(host, options, value, onChange, placeholder) {
    host.innerHTML = "";
    const btn = document.createElement("button");
    btn.type = "button"; btn.className = "pf-sel-trigger";
    btn.setAttribute("aria-haspopup", "listbox"); btn.setAttribute("aria-expanded", "false");
    const val = document.createElement("span"); val.className = "pf-sel-val";
    const chev = document.createElement("span"); chev.className = "pf-sel-chev"; chev.innerHTML = IC.chev;
    btn.append(val, chev); host.appendChild(btn);
    let list = options.slice(), cur = value, menu = null;
    function paint() { const f = list.find(o => o.v === cur); val.textContent = f ? f.l : (placeholder || "—"); val.classList.toggle("ph", !f); }
    function close() {
      if (menu) { menu.remove(); menu = null; }
      btn.classList.remove("open"); btn.setAttribute("aria-expanded", "false");
      document.removeEventListener("pointerdown", outside, true);
    }
    function outside(e) { if (menu && !menu.contains(e.target) && !btn.contains(e.target)) close(); }
    function open() {
      closeSelects();
      menu = document.createElement("div"); menu.className = "pf-sel-list"; menu.setAttribute("role", "listbox");
      menu.innerHTML = list.length
        ? list.map(o => `<button type="button" role="option" aria-selected="${o.v === cur}" class="pf-sel-opt${o.v === cur ? " on" : ""}" data-v="${esc(o.v)}"><span>${esc(o.l)}</span>${o.v === cur ? IC.check : ""}</button>`).join("")
        : `<div class="pf-sel-empty">${esc(placeholder || "—")}</div>`;
      root.appendChild(menu);
      const r = btn.getBoundingClientRect();
      const w = Math.max(r.width, 200);
      const mh = Math.min(280, Math.max(56, list.length * 38 + 12));
      let top = r.bottom + 6;
      if (top + mh > innerHeight - 10) top = Math.max(10, r.top - mh - 6);
      menu.style.width = w + "px";
      menu.style.left = Math.max(8, Math.min(r.left, innerWidth - w - 8)) + "px";
      menu.style.top = top + "px"; menu.style.maxHeight = mh + "px";
      btn.classList.add("open"); btn.setAttribute("aria-expanded", "true");
      menu.addEventListener("click", e => {
        const o = e.target.closest("[data-v]"); if (!o) return;
        cur = o.dataset.v; paint(); close(); sound("tap"); onChange(cur);
      });
      menu.addEventListener("keydown", e => {
        const items = Array.from(menu.querySelectorAll(".pf-sel-opt"));
        const i = items.indexOf(document.activeElement);
        if (e.key === "ArrowDown") { e.preventDefault(); (items[i + 1] || items[0]).focus(); }
        else if (e.key === "ArrowUp") { e.preventDefault(); (items[i - 1] || items[items.length - 1]).focus(); }
        else if (e.key === "Escape") { e.preventDefault(); close(); btn.focus(); }
      });
      document.addEventListener("pointerdown", outside, true);
      const on = menu.querySelector(".pf-sel-opt.on") || menu.querySelector(".pf-sel-opt");
      if (on) { on.focus({ preventScroll: true }); on.scrollIntoView({ block: "nearest" }); }
    }
    btn.addEventListener("click", () => { menu ? close() : open(); });
    btn.addEventListener("keydown", e => { if (e.key === "ArrowDown") { e.preventDefault(); open(); } });
    const api = { close, set(v) { cur = v; paint(); } };
    selApis.push(api); paint();
    return api;
  }

  /* ---------------- tooltip ---------------- */
  function tipEl() {
    let t = document.getElementById("pfTip");
    if (!t) { t = document.createElement("div"); t.id = "pfTip"; t.className = "pf-tip"; document.body.appendChild(t); }
    return t;
  }
  function tipMove(e) {
    const t = document.getElementById("pfTip"); if (!t) return;
    const pad = 16, r = t.getBoundingClientRect();
    let x = e.clientX + pad, y = e.clientY + pad;
    if (x + r.width > innerWidth - 8) x = e.clientX - r.width - pad;
    if (y + r.height > innerHeight - 8) y = e.clientY - r.height - pad;
    t.style.left = Math.max(8, x) + "px"; t.style.top = Math.max(8, y) + "px";
  }
  function tipShow(text, e) { const t = tipEl(); t.textContent = text; t.classList.add("on"); tipMove(e); }
  function tipHide() { const t = document.getElementById("pfTip"); if (t) t.classList.remove("on"); }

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
  --ok:#10b981; --warn:#f59e0b; --bad:#ef4444;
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
#${ROOT_ID} .pf-head{position:relative;z-index:2;flex:0 0 auto;display:flex;align-items:center;gap:14px;padding:16px 20px;border-bottom:1px solid var(--ln)}
#${ROOT_ID} .pf-logo{width:40px;height:40px;border-radius:13px;flex:0 0 auto;color:#fff;display:inline-flex;align-items:center;justify-content:center;background:linear-gradient(140deg,var(--a),var(--a2));box-shadow:0 10px 22px rgba(var(--ar),.34)}
#${ROOT_ID} .pf-h1{font-size:17px;font-weight:800;letter-spacing:-.015em;line-height:1.15}
#${ROOT_ID} .pf-h2{font-size:11.5px;color:var(--ink2);font-weight:600;margin-top:2px;display:flex;align-items:center;gap:6px;flex-wrap:wrap}
#${ROOT_ID} .pf-mode{display:inline-flex;align-items:center;gap:5px;height:20px;padding:0 8px;border-radius:999px;font-size:10px;font-weight:800}
#${ROOT_ID} .pf-mode.cloud{background:rgba(16,185,129,.13);color:#059669;border:1px solid rgba(16,185,129,.28)}
#${ROOT_ID} .pf-mode.local{background:rgba(245,158,11,.15);color:#b45309;border:1px solid rgba(245,158,11,.3)}
body.dark #${ROOT_ID} .pf-mode.cloud{color:#34d399} body.dark #${ROOT_ID} .pf-mode.local{color:#fcd34d}
#${ROOT_ID} .pf-sync,#${ROOT_ID} .pf-reuse{display:inline-flex;align-items:center;gap:5px;height:20px;padding:0 8px;border-radius:999px;font-size:10px;font-weight:800;background:rgba(var(--ar),.1);color:var(--a);border:1px solid rgba(var(--ar),.24);font-variant-numeric:tabular-nums}
#${ROOT_ID} .pf-hstat{margin-left:auto;display:flex;align-items:center;gap:8px}
#${ROOT_ID} .pf-stat{display:inline-flex;align-items:center;gap:6px;height:28px;padding:0 11px;border-radius:999px;background:var(--sf2);border:1px solid var(--ln);font-size:11.5px;font-weight:800;color:var(--ink2);font-variant-numeric:tabular-nums}
#${ROOT_ID} .pf-stat b{color:var(--ink)}
#${ROOT_ID} .pf-x{width:34px;height:34px;border-radius:50%;border:1px solid var(--ln);background:var(--sf2);color:var(--ink2);cursor:pointer;display:inline-flex;align-items:center;justify-content:center;transition:.18s}
#${ROOT_ID} .pf-x:hover{background:var(--bad);border-color:var(--bad);color:#fff;transform:rotate(90deg)}
#${ROOT_ID} .pf-main{flex:1 1 auto;display:flex;min-height:0;position:relative;z-index:2;overflow:hidden}
#${ROOT_ID} .pf-rail{width:236px;flex:0 0 auto;border-right:1px solid var(--ln);padding:14px 12px;overflow-y:auto;background:var(--sf2)}
#${ROOT_ID} .pf-rail-t{font-size:9.5px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;color:var(--ink2);margin:12px 8px 7px}
#${ROOT_ID} .pf-rail-t:first-child{margin-top:0}
#${ROOT_ID} .pf-nav{display:flex;align-items:center;gap:9px;width:100%;padding:9px 10px;border-radius:11px;border:1px solid transparent;background:transparent;font-family:inherit;font-size:12.5px;font-weight:700;color:var(--ink2);cursor:pointer;text-align:left;transition:.16s;margin-bottom:2px}
#${ROOT_ID} .pf-nav:hover{background:var(--sf);border-color:var(--ln);color:var(--ink)}
#${ROOT_ID} .pf-nav.on{background:rgba(var(--ar),.11);border-color:rgba(var(--ar),.3);color:var(--a)}
#${ROOT_ID} .pf-nav .pf-ni{width:24px;height:24px;border-radius:8px;flex:0 0 auto;display:inline-flex;align-items:center;justify-content:center;color:var(--nc,var(--a));background:color-mix(in srgb,var(--nc,var(--a)) 14%,transparent)}
#${ROOT_ID} .pf-nav .pf-nl{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#${ROOT_ID} .pf-nav b{font-size:10.5px;font-weight:800;color:var(--ink2);font-variant-numeric:tabular-nums}
#${ROOT_ID} .pf-nav.on b{color:var(--a)}
#${ROOT_ID} .pf-content{flex:1 1 auto;min-width:0;min-height:0;display:flex;flex-direction:column;overflow:hidden}
#${ROOT_ID} .pf-pane-wrap{flex:1 1 auto;min-height:0;display:flex;flex-direction:column;overflow:hidden}
#${ROOT_ID} .pf-tools{flex:0 0 auto;display:flex;align-items:center;gap:9px;padding:12px 16px;border-bottom:1px solid var(--ln);flex-wrap:wrap}
#${ROOT_ID} .pf-search{position:relative;flex:1;min-width:170px}
#${ROOT_ID} .pf-search svg{position:absolute;left:11px;top:50%;transform:translateY(-50%);color:var(--ink2);pointer-events:none}
#${ROOT_ID} .pf-inp{height:36px;width:100%;border-radius:11px;border:1px solid var(--ln);background:var(--sf2);color:var(--ink);font-family:inherit;font-size:12.5px;font-weight:600;padding:0 12px;outline:none;transition:.16s;box-sizing:border-box}
#${ROOT_ID} .pf-search .pf-inp{padding-left:32px}
#${ROOT_ID} .pf-inp:focus{border-color:rgba(var(--ar),.6);box-shadow:0 0 0 3px rgba(var(--ar),.14);background:var(--sf)}
#${ROOT_ID} .pf-sel-trigger{display:inline-flex;align-items:center;justify-content:space-between;gap:8px;height:36px;min-width:150px;padding:0 11px;border-radius:11px;border:1px solid var(--ln);background:var(--sf2);color:var(--ink);font-family:inherit;font-size:12.5px;font-weight:700;cursor:pointer;text-align:left;transition:.16s}
#${ROOT_ID} .pf-sel-trigger:hover{border-color:rgba(var(--ar),.45)}
#${ROOT_ID} .pf-sel-trigger.open{border-color:rgba(var(--ar),.6);box-shadow:0 0 0 3px rgba(var(--ar),.14);background:var(--sf)}
#${ROOT_ID} .pf-sel-val{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#${ROOT_ID} .pf-sel-val.ph{color:var(--ink2);font-weight:600}
#${ROOT_ID} .pf-sel-chev{color:var(--ink2);display:inline-flex;transition:transform .2s}
#${ROOT_ID} .pf-sel-trigger.open .pf-sel-chev{transform:rotate(180deg)}
#${ROOT_ID} .pf-sel-list{position:fixed;z-index:200;background:var(--sf);border:1px solid var(--ln);border-radius:14px;box-shadow:0 18px 44px rgba(20,14,50,.24);padding:5px;overflow-y:auto;overscroll-behavior:contain;scrollbar-width:thin;scrollbar-color:rgba(var(--ar),.34) transparent;animation:pfSelIn .16s cubic-bezier(.22,1,.36,1) both}
@keyframes pfSelIn{from{opacity:0;transform:translateY(-4px)}to{opacity:1;transform:none}}
#${ROOT_ID} .pf-sel-list::-webkit-scrollbar{width:7px}
#${ROOT_ID} .pf-sel-list::-webkit-scrollbar-track{background:transparent}
#${ROOT_ID} .pf-sel-list::-webkit-scrollbar-thumb{background:rgba(var(--ar),.32);border-radius:99px}
#${ROOT_ID} .pf-sel-opt{display:flex;align-items:center;justify-content:space-between;gap:8px;width:100%;padding:9px 10px;border:none;background:transparent;border-radius:10px;font-family:inherit;font-size:12.5px;font-weight:700;color:var(--ink);cursor:pointer;text-align:left;transition:.14s}
#${ROOT_ID} .pf-sel-opt span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#${ROOT_ID} .pf-sel-opt:hover,#${ROOT_ID} .pf-sel-opt:focus-visible{background:rgba(var(--ar),.12);color:var(--a);outline:none}
#${ROOT_ID} .pf-sel-opt.on{color:var(--a)}
#${ROOT_ID} .pf-sel-empty{padding:12px 10px;font-size:12px;font-weight:600;color:var(--ink2);text-align:center}
#${ROOT_ID} .pf-btn{display:inline-flex;align-items:center;gap:7px;height:36px;padding:0 14px;border-radius:11px;border:1px solid var(--ln);background:var(--sf2);color:var(--ink);font-family:inherit;font-size:12.5px;font-weight:800;cursor:pointer;white-space:nowrap;transition:.16s}
#${ROOT_ID} .pf-btn:hover{border-color:rgba(var(--ar),.45);color:var(--a);transform:translateY(-1px)}
#${ROOT_ID} .pf-btn.pri{background:linear-gradient(135deg,var(--a),var(--a2));border-color:transparent;color:#fff;box-shadow:0 6px 16px rgba(var(--ar),.3)}
#${ROOT_ID} .pf-btn.pri:hover{color:#fff;filter:brightness(1.07)}
#${ROOT_ID} .pf-btn.icon{width:36px;padding:0;justify-content:center}
#${ROOT_ID} .pf-btn.warn{border-color:rgba(245,158,11,.45);background:rgba(245,158,11,.12);color:#b45309}
#${ROOT_ID} .pf-btn.warn:hover{background:#f59e0b;border-color:#f59e0b;color:#fff}
body.dark #${ROOT_ID} .pf-btn.warn{color:#fcd34d}
#${ROOT_ID} .pf-btn .pf-bn{min-width:18px;height:18px;padding:0 5px;border-radius:999px;background:currentColor;color:var(--sf);font-size:10px;display:inline-flex;align-items:center;justify-content:center;font-variant-numeric:tabular-nums}
#${ROOT_ID} .pf-btn:disabled{opacity:.5;cursor:not-allowed;transform:none}
#${ROOT_ID} .pf-scroll{flex:1 1 auto;min-height:0;overflow-y:auto;overflow-x:hidden;overscroll-behavior:contain;padding:12px 16px 18px;-webkit-overflow-scrolling:touch}
#${ROOT_ID} .pf-scroll,#${ROOT_ID} .pf-rail,#${ROOT_ID} .pf-modal-body,#${ROOT_ID} textarea,#${ROOT_ID} .pf-people{scrollbar-width:thin;scrollbar-color:rgba(var(--ar),.34) transparent}
#${ROOT_ID} .pf-scroll::-webkit-scrollbar,#${ROOT_ID} .pf-rail::-webkit-scrollbar,#${ROOT_ID} .pf-modal-body::-webkit-scrollbar,#${ROOT_ID} textarea::-webkit-scrollbar,#${ROOT_ID} .pf-people::-webkit-scrollbar{width:9px;height:9px}
#${ROOT_ID} .pf-scroll::-webkit-scrollbar-track,#${ROOT_ID} .pf-rail::-webkit-scrollbar-track,#${ROOT_ID} .pf-modal-body::-webkit-scrollbar-track,#${ROOT_ID} textarea::-webkit-scrollbar-track{background:transparent}
#${ROOT_ID} .pf-scroll::-webkit-scrollbar-thumb,#${ROOT_ID} .pf-rail::-webkit-scrollbar-thumb,#${ROOT_ID} .pf-modal-body::-webkit-scrollbar-thumb,#${ROOT_ID} textarea::-webkit-scrollbar-thumb{background:rgba(var(--ar),.3);border-radius:99px;border:2px solid transparent;background-clip:padding-box}
#${ROOT_ID} .pf-scroll::-webkit-scrollbar-thumb:hover,#${ROOT_ID} textarea::-webkit-scrollbar-thumb:hover{background:rgba(var(--ar),.6);background-clip:padding-box}
#${ROOT_ID} .pf-row{display:flex;gap:12px;padding:13px;border-radius:16px;border:1px solid var(--ln);background:var(--sf2);margin-bottom:9px;cursor:pointer;position:relative;overflow:hidden;transition:transform .18s cubic-bezier(.22,1,.36,1),box-shadow .2s,border-color .18s}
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
#${ROOT_ID} .pf-tag{display:inline-flex;align-items:center;gap:5px;height:21px;padding:0 8px;border-radius:999px;font-size:10px;font-weight:800;background:color-mix(in srgb,var(--tc,var(--a)) 13%,transparent);color:var(--tc,var(--a));border:1px solid color-mix(in srgb,var(--tc,var(--a)) 28%,transparent)}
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
#${ROOT_ID} .pf-chk-m{font-size:10px;color:var(--ink2);font-weight:700;margin-top:2px;display:block}
#${ROOT_ID} .pf-assignees{display:flex;align-items:center;gap:5px;flex-wrap:wrap}
#${ROOT_ID} .pf-post{display:flex;gap:11px;padding:12px;border-radius:15px;border:1px solid var(--ln);background:var(--sf2);margin-bottom:8px}
#${ROOT_ID} .pf-post.answer{border-color:rgba(16,185,129,.4);background:rgba(16,185,129,.06)}
#${ROOT_ID} .pf-post-h{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:5px}
#${ROOT_ID} .pf-post-n{font-size:12.5px;font-weight:800}
#${ROOT_ID} .pf-post-t{font-size:10.5px;color:var(--ink2);font-weight:600}
#${ROOT_ID} .pf-quote{border-left:3px solid rgba(var(--ar),.4);padding:5px 9px;margin-bottom:7px;border-radius:0 8px 8px 0;background:var(--sf);font-size:11.5px;color:var(--ink2);font-weight:600}
#${ROOT_ID} .pf-compose{flex:0 0 auto;padding:12px 16px;border-top:1px solid var(--ln);background:var(--sf)}
#${ROOT_ID} .pf-reply-to{display:flex;align-items:center;gap:8px;font-size:11px;font-weight:700;color:var(--a);margin-bottom:7px}
#${ROOT_ID} .pf-reply-to button{border:none;background:transparent;color:var(--ink2);cursor:pointer;font-size:14px;line-height:1}
#${ROOT_ID} .pf-ta-wrap{position:relative;border-radius:13px;transition:box-shadow .16s}
#${ROOT_ID} .pf-ta-wrap.drop{box-shadow:0 0 0 3px rgba(var(--ar),.3)}
#${ROOT_ID} textarea.pf-ta{width:100%;min-height:74px;max-height:200px;border-radius:13px;border:1px solid var(--ln);background:var(--sf2);color:var(--ink);font-family:inherit;font-size:13px;font-weight:600;line-height:1.5;padding:11px 12px;outline:none;resize:vertical;transition:.16s;box-sizing:border-box}
#${ROOT_ID} textarea.pf-ta:focus{border-color:rgba(var(--ar),.6);box-shadow:0 0 0 3px rgba(var(--ar),.14);background:var(--sf)}
#${ROOT_ID} .pf-compose-f{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:8px;flex-wrap:wrap}
#${ROOT_ID} .pf-compose-l{display:flex;align-items:center;gap:8px}
#${ROOT_ID} .pf-hint{font-size:10.5px;color:var(--ink2);font-weight:600}
#${ROOT_ID} .pf-att-strip{display:flex;flex-wrap:wrap;gap:7px;margin-top:9px}
#${ROOT_ID} .pf-att-thumb{position:relative;width:66px;height:66px;border-radius:11px;overflow:hidden;border:1px solid var(--ln);background:var(--sf2)}
#${ROOT_ID} .pf-att-thumb img{width:100%;height:100%;object-fit:cover;display:block}
#${ROOT_ID} .pf-att-chip{display:inline-flex;align-items:center;gap:7px;height:34px;padding:0 9px;border-radius:11px;border:1px solid var(--ln);background:var(--sf2);font-size:11.5px;font-weight:700;color:var(--ink);max-width:260px}
#${ROOT_ID} .pf-att-chip.up{color:var(--ink2)}
#${ROOT_ID} .pf-att-nm{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:150px}
#${ROOT_ID} .pf-att-sz{font-size:10px;color:var(--ink2);font-variant-numeric:tabular-nums}
#${ROOT_ID} .pf-att-x{width:19px;height:19px;border-radius:50%;border:none;background:rgba(15,23,42,.55);color:#fff;font-size:10px;line-height:1;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;flex:0 0 auto}
#${ROOT_ID} .pf-att-thumb .pf-att-x{position:absolute;top:3px;right:3px}
#${ROOT_ID} .pf-att-x:hover{background:var(--bad)}
#${ROOT_ID} .pf-spin{width:13px;height:13px;border-radius:50%;border:2px solid rgba(var(--ar),.25);border-top-color:var(--a);animation:pfSpin .7s linear infinite;display:inline-block}
@keyframes pfSpin{to{transform:rotate(360deg)}}
#${ROOT_ID} .pf-atts{margin-top:10px;display:flex;flex-direction:column;gap:8px}
#${ROOT_ID} .pf-att-grid{display:flex;flex-wrap:wrap;gap:7px}
#${ROOT_ID} .pf-att-img{position:relative;width:104px;height:104px;border-radius:12px;overflow:hidden;border:1px solid var(--ln);background:var(--sf);padding:0;cursor:zoom-in;transition:transform .18s,box-shadow .2s}
#${ROOT_ID} .pf-att-img img{width:100%;height:100%;object-fit:cover;display:block}
#${ROOT_ID} .pf-att-img:hover{transform:translateY(-2px);box-shadow:0 10px 22px rgba(20,14,50,.18)}
#${ROOT_ID} .pf-att-zoom{position:absolute;right:5px;bottom:5px;width:22px;height:22px;border-radius:7px;background:rgba(10,6,26,.6);color:#fff;display:inline-flex;align-items:center;justify-content:center;opacity:0;transition:.18s}
#${ROOT_ID} .pf-att-img:hover .pf-att-zoom{opacity:1}
#${ROOT_ID} .pf-att-files{display:flex;flex-wrap:wrap;gap:7px}
#${ROOT_ID} .pf-att-file{display:inline-flex;align-items:center;gap:8px;height:36px;padding:0 11px;border-radius:11px;border:1px solid var(--ln);background:var(--sf);color:var(--ink);font-size:11.5px;font-weight:700;text-decoration:none;max-width:280px;transition:.16s}
#${ROOT_ID} .pf-att-file:hover{border-color:rgba(var(--ar),.45);color:var(--a);transform:translateY(-1px)}
#${ROOT_ID} .pf-lightbox{position:absolute;inset:0;z-index:120;display:none;align-items:center;justify-content:center;background:rgba(6,4,16,.92);padding:24px}
#${ROOT_ID} .pf-lightbox.on{display:flex}
#${ROOT_ID} .pf-lightbox img{max-width:92%;max-height:82%;object-fit:contain;border-radius:12px;box-shadow:0 30px 80px rgba(0,0,0,.6)}
#${ROOT_ID} .pf-lb-x{position:absolute;top:16px;right:16px;width:38px;height:38px;border-radius:50%;border:none;background:rgba(255,255,255,.14);color:#fff;cursor:pointer;display:inline-flex;align-items:center;justify-content:center}
#${ROOT_ID} .pf-lb-x:hover{background:var(--bad)}
#${ROOT_ID} .pf-lb-nav{position:absolute;top:50%;transform:translateY(-50%);width:44px;height:44px;border-radius:50%;border:none;background:rgba(255,255,255,.14);color:#fff;cursor:pointer;display:inline-flex;align-items:center;justify-content:center}
#${ROOT_ID} .pf-lb-nav:hover{background:rgba(255,255,255,.3)}
#${ROOT_ID} .pf-lb-nav.prev{left:16px} #${ROOT_ID} .pf-lb-nav.next{right:16px}
#${ROOT_ID} .pf-lb-nav.next svg{transform:rotate(180deg)}
#${ROOT_ID} .pf-lb-bar{position:absolute;left:0;right:0;bottom:16px;display:flex;align-items:center;justify-content:center;gap:16px;color:#fff;font-size:12px;font-weight:700}
#${ROOT_ID} .pf-lb-bar a{display:inline-flex;align-items:center;gap:6px;color:#fff;text-decoration:none;background:rgba(255,255,255,.14);padding:7px 12px;border-radius:10px}
#${ROOT_ID} .pf-undo{position:absolute;left:50%;bottom:16px;transform:translateX(-50%);z-index:110;display:flex;align-items:center;gap:12px;padding:10px 14px;border-radius:13px;background:var(--ink);color:var(--sf);font-size:12px;font-weight:700;box-shadow:0 16px 40px rgba(10,6,26,.4);transition:opacity .2s,transform .2s}
#${ROOT_ID} .pf-undo.off{opacity:0;pointer-events:none;transform:translate(-50%,10px)}
#${ROOT_ID} .pf-undo button{border:none;background:rgba(255,255,255,.16);color:inherit;font-family:inherit;font-size:11.5px;font-weight:800;padding:5px 10px;border-radius:8px;cursor:pointer}
body.dark #${ROOT_ID} .pf-undo{background:#0d0a20;color:#f0eeff;border:1px solid var(--ln)}
#${ROOT_ID} .pf-modal{position:absolute;inset:0;z-index:100;display:flex;align-items:center;justify-content:center;padding:18px;background:rgba(12,8,26,.5);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px)}
#${ROOT_ID} .pf-modal.off{display:none}
#${ROOT_ID} .pf-modal-box{width:min(96%,620px);max-height:92%;background:var(--sf);border:1px solid var(--ln);border-radius:20px;display:flex;flex-direction:column;overflow:hidden;box-shadow:0 30px 70px rgba(10,6,26,.4)}
#${ROOT_ID} .pf-modal-h{flex:0 0 auto;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:14px 18px;border-bottom:1px solid var(--ln);background:linear-gradient(120deg,rgba(var(--ar),.1),transparent)}
#${ROOT_ID} .pf-modal-t{font-size:15px;font-weight:800}
#${ROOT_ID} .pf-modal-body{flex:1 1 auto;min-height:0;padding:16px 18px;overflow-y:auto;display:flex;flex-direction:column;gap:12px}
#${ROOT_ID} .pf-modal-f{flex:0 0 auto;padding:12px 18px;border-top:1px solid var(--ln);display:flex;justify-content:flex-end;gap:8px}
#${ROOT_ID} .pf-lbl{font-size:9.5px;font-weight:800;letter-spacing:.09em;text-transform:uppercase;color:var(--ink2);margin-bottom:5px;display:block}
#${ROOT_ID} .pf-seg{display:flex;gap:6px}
#${ROOT_ID} .pf-seg button{flex:1;height:38px;border-radius:11px;border:1px solid var(--ln);background:var(--sf2);color:var(--ink2);font-family:inherit;font-size:12.5px;font-weight:800;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:7px;transition:.16s}
#${ROOT_ID} .pf-seg button.on{background:rgba(var(--ar),.12);border-color:rgba(var(--ar),.4);color:var(--a)}
#${ROOT_ID} .pf-grid2{display:grid;grid-template-columns:1fr 1fr;gap:12px}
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
  #${ROOT_ID} .pf-rail{width:auto;flex:0 0 auto;border-right:none;border-bottom:1px solid var(--ln);display:flex;gap:6px;overflow-x:auto;overflow-y:hidden;padding:10px 12px;align-items:center}
  #${ROOT_ID} .pf-rail-t{display:none}
  #${ROOT_ID} .pf-nav{width:auto;flex:0 0 auto;margin:0;white-space:nowrap;padding:8px 11px}
  #${ROOT_ID} .pf-nav .pf-nl{max-width:120px}
  #${ROOT_ID} .pf-grid2{grid-template-columns:1fr}
  #${ROOT_ID} .pf-hstat .pf-stat{display:none}
  #${ROOT_ID} .pf-row-r{min-width:60px}
  #${ROOT_ID} .pf-sel-trigger{flex:1;min-width:130px}
}
@media (prefers-reduced-motion:reduce){#${ROOT_ID} *{animation:none!important;transition:none!important}}
.pf-top-btn{position:relative!important}
.pf-top-btn.pf-standalone{width:40px;height:40px;flex:0 0 auto;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;border:1px solid var(--border,#e8eaf0);background:var(--surface,#fff);color:var(--text,#171432);cursor:pointer;padding:0;transition:transform .16s,border-color .16s,box-shadow .2s,color .16s,background .16s}
.pf-top-btn.pf-standalone:hover{transform:translateY(-1px);border-color:rgba(var(--accent-rgb,255,107,61),.5);color:var(--accent,#ff6b3d);background:var(--surface-alt,#f5f6fa);box-shadow:0 8px 18px rgba(var(--accent-rgb,255,107,61),.18)}
.pf-top-btn .pf-badge{position:absolute;top:-3px;right:-3px;min-width:18px;height:18px;padding:0 5px;border-radius:999px;background:var(--accent,#ff6b3d);color:#fff;font-size:9.5px;font-weight:800;display:inline-flex;align-items:center;justify-content:center;border:2px solid var(--surface,#fff);font-variant-numeric:tabular-nums;pointer-events:none}
.pf-top-btn .pf-badge.off{display:none}
.pf-tip{position:fixed;z-index:2400;pointer-events:none;padding:6px 10px;border-radius:9px;background:var(--text,#171432);color:var(--surface,#fff);font-family:'Onest','Manrope',system-ui,sans-serif;font-size:11.5px;font-weight:700;white-space:nowrap;box-shadow:0 10px 26px rgba(10,6,26,.32);opacity:0;transform:translateY(4px);transition:opacity .14s ease,transform .14s ease;left:0;top:0}
.pf-tip.on{opacity:1;transform:none}
body.dark .pf-tip{background:#0d0a20;color:#f0eeff;border:1px solid var(--border,#332b5c)}
`;
  }

  /* ---------------- topbar button ---------------- */
  function iconRowInfo() {
    const header = document.querySelector("header.topbar") || document.querySelector(".topbar");
    if (!header) return null;
    let donor = header.querySelector('#globalSearchBtn, [onclick*="GlobalSearch"], [onclick*="globalSearch"], [data-action="search"]');
    if (!donor) {
      const circles = Array.from(header.querySelectorAll('button.icon-circle-btn, button[class*="icon-circle"], button[class*="icon-btn"]'));
      donor = circles[0] || null;
    }
    if (!donor || !donor.parentElement) return null;
    return { row: donor.parentElement, donor, header };
  }
  function injectTopButton() {
    if (!me()) return;
    const info = iconRowInfo();
    const header = document.querySelector("header.topbar") || document.querySelector(".topbar");
    if (!header) return;
    let btn = document.getElementById("pfTopBtn");
    if (!btn) {
      btn = document.createElement("button");
      btn.type = "button"; btn.id = "pfTopBtn";
      btn.innerHTML = `${IC.forum}<span class="pf-badge off" id="pfTopBadge">0</span>`;
      btn.onclick = () => { tipHide(); openForum(); };
      btn.addEventListener("mouseenter", e => tipShow(tr("Форум портала", "Portal forumi"), e));
      btn.addEventListener("mousemove", tipMove);
      btn.addEventListener("mouseleave", tipHide);
      btn.addEventListener("focus", () => { const r = btn.getBoundingClientRect(); tipShow(tr("Форум портала", "Portal forumi"), { clientX: r.left, clientY: r.bottom }); });
      btn.addEventListener("blur", tipHide);
    }
    btn.setAttribute("aria-label", tr("Форум портала", "Portal forumi"));
    if (info) {
      const cls = String(info.donor.className || "").replace(/\bpf-top-btn\b|\bpf-standalone\b/g, "").trim();
      btn.className = (cls ? cls + " " : "") + "pf-top-btn";
      if (btn.parentElement !== info.row) {
        const chip = Array.from(info.row.children).find(el => el !== btn && (el.textContent || "").includes(me().name || "\u0000"));
        if (chip) info.row.insertBefore(btn, chip); else info.row.appendChild(btn);
      }
    } else {
      btn.className = "pf-top-btn pf-standalone";
      if (btn.parentElement !== header) header.appendChild(btn);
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
  function updateReuseChip() {
    const el = root && root.querySelector("#pfReuse");
    if (el) el.innerHTML = `${IC.recycle}<span>${REUSE_COUNT}</span>`;
  }
  function updatePurgeBtn() {
    const b = root && root.querySelector("#pfPurge");
    if (!b) return;
    const n = sysPendingCount();
    b.style.display = n > 0 ? "" : "none";
    b.innerHTML = `${IC.broom}<span class="pf-bn">${n}</span>`;
    b.setAttribute("title", tr(`Убрать системные ветки радара (${n})`, `Radar tizim mavzularini tozalaş (${n})`));
  }

  /* ---------------- render ---------------- */
  function renderRail() {
    const rail = root.querySelector("#pfRail"); if (!rail) return;
    const u = me(), counts = {};
    liveThreads().forEach(t => { counts[t.catId] = (counts[t.catId] || 0) + 1; });
    const nav = (id, label, icon, color, count) => `<button type="button" class="pf-nav ${S.cat === id ? "on" : ""}" data-cat="${id}" style="--nc:${color}"><span class="pf-ni">${icon}</span><span class="pf-nl">${esc(label)}</span><b>${count}</b></button>`;
    rail.innerHTML =
      `<div class="pf-rail-t">${esc(tr("Ленты", "Lentalar"))}</div>` +
      nav("all", tr("Все темы", "Barça mavzular"), IC.chat, "var(--a)", liveThreads().length) +
      nav("unread", tr("Непрочитанные", "Öqilmagan"), IC.eye, "#2563eb", unreadCount()) +
      nav("tasks", tr("Задания", "Vazifalar"), IC.check, "#7c3aed", liveThreads().filter(t => t.kind === "task").length) +
      nav("mine", tr("Мои темы", "Mening mavzularim"), IC.users, "#0ea5e9", u ? liveThreads().filter(t => t.authorId === u.id).length : 0) +
      nav("pinned", tr("Закреплённые", "Mahkamlangan"), IC.pin, "#f59e0b", liveThreads().filter(t => t.pinned).length) +
      `<div class="pf-rail-t">${esc(tr("Разделы", "Bölimlar"))}</div>` +
      CATS.map(c => nav(c.id, tr(c.ru, c.oz), IC[c.i], c.c, counts[c.id] || 0)).join("");
    rail.querySelectorAll("[data-cat]").forEach(b => b.onclick = () => { S.cat = b.dataset.cat; S.view = "list"; S.threadId = null; sound("tap"); render(); });
  }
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
    const box = root.querySelector("#pfScroll"); if (!box) return;
    if (S.loading) { box.innerHTML = Array.from({ length: 5 }).map(() => `<div class="pf-skel"></div>`).join(""); return; }
    const list = filtered();
    if (!list.length) {
      box.innerHTML = `<div class="pf-empty"><div class="pf-empty-ic">${IC.forum}</div>
        <h4>${esc(S.q ? tr("Ничего не найдено", "Heç narsa topilmadi") : tr("Здесь пока пусто", "Bu yer hozirça boş"))}</h4>
        <p>${esc(S.q ? tr("Попробуйте другой запрос или раздел.", "Bösqa sörov yoki bölimni sinab köriñ.") : tr("Создайте первую тему — обсуждение или задание с чек-листом. Напоминания радара остаются в чате.", "Birinçi mavzuni yaratiñ — muhokama yoki çek-listli vazifa. Radar eslatmalari çatda qoladi."))}</p>
        <button type="button" class="pf-btn pri" id="pfEmptyNew">${IC.plus}${esc(tr("Новая тема", "Yangi mavzu"))}</button></div>`;
      const b = box.querySelector("#pfEmptyNew"); if (b) b.onclick = () => openComposer();
      return;
    }
    box.innerHTML = list.map(t => {
      const c = cat(t.catId), ps = postsOf(t.id), pr = taskProgress(t), un = isUnread(t);
      const last = ps.length ? ps[ps.length - 1] : null;
      const att = attsOf(t).length + ps.reduce((a, p) => a + attsOf(p).length, 0);
      return `<div class="pf-row ${un ? "unread" : ""}" data-thread="${esc(t.id)}" style="--rc:${c.c}">
        <div class="pf-av">${uphoto(t.authorId) ? `<img src="${esc(uphoto(t.authorId))}" alt="">` : esc(initials(uname(t.authorId)))}</div>
        <div class="pf-row-b">
          <div class="pf-row-t">${un ? '<span class="pf-dot"></span>' : ""}${t.pinned ? `<span style="color:${c.c};display:inline-flex">${IC.pin}</span>` : ""}${t.locked ? `<span style="color:var(--ink2);display:inline-flex">${IC.lock}</span>` : ""}<span>${esc(t.title)}</span></div>
          <div class="pf-row-s">${esc(String(t.body).slice(0, 120))}</div>
          <div class="pf-meta">
            <span class="pf-tag" style="--tc:${c.c}">${IC[c.i]}${esc(catName(t.catId))}</span>
            ${t.kind === "task" ? `<span class="pf-tag" style="--tc:#7c3aed">${IC.sync}${esc(tr("Синхр. с чатом", "Çat bilan sinxron"))}</span>` : ""}
            ${dueChip(t)}
            <span class="pf-mi">${esc(uname(t.authorId))}</span>
            <span class="pf-mi">${IC.clock}${esc(ago(last ? last.createdAt : t.createdAt))}</span>
            <span class="pf-mi">${IC.eye}${t.views || 0}</span>
            ${(t.likes || []).length ? `<span class="pf-mi">${IC.heart}${t.likes.length}</span>` : ""}
            ${att ? `<span class="pf-mi">${IC.clip}${att}</span>` : ""}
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
  function renderThreadHead() {
    const t = DB.threads.find(x => x.id === S.threadId);
    const box = root.querySelector("#pfThreadHead"); if (!t || !box) return;
    const c = cat(t.catId), u = me();
    const canMod = u && (t.authorId === u.id || isAdmin());
    const liked = u && (t.likes || []).includes(u.id);
    box.innerHTML = `<div class="pf-thead">
      <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
        <button type="button" class="pf-act" id="pfBack">${IC.back}${esc(tr("К списку", "Röyxatga"))}</button>
        <span class="pf-tag" style="--tc:${c.c}">${IC[c.i]}${esc(catName(t.catId))}</span>
        ${t.kind === "task" ? `<span class="pf-tag" style="--tc:#7c3aed">${IC.sync}${esc(tr("Синхр. с чатом", "Çat bilan sinxron"))}</span>` : ""}
        ${t.pinned ? `<span class="pf-tag" style="--tc:#f59e0b">${IC.pin}${esc(tr("Закреплено", "Mahkamlangan"))}</span>` : ""}
        ${t.locked ? `<span class="pf-tag" style="--tc:#ef4444">${IC.lock}${esc(tr("Закрыто", "Yopilgan"))}</span>` : ""}
        ${t.kind === "task" ? `<button type="button" class="pf-act" id="pfOpenChat">${IC.chat}${esc(tr("Открыть в чате", "Çatda oçiş"))}</button>` : ""}
      </div>
      <div class="pf-ttl">${esc(t.title)}</div>
      <div style="display:flex;align-items:center;gap:9px;margin-bottom:10px;flex-wrap:wrap">
        <span class="pf-av sm">${uphoto(t.authorId) ? `<img src="${esc(uphoto(t.authorId))}" alt="">` : esc(initials(uname(t.authorId)))}</span>
        <span style="font-size:12.5px;font-weight:800">${esc(uname(t.authorId))}</span>
        <span class="pf-mi">${IC.clock}${esc(ago(t.createdAt))}</span>
        <span class="pf-mi">${IC.eye}${t.views || 0}</span>
      </div>
      <div class="pf-body">${esc(t.body)}</div>
      ${attViewHtml(t)}
      <div class="pf-acts">
        <button type="button" class="pf-act ${liked ? "on" : ""}" data-a="like">${IC.heart}${(t.likes || []).length}</button>
        ${isAdmin() ? `<button type="button" class="pf-act ${t.pinned ? "on" : ""}" data-a="pin">${IC.pin}${esc(t.pinned ? tr("Открепить", "Mahkamlashni bekor") : tr("Закрепить", "Mahkamlash"))}</button>` : ""}
        ${isAdmin() ? `<button type="button" class="pf-act ${t.locked ? "on" : ""}" data-a="lock">${t.locked ? IC.unlock : IC.lock}${esc(t.locked ? tr("Открыть", "Oçiş") : tr("Закрыть", "Yopiş"))}</button>` : ""}
        ${canMod ? `<button type="button" class="pf-act" data-a="edit">${IC.edit}${esc(tr("Изменить", "Tahrirlaş"))}</button>` : ""}
        ${canMod ? `<button type="button" class="pf-act danger" data-a="del">${IC.trash}${esc(tr("Удалить", "Öçiriş"))}</button>` : ""}
      </div>
    </div>`;
    box.querySelector("#pfBack").onclick = () => { S.view = "list"; S.threadId = null; sound("tap"); render(); };
    const oc = box.querySelector("#pfOpenChat");
    if (oc) oc.onclick = () => {
      const cid = PAIR.t2c[t.id] || ("task_" + t.id);
      closeForum();
      try {
        if (typeof switchTab === "function") switchTab("calendar");
        setTimeout(() => {
          if (typeof activeChatTabId !== "undefined") window.activeChatTabId = "tasks";
          if (typeof activeTaskDiscussionId !== "undefined") window.activeTaskDiscussionId = cid;
          if (typeof openTaskDiscussion === "function") openTaskDiscussion(cid);
          else if (typeof toggleChatDrawer === "function") toggleChatDrawer(true);
          scheduleDeco(500);
        }, 300);
      } catch (_) {}
    };
    box.querySelectorAll("[data-a]").forEach(b => b.onclick = () => threadAction(b.dataset.a, t));
    bindAttView(box);
  }
  function renderTaskPanel() {
    const t = DB.threads.find(x => x.id === S.threadId);
    const box = root.querySelector("#pfTask"); if (!box) return;
    if (!t || t.kind !== "task" || !t.task) { box.innerHTML = ""; return; }
    const pr = taskProgress(t), u = me();
    const canEdit = u && (t.authorId === u.id || isAdmin() || (t.task.assignees || []).includes(u.id));
    box.innerHTML = `<div class="pf-task">
      <div class="pf-task-h">
        <span class="pf-task-t">${esc(tr("Задание", "Vazifa"))}</span>${dueChip(t)}
        <span class="pf-mi">${pr.done}/${pr.total} · ${pr.pct}%</span><span style="flex:1"></span>
        ${canEdit ? `<button type="button" class="pf-act ${t.task.status === "done" ? "on" : ""}" data-ta="status">${IC.check}${esc(t.task.status === "done" ? tr("Вернуть в работу", "İşka qaytariş") : tr("Отметить выполненным", "Bajarilgan deb belgilaş"))}</button>` : ""}
      </div>
      <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:10px">
        <span class="pf-mi">${IC.users}${esc(tr("Исполнители", "Ijroçilar"))}:</span>
        <span class="pf-assignees">${(t.task.assignees || []).map(id => `<span class="pf-tag" style="--tc:var(--a)">${esc(uname(id))}</span>`).join("") || `<span class="pf-mi">${esc(tr("не назначены", "biriktirilmagan"))}</span>`}</span>
        <span class="pf-mi">${IC.clock}${esc(tr("Срок", "Muddat"))}: ${esc(fmtDate(t.task.deadline))}</span>
      </div>
      <div class="pf-tp" style="width:100%;margin-bottom:10px"><i style="width:${pr.pct}%"></i></div>
      ${(t.task.items || []).map(i => `<div class="pf-chk ${i.done ? "done" : ""}">
        <button type="button" class="pf-box ${i.done ? "on" : ""}" data-item="${esc(i.id)}" ${canEdit ? "" : "disabled"}>${i.done ? IC.check : ""}</button>
        <span class="pf-chk-t">${esc(i.text)}${i.done && i.doneBy ? `<span class="pf-chk-m">${esc(uname(i.doneBy))} · ${esc(ago(i.doneAt))}</span>` : ""}</span>
        ${canEdit ? `<button type="button" class="pf-act danger" data-itemdel="${esc(i.id)}">${IC.trash}</button>` : ""}
      </div>`).join("")}
      ${canEdit ? `<div class="pf-item-row" style="margin-top:8px"><input class="pf-inp" id="pfNewItem" placeholder="${esc(tr("Новый пункт чек-листа…", "Yangi çek-list bandi…"))}"><button type="button" class="pf-btn icon" id="pfAddItem">${IC.plus}</button></div>` : ""}
    </div>`;
    const stBtn = box.querySelector('[data-ta="status"]');
    if (stBtn) stBtn.onclick = async () => {
      const next = t.task.status === "done" ? "active" : "done";
      await mutate("taskStatus", { id: t.id, status: next }, () => { t.task.status = next; t.updatedAt = Date.now(); });
      scheduleSync(150); sound(next === "done" ? "save" : "tap");
    };
    box.querySelectorAll("[data-item]").forEach(b => b.onclick = async () => {
      const it = (t.task.items || []).find(x => x.id === b.dataset.item); if (!it || !u) return;
      await mutate("taskItem", { id: t.id, itemId: it.id }, () => { it.done = !it.done; it.doneBy = it.done ? u.id : ""; it.doneAt = it.done ? Date.now() : 0; t.updatedAt = Date.now(); });
      scheduleSync(150); sound("tap");
    });
    box.querySelectorAll("[data-itemdel]").forEach(b => b.onclick = async () => {
      const id = b.dataset.itemdel;
      await mutate("taskItemDel", { id: t.id, itemId: id }, () => { t.task.items = (t.task.items || []).filter(x => x.id !== id); t.updatedAt = Date.now(); });
      scheduleSync(150); sound("tap");
    });
    const add = box.querySelector("#pfAddItem"), inp = box.querySelector("#pfNewItem");
    if (add && inp) {
      const doAdd = async () => {
        const v = inp.value.trim(); if (!v) return;
        const item = { id: uid("i"), text: v, done: false, doneBy: "", doneAt: 0 };
        await mutate("taskItemAdd", { id: t.id, item }, () => { t.task.items = (t.task.items || []).concat([item]); t.updatedAt = Date.now(); });
        inp.value = ""; scheduleSync(150); sound("tap");
      };
      add.onclick = doAdd;
      inp.onkeydown = e => { if (e.key === "Enter") { e.preventDefault(); doAdd(); } };
    }
  }
  function renderPosts() {
    const t = DB.threads.find(x => x.id === S.threadId);
    const box = root.querySelector("#pfPosts"); if (!t || !box) return;
    const u = me(), ps = postsOf(t.id);
    if (!ps.length) {
      box.innerHTML = `<div class="pf-empty" style="padding:26px 16px"><h4>${esc(tr("Пока нет ответов", "Hozirça javoblar yöq"))}</h4><p>${esc(tr("Будьте первым — напишите ответ ниже.", "Birinçi böliñ — quyida javob yozing."))}</p></div>`;
      return;
    }
    box.innerHTML = ps.map(p => {
      const canMod = (u && p.authorId === u.id) || isAdmin();
      const liked = u && (p.likes || []).includes(u.id);
      const isAns = t.answerPostId === p.id;
      const q = p.replyTo ? DB.posts.find(x => x.id === p.replyTo) : null;
      const fromChat = t.kind === "task" && Object.keys(LINKS.c2p).some(k => LINKS.c2p[k] === p.id);
      return `<div class="pf-post ${isAns ? "answer" : ""}" data-post="${esc(p.id)}">
        <div class="pf-av sm">${uphoto(p.authorId) ? `<img src="${esc(uphoto(p.authorId))}" alt="">` : esc(initials(uname(p.authorId)))}</div>
        <div style="flex:1;min-width:0">
          <div class="pf-post-h">
            <span class="pf-post-n">${esc(uname(p.authorId))}</span>
            <span class="pf-post-t">${esc(ago(p.createdAt))}${p.editedAt ? " · " + esc(tr("изменено", "tahrirlangan")) : ""}</span>
            ${fromChat ? `<span class="pf-tag" style="--tc:#7c3aed">${IC.chat}${esc(tr("из чата", "çatdan"))}</span>` : ""}
            ${isAns ? `<span class="pf-tag" style="--tc:#10b981">${IC.award}${esc(tr("Решение", "Yeçim"))}</span>` : ""}
          </div>
          ${q ? `<div class="pf-quote">${esc(uname(q.authorId))}: ${esc(String(q.body).slice(0, 110))}</div>` : ""}
          <div class="pf-body">${esc(p.body)}</div>
          ${attViewHtml(p)}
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
    bindAttView(box);
  }
  function renderCompose() {
    const t = DB.threads.find(x => x.id === S.threadId);
    const box = root.querySelector("#pfCompose"); if (!t || !box) return;
    if (t.locked) {
      box.innerHTML = `<div class="pf-hint" style="display:flex;align-items:center;gap:7px">${IC.lock}${esc(tr("Тема закрыта — новые ответы отключены.", "Mavzu yopilgan — yangi javoblar öçirilgan."))}</div>`;
      return;
    }
    const ta0 = box.querySelector("#pfTa");
    const draft = ta0 ? ta0.value : "";
    box.innerHTML = `${S.replyTo ? `<div class="pf-reply-to">${IC.reply}<span id="pfReplyLbl"></span><button type="button" id="pfReplyX">✕</button></div>` : ""}
      <div class="pf-ta-wrap" id="pfDrop"><textarea class="pf-ta" id="pfTa" placeholder="${esc(t.kind === "task" ? tr("Ответ… автор, текст и файлы появятся в чате задачи (Ctrl+Enter)", "Javob… muallif, matn va fayllar vazifa çatida paydo böladi (Ctrl+Enter)") : tr("Написать ответ… можно перетащить файлы (Ctrl+Enter)", "Javob yozing… fayllarni taşlasa böladi (Ctrl+Enter)"))}">${esc(draft)}</textarea></div>
      ${attPreviewHtml(S.postAtt, "post")}
      <div class="pf-compose-f">
        <div class="pf-compose-l">
          <button type="button" class="pf-btn icon" id="pfAttach" title="${esc(tr("Прикрепить файл или изображение", "Fayl yoki rasm biriktiriş"))}">${IC.clip}</button>
          <input type="file" id="pfFile" multiple hidden accept="image/*,.pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt,.csv">
          <span class="pf-hint">${esc(tr("Один файл — одно хранение: дубликаты не загружаются", "Bitta fayl — bitta saqlaş: dublikatlar yuklanmaydi"))}</span>
        </div>
        <button type="button" class="pf-btn pri" id="pfSend" ${S.uploading ? "disabled" : ""}>${IC.send}${esc(tr("Отправить", "Yuboriş"))}</button>
      </div>`;
    const ta = box.querySelector("#pfTa");
    if (S.replyTo) {
      const q = DB.posts.find(x => x.id === S.replyTo);
      const lbl = box.querySelector("#pfReplyLbl");
      if (lbl && q) lbl.textContent = `${uname(q.authorId)}: ${String(q.body).slice(0, 70)}`;
      const x = box.querySelector("#pfReplyX"); if (x) x.onclick = () => { S.replyTo = null; renderCompose(); };
    }
    const rerender = () => { const v = ta.value; renderCompose(); const nt = root.querySelector("#pfTa"); if (nt) { nt.value = v; nt.focus(); nt.setSelectionRange(v.length, v.length); } };
    bindAttPreview(box, S.postAtt, "post", rerender);
    const fileInp = box.querySelector("#pfFile");
    box.querySelector("#pfAttach").onclick = () => fileInp.click();
    fileInp.onchange = () => { addFiles(fileInp.files, S.postAtt, rerender); fileInp.value = ""; };
    const drop = box.querySelector("#pfDrop");
    ["dragenter", "dragover"].forEach(ev => drop.addEventListener(ev, e => { e.preventDefault(); drop.classList.add("drop"); }));
    ["dragleave", "drop"].forEach(ev => drop.addEventListener(ev, e => { e.preventDefault(); drop.classList.remove("drop"); }));
    drop.addEventListener("drop", e => { if (e.dataTransfer && e.dataTransfer.files) addFiles(e.dataTransfer.files, S.postAtt, rerender); });
    ta.addEventListener("paste", e => {
      const items = e.clipboardData && e.clipboardData.files;
      if (items && items.length) { e.preventDefault(); addFiles(items, S.postAtt, rerender); }
    });
    const send = async () => {
      if (S.uploading) return;
      const v = ta.value.trim();
      if (!v && !S.postAtt.length) { ta.focus(); return; }
      const u = me(); if (!u) return;
      const p = { id: uid("p"), threadId: t.id, authorId: u.id, body: v, createdAt: Date.now(), editedAt: 0, likes: [], replyTo: S.replyTo || "", deleted: false, attachments: S.postAtt.slice() };
      S.replyTo = null; S.postAtt = [];
      await mutate("createPost", { post: p }, () => { DB.posts.push(p); t.updatedAt = p.createdAt; });
      await syncWithChat();
      render(); sound("save");
      setTimeout(() => { const sc = root.querySelector("#pfThreadScroll"); if (sc) sc.scrollTop = sc.scrollHeight; }, 60);
    };
    box.querySelector("#pfSend").onclick = send;
    ta.onkeydown = e => { if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) { e.preventDefault(); send(); } };
  }

  /* ---------------- actions ---------------- */
  function threadAction(a, t) {
    const u = me(); if (!u) return;
    if (a === "like") { mutate("like", { target: "thread", id: t.id }, () => { t.likes = t.likes || []; const i = t.likes.indexOf(u.id); if (i >= 0) t.likes.splice(i, 1); else t.likes.push(u.id); }); sound("tap"); }
    else if (a === "pin") { mutate("pin", { id: t.id }, () => { t.pinned = !t.pinned; }); sound("tap"); }
    else if (a === "lock") { mutate("lock", { id: t.id }, () => { t.locked = !t.locked; }); sound("tap"); }
    else if (a === "edit") openComposer(t);
    else if (a === "del") {
      const cid = PAIR.t2c[t.id];
      markSys(t.id);
      mutate("deleteThread", { id: t.id }, () => { t.deleted = true; t.deletedAt = Date.now(); t.deletedBy = u.id; }).then(() => {
        if (cid) { removeChatTask(cid); killChat(cid); saveChat(); }
        syncWithChat();
      });
      S.view = "list"; S.threadId = null; render();
      showUndo(tr("Тема удалена (хранится в архиве)", "Mavzu öçirildi (arxivda saqlanadi)"), () => {
        delete SYS[t.id]; saveSys();
        if (cid) { delete DEAD[cid]; saveDead(); }
        mutate("restoreThread", { id: t.id }, () => { t.deleted = false; }).then(() => syncWithChat());
      });
      sound("tap");
    }
  }
  function postAction(a, t, p) {
    const u = me(); if (!u) return;
    if (a === "like") { mutate("like", { target: "post", id: p.id }, () => { p.likes = p.likes || []; const i = p.likes.indexOf(u.id); if (i >= 0) p.likes.splice(i, 1); else p.likes.push(u.id); }); sound("tap"); }
    else if (a === "reply") { S.replyTo = p.id; renderCompose(); const ta = root.querySelector("#pfTa"); if (ta) ta.focus(); }
    else if (a === "answer") { mutate("answer", { id: t.id, postId: p.id }, () => { t.answerPostId = t.answerPostId === p.id ? "" : p.id; }); sound("save"); }
    else if (a === "edit") openEditPost(p);
    else if (a === "del") {
      mutate("deletePost", { id: p.id }, () => { p.deleted = true; p.deletedAt = Date.now(); p.deletedBy = u.id; }).then(() => syncWithChat());
      showUndo(tr("Ответ удалён (хранится в архиве)", "Javob öçirildi (arxivda saqlanadi)"), () => mutate("restorePost", { id: p.id }, () => { p.deleted = false; }).then(() => syncWithChat()));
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
      items: isEdit && editThread.task ? (editThread.task.items || []).map(i => Object.assign({}, i)) : [],
      attachments: isEdit ? attsOf(editThread).map(a => Object.assign({}, a)) : [],
      newItem: ""
    };
    const people = allUsers().filter(x => x && x.id);
    const paint = () => {
      modal.classList.remove("off");
      modal.innerHTML = `<div class="pf-modal-box">
        <div class="pf-modal-h"><div class="pf-modal-t">${esc(isEdit ? tr("Изменить тему", "Mavzuni tahrirlaş") : tr("Новая тема", "Yangi mavzu"))}</div><button type="button" class="pf-x" id="pfCmX">${IC.close}</button></div>
        <div class="pf-modal-body">
          <div><span class="pf-lbl">${esc(tr("Тип ветки", "Mavzu turi"))}</span>
            <div class="pf-seg">
              <button type="button" data-kind="discussion" class="${draft.kind === "discussion" ? "on" : ""}">${IC.chat}${esc(tr("Обсуждение", "Muhokama"))}</button>
              <button type="button" data-kind="task" class="${draft.kind === "task" ? "on" : ""}">${IC.check}${esc(tr("Задание", "Vazifa"))}</button>
            </div>
            ${draft.kind === "task" ? `<div class="pf-hint" style="margin-top:7px;display:flex;align-items:center;gap:6px">${IC.sync}${esc(tr("Ветка и задача чата — один объект: правки, файлы и удаления синхронны", "Mavzu va çat vazifasi — bitta obyekt: tahrir, fayl va öçirişlar sinxron"))}</div>` : ""}
          </div>
          <div class="pf-grid2">
            <div><span class="pf-lbl">${esc(tr("Раздел", "Bölim"))}</span><span id="pfCmCat"></span></div>
            <div><span class="pf-lbl">${esc(tr("Автор", "Muallif"))}</span><div class="pf-inp" style="display:flex;align-items:center;font-weight:700">${esc(u.name)}</div></div>
          </div>
          <div><span class="pf-lbl">${esc(tr("Заголовок", "Sarlavha"))}</span><input class="pf-inp" id="pfCmTitle" value="${esc(draft.title)}" placeholder="${esc(tr("О чём тема?", "Mavzu nima haqida?"))}"></div>
          <div><span class="pf-lbl">${esc(tr("Сообщение", "Xabar"))}</span><div class="pf-ta-wrap" id="pfCmDrop"><textarea class="pf-ta" id="pfCmBody" placeholder="${esc(tr("Опишите подробно… можно перетащить файлы", "Batafsil yozing… fayllarni taşlasa böladi"))}">${esc(draft.body)}</textarea></div>
            ${attPreviewHtml(draft.attachments, "thread")}
            <div style="display:flex;align-items:center;gap:8px;margin-top:8px">
              <button type="button" class="pf-btn icon" id="pfCmAttach">${IC.clip}</button>
              <input type="file" id="pfCmFile" multiple hidden accept="image/*,.pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt,.csv">
              <span class="pf-hint">${esc(tr(`До ${MAX_ATT} файлов`, `${MAX_ATT} tagacha fayl`))}</span>
            </div>
          </div>
          ${draft.kind === "task" ? `
          <div class="pf-grid2">
            <div><span class="pf-lbl">${esc(tr("Срок", "Muddat"))}</span><input class="pf-inp" type="date" id="pfCmDue" value="${esc(draft.deadline)}"></div>
            <div><span class="pf-lbl">${esc(tr("Пунктов чек-листа", "Çek-list bandlari"))}</span><div class="pf-inp" style="display:flex;align-items:center;font-weight:800">${draft.items.length}</div></div>
          </div>
          <div><span class="pf-lbl">${esc(tr("Исполнители", "Ijroçilar"))}</span>
            <div class="pf-people">${people.map(p => `<button type="button" class="pf-person ${draft.assignees.includes(p.id) ? "on" : ""}" data-as="${esc(p.id)}"><i>${p.photo ? `<img src="${esc(p.photo)}" alt="">` : esc(initials(p.name))}</i>${esc(p.name)}</button>`).join("") || `<span class="pf-hint">${esc(tr("Список сотрудников пуст", "Xodimlar röyxati boş"))}</span>`}</div>
          </div>
          <div><span class="pf-lbl">${esc(tr("Чек-лист", "Çek-list"))}</span>
            ${draft.items.map((i, ix) => `<div class="pf-item-row"><input class="pf-inp" data-it="${ix}" value="${esc(i.text)}"><button type="button" class="pf-btn icon" data-itdel="${ix}">${IC.trash}</button></div>`).join("")}
            <div class="pf-item-row"><input class="pf-inp" id="pfCmItem" value="${esc(draft.newItem)}" placeholder="${esc(tr("Добавить пункт…", "Band qöşiş…"))}"><button type="button" class="pf-btn icon" id="pfCmAdd">${IC.plus}</button></div>
          </div>` : ""}
          <div id="pfCmErr"></div>
        </div>
        <div class="pf-modal-f">
          <button type="button" class="pf-btn" id="pfCmCancel">${esc(tr("Отмена", "Bekor"))}</button>
          <button type="button" class="pf-btn pri" id="pfCmSave" ${S.uploading ? "disabled" : ""}>${IC.send}${esc(isEdit ? tr("Сохранить", "Saqlaş") : tr("Создать тему", "Mavzu yaratiş"))}</button>
        </div>
      </div>`;
      const grab = () => {
        const t = modal.querySelector("#pfCmTitle"), b = modal.querySelector("#pfCmBody"), d = modal.querySelector("#pfCmDue"), ni = modal.querySelector("#pfCmItem");
        if (t) draft.title = t.value;
        if (b) draft.body = b.value;
        if (d) draft.deadline = d.value;
        if (ni) draft.newItem = ni.value;
        modal.querySelectorAll("[data-it]").forEach(inp => { const ix = Number(inp.dataset.it); if (draft.items[ix]) draft.items[ix].text = inp.value; });
      };
      const repaint = () => { grab(); paint(); };
      pfSelect(modal.querySelector("#pfCmCat"), CATS.map(c => ({ v: c.id, l: tr(c.ru, c.oz) })), draft.catId, v => { draft.catId = v; });
      modal.querySelectorAll("[data-kind]").forEach(b => b.onclick = () => { grab(); draft.kind = b.dataset.kind; paint(); });
      modal.querySelectorAll("[data-as]").forEach(b => b.onclick = () => { grab(); const id = b.dataset.as; const i = draft.assignees.indexOf(id); if (i >= 0) draft.assignees.splice(i, 1); else draft.assignees.push(id); paint(); });
      modal.querySelectorAll("[data-itdel]").forEach(b => b.onclick = () => { grab(); draft.items.splice(Number(b.dataset.itdel), 1); paint(); });
      const addBtn = modal.querySelector("#pfCmAdd");
      if (addBtn) {
        const addItem = () => { grab(); const v = String(draft.newItem || "").trim(); if (!v) return; draft.items.push({ id: uid("i"), text: v, done: false, doneBy: "", doneAt: 0 }); draft.newItem = ""; paint(); };
        addBtn.onclick = addItem;
        const ni = modal.querySelector("#pfCmItem");
        if (ni) ni.onkeydown = e => { if (e.key === "Enter") { e.preventDefault(); addItem(); } };
      }
      bindAttPreview(modal, draft.attachments, "thread", repaint);
      const fi = modal.querySelector("#pfCmFile");
      modal.querySelector("#pfCmAttach").onclick = () => fi.click();
      fi.onchange = () => { grab(); addFiles(fi.files, draft.attachments, repaint); fi.value = ""; };
      const drop = modal.querySelector("#pfCmDrop");
      ["dragenter", "dragover"].forEach(ev => drop.addEventListener(ev, e => { e.preventDefault(); drop.classList.add("drop"); }));
      ["dragleave", "drop"].forEach(ev => drop.addEventListener(ev, e => { e.preventDefault(); drop.classList.remove("drop"); }));
      drop.addEventListener("drop", e => { grab(); if (e.dataTransfer && e.dataTransfer.files) addFiles(e.dataTransfer.files, draft.attachments, repaint); });
      modal.querySelector("#pfCmBody").addEventListener("paste", e => { const f = e.clipboardData && e.clipboardData.files; if (f && f.length) { e.preventDefault(); grab(); addFiles(f, draft.attachments, repaint); } });
      const close = () => { closeSelects(); modal.classList.add("off"); modal.innerHTML = ""; };
      modal.querySelector("#pfCmX").onclick = close;
      modal.querySelector("#pfCmCancel").onclick = close;
      modal.onclick = e => { if (e.target === modal) close(); };
      modal.querySelector("#pfCmSave").onclick = async () => {
        grab();
        if (S.uploading) return;
        const err = modal.querySelector("#pfCmErr");
        if (!draft.title.trim() || (!draft.body.trim() && !draft.attachments.length)) {
          err.innerHTML = `<div class="pf-err">${esc(tr("Заполните заголовок и сообщение (или приложите файл).", "Sarlavha va xabarni töldiring (yoki fayl biriktiring)."))}</div>`;
          return;
        }
        if (isEdit) {
          const patch = { title: draft.title.trim(), body: draft.body.trim(), catId: draft.catId, kind: draft.kind, attachments: draft.attachments.slice() };
          if (draft.kind === "task") patch.task = { assignees: draft.assignees.slice(), deadline: draft.deadline, items: draft.items.filter(i => i.text.trim()), status: (editThread.task && editThread.task.status) || "active" };
          await mutate("updateThread", { id: editThread.id, patch }, () => { Object.assign(editThread, patch); editThread.updatedAt = Date.now(); });
          close(); await syncWithChat(); render(); sound("save");
        } else {
          const t = {
            id: uid("t"), catId: draft.kind === "task" && draft.catId === "general" ? "tasks" : draft.catId,
            kind: draft.kind, title: draft.title.trim(), body: draft.body.trim(), authorId: u.id,
            createdAt: Date.now(), updatedAt: Date.now(), pinned: false, locked: false, likes: [], views: 1,
            tags: [], answerPostId: "", deleted: false, attachments: draft.attachments.slice()
          };
          if (draft.kind === "task") t.task = { assignees: draft.assignees.slice(), deadline: draft.deadline, items: draft.items.filter(i => i.text.trim()), status: "active" };
          await mutate("createThread", { thread: t }, () => { DB.threads.unshift(t); });
          close(); sound("save"); openThread(t.id, true); await syncWithChat(); render();
        }
      };
      const f = modal.querySelector("#pfCmTitle"); if (f) f.focus();
    };
    paint();
  }
  function openEditPost(p) {
    const modal = root.querySelector("#pfModal");
    const atts = attsOf(p).map(a => Object.assign({}, a));
    const paint = () => {
      modal.classList.remove("off");
      modal.innerHTML = `<div class="pf-modal-box" style="max-width:560px">
        <div class="pf-modal-h"><div class="pf-modal-t">${esc(tr("Изменить ответ", "Javobni tahrirlaş"))}</div><button type="button" class="pf-x" id="pfEpX">${IC.close}</button></div>
        <div class="pf-modal-body">
          <textarea class="pf-ta" id="pfEpTa" style="min-height:140px">${esc(p.body)}</textarea>
          ${attPreviewHtml(atts, "editpost")}
          <div style="display:flex;align-items:center;gap:8px"><button type="button" class="pf-btn icon" id="pfEpAttach">${IC.clip}</button><input type="file" id="pfEpFile" multiple hidden accept="image/*,.pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt,.csv"><span class="pf-hint">${esc(tr("Вложения ответа", "Javob fayllari"))}</span></div>
        </div>
        <div class="pf-modal-f"><button type="button" class="pf-btn" id="pfEpC">${esc(tr("Отмена", "Bekor"))}</button><button type="button" class="pf-btn pri" id="pfEpS" ${S.uploading ? "disabled" : ""}>${esc(tr("Сохранить", "Saqlaş"))}</button></div>
      </div>`;
      const ta = modal.querySelector("#pfEpTa");
      const repaint = () => { const v = ta.value; paint(); const nt = modal.querySelector("#pfEpTa"); if (nt) { nt.value = v; nt.focus(); } };
      bindAttPreview(modal, atts, "editpost", repaint);
      const fi = modal.querySelector("#pfEpFile");
      modal.querySelector("#pfEpAttach").onclick = () => fi.click();
      fi.onchange = () => { addFiles(fi.files, atts, repaint); fi.value = ""; };
      const close = () => { modal.classList.add("off"); modal.innerHTML = ""; };
      modal.querySelector("#pfEpX").onclick = close;
      modal.querySelector("#pfEpC").onclick = close;
      modal.onclick = e => { if (e.target === modal) close(); };
      modal.querySelector("#pfEpS").onclick = async () => {
        if (S.uploading) return;
        const v = modal.querySelector("#pfEpTa").value.trim();
        if (!v && !atts.length) return;
        await mutate("updatePost", { id: p.id, body: v, attachments: atts.slice() }, () => { p.body = v; p.attachments = atts.slice(); p.editedAt = Date.now(); });
        close(); await syncWithChat(); render(); sound("save");
      };
      modal.querySelector("#pfEpTa").focus();
    };
    paint();
  }

  /* ---------------- open / render ---------------- */
  function openThread(id, skipSound) {
    if (SYS[id]) { toast(tr("Эта ветка системная и скрыта", "Bu mavzu tizimli va yashirilgan")); return; }
    S.threadId = id; S.view = "thread"; S.replyTo = null; S.postAtt = [];
    const t = DB.threads.find(x => x.id === id);
    if (t) {
      const u = me();
      mutate("read", { threadId: id }, () => {
        t.views = (t.views || 0) + 1;
        if (u) { DB.reads[u.id] = DB.reads[u.id] || {}; DB.reads[u.id][id] = Date.now(); }
      });
    }
    if (!skipSound) sound("tap");
    render();
    const sc = root && root.querySelector("#pfThreadScroll"); if (sc) sc.scrollTop = 0;
  }
  function render() {
    if (!root || root.classList.contains("off")) return;
    registerSystemThreads();
    if (S.threadId && SYS[S.threadId]) { S.view = "list"; S.threadId = null; }
    renderRail();
    const listWrap = root.querySelector("#pfListWrap"), threadWrap = root.querySelector("#pfThreadWrap");
    if (S.view === "list") { listWrap.style.display = "flex"; threadWrap.style.display = "none"; renderList(); }
    else { listWrap.style.display = "none"; threadWrap.style.display = "flex"; renderThreadHead(); renderTaskPanel(); renderPosts(); renderCompose(); }
    const st1 = root.querySelector("#pfStatT"), st2 = root.querySelector("#pfStatP"), mode = root.querySelector("#pfMode"), sub = root.querySelector("#pfSub");
    if (st1) st1.textContent = liveThreads().length;
    if (st2) st2.textContent = livePosts().length;
    if (mode) {
      mode.className = "pf-mode " + (S.mode === "cloud" ? "cloud" : "local");
      mode.innerHTML = (S.mode === "cloud" ? IC.cloud : IC.disk) + esc(S.mode === "cloud" ? "Google Drive" : tr("Локально", "Mahalliy"));
    }
    if (sub) sub.textContent = S.error || tr("Напоминания радара — только в чате, форум без дублей", "Radar eslatmalari — faqat çatda, forum dublikatlarsiz");
    updateReuseChip(); updatePurgeBtn(); renderUndo(); updateBadge();
  }
  async function refresh(soft) {
    if (!soft) { S.loading = true; render(); }
    try { const j = await call("forum_load", {}); adopt(j); S.mode = "cloud"; S.error = ""; }
    catch (e) {
      const had = loadLocal(); S.mode = "local";
      if (!had) seedDemo();
      S.error = tr("Облако недоступно — локальный режим, данные сохраняются в браузере", "Bulut mavjud emas — mahalliy rejim, ma’lumotlar brauzerda saqlanadi");
    }
    registerSystemThreads();
    S.loading = false; render();
    scheduleSync(300);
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
          <div class="pf-h2"><span class="pf-mode cloud" id="pfMode"></span><span class="pf-sync">${IC.sync}${esc(tr("Синхронизация с чатом", "Çat bilan sinxronizatsiya"))}</span><span class="pf-reuse" id="pfReuse" title="${esc(tr("Файлов переиспользовано без повторной загрузки", "Qayta yuklamasdan qayta işlatilgan fayllar"))}"></span><span id="pfSub"></span></div>
        </div>
        <div class="pf-hstat">
          <span class="pf-stat">${IC.chat}<b id="pfStatT">0</b> ${esc(tr("тем", "mavzu"))}</span>
          <span class="pf-stat">${IC.reply}<b id="pfStatP">0</b> ${esc(tr("ответов", "javob"))}</span>
          <button type="button" class="pf-btn warn" id="pfPurge"></button>
          <button type="button" class="pf-btn icon" id="pfSyncNow" title="${esc(tr("Синхронизировать и убрать дубли", "Sinxronlaş va dublikatlarni tozalaş"))}">${IC.sync}</button>
          <button type="button" class="pf-btn icon" id="pfRefresh" title="${esc(tr("Обновить", "Yangilaş"))}">${IC.refresh}</button>
          <button type="button" class="pf-x" id="pfClose" aria-label="${esc(tr("Закрыть", "Yopiş"))}">${IC.close}</button>
        </div>
      </div>
      <div class="pf-main">
        <div class="pf-rail" id="pfRail"></div>
        <div class="pf-content">
          <div id="pfListWrap" class="pf-pane-wrap">
            <div class="pf-tools">
              <span class="pf-search">${IC.search}<input class="pf-inp" id="pfQ" placeholder="${esc(tr("Поиск по темам и ответам…", "Mavzu va javoblardan qidiriş…"))}"></span>
              <span id="pfSortSel"></span>
              <button type="button" class="pf-btn pri" id="pfNew">${IC.plus}${esc(tr("Новая тема", "Yangi mavzu"))}</button>
            </div>
            <div class="pf-scroll" id="pfScroll"></div>
          </div>
          <div id="pfThreadWrap" class="pf-pane-wrap" style="display:none">
            <div class="pf-scroll" id="pfThreadScroll"><div id="pfThreadHead"></div><div id="pfTask"></div><div id="pfPosts"></div></div>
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
    root.querySelector("#pfPurge").onclick = () => purgeSystemNow();
    root.querySelector("#pfSyncNow").onclick = async () => {
      await syncWithChat(); await refresh(true);
      toast(tr("Синхронизировано, системные ветки и дубли убраны", "Sinxronlandi, tizim mavzulari va dublikatlar tozalandi")); sound("save");
    };
    root.querySelector("#pfNew").onclick = () => openComposer();
    const q = root.querySelector("#pfQ");
    q.value = S.q; q.oninput = () => { S.q = q.value; renderList(); };
    sortSel = pfSelect(root.querySelector("#pfSortSel"), [
      { v: "active", l: tr("Активные", "Faol") },
      { v: "new", l: tr("Новые", "Yangi") },
      { v: "popular", l: tr("Популярные", "Ommabop") },
      { v: "unanswered", l: tr("Без ответа", "Javobsiz") }
    ], S.sort, v => { S.sort = v; renderList(); });
    root.querySelectorAll(".pf-scroll").forEach(sc => sc.addEventListener("scroll", closeSelects, { passive: true }));
    S.view = "list"; S.threadId = null; S.postAtt = [];
    refresh(false);
    if (pollT) clearInterval(pollT);
    pollT = setInterval(() => { if (!document.hidden && root && !root.classList.contains("off") && S.mode === "cloud" && !S.uploading) refresh(true); }, 25000);
    setTimeout(() => { const c = root.querySelector("#pfClose"); if (c) c.focus({ preventScroll: true }); }, 80);
    sound("tap");
  }
  function closeForum() {
    if (!root || root.classList.contains("off")) return;
    closeSelects(); selApis = []; closeLightbox();
    root.classList.remove("on"); sound("tap");
    if (pollT) { clearInterval(pollT); pollT = null; }
    setTimeout(() => { root.classList.add("off"); root.innerHTML = ""; if (lastFocus && lastFocus.focus) { try { lastFocus.focus({ preventScroll: true }); } catch (_) {} } }, reduce() ? 0 : 240);
    scheduleDeco(300);
  }

  document.addEventListener("keydown", e => {
    if (!root || root.classList.contains("off")) return;
    if (lbState) {
      if (e.key === "Escape") { e.preventDefault(); closeLightbox(); return; }
      if (e.key === "ArrowRight") { lbState.idx = (lbState.idx + 1) % lbState.imgs.length; openLightbox(lbState.imgs, lbState.idx); return; }
      if (e.key === "ArrowLeft") { lbState.idx = (lbState.idx - 1 + lbState.imgs.length) % lbState.imgs.length; openLightbox(lbState.imgs, lbState.idx); return; }
    }
    if (e.key === "Escape") {
      if (root.querySelector(".pf-sel-list")) { closeSelects(); return; }
      const m = root.querySelector("#pfModal");
      if (m && !m.classList.contains("off")) { closeSelects(); m.classList.add("off"); m.innerHTML = ""; return; }
      e.preventDefault(); closeForum();
    }
    if (e.key === "/" && !/input|textarea|select/i.test((document.activeElement || {}).tagName || "")) {
      const q = root.querySelector("#pfQ"); if (q) { e.preventDefault(); q.focus(); }
    }
  });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) return;
    if (root && !root.classList.contains("off") && S.mode === "cloud") refresh(true);
    scheduleSync(400); scheduleDeco(400);
  });
  window.addEventListener("resize", () => { closeSelects(); }, { passive: true });

  /* ---------------- hooks ---------------- */
  let bindT = null;
  function scheduleBind() { if (bindT) return; bindT = setTimeout(() => { bindT = null; try { injectTopButton(); } catch (_) {} }, 200); }
  if (typeof MutationObserver !== "undefined") {
    new MutationObserver(() => { scheduleBind(); scheduleDeco(260); }).observe(document.body, { childList: true, subtree: true });
  }
  ["renderAllViews", "updateHeaderAndGreeting", "setLanguage", "renderDashboard", "renderChatDrawerBody", "renderTasksList", "renderTaskDiscussion", "openTaskDiscussion", "toggleChatDrawer", "sendTaskMessage", "sendTaskComment", "addTaskMessage"].forEach(fn => {
    const orig = window[fn];
    if (typeof orig !== "function" || orig.__pfWrapped) return;
    const w = function () {
      const r = orig.apply(this, arguments);
      try {
        scheduleBind();
        if (!_syncBusy) scheduleSync(600);
        scheduleDeco(220);
        const b = document.getElementById("pfTopBtn");
        if (b) b.setAttribute("aria-label", tr("Форум портала", "Portal forumi"));
        if (root && !root.classList.contains("off")) {
          const h1 = root.querySelector(".pf-h1"); if (h1) h1.textContent = tr("Форум портала", "Portal forumi");
          if (sortSel) sortSel.set(S.sort);
          render();
        }
      } catch (_) {}
      return r;
    };
    w.__pfWrapped = true; window[fn] = w;
  });
  const origSave = window.saveState;
  if (typeof origSave === "function" && !origSave.__pfWrapped) {
    const w = function () { const r = origSave.apply(this, arguments); try { if (!_syncBusy) scheduleSync(900); } catch (_) {} return r; };
    w.__pfWrapped = true; window.saveState = w;
  }
  const origGS = window.renderGlobalSearchResults;
  if (typeof origGS === "function" && !origGS.__pfWrapped) {
    const w = function (q) {
      const s = String(q || "").trim().toLowerCase();
      const box = document.getElementById("globalSearchResults");
      if (box && (s.startsWith("/форум") || s.startsWith("/forum"))) {
        box.innerHTML = `<div class="gs-group-title">${esc(tr("Форум", "Forum"))}</div>
          <div class="gs-item" onclick="closeModal('globalSearchModal'); window.openPortalForum();">
            <div><div class="gs-item-title">${esc(tr("Открыть форум портала", "Portal forumini oçiş"))}</div>
            <div class="gs-item-sub">${esc(tr("Напоминания радара — только в чате, форум без дублей", "Radar eslatmalari — faqat çatda, forum dublikatlarsiz"))}</div></div>
            <span class="badge-pill">${esc(tr("Форум", "Forum"))}</span></div>`;
        return;
      }
      return origGS.apply(this, arguments);
    };
    w.__pfWrapped = true; window.renderGlobalSearchResults = w;
  }

  window.openPortalForum = openForum;
  window.closePortalForum = closeForum;
  window.syncForumWithChat = syncWithChat;
  window.purgeForumSystemThreads = purgeSystemNow;
  window.forgetForumTask = function (chatTaskId) { killChat(chatTaskId); removeChatTask(chatTaskId); saveChat(); };

  installFetchDedupe();
  ensureStyles();
  ensureChatStyles();
  loadLocal();
  registerSystemThreads();
  scheduleBind();
  if (me()) {
    injectTopButton();
    resolveApi().then(u2 => {
      if (u2 && token()) call("forum_load", {}).then(j => { adopt(j); S.mode = "cloud"; updateBadge(); scheduleSync(400); }).catch(() => {});
    });
    setTimeout(() => { if (sysPendingCount() > 0 || Object.keys(SYS).length) syncWithChat(); }, 2500);
  }
  if (syncPollT) clearInterval(syncPollT);
  syncPollT = setInterval(() => { if (!document.hidden && me()) { syncWithChat(); scheduleDeco(200); } }, 15000);
  scheduleDeco(600);
})();
