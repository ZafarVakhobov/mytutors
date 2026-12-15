// ==================== MYTUTORS · MY PROFILE CARD (js/portal-profile-card.js) ====================
// Подключение: <script src="js/portal-profile-card.js"></script> (после остальных модулей портала).
// Клик по имени в шапке → карточка «Мой профиль» (Профиль / Активные задачи / KPI).
// Hover имени: точечное подчёркивание, растущее слева направо и сворачивающееся обратно.
// Полная локализация RU / OZ (новый узбекский алфавит: Ş ş, Ç ç, Ö ö, Ğ ğ).
(function initPortalProfileCard() {
  if (window.__ppcLoaded) return;
  window.__ppcLoaded = true;

  const ROOT_ID = "ppcRoot";
  const STYLE_ID = "ppcStyles";
  const Z = 1850;

  /* ------------------------------------------------------------------ *
   * 0. БАЗОВЫЕ ХЕЛПЕРЫ
   * ------------------------------------------------------------------ */
  function me() { try { return typeof currentUser !== "undefined" ? currentUser : null; } catch (_) { return null; } }
  function st() { try { return (typeof appState !== "undefined" && appState) ? appState : {}; } catch (_) { return {}; } }
  function isOz() { try { return typeof currentLang !== "undefined" && currentLang === "oz"; } catch (_) { return false; } }
  function tr(ru, oz) {
    if (typeof window.t === "function") { try { return window.t(ru, oz); } catch (_) {} }
    return isOz() ? oz : ru;
  }
  function esc(s) {
    return String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function sound(k) { try { if (window.portalUiSounds) window.portalUiSounds.play(k || "tap"); } catch (_) {} }
  function toast(msg) { try { if (typeof showToast === "function") showToast(msg); } catch (_) {} }
  function reduceMotion() { try { return matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (_) { return false; } }
  function users() { const u = st().users; return Array.isArray(u) ? u : []; }
  function studentsAll() { const s = st().students; return Array.isArray(s) ? s : []; }
  function iso(d) { return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; }
  function todayIso() { return iso(new Date()); }
  function cutoffIso(period) {
    if (period === "week") { const d = new Date(); d.setDate(d.getDate() - 6); return iso(d); }
    if (period === "month") { const d = new Date(); d.setDate(d.getDate() - 29); return iso(d); }
    return "";
  }
  function dayDiff(isoStr) {
    const m = String(isoStr || "").match(/^(\d{4})-(\d{2})-(\d{2})/);
    if (!m) return null;
    const a = new Date(+m[1], +m[2] - 1, +m[3], 12, 0, 0);
    const b = new Date(); b.setHours(12, 0, 0, 0);
    return Math.round((a - b) / 86400000);
  }
  function initials(name) {
    const parts = String(name || "").trim().split(/\s+/).filter(Boolean);
    if (!parts.length) return "?";
    return (parts[0][0] + (parts[1] ? parts[1][0] : "")).toUpperCase();
  }
  function entriesOf(rec) {
    if (!rec) return [];
    if (Array.isArray(rec.entries)) return rec.entries;
    if (rec.date) return [rec];
    return [];
  }
  function isAdminLike(u) {
    const x = u || me(); if (!x) return false;
    return x.role === "admin" || x.partialAdmin === true || /admin|rahbar|leadership|ректор|ректорат/i.test(String(x.role || "") + " " + String(x.roleTitle || ""));
  }
  function scopedStudents(u) {
    const who = u || me();
    if (!who) return [];
    if (!isAdminLike(who) && who.role === "tutor") {
      return studentsAll().filter(s => s && s.tutorId === who.id);
    }
    if (typeof getRoleScopedStudents === "function" && who.id === (me() || {}).id) {
      try { const r = getRoleScopedStudents(); if (Array.isArray(r)) return r; } catch (_) {}
    }
    return studentsAll();
  }
  const ROLE_LABELS = {
    tutor: ["Тютор", "Tyutor"],
    psychologist: ["Психолог", "Psixolog"],
    inspector: ["Инспектор", "Inspektor"],
    dorm_pedagogue: ["Педагог общежития", "Yotoqxona tarbiyaçisi"],
    sport_club: ["Спорт-клуб", "Sport klubi"],
    womens_council: ["Женский совет", "Xotin-qizlar kengashi"],
    admin: ["Администратор", "Administrator"],
    leadership: ["Руководство", "Rahbariyat"]
  };
  function roleLabel(u) {
    if (!u) return "—";
    if (u.roleTitle && String(u.roleTitle).trim()) return String(u.roleTitle).trim();
    const p = ROLE_LABELS[u.role];
    return p ? tr(p[0], p[1]) : String(u.role || "—");
  }
  function userName(id) { const u = users().find(x => x && x.id === id); return u ? u.name : ""; }

  const IC = {
    user: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M8 7a4 4 0 1 0 8 0a4 4 0 0 0 -8 0"/><path d="M6 21v-2a4 4 0 0 1 4 -4h4a4 4 0 0 1 4 4v2"/></svg>`,
    close: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"><path d="M18 6l-12 12"/><path d="M6 6l12 12"/></svg>`,
    arrow: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h13"/><path d="M13 6l6 6l-6 6"/></svg>`,
    up: `<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19v-14"/><path d="M6 11l6 -6l6 6"/></svg>`,
    home: `<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l-2 0l9 -9l9 9l-2 0"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-7"/><path d="M9 21v-6h6v6"/></svg>`,
    block: `<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h18"/><path d="M5 21v-14l8 -4v18"/><path d="M19 21v-10l-6 -4"/><path d="M9 9v.01"/><path d="M9 12v.01"/><path d="M9 15v.01"/></svg>`,
    alert: `<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 9v4"/><path d="M10.363 3.591l-8.106 13.534a1.914 1.914 0 0 0 1.636 2.871h16.214a1.914 1.914 0 0 0 1.636 -2.87l-8.106 -13.536a1.914 1.914 0 0 0 -3.274 0z"/><path d="M12 16h.01"/></svg>`,
    clip: `<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5h-2a2 2 0 0 0 -2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-12a2 2 0 0 0 -2 -2h-2"/><path d="M9 3m0 2a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2v0a2 2 0 0 1 -2 2h-2a2 2 0 0 1 -2 -2z"/><path d="M9 12l2 2l4 -4"/></svg>`,
    spark: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 5.1l5.1 1.9l-5.1 1.9l-1.9 5.1l-1.9 -5.1l-5.1 -1.9l5.1 -1.9z"/></svg>`,
    chart: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><path d="M7 15l4 -6l4 3l5 -7"/></svg>`,
    dl: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2 -2v-2"/><path d="M7 11l5 5l5 -5"/><path d="M12 4v12"/></svg>`,
    reset: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3.05 11a9 9 0 1 1 .5 4m-.5 5v-5h5"/></svg>`,
    search: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"><path d="M10 10m-7 0a7 7 0 1 0 14 0a7 7 0 1 0 -14 0"/><path d="M21 21l-6 -6"/></svg>`,
    check: `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5l9 -11"/></svg>`,
    clock: `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0"/><path d="M12 7v5l3 2"/></svg>`
  };

  /* ------------------------------------------------------------------ *
   * 1. СТИЛИ
   * ------------------------------------------------------------------ */
  function ensureStyles() {
    if (document.getElementById(STYLE_ID)) return;
    const s = document.createElement("style");
    s.id = STYLE_ID;
    s.textContent = `
#${ROOT_ID}{
  --ppc-violet:#7c5cff; --ppc-violet-2:#a855f7; --ppc-cyan:#22d3ee; --ppc-blue:#2563eb;
  --ppc-green:#10b981; --ppc-green-ink:#059669; --ppc-amber:#f59e0b; --ppc-red:#ef4444;
  --ppc-pink:#ec4899; --ppc-ink:#171432; --ppc-ink-2:#4b4770; --ppc-mute:#8b87ad;
  --ppc-bg:#ffffff; --ppc-bg-2:#f7f6fd; --ppc-bg-3:#f1effb; --ppc-line:#e9e6f7;
  --ppc-shadow:0 30px 80px rgba(31,22,74,.20), 0 2px 8px rgba(31,22,74,.06);
  position:fixed !important; inset:0 !important; z-index:${Z} !important;
  display:flex !important; align-items:center !important; justify-content:center !important;
  padding:20px !important; background:rgba(20,14,48,.42) !important;
  -webkit-backdrop-filter:blur(9px) saturate(1.25); backdrop-filter:blur(9px) saturate(1.25);
  font-family:'Onest','Manrope',system-ui,-apple-system,'Segoe UI',sans-serif;
  opacity:0; transition:opacity .24s ease;
}
#${ROOT_ID}.ppc-open{opacity:1}
#${ROOT_ID}.ppc-hide{display:none !important}
body.dark #${ROOT_ID}{
  --ppc-ink:#f0eeff; --ppc-ink-2:#c9c4ea; --ppc-mute:#948fbe;
  --ppc-bg:#191533; --ppc-bg-2:#221c42; --ppc-bg-3:#2a2350; --ppc-line:#332b5c;
  --ppc-green-ink:#34d399;
  --ppc-shadow:0 30px 80px rgba(0,0,0,.6), 0 2px 8px rgba(0,0,0,.4);
  background:rgba(6,4,18,.62) !important;
}
#${ROOT_ID} .ppc-card{
  position:relative; width:min(96vw,520px); max-height:min(90vh,860px);
  background:var(--ppc-bg); color:var(--ppc-ink);
  border:1px solid var(--ppc-line); border-radius:26px; box-shadow:var(--ppc-shadow);
  display:flex; flex-direction:column; overflow:hidden;
  transform:translateY(14px) scale(.975); opacity:0;
  transition:transform .34s cubic-bezier(.22,1,.36,1), opacity .28s ease, width .3s ease;
}
#${ROOT_ID}.ppc-open .ppc-card{transform:none; opacity:1}
#${ROOT_ID}.ppc-wide .ppc-card{width:min(96vw,660px)}
#${ROOT_ID} .ppc-card::before{
  content:""; position:absolute; inset:0 0 auto 0; height:230px; pointer-events:none;
  background:
    radial-gradient(70% 100% at 88% -18%, rgba(124,92,255,.20), transparent 62%),
    radial-gradient(58% 92% at 6% -12%, rgba(34,211,238,.16), transparent 60%),
    radial-gradient(46% 80% at 52% -30%, rgba(236,72,153,.11), transparent 62%);
}
body.dark #${ROOT_ID} .ppc-card::before{opacity:.75}
#${ROOT_ID} .ppc-head{position:relative; z-index:2; display:flex; align-items:center; justify-content:space-between; gap:12px; padding:20px 22px 12px}
#${ROOT_ID} .ppc-head-l{display:flex; align-items:center; gap:11px; min-width:0}
#${ROOT_ID} .ppc-head-ico{
  width:34px; height:34px; border-radius:11px; flex:0 0 auto; color:#fff;
  display:inline-flex; align-items:center; justify-content:center;
  background:linear-gradient(140deg,var(--ppc-violet),var(--ppc-violet-2));
  box-shadow:0 8px 18px rgba(124,92,255,.34);
}
#${ROOT_ID} .ppc-title{font-size:17px; font-weight:800; letter-spacing:-.015em; line-height:1.2}
#${ROOT_ID} .ppc-sub{font-size:11.5px; color:var(--ppc-mute); font-weight:600; margin-top:2px}
#${ROOT_ID} .ppc-x{
  width:32px; height:32px; flex:0 0 auto; border-radius:50%; cursor:pointer;
  border:1px solid var(--ppc-line); background:var(--ppc-bg-2); color:var(--ppc-ink-2);
  display:inline-flex; align-items:center; justify-content:center;
  transition:transform .16s, background .16s, color .16s, border-color .16s;
}
#${ROOT_ID} .ppc-x:hover{background:var(--ppc-red); border-color:var(--ppc-red); color:#fff; transform:rotate(90deg)}
#${ROOT_ID} .ppc-tabs{
  position:relative; z-index:2; margin:4px 22px 0; padding:4px; display:flex; gap:2px;
  background:var(--ppc-bg-3); border-radius:999px; border:1px solid var(--ppc-line);
}
#${ROOT_ID} .ppc-tab{
  position:relative; z-index:2; flex:1 1 0; min-width:0; height:34px; border:none; background:transparent;
  font-family:inherit; font-size:12.5px; font-weight:700; color:var(--ppc-mute); cursor:pointer;
  border-radius:999px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; padding:0 8px;
  transition:color .2s ease;
}
#${ROOT_ID} .ppc-tab[aria-selected="true"]{color:var(--ppc-ink)}
#${ROOT_ID} .ppc-tab:hover{color:var(--ppc-ink-2)}
#${ROOT_ID} .ppc-tab-ind{
  position:absolute; z-index:1; top:4px; height:34px; border-radius:999px;
  background:var(--ppc-bg); box-shadow:0 2px 8px rgba(31,22,74,.12), 0 0 0 1px var(--ppc-line);
  transition:left .34s cubic-bezier(.22,1,.36,1), width .34s cubic-bezier(.22,1,.36,1);
}
body.dark #${ROOT_ID} .ppc-tab-ind{box-shadow:0 2px 10px rgba(0,0,0,.4), 0 0 0 1px var(--ppc-line)}
#${ROOT_ID} .ppc-body{
  position:relative; z-index:2; padding:16px 22px 22px; overflow-y:auto; overscroll-behavior:contain;
  scrollbar-width:thin; scrollbar-color:rgba(124,92,255,.34) transparent;
}
#${ROOT_ID} .ppc-body::-webkit-scrollbar{width:8px}
#${ROOT_ID} .ppc-body::-webkit-scrollbar-track{background:transparent; margin:6px 0}
#${ROOT_ID} .ppc-body::-webkit-scrollbar-thumb{background:rgba(124,92,255,.30); border-radius:99px; border:2px solid transparent; background-clip:padding-box}
#${ROOT_ID} .ppc-body::-webkit-scrollbar-thumb:hover{background:rgba(124,92,255,.55); background-clip:padding-box}
#${ROOT_ID} .ppc-pane{animation:ppcIn .34s cubic-bezier(.22,1,.36,1) both}
@keyframes ppcIn{from{opacity:0; transform:translateY(8px)} to{opacity:1; transform:none}}

/* --- Профиль --- */
#${ROOT_ID} .ppc-idrow{display:flex; align-items:center; gap:16px}
#${ROOT_ID} .ppc-ava{
  position:relative; width:88px; height:88px; flex:0 0 auto; border-radius:50%; padding:3px;
  background:conic-gradient(from 210deg,var(--ppc-violet),var(--ppc-cyan),var(--ppc-pink),var(--ppc-violet));
  box-shadow:0 10px 26px rgba(124,92,255,.24);
}
#${ROOT_ID} .ppc-ava-in{
  width:100%; height:100%; border-radius:50%; overflow:hidden; background:var(--ppc-bg-3);
  border:3px solid var(--ppc-bg); display:flex; align-items:center; justify-content:center;
  font-size:26px; font-weight:800; color:var(--ppc-violet); letter-spacing:-.02em;
}
#${ROOT_ID} .ppc-ava-in img{width:100%; height:100%; object-fit:cover; display:block}
#${ROOT_ID} .ppc-ava-dot{
  position:absolute; right:5px; bottom:5px; width:15px; height:15px; border-radius:50%;
  background:var(--ppc-green); border:3px solid var(--ppc-bg); box-shadow:0 0 0 0 rgba(16,185,129,.55);
  animation:ppcLive 2.4s infinite;
}
@keyframes ppcLive{0%{box-shadow:0 0 0 0 rgba(16,185,129,.5)}70%{box-shadow:0 0 0 8px rgba(16,185,129,0)}100%{box-shadow:0 0 0 0 rgba(16,185,129,0)}}
#${ROOT_ID} .ppc-idtxt{min-width:0; flex:1}
#${ROOT_ID} .ppc-lbl{font-size:9.5px; font-weight:800; letter-spacing:.1em; text-transform:uppercase; color:var(--ppc-mute)}
#${ROOT_ID} .ppc-login{font-size:12.5px; font-weight:800; color:var(--ppc-violet); margin-top:3px; word-break:break-all; font-variant-numeric:tabular-nums}
#${ROOT_ID} .ppc-name{font-size:21px; font-weight:800; letter-spacing:-.02em; line-height:1.18; margin-top:8px; color:var(--ppc-ink)}
#${ROOT_ID} .ppc-role{font-size:15.5px; font-weight:700; color:var(--ppc-ink); margin-top:3px; display:flex; align-items:center; gap:7px; flex-wrap:wrap}
#${ROOT_ID} .ppc-role-tag{
  display:inline-flex; align-items:center; gap:5px; height:22px; padding:0 9px; border-radius:999px;
  font-size:10.5px; font-weight:800; letter-spacing:.02em;
  background:rgba(124,92,255,.12); color:var(--ppc-violet); border:1px solid rgba(124,92,255,.24);
}
#${ROOT_ID} .ppc-hr{height:1px; background:var(--ppc-line); margin:18px 0 16px}
#${ROOT_ID} .ppc-statrow{display:flex; align-items:flex-start; justify-content:space-between; gap:12px}
#${ROOT_ID} .ppc-big{font-size:40px; font-weight:800; letter-spacing:-.035em; line-height:1.02; margin-top:5px; font-variant-numeric:tabular-nums; color:var(--ppc-ink)}
#${ROOT_ID} .ppc-big small{font-size:17px; font-weight:700; color:var(--ppc-mute); margin-left:2px}
#${ROOT_ID} .ppc-delta-wrap{position:relative; flex:0 0 auto; margin-top:16px}
#${ROOT_ID} .ppc-delta{
  display:inline-flex; align-items:center; gap:5px; height:26px; padding:0 10px; border-radius:999px;
  font-size:12.5px; font-weight:800; cursor:help; border:1px solid transparent; font-variant-numeric:tabular-nums;
  background:rgba(16,185,129,.13); color:var(--ppc-green-ink); border-color:rgba(16,185,129,.26);
  transition:transform .16s, box-shadow .2s;
}
#${ROOT_ID} .ppc-delta:hover{transform:translateY(-1px); box-shadow:0 6px 16px rgba(16,185,129,.24)}
#${ROOT_ID} .ppc-delta.zero{background:var(--ppc-bg-3); color:var(--ppc-mute); border-color:var(--ppc-line)}
#${ROOT_ID} .ppc-hint{
  position:absolute; right:0; bottom:calc(100% + 9px); width:min(280px,74vw); z-index:9;
  background:var(--ppc-ink); color:#fff; border-radius:14px; padding:11px 13px;
  box-shadow:0 18px 40px rgba(15,10,40,.34); font-size:12px; line-height:1.45; font-weight:600;
  opacity:0; visibility:hidden; transform:translateY(6px) scale(.97); transform-origin:bottom right;
  transition:opacity .2s ease, transform .24s cubic-bezier(.22,1,.36,1), visibility .2s;
  pointer-events:none;
}
body.dark #${ROOT_ID} .ppc-hint{background:#0d0a20; border:1px solid var(--ppc-line)}
#${ROOT_ID} .ppc-hint::after{content:""; position:absolute; right:16px; top:100%; border:7px solid transparent; border-top-color:var(--ppc-ink)}
body.dark #${ROOT_ID} .ppc-hint::after{border-top-color:#0d0a20}
#${ROOT_ID} .ppc-delta-wrap:hover .ppc-hint,
#${ROOT_ID} .ppc-delta:focus-visible + .ppc-hint,
#${ROOT_ID} .ppc-delta-wrap.ppc-hint-on .ppc-hint{opacity:1; visibility:visible; transform:none}
#${ROOT_ID} .ppc-hint-t{font-size:10px; font-weight:800; letter-spacing:.09em; text-transform:uppercase; opacity:.62; margin-bottom:7px}
#${ROOT_ID} .ppc-hint-r{display:flex; align-items:center; justify-content:space-between; gap:10px; padding:3px 0}
#${ROOT_ID} .ppc-hint-r b{font-variant-numeric:tabular-nums; color:#6ee7b7}
#${ROOT_ID} .ppc-stackrow{display:flex; align-items:center; justify-content:space-between; gap:12px; margin-top:18px}
#${ROOT_ID} .ppc-stack{display:flex; align-items:center; padding-left:2px}
#${ROOT_ID} .ppc-stack button{
  width:36px; height:36px; border-radius:50%; padding:0; margin-left:-10px; cursor:pointer;
  border:2.5px solid var(--ppc-bg); background:var(--ppc-bg-3); overflow:hidden;
  display:inline-flex; align-items:center; justify-content:center;
  font-size:11.5px; font-weight:800; color:var(--ppc-violet); font-family:inherit;
  transition:transform .2s cubic-bezier(.22,1,.36,1), box-shadow .2s; position:relative;
}
#${ROOT_ID} .ppc-stack button:first-child{margin-left:0}
#${ROOT_ID} .ppc-stack button:hover{transform:translateY(-4px) scale(1.07); z-index:3; box-shadow:0 8px 18px rgba(31,22,74,.22)}
#${ROOT_ID} .ppc-stack button img{width:100%; height:100%; object-fit:cover}
#${ROOT_ID} .ppc-stack .ppc-more{background:linear-gradient(140deg,var(--ppc-violet),var(--ppc-violet-2)); color:#fff; font-size:10.5px}
#${ROOT_ID} .ppc-all{
  display:inline-flex; align-items:center; gap:7px; height:34px; padding:0 14px; border-radius:999px;
  border:1px solid var(--ppc-line); background:var(--ppc-bg-2); color:var(--ppc-ink);
  font-family:inherit; font-size:12.5px; font-weight:800; cursor:pointer; white-space:nowrap;
  transition:background .18s, border-color .18s, transform .18s, box-shadow .2s, color .18s;
}
#${ROOT_ID} .ppc-all:hover{background:var(--ppc-violet); border-color:var(--ppc-violet); color:#fff; transform:translateY(-1px); box-shadow:0 8px 20px rgba(124,92,255,.3)}
#${ROOT_ID} .ppc-all svg{transition:transform .22s cubic-bezier(.22,1,.36,1)}
#${ROOT_ID} .ppc-all:hover svg{transform:translateX(3px)}
#${ROOT_ID} .ppc-health{margin-top:18px; padding:13px 14px; border-radius:16px; background:var(--ppc-bg-2); border:1px solid var(--ppc-line)}
#${ROOT_ID} .ppc-health-top{display:flex; align-items:center; gap:10px}
#${ROOT_ID} .ppc-pct{font-size:15px; font-weight:800; font-variant-numeric:tabular-nums; letter-spacing:-.02em}
#${ROOT_ID} .ppc-track{flex:1; height:7px; border-radius:99px; background:var(--ppc-bg-3); overflow:hidden; min-width:40px}
#${ROOT_ID} .ppc-fill{height:100%; border-radius:99px; width:0; transition:width .8s cubic-bezier(.22,1,.36,1)}
#${ROOT_ID} .ppc-health-cap{font-size:11px; font-weight:700; color:var(--ppc-mute); white-space:nowrap}
#${ROOT_ID} .ppc-chips{display:flex; flex-wrap:wrap; gap:6px; margin-top:11px}
#${ROOT_ID} .ppc-chip{
  display:inline-flex; align-items:center; gap:6px; height:26px; padding:0 10px; border-radius:999px;
  border:1px solid var(--ppc-line); background:var(--ppc-bg); color:var(--ppc-ink-2);
  font-family:inherit; font-size:11px; font-weight:700; cursor:pointer;
  transition:transform .16s, border-color .16s, box-shadow .18s;
}
#${ROOT_ID} .ppc-chip:hover{transform:translateY(-1px); border-color:rgba(124,92,255,.45); box-shadow:0 5px 14px rgba(31,22,74,.09)}
#${ROOT_ID} .ppc-chip b{font-variant-numeric:tabular-nums; font-weight:800}
#${ROOT_ID} .ppc-note{
  display:flex; gap:9px; align-items:flex-start; margin-top:16px; padding:12px 14px; border-radius:15px;
  background:linear-gradient(120deg,rgba(124,92,255,.09),rgba(34,211,238,.07) 62%,rgba(16,185,129,.07));
  border:1px solid rgba(124,92,255,.18); font-size:12px; line-height:1.5; color:var(--ppc-ink-2); font-weight:600;
}
#${ROOT_ID} .ppc-note b{color:var(--ppc-ink); font-weight:800}
#${ROOT_ID} .ppc-note-ico{flex:0 0 auto; color:var(--ppc-violet); margin-top:1px}

/* --- Плашки внимания / задачи --- */
#${ROOT_ID} .ppc-grid{display:grid; grid-template-columns:repeat(auto-fit,minmax(min(200px,100%),1fr)); gap:10px}
#${ROOT_ID} .ppc-tile{
  position:relative; display:flex; align-items:center; gap:11px; padding:12px 13px 12px 15px;
  border-radius:15px; border:1px solid var(--ppc-line); background:var(--ppc-bg-2);
  cursor:pointer; text-align:left; font-family:inherit; overflow:hidden;
  transition:transform .18s cubic-bezier(.22,1,.36,1), box-shadow .2s, border-color .18s;
}
#${ROOT_ID} .ppc-tile::before{content:""; position:absolute; left:0; top:0; bottom:0; width:4px; background:var(--tc,var(--ppc-violet)); border-radius:0 4px 4px 0}
#${ROOT_ID} .ppc-tile:hover{transform:translateY(-2px); box-shadow:0 10px 24px rgba(31,22,74,.11); border-color:color-mix(in srgb,var(--tc,var(--ppc-violet)) 40%,transparent)}
#${ROOT_ID} .ppc-tile-ico{
  width:34px; height:34px; border-radius:11px; flex:0 0 auto; display:inline-flex; align-items:center; justify-content:center;
  color:var(--tc,var(--ppc-violet)); background:color-mix(in srgb,var(--tc,var(--ppc-violet)) 13%,transparent);
}
#${ROOT_ID} .ppc-tile-n{font-size:20px; font-weight:800; letter-spacing:-.03em; line-height:1.1; font-variant-numeric:tabular-nums; color:var(--ppc-ink)}
#${ROOT_ID} .ppc-tile-d{font-size:11px; font-weight:600; color:var(--ppc-mute); line-height:1.35; margin-top:2px}
#${ROOT_ID} .ppc-sect{display:flex; align-items:center; justify-content:space-between; gap:10px; margin:18px 0 10px}
#${ROOT_ID} .ppc-sect-t{font-size:10px; font-weight:800; letter-spacing:.1em; text-transform:uppercase; color:var(--ppc-mute)}
#${ROOT_ID} .ppc-count{
  display:inline-flex; align-items:center; height:21px; padding:0 9px; border-radius:999px; font-size:10.5px; font-weight:800;
  background:rgba(124,92,255,.12); color:var(--ppc-violet); border:1px solid rgba(124,92,255,.22); font-variant-numeric:tabular-nums;
}
#${ROOT_ID} .ppc-task{
  padding:12px 13px; border-radius:15px; border:1px solid var(--ppc-line); background:var(--ppc-bg-2); margin-bottom:9px;
  transition:border-color .18s, box-shadow .2s, transform .18s;
}
#${ROOT_ID} .ppc-task:hover{border-color:rgba(124,92,255,.4); box-shadow:0 8px 20px rgba(31,22,74,.08); transform:translateY(-1px)}
#${ROOT_ID} .ppc-task-top{display:flex; align-items:flex-start; justify-content:space-between; gap:10px}
#${ROOT_ID} .ppc-task-t{font-size:13.5px; font-weight:800; line-height:1.3; color:var(--ppc-ink); min-width:0}
#${ROOT_ID} .ppc-task-m{font-size:11px; font-weight:600; color:var(--ppc-mute); margin-top:3px}
#${ROOT_ID} .ppc-due{
  display:inline-flex; align-items:center; gap:5px; height:23px; padding:0 9px; border-radius:999px;
  font-size:10.5px; font-weight:800; white-space:nowrap; flex:0 0 auto; font-variant-numeric:tabular-nums;
}
#${ROOT_ID} .ppc-due.late{background:rgba(239,68,68,.13); color:#dc2626; border:1px solid rgba(239,68,68,.26)}
#${ROOT_ID} .ppc-due.today{background:rgba(245,158,11,.15); color:#b45309; border:1px solid rgba(245,158,11,.3)}
#${ROOT_ID} .ppc-due.soon{background:rgba(37,99,235,.11); color:#2563eb; border:1px solid rgba(37,99,235,.24)}
body.dark #${ROOT_ID} .ppc-due.late{color:#fca5a5}
body.dark #${ROOT_ID} .ppc-due.today{color:#fcd34d}
body.dark #${ROOT_ID} .ppc-due.soon{color:#93c5fd}
#${ROOT_ID} .ppc-task-bar{height:5px; border-radius:99px; background:var(--ppc-bg-3); overflow:hidden; margin-top:10px}
#${ROOT_ID} .ppc-task-bar i{display:block; height:100%; border-radius:99px; background:linear-gradient(90deg,var(--ppc-violet),var(--ppc-cyan)); transition:width .6s cubic-bezier(.22,1,.36,1)}
#${ROOT_ID} .ppc-task-foot{display:flex; align-items:center; justify-content:space-between; gap:10px; margin-top:9px}
#${ROOT_ID} .ppc-mini{font-size:10.5px; font-weight:700; color:var(--ppc-mute); font-variant-numeric:tabular-nums}
#${ROOT_ID} .ppc-open-btn{
  display:inline-flex; align-items:center; gap:6px; height:28px; padding:0 11px; border-radius:999px;
  border:1px solid rgba(124,92,255,.3); background:rgba(124,92,255,.09); color:var(--ppc-violet);
  font-family:inherit; font-size:11.5px; font-weight:800; cursor:pointer; transition:all .16s;
}
#${ROOT_ID} .ppc-open-btn:hover{background:var(--ppc-violet); border-color:var(--ppc-violet); color:#fff; transform:translateY(-1px)}
#${ROOT_ID} .ppc-empty{text-align:center; padding:26px 16px; border-radius:18px; border:1.5px dashed var(--ppc-line); background:var(--ppc-bg-2)}
#${ROOT_ID} .ppc-empty-ico{width:52px; height:52px; margin:0 auto 12px; border-radius:17px; display:flex; align-items:center; justify-content:center; color:#fff; background:linear-gradient(140deg,var(--ppc-green),#22d3ee); box-shadow:0 10px 24px rgba(16,185,129,.28)}
#${ROOT_ID} .ppc-empty-t{font-size:14px; font-weight:800; color:var(--ppc-ink)}
#${ROOT_ID} .ppc-empty-s{font-size:12px; color:var(--ppc-mute); font-weight:600; margin-top:5px; line-height:1.45}

/* --- KPI --- */
#${ROOT_ID} .ppc-filters{
  display:grid; grid-template-columns:repeat(auto-fit,minmax(min(150px,100%),1fr)); gap:8px;
  padding:12px; border-radius:16px; background:var(--ppc-bg-2); border:1px solid var(--ppc-line); margin-bottom:14px;
}
#${ROOT_ID} .ppc-f{display:flex; flex-direction:column; gap:5px; min-width:0}
#${ROOT_ID} .ppc-f-l{font-size:9.5px; font-weight:800; letter-spacing:.09em; text-transform:uppercase; color:var(--ppc-mute)}
#${ROOT_ID} .ppc-inp, #${ROOT_ID} .ppc-sel{
  height:34px; width:100%; border-radius:11px; border:1px solid var(--ppc-line); background:var(--ppc-bg);
  color:var(--ppc-ink); font-family:inherit; font-size:12.5px; font-weight:700; padding:0 11px; outline:none;
  transition:border-color .16s, box-shadow .16s;
}
#${ROOT_ID} .ppc-sel{cursor:pointer; appearance:none;
  background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%238b87ad' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'><path d='M6 9l6 6l6-6'/></svg>");
  background-repeat:no-repeat; background-position:right 10px center; padding-right:28px;
}
#${ROOT_ID} .ppc-inp:focus, #${ROOT_ID} .ppc-sel:focus{border-color:rgba(124,92,255,.6); box-shadow:0 0 0 3px rgba(124,92,255,.14)}
#${ROOT_ID} .ppc-search{position:relative}
#${ROOT_ID} .ppc-search svg{position:absolute; left:10px; top:50%; transform:translateY(-50%); color:var(--ppc-mute); pointer-events:none}
#${ROOT_ID} .ppc-search .ppc-inp{padding-left:30px}
#${ROOT_ID} .ppc-f-row{display:flex; align-items:center; gap:8px; flex-wrap:wrap; grid-column:1/-1}
#${ROOT_ID} .ppc-toggle{
  display:inline-flex; align-items:center; gap:8px; height:32px; padding:0 12px 0 8px; border-radius:999px;
  border:1px solid var(--ppc-line); background:var(--ppc-bg); cursor:pointer; font-family:inherit;
  font-size:11.5px; font-weight:700; color:var(--ppc-ink-2); transition:all .18s;
}
#${ROOT_ID} .ppc-toggle i{width:32px; height:18px; border-radius:99px; background:var(--ppc-bg-3); position:relative; transition:background .2s; flex:0 0 auto}
#${ROOT_ID} .ppc-toggle i::after{content:""; position:absolute; top:2px; left:2px; width:14px; height:14px; border-radius:50%; background:#fff; box-shadow:0 1px 3px rgba(0,0,0,.28); transition:transform .22s cubic-bezier(.22,1,.36,1)}
#${ROOT_ID} .ppc-toggle.on{border-color:rgba(124,92,255,.4); color:var(--ppc-violet)}
#${ROOT_ID} .ppc-toggle.on i{background:var(--ppc-violet)}
#${ROOT_ID} .ppc-toggle.on i::after{transform:translateX(14px)}
#${ROOT_ID} .ppc-fbtn{
  display:inline-flex; align-items:center; gap:6px; height:32px; padding:0 12px; border-radius:999px;
  border:1px solid var(--ppc-line); background:var(--ppc-bg); color:var(--ppc-ink-2);
  font-family:inherit; font-size:11.5px; font-weight:800; cursor:pointer; transition:all .16s;
}
#${ROOT_ID} .ppc-fbtn:hover{border-color:rgba(124,92,255,.45); color:var(--ppc-violet); transform:translateY(-1px)}
#${ROOT_ID} .ppc-fbtn.pri{background:linear-gradient(135deg,var(--ppc-violet),var(--ppc-violet-2)); border-color:transparent; color:#fff; box-shadow:0 6px 16px rgba(124,92,255,.28)}
#${ROOT_ID} .ppc-fbtn.pri:hover{color:#fff; filter:brightness(1.07)}
#${ROOT_ID} .ppc-score{
  display:flex; align-items:center; gap:16px; padding:15px; border-radius:18px; margin-bottom:12px;
  background:linear-gradient(125deg,rgba(124,92,255,.12),rgba(34,211,238,.09) 60%,rgba(236,72,153,.08));
  border:1px solid rgba(124,92,255,.2);
}
#${ROOT_ID} .ppc-gauge{position:relative; width:82px; height:82px; flex:0 0 auto}
#${ROOT_ID} .ppc-gauge svg{transform:rotate(-90deg)}
#${ROOT_ID} .ppc-gauge-v{
  position:absolute; inset:0; display:flex; flex-direction:column; align-items:center; justify-content:center;
  font-size:23px; font-weight:800; letter-spacing:-.03em; font-variant-numeric:tabular-nums; color:var(--ppc-ink);
}
#${ROOT_ID} .ppc-gauge-v small{font-size:9px; font-weight:800; letter-spacing:.08em; color:var(--ppc-mute); margin-top:1px}
#${ROOT_ID} .ppc-score-t{font-size:15px; font-weight:800; color:var(--ppc-ink); line-height:1.25}
#${ROOT_ID} .ppc-score-s{font-size:11.5px; font-weight:600; color:var(--ppc-ink-2); margin-top:4px; line-height:1.45}
#${ROOT_ID} .ppc-rank{display:inline-flex; align-items:center; gap:6px; margin-top:8px; height:24px; padding:0 10px; border-radius:999px; background:var(--ppc-bg); border:1px solid var(--ppc-line); font-size:11px; font-weight:800; color:var(--ppc-violet)}
#${ROOT_ID} .ppc-metric{padding:10px 12px; border-radius:14px; border:1px solid var(--ppc-line); background:var(--ppc-bg-2); margin-bottom:8px}
#${ROOT_ID} .ppc-metric-top{display:flex; align-items:baseline; justify-content:space-between; gap:10px}
#${ROOT_ID} .ppc-metric-n{font-size:12px; font-weight:800; color:var(--ppc-ink); display:flex; align-items:center; gap:7px}
#${ROOT_ID} .ppc-dot{width:8px; height:8px; border-radius:3px; background:var(--mc,var(--ppc-violet)); flex:0 0 auto}
#${ROOT_ID} .ppc-metric-v{font-size:12px; font-weight:700; color:var(--ppc-mute); font-variant-numeric:tabular-nums; white-space:nowrap}
#${ROOT_ID} .ppc-metric-v b{color:var(--ppc-ink); font-size:13px; font-weight:800}
#${ROOT_ID} .ppc-mbar{position:relative; height:7px; border-radius:99px; background:var(--ppc-bg-3); overflow:hidden; margin-top:8px}
#${ROOT_ID} .ppc-mbar i{display:block; height:100%; border-radius:99px; background:var(--mc,var(--ppc-violet)); width:0; transition:width .75s cubic-bezier(.22,1,.36,1)}
#${ROOT_ID} .ppc-avg{position:absolute; top:-3px; width:2px; height:13px; border-radius:2px; background:var(--ppc-ink); opacity:.5}
#${ROOT_ID} .ppc-lb{display:flex; align-items:center; gap:10px; padding:8px 11px; border-radius:12px; border:1px solid transparent; cursor:pointer; transition:all .16s; background:transparent; width:100%; font-family:inherit; text-align:left}
#${ROOT_ID} .ppc-lb:hover{background:var(--ppc-bg-2); border-color:var(--ppc-line)}
#${ROOT_ID} .ppc-lb.on{background:rgba(124,92,255,.1); border-color:rgba(124,92,255,.3)}
#${ROOT_ID} .ppc-lb-n{width:20px; font-size:11px; font-weight:800; color:var(--ppc-mute); font-variant-numeric:tabular-nums; flex:0 0 auto}
#${ROOT_ID} .ppc-lb-name{flex:1; min-width:0; font-size:12px; font-weight:700; color:var(--ppc-ink); white-space:nowrap; overflow:hidden; text-overflow:ellipsis}
#${ROOT_ID} .ppc-lb-bar{width:74px; height:6px; border-radius:99px; background:var(--ppc-bg-3); overflow:hidden; flex:0 0 auto}
#${ROOT_ID} .ppc-lb-bar i{display:block; height:100%; border-radius:99px; background:linear-gradient(90deg,var(--ppc-violet),var(--ppc-cyan))}
#${ROOT_ID} .ppc-lb-v{width:26px; text-align:right; font-size:12px; font-weight:800; color:var(--ppc-ink); font-variant-numeric:tabular-nums; flex:0 0 auto}
@media (max-width:520px){
  #${ROOT_ID}{padding:12px !important}
  #${ROOT_ID} .ppc-head{padding:16px 16px 10px}
  #${ROOT_ID} .ppc-tabs{margin:4px 16px 0}
  #${ROOT_ID} .ppc-body{padding:14px 16px 18px}
  #${ROOT_ID} .ppc-ava{width:72px; height:72px}
  #${ROOT_ID} .ppc-name{font-size:18px}
  #${ROOT_ID} .ppc-big{font-size:33px}
  #${ROOT_ID} .ppc-tab{font-size:11.5px}
  #${ROOT_ID} .ppc-lb-bar{width:52px}
}
@media (prefers-reduced-motion:reduce){
  #${ROOT_ID} *, #${ROOT_ID} *::before, #${ROOT_ID} *::after{animation:none !important; transition:none !important}
}
/* Подчёркивание имени в шапке */
.ppc-name-link{position:relative; display:inline-block; cursor:pointer; outline:none}
.ppc-name-link::after{
  content:""; position:absolute; left:0; right:0; bottom:-3px; height:2px;
  background-image:radial-gradient(circle at 1px 1px, currentColor 1px, transparent 1.35px);
  background-size:5px 2px; background-repeat:repeat-x; opacity:.7;
  transform:scaleX(0); transform-origin:right center;
  transition:transform .38s cubic-bezier(.22,1,.36,1), opacity .2s ease;
}
.ppc-name-link:hover::after,.ppc-name-link:focus-visible::after{transform:scaleX(1); transform-origin:left center}
.ppc-name-link:focus-visible{border-radius:4px; box-shadow:0 0 0 3px rgba(124,92,255,.28)}
`;
    document.head.appendChild(s);
  }

  /* ------------------------------------------------------------------ *
   * 2. ДАННЫЕ: полнота анкет, записи за сегодня, внимание, задачи
   * ------------------------------------------------------------------ */
  function hasParentContact(s) {
    const fam = Array.isArray(s.family) ? s.family : [];
    return fam.some(f => f && String(f.phone || "").trim()) || String(s.parentPhone || "").trim() !== "";
  }
  function hasAddress(s) {
    return Boolean(String(s.homeAddress || "").trim() || String(s.address || "").trim() || String(s.room || "").trim());
  }
  function healthOf(list) {
    const total = list.length;
    let noPhoto = 0, noBirth = 0, noParent = 0, noAddr = 0, complete = 0;
    list.forEach(s => {
      if (!s) return;
      const a = !String(s.photo || "").trim();
      const b = !String(s.birthDate || "").trim();
      const c = !hasParentContact(s);
      const d = !hasAddress(s);
      const extra = (typeof getMissingStudentTextFields === "function")
        ? (() => { try { return (getMissingStudentTextFields(s) || []).length > 0; } catch (_) { return false; } })()
        : (!String(s.phone || "").trim() || !String(s.group || "").trim());
      if (a) noPhoto++; if (b) noBirth++; if (c) noParent++; if (d) noAddr++;
      if (!a && !b && !c && !d && !extra) complete++;
    });
    return { total, complete, noPhoto, noBirth, noParent, noAddr, pct: total ? Math.round(complete / total * 100) : 0 };
  }

  const DIARY_KEYS = ["monitoring", "parentMeetings", "psychLogs", "preventiveLogs", "sportLogs", "dormPedagogueLogs", "womensCouncilLogs"];
  const HOUSING_KEYS = ["dormLogs", "rentLogs"];

  function countAuthored(keys, uid, fromIso) {
    const s = st(); let n = 0;
    keys.forEach(k => (Array.isArray(s[k]) ? s[k] : []).forEach(rec => {
      entriesOf(rec).forEach(e => {
        if (!e) return;
        const author = e.authorId || rec.authorId || "";
        if (author !== uid) return;
        if (fromIso && String(e.date || "").slice(0, 10) < fromIso) return;
        n++;
      });
    }));
    return n;
  }
  function countPosts(uid, fromIso) {
    return (Array.isArray(st().tgPosts) ? st().tgPosts : []).filter(p =>
      p && p.authorId === uid && (!fromIso || String(p.date || "").slice(0, 10) >= fromIso)).length;
  }
  function studentStamp(s) {
    if (!s) return 0;
    if (s.createdAt) { const t = Date.parse(s.createdAt); if (!isNaN(t)) return t; }
    const m = String(s.id || "").match(/(\d{13})/);
    return m ? Number(m[1]) : 0;
  }
  function todayBreakdown(u) {
    const t = todayIso();
    const start = new Date(); start.setHours(0, 0, 0, 0);
    const scoped = scopedStudents(u);
    const rows = [];
    const newCards = scoped.filter(s => studentStamp(s) >= start.getTime()).length;
    if (newCards) rows.push([tr("новые анкеты студентов", "yangi talaba anketasi"), newCards]);
    const mon = countAuthored(["monitoring"], u.id, t);
    if (mon) rows.push([tr("записи в мониторинге", "monitoring yozuvlari"), mon]);
    const psych = countAuthored(["psychLogs"], u.id, t);
    if (psych) rows.push([tr("психологические беседы", "psixologik suhbatlar"), psych]);
    const prev = countAuthored(["preventiveLogs"], u.id, t);
    if (prev) rows.push([tr("профилактические записи", "profilaktik yozuvlar"), prev]);
    const par = countAuthored(["parentMeetings"], u.id, t);
    if (par) rows.push([tr("встречи с родителями", "ota-onalar bilan uçraşuvlar"), par]);
    const other = countAuthored(["sportLogs", "dormPedagogueLogs", "womensCouncilLogs"], u.id, t);
    if (other) rows.push([tr("прочие записи дневника", "bösqa kundalik yozuvlari"), other]);
    const visits = countAuthored(HOUSING_KEYS, u.id, t);
    if (visits) rows.push([tr("обходы жилья", "turar joy obxodlari"), visits]);
    const posts = countPosts(u.id, t);
    if (posts) rows.push([tr("посты в Telegram", "Telegram postlari"), posts]);
    const audit = (Array.isArray(st().auditLog) ? st().auditLog : []).filter(a => {
      if (!a || a.actorId !== u.id) return false;
      const ts = Number(a.ts) || Date.parse(a.date || "") || 0;
      return ts >= start.getTime();
    }).length;
    if (audit) rows.push([tr("действия в карточках", "kartalardagi amallar"), audit]);
    return { rows, total: rows.reduce((a, r) => a + r[1], 0) };
  }

  function attentionTiles(u) {
    const s = st();
    const scoped = scopedStudents(u);
    const ids = new Set(scoped.map(x => x && x.id));
    const now = Date.now(), DAY = 86400000;
    const rooms = new Map();
    scoped.forEach(x => { if (x && x.housingType === "dorm" && x.room) rooms.set(String(x.room).trim(), true); });
    const lastRoom = new Map();
    (Array.isArray(s.dormLogs) ? s.dormLogs : []).forEach(d => {
      const r = String(d.room || "").trim(); if (!r) return;
      entriesOf(d).forEach(e => { const t = Date.parse(e.date || ""); if (!isNaN(t)) lastRoom.set(r, Math.max(lastRoom.get(r) || 0, t)); });
    });
    let dormLate = 0;
    rooms.forEach((_, r) => { const t = lastRoom.get(r) || 0; if (!t || now - t > 30 * DAY) dormLate++; });
    let rentLate = 0;
    (Array.isArray(s.rentLogs) ? s.rentLogs : []).forEach(r => {
      const res = Array.isArray(r.residents) ? r.residents : [];
      const mine = isAdminLike(u) || res.some(x => x && ids.has(x.id));
      if (!mine) return;
      let last = 0;
      entriesOf(r).forEach(e => { const t = Date.parse(e.date || ""); if (!isNaN(t)) last = Math.max(last, t); });
      if (!last || now - last > 30 * DAY) rentLate++;
    });
    let monStale = 0;
    (Array.isArray(s.monitoring) ? s.monitoring : []).forEach(m => {
      if (!m || m.status === "closed") return;
      if (!isAdminLike(u) && m.studentId && !ids.has(m.studentId)) return;
      let last = 0;
      entriesOf(m).forEach(e => { const t = Date.parse(e.date || ""); if (!isNaN(t)) last = Math.max(last, t); });
      if (!last || now - last > 14 * DAY) monStale++;
    });
    const h = healthOf(scoped);
    const incomplete = h.total - h.complete;
    return [
      { n: rentLate, c: "#f59e0b", icon: IC.home, d: tr("Аренда без проверки >30 дней", "30 kundan ortiq tekşirilmagan ijara"), go: "students" },
      { n: dormLate, c: "#f97316", icon: IC.block, d: tr("Комнат ТТЖ без обхода >30 дней", "30 kundan ortiq tekşirilmagan yotoqxona"), go: "diaries" },
      { n: monStale, c: "#10b981", icon: IC.alert, d: tr("Мониторинг не обновлялся >14 дней", "14 kundan ortiq yangilanmagan monitoring"), go: "diaries" },
      { n: incomplete, c: "#2563eb", icon: IC.clip, d: tr("Карточек с пробелами в данных", "Ma’lumotlari töliq bölmagan kartalar"), go: "incomplete" }
    ];
  }

  function myTasks(u) {
    const raw = Array.isArray(st().tasks) ? st().tasks : [];
    return raw.filter(t => t && t.status === "active" &&
      ((Array.isArray(t.assignees) && t.assignees.includes(u.id)) || t.authorId === u.id))
      .map(t => {
        const items = Array.isArray(t.items) ? t.items : (Array.isArray(t.checklist) ? t.checklist : []);
        const done = items.filter(i => i && (i.done || i.checked)).length;
        return { raw: t, title: t.title || tr("Без названия", "Nomsiz"), author: userName(t.authorId) || "—",
          deadline: t.deadline || "", items: items.length, done, mine: t.authorId === u.id };
      })
      .sort((a, b) => {
        const da = dayDiff(a.deadline), db = dayDiff(b.deadline);
        return (da === null ? 9999 : da) - (db === null ? 9999 : db);
      });
  }

  /* ------------------------------------------------------------------ *
   * 3. KPI-МОДЕЛЬ
   * ------------------------------------------------------------------ */
  const MC = { students: "#7c5cff", posts: "#2563eb", housing: "#f59e0b", diary: "#10b981", tasks: "#ec4899", mon: "#06b6d4", prev: "#8b5cf6" };
  function metricDefs(u, period) {
    const from = cutoffIso(period);
    const scoped = scopedStudents(u);
    const h = healthOf(scoped);
    const posts = countPosts(u.id, from);
    const visits = countAuthored(HOUSING_KEYS, u.id, from);
    const diary = countAuthored(DIARY_KEYS, u.id, from);
    const mon = countAuthored(["monitoring"], u.id, from);
    const prev = countAuthored(["preventiveLogs"], u.id, from);
    const raw = Array.isArray(st().tasks) ? st().tasks : [];
    const assigned = raw.filter(t => t && Array.isArray(t.assignees) && t.assignees.includes(u.id));
    const doneT = assigned.filter(t => t.status === "done" || t.status === "completed").length;
    const taskPts = assigned.length ? Math.round(doneT / assigned.length * 20) : 20;
    const L = (ru, oz) => tr(ru, oz);
    const cap = (v, target, max) => Math.max(0, Math.min(max, Math.round(v / target * max)));

    const T = [
      { k: "students", n: L("Студенты", "Talabalar"), v: scoped.length, max: 20, p: Math.round(h.pct / 100 * 20), c: MC.students, hint: L(`полнота анкет ${h.pct}%`, `anketa töliqliği ${h.pct}%`) },
      { k: "posts", n: L("Посты", "Postlar"), v: posts, max: 16, p: Math.min(16, posts * 4), c: MC.posts, hint: L("4 балла за пост", "har post uçun 4 ball") },
      { k: "housing", n: L("Жильё", "Turar joy"), v: visits, max: 20, p: Math.min(20, visits * 5), c: MC.housing, hint: L("5 баллов за обход", "har obxod uçun 5 ball") },
      { k: "diary", n: L("Дневник", "Kundalik"), v: diary, max: 24, p: cap(diary, 8, 24), c: MC.diary, hint: L("8 записей = максимум", "8 yozuv = maksimum") },
      { k: "tasks", n: L("Задачи", "Vazifalar"), v: `${doneT}/${assigned.length}`, max: 20, p: taskPts, c: MC.tasks, hint: L("выполнено / назначено", "bajarilgan / biriktirilgan") }
    ];
    if (u.role === "tutor") return T;
    if (u.role === "psychologist") return [
      { k: "mon", n: L("Мониторинг", "Monitoring"), v: mon, max: 25, p: cap(mon, 10, 25), c: MC.mon, hint: L("10 записей = максимум", "10 yozuv = maksimum") },
      { k: "diary", n: L("Беседы", "Suhbatlar"), v: countAuthored(["psychLogs"], u.id, from), max: 30, p: cap(countAuthored(["psychLogs"], u.id, from), 10, 30), c: MC.diary, hint: L("10 бесед = максимум", "10 suhbat = maksimum") },
      { k: "prev", n: L("Профилактика", "Profilaktika"), v: prev, max: 15, p: cap(prev, 6, 15), c: MC.prev, hint: L("6 записей = максимум", "6 yozuv = maksimum") },
      { k: "posts", n: L("Посты", "Postlar"), v: posts, max: 10, p: Math.min(10, posts * 5), c: MC.posts, hint: L("5 баллов за пост", "har post uçun 5 ball") },
      { k: "tasks", n: L("Задачи", "Vazifalar"), v: `${doneT}/${assigned.length}`, max: 20, p: taskPts, c: MC.tasks, hint: L("выполнено / назначено", "bajarilgan / biriktirilgan") }
    ];
    if (u.role === "inspector") return [
      { k: "prev", n: L("Профилактика", "Profilaktika"), v: prev, max: 30, p: cap(prev, 10, 30), c: MC.prev, hint: L("10 записей = максимум", "10 yozuv = maksimum") },
      { k: "mon", n: L("Мониторинг", "Monitoring"), v: mon, max: 20, p: cap(mon, 8, 20), c: MC.mon, hint: L("8 записей = максимум", "8 yozuv = maksimum") },
      { k: "housing", n: L("Обходы", "Obxodlar"), v: visits, max: 20, p: Math.min(20, visits * 5), c: MC.housing, hint: L("5 баллов за обход", "har obxod uçun 5 ball") },
      { k: "posts", n: L("Посты", "Postlar"), v: posts, max: 10, p: Math.min(10, posts * 5), c: MC.posts, hint: L("5 баллов за пост", "har post uçun 5 ball") },
      { k: "tasks", n: L("Задачи", "Vazifalar"), v: `${doneT}/${assigned.length}`, max: 20, p: taskPts, c: MC.tasks, hint: L("выполнено / назначено", "bajarilgan / biriktirilgan") }
    ];
    if (u.role === "dorm_pedagogue") return [
      { k: "housing", n: L("Обходы ТТЖ", "TTJ obxodlari"), v: visits, max: 35, p: cap(visits, 14, 35), c: MC.housing, hint: L("14 обходов = максимум", "14 obxod = maksimum") },
      { k: "mon", n: L("Мониторинг", "Monitoring"), v: mon, max: 20, p: cap(mon, 8, 20), c: MC.mon, hint: L("8 записей = максимум", "8 yozuv = maksimum") },
      { k: "diary", n: L("Дневник", "Kundalik"), v: diary, max: 15, p: cap(diary, 6, 15), c: MC.diary, hint: L("6 записей = максимум", "6 yozuv = maksimum") },
      { k: "posts", n: L("Посты", "Postlar"), v: posts, max: 10, p: Math.min(10, posts * 5), c: MC.posts, hint: L("5 баллов за пост", "har post uçun 5 ball") },
      { k: "tasks", n: L("Задачи", "Vazifalar"), v: `${doneT}/${assigned.length}`, max: 20, p: taskPts, c: MC.tasks, hint: L("выполнено / назначено", "bajarilgan / biriktirilgan") }
    ];
    return [
      { k: "diary", n: L("Записи", "Yozuvlar"), v: diary, max: 35, p: cap(diary, 10, 35), c: MC.diary, hint: L("10 записей = максимум", "10 yozuv = maksimum") },
      { k: "mon", n: L("Мониторинг", "Monitoring"), v: mon, max: 20, p: cap(mon, 8, 20), c: MC.mon, hint: L("8 записей = максимум", "8 yozuv = maksimum") },
      { k: "posts", n: L("Посты", "Postlar"), v: posts, max: 15, p: Math.min(15, posts * 5), c: MC.posts, hint: L("5 баллов за пост", "har post uçun 5 ball") },
      { k: "housing", n: L("Обходы", "Obxodlar"), v: visits, max: 10, p: Math.min(10, visits * 5), c: MC.housing, hint: L("5 баллов за обход", "har obxod uçun 5 ball") },
      { k: "tasks", n: L("Задачи", "Vazifalar"), v: `${doneT}/${assigned.length}`, max: 20, p: taskPts, c: MC.tasks, hint: L("выполнено / назначено", "bajarilgan / biriktirilgan") }
    ];
  }
  function kpiFor(u, period) {
    const defs = metricDefs(u, period);
    let total = defs.reduce((a, d) => a + d.p, 0);
    if (period === "all" && u.role === "tutor" && typeof computeTutorKpiMetrics === "function") {
      try {
        const m = computeTutorKpiMetrics(u);
        if (m && typeof m.total === "number") {
          const map = { students: ["students", "talabalar"], posts: ["posts", "postlar"], housing: ["housing", "turarJoy", "turar"], diary: ["diary", "kundalik"], tasks: ["tasks", "vazifalar"] };
          defs.forEach(d => {
            const keys = map[d.k] || [];
            for (const key of keys) {
              const part = m[key];
              if (!part) continue;
              if (typeof part === "object") {
                if (typeof part.points === "number") d.p = part.points;
                if (part.value !== undefined) d.v = part.value;
                if (typeof part.max === "number") d.max = part.max;
              } else if (typeof part === "number") d.p = part;
              break;
            }
          });
          total = Math.round(m.total);
        }
      } catch (_) {}
    }
    return { defs, total: Math.max(0, Math.min(100, total)) };
  }
  function kpiPeers(role, period) {
    return users().filter(x => x && !isAdminLike(x) && (role === "all" || x.role === role))
      .map(x => ({ u: x, k: kpiFor(x, period) }))
      .sort((a, b) => b.k.total - a.k.total);
  }
  function kpiAverage(role, period) {
    const peers = kpiPeers(role, period);
    if (!peers.length) return null;
    const keys = peers[0].k.defs.map(d => d.k);
    const avg = {};
    keys.forEach(k => {
      let sum = 0, n = 0;
      peers.forEach(p => { const d = p.k.defs.find(x => x.k === k); if (d) { sum += d.p / d.max; n++; } });
      avg[k] = n ? sum / n : 0;
    });
    avg.total = peers.reduce((a, p) => a + p.k.total, 0) / peers.length;
    return avg;
  }

  /* ------------------------------------------------------------------ *
   * 4. СОСТОЯНИЕ И РЕНДЕР
   * ------------------------------------------------------------------ */
  const S = { tab: "profile", kpi: { role: "all", userId: "", sort: "total", period: "all", compare: false, q: "" } };
  let root = null, lastFocus = null;

  function avatarHtml(u, size) {
    const ph = String(u && u.photo || "").trim();
    if (ph) return `<img src="${esc(ph)}" alt="${esc(u.name || "")}" loading="lazy" onerror="this.replaceWith(document.createTextNode('${esc(initials(u.name))}'))">`;
    return esc(initials(u && u.name));
  }

  function paneProfile(u) {
    const scoped = scopedStudents(u);
    const h = healthOf(scoped);
    const bd = todayBreakdown(u);
    const recent = scoped.slice().sort((a, b) => studentStamp(b) - studentStamp(a)).slice(0, 4);
    const rest = Math.max(0, scoped.length - recent.length);
    const barColor = h.pct < 60 ? "linear-gradient(90deg,#ef4444,#f97316)" : h.pct < 80 ? "linear-gradient(90deg,#f59e0b,#fbbf24)" : "linear-gradient(90deg,#10b981,#22d3ee)";
    const need = Math.max(0, Math.ceil(h.total * 0.8) - h.complete);
    const noteText = h.total === 0
      ? tr("Пока нет закреплённых студентов. Добавьте первую анкету — и здесь появится живая аналитика полноты базы.",
           "Hozirça biriktirilgan talabalar yöq. Birinchi anketani qöşing — shu yerda baza töliqliği analitikasi paydo böladi.")
      : need > 0
        ? tr(`Заполните ещё <b>${need}</b> анкет — и полнота базы достигнет <b>80%</b>. Начните с фото и контактов родителей.`,
             `Yana <b>${need}</b> anketani töldiring — baza töliqliği <b>80%</b> ga yetadi. Rasm va ota-ona kontaktlaridan boşlang.`)
        : tr(`База заполнена на <b>${h.pct}%</b> — отличный результат. Поддерживайте актуальность контактов и адресов.`,
             `Baza <b>${h.pct}%</b> töldirilgan — ajoyib natija. Kontakt va manzillarni dolzarb saqlang.`);

    const hintRows = bd.rows.length
      ? bd.rows.map(r => `<div class="ppc-hint-r"><span>${esc(r[0])}</span><b>+${r[1]}</b></div>`).join("")
      : `<div class="ppc-hint-r"><span>${esc(tr("Сегодня записей пока нет", "Bugun yozuvlar hozirça yöq"))}</span><b>0</b></div>`;

    return `<div class="ppc-pane">
      <div class="ppc-idrow">
        <div class="ppc-ava"><div class="ppc-ava-in">${avatarHtml(u)}</div><span class="ppc-ava-dot" title="${esc(tr("В сети", "Onlayn"))}"></span></div>
        <div class="ppc-idtxt">
          <div class="ppc-lbl">${esc(tr("Логин", "Login"))}</div>
          <div class="ppc-login">${esc(u.login || u.id || "—")}</div>
          <div class="ppc-name">${esc(u.name || "—")}</div>
          <div class="ppc-lbl" style="margin-top:9px">${esc(tr("Роль", "Rol"))}</div>
          <div class="ppc-role">${esc(roleLabel(u))}${u.dept ? `<span class="ppc-role-tag">${esc(u.dept)}</span>` : ""}</div>
        </div>
      </div>
      <div class="ppc-hr"></div>
      <div class="ppc-statrow">
        <div>
          <div class="ppc-lbl">${esc(tr("Количество студентов", "Talabalar soni"))}</div>
          <div class="ppc-big">${scoped.length}${isAdminLike(u) ? `<small>${esc(tr("все", "barçasi"))}</small>` : ""}</div>
        </div>
        <div class="ppc-delta-wrap" id="ppcDeltaWrap">
          <button type="button" class="ppc-delta ${bd.total ? "" : "zero"}" id="ppcDelta" aria-describedby="ppcHint">
            ${bd.total ? IC.up : IC.clock}<span>${bd.total ? "+" + bd.total : "0"}</span>
            <span style="font-weight:700;opacity:.8">${esc(tr("сегодня", "bugun"))}</span>
          </button>
          <div class="ppc-hint" id="ppcHint" role="tooltip">
            <div class="ppc-hint-t">${esc(tr("Записи за сегодня", "Bugungi yozuvlar"))}</div>${hintRows}
          </div>
        </div>
      </div>
      <div class="ppc-stackrow">
        <div class="ppc-stack">
          ${recent.map(s => `<button type="button" data-ppc-student="${esc(s.id)}" title="${esc(s.name)}">${s.photo ? `<img src="${esc(s.photo)}" alt="${esc(s.name)}" loading="lazy">` : esc(initials(s.name))}</button>`).join("")}
          ${rest > 0 ? `<button type="button" class="ppc-more" data-ppc-all="1" title="${esc(tr("Все студенты", "Barça talabalar"))}">+${rest > 99 ? "99" : rest}</button>` : ""}
          ${!recent.length ? `<span style="font-size:11.5px;font-weight:600;color:var(--ppc-mute)">${esc(tr("Студентов пока нет", "Talabalar hozirça yöq"))}</span>` : ""}
        </div>
        <button type="button" class="ppc-all" data-ppc-all="1">${esc(tr("Все студенты", "Barça talabalar"))}${IC.arrow}</button>
      </div>
      <div class="ppc-health">
        <div class="ppc-health-top">
          <span class="ppc-pct">${h.pct}%</span>
          <span class="ppc-track"><i class="ppc-fill" data-w="${h.pct}" style="background:${barColor}"></i></span>
          <span class="ppc-health-cap">${esc(tr("анкет заполнено", "anketa töldirilgan"))} (${h.complete}/${h.total})</span>
        </div>
        <div class="ppc-chips">
          <button type="button" class="ppc-chip" data-ppc-gap="photo">${esc(tr("Без фото", "Rasmsiz"))} <b style="color:${h.noPhoto ? "#ef4444" : "#10b981"}">${h.noPhoto}</b></button>
          <button type="button" class="ppc-chip" data-ppc-gap="birth">${esc(tr("Без даты рождения", "Tuğilgan sanasiz"))} <b style="color:${h.noBirth ? "#ef4444" : "#10b981"}">${h.noBirth}</b></button>
          <button type="button" class="ppc-chip" data-ppc-gap="parent">${esc(tr("Без контактов родителей", "Ota-ona kontaktisiz"))} <b style="color:${h.noParent ? "#ef4444" : "#10b981"}">${h.noParent}</b></button>
          <button type="button" class="ppc-chip" data-ppc-gap="addr">${esc(tr("Без адреса", "Manzilsiz"))} <b style="color:${h.noAddr ? "#ef4444" : "#10b981"}">${h.noAddr}</b></button>
        </div>
      </div>
      <div class="ppc-note"><span class="ppc-note-ico">${IC.spark}</span><span>${noteText}</span></div>
    </div>`;
  }

  function paneTasks(u) {
    const tiles = attentionTiles(u);
    const tasks = myTasks(u);
    const late = tasks.filter(t => { const d = dayDiff(t.deadline); return d !== null && d < 0; }).length;
    const tilesHtml = tiles.map((t, i) => `
      <button type="button" class="ppc-tile" style="--tc:${t.c}" data-ppc-go="${t.go}">
        <span class="ppc-tile-ico">${t.icon}</span>
        <span style="min-width:0"><span class="ppc-tile-n" style="display:block">${t.n}</span><span class="ppc-tile-d" style="display:block">${esc(t.d)}</span></span>
      </button>`).join("");
    const tasksHtml = tasks.length ? tasks.map(t => {
      const d = dayDiff(t.deadline);
      let cls = "soon", txt = t.deadline ? String(t.deadline).slice(0, 10) : tr("без срока", "muddatsiz");
      if (d !== null && d < 0) { cls = "late"; txt = tr(`просрочено ${Math.abs(d)} дн.`, `${Math.abs(d)} kun keçikkan`); }
      else if (d === 0) { cls = "today"; txt = tr("сегодня", "bugun"); }
      else if (d !== null && d <= 3) { cls = "soon"; txt = tr(`через ${d} дн.`, `${d} kundan söng`); }
      const pct = t.items ? Math.round(t.done / t.items * 100) : 0;
      return `<div class="ppc-task">
        <div class="ppc-task-top">
          <div style="min-width:0">
            <div class="ppc-task-t">${esc(t.title)}</div>
            <div class="ppc-task-m">${esc(tr("От", "Kimdan"))}: ${esc(t.author)}${t.mine ? " · " + esc(tr("вы автор", "siz muallif")) : ""}</div>
          </div>
          <span class="ppc-due ${cls}">${IC.clock}${esc(txt)}</span>
        </div>
        ${t.items ? `<div class="ppc-task-bar"><i data-w="${pct}"></i></div>` : ""}
        <div class="ppc-task-foot">
          <span class="ppc-mini">${t.items ? esc(tr(`Чек-лист ${t.done}/${t.items}`, `Çek-list ${t.done}/${t.items}`)) : esc(tr("Без чек-листа", "Çek-listsiz"))}</span>
          <button type="button" class="ppc-open-btn" data-ppc-task="${esc(t.raw.id)}">${esc(tr("Открыть", "Oçish"))}${IC.arrow}</button>
        </div>
      </div>`;
    }).join("") : `<div class="ppc-empty">
        <div class="ppc-empty-ico">${IC.check}</div>
        <div class="ppc-empty-t">${esc(tr("Активных задач нет", "Faol vazifalar yöq"))}</div>
        <div class="ppc-empty-s">${esc(tr("Все поручения закрыты. Новые задачи появятся здесь автоматически.", "Barça topşiriqlar yopilgan. Yangi vazifalar shu yerda avtomatik paydo böladi."))}</div>
      </div>`;
    return `<div class="ppc-pane">
      <div class="ppc-sect" style="margin-top:2px">
        <span class="ppc-sect-t">${esc(tr("Требует внимания", "E’tibor talab qiladi"))}</span>
        <span class="ppc-count">${tiles.reduce((a, t) => a + t.n, 0)}</span>
      </div>
      <div class="ppc-grid">${tilesHtml}</div>
      <div class="ppc-sect">
        <span class="ppc-sect-t">${esc(tr("Активные задачи", "Faol vazifalar"))}</span>
        <span class="ppc-count">${tasks.length}${late ? ` · ${late} ${esc(tr("просрочено", "keçikkan"))}` : ""}</span>
      </div>
      ${tasksHtml}
      <div class="ppc-note"><span class="ppc-note-ico">${IC.spark}</span><span>${
        late > 0
          ? tr(`<b>${late}</b> задач с истёкшим сроком. Начните день с них — это быстрее всего поднимет ваш KPI.`, `<b>${late}</b> vazifa muddati ötgan. Kunni oşalardan boşlang — bu KPI ni eng tez kötaradi.`)
          : tasks.length
            ? tr(`В работе <b>${tasks.length}</b> задач, просрочек нет. Отличный темп — держите ритм.`, `İşda <b>${tasks.length}</b> vazifa bor, keçikkişlar yöq. Ajoyib sur’at — ritmni saqlang.`)
            : tr("Свободный фронт работ. Загляните в план обходов — там всегда есть下一个 полезный шаг.", "İş fronti boş. Obxodlar rejasiga qarang — u yerda doim navbatdagi foydali qadam bor.")
      }</span></div>
    </div>`;
  }

  function gaugeHtml(total) {
    const R = 34, C = 2 * Math.PI * R;
    const col = total >= 75 ? "#10b981" : total >= 50 ? "#f59e0b" : "#ef4444";
    return `<div class="ppc-gauge">
      <svg width="82" height="82" viewBox="0 0 82 82">
        <circle cx="41" cy="41" r="${R}" fill="none" stroke="var(--ppc-bg-3)" stroke-width="8"/>
        <circle cx="41" cy="41" r="${R}" fill="none" stroke="${col}" stroke-width="8" stroke-linecap="round"
          stroke-dasharray="${C}" stroke-dashoffset="${C}" data-ring="${(C * (1 - total / 100)).toFixed(1)}"
          style="transition:stroke-dashoffset 1s cubic-bezier(.22,1,.36,1)"/>
      </svg>
      <div class="ppc-gauge-v">${total}<small>/ 100</small></div>
    </div>`;
  }

  function paneKpi(u) {
    const admin = isAdminLike(u);
    if (!S.kpi.userId) S.kpi.userId = admin ? "" : u.id;
    const roleOpts = [{ v: "all", l: tr("Все роли", "Barça rollar") }].concat(
      Object.keys(ROLE_LABELS).filter(r => r !== "admin" && r !== "leadership" && users().some(x => x && x.role === r))
        .map(r => ({ v: r, l: tr(ROLE_LABELS[r][0], ROLE_LABELS[r][1]) })));
    const periodOpts = [
      { v: "all", l: tr("Всё время", "Barça vaqt") },
      { v: "month", l: tr("30 дней", "30 kun") },
      { v: "week", l: tr("7 дней", "7 kun") }
    ];
    const sortOpts = [
      { v: "total", l: tr("По итоговому KPI", "Yakuniy KPI böyiça") },
      { v: "name", l: tr("По имени", "Ism böyiça") },
      { v: "students", l: tr("По студентам", "Talabalar böyiça") },
      { v: "posts", l: tr("По постам", "Postlar böyiça") }
    ];
    const opt = (arr, cur) => arr.map(o => `<option value="${esc(o.v)}"${o.v === cur ? " selected" : ""}>${esc(o.l)}</option>`).join("");

    const filters = admin ? `<div class="ppc-filters">
        <div class="ppc-f ppc-search-wrap"><span class="ppc-f-l">${esc(tr("Поиск сотрудника", "Xodimni qidiriş"))}</span>
          <span class="ppc-search">${IC.search}<input class="ppc-inp" id="ppcQ" type="text" value="${esc(S.kpi.q)}" placeholder="${esc(tr("Имя или логин…", "Ism yoki login…"))}"></span>
        </div>
        <div class="ppc-f"><span class="ppc-f-l">${esc(tr("Роль", "Rol"))}</span><select class="ppc-sel" id="ppcRole">${opt(roleOpts, S.kpi.role)}</select></div>
        <div class="ppc-f"><span class="ppc-f-l">${esc(tr("Сотрудник", "Xodim"))}</span><select class="ppc-sel" id="ppcUser"></select></div>
        <div class="ppc-f"><span class="ppc-f-l">${esc(tr("Период", "Davr"))}</span><select class="ppc-sel" id="ppcPeriod">${opt(periodOpts, S.kpi.period)}</select></div>
        <div class="ppc-f"><span class="ppc-f-l">${esc(tr("Сортировка рейтинга", "Reyting saralovi"))}</span><select class="ppc-sel" id="ppcSort">${opt(sortOpts, S.kpi.sort)}</select></div>
        <div class="ppc-f-row">
          <button type="button" class="ppc-toggle ${S.kpi.compare ? "on" : ""}" id="ppcCmp"><i></i>${esc(tr("Средний балл", "Örtacha ball"))}</button>
          <button type="button" class="ppc-fbtn" id="ppcReset">${IC.reset}${esc(tr("Сбросить", "Tozalaş"))}</button>
          <button type="button" class="ppc-fbtn pri" id="ppcCsv">${IC.dl}${esc(tr("Экспорт CSV", "CSV yuklab oliş"))}</button>
        </div>
      </div>` : `<div class="ppc-filters" style="grid-template-columns:repeat(auto-fit,minmax(min(140px,100%),1fr))">
        <div class="ppc-f"><span class="ppc-f-l">${esc(tr("Период", "Davr"))}</span><select class="ppc-sel" id="ppcPeriod">${opt(periodOpts, S.kpi.period)}</select></div>
        <div class="ppc-f-row" style="grid-column:auto;align-self:end">
          <button type="button" class="ppc-toggle ${S.kpi.compare ? "on" : ""}" id="ppcCmp"><i></i>${esc(tr("Средний балл", "Örtacha ball"))}</button>
          <button type="button" class="ppc-fbtn pri" id="ppcCsv">${IC.dl}CSV</button>
        </div>
      </div>`;

    return `<div class="ppc-pane">${filters}<div id="ppcKpiOut"></div></div>`;
  }

  function kpiTargetUser() {
    const own = me();
    if (!isAdminLike(own)) return own;
    const list = users().filter(x => x && !isAdminLike(x));
    return list.find(x => x.id === S.kpi.userId) || list[0] || own;
  }

  function refreshKpiUserSelect() {
    const sel = root && root.querySelector("#ppcUser");
    if (!sel) return;
    const q = S.kpi.q.trim().toLowerCase();
    const list = users().filter(x => x && !isAdminLike(x) &&
      (S.kpi.role === "all" || x.role === S.kpi.role) &&
      (!q || String(x.name || "").toLowerCase().includes(q) || String(x.login || "").toLowerCase().includes(q)));
    if (!list.length) {
      sel.innerHTML = `<option value="">${esc(tr("Никого не найдено", "Heç kim topilmadi"))}</option>`;
      S.kpi.userId = "";
      return;
    }
    if (!list.some(x => x.id === S.kpi.userId)) S.kpi.userId = list[0].id;
    sel.innerHTML = list.map(x => `<option value="${esc(x.id)}"${x.id === S.kpi.userId ? " selected" : ""}>${esc(x.name)} · ${esc(roleLabel(x))}</option>`).join("");
  }

  function refreshKpiOut() {
    const out = root && root.querySelector("#ppcKpiOut");
    if (!out) return;
    const own = me();
    const target = kpiTargetUser();
    if (!target) {
      out.innerHTML = `<div class="ppc-empty"><div class="ppc-empty-ico">${IC.chart}</div><div class="ppc-empty-t">${esc(tr("Нет данных", "Ma’lumot yöq"))}</div><div class="ppc-empty-s">${esc(tr("Измените фильтры, чтобы увидеть KPI сотрудников.", "Xodimlar KPI sini köriş uçun filtrlarni özgartiring."))}</div></div>`;
      return;
    }
    const k = kpiFor(target, S.kpi.period);
    const peers = kpiPeers(target.role, S.kpi.period);
    const rank = peers.findIndex(p => p.u.id === target.id) + 1;
    const avg = S.kpi.compare ? kpiAverage(target.role, S.kpi.period) : null;
    const periodLbl = S.kpi.period === "week" ? tr("за 7 дней", "7 kun içida") : S.kpi.period === "month" ? tr("за 30 дней", "30 kun içida") : tr("за всё время", "barça vaqt");

    const metrics = k.defs.map(d => {
      const pct = Math.round(d.p / d.max * 100);
      const avgMark = avg && avg[d.k] !== undefined ? `<span class="ppc-avg" style="left:${Math.round(avg[d.k] * 100)}%" title="${esc(tr("Средний балл", "Örtacha ball"))}"></span>` : "";
      return `<div class="ppc-metric" style="--mc:${d.c}">
        <div class="ppc-metric-top">
          <span class="ppc-metric-n"><i class="ppc-dot"></i>${esc(d.n)}</span>
          <span class="ppc-metric-v">${esc(String(d.v))} · <b>${d.p}</b>/${d.max} ${esc(tr("б.", "b."))}</span>
        </div>
        <div class="ppc-mbar"><i data-w="${pct}"></i>${avgMark}</div>
        <div class="ppc-mini" style="margin-top:6px">${esc(d.hint)}</div>
      </div>`;
    }).join("");

    let board = "";
    if (isAdminLike(own)) {
      let list = peers.slice();
      if (S.kpi.sort === "name") list.sort((a, b) => String(a.u.name).localeCompare(String(b.u.name)));
      else if (S.kpi.sort === "students" || S.kpi.sort === "posts") {
        const key = S.kpi.sort;
        const val = p => { const d = p.k.defs.find(x => x.k === key); return d ? Number(d.v) || 0 : 0; };
        list.sort((a, b) => val(b) - val(a));
      }
      const q = S.kpi.q.trim().toLowerCase();
      if (q) list = list.filter(p => String(p.u.name).toLowerCase().includes(q) || String(p.u.login || "").toLowerCase().includes(q));
      board = `<div class="ppc-sect"><span class="ppc-sect-t">${esc(tr("Рейтинг сотрудников", "Xodimlar reytingi"))}</span><span class="ppc-count">${list.length}</span></div>
        ${list.slice(0, 8).map((p, i) => `<button type="button" class="ppc-lb ${p.u.id === target.id ? "on" : ""}" data-ppc-pick="${esc(p.u.id)}">
          <span class="ppc-lb-n">${i + 1}</span>
          <span class="ppc-lb-name">${esc(p.u.name)}</span>
          <span class="ppc-lb-bar"><i style="width:${p.k.total}%"></i></span>
          <span class="ppc-lb-v">${p.k.total}</span>
        </button>`).join("") || `<div class="ppc-mini" style="padding:8px 2px">${esc(tr("Ничего не найдено", "Heç narsa topilmadi"))}</div>`}`;
    } else if (peers.length > 1) {
      board = `<div class="ppc-sect"><span class="ppc-sect-t">${esc(tr("Ваша позиция среди коллег", "Hamkasblar orasidagi örningiz"))}</span><span class="ppc-count">${rank} / ${peers.length}</span></div>
        ${peers.slice(0, 5).map((p, i) => `<div class="ppc-lb ${p.u.id === target.id ? "on" : ""}" style="cursor:default">
          <span class="ppc-lb-n">${i + 1}</span>
          <span class="ppc-lb-name">${esc(p.u.id === own.id ? tr("Вы", "Siz") : p.u.name)}</span>
          <span class="ppc-lb-bar"><i style="width:${p.k.total}%"></i></span>
          <span class="ppc-lb-v">${p.k.total}</span>
        </div>`).join("")}`;
    }

    out.innerHTML = `
      <div class="ppc-score">
        ${gaugeHtml(k.total)}
        <div style="min-width:0">
          <div class="ppc-score-t">${esc(target.name)}</div>
          <div class="ppc-score-s">${esc(roleLabel(target))} · ${esc(periodLbl)}${avg ? `<br>${esc(tr("Средний по роли", "Rol böyiça örtacha"))}: <b>${Math.round(avg.total)}</b>` : ""}</div>
          ${rank ? `<span class="ppc-rank">${IC.chart}${esc(tr("Место", "Örin"))} ${rank} ${esc(tr("из", "/"))} ${peers.length}</span>` : ""}
        </div>
      </div>
      ${metrics}
      ${board}
      <div class="ppc-note"><span class="ppc-note-ico">${IC.spark}</span><span>${
        k.total >= 75
          ? tr(`Показатель <b>${k.total}/100</b> — вы в зелёной зоне. Удерживайте темп по дневнику и обходам.`, `Körsatkiç <b>${k.total}/100</b> — siz yaşil zonada. Kundalik va obxodlar sur’atini saqlang.`)
          : tr(`До зелёной зоны (<b>75</b>) не хватает <b>${Math.max(0, 75 - k.total)}</b> баллов. Быстрее всего их дают обходы жилья и записи дневника.`, `Yaşil zonaga (<b>75</b>) <b>${Math.max(0, 75 - k.total)}</b> ball yetmaydi. Eng tez ballni turar joy obxodlari va kundalik yozuvlari beradi.`)
      }</span></div>`;
    animateBars(out);
  }

  function animateBars(scope) {
    requestAnimationFrame(() => {
      (scope || root).querySelectorAll("[data-w]").forEach(el => { el.style.width = Math.max(0, Math.min(100, Number(el.dataset.w) || 0)) + "%"; });
      (scope || root).querySelectorAll("[data-ring]").forEach(el => { el.style.strokeDashoffset = el.dataset.ring; });
    });
  }

  function renderPane() {
    const u = me(); if (!u || !root) return;
    const body = root.querySelector(".ppc-body");
    const keepScroll = body ? body.scrollTop : 0;
    root.classList.toggle("ppc-wide", S.tab === "kpi" && isAdminLike(u));
    body.innerHTML = S.tab === "profile" ? paneProfile(u) : S.tab === "tasks" ? paneTasks(u) : paneKpi(u);
    if (S.tab === "kpi") { refreshKpiUserSelect(); refreshKpiOut(); bindKpiFilters(); }
    else animateBars(body);
    body.scrollTop = S.tab === "kpi" ? keepScroll : 0;
    moveIndicator();
  }

  function moveIndicator() {
    if (!root) return;
    const tabs = root.querySelector(".ppc-tabs");
    const ind = root.querySelector(".ppc-tab-ind");
    const active = root.querySelector('.ppc-tab[aria-selected="true"]');
    if (!tabs || !ind || !active) return;
    ind.style.left = active.offsetLeft + "px";
    ind.style.width = active.offsetWidth + "px";
  }

  function setTab(id) {
    if (S.tab === id) return;
    S.tab = id;
    root.querySelectorAll(".ppc-tab").forEach(b => b.setAttribute("aria-selected", String(b.dataset.tab === id)));
    sound("tap");
    renderPane();
  }

  /* ------------------------------------------------------------------ *
   * 5. ДЕЙСТВИЯ
   * ------------------------------------------------------------------ */
  function goStudents() {
    closeModal();
    if (typeof switchTab === "function") switchTab("students");
    sound("tap");
  }
  function openStudent(id) {
    closeModal();
    if (typeof switchTab === "function") switchTab("students");
    setTimeout(() => { try { if (typeof openStudentModal === "function") openStudentModal(id); } catch (_) {} }, 260);
  }
  function openTask(id) {
    closeModal();
    try {
      if (typeof switchTab === "function") switchTab("calendar");
      setTimeout(() => {
        try {
          if (typeof activeChatTabId !== "undefined") window.activeChatTabId = "tasks";
          if (typeof activeTaskDiscussionId !== "undefined") window.activeTaskDiscussionId = id;
          if (typeof openTaskDiscussion === "function") openTaskDiscussion(id);
          else if (typeof toggleChatDrawer === "function") toggleChatDrawer(true);
          else toast(tr("Задача открыта в разделе «Календарь»", "Vazifa «Kalendar» bölimida oçildi"));
        } catch (_) {}
      }, 280);
    } catch (_) {}
    sound("tap");
  }
  function goSection(kind) {
    closeModal();
    if (kind === "incomplete" && typeof openIncompleteStudentsAttentionModal === "function") {
      try { openIncompleteStudentsAttentionModal(); return; } catch (_) {}
    }
    if (typeof switchTab === "function") switchTab(kind === "diaries" ? "diaries" : "students");
    sound("tap");
  }
  function gapInfo(kind) {
    const u = me(); const list = scopedStudents(u); const h = healthOf(list);
    const map = {
      photo: [h.noPhoto, tr("без фото", "rasmsiz")],
      birth: [h.noBirth, tr("без даты рождения", "tuğilgan sanasiz")],
      parent: [h.noParent, tr("без контактов родителей", "ota-ona kontaktisiz")],
      addr: [h.noAddr, tr("без адреса", "manzilsiz")]
    };
    const v = map[kind] || [0, ""];
    toast(`${v[0]} ${esc(tr("карточек", "karta"))} ${v[1]} — ${esc(tr("открываю раздел «Студенты»", "«Talabalar» bölimini oçyapman"))}`);
    goStudents();
  }
  function exportCsv() {
    const own = me();
    const rows = [];
    const periodLbl = S.kpi.period;
    if (isAdminLike(own)) {
      rows.push([tr("Сотрудник", "Xodim"), tr("Логин", "Login"), tr("Роль", "Rol"), tr("Период", "Davr"), tr("Итоговый KPI", "Yakuniy KPI")]);
      kpiPeers(S.kpi.role, periodLbl).forEach(p => rows.push([p.u.name, p.u.login || p.u.id, roleLabel(p.u), periodLbl, p.k.total]));
    } else {
      const k = kpiFor(own, periodLbl);
      rows.push([tr("Метрика", "Metrika"), tr("Значение", "Qiymat"), tr("Баллы", "Ball"), tr("Максимум", "Maksimum")]);
      k.defs.forEach(d => rows.push([d.n, String(d.v), d.p, d.max]));
      rows.push([tr("Итого", "Jami"), "", k.total, 100]);
    }
    const csv = "\uFEFF" + rows.map(r => r.map(c => `"${String(c).replace(/"/g, '""')}"`).join(";")).join("\r\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    a.download = `MyTutors_KPI_${todayIso()}.csv`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1500);
    sound("save");
    toast(tr("KPI выгружен в CSV", "KPI CSV ga yuklandi"));
  }

  function bindKpiFilters() {
    const q = root.querySelector("#ppcQ");
    if (q) q.addEventListener("input", () => { S.kpi.q = q.value; refreshKpiUserSelect(); refreshKpiOut(); });
    const role = root.querySelector("#ppcRole");
    if (role) role.addEventListener("change", () => { S.kpi.role = role.value; S.kpi.userId = ""; refreshKpiUserSelect(); refreshKpiOut(); sound("tap"); });
    const us = root.querySelector("#ppcUser");
    if (us) us.addEventListener("change", () => { S.kpi.userId = us.value; refreshKpiOut(); sound("tap"); });
    const per = root.querySelector("#ppcPeriod");
    if (per) per.addEventListener("change", () => { S.kpi.period = per.value; refreshKpiOut(); sound("tap"); });
    const srt = root.querySelector("#ppcSort");
    if (srt) srt.addEventListener("change", () => { S.kpi.sort = srt.value; refreshKpiOut(); sound("tap"); });
    const cmp = root.querySelector("#ppcCmp");
    if (cmp) cmp.addEventListener("click", () => { S.kpi.compare = !S.kpi.compare; cmp.classList.toggle("on", S.kpi.compare); refreshKpiOut(); sound("tap"); });
    const rst = root.querySelector("#ppcReset");
    if (rst) rst.addEventListener("click", () => {
      S.kpi = { role: "all", userId: "", sort: "total", period: "all", compare: false, q: "" };
      renderPane(); sound("tap");
    });
    const csv = root.querySelector("#ppcCsv");
    if (csv) csv.addEventListener("click", exportCsv);
  }

  /* ------------------------------------------------------------------ *
   * 6. МОДАЛКА
   * ------------------------------------------------------------------ */
  function buildRoot() {
    if (root) return root;
    ensureStyles();
    root = document.createElement("div");
    root.id = ROOT_ID;
    root.className = "modal-backdrop ppc-hide";
    root.setAttribute("role", "dialog");
    root.setAttribute("aria-modal", "true");
    root.addEventListener("click", e => { if (e.target === root) closeModal(); });
    document.body.appendChild(root);
    return root;
  }

  function openModal(tab) {
    const u = me(); if (!u) return;
    buildRoot();
    lastFocus = document.activeElement;
    S.tab = tab || "profile";
    if (!isAdminLike(u)) S.kpi.userId = u.id;
    root.setAttribute("aria-label", tr("Мой профиль", "Mening profilim"));
    root.innerHTML = `<div class="ppc-card" role="document">
      <div class="ppc-head">
        <div class="ppc-head-l">
          <span class="ppc-head-ico">${IC.user}</span>
          <div style="min-width:0">
            <div class="ppc-title">${esc(tr("Мой профиль", "Mening profilim"))}</div>
            <div class="ppc-sub">${esc(tr("Личная сводка, задачи и эффективность", "Şaxsiy xulosa, vazifalar va samaradorlik"))}</div>
          </div>
        </div>
        <button type="button" class="ppc-x" id="ppcClose" aria-label="${esc(tr("Закрыть", "Yopiş"))}">${IC.close}</button>
      </div>
      <div class="ppc-tabs" role="tablist">
        <span class="ppc-tab-ind" aria-hidden="true"></span>
        <button type="button" class="ppc-tab" role="tab" data-tab="profile" aria-selected="${S.tab === "profile"}">${esc(tr("Профиль", "Profil"))}</button>
        <button type="button" class="ppc-tab" role="tab" data-tab="tasks" aria-selected="${S.tab === "tasks"}">${esc(tr("Активные задачи", "Faol vazifalar"))}</button>
        <button type="button" class="ppc-tab" role="tab" data-tab="kpi" aria-selected="${S.tab === "kpi"}">KPI</button>
      </div>
      <div class="ppc-body"></div>
    </div>`;
    root.classList.remove("ppc-hide");
    requestAnimationFrame(() => { root.classList.add("ppc-open"); moveIndicator(); });
    root.querySelector("#ppcClose").onclick = closeModal;
    root.querySelectorAll(".ppc-tab").forEach(b => b.onclick = () => setTab(b.dataset.tab));
    root.addEventListener("click", onRootClick);
    renderPane();
    setTimeout(() => { moveIndicator(); const c = root.querySelector("#ppcClose"); if (c) c.focus({ preventScroll: true }); }, 60);
    sound("tap");
  }

  function onRootClick(e) {
    const t = e.target;
    const all = t.closest("[data-ppc-all]"); if (all) { goStudents(); return; }
    const stu = t.closest("[data-ppc-student]"); if (stu) { openStudent(stu.dataset.ppcStudent); return; }
    const gap = t.closest("[data-ppc-gap]"); if (gap) { gapInfo(gap.dataset.ppcGap); return; }
    const go = t.closest("[data-ppc-go]"); if (go) { goSection(go.dataset.ppcGo); return; }
    const task = t.closest("[data-ppc-task]"); if (task) { openTask(task.dataset.ppcTask); return; }
    const pick = t.closest("[data-ppc-pick]");
    if (pick) { S.kpi.userId = pick.dataset.ppcPick; const sel = root.querySelector("#ppcUser"); if (sel) sel.value = S.kpi.userId; refreshKpiOut(); sound("tap"); return; }
    const delta = t.closest("#ppcDelta");
    if (delta) { const w = root.querySelector("#ppcDeltaWrap"); if (w) w.classList.toggle("ppc-hint-on"); return; }
  }

  function closeModal() {
    if (!root || root.classList.contains("ppc-hide")) return;
    root.classList.remove("ppc-open");
    sound("tap");
    setTimeout(() => {
      root.classList.add("ppc-hide");
      root.innerHTML = "";
      if (lastFocus && lastFocus.focus) { try { lastFocus.focus({ preventScroll: true }); } catch (_) {} }
    }, reduceMotion() ? 0 : 240);
  }

  document.addEventListener("keydown", e => {
    if (!root || root.classList.contains("ppc-hide")) return;
    if (e.key === "Escape") { e.preventDefault(); closeModal(); return; }
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      const tabs = ["profile", "tasks", "kpi"];
      const i = tabs.indexOf(S.tab);
      const n = e.key === "ArrowRight" ? (i + 1) % 3 : (i + 2) % 3;
      if (document.activeElement && document.activeElement.classList.contains("ppc-tab")) { e.preventDefault(); setTab(tabs[n]); const b = root.querySelector(`[data-tab="${tabs[n]}"]`); if (b) b.focus(); }
    }
    if (e.key === "Tab") {
      const f = root.querySelectorAll('button,[href],input,select,textarea,[tabindex]:not([tabindex="-1"])');
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  window.addEventListener("resize", () => { if (root && !root.classList.contains("ppc-hide")) moveIndicator(); }, { passive: true });

  /* ------------------------------------------------------------------ *
   * 7. ИМЯ В ШАПКЕ: обёртка + подчёркивание
   * ------------------------------------------------------------------ */
  function findNameEl() {
    const u = me(); if (!u || !u.name) return null;
    const header = document.querySelector("header.topbar") || document.querySelector(".topbar") || document.body;
    const target = String(u.name).trim();
    let best = null;
    header.querySelectorAll("span,div,strong,b,p,a,button,h1,h2,h3").forEach(el => {
      if (el.dataset.ppcBound) return;
      if (el.closest("#" + ROOT_ID)) return;
      const txt = (el.textContent || "").trim();
      if (txt !== target) return;
      const deeper = Array.from(el.children).some(c => (c.textContent || "").trim() === target);
      if (deeper) return;
      best = el;
    });
    return best;
  }
  function bindName() {
    const el = findNameEl();
    if (!el) return;
    el.dataset.ppcBound = "1";
    const wrap = document.createElement("span");
    wrap.className = "ppc-name-link";
    wrap.setAttribute("role", "button");
    wrap.setAttribute("tabindex", "0");
    wrap.setAttribute("title", tr("Открыть мой профиль", "Mening profilimni oçiş"));
    while (el.firstChild) wrap.appendChild(el.firstChild);
    el.appendChild(wrap);
    const open = ev => { ev.preventDefault(); ev.stopPropagation(); openModal("profile"); };
    wrap.addEventListener("click", open, true);
    wrap.addEventListener("keydown", ev => { if (ev.key === "Enter" || ev.key === " ") open(ev); });
  }

  let bindT = null;
  function scheduleBind() {
    if (bindT) return;
    bindT = setTimeout(() => { bindT = null; try { bindName(); } catch (_) {} }, 220);
  }
  if (typeof MutationObserver !== "undefined") {
    new MutationObserver(scheduleBind).observe(document.body, { childList: true, subtree: true });
  }
  ["renderAllViews", "updateHeaderAndGreeting", "setLanguage", "renderProfileSection"].forEach(fn => {
    const orig = window[fn];
    if (typeof orig !== "function" || orig.__ppcWrapped) return;
    const w = function () {
      const r = orig.apply(this, arguments);
      try {
        scheduleBind();
        if (root && !root.classList.contains("ppc-hide")) {
          const ttl = root.querySelector(".ppc-title"); if (ttl) ttl.textContent = tr("Мой профиль", "Mening profilim");
          const sub = root.querySelector(".ppc-sub"); if (sub) sub.textContent = tr("Личная сводка, задачи и эффективность", "Şaxsiy xulosa, vazifalar va samaradorlik");
          const labels = { profile: tr("Профиль", "Profil"), tasks: tr("Активные задачи", "Faol vazifalar"), kpi: "KPI" };
          root.querySelectorAll(".ppc-tab").forEach(b => { b.textContent = labels[b.dataset.tab]; });
          renderPane();
        }
      } catch (_) {}
      return r;
    };
    w.__ppcWrapped = true;
    window[fn] = w;
  });

  const origGS = window.renderGlobalSearchResults;
  if (typeof origGS === "function" && !origGS.__ppcWrapped) {
    const w = function (q) {
      const s = String(q || "").trim().toLowerCase();
      const box = document.getElementById("globalSearchResults");
      if (box && (s.startsWith("/профиль") || s.startsWith("/profil") || s.startsWith("/kpi"))) {
        box.innerHTML = `<div class="gs-group-title">${esc(tr("Мой профиль", "Mening profilim"))}</div>
          <div class="gs-item" onclick="closeModal('globalSearchModal'); window.openMyProfileCard('${s.startsWith("/kpi") ? "kpi" : "profile"}');">
            <div><div class="gs-item-title">${esc(tr("Открыть карточку профиля", "Profil kartasini oçiş"))}</div>
            <div class="gs-item-sub">${esc(tr("Профиль · Активные задачи · KPI", "Profil · Faol vazifalar · KPI"))}</div></div>
            <span class="badge-pill">${esc(tr("Профиль", "Profil"))}</span></div>`;
        return;
      }
      return origGS.apply(this, arguments);
    };
    w.__ppcWrapped = true;
    window.renderGlobalSearchResults = w;
  }

  window.openMyProfileCard = openModal;
  window.closeMyProfileCard = closeModal;

  ensureStyles();
  scheduleBind();
  if (me()) bindName();
})();