// ==================== MYTUTORS · DOC RADAR + AUDIT PACKAGE v2 (js/portal-docs-audit.js) ====================
// Замените файл целиком.
// v2: фирменные выпадающие списки вместо нативных; тумблеры без дубля-чекбокса;
//     «Xorijga çiqiş» (исправлено); колокольчик-уведомление имеет состояние «включено»
//     и заливается акцентным цветом, повторное нажатие выключает.
(function initPortalDocsAudit() {
  if (window.__drApLoaded) return;
  window.__drApLoaded = true;

  const DR_ID = "drRoot", AP_ID = "apRoot", STYLE_ID = "drApStyles";
  const STRIP_ID = "drStrip", BTN_RADAR = "drOpenBtn", BTN_AUDIT = "apOpenBtn";
  const DIGEST_KEY = "mytutors_doc_radar_last_digest_v1";
  const REM_KEY = "mytutors_doc_radar_reminders_v1";
  const Z = 1860;

  /* ---------------- helpers ---------------- */
  function me() { try { return typeof currentUser !== "undefined" ? currentUser : null; } catch (_) { return null; } }
  function st() { try { return (typeof appState !== "undefined" && appState) ? appState : {}; } catch (_) { return {}; } }
  function isOz() { try { return typeof currentLang !== "undefined" && currentLang === "oz"; } catch (_) { return false; } }
  function tr(ru, oz) { if (typeof window.t === "function") { try { return window.t(ru, oz); } catch (_) {} } return isOz() ? oz : ru; }
  function esc(s) { return String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function sound(k) { try { if (window.portalUiSounds) window.portalUiSounds.play(k || "tap"); } catch (_) {} }
  function toast(m) { try { if (typeof showToast === "function") showToast(m); } catch (_) {} }
  function uid(p) { return p + "_" + Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }
  function reduce() { try { return matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (_) { return false; } }
  function users() { const u = st().users; return Array.isArray(u) ? u : []; }
  function userById(id) { return users().find(u => u && u.id === id) || null; }
  function uname(id) { const u = userById(id); return u ? u.name : "—"; }
  function initials(n) { const p = String(n || "").trim().split(/\s+/).filter(Boolean); return p.length ? (p[0][0] + (p[1] ? p[1][0] : "")).toUpperCase() : "?"; }
  function isAdmin() { const u = me(); return !!u && (u.role === "admin" || u.partialAdmin === true || /admin|rahbar|руковод/i.test(String(u.role || "") + " " + String(u.roleTitle || ""))); }
  function allStudents() { const s = st().students; return Array.isArray(s) ? s : []; }
  function scopedStudents() {
    if (typeof getRoleScopedStudents === "function") { try { const r = getRoleScopedStudents(); if (Array.isArray(r)) return r; } catch (_) {} }
    return allStudents();
  }
  function saveAll() { try { if (typeof saveState === "function") saveState(); } catch (_) {} try { if (typeof syncChatHubToCloud === "function") syncChatHubToCloud(); } catch (_) {} }
  function money(n) { const v = Number(String(n || "").replace(/\D/g, "")) || 0; return new Intl.NumberFormat("ru-RU").format(v); }
  function hashN(s) { let h = 0; const x = String(s || ""); for (let i = 0; i < x.length; i++) h = ((h << 5) - h + x.charCodeAt(i)) | 0; return Math.abs(h); }
  function parseDay(s) {
    const v = String(s || "").trim();
    let m = v.match(/^(\d{4})-(\d{2})-(\d{2})/);
    if (m) return new Date(+m[1], +m[2] - 1, +m[3], 12);
    m = v.match(/^(\d{1,2})\.(\d{1,2})\.(\d{4})/);
    if (m) return new Date(+m[3], +m[2] - 1, +m[1], 12);
    const t = Date.parse(v); return isNaN(t) ? null : new Date(t);
  }
  function fmtD(s) { const d = parseDay(s); return d ? `${String(d.getDate()).padStart(2, "0")}.${String(d.getMonth() + 1).padStart(2, "0")}.${d.getFullYear()}` : "—"; }
  function isoD(d) { return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; }
  function daysUntil(s) { const d = parseDay(s); if (!d) return null; const t = new Date(); t.setHours(12, 0, 0, 0); return Math.round((d - t) / 86400000); }
  function urgencyOf(days) { if (days === null) return "none"; if (days < 0) return "over"; if (days <= 30) return "d30"; if (days <= 60) return "d60"; if (days <= 90) return "d90"; return "later"; }
  const URG_C = { over: "#ef4444", d30: "#f97316", d60: "#f59e0b", d90: "#38bdf8", later: "#10b981", none: "#64748b" };
  function urgLabel(u) {
    return u === "over" ? tr("Просрочено", "Muddati ötgan") : u === "d30" ? tr("≤ 30 дней", "≤ 30 kun") : u === "d60" ? tr("≤ 60 дней", "≤ 60 kun") : u === "d90" ? tr("≤ 90 дней", "≤ 90 kun") : u === "later" ? tr("Более 90 дней", "90 kundan köp") : tr("Без срока", "Muddatsiz");
  }
  function daysChipTxt(d) { if (d === null) return "—"; if (d < 0) return tr(`${Math.abs(d)} дн. назад`, `${Math.abs(d)} kun ötgan`); if (d === 0) return tr("сегодня", "bugun"); return tr(`${d} дн.`, `${d} kun`); }
  function workerBase() { try { if (typeof TELEGRAM_WORKER_URL === "string" && TELEGRAM_WORKER_URL.trim()) return TELEGRAM_WORKER_URL.trim().replace(/\/+$/, ""); } catch (_) {} return "https://mytutors-parser.lanigirodesigner.workers.dev"; }
  function botWorker() { return "https://mytutors-bot.lanigirodesigner.workers.dev"; }
  function token() {
    try { if (typeof SESSION_TOKEN_KEY !== "undefined" && SESSION_TOKEN_KEY) { const v = localStorage.getItem(SESSION_TOKEN_KEY); if (v) return v; } } catch (_) {}
    for (const k of ["mytutors_uz_session_token_v1", "mytutors_session_token_v1", "session_token"]) { try { const v = localStorage.getItem(k); if (v) return v; } catch (_) {} }
    return "";
  }
  let _apiUrl = null;
  async function apiUrl() {
    if (_apiUrl) return _apiUrl;
    try { if (typeof APPS_SCRIPT_URL !== "undefined" && APPS_SCRIPT_URL) { _apiUrl = String(APPS_SCRIPT_URL); return _apiUrl; } } catch (_) {}
    try { const c = JSON.parse(localStorage.getItem("mytutors_auth_keys_map_v1") || "null"); if (c && c.url) { _apiUrl = String(c.url); return _apiUrl; } } catch (_) {}
    try {
      const r = await fetch(location.origin + "/js/app.js", { cache: "force-cache" });
      const src = r.ok ? await r.text() : "";
      const m = src.match(/APPS_SCRIPT_URL\s*=\s*["'`](https:\/\/[^"'`]+)["'`]/);
      _apiUrl = m ? m[1] : "";
    } catch (_) { _apiUrl = ""; }
    return _apiUrl;
  }
  async function botNotify(targetUserId, textRu, textOz) {
    const url = await apiUrl(), tk = token();
    if (url && tk) {
      try {
        const res = await fetch(url, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify({ action: "bot_flush", token: tk, userId: (me() || {}).id, events: [{ kind: "doc_radar", targetUserId, textRu, textOz }] }) });
        const j = await res.json(); if (j && j.status === "ok") return true;
      } catch (_) {}
    }
    const u = userById(targetUserId) || me();
    if (u && u.telegramChatId) {
      try {
        const res = await fetch(botWorker() + "/send", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ chatId: String(u.telegramChatId), text: u.lang === "oz" ? textOz : textRu }) });
        const j = await res.json(); return !!(j && (j.ok || (j.result && j.result.ok)));
      } catch (_) {}
    }
    return false;
  }
  function auditPush(action, details) {
    const s = st(); if (!Array.isArray(s.auditLog)) s.auditLog = [];
    s.auditLog.unshift({ id: uid("aud"), ts: Date.now(), actorId: (me() || {}).id || "", action, details });
    if (s.auditLog.length > 4000) s.auditLog.length = 4000;
    saveAll();
  }

  /* ---------------- reminder state ---------------- */
  let REM = {};
  try { const r = JSON.parse(localStorage.getItem(REM_KEY) || "null"); if (r && typeof r === "object") REM = r; } catch (_) {}
  function saveRem() { try { localStorage.setItem(REM_KEY, JSON.stringify(REM)); } catch (_) {} }
  function remOn(key) { return !!REM[key]; }

  /* ---------------- icons ---------------- */
  const IC = {
    radar: `<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0"/><path d="M12 12m-4.5 0a4.5 4.5 0 1 0 9 0a4.5 4.5 0 1 0 -9 0"/><path d="M12 12l6.5 -6.5"/><path d="M12 3v2"/><path d="M21 12h-2"/><path d="M12 21v-2"/><path d="M3 12h2"/></svg>`,
    box: `<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l8 4.5v9l-8 4.5l-8 -4.5v-9z"/><path d="M12 12l8 -4.5"/><path d="M12 12v9"/><path d="M12 12l-8 -4.5"/><path d="M16 5.25l-8 4.5"/></svg>`,
    close: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"><path d="M18 6l-12 12"/><path d="M6 6l12 12"/></svg>`,
    chev: `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6l6 -6"/></svg>`,
    passport: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4h11a3 3 0 0 1 3 3v13l-4 -2l-4 2l-4 -2l-2 1z"/><path d="M12 9m-2.5 0a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0 -5 0"/><path d="M9.5 14h5"/></svg>`,
    globe: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0"/><path d="M3.6 9h16.8"/><path d="M3.6 15h16.8"/><path d="M11.5 3a17 17 0 0 0 0 18"/><path d="M12.5 3a17 17 0 0 1 0 18"/></svg>`,
    card: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M3 5m0 3a3 3 0 0 1 3 -3h12a3 3 0 0 1 3 3v8a3 3 0 0 1 -3 3h-12a3 3 0 0 1 -3 -3z"/><path d="M3 10h18"/><path d="M7 15h4"/></svg>`,
    bell: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M10 5a2 2 0 1 1 4 0a7 7 0 0 1 4 6v3a4 4 0 0 0 2 3h-16a4 4 0 0 0 2 -3v-3a7 7 0 0 1 4 -6"/><path d="M9 17v1a3 3 0 0 0 6 0v-1"/></svg>`,
    bellOff: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M10 5a2 2 0 1 1 4 0a7 7 0 0 1 4 6v3a4 4 0 0 0 2 3h-16a4 4 0 0 0 2 -3v-3a7 7 0 0 1 4 -6"/><path d="M9 17v1a3 3 0 0 0 6 0v-1"/><path d="M4 4l16 16"/></svg>`,
    open: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 6h-6a2 2 0 0 0 -2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-6"/><path d="M11 13l9 -9"/><path d="M15 4h5v5"/></svg>`,
    print: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M17 17h2a2 2 0 0 0 2 -2v-4a2 2 0 0 0 -2 -2h-14a2 2 0 0 0 -2 2v4a2 2 0 0 0 2 2h2"/><path d="M17 9v-4a2 2 0 0 0 -2 -2h-6a2 2 0 0 0 -2 2v4"/><path d="M7 13m0 2a2 2 0 0 1 2 -2h6a2 2 0 0 1 2 2v4a2 2 0 0 1 -2 2h-6a2 2 0 0 1 -2 -2z"/></svg>`,
    zip: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2 -2v-2"/><path d="M7 11l5 5l5 -5"/><path d="M12 4v12"/></svg>`,
    reset: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3.05 11a9 9 0 1 1 .5 4m-.5 5v-5h5"/></svg>`,
    send: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 14l11 -11"/><path d="M21 3l-6.5 18a.55 .55 0 0 1 -1 0l-3.5 -7l-7 -3.5a.55 .55 0 0 1 0 -1z"/></svg>`,
    check: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5l9 -11"/></svg>`,
    search: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"><path d="M10 10m-7 0a7 7 0 1 0 14 0a7 7 0 1 0 -14 0"/><path d="M21 21l-6 -6"/></svg>`
  };

  /* ---------------- contract payments ---------------- */
  function payMap() { const s = st(); if (!s.contractPayments || typeof s.contractPayments !== "object") s.contractPayments = {}; return s.contractPayments; }
  function payOf(sid) { const m = payMap(); if (!m[sid]) m[sid] = { paid: 0, dueDate: "" }; return m[sid]; }
  function contractTotal(s) { return Number(String(s.contractAmount || "").replace(/\D/g, "")) || 0; }
  function isContract(s) { return s && (s.studyForm === "contract" || (!s.studyForm && contractTotal(s) > 0)) && contractTotal(s) > 0; }

  /* ---------------- document items ---------------- */
  const TYPE_META = {
    passport: { ru: "Паспорт", oz: "Pasport", icon: IC.passport, shape: "circle" },
    foreign: { ru: "Загранпаспорт", oz: "Xorijga çiqiş pasporti", icon: IC.globe, shape: "diamond" },
    contract: { ru: "Контракт", oz: "Kontrakt", icon: IC.card, shape: "square" }
  };
  function typeLabel(t) { const m = TYPE_META[t]; return m ? tr(m.ru, m.oz) : t; }
  function typeLabelRu(t) { return TYPE_META[t].ru; }
  function typeLabelOz(t) { return TYPE_META[t].oz; }
  function docItems() {
    const out = [];
    scopedStudents().forEach(s => {
      if (!s || !s.id) return;
      if (s.passportExpiry) out.push({ key: s.id + ":p", type: "passport", student: s, date: s.passportExpiry, days: daysUntil(s.passportExpiry), number: s.passport || "" });
      if (s.foreignPassportExpiry) out.push({ key: s.id + ":f", type: "foreign", student: s, date: s.foreignPassportExpiry, days: daysUntil(s.foreignPassportExpiry), number: s.foreignPassport || "" });
      if (isContract(s)) {
        const p = payOf(s.id);
        const total = contractTotal(s), paid = Math.min(total, Number(p.paid) || 0);
        if (paid < total) out.push({ key: s.id + ":c", type: "contract", student: s, date: p.dueDate || "", days: p.dueDate ? daysUntil(p.dueDate) : null, total, paid, number: "" });
      }
    });
    out.forEach(i => { i.urg = urgencyOf(i.days); });
    return out;
  }
  function radarItems() { return docItems().filter(i => i.days !== null && i.days <= 90); }
  function counts() {
    const c = { over: 0, d30: 0, d60: 0, d90: 0 };
    radarItems().forEach(i => { if (c[i.urg] !== undefined) c[i.urg]++; });
    return c;
  }
  function contractStats() {
    let total = 0, paid = 0, debt = 0, over = 0, n = 0;
    scopedStudents().forEach(s => {
      if (!isContract(s)) return;
      n++; const t = contractTotal(s), p = Math.min(t, Number(payOf(s.id).paid) || 0);
      total += t; paid += p;
      if (p < t) { debt += t - p; const d = payOf(s.id).dueDate ? daysUntil(payOf(s.id).dueDate) : null; if (d !== null && d < 0) over++; }
    });
    return { n, total, paid, debt, over, pct: total ? Math.round(paid / total * 100) : 0 };
  }

  /* ---------------- styles ---------------- */
  function ensureStyles() {
    let s = document.getElementById(STYLE_ID);
    if (!s) { s = document.createElement("style"); s.id = STYLE_ID; document.head.appendChild(s); }
    s.textContent = `
#${DR_ID},#${AP_ID}{
  --a:var(--accent,#ff6b3d); --ar:var(--accent-rgb,255,107,61);
  --a2:var(--a); --a2:color-mix(in srgb,var(--a) 58%,#d946ef);
  --ink:var(--text,#171432); --ink2:var(--text-muted,#6b7280);
  --sf:var(--surface,#fff); --sf2:var(--surface-alt,#f5f6fa); --ln:var(--border,#e8eaf0);
  --scr:#071018; --scr2:#0c1c2a; --grid:#14324a;
  position:fixed!important; inset:0!important; z-index:${Z}!important; display:flex!important;
  align-items:center!important; justify-content:center!important; padding:18px!important;
  background:rgba(14,10,28,.52)!important; -webkit-backdrop-filter:blur(10px); backdrop-filter:blur(10px);
  font-family:'Onest','Manrope',system-ui,-apple-system,'Segoe UI',sans-serif; opacity:0; transition:opacity .24s ease;
}
#${DR_ID}.on,#${AP_ID}.on{opacity:1}
#${DR_ID}.off,#${AP_ID}.off{display:none!important}
body.dark #${DR_ID},body.dark #${AP_ID}{background:rgba(4,3,12,.68)!important}
.da-shell{position:relative;width:min(97vw,1080px);height:min(93vh,860px);background:var(--sf);color:var(--ink);
  border:1px solid var(--ln);border-radius:24px;box-shadow:0 40px 100px rgba(18,12,46,.32);display:flex;flex-direction:column;overflow:hidden;
  transform:translateY(16px) scale(.98);opacity:0;transition:transform .36s cubic-bezier(.22,1,.36,1),opacity .3s}
.on .da-shell{transform:none;opacity:1}
.da-shell::before{content:"";position:absolute;inset:0 0 auto 0;height:170px;pointer-events:none;
  background:radial-gradient(60% 100% at 90% -20%,rgba(var(--ar),.16),transparent 62%),radial-gradient(50% 90% at 6% -12%,rgba(34,211,238,.12),transparent 60%)}
.da-head{position:relative;z-index:2;flex:0 0 auto;display:flex;align-items:center;gap:13px;padding:16px 20px;border-bottom:1px solid var(--ln)}
.da-logo{width:40px;height:40px;border-radius:13px;flex:0 0 auto;color:#fff;display:inline-flex;align-items:center;justify-content:center;background:linear-gradient(140deg,var(--a),var(--a2));box-shadow:0 10px 22px rgba(var(--ar),.32)}
.da-h1{font-size:17px;font-weight:800;letter-spacing:-.015em;line-height:1.15}
.da-h2{font-size:11.5px;color:var(--ink2);font-weight:600;margin-top:2px}
.da-hstat{margin-left:auto;display:flex;align-items:center;gap:8px;flex-wrap:wrap;justify-content:flex-end}
.da-x{width:34px;height:34px;border-radius:50%;border:1px solid var(--ln);background:var(--sf2);color:var(--ink2);cursor:pointer;display:inline-flex;align-items:center;justify-content:center;transition:.18s}
.da-x:hover{background:#ef4444;border-color:#ef4444;color:#fff;transform:rotate(90deg)}
.da-btn{display:inline-flex;align-items:center;gap:7px;height:34px;padding:0 13px;border-radius:11px;border:1px solid var(--ln);background:var(--sf2);color:var(--ink);font-family:inherit;font-size:12px;font-weight:800;cursor:pointer;white-space:nowrap;transition:.16s}
.da-btn:hover{border-color:rgba(var(--ar),.45);color:var(--a);transform:translateY(-1px)}
.da-btn.on{background:rgba(var(--ar),.14);border-color:rgba(var(--ar),.45);color:var(--a)}
.da-btn.pri{background:linear-gradient(135deg,var(--a),var(--a2));border-color:transparent;color:#fff;box-shadow:0 6px 16px rgba(var(--ar),.3)}
.da-btn.pri:hover{color:#fff;filter:brightness(1.07)}
.da-btn.icon{width:34px;padding:0;justify-content:center}
.da-btn:disabled{opacity:.5;cursor:not-allowed;transform:none}
.da-tabs{position:relative;z-index:2;flex:0 0 auto;display:flex;gap:4px;margin:10px 20px 0;padding:4px;background:var(--sf2);border:1px solid var(--ln);border-radius:999px;width:max-content}
.da-tab{height:32px;padding:0 16px;border:none;background:transparent;border-radius:999px;font-family:inherit;font-size:12.5px;font-weight:800;color:var(--ink2);cursor:pointer;display:inline-flex;align-items:center;gap:7px;transition:.16s}
.da-tab.on{background:var(--sf);color:var(--ink);box-shadow:0 2px 8px rgba(18,12,46,.12),0 0 0 1px var(--ln)}
.da-body{flex:1 1 auto;min-height:0;display:flex;position:relative;z-index:2;overflow:hidden}
.da-scroll{overflow-y:auto;overscroll-behavior:contain;scrollbar-width:thin;scrollbar-color:rgba(var(--ar),.34) transparent}
.da-scroll::-webkit-scrollbar{width:9px}
.da-scroll::-webkit-scrollbar-track{background:transparent}
.da-scroll::-webkit-scrollbar-thumb{background:rgba(var(--ar),.3);border-radius:99px;border:2px solid transparent;background-clip:padding-box}
.da-scroll::-webkit-scrollbar-thumb:hover{background:rgba(var(--ar),.6);background-clip:padding-box}
/* ---- фирменный выпадающий список ---- */
.da-sel-trigger{display:flex;align-items:center;justify-content:space-between;gap:8px;width:100%;height:36px;padding:0 11px;border-radius:11px;border:1px solid var(--ln);background:var(--sf2);color:var(--ink);font-family:inherit;font-size:12.5px;font-weight:700;cursor:pointer;text-align:left;transition:border-color .16s,box-shadow .16s,background .16s}
.da-sel-trigger:hover{border-color:rgba(var(--ar),.45)}
.da-sel-trigger.open{border-color:rgba(var(--ar),.6);box-shadow:0 0 0 3px rgba(var(--ar),.14);background:var(--sf)}
.da-sel-val{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.da-sel-val.ph{color:var(--ink2);font-weight:600}
.da-sel-chev{color:var(--ink2);display:inline-flex;transition:transform .2s}
.da-sel-trigger.open .da-sel-chev{transform:rotate(180deg)}
.da-sel-list{position:fixed;z-index:220;background:var(--sf);border:1px solid var(--ln);border-radius:14px;box-shadow:0 18px 44px rgba(18,12,46,.24);padding:5px;overflow-y:auto;overscroll-behavior:contain;scrollbar-width:thin;scrollbar-color:rgba(var(--ar),.34) transparent;animation:daSelIn .16s cubic-bezier(.22,1,.36,1) both}
@keyframes daSelIn{from{opacity:0;transform:translateY(-4px)}to{opacity:1;transform:none}}
.da-sel-list::-webkit-scrollbar{width:7px}
.da-sel-list::-webkit-scrollbar-track{background:transparent}
.da-sel-list::-webkit-scrollbar-thumb{background:rgba(var(--ar),.32);border-radius:99px}
.da-sel-list::-webkit-scrollbar-thumb:hover{background:rgba(var(--ar),.6)}
.da-sel-opt{display:flex;align-items:center;justify-content:space-between;gap:8px;width:100%;padding:9px 10px;border:none;background:transparent;border-radius:10px;font-family:inherit;font-size:12.5px;font-weight:700;color:var(--ink);cursor:pointer;text-align:left;transition:background .14s,color .14s}
.da-sel-opt span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.da-sel-opt:hover,.da-sel-opt:focus-visible{background:rgba(var(--ar),.12);color:var(--a);outline:none}
.da-sel-opt.on{color:var(--a)}
.da-sel-empty{padding:12px 10px;font-size:12px;font-weight:600;color:var(--ink2);text-align:center}
/* ---- radar ---- */
.dr-left{width:430px;flex:0 0 auto;padding:16px 14px 16px 20px;display:flex;flex-direction:column;gap:12px;overflow-y:auto}
.dr-screen{position:relative;border-radius:20px;background:radial-gradient(120% 120% at 50% 0%,var(--scr2),var(--scr) 70%);border:1px solid #16344c;box-shadow:inset 0 0 60px rgba(34,211,238,.06),0 14px 34px rgba(4,10,18,.4);padding:10px;overflow:hidden}
.dr-screen svg{display:block;width:100%;height:auto}
.dr-sweep{transform-origin:200px 200px;animation:drSweep 6s linear infinite}
@keyframes drSweep{to{transform:rotate(360deg)}}
.dr-blip{cursor:pointer}
.dr-blip .core{animation:drPing 6s ease-out infinite}
@keyframes drPing{0%,8%{opacity:1;filter:drop-shadow(0 0 6px currentColor)}18%{opacity:.75;filter:none}100%{opacity:.85}}
.dr-tip{position:absolute;z-index:5;pointer-events:none;background:#0d1b28;color:#e6f6ff;border:1px solid #1e4258;border-radius:11px;padding:8px 11px;font-size:11.5px;font-weight:600;line-height:1.45;box-shadow:0 12px 30px rgba(0,0,0,.5);opacity:0;transition:opacity .12s;max-width:230px}
.dr-tip.on{opacity:1}
.dr-tip b{color:#7dd3fc}
.dr-legend{display:flex;flex-wrap:wrap;gap:8px 14px;padding:2px 4px}
.dr-lg{display:inline-flex;align-items:center;gap:6px;font-size:10.5px;font-weight:700;color:var(--ink2)}
.dr-lg i{width:10px;height:10px;flex:0 0 auto;display:inline-block}
.dr-lg .c{border-radius:50%}.dr-lg .d{transform:rotate(45deg);border-radius:2px}.dr-lg .s{border-radius:2px}
.dr-stats{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}
.dr-stat{border:1px solid var(--ln);border-radius:14px;background:var(--sf2);padding:9px 10px;cursor:pointer;text-align:left;font-family:inherit;transition:.16s;position:relative;overflow:hidden}
.dr-stat::before{content:"";position:absolute;left:0;top:0;bottom:0;width:3px;background:var(--sc)}
.dr-stat:hover{transform:translateY(-1px);border-color:color-mix(in srgb,var(--sc) 45%,transparent)}
.dr-stat.on{border-color:var(--sc);box-shadow:0 0 0 2px color-mix(in srgb,var(--sc) 22%,transparent)}
.dr-stat b{display:block;font-size:19px;font-weight:800;letter-spacing:-.03em;color:var(--sc);font-variant-numeric:tabular-nums;line-height:1.1}
.dr-stat span{font-size:9.5px;font-weight:800;text-transform:uppercase;letter-spacing:.05em;color:var(--ink2)}
.dr-right{flex:1;min-width:0;display:flex;flex-direction:column;border-left:1px solid var(--ln)}
.dr-tools{flex:0 0 auto;display:flex;align-items:center;gap:8px;padding:12px 16px;border-bottom:1px solid var(--ln);flex-wrap:wrap}
.dr-search{position:relative;flex:1;min-width:150px}
.dr-search svg{position:absolute;left:10px;top:50%;transform:translateY(-50%);color:var(--ink2);pointer-events:none}
.da-inp{height:34px;width:100%;border-radius:11px;border:1px solid var(--ln);background:var(--sf2);color:var(--ink);font-family:inherit;font-size:12.5px;font-weight:600;padding:0 11px;outline:none;transition:.16s;box-sizing:border-box}
.dr-search .da-inp{padding-left:30px}
.da-inp:focus{border-color:rgba(var(--ar),.6);box-shadow:0 0 0 3px rgba(var(--ar),.14);background:var(--sf)}
.dr-chips{display:flex;gap:5px;flex-wrap:wrap}
.dr-chip{height:28px;padding:0 11px;border-radius:999px;border:1px solid var(--ln);background:var(--sf2);color:var(--ink2);font-family:inherit;font-size:11px;font-weight:800;cursor:pointer;display:inline-flex;align-items:center;gap:6px;transition:.15s}
.dr-chip.on{background:rgba(var(--ar),.12);border-color:rgba(var(--ar),.4);color:var(--a)}
.dr-list{flex:1;min-height:0;padding:10px 14px 16px}
.dr-row{display:flex;gap:11px;align-items:center;padding:10px 12px;border-radius:14px;border:1px solid var(--ln);background:var(--sf2);margin-bottom:8px;position:relative;overflow:hidden;transition:border-color .16s,box-shadow .2s}
.dr-row::before{content:"";position:absolute;left:0;top:0;bottom:0;width:4px;background:var(--uc)}
.dr-row:hover{border-color:color-mix(in srgb,var(--uc) 45%,transparent);box-shadow:0 8px 20px rgba(18,12,46,.08)}
.dr-row.flash{animation:drFlash 1.2s ease}
@keyframes drFlash{0%,60%{box-shadow:0 0 0 3px color-mix(in srgb,var(--uc) 45%,transparent)}100%{box-shadow:none}}
.dr-av{width:38px;height:38px;border-radius:11px;flex:0 0 auto;overflow:hidden;background:var(--sf);border:1px solid var(--ln);display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:800;color:var(--a)}
.dr-av img{width:100%;height:100%;object-fit:cover;display:block}
.dr-info{flex:1;min-width:0}
.dr-name{font-size:13px;font-weight:800;line-height:1.25;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.dr-meta{display:flex;align-items:center;gap:7px;flex-wrap:wrap;margin-top:3px;font-size:10.5px;font-weight:700;color:var(--ink2)}
.dr-type{display:inline-flex;align-items:center;gap:4px;color:var(--a)}
.dr-days{flex:0 0 auto;display:inline-flex;align-items:center;height:24px;padding:0 10px;border-radius:999px;font-size:11px;font-weight:800;font-variant-numeric:tabular-nums;color:#fff;background:var(--uc);box-shadow:0 4px 12px color-mix(in srgb,var(--uc) 40%,transparent)}
.dr-acts{display:flex;gap:5px;flex:0 0 auto}
.dr-act{width:30px;height:30px;border-radius:9px;border:1px solid var(--ln);background:var(--sf);color:var(--ink2);cursor:pointer;display:inline-flex;align-items:center;justify-content:center;transition:.15s}
.dr-act:hover{border-color:rgba(var(--ar),.5);color:var(--a);transform:translateY(-1px)}
.dr-act.on{background:var(--a);border-color:var(--a);color:#fff;box-shadow:0 4px 12px rgba(var(--ar),.38)}
.dr-act.on:hover{background:var(--a);border-color:var(--a);color:#fff;filter:brightness(1.08)}
.dr-empty{text-align:center;padding:38px 16px;border:1.5px dashed var(--ln);border-radius:18px;background:var(--sf2)}
.dr-empty .ic{width:54px;height:54px;margin:0 auto 12px;border-radius:17px;display:flex;align-items:center;justify-content:center;color:#fff;background:linear-gradient(140deg,#10b981,#22d3ee);box-shadow:0 12px 26px rgba(16,185,129,.3)}
.dr-empty h4{margin:0;font-size:14.5px;font-weight:800}
.dr-empty p{margin:6px 0 0;font-size:12px;color:var(--ink2);font-weight:600}
/* ---- contracts ---- */
.dr-contracts{flex:1;min-width:0;display:flex;flex-direction:column}
.ct-summary{flex:0 0 auto;margin:14px 16px 0;padding:14px 16px;border-radius:18px;border:1px solid rgba(var(--ar),.24);background:linear-gradient(125deg,rgba(var(--ar),.1),rgba(var(--ar),.03))}
.ct-sum-top{display:flex;align-items:baseline;gap:14px;flex-wrap:wrap}
.ct-big{font-size:26px;font-weight:800;letter-spacing:-.03em;font-variant-numeric:tabular-nums}
.ct-big small{font-size:13px;font-weight:700;color:var(--ink2)}
.ct-lbl{font-size:9.5px;font-weight:800;letter-spacing:.09em;text-transform:uppercase;color:var(--ink2)}
.ct-bar{height:9px;border-radius:99px;background:var(--ln);overflow:hidden;margin-top:10px}
.ct-bar i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,var(--a),var(--a2));transition:width .7s cubic-bezier(.22,1,.36,1)}
.ct-row{padding:11px 12px;border-radius:14px;border:1px solid var(--ln);background:var(--sf2);margin-bottom:8px}
.ct-row-top{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
.ct-fields{display:flex;gap:8px;flex-wrap:wrap;margin-top:9px;align-items:flex-end}
.ct-f{display:flex;flex-direction:column;gap:4px}
.ct-f .da-inp{height:32px;width:150px}
.ct-status{display:inline-flex;align-items:center;height:22px;padding:0 9px;border-radius:999px;font-size:10px;font-weight:800}
.ct-status.ok{background:rgba(16,185,129,.13);color:#059669}
.ct-status.part{background:rgba(245,158,11,.15);color:#b45309}
.ct-status.late{background:rgba(239,68,68,.13);color:#dc2626}
body.dark .ct-status.ok{color:#34d399}body.dark .ct-status.part{color:#fcd34d}body.dark .ct-status.late{color:#fca5a5}
.ct-mini{height:6px;border-radius:99px;background:var(--ln);overflow:hidden;margin-top:8px}
.ct-mini i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,#10b981,#22d3ee)}
/* ---- audit ---- */
.ap-body{flex:1;min-height:0;display:flex;overflow:hidden}
.ap-controls{width:380px;flex:0 0 auto;border-right:1px solid var(--ln);padding:14px 16px 18px;display:flex;flex-direction:column;gap:11px}
.ap-lbl{font-size:9.5px;font-weight:800;letter-spacing:.09em;text-transform:uppercase;color:var(--ink2);margin-bottom:5px;display:block}
.ap-grid2{display:grid;grid-template-columns:1fr 1fr;gap:9px}
.ap-sect{border:1px solid var(--ln);border-radius:14px;background:var(--sf2);padding:10px 12px}
.ap-sect-t{font-size:10px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:var(--ink2);margin-bottom:6px}
.ap-tog{display:flex;align-items:center;gap:10px;width:100%;padding:7px 6px;border:none;background:transparent;border-radius:10px;cursor:pointer;font-family:inherit;font-size:12.5px;font-weight:700;color:var(--ink);text-align:left;transition:background .15s}
.ap-tog:hover{background:var(--sf)}
.ap-tog .sw{position:relative;width:36px;height:20px;border-radius:99px;background:var(--ln);flex:0 0 auto;transition:background .2s}
.ap-tog .sw::after{content:"";position:absolute;top:2px;left:2px;width:16px;height:16px;border-radius:50%;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.3);transition:transform .2s cubic-bezier(.22,1,.36,1)}
.ap-tog.on .sw{background:var(--a)}
.ap-tog.on .sw::after{transform:translateX(16px)}
.ap-tog-l{flex:1;min-width:0}
.ap-preview{flex:1;min-width:0;display:flex;flex-direction:column}
.ap-prev-head{flex:0 0 auto;display:flex;align-items:center;gap:10px;padding:12px 16px;border-bottom:1px solid var(--ln);flex-wrap:wrap}
.ap-count{display:inline-flex;align-items:center;gap:6px;height:26px;padding:0 11px;border-radius:999px;background:rgba(var(--ar),.1);border:1px solid rgba(var(--ar),.26);color:var(--a);font-size:11.5px;font-weight:800;font-variant-numeric:tabular-nums}
.ap-toc{flex:1;min-height:0;padding:12px 16px 16px}
.ap-toc-card{border:1px solid var(--ln);border-radius:16px;background:var(--sf2);overflow:hidden}
.ap-toc-title{display:flex;align-items:center;gap:10px;padding:12px 14px;border-bottom:1px solid var(--ln);background:linear-gradient(120deg,rgba(var(--ar),.08),transparent)}
.ap-stamp{width:40px;height:40px;border-radius:50%;border:2px solid var(--a);color:var(--a);display:inline-flex;align-items:center;justify-content:center;font-size:8px;font-weight:800;text-align:center;line-height:1.1;transform:rotate(-8deg);flex:0 0 auto;letter-spacing:.04em}
.ap-toc-rows{padding:8px 6px}
.ap-toc-row{display:flex;align-items:center;gap:10px;padding:8px 10px;border-radius:10px;font-size:12.5px;font-weight:700}
.ap-toc-row:hover{background:var(--sf)}
.ap-toc-row .n{width:26px;height:22px;border-radius:7px;background:rgba(var(--ar),.1);color:var(--a);display:inline-flex;align-items:center;justify-content:center;font-size:10.5px;font-weight:800;flex:0 0 auto}
.ap-toc-row .t{flex:1;min-width:0}
.ap-toc-row .c{font-size:11px;font-weight:800;color:var(--ink2);font-variant-numeric:tabular-nums}
.ap-toc-row.off{opacity:.4}
.ap-foot{flex:0 0 auto;display:flex;align-items:center;gap:8px;padding:12px 16px;border-top:1px solid var(--ln);flex-wrap:wrap}
.ap-progress{flex:0 0 auto;padding:10px 16px;border-top:1px solid var(--ln);display:none}
.ap-progress.on{display:block}
.ap-pbar{height:8px;border-radius:99px;background:var(--ln);overflow:hidden}
.ap-pbar i{display:block;height:100%;width:0;border-radius:99px;background:linear-gradient(90deg,var(--a),var(--a2));transition:width .25s}
.ap-plabel{display:flex;align-items:center;justify-content:space-between;margin-top:6px;font-size:11px;font-weight:700;color:var(--ink2)}
.ap-cancel{border:none;background:transparent;color:#ef4444;font-family:inherit;font-size:11px;font-weight:800;cursor:pointer}
/* ---- strip ---- */
#${STRIP_ID}{display:flex;align-items:center;gap:14px;padding:12px 16px;border-radius:18px;border:1px solid rgba(var(--accent-rgb,255,107,61),.22);
  background:linear-gradient(120deg,rgba(var(--accent-rgb,255,107,61),.07),rgba(34,211,238,.05) 55%,rgba(16,185,129,.05));flex-wrap:wrap}
#${STRIP_ID} .drs-ic{width:38px;height:38px;border-radius:12px;flex:0 0 auto;color:#fff;display:inline-flex;align-items:center;justify-content:center;background:linear-gradient(140deg,var(--accent,#ff6b3d),#0ea5e9);box-shadow:0 8px 18px rgba(var(--accent-rgb,255,107,61),.28)}
#${STRIP_ID} .drs-t{font-size:13.5px;font-weight:800;line-height:1.2}
#${STRIP_ID} .drs-s{font-size:10.5px;font-weight:600;color:var(--text-muted);margin-top:1px}
#${STRIP_ID} .drs-chips{display:flex;gap:6px;flex-wrap:wrap;flex:1;min-width:200px}
.drs-chip{display:inline-flex;align-items:center;gap:6px;height:28px;padding:0 11px;border-radius:999px;border:1px solid var(--border);background:var(--surface);font-family:inherit;font-size:11px;font-weight:800;color:var(--text);cursor:pointer;transition:.15s;font-variant-numeric:tabular-nums}
.drs-chip i{width:8px;height:8px;border-radius:50%;background:var(--dc);flex:0 0 auto}
.drs-chip:hover{transform:translateY(-1px);border-color:var(--dc);color:var(--dc)}
.drs-chip b{color:var(--dc)}
#${STRIP_ID} .drs-ct{display:flex;align-items:center;gap:8px;min-width:170px}
#${STRIP_ID} .drs-ctbar{width:90px;height:7px;border-radius:99px;background:var(--border);overflow:hidden}
#${STRIP_ID} .drs-ctbar i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,var(--accent,#ff6b3d),#10b981)}
#${STRIP_ID} .drs-ctl{font-size:10px;font-weight:800;color:var(--text-muted);white-space:nowrap}
@media (max-width:980px){
  #${DR_ID} .da-shell,#${AP_ID} .da-shell{width:100vw;height:100vh;height:100dvh;border-radius:0;border:none}
  #${DR_ID},#${AP_ID}{padding:0!important}
  .da-body,.ap-body{flex-direction:column;overflow-y:auto}
  .dr-left{width:auto;border-bottom:1px solid var(--ln)}
  .dr-right{border-left:none}
  .ap-controls{width:auto;border-right:none;border-bottom:1px solid var(--ln)}
  .da-hstat .da-btn span.lbl{display:none}
}
@media (prefers-reduced-motion:reduce){.dr-sweep,.dr-blip .core{animation:none!important}.da-shell{transition:none!important}}
`;
  }

  /* ---------------- фирменный select ---------------- */
  let selApis = [];
  function closeSelects() { selApis.forEach(s => { try { s.close(); } catch (_) {} }); }
  function daSelect(host, options, value, onChange, placeholder) {
    host.innerHTML = "";
    const btn = document.createElement("button");
    btn.type = "button"; btn.className = "da-sel-trigger";
    btn.setAttribute("aria-haspopup", "listbox"); btn.setAttribute("aria-expanded", "false");
    const val = document.createElement("span"); val.className = "da-sel-val";
    const chev = document.createElement("span"); chev.className = "da-sel-chev"; chev.innerHTML = IC.chev;
    btn.append(val, chev); host.appendChild(btn);
    const layer = host.closest("#" + AP_ID) || host.closest("#" + DR_ID) || document.body;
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
      menu = document.createElement("div"); menu.className = "da-sel-list"; menu.setAttribute("role", "listbox");
      menu.innerHTML = list.length
        ? list.map(o => `<button type="button" role="option" aria-selected="${o.v === cur}" class="da-sel-opt${o.v === cur ? " on" : ""}" data-v="${esc(o.v)}"><span>${esc(o.l)}</span>${o.v === cur ? IC.check : ""}</button>`).join("")
        : `<div class="da-sel-empty">${esc(placeholder || "—")}</div>`;
      layer.appendChild(menu);
      const r = btn.getBoundingClientRect();
      const w = Math.max(r.width, 210);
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
        const items = Array.from(menu.querySelectorAll(".da-sel-opt"));
        const i = items.indexOf(document.activeElement);
        if (e.key === "ArrowDown") { e.preventDefault(); (items[i + 1] || items[0]).focus(); }
        else if (e.key === "ArrowUp") { e.preventDefault(); (items[i - 1] || items[items.length - 1]).focus(); }
        else if (e.key === "Escape") { e.preventDefault(); close(); btn.focus(); }
      });
      document.addEventListener("pointerdown", outside, true);
      const on = menu.querySelector(".da-sel-opt.on") || menu.querySelector(".da-sel-opt");
      if (on) { on.focus({ preventScroll: true }); on.scrollIntoView({ block: "nearest" }); }
    }
    btn.addEventListener("click", () => { menu ? close() : open(); });
    btn.addEventListener("keydown", e => { if (e.key === "ArrowDown") { e.preventDefault(); open(); } });
    const api = { close, set(v) { cur = v; paint(); }, setOptions(o, v) { list = o.slice(); cur = v; paint(); close(); } };
    selApis.push(api); paint();
    return api;
  }

  /* ================================================================ *
   * RADAR
   * ================================================================ */
  const DR = { tab: "radar", urg: "all", type: "all", q: "", items: [], filtered: [] };
  let drRoot = null, drTip = null;

  function drFilter() {
    let list = DR.items.slice();
    if (DR.type !== "all") list = list.filter(i => i.type === DR.type);
    if (DR.urg === "over") list = list.filter(i => i.urg === "over");
    else if (DR.urg === "d30") list = list.filter(i => i.urg === "d30");
    else if (DR.urg === "d60") list = list.filter(i => i.urg === "d60");
    else if (DR.urg === "d90") list = list.filter(i => i.urg === "d90");
    else list = list.filter(i => i.days !== null && i.days <= 90);
    const q = DR.q.trim().toLowerCase();
    if (q) list = list.filter(i => (i.student.name + " " + (i.student.group || "") + " " + typeLabel(i.type)).toLowerCase().includes(q));
    list.sort((a, b) => (a.days ?? 999) - (b.days ?? 999));
    DR.filtered = list;
  }

  function radarSvg() {
    const items = radarItems().filter(i => DR.type === "all" || i.type === DR.type);
    const C = 200, MAXR = 160;
    let blips = "";
    items.forEach(it => {
      const h = hashN(it.key);
      const ang = (h % 360) * Math.PI / 180;
      const r = it.days < 0 ? 12 + (h % 13) : Math.max(30, (it.days / 90) * MAXR);
      const x = C + Math.cos(ang) * r, y = C + Math.sin(ang) * r;
      const col = URG_C[it.urg];
      const delay = ((h % 360) / 360 * 6).toFixed(2);
      const shape = TYPE_META[it.type].shape;
      let el = "";
      if (shape === "circle") el = `<circle class="core" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="5.2" fill="${col}" stroke="#eaf7ff" stroke-width="1" style="animation-delay:-${delay}s;color:${col}"/>`;
      else if (shape === "diamond") el = `<rect class="core" x="${(x - 4.6).toFixed(1)}" y="${(y - 4.6).toFixed(1)}" width="9.2" height="9.2" rx="1.6" transform="rotate(45 ${x.toFixed(1)} ${y.toFixed(1)})" fill="${col}" stroke="#eaf7ff" stroke-width="1" style="animation-delay:-${delay}s;color:${col}"/>`;
      else el = `<rect class="core" x="${(x - 4.6).toFixed(1)}" y="${(y - 4.6).toFixed(1)}" width="9.2" height="9.2" rx="1.6" fill="${col}" stroke="#eaf7ff" stroke-width="1" style="animation-delay:-${delay}s;color:${col}"/>`;
      blips += `<g class="dr-blip" data-key="${esc(it.key)}"><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="11" fill="transparent"/>${el}</g>`;
    });
    const rings = [30, 60, 90].map(d => {
      const r = (d / 90) * MAXR;
      return `<circle cx="200" cy="200" r="${r}" fill="none" stroke="var(--grid)" stroke-width="1" stroke-dasharray="${d === 90 ? "none" : "3 5"}"/>
        <text x="200" y="${200 - r - 5}" text-anchor="middle" fill="#3f6f8f" font-size="10" font-weight="700" font-family="Onest,system-ui">${d}</text>`;
    }).join("");
    return `<svg viewBox="0 0 400 400" role="img" aria-label="${esc(tr("Радар сроков документов", "Hujjat muddatlari radari"))}">
      <defs>
        <radialGradient id="drBg" cx="50%" cy="42%" r="70%"><stop offset="0%" stop-color="#0e2233"/><stop offset="100%" stop-color="#071018"/></radialGradient>
        <linearGradient id="drSw" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="rgba(34,211,238,0)"/><stop offset="100%" stop-color="rgba(34,211,238,.45)"/></linearGradient>
      </defs>
      <circle cx="200" cy="200" r="176" fill="url(#drBg)" stroke="#16344c" stroke-width="1.5"/>
      <line x1="24" y1="200" x2="376" y2="200" stroke="var(--grid)" stroke-width="1"/>
      <line x1="200" y1="24" x2="200" y2="376" stroke="var(--grid)" stroke-width="1"/>
      ${rings}
      <circle cx="200" cy="200" r="26" fill="rgba(239,68,68,.1)" stroke="#ef4444" stroke-width="1" stroke-dasharray="4 4"/>
      <text x="200" y="204" text-anchor="middle" fill="#f87171" font-size="8.5" font-weight="800" font-family="Onest,system-ui">${esc(tr("СРОК!", "MUDDAT!"))}</text>
      <g class="dr-sweep"><path d="M200,200 L200,26 A174,174 0 0 1 287,49 Z" fill="url(#drSw)"/><line x1="200" y1="200" x2="200" y2="26" stroke="#22d3ee" stroke-width="1.6" opacity=".9"/></g>
      ${blips}
      <circle cx="200" cy="200" r="3.4" fill="#22d3ee"/>
    </svg>`;
  }

  function bellBtn(attr, key) {
    const on = remOn(key);
    return `<button type="button" class="dr-act ${on ? "on" : ""}" ${attr}="${esc(key)}" aria-pressed="${on}" title="${esc(on ? tr("Уведомление включено — нажмите, чтобы выключить", "Eslatma yoniq — öçiriş uçun bosing") : tr("Включить уведомление (задача + Telegram)", "Eslatmani yoqiş (vazifa + Telegram)"))}">${on ? IC.bell : IC.bell}</button>`;
  }

  function drRowHtml(it, idx) {
    const s = it.student, col = URG_C[it.urg];
    const extra = it.type === "contract" ? `${money(it.paid)} / ${money(it.total)} ${tr("сум", "söm")}` : (it.number ? esc(it.number) : "");
    return `<div class="dr-row" data-key="${esc(it.key)}" data-idx="${idx}" style="--uc:${col}">
      <span class="dr-av">${s.photo ? `<img src="${esc(s.photo)}" alt="" loading="lazy">` : esc(initials(s.name))}</span>
      <span class="dr-info">
        <span class="dr-name">${esc(s.name)}</span>
        <span class="dr-meta">
          <span>${esc(s.group || "—")}</span>
          <span class="dr-type">${TYPE_META[it.type].icon}${esc(typeLabel(it.type))}</span>
          <span>${esc(fmtD(it.date))}</span>
          ${extra ? `<span>${extra}</span>` : ""}
          <span>${esc(uname(s.tutorId))}</span>
        </span>
      </span>
      <span class="dr-days">${esc(daysChipTxt(it.days))}</span>
      <span class="dr-acts">
        <button type="button" class="dr-act" data-open="${esc(s.id)}" title="${esc(tr("Открыть карточку", "Kartani oçiş"))}">${IC.open}</button>
        ${bellBtn("data-remind", it.key)}
      </span>
    </div>`;
  }

  function updateBulkBtn() {
    const b = drRoot && drRoot.querySelector("#drRemindAll"); if (!b) return;
    const allOn = DR.filtered.length > 0 && DR.filtered.every(i => remOn(i.key));
    b.classList.toggle("on", allOn);
    b.innerHTML = `${allOn ? IC.bellOff : IC.bell}<span>${esc(allOn ? tr("Отключить все", "Barçasini öçiriş") : tr("Напомнить всем", "Barchaga eslatma"))}</span>`;
  }

  function renderRadarTab() {
    const body = drRoot.querySelector(".da-body");
    const c = counts();
    const stat = (u, label, n) => `<button type="button" class="dr-stat ${DR.urg === u ? "on" : ""}" data-urg="${u}" style="--sc:${URG_C[u]}"><b>${n}</b><span>${esc(label)}</span></button>`;
    body.innerHTML = `
      <div class="dr-left da-scroll">
        <div class="dr-screen" id="drScreen">${radarSvg()}<div class="dr-tip" id="drTip"></div></div>
        <div class="dr-legend">
          <span class="dr-lg"><i class="c" style="background:#38bdf8"></i>${esc(tr("Паспорт", "Pasport"))}</span>
          <span class="dr-lg"><i class="d" style="background:#38bdf8"></i>${esc(tr("Загранпаспорт", "Xorijga çiqiş"))}</span>
          <span class="dr-lg"><i class="s" style="background:#38bdf8"></i>${esc(tr("Контракт", "Kontrakt"))}</span>
          <span class="dr-lg"><i class="c" style="background:#ef4444"></i>${esc(tr("Просрочено", "Ötgan"))}</span>
          <span class="dr-lg"><i class="c" style="background:#f97316"></i>≤30</span>
          <span class="dr-lg"><i class="c" style="background:#f59e0b"></i>≤60</span>
          <span class="dr-lg"><i class="c" style="background:#38bdf8"></i>≤90</span>
        </div>
        <div class="dr-stats">
          ${stat("over", tr("Просрочено", "Ötgan"), c.over)}
          ${stat("d30", "≤ 30", c.d30)}
          ${stat("d60", "≤ 60", c.d60)}
          ${stat("d90", "≤ 90", c.d90)}
        </div>
      </div>
      <div class="dr-right">
        <div class="dr-tools">
          <span class="dr-search">${IC.search}<input class="da-inp" id="drQ" value="${esc(DR.q)}" placeholder="${esc(tr("Студент, группа…", "Talaba, guruh…"))}"></span>
          <div class="dr-chips">
            <button type="button" class="dr-chip ${DR.type === "all" ? "on" : ""}" data-type="all">${esc(tr("Все", "Barçasi"))}</button>
            <button type="button" class="dr-chip ${DR.type === "passport" ? "on" : ""}" data-type="passport">${IC.passport}${esc(tr("Паспорта", "Pasportlar"))}</button>
            <button type="button" class="dr-chip ${DR.type === "foreign" ? "on" : ""}" data-type="foreign">${IC.globe}${esc(tr("Загран", "Xorijga"))}</button>
            <button type="button" class="dr-chip ${DR.type === "contract" ? "on" : ""}" data-type="contract">${IC.card}${esc(tr("Контракты", "Kontraktlar"))}</button>
          </div>
          <button type="button" class="da-btn" id="drRemindAll"></button>
        </div>
        <div class="dr-list da-scroll" id="drList"></div>
      </div>`;
    drTip = body.querySelector("#drTip");
    body.querySelectorAll("[data-urg]").forEach(b => b.onclick = () => { DR.urg = DR.urg === b.dataset.urg ? "all" : b.dataset.urg; sound("tap"); renderRadarTab(); });
    body.querySelectorAll("[data-type]").forEach(b => b.onclick = () => { DR.type = b.dataset.type; sound("tap"); renderRadarTab(); });
    const q = body.querySelector("#drQ");
    q.oninput = () => { DR.q = q.value; renderDrList(); };
    body.querySelector("#drRemindAll").onclick = () => {
      const allOn = DR.filtered.length > 0 && DR.filtered.every(i => remOn(i.key));
      if (allOn) disableMany(DR.filtered); else remindMany(DR.filtered);
    };
    const screen = body.querySelector("#drScreen");
    screen.addEventListener("mousemove", e => {
      const g = e.target.closest(".dr-blip");
      if (!g) { drTip.classList.remove("on"); return; }
      const it = DR.items.find(x => x.key === g.dataset.key);
      if (!it) return;
      drTip.innerHTML = `<b>${esc(it.student.name)}</b> · ${esc(it.student.group || "")}<br>${esc(typeLabel(it.type))} — ${esc(fmtD(it.date))}<br>${esc(urgLabel(it.urg))} · ${esc(daysChipTxt(it.days))}${remOn(it.key) ? "<br>🔔 " + esc(tr("уведомление включено", "eslatma yoniq")) : ""}`;
      const r = screen.getBoundingClientRect();
      let x = e.clientX - r.left + 14, y = e.clientY - r.top + 12;
      drTip.classList.add("on");
      const tw = drTip.offsetWidth, th = drTip.offsetHeight;
      if (x + tw > r.width - 8) x = e.clientX - r.left - tw - 12;
      if (y + th > r.height - 8) y = e.clientY - r.top - th - 10;
      drTip.style.left = x + "px"; drTip.style.top = y + "px";
    });
    screen.addEventListener("mouseleave", () => drTip.classList.remove("on"));
    screen.addEventListener("click", e => {
      const g = e.target.closest(".dr-blip"); if (!g) return;
      const row = drRoot.querySelector(`.dr-row[data-key="${g.dataset.key}"]`);
      if (row) { row.scrollIntoView({ behavior: reduce() ? "auto" : "smooth", block: "center" }); row.classList.remove("flash"); void row.offsetWidth; row.classList.add("flash"); sound("tap"); }
      else { DR.urg = "all"; DR.q = ""; renderRadarTab(); setTimeout(() => { const r2 = drRoot.querySelector(`.dr-row[data-key="${g.dataset.key}"]`); if (r2) { r2.scrollIntoView({ block: "center" }); r2.classList.add("flash"); } }, 60); }
    });
    renderDrList();
  }

  function renderDrList() {
    drFilter();
    const list = drRoot.querySelector("#drList"); if (!list) return;
    if (!DR.filtered.length) {
      list.innerHTML = `<div class="dr-empty"><div class="ic">${IC.check}</div><h4>${esc(tr("В этой зоне чисто", "Bu zonada hammasi joyida"))}</h4><p>${esc(tr("Документов с таким сроком не найдено. Радар продолжает сканирование.", "Bunday muddatli hujjatlar topilmadi. Radar kuzatuvda davom etadi."))}</p></div>`;
      updateBulkBtn(); return;
    }
    list.innerHTML = DR.filtered.map((it, i) => drRowHtml(it, i)).join("");
    list.querySelectorAll("[data-open]").forEach(b => b.onclick = () => {
      closeRadar();
      try { if (typeof switchTab === "function") switchTab("students"); setTimeout(() => { if (typeof openStudentModal === "function") openStudentModal(b.dataset.open); }, 280); } catch (_) {}
    });
    list.querySelectorAll("[data-remind]").forEach(b => b.onclick = () => {
      const key = b.dataset.remind;
      const it = DR.items.find(x => x.key === key); if (!it) return;
      if (remOn(key)) disableMany([it]); else remindMany([it]);
    });
    updateBulkBtn();
  }

  /* ---------------- contracts tab ---------------- */
  function renderContractsTab() {
    const body = drRoot.querySelector(".da-body");
    const cs = contractStats();
    const rows = scopedStudents().filter(isContract).map(s => {
      const p = payOf(s.id), total = contractTotal(s), paid = Math.min(total, Number(p.paid) || 0);
      const d = p.dueDate ? daysUntil(p.dueDate) : null;
      const done = paid >= total;
      const status = done ? "ok" : (d !== null && d < 0 ? "late" : "part");
      const stTxt = done ? tr("Оплачен", "Tölangan") : status === "late" ? tr("Просрочка платежа", "Tölov keçikkan") : tr("Остаток", "Qoldiq");
      return `<div class="ct-row" data-sid="${esc(s.id)}">
        <div class="ct-row-top">
          <span class="dr-av">${s.photo ? `<img src="${esc(s.photo)}" alt="" loading="lazy">` : esc(initials(s.name))}</span>
          <span class="dr-info"><span class="dr-name">${esc(s.name)}</span><span class="dr-meta"><span>${esc(s.group || "—")}</span><span>${esc(uname(s.tutorId))}</span></span></span>
          <span class="ct-status ${status}">${esc(stTxt)}</span>
          <span class="dr-acts">
            <button type="button" class="dr-act" data-ctopen="${esc(s.id)}" title="${esc(tr("Карточка", "Karta"))}">${IC.open}</button>
            ${done ? "" : `<button type="button" class="dr-act" data-ctpaid="${esc(s.id)}" title="${esc(tr("Отметить оплаченным", "Tölangan deb belgilaş"))}">${IC.check}</button>
            ${bellBtn("data-ctrem", s.id + ":c")}`}
          </span>
        </div>
        <div class="ct-fields">
          <span class="ct-f"><span class="ap-lbl">${esc(tr("Сумма контракта", "Kontrakt summasi"))}</span><span class="da-inp" style="display:flex;align-items:center;font-weight:800">${money(total)} ${tr("сум", "söm")}</span></span>
          <span class="ct-f"><span class="ap-lbl">${esc(tr("Оплачено", "Tölangan"))}</span><input class="da-inp" type="number" min="0" step="100000" data-ctpaidinp="${esc(s.id)}" value="${paid}"></span>
          <span class="ct-f"><span class="ap-lbl">${esc(tr("Срок платежа", "Tölov muddati"))}</span><input class="da-inp" type="date" data-ctdue="${esc(s.id)}" value="${esc(p.dueDate || "")}"></span>
          <span class="ct-f"><span class="ap-lbl">${esc(tr("Остаток", "Qoldiq"))}</span><span class="da-inp" style="display:flex;align-items:center;font-weight:800;color:${done ? "#059669" : "#b45309"}">${money(total - paid)} ${tr("сум", "söm")}</span></span>
        </div>
        <div class="ct-mini"><i style="width:${total ? Math.round(paid / total * 100) : 0}%"></i></div>
      </div>`;
    }).join("");
    body.innerHTML = `<div class="dr-contracts">
      <div class="ct-summary">
        <div class="ct-sum-top">
          <span><span class="ct-lbl">${esc(tr("Всего по контрактам", "Kontraktlar böyiça jami"))}</span><div class="ct-big">${money(cs.total)} <small>${tr("сум", "söm")}</small></div></span>
          <span><span class="ct-lbl">${esc(tr("Оплачено", "Tölangan"))}</span><div class="ct-big" style="color:#059669">${money(cs.paid)}</div></span>
          <span><span class="ct-lbl">${esc(tr("Остаток", "Qoldiq"))}</span><div class="ct-big" style="color:#b45309">${money(cs.debt)}</div></span>
          <span><span class="ct-lbl">${esc(tr("Просрочек платежа", "Keçikkan tölovlar"))}</span><div class="ct-big" style="color:${cs.over ? "#dc2626" : "#059669"}">${cs.over}</div></span>
          <span style="margin-left:auto"><span class="ct-lbl">${esc(tr("Студентов-контрактников", "Kontrakt talabalar"))}</span><div class="ct-big">${cs.n}</div></span>
        </div>
        <div class="ct-bar"><i style="width:${cs.pct}%"></i></div>
      </div>
      <div class="dr-list da-scroll" style="padding-top:12px">${rows || `<div class="dr-empty"><div class="ic">${IC.card}</div><h4>${esc(tr("Контрактников нет", "Kontrakt talabalar yöq"))}</h4><p>${esc(tr("Как только появятся студенты с суммой контракта — они будут здесь.", "Kontrakt summasi bölgan talabalar paydo bölişi bilan şu yerda körinadi."))}</p></div>`}</div>
    </div>`;
    body.querySelectorAll("[data-ctpaidinp]").forEach(inp => inp.onchange = () => {
      const p = payOf(inp.dataset.ctpaidinp); p.paid = Math.max(0, Number(inp.value) || 0); saveAll(); sound("save"); DR.items = docItems(); renderContractsTab(); refreshStrip();
    });
    body.querySelectorAll("[data-ctdue]").forEach(inp => inp.onchange = () => {
      const p = payOf(inp.dataset.ctdue); p.dueDate = inp.value || ""; saveAll(); sound("save"); DR.items = docItems(); renderContractsTab(); refreshStrip();
    });
    body.querySelectorAll("[data-ctpaid]").forEach(b => b.onclick = () => {
      const s = allStudents().find(x => x.id === b.dataset.ctpaid); if (!s) return;
      payOf(s.id).paid = contractTotal(s);
      delete REM[s.id + ":c"]; saveRem();
      saveAll(); sound("save"); toast(tr("Контракт отмечен оплаченным", "Kontrakt tölangan deb belgilandi"));
      DR.items = docItems(); renderContractsTab(); refreshStrip();
    });
    body.querySelectorAll("[data-ctopen]").forEach(b => b.onclick = () => {
      closeRadar(); try { if (typeof switchTab === "function") switchTab("students"); setTimeout(() => { if (typeof openStudentModal === "function") openStudentModal(b.dataset.ctopen); }, 280); } catch (_) {}
    });
    body.querySelectorAll("[data-ctrem]").forEach(b => b.onclick = () => {
      const key = b.dataset.ctrem;
      const it = docItems().find(x => x.key === key);
      if (!it) { toast(tr("Контракт уже оплачен", "Kontrakt allaqachon tölangan")); return; }
      if (remOn(key)) disableMany([it]); else remindMany([it]);
    });
  }

  /* ---------------- reminders ---------------- */
  function daysRu(d) { return d === null ? "срок не задан" : d < 0 ? `просрочено ${Math.abs(d)} дн.` : d === 0 ? "сегодня" : `осталось ${d} дн.`; }
  function daysOz(d) { return d === null ? "muddat belgilanmagan" : d < 0 ? `${Math.abs(d)} kun ötgan` : d === 0 ? "bugun" : `${d} kun qoldi`; }

  async function remindMany(items) {
    if (!items || !items.length) { toast(tr("Нечего напоминать — список пуст", "Eslatma yöq — röyxat boş")); return; }
    const u = me(); if (!u) return;
    const byTutor = new Map();
    items.forEach(it => { const tid = it.student.tutorId || u.id; if (!byTutor.has(tid)) byTutor.set(tid, []); byTutor.get(tid).push(it); });
    const s = st(); if (!Array.isArray(s.tasks)) s.tasks = [];
    let sent = 0, tasks = 0;
    for (const [tid, list] of byTutor) {
      list.sort((a, b) => (a.days ?? 999) - (b.days ?? 999));
      const nearest = list.find(i => i.date);
      const linesRu = list.map(i => `• ${i.student.name} (${i.student.group || "—"}) — ${typeLabelRu(i.type)}: ${fmtD(i.date)} (${daysRu(i.days)})`);
      const linesOz = list.map(i => `• ${i.student.name} (${i.student.group || "—"}) — ${typeLabelOz(i.type)}: ${fmtD(i.date)} (${daysOz(i.days)})`);
            const title = tr(`Документ-радар: проверить сроки (${list.length})`, `Hujjat radari: muddatlarni tekşiriş (${list.length})`);
      const sigKeys = list.map(i => i.key).sort().join("|");
      const existing = s.tasks.find(x => x && x.origin === "doc-radar" && x.status === "active" &&
        String(x.assignees && x.assignees[0] || "") === String(tid) && x.docRadarKeys === sigKeys);
      if (existing) {
        existing.title = title;
        existing.deadline = nearest ? String(nearest.date).slice(0, 10) : "";
        existing.items = list.map(i => ({ id: uid("i"), text: `${i.student.name} — ${typeLabel(i.type)} ${tr("до", "gacha")} ${fmtD(i.date)}`, done: false }));
        existing.updatedAt = Date.now();
      } else {
        s.tasks.unshift({
          id: "task_docradar_" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5),
          title, authorId: u.id, assignees: [tid], deadline: nearest ? String(nearest.date).slice(0, 10) : "",
          status: "active", origin: "doc-radar", system: true, docRadarKeys: sigKeys, createdAt: Date.now(),
          items: list.map(i => ({ id: uid("i"), text: `${i.student.name} — ${typeLabel(i.type)} ${tr("до", "gacha")} ${fmtD(i.date)}`, done: false }))
        });
        tasks++;
      }
      const textRu = `🛂 Документ-радар\n${title}\n\n${linesRu.join("\n")}\n\nЗадача создана в портале: mytutors.uz`;
      const textOz = `🛂 Hujjat radari\n${title}\n\n${linesOz.join("\n")}\n\nVazifa portalda yaratildi: mytutors.uz`;
      if (await botNotify(tid, textRu, textOz)) sent++;
    }
    items.forEach(it => { REM[it.key] = { ts: Date.now(), tutorId: it.student.tutorId || u.id }; });
    saveRem(); saveAll();
    auditPush("doc_radar_remind", { items: items.length, tutors: byTutor.size });
    sound("save");
    toast(tr(`Уведомления включены · задач: ${tasks} · Telegram: ${sent}`, `Eslatmalar yondi · vazifalar: ${tasks} · Telegram: ${sent}`));
    refreshAfterRem();
  }
  function disableMany(items) {
    if (!items || !items.length) return;
    items.forEach(it => { delete REM[it.key]; });
    saveRem(); sound("tap");
    toast(tr(`Уведомления выключены: ${items.length}`, `Eslatmalar öçirildi: ${items.length}`));
    refreshAfterRem();
  }
  function refreshAfterRem() {
    if (!drRoot || drRoot.classList.contains("off")) { refreshStrip(); return; }
    if (DR.tab === "contracts") renderContractsTab();
    else { renderDrList(); }
    refreshStrip();
  }

  /* ---------------- digest ---------------- */
  function digestText(lang) {
    const oz = lang === "oz";
    const c = counts(), cs = contractStats();
    const top = radarItems().sort((a, b) => (a.days ?? 999) - (b.days ?? 999)).slice(0, 5);
    const L = [];
    L.push(oz ? "🛂 Hujjat radari — haftalik xulosa" : "🛂 Документ-радар — недельная сводка");
    L.push("");
    L.push(oz ? `🔴 Muddati ötgan: ${c.over}` : `🔴 Просрочено: ${c.over}`);
    L.push(`🟠 ≤30: ${c.d30}   🟡 ≤60: ${c.d60}   🔵 ≤90: ${c.d90}`);
    L.push(oz ? `💳 Kontrakt qoldiği: ${money(cs.debt)} söm · keçikkan tölovlar: ${cs.over}` : `💳 Остаток по контрактам: ${money(cs.debt)} сум · просрочек платежа: ${cs.over}`);
    if (top.length) {
      L.push("");
      L.push(oz ? "Eng yaqin muddatlar:" : "Ближайшие сроки:");
      top.forEach(i => L.push(`• ${i.student.name} — ${oz ? typeLabelOz(i.type) : typeLabelRu(i.type)}: ${fmtD(i.date)} (${oz ? daysOz(i.days) : daysRu(i.days)})`));
    }
    L.push("");
    L.push(oz ? "Batafsil: mytutors.uz → Hujjat radari" : "Подробнее: mytutors.uz → Документ-радар");
    return L.join("\n");
  }
  async function sendDigest(manual) {
    const u = me(); if (!u) return;
    const ok = await botNotify(u.id, digestText("ru"), digestText("oz"));
    try { localStorage.setItem(DIGEST_KEY, String(Date.now())); } catch (_) {}
    if (manual) { sound("send"); toast(ok ? tr("Дайджест отправлен в Telegram", "Dayjest Telegramga yuborildi") : tr("Telegram не привязан — дайджест не отправлен", "Telegram ulanmagan — dayjest yuborilmadi")); }
  }
  function scheduleDigest() {
    setTimeout(async () => {
      if (document.hidden || !me()) return;
      let last = 0; try { last = Number(localStorage.getItem(DIGEST_KEY)) || 0; } catch (_) {}
      if (Date.now() - last > 7 * 86400000) { const c = counts(); if (c.over + c.d30 + c.d60 + c.d90 > 0 || contractStats().over > 0) await sendDigest(false); }
    }, 12000);
  }

  /* ---------------- radar shell ---------------- */
  function openRadar() {
    const u = me(); if (!u) return;
    ensureStyles();
    if (!drRoot) {
      drRoot = document.createElement("div");
      drRoot.id = DR_ID; drRoot.className = "modal-backdrop off";
      drRoot.setAttribute("role", "dialog"); drRoot.setAttribute("aria-modal", "true");
      drRoot.addEventListener("click", e => { if (e.target === drRoot) closeRadar(); });
      document.body.appendChild(drRoot);
    }
    DR.items = docItems();
    drRoot.innerHTML = `<div class="da-shell">
      <div class="da-head">
        <span class="da-logo">${IC.radar}</span>
        <div style="min-width:0"><div class="da-h1">${esc(tr("Документ-радар", "Hujjat radari"))}</div><div class="da-h2">${esc(tr("Сроки паспортов, загранпаспортов и платежей — на одном экране", "Pasport, xorijga çiqiş va tölov muddatlari — bitta ekranda"))}</div></div>
        <div class="da-hstat">
          <button type="button" class="da-btn" id="drDigest">${IC.send}<span class="lbl">${esc(tr("Дайджест в Telegram", "Telegram dayjest"))}</span></button>
          <button type="button" class="da-btn icon" id="drRefresh" title="${esc(tr("Обновить", "Yangilaş"))}">${IC.reset}</button>
          <button type="button" class="da-x" id="drClose" aria-label="${esc(tr("Закрыть", "Yopiş"))}">${IC.close}</button>
        </div>
      </div>
      <div class="da-tabs">
        <button type="button" class="da-tab ${DR.tab === "radar" ? "on" : ""}" data-drtab="radar">${IC.radar}${esc(tr("Радар сроков", "Muddatlar radari"))}</button>
        <button type="button" class="da-tab ${DR.tab === "contracts" ? "on" : ""}" data-drtab="contracts">${IC.card}${esc(tr("Контракты", "Kontraktlar"))}</button>
      </div>
      <div class="da-body"></div>
    </div>`;
    drRoot.classList.remove("off");
    requestAnimationFrame(() => drRoot.classList.add("on"));
    drRoot.querySelector("#drClose").onclick = closeRadar;
    drRoot.querySelector("#drRefresh").onclick = () => { DR.items = docItems(); renderDrTab(); sound("tap"); };
    drRoot.querySelector("#drDigest").onclick = () => sendDigest(true);
    drRoot.querySelectorAll("[data-drtab]").forEach(b => b.onclick = () => { DR.tab = b.dataset.drtab; drRoot.querySelectorAll("[data-drtab]").forEach(x => x.classList.toggle("on", x === b)); sound("tap"); renderDrTab(); });
    drRoot.querySelectorAll(".da-scroll").forEach(sc => sc.addEventListener("scroll", closeSelects, { passive: true }));
    renderDrTab();
    sound("tap");
    setTimeout(() => { const c = drRoot.querySelector("#drClose"); if (c) c.focus({ preventScroll: true }); }, 80);
  }
  function renderDrTab() { if (DR.tab === "contracts") renderContractsTab(); else renderRadarTab(); }
  function closeRadar() {
    if (!drRoot || drRoot.classList.contains("off")) return;
    closeSelects();
    drRoot.classList.remove("on"); sound("tap");
    setTimeout(() => { drRoot.classList.add("off"); drRoot.innerHTML = ""; }, reduce() ? 0 : 240);
  }

  /* ================================================================ *
   * AUDIT PACKAGE
   * ================================================================ */
  const AP = { building: false, cancel: false };
  let apRoot = null, apPresetSel = null, apScopeSel = null, apTutorSel = null;

  function apDefaults() {
    const to = new Date(), from = new Date(); from.setDate(from.getDate() - 29);
    return { preset: "30", from: isoD(from), to: isoD(to), scope: isAdmin() ? "all" : "my", tutor: "", registry: true, dorm: true, rent: true, journal: true, photos: true, kpi: false, psych: false, mask: true, responsible: (me() || {}).name || "", org: tr("SRIUTCH • Самарканд", "SRIUTCH • Samarqand") };
  }
  let apCfg = apDefaults();

  function entryDate(e) { return String((e && (e.date || e.createdAt)) || "").slice(0, 10); }
  function entryText(e) { return String((e && (e.note || e.text || e.comment || e.summary || e.message)) || "").trim(); }
  function entryPhotos(e) {
    const out = [];
    if (Array.isArray(e && e.photos)) e.photos.forEach(p => { const u = typeof p === "string" ? p : (p && p.url); if (u && /^https?:/.test(u)) out.push(u); });
    ["photo", "image", "photoUrl"].forEach(k => { if (e && e[k] && /^https?:/.test(String(e[k]))) out.push(String(e[k])); });
    return out;
  }
  function inPeriod(dateStr) { const d = String(dateStr || "").slice(0, 10); return d && d >= apCfg.from && d <= apCfg.to; }
  function apStudents() {
    const u = me(); let list = allStudents();
    if (apCfg.scope === "my" && u) list = list.filter(s => s.tutorId === u.id);
    else if (apCfg.scope === "tutor" && apCfg.tutor) list = list.filter(s => s.tutorId === apCfg.tutor);
    else if (!isAdmin()) list = scopedStudents();
    return list;
  }
  function gather() {
    const students = apStudents();
    const ids = new Set(students.map(s => s.id));
    const s = st();
    const dorm = [], rent = [], journal = [], photoUrls = new Set();
    (Array.isArray(s.dormLogs) ? s.dormLogs : []).forEach(rec => {
      (rec.entries || []).forEach(e => {
        if (!inPeriod(entryDate(e))) return;
        dorm.push({ room: rec.room || "—", date: entryDate(e), author: uname(e.authorId), text: entryText(e), photos: entryPhotos(e) });
        entryPhotos(e).forEach(u => photoUrls.add(u));
      });
    });
    (Array.isArray(s.rentLogs) ? s.rentLogs : []).forEach(rec => {
      const res = Array.isArray(rec.residents) ? rec.residents : [];
      const mine = apCfg.scope === "all" || res.some(r => r && ids.has(r.id));
      if (!mine) return;
      (rec.entries || []).forEach(e => {
        if (!inPeriod(entryDate(e))) return;
        rent.push({ address: rec.address || "—", residents: res.map(r => r && r.name).filter(Boolean).join(", "), date: entryDate(e), author: uname(e.authorId), text: entryText(e), photos: entryPhotos(e) });
        entryPhotos(e).forEach(u => photoUrls.add(u));
      });
    });
    const jKeys = ["monitoring", "parentMeetings", "preventiveLogs"];
    if (apCfg.psych) jKeys.push("psychLogs");
    ["sportLogs", "dormPedagogueLogs", "womensCouncilLogs"].forEach(k => jKeys.push(k));
    jKeys.forEach(k => (Array.isArray(s[k]) ? s[k] : []).forEach(rec => {
      const sid = rec.studentId || "";
      if (apCfg.scope !== "all" && sid && !ids.has(sid)) return;
      (rec.entries || (rec.date ? [rec] : [])).forEach(e => {
        if (!inPeriod(entryDate(e))) return;
        const stName = sid ? (allStudents().find(x => x.id === sid) || {}).name || "" : (rec.studentName || "");
        journal.push({ kind: k, date: entryDate(e), author: uname(e.authorId || rec.authorId), student: stName, text: entryText(e) || String(rec.topic || rec.category || "") });
      });
    }));
    dorm.sort((a, b) => a.date.localeCompare(b.date));
    rent.sort((a, b) => a.date.localeCompare(b.date));
    journal.sort((a, b) => a.date.localeCompare(b.date));
    return { students, dorm, rent, journal, photoUrls: [...photoUrls].slice(0, 150) };
  }
  function maskNum(v) { const s = String(v || ""); if (!apCfg.mask || s.length < 5) return s; return s.slice(0, 2) + "•".repeat(Math.max(3, s.length - 5)) + s.slice(-3); }
  const KIND_LABEL = {
    monitoring: ["Мониторинг", "Monitoring"], parentMeetings: ["Встреча с родителями", "Ota-ona uçraşuvi"],
    preventiveLogs: ["Профилактика", "Profilaktika"], psychLogs: ["Психологическая беседа", "Psixologik suhbat"],
    sportLogs: ["Спорт", "Sport"], dormPedagogueLogs: ["Педагог ТТЖ", "TTJ tarbiyaçisi"], womensCouncilLogs: ["Женский совет", "Xotin-qizlar kengashi"]
  };
  function kindLabel(k) { const m = KIND_LABEL[k]; return m ? tr(m[0], m[1]) : k; }

  function togBtn(key, label) {
    const on = !!apCfg[key];
    return `<button type="button" class="ap-tog ${on ? "on" : ""}" role="switch" aria-checked="${on}" data-ap-tog="${key}"><span class="sw"></span><span class="ap-tog-l">${esc(label)}</span></button>`;
  }

  function openAudit() {
    const u = me(); if (!u) return;
    ensureStyles();
    if (!apRoot) {
      apRoot = document.createElement("div");
      apRoot.id = AP_ID; apRoot.className = "modal-backdrop off";
      apRoot.setAttribute("role", "dialog"); apRoot.setAttribute("aria-modal", "true");
      apRoot.addEventListener("click", e => { if (e.target === apRoot && !AP.building) closeAudit(); });
      document.body.appendChild(apRoot);
    }
    const tutors = users().filter(x => x && /tutor|tyutor|тютор/i.test(String(x.role || "")));
    if (tutors.length && !apCfg.tutor) apCfg.tutor = tutors[0].id;
    apRoot.innerHTML = `<div class="da-shell">
      <div class="da-head">
        <span class="da-logo">${IC.box}</span>
        <div style="min-width:0"><div class="da-h1">${esc(tr("Пакет для проверки", "Tekşiruv paketi"))}</div><div class="da-h2">${esc(tr("Один клик — оглавление, реестр, акты, журнал и фото в ZIP или на печать", "Bir klik — mundarija, reyestr, dalolatnomalar, jurnal va foto ZIP yoki bosmaga"))}</div></div>
        <div class="da-hstat"><button type="button" class="da-x" id="apClose" aria-label="${esc(tr("Закрыть", "Yopiş"))}">${IC.close}</button></div>
      </div>
      <div class="ap-body">
        <div class="ap-controls da-scroll">
          <div><span class="ap-lbl">${esc(tr("Период", "Davr"))}</span><span id="apPresetSel"></span></div>
          <div class="ap-grid2">
            <div><span class="ap-lbl">${esc(tr("С даты", "Sanadan"))}</span><input class="da-inp" type="date" id="apFrom" value="${esc(apCfg.from)}"></div>
            <div><span class="ap-lbl">${esc(tr("По дату", "Sanagacha"))}</span><input class="da-inp" type="date" id="apTo" value="${esc(apCfg.to)}"></div>
          </div>
          <div><span class="ap-lbl">${esc(tr("Охват студентов", "Talabalar qamrovi"))}</span><span id="apScopeSel"></span></div>
          <div id="apTutorWrap" style="display:${apCfg.scope === "tutor" ? "" : "none"}"><span class="ap-lbl">${esc(tr("Тютор", "Tyutor"))}</span><span id="apTutorSel"></span></div>
          <div class="ap-sect"><div class="ap-sect-t">${esc(tr("Состав пакета", "Paket tarkibi"))}</div>
            ${togBtn("registry", tr("Реестр студентов (CSV)", "Talabalar reyestri (CSV)"))}
            ${togBtn("dorm", tr("Акты обходов ТТЖ", "TTJ obxod dalolatnomalari"))}
            ${togBtn("rent", tr("Акты проверки аренды", "Ijara tekşiruvi dalolatnomalari"))}
            ${togBtn("journal", tr("Журнал бесед и мониторинга", "Suhbat va monitoring jurnali"))}
            ${togBtn("photos", tr("Фото обходов (в ZIP)", "Obxod rasmlari (ZIPda)"))}
            ${togBtn("kpi", tr("Сводка активности тюторов", "Tyutorlar faolligi xulosasi"))}
          </div>
          <div class="ap-sect"><div class="ap-sect-t">${esc(tr("Конфиденциальность", "Maxfiylik"))}</div>
            ${togBtn("mask", tr("Маскировать номера документов", "Hujjat raqamlarini niqoblaş"))}
            ${togBtn("psych", tr("Включить психологические записи", "Psixologik yozuvlarni qöşiş"))}
          </div>
          <div><span class="ap-lbl">${esc(tr("Ответственный (подпись)", "Mas’ul (imzo)"))}</span><input class="da-inp" id="apResp" value="${esc(apCfg.responsible)}"></div>
          <div><span class="ap-lbl">${esc(tr("Организация", "Tashkilot"))}</span><input class="da-inp" id="apOrg" value="${esc(apCfg.org)}"></div>
        </div>
        <div class="ap-preview">
          <div class="ap-prev-head" id="apCounts"></div>
          <div class="ap-toc da-scroll" id="apToc"></div>
          <div class="ap-progress" id="apProg"><div class="ap-pbar"><i id="apPFill"></i></div><div class="ap-plabel"><span id="apPLabel"></span><button type="button" class="ap-cancel" id="apCancel">${esc(tr("Отменить", "Bekor qiliş"))}</button></div></div>
          <div class="ap-foot">
            <button type="button" class="da-btn" id="apReset">${IC.reset}<span>${esc(tr("Сбросить", "Tozalaş"))}</span></button>
            <span style="flex:1"></span>
            <button type="button" class="da-btn" id="apPrint">${IC.print}<span>${esc(tr("Печать / PDF", "Bosma / PDF"))}</span></button>
            <button type="button" class="da-btn pri" id="apBuild">${IC.zip}<span>${esc(tr("Собрать ZIP", "ZIP yiğiş"))}</span></button>
          </div>
        </div>
      </div>
    </div>`;
    apRoot.classList.remove("off");
    requestAnimationFrame(() => apRoot.classList.add("on"));
    const $ = id => apRoot.querySelector("#" + id);
    $("apClose").onclick = () => { if (!AP.building) closeAudit(); };

    apPresetSel = daSelect($("apPresetSel"), [
      { v: "7", l: tr("Последние 7 дней", "Sönggi 7 kun") },
      { v: "30", l: tr("Последние 30 дней", "Sönggi 30 kun") },
      { v: "90", l: tr("Последние 90 дней", "Sönggi 90 kun") },
      { v: "180", l: tr("Семестр (180 дней)", "Semestr (180 kun)") },
      { v: "custom", l: tr("Произвольный период", "Ixtiyoriy davr") }
    ], apCfg.preset, v => {
      apCfg.preset = v;
      if (v !== "custom") {
        const to = new Date(), from = new Date(); from.setDate(from.getDate() - (Number(v) - 1));
        apCfg.from = isoD(from); apCfg.to = isoD(to);
        $("apFrom").value = apCfg.from; $("apTo").value = apCfg.to;
      }
      renderApPreview();
    });
    apScopeSel = daSelect($("apScopeSel"), [
      { v: "all", l: tr("Все студенты", "Barça talabalar") },
      { v: "my", l: tr("Мои студенты", "Mening talabalarim") },
      { v: "tutor", l: tr("Конкретный тютор", "Aniq tyutor") }
    ], apCfg.scope, v => {
      apCfg.scope = v;
      $("apTutorWrap").style.display = v === "tutor" ? "" : "none";
      renderApPreview();
    });
    apTutorSel = daSelect($("apTutorSel"), tutors.map(t => ({ v: t.id, l: t.name })), apCfg.tutor, v => { apCfg.tutor = v; renderApPreview(); }, tr("Тюторов нет", "Tyutorlar yöq"));

    ["apFrom", "apTo"].forEach(id => $(id).onchange = () => {
      apCfg.from = $("apFrom").value || apCfg.from;
      apCfg.to = $("apTo").value || apCfg.to;
      apCfg.preset = "custom"; apPresetSel.set("custom");
      renderApPreview();
    });
    apRoot.querySelectorAll("[data-ap-tog]").forEach(b => b.onclick = () => {
      const k = b.dataset.apTog;
      apCfg[k] = !apCfg[k];
      b.classList.toggle("on", apCfg[k]);
      b.setAttribute("aria-checked", String(apCfg[k]));
      sound("tap"); renderApPreview();
    });
    ["apResp", "apOrg"].forEach(id => $(id).oninput = () => { apCfg.responsible = $("apResp").value; apCfg.org = $("apOrg").value; renderApPreview(); });
    $("apReset").onclick = () => { apCfg = apDefaults(); closeAudit(); setTimeout(openAudit, reduce() ? 0 : 250); sound("tap"); };
    $("apPrint").onclick = printPackage;
    $("apBuild").onclick = buildZip;
    $("apCancel").onclick = () => { AP.cancel = true; };
    apRoot.querySelectorAll(".da-scroll").forEach(sc => sc.addEventListener("scroll", closeSelects, { passive: true }));
    renderApPreview();
    sound("tap");
    setTimeout(() => { const c = $("apClose"); if (c) c.focus({ preventScroll: true }); }, 80);
  }
  function closeAudit() {
    if (!apRoot || apRoot.classList.contains("off")) return;
    closeSelects();
    apRoot.classList.remove("on"); sound("tap");
    setTimeout(() => { apRoot.classList.add("off"); apRoot.innerHTML = ""; }, reduce() ? 0 : 240);
  }
  function renderApPreview() {
    if (!apRoot || apRoot.classList.contains("off")) return;
    const g = gather();
    const acts = (apCfg.dorm ? g.dorm.length : 0) + (apCfg.rent ? g.rent.length : 0);
    const chips = apRoot.querySelector("#apCounts");
    if (!chips) return;
    chips.innerHTML = `
      <span class="ap-count">${esc(tr("Студенты", "Talabalar"))}: ${g.students.length}</span>
      <span class="ap-count">${esc(tr("Акты", "Dalolatnomalar"))}: ${acts}</span>
      <span class="ap-count">${esc(tr("Записи журнала", "Jurnal yozuvlari"))}: ${apCfg.journal ? g.journal.length : 0}</span>
      <span class="ap-count">${esc(tr("Фото", "Foto"))}: ${apCfg.photos ? g.photoUrls.length : 0}</span>
      <span style="font-size:11px;font-weight:700;color:var(--ink2)">${esc(fmtD(apCfg.from))} — ${esc(fmtD(apCfg.to))}</span>`;
    const rows = []; let n = 0;
    const row = (on, title, cnt) => { n++; rows.push(`<div class="ap-toc-row ${on ? "" : "off"}"><span class="n">${String(n).padStart(2, "0")}</span><span class="t">${esc(title)}</span><span class="c">${cnt}</span></div>`); };
    row(true, tr("Титульный лист и оглавление", "Titul varaq va mundarija"), "index.html");
    row(apCfg.registry, tr("Реестр студентов", "Talabalar reyestri"), g.students.length + " → CSV");
    row(apCfg.dorm, tr("Акты обходов ТТЖ", "TTJ obxod dalolatnomalari"), g.dorm.length + " → .doc");
    row(apCfg.rent, tr("Акты проверки аренды", "Ijara tekşiruvi dalolatnomalari"), g.rent.length + " → .doc");
    row(apCfg.journal, tr("Журнал бесед и мониторинга", "Suhbat va monitoring jurnali"), g.journal.length + " → .doc");
    row(apCfg.kpi, tr("Сводка активности тюторов", "Tyutorlar faolligi xulosasi"), "summary.doc");
    row(apCfg.photos, tr("Фотографии обходов", "Obxod fotosuratlari"), g.photoUrls.length + " → photos/");
    row(true, tr("Манифест пакета", "Paket manifesti"), "manifest.json");
    apRoot.querySelector("#apToc").innerHTML = `<div class="ap-toc-card">
      <div class="ap-toc-title"><span class="ap-stamp">MY<br>TUTORS</span>
        <div style="min-width:0"><div style="font-size:13.5px;font-weight:800">${esc(tr("Пакет документов для проверки", "Tekşiruv uçun hujjatlar paketi"))}</div>
        <div style="font-size:11px;font-weight:600;color:var(--ink2)">${esc(apCfg.org)} · ${esc(tr("Ответственный", "Mas’ul"))}: ${esc(apCfg.responsible || "—")}</div></div>
      </div>
      <div class="ap-toc-rows">${rows.join("")}</div>
    </div>
    <div style="margin-top:10px;font-size:11px;font-weight:600;color:var(--ink2);line-height:1.5">${esc(tr("Нумерация актов сквозная: MT-ГОД-001… Фото включаются файлами; в актах — ссылки на файлы. «Печать / PDF» открывает системный диалог — выберите «Сохранить как PDF».", "Dalolatnomalar raqamlanishi: MT-YIL-001… Foto fayllar sifatida qöşiladi; dalolatnomalarda — fayl havolalari. «Bosma / PDF» tizim dialogini oçadi — «PDF sifatida saqlaş»ni tanlang."))}</div>`;
  }
  function setProgress(pct, label) {
    const wrap = apRoot && apRoot.querySelector("#apProg"); if (!wrap) return;
    wrap.classList.add("on");
    wrap.querySelector("#apPFill").style.width = Math.round(pct) + "%";
    wrap.querySelector("#apPLabel").textContent = label;
  }
  function hideProgress() { const w = apRoot && apRoot.querySelector("#apProg"); if (w) w.classList.remove("on"); }

  /* ---------------- documents ---------------- */
  function csvEsc(v) { return '"' + String(v ?? "").replace(/"/g, '""') + '"'; }
  function registryCsv(students) {
    const head = ["№", "Ф.И.О.", "Группа", "Курс", "Тютор", "Проживание", "Комната/Адрес", "Телефон", "Паспорт", "Срок паспорта", "Загранпаспорт", "Срок загранп.", "Контракт (сум)", "Оплачено (сум)"];
    const lines = [head.map(csvEsc).join(";")];
    students.forEach((s, i) => {
      const p = payOf(s.id);
      lines.push([i + 1, s.name, s.group || "", s.course || "", uname(s.tutorId),
        s.housingType === "dorm" ? "ТТЖ" : s.housingType === "rent" ? "Аренда" : s.housingType === "relatives" ? "Родственники" : "Свой дом",
        s.housingType === "dorm" ? (s.room || "") : (s.address || s.homeAddress || ""),
        s.phone || "", maskNum(s.passport), fmtD(s.passportExpiry), maskNum(s.foreignPassport), fmtD(s.foreignPassportExpiry),
        isContract(s) ? contractTotal(s) : "", isContract(s) ? (Number(p.paid) || 0) : ""].map(csvEsc).join(";"));
    });
    return "\uFEFF" + lines.join("\r\n");
  }
  function docShell(title, bodyHtml) {
    return `<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word"><head><meta charset="utf-8"><title>${esc(title)}</title>
<style>@page{size:A4;margin:2cm}body{font-family:'Times New Roman',serif;font-size:12pt;color:#111}h1{font-size:15pt;text-align:center;margin:6pt 0 14pt}h2{font-size:13pt;margin:14pt 0 6pt}table{border-collapse:collapse;width:100%;font-size:11pt}td,th{border:1px solid #444;padding:4pt 6pt;vertical-align:top}.sig{margin-top:28pt}.sig td{border:none;padding-top:26pt}.org{text-align:center;font-size:10.5pt;color:#333;margin-bottom:4pt}.num{text-align:center;font-size:10.5pt;color:#555}</style>
</head><body>${bodyHtml}</body></html>`;
  }
  function actBody(num, title, fields, text, photos) {
    const rows = fields.map(f => `<tr><td style="width:38%"><b>${esc(f[0])}</b></td><td>${esc(f[1])}</td></tr>`).join("");
    const ph = photos.length ? `<p><b>${esc(tr("Фотоматериалы", "Fotomateriallar"))}:</b> ${photos.map((p, i) => `photos/${esc(photoName(p, i))}`).join("; ")}</p>` : "";
    return `<div class="org">${esc(apCfg.org)} · MyTutors</div><div class="num">${esc(num)}</div><h1>${esc(title)}</h1>
<table>${rows}</table>
<h2>${esc(tr("Результат проверки", "Tekşiruv natijasi"))}</h2><p style="white-space:pre-wrap">${esc(text || tr("Замечаний нет.", "E’tirozlar yöq."))}</p>${ph}
<table class="sig"><tr><td>${esc(tr("Проверку провёл", "Tekşiruvni ötkazdi"))}: ____________________<br>${esc(apCfg.responsible || "")}</td><td style="text-align:right">${esc(tr("Дата", "Sana"))}: ${esc(fmtD(new Date().toISOString()))}</td></tr></table>`;
  }
  function photoName(url, i) {
    const m = String(url).match(/\/([^\/?#]+)(?:\?|#|$)/);
    let n = m ? decodeURIComponent(m[1]) : `photo_${i + 1}.jpg`;
    n = n.replace(/[^\w.\-]+/g, "_");
    if (!/\.(jpe?g|png|webp|gif)$/i.test(n)) n += ".jpg";
    return String(i + 1).padStart(3, "0") + "_" + n.slice(-60);
  }
  function journalDoc(journal) {
    const rows = journal.map((j, i) => `<tr><td>${i + 1}</td><td>${esc(fmtD(j.date))}</td><td>${esc(kindLabel(j.kind))}</td><td>${esc(j.student || "—")}</td><td>${esc(j.author)}</td><td style="white-space:pre-wrap">${esc(j.text)}</td></tr>`).join("");
    return docShell(tr("Журнал", "Jurnal"), `<div class="org">${esc(apCfg.org)} · MyTutors</div><h1>${esc(tr("Журнал бесед и мониторинга", "Suhbat va monitoring jurnali"))}</h1><p class="num">${esc(fmtD(apCfg.from))} — ${esc(fmtD(apCfg.to))}</p><table><tr><th>№</th><th>${esc(tr("Дата", "Sana"))}</th><th>${esc(tr("Тип", "Turi"))}</th><th>${esc(tr("Студент", "Talaba"))}</th><th>${esc(tr("Автор", "Muallif"))}</th><th>${esc(tr("Содержание", "Mazmuni"))}</th></tr>${rows}</table>`);
  }
  function kpiDoc(students) {
    const s = st();
    const tIds = [...new Set(students.map(x => x.tutorId).filter(Boolean))];
    const rows = tIds.map((tid, i) => {
      let visits = 0, entries = 0;
      ["dormLogs", "rentLogs"].forEach(k => (s[k] || []).forEach(r => (r.entries || []).forEach(e => { if (e.authorId === tid && inPeriod(entryDate(e))) visits++; })));
      ["monitoring", "parentMeetings", "preventiveLogs", "psychLogs"].forEach(k => (s[k] || []).forEach(r => (r.entries || []).forEach(e => { if (e.authorId === tid && inPeriod(entryDate(e))) entries++; })));
      const cnt = students.filter(x => x.tutorId === tid).length;
      return `<tr><td>${i + 1}</td><td>${esc(uname(tid))}</td><td>${cnt}</td><td>${visits}</td><td>${entries}</td></tr>`;
    }).join("");
    return docShell("Summary", `<div class="org">${esc(apCfg.org)} · MyTutors</div><h1>${esc(tr("Сводка активности тюторов", "Tyutorlar faolligi xulosasi"))}</h1><p class="num">${esc(fmtD(apCfg.from))} — ${esc(fmtD(apCfg.to))}</p><table><tr><th>№</th><th>${esc(tr("Тютор", "Tyutor"))}</th><th>${esc(tr("Студентов", "Talabalar"))}</th><th>${esc(tr("Обходов", "Obxodlar"))}</th><th>${esc(tr("Записей", "Yozuvlar"))}</th></tr>${rows}</table>`);
  }
  function indexHtml(g, actIndex) {
    const rows = actIndex.map(a => `<tr><td>${esc(a.num)}</td><td>${esc(a.title)}</td><td>${esc(fmtD(a.date))}</td><td><a href="${esc(a.file)}">${esc(a.file)}</a></td></tr>`).join("");
    return `<!DOCTYPE html><html lang="${isOz() ? "uz" : "ru"}"><head><meta charset="utf-8"><title>${esc(tr("Пакет для проверки", "Tekşiruv paketi"))}</title>
<style>body{font-family:system-ui,sans-serif;max-width:860px;margin:32px auto;padding:0 20px;color:#1e293b}h1{font-size:22px}table{border-collapse:collapse;width:100%;font-size:13px}td,th{border:1px solid #cbd5e1;padding:6px 9px;text-align:left}.meta{color:#475569;font-size:13px;line-height:1.7}.stamp{display:inline-block;border:2px solid #ff6b3d;color:#ff6b3d;border-radius:50%;width:74px;height:74px;line-height:74px;text-align:center;font-weight:800;transform:rotate(-8deg);font-size:11px}</style></head><body>
<span class="stamp">MYTUTORS</span><h1>${esc(tr("Пакет документов для проверки", "Tekşiruv uçun hujjatlar paketi"))}</h1>
<p class="meta"><b>${esc(apCfg.org)}</b><br>${esc(tr("Период", "Davr"))}: ${esc(fmtD(apCfg.from))} — ${esc(fmtD(apCfg.to))}<br>${esc(tr("Ответственный", "Mas’ul"))}: ${esc(apCfg.responsible || "—")}<br>${esc(tr("Сформировано", "Shakllantirildi"))}: ${esc(new Date().toLocaleString())}<br>${esc(tr("Студентов", "Talabalar"))}: ${g.students.length} · ${esc(tr("Актов", "Dalolatnomalar"))}: ${actIndex.length} · ${esc(tr("Записей журнала", "Jurnal yozuvlari"))}: ${apCfg.journal ? g.journal.length : 0} · ${esc(tr("Фото", "Foto"))}: ${apCfg.photos ? g.photoUrls.length : 0}</p>
<h2>${esc(tr("Оглавление", "Mundarija"))}</h2>
<table><tr><th>${esc(tr("Номер", "Raqam"))}</th><th>${esc(tr("Документ", "Hujjat"))}</th><th>${esc(tr("Дата", "Sana"))}</th><th>${esc(tr("Файл", "Fayl"))}</th></tr>
${apCfg.registry ? `<tr><td>—</td><td>${esc(tr("Реестр студентов", "Talabalar reyestri"))}</td><td>—</td><td><a href="registry.csv">registry.csv</a></td></tr>` : ""}
${rows}
${apCfg.journal ? `<tr><td>—</td><td>${esc(tr("Журнал бесед", "Suhbatlar jurnali"))}</td><td>—</td><td><a href="journal.doc">journal.doc</a></td></tr>` : ""}
${apCfg.kpi ? `<tr><td>—</td><td>${esc(tr("Сводка тюторов", "Tyutorlar xulosasi"))}</td><td>—</td><td><a href="summary.doc">summary.doc</a></td></tr>` : ""}
</table></body></html>`;
  }

  /* ---------------- ZIP ---------------- */
  const CRC_T = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
  function crc32(b) { let c = 0xFFFFFFFF; for (let i = 0; i < b.length; i++) c = CRC_T[(c ^ b[i]) & 255] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; }
  function makeZip(files) {
    const enc = new TextEncoder(); const parts = []; const central = []; let offset = 0;
    const now = new Date();
    const dosTime = (now.getHours() << 11) | (now.getMinutes() << 5) | (now.getSeconds() >> 1);
    const dosDate = ((now.getFullYear() - 1980) << 9) | ((now.getMonth() + 1) << 5) | now.getDate();
    files.forEach(f => {
      const name = enc.encode(f.name); const data = f.data; const crc = crc32(data);
      const lh = new DataView(new ArrayBuffer(30));
      lh.setUint32(0, 0x04034b50, true); lh.setUint16(4, 20, true); lh.setUint16(6, 0x0800, true); lh.setUint16(8, 0, true);
      lh.setUint16(10, dosTime, true); lh.setUint16(12, dosDate, true); lh.setUint32(14, crc, true);
      lh.setUint32(18, data.length, true); lh.setUint32(22, data.length, true); lh.setUint16(26, name.length, true); lh.setUint16(28, 0, true);
      parts.push(new Uint8Array(lh.buffer), name, data);
      const ch = new DataView(new ArrayBuffer(46));
      ch.setUint32(0, 0x02014b50, true); ch.setUint16(4, 20, true); ch.setUint16(6, 20, true); ch.setUint16(8, 0x0800, true); ch.setUint16(10, 0, true);
      ch.setUint16(12, dosTime, true); ch.setUint16(14, dosDate, true); ch.setUint32(16, crc, true); ch.setUint32(20, data.length, true); ch.setUint32(24, data.length, true);
      ch.setUint16(28, name.length, true); ch.setUint32(42, offset, true);
      central.push(new Uint8Array(ch.buffer), name);
      offset += 30 + name.length + data.length;
    });
    let cdSize = 0; central.forEach(c => cdSize += c.length);
    const eo = new DataView(new ArrayBuffer(22));
    eo.setUint32(0, 0x06054b50, true); eo.setUint16(8, files.length, true); eo.setUint16(10, files.length, true);
    eo.setUint32(12, cdSize, true); eo.setUint32(16, offset, true);
    return new Blob([...parts, ...central, new Uint8Array(eo.buffer)], { type: "application/zip" });
  }
  function txt(s) { return new TextEncoder().encode(s); }
  function download(blob, name) { const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); }

  async function buildZip() {
    if (AP.building) return;
    AP.building = true; AP.cancel = false;
    const btn = apRoot.querySelector("#apBuild"); btn.disabled = true;
    try {
      setProgress(3, tr("Собираем данные…", "Ma’lumotlar yiğilmoqda…"));
      const g = gather();
      const files = []; const actIndex = []; let num = 0;
      const year = new Date().getFullYear();
      const nextNum = () => `MT-${year}-${String(++num).padStart(3, "0")}`;
      if (apCfg.dorm) g.dorm.forEach(a => {
        const n = nextNum();
        const title = tr(`АКТ обследования комнаты №${a.room}`, `№${a.room} xonani tekşiriş DALOLATNOMASI`);
        const body = actBody(n, title, [[tr("Комната", "Xona"), a.room], [tr("Дата проверки", "Tekşiruv sanasi"), fmtD(a.date)], [tr("Проверку провёл", "Tekşiruvni ötkazdi"), a.author], [tr("Период пакета", "Paket davri"), `${fmtD(apCfg.from)} — ${fmtD(apCfg.to)}`]], a.text, apCfg.photos ? a.photos : []);
        const file = `acts/${n}_room_${String(a.room).replace(/[^\w\-]/g, "_")}.doc`;
        files.push({ name: file, data: txt(docShell(title, body)) });
        actIndex.push({ num: n, title, date: a.date, file });
      });
      if (apCfg.rent) g.rent.forEach(a => {
        const n = nextNum();
        const title = tr("АКТ проверки арендного жилья", "Ijara turar joyni tekşiriş DALOLATNOMASI");
        const body = actBody(n, title, [[tr("Адрес", "Manzil"), a.address], [tr("Проживающие", "Yaşovçilar"), a.residents || "—"], [tr("Дата проверки", "Tekşiruv sanasi"), fmtD(a.date)], [tr("Проверку провёл", "Tekşiruvni ötkazdi"), a.author]], a.text, apCfg.photos ? a.photos : []);
        const file = `acts/${n}_rent.doc`;
        files.push({ name: file, data: txt(docShell(title, body)) });
        actIndex.push({ num: n, title: title + " — " + a.address, date: a.date, file });
      });
      if (apCfg.registry) files.push({ name: "registry.csv", data: txt(registryCsv(g.students)) });
      if (apCfg.journal) files.push({ name: "journal.doc", data: txt(journalDoc(g.journal)) });
      if (apCfg.kpi) files.push({ name: "summary.doc", data: txt(kpiDoc(g.students)) });
      files.push({ name: "index.html", data: txt(indexHtml(g, actIndex)) });
      let photoOk = 0, photoFail = 0;
      if (apCfg.photos && g.photoUrls.length) {
        const urls = g.photoUrls; const names = new Map();
        urls.forEach((u, i) => names.set(u, photoName(u, i)));
        let done = 0; const queue = urls.slice();
        const worker = async () => {
          while (queue.length && !AP.cancel) {
            const u = queue.shift();
            try {
              const ctrl = new AbortController(); const timer = setTimeout(() => ctrl.abort(), 15000);
              const res = await fetch(u, { signal: ctrl.signal }); clearTimeout(timer);
              if (res.ok) { const buf = new Uint8Array(await res.arrayBuffer()); if (buf.length > 200) { files.push({ name: "photos/" + names.get(u), data: buf }); photoOk++; } else photoFail++; }
              else photoFail++;
            } catch (_) { photoFail++; }
            done++;
            setProgress(10 + done / urls.length * 80, tr(`Фото: ${done}/${urls.length}`, `Foto: ${done}/${urls.length}`));
          }
        };
        await Promise.all([worker(), worker(), worker(), worker()]);
      }
      if (AP.cancel) { hideProgress(); toast(tr("Сборка отменена", "Yiğiş bekor qilindi")); return; }
      files.push({ name: "manifest.json", data: txt(JSON.stringify({ generated: new Date().toISOString(), org: apCfg.org, responsible: apCfg.responsible, period: { from: apCfg.from, to: apCfg.to }, students: g.students.length, acts: actIndex.length, journal: apCfg.journal ? g.journal.length : 0, photos: { ok: photoOk, failed: photoFail }, masked: apCfg.mask }, null, 2)) });
      setProgress(94, tr("Упаковка ZIP…", "ZIP qadoqlanmoqda…"));
      await new Promise(r => setTimeout(r, 30));
      const blob = makeZip(files);
      download(blob, `MyTutors_Audit_${apCfg.from}_${apCfg.to}.zip`);
      setProgress(100, tr("Готово", "Tayyor"));
      auditPush("audit_package", { from: apCfg.from, to: apCfg.to, acts: actIndex.length, photos: photoOk });
      sound("save");
      toast(tr(`Пакет готов: актов ${actIndex.length}, фото ${photoOk}${photoFail ? `, не загружено ${photoFail}` : ""}`, `Paket tayyor: dalolatnomalar ${actIndex.length}, foto ${photoOk}${photoFail ? `, yuklanmadi ${photoFail}` : ""}`));
      setTimeout(hideProgress, 1600);
    } catch (e) {
      hideProgress(); toast(tr("Не удалось собрать пакет", "Paketni yiğib bölmadi"));
    } finally { AP.building = false; if (btn) btn.disabled = false; }
  }

  function printPackage() {
    const g = gather();
    const year = new Date().getFullYear(); let num = 0;
    const nextNum = () => `MT-${year}-${String(++num).padStart(3, "0")}`;
    const acts = [];
    if (apCfg.dorm) g.dorm.forEach(a => acts.push({ num: nextNum(), title: tr(`АКТ обследования комнаты №${a.room}`, `№${a.room} xonani tekşiriş DALOLATNOMASI`), fields: [[tr("Комната", "Xona"), a.room], [tr("Дата", "Sana"), fmtD(a.date)], [tr("Провёл", "Ötkazdi"), a.author]], text: a.text, photos: apCfg.photos ? a.photos : [] }));
    if (apCfg.rent) g.rent.forEach(a => acts.push({ num: nextNum(), title: tr("АКТ проверки арендного жилья", "Ijara tekşiruvi DALOLATNOMASI"), fields: [[tr("Адрес", "Manzil"), a.address], [tr("Проживающие", "Yaşovçilar"), a.residents || "—"], [tr("Дата", "Sana"), fmtD(a.date)], [tr("Провёл", "Ötkazdi"), a.author]], text: a.text, photos: apCfg.photos ? a.photos : [] }));
    const regRows = apCfg.registry ? g.students.map((s, i) => `<tr><td>${i + 1}</td><td>${esc(s.name)}</td><td>${esc(s.group || "")}</td><td>${esc(uname(s.tutorId))}</td><td>${esc(s.housingType === "dorm" ? (tr("ТТЖ ", "TTJ ") + (s.room || "")) : (s.address || s.homeAddress || "—"))}</td><td>${esc(s.phone || "")}</td><td>${esc(maskNum(s.passport))}</td><td>${esc(fmtD(s.passportExpiry))}</td></tr>`).join("") : "";
    const jRows = apCfg.journal ? g.journal.map((j, i) => `<tr><td>${i + 1}</td><td>${esc(fmtD(j.date))}</td><td>${esc(kindLabel(j.kind))}</td><td>${esc(j.student || "—")}</td><td>${esc(j.author)}</td><td>${esc(j.text)}</td></tr>`).join("") : "";
    const actHtml = acts.map(a => `<section class="pg"><div class="org">${esc(apCfg.org)} · MyTutors</div><div class="num">${esc(a.num)}</div><h1>${esc(a.title)}</h1>
<table>${a.fields.map(f => `<tr><td class="k"><b>${esc(f[0])}</b></td><td>${esc(f[1])}</td></tr>`).join("")}</table>
<h2>${esc(tr("Результат проверки", "Tekşiruv natijasi"))}</h2><p class="txt">${esc(a.text || tr("Замечаний нет.", "E’tirozlar yöq."))}</p>
${a.photos.length ? `<div class="phs">${a.photos.slice(0, 6).map(u => `<img src="${esc(u)}" loading="eager">`).join("")}</div>` : ""}
<div class="sig"><span>${esc(tr("Проверку провёл", "Tekşiruvni ötkazdi"))}: ____________________ / ${esc(apCfg.responsible || "")}</span><span>${esc(tr("Дата", "Sana"))}: ${esc(fmtD(new Date().toISOString()))}</span></div></section>`).join("");
    const html = `<!DOCTYPE html><html lang="${isOz() ? "uz" : "ru"}"><head><meta charset="utf-8"><title>${esc(tr("Пакет для проверки", "Tekşiruv paketi"))}</title>
<style>@page{size:A4;margin:16mm}body{font-family:'Times New Roman',Georgia,serif;color:#111;font-size:11.5pt;margin:0}
.pg{page-break-after:always;padding:6mm 0}.pg:last-child{page-break-after:auto}
.org{text-align:center;font-size:10pt;color:#333}.num{text-align:center;font-size:10pt;color:#555;margin-bottom:4pt}
h1{font-size:15pt;text-align:center;margin:8pt 0 12pt}h2{font-size:12.5pt;margin:12pt 0 5pt}
table{border-collapse:collapse;width:100%;font-size:10.5pt;margin:6pt 0}td,th{border:1px solid #444;padding:4pt 6pt;vertical-align:top;text-align:left}td.k{width:36%}
.txt{white-space:pre-wrap}.phs{display:flex;flex-wrap:wrap;gap:6pt;margin-top:8pt}.phs img{max-width:46%;max-height:70mm;border:1px solid #999}
.sig{display:flex;justify-content:space-between;margin-top:26pt;font-size:11pt}
.title-pg{display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:240mm;text-align:center}
.stamp{border:2.5px solid #c2410c;color:#c2410c;border-radius:50%;width:96px;height:96px;display:flex;align-items:center;justify-content:center;font-weight:800;transform:rotate(-8deg);font-size:12pt;margin-bottom:16pt;font-family:system-ui}
.meta{font-size:12pt;line-height:2;margin-top:14pt}</style></head><body>
<section class="pg title-pg"><div class="stamp">MYTUTORS</div><h1 style="font-size:19pt">${esc(tr("ПАКЕТ ДОКУМЕНТОВ ДЛЯ ПРОВЕРКИ", "TEKŞIRUV UÇUN HUJJATLAR PAKETI"))}</h1>
<div class="meta"><b>${esc(apCfg.org)}</b><br>${esc(tr("Период", "Davr"))}: ${esc(fmtD(apCfg.from))} — ${esc(fmtD(apCfg.to))}<br>${esc(tr("Ответственный", "Mas’ul"))}: ${esc(apCfg.responsible || "—")}<br>${esc(tr("Сформировано", "Shakllantirildi"))}: ${esc(new Date().toLocaleString())}</div>
<div class="meta">${esc(tr("Студентов", "Talabalar"))}: ${g.students.length} · ${esc(tr("Актов", "Dalolatnomalar"))}: ${acts.length} · ${esc(tr("Записей журнала", "Jurnal yozuvlari"))}: ${apCfg.journal ? g.journal.length : 0}</div></section>
${apCfg.registry ? `<section class="pg"><h1>${esc(tr("Реестр студентов", "Talabalar reyestri"))}</h1><table><tr><th>№</th><th>${esc(tr("Ф.И.О.", "F.I.Ş."))}</th><th>${esc(tr("Группа", "Guruh"))}</th><th>${esc(tr("Тютор", "Tyutor"))}</th><th>${esc(tr("Проживание", "Turar joy"))}</th><th>${esc(tr("Телефон", "Telefon"))}</th><th>${esc(tr("Паспорт", "Pasport"))}</th><th>${esc(tr("Срок", "Muddat"))}</th></tr>${regRows}</table></section>` : ""}
${actHtml}
${apCfg.journal ? `<section class="pg"><h1>${esc(tr("Журнал бесед и мониторинга", "Suhbat va monitoring jurnali"))}</h1><table><tr><th>№</th><th>${esc(tr("Дата", "Sana"))}</th><th>${esc(tr("Тип", "Turi"))}</th><th>${esc(tr("Студент", "Talaba"))}</th><th>${esc(tr("Автор", "Muallif"))}</th><th>${esc(tr("Содержание", "Mazmuni"))}</th></tr>${jRows}</table></section>` : ""}
</body></html>`;
    const old = document.getElementById("apPrintFrame"); if (old) old.remove();
    const fr = document.createElement("iframe");
    fr.id = "apPrintFrame";
    fr.style.cssText = "position:fixed;right:0;bottom:0;width:0;height:0;border:0;visibility:hidden";
    document.body.appendChild(fr);
    let printed = false;
    fr.onload = () => {
      const go = () => { if (printed) return; printed = true; try { fr.contentWindow.focus(); fr.contentWindow.print(); } catch (_) { toast(tr("Разрешите печать для сайта", "Sayt uçun bosmaga ruxsat bering")); } };
      const imgs = Array.from(fr.contentDocument.images || []);
      if (!imgs.length) return setTimeout(go, 150);
      let left = imgs.length; const done = () => { if (--left <= 0) go(); };
      imgs.forEach(im => { if (im.complete) done(); else { im.onload = done; im.onerror = done; } });
      setTimeout(go, 4500);
    };
    fr.srcdoc = html;
    auditPush("audit_print", { from: apCfg.from, to: apCfg.to, acts: acts.length });
    sound("save");
    toast(tr("Открывается диалог печати — выберите «Сохранить как PDF»", "Bosma dialogi oçiladi — «PDF sifatida saqlaş»ni tanlang"));
    setTimeout(() => { const f = document.getElementById("apPrintFrame"); if (f) f.remove(); }, 90000);
  }

  /* ================================================================ *
   * STRIP + BUTTONS + HOOKS
   * ================================================================ */
  function btnRow() { return document.getElementById("dlpWidgetBtnRow") || document.getElementById("dashboardFilters"); }
  function injectButtons() {
    if (!me()) return;
    const row = btnRow(); if (!row) return;
    let b1 = document.getElementById(BTN_RADAR);
    if (!b1) { b1 = document.createElement("button"); b1.type = "button"; b1.id = BTN_RADAR; b1.className = "btn-export"; b1.style.height = "40px"; b1.onclick = openRadar; row.appendChild(b1); }
    const l1 = tr("Документ-радар", "Hujjat radari");
    if (b1.dataset.lbl !== l1) { b1.dataset.lbl = l1; b1.innerHTML = `${IC.radar}<span>${esc(l1)}</span>`; }
    let b2 = document.getElementById(BTN_AUDIT);
    if (!b2) { b2 = document.createElement("button"); b2.type = "button"; b2.id = BTN_AUDIT; b2.className = "btn-export"; b2.style.height = "40px"; b2.onclick = openAudit; row.appendChild(b2); }
    const l2 = tr("Пакет для проверки", "Tekşiruv paketi");
    if (b2.dataset.lbl !== l2) { b2.dataset.lbl = l2; b2.innerHTML = `${IC.box}<span>${esc(l2)}</span>`; }
  }
  function refreshStrip() {
    const dash = document.getElementById("view-dashboard");
    if (!dash || !me()) return;
    let strip = document.getElementById(STRIP_ID);
    if (!strip) {
      strip = document.createElement("div"); strip.id = STRIP_ID;
      const anchor = document.getElementById("attentionAlertsContainer") || dash.querySelector(".kpi-grid");
      if (anchor) anchor.insertAdjacentElement("afterend", strip); else dash.appendChild(strip);
    }
    const c = counts(), cs = contractStats();
    const chip = (u, label, n) => `<button type="button" class="drs-chip" data-drs="${u}" style="--dc:${URG_C[u]}"><i></i>${esc(label)} <b>${n}</b></button>`;
    strip.innerHTML = `
      <span class="drs-ic">${IC.radar}</span>
      <span><span class="drs-t">${esc(tr("Документ-радар", "Hujjat radari"))}</span><div class="drs-s">${esc(tr("Паспорта • загранпаспорта • контракты", "Pasportlar • xorijga çiqiş • kontraktlar"))}</div></span>
      <span class="drs-chips">
        ${chip("over", tr("Просрочено", "Ötgan"), c.over)}
        ${chip("d30", "≤30", c.d30)}
        ${chip("d60", "≤60", c.d60)}
        ${chip("d90", "≤90", c.d90)}
      </span>
      <span class="drs-ct"><span class="drs-ctl">${esc(tr("Контракты", "Kontraktlar"))} ${cs.pct}%</span><span class="drs-ctbar"><i style="width:${cs.pct}%"></i></span>${cs.over ? `<span class="drs-chip" style="--dc:#ef4444;cursor:default"><i></i><b>${cs.over}</b> ${esc(tr("просроч.", "keçikkan"))}</span>` : ""}</span>
      <button type="button" class="btn-export" id="drsOpen" style="height:36px">${IC.radar}<span>${esc(tr("Открыть радар", "Radarni oçiş"))}</span></button>`;
    strip.querySelector("#drsOpen").onclick = openRadar;
    strip.querySelectorAll("[data-drs]").forEach(b => b.onclick = () => { DR.urg = b.dataset.drs; DR.tab = "radar"; openRadar(); });
  }
  function syncUi() { try { injectButtons(); refreshStrip(); } catch (_) {} }
  let syncT = null;
  function scheduleSync() { if (syncT) return; syncT = setTimeout(() => { syncT = null; syncUi(); }, 220); }

  ["renderDashboard", "renderAllViews", "setLanguage", "updateHeaderAndGreeting"].forEach(fn => {
    const orig = window[fn];
    if (typeof orig !== "function" || orig.__drApWrapped) return;
    const w = function () {
      const r = orig.apply(this, arguments);
      try {
        scheduleSync();
        if (drRoot && !drRoot.classList.contains("off")) { DR.items = docItems(); openRadar(); }
        if (apRoot && !apRoot.classList.contains("off")) { const cfg = apCfg; closeAudit(); apCfg = cfg; setTimeout(openAudit, reduce() ? 0 : 250); }
      } catch (_) {}
      return r;
    };
    w.__drApWrapped = true; window[fn] = w;
  });
  if (typeof MutationObserver !== "undefined") new MutationObserver(scheduleSync).observe(document.body, { childList: true, subtree: true });
  document.addEventListener("keydown", e => {
    if (e.key !== "Escape") return;
    if (document.querySelector(".da-sel-list")) { closeSelects(); return; }
    if (apRoot && !apRoot.classList.contains("off") && !AP.building) { closeAudit(); return; }
    if (drRoot && !drRoot.classList.contains("off")) closeRadar();
  });
  document.addEventListener("visibilitychange", () => { if (!document.hidden) scheduleSync(); });
  window.addEventListener("resize", closeSelects, { passive: true });

  const origGS = window.renderGlobalSearchResults;
  if (typeof origGS === "function" && !origGS.__drApWrapped) {
    const w = function (q) {
      const s = String(q || "").trim().toLowerCase();
      const box = document.getElementById("globalSearchResults");
      if (box && (s.startsWith("/радар") || s.startsWith("/radar") || s.startsWith("/аудит") || s.startsWith("/audit") || s.startsWith("/пакет"))) {
        const audit = s.startsWith("/аудит") || s.startsWith("/audit") || s.startsWith("/пакет");
        box.innerHTML = `<div class="gs-group-title">${esc(audit ? tr("Пакет для проверки", "Tekşiruv paketi") : tr("Документ-радар", "Hujjat radari"))}</div>
          <div class="gs-item" onclick="closeModal('globalSearchModal'); ${audit ? "window.openAuditPackage()" : "window.openDocRadar()"};">
            <div><div class="gs-item-title">${esc(audit ? tr("Собрать пакет для проверки", "Tekşiruv paketini yiğiş") : tr("Открыть радар сроков", "Muddatlar radarini oçiş"))}</div>
            <div class="gs-item-sub">${esc(audit ? tr("ZIP: акты, реестр, журнал, фото + печать/PDF", "ZIP: dalolatnomalar, reyestr, jurnal, foto + bosma/PDF") : tr("Паспорта, загранпаспорта, платежи по контрактам", "Pasportlar, xorijga çiqiş, kontrakt tölovlari"))}</div></div>
            <span class="badge-pill">${esc(audit ? "ZIP" : "90")}</span></div>`;
        return;
      }
      return origGS.apply(this, arguments);
    };
    w.__drApWrapped = true; window.renderGlobalSearchResults = w;
  }

  window.openDocRadar = openRadar;
  window.openAuditPackage = openAudit;

  ensureStyles();
  scheduleSync();
  if (me()) { syncUi(); scheduleDigest(); }
  else {
    const boot = new MutationObserver(() => { if (me()) { syncUi(); scheduleDigest(); boot.disconnect(); } });
    boot.observe(document.body, { childList: true, subtree: true });
  }
})();
