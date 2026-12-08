// ==================== MYTUTORS LIVE OPS PACK (js/portal-live-ops.js) ====================
// Подключается после js/dashboard-layout-pro.js. Три независимых блока:
// 1. CELEBRATE — лёгкий canvas-салют на позитивные события.
// 2. TEAM RADAR — живой радар команды (Firebase presence + auditLog).
// 3. ROUTE BUILDER — конструктор маршрута обхода (карта, Google Maps, DOCX, календарь).
// v3:
//  • Плашка режима радара: цвет пульсации совпадает с цветом плашки (LIVE / по журналу),
//    корректные цвета в светлой и тёмной теме.
//  • Имя профиля в сторис «Итоги недели» больше не обрезается до «Z.» —
//    подставляется полное короткое имя как в шапке дашборда («Z. Vaxobov»).
(function initPortalLiveOps() {
  if (window.__portalLiveOpsLoaded) return;
  window.__portalLiveOpsLoaded = true;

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
  function scoped() {
    try { if (typeof getRoleScopedStudents === "function") return getRoleScopedStudents() || []; } catch (_) {}
    const st = getState(); return Array.isArray(st.students) ? st.students : [];
  }
  function toast(msg, opts) { try { if (typeof showToast === "function") showToast(msg, opts); } catch (_) {} }
  function sound(k) { try { if (window.portalUiSounds) window.portalUiSounds.play(k); } catch (_) {} }
  function reduced() { try { return window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (_) { return false; } }
  function accentHex() {
    try { const v = getComputedStyle(document.body).getPropertyValue("--accent").trim(); if (v) return v; } catch (_) {}
    return "#ff6b3d";
  }
  function relTime(ts) {
    const d = Math.max(0, Date.now() - Number(ts || 0));
    const m = Math.floor(d / 60000);
    if (m < 1) return tr("только что", "hozirgina");
    if (m < 60) return `${m} ${tr("мин назад", "daq oldin")}`;
    const h = Math.floor(m / 60);
    if (h < 24) return `${h} ${tr("ч назад", "soat oldin")}`;
    return `${Math.floor(h / 24)} ${tr("дн назад", "kun oldin")}`;
  }
  function hashStr(s) {
    let h = 2166136261;
    for (let i = 0; i < String(s).length; i++) { h ^= String(s).charCodeAt(i); h = Math.imul(h, 16777619); }
    return Math.abs(h >>> 0);
  }
  function userName(uid) {
    const u = (getState().users || []).find(x => x && x.id === uid);
    return u ? u.name : String(uid || "—");
  }
  function userRole(uid) {
    const u = (getState().users || []).find(x => x && x.id === uid);
    if (!u) return "";
    try { if (typeof localizeRoleTitle === "function") return localizeRoleTitle(u.role, u.roleTitle); } catch (_) {}
    return u.role || "";
  }
  function initials(name) {
    return String(name || "?").trim().split(/\s+/).slice(0, 2).map(w => w[0] || "").join("").toUpperCase();
  }
  function fmtKm(m) { return m < 950 ? `${Math.round(m)} ${tr("м", "m")}` : `${(m / 1000).toFixed(1)} ${tr("км", "km")}`; }
  function fmtMin(min) {
    const h = Math.floor(min / 60), m = Math.round(min % 60);
    return h ? `${h} ${tr("ч", "soat")} ${m} ${tr("мин", "daq")}` : `${m} ${tr("мин", "daq")}`;
  }
  function haversine(a, b) {
    const R = 6371000, toR = Math.PI / 180;
    const dLat = (b.lat - a.lat) * toR, dLng = (b.lng - a.lng) * toR;
    const s = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * toR) * Math.cos(b.lat * toR) * Math.sin(dLng / 2) ** 2;
    return 2 * R * Math.asin(Math.sqrt(s));
  }

  // Защита от самопетли MutationObserver: наши собственные DOM-правки не должны
  // запускать повторный syncLiveOps (именно это вызывало мерцание радара).
  let _loRendering = false;
  function withLoGuard(fn) {
    _loRendering = true;
    try { fn(); } finally { setTimeout(() => { _loRendering = false; }, 0); }
  }
  const LO_OWN_SEL = "#loRadarHost, #loRouteModal, .lo-tip, .lo-pop, #loConfettiCanvas, #loRadarSettingsRow";
  function isLoOwnNode(n) {
    try { return !!(n && n.closest && n.closest(LO_OWN_SEL)); } catch (_) { return false; }
  }

  const LO_IC = {
    radar: `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0"/><path d="M12 12m-4.5 0a4.5 4.5 0 1 0 9 0a4.5 4.5 0 1 0 -9 0"/><path d="M12 12l6.3 -6.3"/><path d="M12 12h.01"/></svg>`,
    route: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M3 17m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/><path d="M17 7m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/><path d="M5 17h6a4 4 0 0 0 4 -4v-2a4 4 0 0 1 4 -4h0"/></svg>`,
    chev: `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6l6 -6"/></svg>`,
    eyeOff: `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.585 10.587a2 2 0 0 0 2.829 2.828"/><path d="M16.681 16.673a8.717 8.717 0 0 1 -4.681 1.327c-3.6 0 -6.6 -2 -9 -6c1.272 -2.12 2.712 -3.678 4.32 -4.674m2.86 -1.146a9.055 9.055 0 0 1 1.82 -.18c3.6 0 6.6 2 9 6c-.666 1.11 -1.379 2.067 -2.138 2.87"/><path d="M3 3l18 18"/></svg>`,
    chat: `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M3 20l1.3 -3.9a9 8 0 1 1 3.4 2.9l-4.7 1"/></svg>`,
    at: `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 12m-4 0a4 4 0 1 0 8 0a4 4 0 1 0 -8 0"/><path d="M16 12v1.5a2.5 2.5 0 0 0 5 0v-1.5a9 9 0 1 0 -5.5 8.28"/></svg>`,
    pin: `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11a3 3 0 1 0 6 0a3 3 0 0 0 -6 0"/><path d="M17.657 16.657l-4.243 4.243a2 2 0 0 1 -2.827 0l-4.244 -4.243a8 8 0 1 1 11.314 0z"/></svg>`,
    walk: `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M13 4m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"/><path d="M7 21l3 -4"/><path d="M16 21l-2 -4l-3 -3l1 -6"/><path d="M6 12l2 -3l4 -1l3 3l3 1"/></svg>`,
    doc: `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3v4a1 1 0 0 0 1 1h4"/><path d="M17 21h-10a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2h7l5 5v11a2 2 0 0 1 -2 2z"/><path d="M9 9h1"/><path d="M9 13h6"/><path d="M9 17h6"/></svg>`,
    cal: `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5m0 2a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2z"/><path d="M16 3v4"/><path d="M8 3v4"/><path d="M4 11h16"/></svg>`,
    copy: `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M8 8m0 2a2 2 0 0 1 2 -2h8a2 2 0 0 1 2 2v8a2 2 0 0 1 -2 2h-8a2 2 0 0 1 -2 -2z"/><path d="M16 8v-2a2 2 0 0 0 -2 -2h-8a2 2 0 0 0 -2 2v8a2 2 0 0 0 2 2h2"/></svg>`,
    geo: `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 12m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"/><path d="M12 2v3"/><path d="M12 19v3"/><path d="M2 12h3"/><path d="M19 12h3"/></svg>`,
    drag: `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M9 5h.01"/><path d="M9 12h.01"/><path d="M9 19h.01"/><path d="M15 5h.01"/><path d="M15 12h.01"/><path d="M15 19h.01"/></svg>`
  };

  // ---------- 1. СТИЛИ ----------
  function ensureLiveOpsStyles() {
    let st = document.getElementById("liveOpsStyles");
    if (!st) { st = document.createElement("style"); st.id = "liveOpsStyles"; document.head.appendChild(st); }
    st.textContent = `
      :root { --lo-cyan:#06b6d4; --lo-emerald:#10b981; --lo-amber:#f59e0b; --lo-violet:#7c3aed; --lo-magenta:#db2777; }
      #loConfettiCanvas { position: fixed; inset: 0; width: 100%; height: 100%; pointer-events: none; z-index: 4200; }
      .lo-scroll::-webkit-scrollbar { width: 7px; height: 7px; }
      .lo-scroll::-webkit-scrollbar-track { background: var(--surface-alt); border-radius: 99px; }
      .lo-scroll::-webkit-scrollbar-thumb { background: rgba(var(--accent-rgb,255,107,61),.4); border-radius: 99px; }
      .lo-scroll::-webkit-scrollbar-thumb:hover { background: rgba(var(--accent-rgb,255,107,61),.7); }
      .lo-scroll { scrollbar-width: thin; scrollbar-color: rgba(var(--accent-rgb,255,107,61),.45) var(--surface-alt); }

      /* ===== РАДАР ===== */
      #loRadarHost { margin: 20px 0 0; }
      .lo-radar-card { position: relative; overflow: hidden; }
      .lo-radar-card::before {
        content: ""; position: absolute; inset: 0; pointer-events: none;
        background: radial-gradient(46% 90% at 12% 0%, rgba(6,182,212,.10), transparent 62%),
                    radial-gradient(40% 80% at 92% 100%, rgba(16,185,129,.09), transparent 60%);
      }
      .lo-radar-grid { display: grid; grid-template-columns: minmax(280px, 420px) minmax(0,1fr); gap: 18px; position: relative; }
      @media (max-width: 980px) { .lo-radar-grid { grid-template-columns: 1fr; } }
      .lo-radar-stage { position: relative; aspect-ratio: 1/1; min-height: 320px; border-radius: 18px;
        background: radial-gradient(circle at 50% 50%, rgba(6,182,212,.07), var(--surface-alt) 72%);
        border: 1px solid var(--border); overflow: hidden; }
      body.dark .lo-radar-stage { background: radial-gradient(circle at 50% 50%, rgba(6,182,212,.12), #0b1220 74%); }
      .lo-radar-stage canvas { position: absolute; inset: 0; width: 100%; height: 100%; }
      .lo-blip { position: absolute; transform: translate(-50%,-50%); width: 34px; height: 34px; border-radius: 50%;
        border: 2px solid var(--surface); background: var(--surface-alt); color: var(--text);
        display: inline-flex; align-items: center; justify-content: center; cursor: pointer; padding: 0;
        font: 800 11px/1 inherit; font-family: inherit; overflow: hidden; z-index: 3;
        box-shadow: 0 4px 12px rgba(15,23,42,.18);
        transition: left .5s cubic-bezier(.22,1,.36,1), top .5s cubic-bezier(.22,1,.36,1),
                    transform .16s ease, box-shadow .2s ease, opacity .3s ease, filter .3s ease; }
      .lo-blip img { width: 100%; height: 100%; object-fit: cover; }
      .lo-blip:hover, .lo-blip:focus-visible { transform: translate(-50%,-50%) scale(1.16); z-index: 8; }
      .lo-blip.online { border-color: var(--lo-emerald); }
      .lo-blip.away { border-color: var(--lo-amber); opacity: .85; }
      .lo-blip.off { border-color: var(--border); opacity: .55; filter: grayscale(.6); }
      .lo-blip.me { border-color: var(--accent,#ff6b3d); box-shadow: 0 0 0 4px rgba(var(--accent-rgb,255,107,61),.22); }
      .lo-blip.ping::after { content: ""; position: absolute; inset: -2px; border-radius: 50%;
        border: 2px solid rgba(6,182,212,.7); animation: loPing 1.1s ease-out forwards; }
      @keyframes loPing { from { transform: scale(1); opacity: .8; } to { transform: scale(2); opacity: 0; } }
      .lo-radar-legend { position: absolute; left: 10px; bottom: 8px; display: flex; gap: 8px; flex-wrap: wrap; z-index: 4; }
      .lo-legend-chip { display: inline-flex; align-items: center; gap: 5px; font-size: 10px; font-weight: 800;
        padding: 3px 8px; border-radius: 999px; background: rgba(var(--surface-rgb,255,255,255),.82);
        border: 1px solid var(--border); color: var(--text-muted); backdrop-filter: blur(6px); }
      body.dark .lo-legend-chip { background: rgba(15,23,42,.72); }
      .lo-legend-dot { width: 7px; height: 7px; border-radius: 50%; }

      /* Плашка режима: цвет текста, фона, точки и пульсации всегда согласованы */
      .lo-live-chip {
        --lo-live-glow: 16,185,129;
        display: inline-flex; align-items: center; gap: 6px; height: 26px; padding: 0 11px; border-radius: 999px;
        font-size: 11px; font-weight: 800; white-space: nowrap;
        background: rgba(16,185,129,.13); border: 1px solid rgba(16,185,129,.34); color: #059669;
      }
      .lo-live-chip.journal {
        --lo-live-glow: 245,158,11;
        background: rgba(245,158,11,.13); border-color: rgba(245,158,11,.34); color: #d97706;
      }
      body.dark .lo-live-chip { color: #34d399; background: rgba(16,185,129,.16); border-color: rgba(16,185,129,.38); }
      body.dark .lo-live-chip.journal {
        --lo-live-glow: 251,191,36;
        color: #fbbf24; background: rgba(245,158,11,.16); border-color: rgba(245,158,11,.42);
      }
      .lo-live-dot { width: 7px; height: 7px; border-radius: 50%; background: currentColor; flex-shrink: 0;
        animation: loLive 2.4s ease-in-out infinite; }
      @keyframes loLive {
        0%,100% { box-shadow: 0 0 0 0 rgba(var(--lo-live-glow),.45); }
        55% { box-shadow: 0 0 0 5px rgba(var(--lo-live-glow),0); }
      }

      .lo-feed-list { display: flex; flex-direction: column; gap: 7px; max-height: 340px; min-height: 0;
        overflow-y: auto; overscroll-behavior: contain; padding-right: 6px; }
      .lo-feed-row { display: flex; align-items: center; gap: 10px; padding: 8px 10px; border-radius: 12px;
        background: var(--surface-alt); border: 1px solid var(--border); cursor: pointer;
        transition: border-color .15s ease, transform .15s ease; }
      .lo-feed-row:hover { border-color: rgba(6,182,212,.55); transform: translateY(-1px); }
      .lo-feed-av { width: 30px; height: 30px; border-radius: 50%; flex-shrink: 0; overflow: hidden;
        display: inline-flex; align-items: center; justify-content: center; font-size: 11px; font-weight: 800;
        background: rgba(6,182,212,.14); color: #0891b2; }
      .lo-feed-av img { width: 100%; height: 100%; object-fit: cover; }
      .lo-feed-main { flex: 1; min-width: 0; }
      .lo-feed-title { font-size: 12.5px; font-weight: 700; color: var(--text); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      .lo-feed-sub { font-size: 11px; color: var(--text-muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      .lo-feed-time { font-size: 10.5px; font-weight: 700; color: var(--text-muted); white-space: nowrap; }
      .lo-tip { position: fixed; z-index: 4300; max-width: 280px; padding: 11px 13px; border-radius: 14px;
        background: var(--surface); border: 1px solid var(--border); box-shadow: 0 16px 40px rgba(15,23,42,.22);
        pointer-events: none; }
      .lo-tip-name { font-size: 13px; font-weight: 800; color: var(--text); }
      .lo-tip-meta { font-size: 11px; color: var(--text-muted); margin-top: 2px; }
      .lo-tip-act { font-size: 11.5px; color: var(--text); margin-top: 7px; padding-top: 7px; border-top: 1px dashed var(--border); line-height: 1.4; }
      .lo-pop { position: fixed; z-index: 4310; width: 232px; padding: 10px; border-radius: 15px;
        background: var(--surface); border: 1px solid var(--border); box-shadow: 0 18px 46px rgba(15,23,42,.26); }
      .lo-pop-head { display: flex; align-items: center; gap: 9px; padding: 2px 4px 9px; border-bottom: 1px solid var(--border); margin-bottom: 8px; }
      .lo-pop-av { width: 34px; height: 34px; border-radius: 50%; overflow: hidden; flex-shrink: 0;
        display: inline-flex; align-items: center; justify-content: center; font-weight: 800; font-size: 12px;
        background: rgba(var(--accent-rgb,255,107,61),.14); color: var(--accent,#ff6b3d); }
      .lo-pop-av img { width: 100%; height: 100%; object-fit: cover; }
      .lo-pop-btn { display: flex; align-items: center; gap: 8px; width: 100%; padding: 8px 10px; border-radius: 10px;
        border: none; background: transparent; color: var(--text); font-family: inherit; font-size: 12.5px; font-weight: 700;
        cursor: pointer; transition: background .14s ease; text-align: left; }
      .lo-pop-btn:hover { background: var(--surface-alt); color: var(--accent,#ff6b3d); }

      /* ===== МАРШРУТ ===== */
      #loRouteModal { z-index: 1520 !important; }
      #loRouteModal .modal-box { max-width: 1120px; width: min(97vw, 1120px); max-height: 94vh; display: flex; flex-direction: column; overflow: hidden; }
      .lo-route-head { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 15px 20px;
        background: linear-gradient(120deg, rgba(245,158,11,.12), rgba(37,99,235,.08) 60%, transparent);
        border-bottom: 1px solid var(--border); }
      .lo-route-head-left { display: flex; align-items: center; gap: 12px; min-width: 0; }
      .lo-route-ico { width: 44px; height: 44px; border-radius: 14px; flex-shrink: 0; color: #fff;
        display: inline-flex; align-items: center; justify-content: center;
        background: linear-gradient(135deg, #f59e0b, #2563eb); box-shadow: 0 8px 20px rgba(37,99,235,.3); }
      .lo-route-title { font-size: 16px; font-weight: 800; color: var(--text); }
      .lo-route-sub { font-size: 12px; color: var(--text-muted); margin-top: 2px; }
      .lo-route-controls { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; padding: 11px 20px;
        border-bottom: 1px solid var(--border); background: var(--surface-alt); }
      .lo-ctl { display: inline-flex; align-items: center; gap: 6px; height: 34px; padding: 0 10px; border-radius: 11px;
        border: 1px solid var(--border); background: var(--surface); font-size: 12px; font-weight: 700; color: var(--text); }
      .lo-ctl select { border: none; background: transparent; color: var(--text); font-family: inherit; font-size: 12px; font-weight: 700; outline: none; cursor: pointer; }
      .lo-ctl input[type="number"] { width: 46px; border: none; background: transparent; color: var(--text); font-family: inherit; font-size: 12.5px; font-weight: 800; outline: none; text-align: center; }
      .lo-ctl-step { width: 20px; height: 20px; border-radius: 6px; border: 1px solid var(--border); background: var(--surface-alt);
        color: var(--text); cursor: pointer; font-size: 12px; font-weight: 800; line-height: 1; display: inline-flex; align-items: center; justify-content: center; }
      .lo-ctl-step:hover { border-color: var(--accent,#ff6b3d); color: var(--accent,#ff6b3d); }
      .lo-switch { display: inline-flex; align-items: center; gap: 7px; height: 34px; padding: 0 11px; border-radius: 11px;
        border: 1px solid var(--border); background: var(--surface); cursor: pointer; font-size: 12px; font-weight: 700; color: var(--text-muted);
        transition: all .16s ease; }
      .lo-switch .lo-sw-track { width: 30px; height: 17px; border-radius: 999px; background: var(--border); position: relative; transition: background .18s ease; flex-shrink: 0; }
      .lo-switch .lo-sw-track::after { content: ""; position: absolute; top: 2px; left: 2px; width: 13px; height: 13px; border-radius: 50%; background: #fff; transition: transform .2s cubic-bezier(.22,1,.36,1); box-shadow: 0 1px 3px rgba(0,0,0,.3); }
      .lo-switch.on { color: var(--text); border-color: rgba(var(--accent-rgb,255,107,61),.45); }
      .lo-switch.on .lo-sw-track { background: var(--accent,#ff6b3d); }
      .lo-switch.on .lo-sw-track::after { transform: translateX(13px); }
      .lo-route-body { display: grid; grid-template-columns: minmax(300px, 380px) minmax(0,1fr); gap: 0; flex: 1; min-height: 0; }
      @media (max-width: 900px) { .lo-route-body { grid-template-columns: 1fr; overflow-y: auto; } }
      .lo-stops-pane { border-right: 1px solid var(--border); display: flex; flex-direction: column; min-height: 0; }
      @media (max-width: 900px) { .lo-stops-pane { border-right: none; border-bottom: 1px solid var(--border); } }
      .lo-stops-tools { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; padding: 11px 14px; border-bottom: 1px solid var(--border); }
      .lo-stops-search { flex: 1 1 130px; height: 32px; border-radius: 10px; border: 1px solid var(--border); background: var(--surface-alt);
        color: var(--text); font-family: inherit; font-size: 12px; padding: 0 10px; outline: none; }
      .lo-stops-search:focus { border-color: var(--accent,#ff6b3d); }
      .lo-stops-list { flex: 1; min-height: 0; overflow-y: auto; padding: 10px 12px; display: flex; flex-direction: column; gap: 7px; }
      @media (max-width: 900px) { .lo-stops-list { max-height: 300px; } }
      .lo-stop { display: flex; align-items: flex-start; gap: 9px; padding: 9px 10px; border-radius: 13px;
        background: var(--surface-alt); border: 1px solid var(--border); transition: border-color .15s ease, opacity .15s ease; }
      .lo-stop.sel { border-color: rgba(37,99,235,.5); background: rgba(37,99,235,.06); }
      .lo-stop.dragover { border-color: var(--accent,#ff6b3d); box-shadow: 0 0 0 2px rgba(var(--accent-rgb,255,107,61),.25); }
      .lo-stop-num { width: 24px; height: 24px; border-radius: 50%; flex-shrink: 0; margin-top: 1px;
        display: inline-flex; align-items: center; justify-content: center; font-size: 11px; font-weight: 800;
        background: var(--border); color: var(--text-muted); }
      .lo-stop.sel .lo-stop-num { background: linear-gradient(135deg,#f59e0b,#2563eb); color: #fff; }
      .lo-stop-main { flex: 1; min-width: 0; }
      .lo-stop-title { font-size: 12.5px; font-weight: 800; color: var(--text); display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }
      .lo-stop-sub { font-size: 11px; color: var(--text-muted); margin-top: 2px; line-height: 1.4; }
      .lo-stop-kind { font-size: 9.5px; font-weight: 800; padding: 1px 7px; border-radius: 999px; }
      .lo-stop-kind.dorm { background: rgba(37,99,235,.13); color: #2563eb; }
      .lo-stop-kind.rent { background: rgba(16,185,129,.13); color: #059669; }
      .lo-stop-kind.nogeo { background: rgba(245,158,11,.15); color: #d97706; }
      .lo-stop-check { width: 17px; height: 17px; margin-top: 3px; accent-color: var(--accent,#ff6b3d); cursor: pointer; flex-shrink: 0; }
      .lo-stop-drag { cursor: grab; color: var(--text-muted); opacity: .6; padding: 2px; flex-shrink: 0; }
      .lo-stop-drag:active { cursor: grabbing; }
      .lo-map-pane { position: relative; min-height: 380px; display: flex; flex-direction: column; }
      .lo-map-wrap { flex: 1; min-height: 320px; position: relative; background: var(--surface-alt); }
      .lo-map-wrap .leaflet-container { position: absolute; inset: 0; width: 100%; height: 100%; background: var(--surface-alt); font-family: inherit; }
      .lo-map-fallback { position: absolute; inset: 0; width: 100%; height: 100%; }
      .lo-map-hint { position: absolute; top: 10px; left: 10px; z-index: 500; padding: 6px 11px; border-radius: 999px;
        background: rgba(var(--surface-rgb,255,255,255),.9); border: 1px solid var(--border); font-size: 11px; font-weight: 700;
        color: var(--text-muted); backdrop-filter: blur(6px); pointer-events: none; }
      body.dark .lo-map-hint { background: rgba(15,23,42,.8); }
      .lo-map-hint.pick { color: #d97706; border-color: rgba(245,158,11,.5); pointer-events: auto; cursor: pointer; }
      .lo-route-stats { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; padding: 11px 16px; border-top: 1px solid var(--border); background: var(--surface); }
      .lo-stat-chip { display: inline-flex; align-items: center; gap: 7px; height: 32px; padding: 0 12px; border-radius: 999px;
        background: var(--surface-alt); border: 1px solid var(--border); font-size: 12px; font-weight: 800; color: var(--text);
        font-variant-numeric: tabular-nums; }
      .lo-stat-chip strong { color: var(--accent,#ff6b3d); }
      .lo-route-foot { display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap;
        padding: 12px 20px; border-top: 1px solid var(--border); }
      .lo-foot-actions { display: inline-flex; gap: 8px; flex-wrap: wrap; }
      .lo-marker { background: transparent; border: none; }
      .lo-marker-dot { width: 26px; height: 26px; border-radius: 50% 50% 50% 4px; transform: rotate(-45deg);
        background: linear-gradient(135deg,#f59e0b,#2563eb); border: 2px solid #fff; box-shadow: 0 4px 12px rgba(15,23,42,.35);
        display: flex; align-items: center; justify-content: center; }
      .lo-marker-dot span { transform: rotate(45deg); color: #fff; font: 800 11px/1 inherit; font-family: inherit; }
      .lo-marker-dot.start { background: linear-gradient(135deg,#10b981,#059669); }
      .lo-marker-label { position: absolute; left: 30px; top: 2px; white-space: nowrap; font: 700 10.5px/1.2 inherit; font-family: inherit;
        background: rgba(var(--surface-rgb,255,255,255),.92); border: 1px solid var(--border); color: var(--text);
        padding: 3px 7px; border-radius: 8px; box-shadow: 0 3px 10px rgba(15,23,42,.14); }
      body.dark .lo-marker-label { background: rgba(15,23,42,.86); }
      @media (prefers-reduced-motion: reduce) {
        .lo-blip, .lo-feed-row, .lo-switch .lo-sw-track::after, .lo-live-dot, .lo-blip.ping::after { transition: none !important; animation: none !important; }
      }
    `;
  }

  // ---------- 2. CELEBRATE: CANVAS-САЛЮТ ----------
  const celebrate = (function () {
    let canvas = null, ctx = null, parts = [], raf = 0, W = 0, H = 0, dpr = 1;
    function ensure() {
      if (canvas) return;
      canvas = document.createElement("canvas");
      canvas.id = "loConfettiCanvas";
      document.body.appendChild(canvas);
      ctx = canvas.getContext("2d");
      resize();
      window.addEventListener("resize", resize, { passive: true });
    }
    function resize() {
      if (!canvas) return;
      dpr = Math.min(2, window.devicePixelRatio || 1);
      W = window.innerWidth; H = window.innerHeight;
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    function palette() {
      const a = accentHex();
      return [a, "#10b981", "#06b6d4", "#f59e0b", "#db2777", "#7c3aed", "#ffffff"];
    }
    function burst(x, y, count, power) {
      if (reduced()) return;
      ensure();
      const cols = palette();
      for (let i = 0; i < count; i++) {
        const ang = Math.random() * Math.PI * 2;
        const sp = (0.35 + Math.random() * 0.85) * power;
        parts.push({
          x, y,
          vx: Math.cos(ang) * sp,
          vy: Math.sin(ang) * sp - power * 0.55,
          g: 0.16 + Math.random() * 0.1,
          drag: 0.985,
          w: 5 + Math.random() * 6,
          h: 3 + Math.random() * 5,
          rot: Math.random() * Math.PI,
          vr: (Math.random() - 0.5) * 0.3,
          col: cols[(Math.random() * cols.length) | 0],
          life: 1,
          decay: 0.008 + Math.random() * 0.008,
          shape: Math.random() < 0.28 ? "circle" : (Math.random() < 0.5 ? "rect" : "streamer")
        });
      }
      if (!raf) raf = requestAnimationFrame(tick);
    }
    function tick() {
      raf = 0;
      if (!ctx) return;
      ctx.clearRect(0, 0, W, H);
      parts = parts.filter(p => p.life > 0 && p.y < H + 60);
      for (const p of parts) {
        p.vx *= p.drag; p.vy = p.vy * p.drag + p.g;
        p.x += p.vx; p.y += p.vy; p.rot += p.vr; p.life -= p.decay;
        ctx.save();
        ctx.globalAlpha = Math.max(0, Math.min(1, p.life));
        ctx.translate(p.x, p.y); ctx.rotate(p.rot);
        ctx.fillStyle = p.col;
        if (p.shape === "circle") { ctx.beginPath(); ctx.arc(0, 0, p.w * 0.4, 0, Math.PI * 2); ctx.fill(); }
        else if (p.shape === "streamer") { ctx.fillRect(-p.w * 0.16, -p.h * 1.6, p.w * 0.32, p.h * 3.2); }
        else ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h * (0.6 + 0.4 * Math.sin(p.rot * 2)));
        ctx.restore();
      }
      if (parts.length) raf = requestAnimationFrame(tick);
      else ctx.clearRect(0, 0, W, H);
    }
    function atElement(el, count, power) {
      let x = window.innerWidth / 2, y = window.innerHeight * 0.35;
      if (el && el.getBoundingClientRect) {
        const r = el.getBoundingClientRect();
        if (r.width || r.height) { x = r.left + r.width / 2; y = r.top + r.height / 2; }
      }
      burst(x, y, count, power);
    }
    function preset(kind, el) {
      if (kind === "task") { atElement(el, 46, 7); sound("complete"); }
      else if (kind === "resolved") { atElement(el, 90, 9); sound("complete"); }
      else if (kind === "health") { burst(window.innerWidth * 0.5, window.innerHeight * 0.3, 150, 11); sound("save"); }
      else if (kind === "kpi") { atElement(el, 110, 10); sound("save"); }
      else atElement(el, 60, 8);
    }
    return { burst, preset, atElement };
  })();
  window.portalConfetti = celebrate;

  const CELEBRATED_HEALTH_KEY = "mytutors_lo_health_celebrated_v1";
  function healthCelebratedToday(group) {
    try {
      const today = new Date().toISOString().slice(0, 10);
      const map = JSON.parse(localStorage.getItem(CELEBRATED_HEALTH_KEY) || "{}");
      return map[group] === today;
    } catch (_) { return true; }
  }
  function markHealthCelebrated(group) {
    try {
      const today = new Date().toISOString().slice(0, 10);
      const map = JSON.parse(localStorage.getItem(CELEBRATED_HEALTH_KEY) || "{}");
      map[group] = today;
      localStorage.setItem(CELEBRATED_HEALTH_KEY, JSON.stringify(map));
    } catch (_) {}
  }
  function checkGroupHealthCelebration() {
    const bar = document.querySelector("#stDataHealthBar, .data-health-bar, [id*='DataHealth'], [class*='data-health']");
    if (!bar) return;
    const rows = bar.querySelectorAll("[data-group], .dh-group-row, .data-health-group");
    const scan = (label, pct) => {
      if (pct >= 100 && label && !healthCelebratedToday(label)) {
        markHealthCelebrated(label);
        celebrate.preset("health");
        toast(tr(`100% Data Health в группе ${label} — отличная работа!`, `${label} guruhida 100% Data Health — ajoyib iş!`));
      }
    };
    if (rows.length) {
      rows.forEach(r => {
        const label = r.getAttribute("data-group") || (r.querySelector("strong, .dh-group-name")?.textContent || "").trim();
        const m = (r.textContent || "").match(/(\d{1,3})\s*%/);
        if (m) scan(label, Number(m[1]));
      });
    } else {
      const txt = bar.textContent || "";
      const re = /([A-ZА-ЯЁ]{2,}[-–]?\d{2,3})[^%]{0,40}?(\d{1,3})\s*%/g;
      let m;
      while ((m = re.exec(txt))) scan(m[1], Number(m[2]));
    }
  }

  function installCelebrateHooks() {
    const wrapPos = (fnName, posInputPrefix, kind) => {
      const orig = window[fnName];
      if (typeof orig !== "function" || orig.__loCelebWrapped) return;
      const w = function () {
        const id = arguments[0];
        const pos = posInputPrefix ? document.getElementById(posInputPrefix + id) : null;
        const wasPos = pos ? !!pos.checked : false;
        const res = orig.apply(this, arguments);
        if (wasPos || !posInputPrefix) {
          setTimeout(() => celebrate.preset(kind, pos || null), 120);
          if (kind === "resolved") toast(tr("Положительный исход зафиксирован — так держать!", "Ijobiy natija qayd etildi — barakalla!"));
        }
        return res;
      };
      w.__loCelebWrapped = true;
      window[fnName] = w;
    };
    wrapPos("addMonitoringEntry", "posCheck_", "resolved");
    wrapPos("addSessionInlineEntry", "sessionInlinePos_", "resolved");
    ["completeTask", "toggleTask", "toggleTaskStatus", "markTaskDone"].forEach(fn => {
      const orig = window[fn];
      if (typeof orig !== "function" || orig.__loCelebWrapped) return;
      const w = function () {
        const res = orig.apply(this, arguments);
        setTimeout(() => celebrate.preset("task", null), 100);
        return res;
      };
      w.__loCelebWrapped = true;
      window[fn] = w;
    });
    ["saveKpiSnapshot", "captureMonthlyKpiSnapshot", "saveKpiHistorySnapshot", "addKpiSnapshot", "snapshotKpiMonth"].forEach(fn => {
      const orig = window[fn];
      if (typeof orig !== "function" || orig.__loCelebWrapped) return;
      const w = function () {
        const res = orig.apply(this, arguments);
        setTimeout(() => celebrate.preset("kpi", null), 140);
        return res;
      };
      w.__loCelebWrapped = true;
      window[fn] = w;
    });
    document.addEventListener("click", (e) => {
      const btn = e.target && e.target.closest ? e.target.closest("button, [onclick]") : null;
      if (!btn) return;
      const oc = String(btn.getAttribute("onclick") || "");
      if (/completeTask|toggleTask|markTask/i.test(oc)) setTimeout(() => celebrate.preset("task", btn), 120);
      else if (/kpi.{0,24}snapshot|snapshot.{0,24}kpi/i.test(oc)) setTimeout(() => celebrate.preset("kpi", btn), 140);
    }, true);
    const origDH = window.renderDataHealthBar;
    if (typeof origDH === "function" && !origDH.__loCelebWrapped) {
      const w = function () {
        const res = origDH.apply(this, arguments);
        setTimeout(checkGroupHealthCelebration, 160);
        return res;
      };
      w.__loCelebWrapped = true;
      window.renderDataHealthBar = w;
    }
  }

  // ---------- 3. TEAM RADAR ----------
  const radar = {
    presence: {}, mode: "journal", raf: 0, sweep: 0, lastTs: 0,
    collapsed: false, hidden: false, inView: true,
    fbRef: null, dust: [], blipAngles: new Map(),
    feedSig: "", chipSig: "", layoutSig: ""
  };
  const RADAR_HIDE_KEY = "mytutors_lo_radar_hidden_v1_";
  const RADAR_COLLAPSE_KEY = "mytutors_lo_radar_collapsed_v1";

  function radarLoadPrefs() {
    const me = getMe();
    try {
      radar.hidden = me ? localStorage.getItem(RADAR_HIDE_KEY + me.id) === "1" : false;
      radar.collapsed = localStorage.getItem(RADAR_COLLAPSE_KEY) === "1";
    } catch (_) {}
  }
  function radarSaveHidden() {
    const me = getMe();
    if (!me) return;
    try { localStorage.setItem(RADAR_HIDE_KEY + me.id, radar.hidden ? "1" : "0"); } catch (_) {}
  }

  function auditTs(e) { return Number(e && (e.ts || e.at || e.timestamp || e.dateMs || e.created)) || (e && e.date ? Date.parse(e.date) : 0) || 0; }
  function lastAuditByActor() {
    const map = new Map();
    (getState().auditLog || []).forEach(e => {
      const uid = e && (e.actorId || e.userId);
      if (!uid) return;
      const ts = auditTs(e);
      const cur = map.get(uid);
      if (!cur || ts > cur.ts) map.set(uid, { ts, entry: e });
    });
    return map;
  }
  const AUDIT_LABELS = {
    student_create: () => tr("Добавил(а) студента", "Talaba qöşdi"),
    student_edit: () => tr("Обновил(а) карточку", "Kartani yangiladi"),
    tutor_change: () => tr("Сменил(а) тютора", "Tyutorni almashtirdi"),
    diary_entry: () => tr("Запись в дневнике", "Kundalik qaydi"),
    task: () => tr("Работа с заданием", "Vazifa bilan iş"),
    monitoring_archive: () => tr("Снял(а) с мониторинга", "Monitoringdan oldi"),
    delete: () => tr("Удаление записи", "Qayd öçirdi")
  };
  function auditLabel(e) {
    const f = AUDIT_LABELS[e && e.type];
    return f ? f() : tr("Действие в портале", "Portaldagi amal");
  }
  const TAB_LABELS = {
    dashboard: () => tr("Дашборд", "Boshqaruv paneli"),
    students: () => tr("Студенты", "Talabalar"),
    telegram: () => tr("Telegram", "Telegram"),
    diaries: () => tr("Дневники", "Kundaliklar"),
    calendar: () => tr("Календарь", "Taqvim"),
    profile: () => tr("Профиль", "Profil"),
    users: () => tr("Пользователи", "Foydalanuvçilar")
  };
  function tabLabel(t) { const f = TAB_LABELS[t]; return f ? f() : (t || ""); }

  function radarPeople() {
    const me = getMe();
    const last = lastAuditByActor();
    const now = Date.now();
    const people = [];
    const users = (getState().users || []).filter(u => u && u.id);
    users.forEach(u => {
      const p = radar.presence[u.id];
      const a = last.get(u.id);
      let ts = 0, status = "off", tab = "";
      if (p && (now - Number(p.at || p.ts || p.lastSeen || now)) < 120000) {
        ts = Number(p.at || p.ts || p.lastSeen || now); status = "online"; tab = p.tab || p.activeTab || "";
      } else if (a && (now - a.ts) < 15 * 60000) {
        ts = a.ts; status = "online"; tab = "";
      } else if (a && (now - a.ts) < 60 * 60000) {
        ts = a.ts; status = "away";
      } else if (a) {
        ts = a.ts; status = "off";
      }
      if (u.id === (me && me.id)) { status = "online"; ts = now; tab = (typeof activeTab !== "undefined" ? activeTab : "dashboard"); }
      people.push({ id: u.id, name: u.name, photo: u.photo || u.photoUrl || "", role: userRole(u.id), status, ts, tab, last: a ? a.entry : null, me: u.id === (me && me.id) });
    });
    return people.sort((a, b) => (a.me ? -1 : b.me ? 1 : b.ts - a.ts));
  }

  function ensureRadarHost() {
    const dash = document.getElementById("view-dashboard");
    if (!dash || !getMe()) return null;
    let host = document.getElementById("loRadarHost");
    if (!host) {
      host = document.createElement("div");
      host.id = "loRadarHost";
      const anchor = document.getElementById("saDashboardRatingWidgetContainer")
        || document.getElementById("tutorKpiRatingContainer")
        || document.getElementById("dashFeedBdayRow");
      if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(host, anchor);
      else dash.appendChild(host);
    }
    return host;
  }

  function buildRadarShell(host) {
    host.innerHTML = `
      <div class="bento-card lo-radar-card">
        <div class="card-head" style="margin-bottom:${radar.collapsed ? 0 : 12}px; align-items:center;">
          <div>
            <h3 class="card-title" style="display:flex; align-items:center; gap:8px;">
              <span style="color:var(--lo-cyan); display:inline-flex;">${LO_IC.radar}</span>
              <span>${tr("Радар команды", "Jamoa radari")}</span>
            </h3>
            <p class="card-sub">${tr("Кто сейчас в портале, в какой вкладке работает и что сделал последним", "Kim hozir portalda, qaysi bölimda işlayapti va oxirgi amali")}</p>
          </div>
          <div style="display:inline-flex; align-items:center; gap:7px; flex-shrink:0;">
            <span class="lo-live-chip" id="loRadarLiveChip"><span class="lo-live-dot"></span><span id="loRadarLiveTxt"></span></span>
            <button type="button" class="icon-circle-btn sm" id="loRadarHideBtn" title="${tr("Скрыть виджет", "Vidjetni yashiriş")}">${LO_IC.eyeOff}</button>
            <button type="button" class="icon-circle-btn sm" id="loRadarCollapseBtn" title="${tr("Свернуть / развернуть", "Yiğish / oçiş")}">
              <span style="display:inline-flex; transform:rotate(${radar.collapsed ? -90 : 0}deg); transition:transform .25s ease;">${LO_IC.chev}</span>
            </button>
          </div>
        </div>
        ${radar.collapsed ? "" : `
        <div class="lo-radar-grid">
          <div class="lo-radar-stage" id="loRadarStage">
            <canvas id="loRadarCanvas"></canvas>
            <div id="loRadarBlips"></div>
            <div class="lo-radar-legend">
              <span class="lo-legend-chip"><span class="lo-legend-dot" style="background:var(--lo-emerald)"></span>${tr("сейчас", "hozir")}</span>
              <span class="lo-legend-chip"><span class="lo-legend-dot" style="background:var(--lo-amber)"></span>${tr("до часа", "1 soatgacha")}</span>
              <span class="lo-legend-chip"><span class="lo-legend-dot" style="background:var(--border)"></span>${tr("давно", "allaqachon")}</span>
            </div>
          </div>
          <div style="min-width:0; display:flex; flex-direction:column; gap:9px;">
            <div class="form-label" style="margin:0;">${tr("Живая лента действий", "Jonli harakatlar lentasi")}</div>
            <div class="lo-feed-list lo-scroll" id="loRadarFeedList"></div>
          </div>
        </div>`}
      </div>
    `;
    const hideBtn = document.getElementById("loRadarHideBtn");
    if (hideBtn) hideBtn.onclick = () => { radar.hidden = true; radarSaveHidden(); renderRadarWidget(); syncRadarSettingsRow(); };
    const colBtn = document.getElementById("loRadarCollapseBtn");
    if (colBtn) colBtn.onclick = () => {
      radar.collapsed = !radar.collapsed;
      try { localStorage.setItem(RADAR_COLLAPSE_KEY, radar.collapsed ? "1" : "0"); } catch (_) {}
      renderRadarWidget();
    };
    const feedList = document.getElementById("loRadarFeedList");
    if (feedList) {
      feedList.addEventListener("click", (e) => {
        const row = e.target.closest("[data-lo-feed]");
        if (!row) return;
        const id = row.getAttribute("data-lo-feed");
        if (id && typeof window.openActivityFeedItem === "function") window.openActivityFeedItem(id);
      });
    }
    radar.feedSig = "";
    radar.chipSig = "";
    radar.layoutSig = "";
  }

  function computeBlipLayout(people, S) {
    const me = getMe();
    const meId = me ? me.id : "";
    const c = S / 2, R = S * 0.46, blip = 34, minD = blip + 10;
    const rings = { hot: [], online: [], away: [], off: [] };
    people.forEach(p => {
      if (p.me) return;
      const mins = (Date.now() - p.ts) / 60000;
      if (p.status === "online" && mins < 5) rings.hot.push(p);
      else if (p.status === "online") rings.online.push(p);
      else if (p.status === "away") rings.away.push(p);
      else rings.off.push(p);
    });
    const pos = new Map();
    if (meId) pos.set(meId, { x: c, y: c });
    const ringDef = [["hot", 0.30, 0.0], ["online", 0.50, 0.6], ["away", 0.70, 1.2], ["off", 0.88, 1.8]];
    ringDef.forEach(([key, f, off]) => {
      const arr = rings[key].slice().sort((a, b) => hashStr(a.id) - hashStr(b.id));
      if (!arr.length) return;
      const baseR = R * f;
      const cap = Math.max(4, Math.floor((2 * Math.PI * baseR) / minD));
      const subCount = Math.max(1, Math.ceil(arr.length / cap));
      arr.forEach((p, i) => {
        const sub = Math.floor(i / cap), idx = i % cap;
        const inSub = Math.min(cap, arr.length - sub * cap);
        const ang = off + (idx / inSub) * Math.PI * 2 + sub * 0.35;
        let r = baseR + (sub - (subCount - 1) / 2) * minD;
        r = Math.max(R * 0.16, Math.min(R * 0.97, r));
        pos.set(p.id, { x: c + Math.cos(ang) * r, y: c + Math.sin(ang) * r });
      });
    });
    const ids = [...pos.keys()];
    for (let it = 0; it < 26; it++) {
      let moved = false;
      for (let i = 0; i < ids.length; i++) {
        for (let j = i + 1; j < ids.length; j++) {
          const a = pos.get(ids[i]), b = pos.get(ids[j]);
          let dx = b.x - a.x, dy = b.y - a.y;
          let d = Math.hypot(dx, dy);
          if (d < 1e-6) { dx = ((hashStr(ids[i]) % 7) - 3) || 1; dy = ((hashStr(ids[j]) % 7) - 3) || -1; d = Math.hypot(dx, dy); }
          if (d < minD) {
            const push = (minD - d) / 2, ux = dx / d, uy = dy / d;
            const aMe = ids[i] === meId, bMe = ids[j] === meId;
            if (!aMe) { a.x -= ux * push * (bMe ? 2 : 1); a.y -= uy * push * (bMe ? 2 : 1); moved = true; }
            if (!bMe) { b.x += ux * push * (aMe ? 2 : 1); b.y += uy * push * (aMe ? 2 : 1); moved = true; }
          }
        }
      }
      ids.forEach(id => {
        if (id === meId) return;
        const p = pos.get(id);
        p.x = Math.max(blip / 2 + 4, Math.min(S - blip / 2 - 4, p.x));
        p.y = Math.max(blip / 2 + 4, Math.min(S - blip / 2 - 4, p.y));
      });
      if (!moved) break;
    }
    return pos;
  }

  function updateRadarBlips(people) {
    const wrap = document.getElementById("loRadarBlips");
    const stage = document.getElementById("loRadarStage");
    if (!wrap || !stage) return;
    const S = Math.max(240, stage.clientWidth || 320);
    const shown = people.slice(0, 14);
    const layout = computeBlipLayout(shown, S);
    const existing = new Map();
    wrap.querySelectorAll("[data-lo-blip]").forEach(b => existing.set(b.getAttribute("data-lo-blip"), b));

    withLoGuard(() => {
      existing.forEach((btn, id) => {
        if (!shown.some(p => p.id === id)) { btn.remove(); existing.delete(id); }
      });
      shown.forEach(p => {
        let btn = existing.get(p.id);
        if (!btn) {
          btn = document.createElement("button");
          btn.type = "button";
          btn.className = "lo-blip";
          btn.setAttribute("data-lo-blip", p.id);
          btn.setAttribute("aria-label", esc(p.name));
          btn.innerHTML = p.photo ? `<img src="${esc(p.photo)}" alt="" />` : esc(initials(p.name));
          btn.addEventListener("mouseenter", () => showRadarTip(btn, radarPeople().find(x => x.id === p.id)));
          btn.addEventListener("mouseleave", hideRadarTip);
          btn.addEventListener("focus", () => showRadarTip(btn, radarPeople().find(x => x.id === p.id)));
          btn.addEventListener("blur", hideRadarTip);
          btn.addEventListener("click", (e) => {
            e.stopPropagation(); hideRadarTip();
            openRadarPop(btn, radarPeople().find(x => x.id === p.id));
          });
          wrap.appendChild(btn);
          existing.set(p.id, btn);
        }
        btn.classList.toggle("online", p.status === "online");
        btn.classList.toggle("away", p.status === "away");
        btn.classList.toggle("off", p.status === "off");
        btn.classList.toggle("me", !!p.me);
        const pt = layout.get(p.id);
        if (pt) {
          const lx = (pt.x / S * 100).toFixed(2) + "%";
          const ly = (pt.y / S * 100).toFixed(2) + "%";
          if (btn.style.left !== lx) btn.style.left = lx;
          if (btn.style.top !== ly) btn.style.top = ly;
          radar.blipAngles.set(p.id, Math.atan2(pt.y - S / 2, pt.x - S / 2));
        }
      });
    });
    radar.layoutSig = shown.map(p => `${p.id}:${p.status}`).join("|") + "@" + S;
  }

  function updateRadarFeed() {
    const list = document.getElementById("loRadarFeedList");
    if (!list) return;
    const feed = (getState().auditLog || []).slice().sort((a, b) => auditTs(b) - auditTs(a)).slice(0, 9);
    const sig = feed.map(e => `${e.id || ""}:${auditTs(e)}`).join("|") + "#" + (isOz() ? "oz" : "ru");
    if (sig === radar.feedSig) return;
    radar.feedSig = sig;
    const scroll = list.scrollTop;
    const html = feed.length ? feed.map(e => {
      const uid = e.actorId || e.userId || "";
      const u = (getState().users || []).find(x => x.id === uid);
      const av = u && (u.photo || u.photoUrl)
        ? `<img src="${esc(u.photo || u.photoUrl)}" alt="" />`
        : esc(initials(u ? u.name : (e.actorName || "?")));
      return `<div class="lo-feed-row" data-lo-feed="${esc(e.id || "")}">
        <span class="lo-feed-av">${av}</span>
        <span class="lo-feed-main">
          <span class="lo-feed-title">${esc(u ? u.name : (e.actorName || "—"))} • ${esc(auditLabel(e))}</span>
          <span class="lo-feed-sub">${esc(e.studentName || e.subject || e.desc || "")}</span>
        </span>
        <span class="lo-feed-time">${esc(relTime(auditTs(e)))}</span>
      </div>`;
    }).join("") : `<div class="st-meta" style="padding:12px;">${tr("Действий пока нет.", "Hozirça harakatlar yöq.")}</div>`;
    withLoGuard(() => {
      list.innerHTML = html;
      list.scrollTop = scroll;
    });
  }

  function renderRadarWidget() {
    const host = ensureRadarHost();
    if (!host) return;
    host.style.display = radar.hidden ? "none" : "";
    if (radar.hidden) { stopRadarLoop(); return; }
    const langKey = isOz() ? "oz" : "ru";
    const needShell = !host.querySelector(".lo-radar-card")
      || host.dataset.lang !== langKey
      || host.dataset.collapsed !== String(radar.collapsed);
    if (needShell) {
      withLoGuard(() => {
        buildRadarShell(host);
        host.dataset.lang = langKey;
        host.dataset.collapsed = String(radar.collapsed);
      });
      stopRadarLoop();
    }
    if (radar.collapsed) { stopRadarLoop(); return; }

    const people = radarPeople();
    const online = people.filter(p => p.status === "online").length;
    const chipTxt = `${radar.mode === "journal" ? tr("по журналу", "jurnal böyiça") : "LIVE"} • ${online}`;
    const chip = document.getElementById("loRadarLiveChip");
    if (chip) chip.classList.toggle("journal", radar.mode === "journal");
    if (chipTxt !== radar.chipSig) {
      radar.chipSig = chipTxt;
      const txt = document.getElementById("loRadarLiveTxt");
      if (txt) txt.textContent = chipTxt;
    }
    const stageW = Math.max(240, (document.getElementById("loRadarStage")?.clientWidth || 320));
    if (radar.layoutSig !== people.slice(0, 14).map(p => `${p.id}:${p.status}`).join("|") + "@" + stageW) {
      updateRadarBlips(people);
    }
    updateRadarFeed();
    startRadarLoop();
  }

  let _radarTip = null;
  function showRadarTip(btn, p) {
    if (!p) return;
    hideRadarTip();
    const tip = document.createElement("div");
    tip.className = "lo-tip";
    const act = p.last ? `${auditLabel(p.last)}${p.last.studentName ? " • " + p.last.studentName : ""} • ${relTime(auditTs(p.last))}` : tr("Действий в журнале нет", "Jurnalda harakatlar yöq");
    tip.innerHTML = `
      <div class="lo-tip-name">${esc(p.name)}${p.me ? " • " + tr("вы", "siz") : ""}</div>
      <div class="lo-tip-meta">${esc(p.role || "")}${p.tab ? " • " + esc(tabLabel(p.tab)) : ""} • ${p.status === "online" ? tr("в сети", "onlayn") : p.status === "away" ? tr("отошёл", "ketgan") : tr("не в сети", "oflayn")}</div>
      <div class="lo-tip-act">${esc(act)}</div>
    `;
    document.body.appendChild(tip);
    const r = btn.getBoundingClientRect();
    const tw = tip.offsetWidth, th = tip.offsetHeight;
    let left = r.left + r.width / 2 - tw / 2;
    left = Math.max(8, Math.min(window.innerWidth - tw - 8, left));
    let top = r.top - th - 10;
    if (top < 8) top = r.bottom + 10;
    tip.style.left = left + "px";
    tip.style.top = top + "px";
    _radarTip = tip;
  }
  function hideRadarTip() { if (_radarTip) { _radarTip.remove(); _radarTip = null; } }

  let _radarPop = null;
  function closeRadarPop() { if (_radarPop) { _radarPop.remove(); _radarPop = null; } }
  function openRadarPop(btn, p) {
    closeRadarPop();
    if (!p) return;
    const pop = document.createElement("div");
    pop.className = "lo-pop";
    pop.innerHTML = `
      <div class="lo-pop-head">
        <span class="lo-pop-av">${p.photo ? `<img src="${esc(p.photo)}" alt="" />` : esc(initials(p.name))}</span>
        <span style="min-width:0;">
          <span style="display:block; font-size:12.5px; font-weight:800; color:var(--text); white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${esc(p.name)}</span>
          <span style="display:block; font-size:10.5px; color:var(--text-muted);">${esc(p.role || "")}</span>
        </span>
      </div>
      <button type="button" class="lo-pop-btn" data-lo-act="chat">${LO_IC.chat}<span>${tr("Написать в чат", "Çatga yozish")}</span></button>
      <button type="button" class="lo-pop-btn" data-lo-act="mention">${LO_IC.at}<span>${tr("Упомянуть (@)", "Eslatib ötiş (@)")}</span></button>
    `;
    document.body.appendChild(pop);
    const r = btn.getBoundingClientRect();
    const pw = pop.offsetWidth, ph = pop.offsetHeight;
    let left = Math.max(8, Math.min(window.innerWidth - pw - 8, r.left + r.width / 2 - pw / 2));
    let top = r.bottom + 8;
    if (top + ph > window.innerHeight - 8) top = r.top - ph - 8;
    pop.style.left = left + "px"; pop.style.top = top + "px";
    pop.addEventListener("click", (e) => {
      const b = e.target.closest("[data-lo-act]");
      if (!b) return;
      const act = b.getAttribute("data-lo-act");
      closeRadarPop();
      if (act === "chat") openChatWithUser(p.id);
      else mentionUser(p);
    });
    _radarPop = pop;
    setTimeout(() => {
      const off = (ev) => { if (_radarPop && !_radarPop.contains(ev.target)) { closeRadarPop(); document.removeEventListener("click", off, true); } };
      document.addEventListener("click", off, true);
    }, 0);
  }

  function openChatWithUser(uid) {
    const st = getState(); const me = getMe();
    if (!me) return;
    st.chats = st.chats || [];
    let chat = st.chats.find(c => c && Array.isArray(c.members) && c.members.includes(me.id) && c.members.includes(uid) && (c.members.length === 2 || c.type === "direct" || c.isDirect));
    if (!chat) {
      chat = {
        id: "chat_" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
        name: userName(uid), members: [me.id, uid], messages: [],
        createdAt: Date.now(), createdBy: me.id, type: "direct"
      };
      st.chats.unshift(chat);
      try { if (typeof saveState === "function") saveState(); } catch (_) {}
    }
    try { if (typeof activeChatTabId !== "undefined") activeChatTabId = chat.id; } catch (_) {}
    if (typeof window.toggleChatDrawer === "function") window.toggleChatDrawer(true);
    if (typeof window.renderChatDrawer === "function") window.renderChatDrawer();
    sound("tap");
  }
  function mentionUser(p) {
    const text = "@" + String(p.name || "").trim();
    try { if (navigator.clipboard) navigator.clipboard.writeText(text).catch(() => {}); } catch (_) {}
    if (typeof window.toggleChatDrawer === "function") window.toggleChatDrawer(true);
    toast(tr(`Упоминание ${text} скопировано — вставьте в сообщение`, `${text} eslatmasi nusxalandi — xabarga qöying`));
    sound("tap");
  }

  function startRadarLoop() {
    if (radar.raf || radar.collapsed || radar.hidden) return;
    const canvas = document.getElementById("loRadarCanvas");
    if (!canvas) return;
    const stage = canvas.parentElement;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const size = Math.max(240, stage.clientWidth);
    canvas.width = Math.round(size * dpr); canvas.height = Math.round(size * dpr);
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (!radar.dust.length) {
      for (let i = 0; i < 22; i++) radar.dust.push({ a: Math.random() * Math.PI * 2, r: 0.15 + Math.random() * 0.8, s: 0.00010 + Math.random() * 0.00022, z: 0.4 + Math.random() * 0.6 });
    }
    const drawFrame = (ts, animate) => {
      const dt = animate ? Math.min(64, ts - radar.lastTs) : 0;
      radar.lastTs = ts;
      if (animate) radar.sweep = (radar.sweep + dt * 0.00042) % (Math.PI * 2);
      const c = size / 2, R = size * 0.46;
      ctx.clearRect(0, 0, size, size);
      [0.30, 0.50, 0.70, 0.88, 1].forEach((f, i) => {
        ctx.beginPath();
        ctx.arc(c, c, R * f, 0, Math.PI * 2);
        ctx.strokeStyle = i === 4 ? "rgba(6,182,212,.30)" : "rgba(100,116,139,.16)";
        ctx.lineWidth = i === 4 ? 1.4 : 1;
        ctx.setLineDash(i === 4 ? [] : [3, 5]);
        ctx.stroke();
        ctx.setLineDash([]);
      });
      ctx.strokeStyle = "rgba(100,116,139,.12)";
      ctx.beginPath(); ctx.moveTo(c - R, c); ctx.lineTo(c + R, c); ctx.moveTo(c, c - R); ctx.lineTo(c, c + R); ctx.stroke();
      if (animate) {
        ctx.save();
        ctx.translate(c, c);
        ctx.rotate(radar.sweep);
        const wedge = ctx.createLinearGradient(0, 0, R, 0);
        wedge.addColorStop(0, "rgba(6,182,212,0)");
        wedge.addColorStop(1, "rgba(6,182,212,.16)");
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.arc(0, 0, R, -0.55, 0);
        ctx.closePath();
        ctx.fillStyle = wedge;
        ctx.fill();
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(R, 0);
        ctx.strokeStyle = "rgba(6,182,212,.6)"; ctx.lineWidth = 1.4; ctx.stroke();
        ctx.restore();
        radar.dust.forEach(d => {
          d.a += d.s * dt;
          const x = c + Math.cos(d.a) * R * d.r, y = c + Math.sin(d.a) * R * d.r;
          ctx.beginPath(); ctx.arc(x, y, 1.1 * d.z, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(6,182,212,${0.08 + 0.13 * d.z})`;
          ctx.fill();
        });
      }
      ctx.beginPath(); ctx.arc(c, c, 3.2, 0, Math.PI * 2);
      ctx.fillStyle = accentHex(); ctx.fill();
      if (animate && !reduced()) {
        document.querySelectorAll("#loRadarBlips .lo-blip").forEach(b => {
          const id = b.getAttribute("data-lo-blip");
          const ang = radar.blipAngles.get(id);
          if (ang === undefined) return;
          let diff = (radar.sweep - ang) % (Math.PI * 2);
          if (diff < 0) diff += Math.PI * 2;
          if (diff < 0.04 && !b.classList.contains("ping")) {
            b.classList.add("ping");
            setTimeout(() => b.classList.remove("ping"), 1100);
          }
        });
      }
    };
    if (reduced()) { drawFrame(performance.now(), false); return; }
    radar.lastTs = performance.now();
    const frame = (ts) => {
      radar.raf = 0;
      if (radar.collapsed || radar.hidden || document.hidden || !radar.inView) return;
      drawFrame(ts, true);
      radar.raf = requestAnimationFrame(frame);
    };
    radar.raf = requestAnimationFrame(frame);
  }
  function stopRadarLoop() {
    if (radar.raf) { cancelAnimationFrame(radar.raf); radar.raf = 0; }
  }

  function connectPresence() {
    try {
      if (typeof window.firebase === "undefined" || !window.firebase.database) return;
      const db = window.firebase.database();
      radar.fbRef = db.ref("presence");
      radar.fbRef.on("value", (snap) => {
        radar.presence = snap.val() || {};
        radar.mode = "live";
        radar.layoutSig = "";
        clearTimeout(connectPresence._t);
        connectPresence._t = setTimeout(() => { if (document.getElementById("loRadarHost")) renderRadarWidget(); }, 250);
      });
      window.addEventListener("beforeunload", () => { try { radar.fbRef && radar.fbRef.off(); } catch (_) {} });
    } catch (_) { radar.mode = "journal"; }
  }
  function pushMyPresenceTab() {
    try {
      if (typeof firebaseMyPresenceRef !== "undefined" && firebaseMyPresenceRef && typeof activeTab !== "undefined") {
        firebaseMyPresenceRef.update({ tab: activeTab, at: Date.now() });
      }
    } catch (_) {}
  }

  function syncRadarSettingsRow() {
    const body = document.querySelector("#dashWidgetSettingsModal .dws-body");
    if (!body || document.getElementById("loRadarSettingsRow")) return;
    const sec = document.createElement("div");
    sec.innerHTML = `
      <div class="dws-section-title">${tr("Живой офис", "Jonli ofis")}</div>
      <div class="dws-row ${radar.hidden ? "off" : ""}" id="loRadarSettingsRow">
        <span class="dws-ico" style="--c1:#06b6d4;">${LO_IC.radar}</span>
        <span class="dws-txt">
          <span class="dws-name">${tr("Радар команды", "Jamoa radari")}</span>
          <span class="dws-desc">${tr("Онлайн-сотрудники, вкладки и последние действия", "Onlayn xodimlar, bölimlar va oxirgi harakatlar")}</span>
        </span>
        <button type="button" class="dws-switch ${radar.hidden ? "" : "on"}" role="switch" aria-checked="${!radar.hidden}" id="loRadarSettingsSwitch"></button>
      </div>
    `;
    body.appendChild(sec);
    const sw = sec.querySelector("#loRadarSettingsSwitch");
    sw.addEventListener("click", () => {
      radar.hidden = !radar.hidden;
      radarSaveHidden();
      sw.classList.toggle("on", !radar.hidden);
      sw.setAttribute("aria-checked", String(!radar.hidden));
      sec.querySelector("#loRadarSettingsRow").classList.toggle("off", radar.hidden);
      renderRadarWidget();
      sound("tap");
    });
  }

  // ---------- 3.5. ИМЯ ПРОФИЛЯ В СТОРИС «ИТОГИ НЕДЕЛИ» ----------
  // Сторис обрезали ФИО до первого токена ("Z."). Подставляем то же короткое имя,
  // что показывает шапка дашборда ("Z. Vaxobov").
  function getPortalShortName() {
    const me = getMe();
    if (!me) return "";
    // 1. Точное имя из приветствия дашборда
    const head = document.querySelector("#view-dashboard .page-header");
    if (head) {
      const nodes = head.querySelectorAll("h1, h2, h3, .page-title, [class*='greeting'], [id*='reeting']");
      for (const n of nodes) {
        const txt = (n.textContent || "").trim();
        const m = txt.match(/^(?:Добро пожаловать|Xuş kelibsiz|Xush kelibsiz|Добро пожаловать,)\s*,?\s*(.+)$/i);
        if (m) {
          const name = m[1].trim();
          if (name && name.length <= 60 && !/tahlil|analiz|сводн|faoliyat|деятельност/i.test(name)) return name;
        }
      }
    }
    // 2. Штатные хелперы портала, если они объявлены глобально
    for (const fn of ["getShortName", "formatShortName", "getShortFio", "formatFioShort", "shortFio", "getDisplayName"]) {
      if (typeof window[fn] === "function") {
        try {
          const r = window[fn](me.name);
          if (r && String(r).trim()) return String(r).trim();
        } catch (_) {}
      }
    }
    // 3. Собственный расчёт: «Фамилия Имя Отчество» → «И. Фамилия»
    const parts = String(me.name || "").trim().split(/\s+/).filter(Boolean);
    if (!parts.length) return "";
    if (parts.length === 1) return parts[0];
    return `${parts[1].charAt(0).toUpperCase()}. ${parts[0]}`;
  }

  function patchWrappedStoryName() {
    const modal = document.getElementById("dlpWrappedModal");
    if (!modal || modal.classList.contains("hidden")) return;
    const short = getPortalShortName();
    if (!short) return;
    const walker = document.createTreeWalker(modal, NodeFilter.SHOW_TEXT, null);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(n => {
      const v = n.nodeValue || "";
      if (!/(Привет|Salom)\s*,/.test(v)) return;
      const fixed = v.replace(/(Привет|Salom)\s*,\s*[^!]*!/, (m, g) => `${g}, ${short}!`);
      if (fixed !== v) withLoGuard(() => { n.nodeValue = fixed; });
    });
  }

    // ---------- 4. ROUTE BUILDER ----------
  // Точная метка ТТЖ (студенческое общежитие SRIUTCH):
  // https://maps.app.goo.gl/wWDj6ukJwVNexrQs6
  // Место: "Turizm Universiteti Talabalar yotoqxonasi" (JWRC+759, Samarkand)
  const CAMPUS_LINK = "https://maps.app.goo.gl/wWDj6ukJwVNexrQs6";
  const CAMPUS = { lat: 39.640655, lng: 66.920481 };
  const route = {
    open: false, stops: [], selected: new Set(), order: [],
    transport: "walk", perStop: 12, startMode: "campus", origin: null,
    optimize: true, roundTrip: false, onlyOverdue: true, labels: true, mapStyle: "osm",
    search: "", pickStopId: null, map: null, layer: null, tile: null, fallbackCanvas: null,
    dragId: null, geoBusy: false
  };
  const SPEEDS = { walk: 4.8, bike: 14, car: 24 };

  function parseCoordFromLink(link) {
    const s = String(link || "");
    let m = s.match(/[?&](?:q|ll|query)=(-?\d{1,2}\.\d+)[,%2C]+(-?\d{1,3}\.\d+)/i);
    if (m) return { lat: Number(m[1]), lng: Number(m[2]) };
    m = s.match(/@(-?\d{1,2}\.\d+),(-?\d{1,3}\.\d+)/);
    if (m) return { lat: Number(m[1]), lng: Number(m[2]) };
    m = s.match(/(-?\d{1,2}\.\d{3,})[,\s]+(-?\d{1,3}\.\d{3,})/);
    if (m) return { lat: Number(m[1]), lng: Number(m[2]) };
    return null;
  }
  function stopCoord(rec) {
    if (!rec) return null;
    const lat = Number(rec.lat ?? rec.latitude ?? rec.mapLat ?? rec.coords?.lat);
    const lng = Number(rec.lng ?? rec.lon ?? rec.longitude ?? rec.mapLng ?? rec.coords?.lng);
    if (isFinite(lat) && isFinite(lng) && lat && lng) return { lat, lng };
    return parseCoordFromLink(rec.gpsMapLink || rec.mapLink || rec.mapUrl || rec.locationLink || "");
  }
  function lastEntryTs(entries) {
    let ts = 0;
    (entries || []).forEach(e => {
      const d = Date.parse((e.date || "") + "T12:00:00");
      if (isFinite(d) && d > ts) ts = d;
    });
    return ts;
  }

  function collectRouteStops() {
    const st = getState();
    const students = scoped();
    const now = Date.now(), day = 86400000;
    const stops = [];
    const rooms = new Map();
    students.filter(s => s.housingType === "dorm" && s.room).forEach(s => {
      const r = String(s.room).trim();
      if (!rooms.has(r)) rooms.set(r, []);
      rooms.get(r).push(s);
    });
    rooms.forEach((residents, room) => {
      const logs = (st.dormLogs || []).filter(d => String(d.room || "").trim() === room);
      let ts = 0;
      logs.forEach(d => { ts = Math.max(ts, lastEntryTs(typeof getDormLogEntries === "function" ? getDormLogEntries(d) : d.entries)); });
      const days = ts ? Math.floor((now - ts) / day) : null;
      stops.push({
        id: "dorm:" + room, kind: "dorm", title: `${tr("ТТЖ • комната", "TTJ • xona")} №${room}`,
        sub: residents.map(s => s.name).join(", "),
        residents: residents.map(s => ({ name: s.name, phone: s.phone || "" })),
        coord: CAMPUS, days, rooms: [room]
      });
    });
    (st.rentLogs || []).forEach(r => {
      const residents = (typeof getRentLogResidents === "function" ? getRentLogResidents(r) : (r.residents || [])) || [];
      const scopedIds = new Set(students.map(s => s.id));
      const mine = residents.filter(x => x && scopedIds.has(x.id));
      if (!mine.length && !isLeadershipSafe()) return;
      const entries = typeof getRentLogEntries === "function" ? getRentLogEntries(r) : (r.entries || []);
      const ts = lastEntryTs(entries);
      const days = ts ? Math.floor((now - ts) / day) : null;
      stops.push({
        id: "rent:" + r.id, kind: "rent", title: r.address || tr("Съёмная квартира", "Ijara xonadon"),
        sub: mine.map(s => s.name).join(", ") || (r.landlordName || ""),
        residents: mine.map(s => ({ name: s.name, phone: s.phone || "" })),
        coord: stopCoord(r), days, logId: r.id
      });
    });
    return stops;
  }
  function isLeadershipSafe() {
    try { if (typeof isLeadershipRole === "function") return isLeadershipRole(); } catch (_) {}
    const me = getMe(); return me && me.role !== "tutor";
  }

  function routeVisibleStops() {
    let list = route.stops.slice();
    if (route.onlyOverdue) list = list.filter(s => s.days === null || s.days > 30);
    if (route.search) {
      const q = route.search.toLowerCase();
      list = list.filter(s => (s.title + " " + s.sub).toLowerCase().includes(q));
    }
    return list;
  }
  function selectedStops() {
    return route.order.filter(id => route.selected.has(id)).map(id => route.stops.find(s => s.id === id)).filter(Boolean);
  }

  function computeOrder() {
    const sel = selectedStops();
    if (!sel.length) { route.order = route.order.filter(id => route.selected.has(id)); return; }
    const origin = routeOrigin();
    const withCoord = sel.filter(s => s.coord);
    const noCoord = sel.filter(s => !s.coord);
    let seq = [];
    if (route.optimize && withCoord.length) {
      const remaining = withCoord.slice();
      let cur = origin;
      while (remaining.length) {
        let bi = 0, bd = Infinity;
        remaining.forEach((s, i) => { const d = haversine(cur, s.coord); if (d < bd) { bd = d; bi = i; } });
        const next = remaining.splice(bi, 1)[0];
        seq.push(next); cur = next.coord;
      }
      if (seq.length > 3) {
        const dist = (a, b) => haversine(a.coord, b.coord);
        const total = (arr) => {
          let t = haversine(origin, arr[0].coord);
          for (let i = 1; i < arr.length; i++) t += dist(arr[i - 1], arr[i]);
          if (route.roundTrip) t += dist(arr[arr.length - 1], { coord: origin });
          return t;
        };
        let improved = true, guard = 0;
        while (improved && guard < 24) {
          improved = false; guard++;
          for (let i = 0; i < seq.length - 1; i++) {
            for (let j = i + 1; j < seq.length; j++) {
              const cand = seq.slice(0, i).concat(seq.slice(i, j + 1).reverse(), seq.slice(j + 1));
              if (total(cand) < total(seq) - 1) { seq = cand; improved = true; }
            }
          }
        }
      }
    } else {
      seq = withCoord;
    }
    const orderedIds = seq.map(s => s.id).concat(noCoord.map(s => s.id));
    route.order = orderedIds.concat(route.order.filter(id => !orderedIds.includes(id)));
  }
  function routeOrigin() {
    if (route.startMode === "geo" && route.origin) return route.origin;
    if (route.startMode === "first") {
      const sel = selectedStops().filter(s => s.coord);
      if (sel.length) return sel[0].coord;
    }
    return CAMPUS;
  }
  function routeMetrics() {
    const sel = selectedStops();
    const origin = routeOrigin();
    const speed = SPEEDS[route.transport] || 4.8;
    let dist = 0, prev = origin, legs = [];
    sel.forEach(s => {
      if (s.coord) {
        const d = haversine(prev, s.coord) * 1.25;
        legs.push(d); dist += d; prev = s.coord;
      } else legs.push(null);
    });
    if (route.roundTrip && sel.length && prev) dist += haversine(prev, origin) * 1.25;
    const moveMin = (dist / 1000) / speed * 60;
    const totalMin = moveMin + sel.length * route.perStop;
    return { dist, moveMin, totalMin, legs, count: sel.length };
  }

  function ensureRouteModal() {
    let modal = document.getElementById("loRouteModal");
    if (modal) return modal;
    modal = document.createElement("div");
    modal.id = "loRouteModal";
    modal.className = "modal-backdrop hidden";
    modal.addEventListener("click", e => { if (e.target === modal) closeRouteModal(); });
    document.body.appendChild(modal);
    document.addEventListener("keydown", e => { if (e.key === "Escape" && route.open) closeRouteModal(); });
    return modal;
  }
  function closeRouteModal() {
    route.open = false;
    const modal = document.getElementById("loRouteModal");
    if (modal) modal.classList.add("hidden");
    if (route.map) { try { route.map.remove(); } catch (_) {} route.map = null; route.layer = null; route.tile = null; }
  }

  window.openRouteBuilder = function () {
    if (!getMe()) return;
    ensureLiveOpsStyles();
    route.stops = collectRouteStops();
    route.order = route.stops.map(s => s.id);
    route.selected = new Set(route.stops.filter(s => s.days === null || s.days > 30).map(s => s.id));
    route.open = true;
    route.pickStopId = null;
    computeOrder();
    const modal = ensureRouteModal();
    modal.innerHTML = `
      <div class="modal-box" onclick="event.stopPropagation()">
        <div class="lo-route-head">
          <div class="lo-route-head-left">
            <span class="lo-route-ico">${LO_IC.route.replace('width="16" height="16"', 'width="21" height="21"')}</span>
            <div>
              <div class="lo-route-title">${tr("Конструктор маршрута обхода", "Obxod marshruti konstruktori")}</div>
              <div class="lo-route-sub">${tr("Комнаты ТТЖ и квартиры из план-графика: порядок, расстояние, время и экспорт", "TTJ xonalari va rejadagi xonadonlar: tartib, masofa, vaqt va eksport")}</div>
            </div>
          </div>
          <button type="button" class="icon-circle-btn sm" id="loRouteCloseBtn">✕</button>
        </div>
        <div class="lo-route-controls" id="loRouteControls"></div>
        <div class="lo-route-body">
          <div class="lo-stops-pane">
            <div class="lo-stops-tools">
              <input type="search" class="lo-stops-search" id="loRouteSearch" placeholder="${tr("Поиск: комната, адрес, студент...", "Qidiruv: xona, manzil, talaba...")}" value="${esc(route.search)}" />
              <button type="button" class="btn-export sm" id="loRouteSelAll">${tr("Все", "Barçasi")}</button>
              <button type="button" class="btn-export sm" id="loRouteSelNone">${tr("Сброс", "Tozalaş")}</button>
            </div>
            <div class="lo-stops-list lo-scroll" id="loRouteStopsList"></div>
          </div>
          <div class="lo-map-pane">
            <div class="lo-map-wrap" id="loRouteMapWrap"></div>
            <div class="lo-route-stats" id="loRouteStats"></div>
          </div>
        </div>
        <div class="lo-route-foot">
          <span class="st-meta" id="loRouteFootNote"></span>
          <div class="lo-foot-actions">
            <button type="button" class="btn-export" id="loRouteCopyBtn">${LO_IC.copy}<span>${tr("Ссылка", "Havola")}</span></button>
            <button type="button" class="btn-export" id="loRouteCalBtn">${LO_IC.cal}<span>${tr("В календарь", "Taqvimga")}</span></button>
            <button type="button" class="btn-export" id="loRouteDocxBtn">${LO_IC.doc}<span>DOCX</span></button>
            <button type="button" class="btn-orange" id="loRouteGmapsBtn">${LO_IC.pin}<span>Google Maps</span></button>
          </div>
        </div>
      </div>
    `;
    modal.classList.remove("hidden");
    document.getElementById("loRouteCloseBtn").onclick = closeRouteModal;
    document.getElementById("loRouteSearch").oninput = (e) => { route.search = e.target.value; renderRouteStopsList(); };
    document.getElementById("loRouteSelAll").onclick = () => { routeVisibleStops().forEach(s => route.selected.add(s.id)); computeOrder(); refreshRoute(); renderRouteStopsList(); sound("tap"); };
    document.getElementById("loRouteSelNone").onclick = () => { route.selected.clear(); computeOrder(); refreshRoute(); renderRouteStopsList(); sound("tap"); };
    document.getElementById("loRouteGmapsBtn").onclick = exportRouteGmaps;
    document.getElementById("loRouteDocxBtn").onclick = exportRouteDocx;
    document.getElementById("loRouteCalBtn").onclick = exportRouteCalendar;
    document.getElementById("loRouteCopyBtn").onclick = copyRouteLink;
    renderRouteControls();
    renderRouteStopsList();
    initRouteMap();
    refreshRoute();
    sound("tap");
  };

  function renderRouteControls() {
    const box = document.getElementById("loRouteControls");
    if (!box) return;
    box.innerHTML = `
      <span class="lo-ctl">${LO_IC.walk}
        <select id="loCtlTransport">
          <option value="walk" ${route.transport === "walk" ? "selected" : ""}>${tr("Пешком", "Piyoda")}</option>
          <option value="bike" ${route.transport === "bike" ? "selected" : ""}>${tr("Велосипед", "Velosiped")}</option>
          <option value="car" ${route.transport === "car" ? "selected" : ""}>${tr("Авто", "Avto")}</option>
        </select>
      </span>
      <span class="lo-ctl" title="${tr("Минут на одну точку", "Bir nuqtaga daqiqa")}">
        <button type="button" class="lo-ctl-step" data-lo-per="-1">−</button>
        <input type="number" id="loCtlPerStop" min="3" max="60" step="1" value="${route.perStop}" />
        <button type="button" class="lo-ctl-step" data-lo-per="1">+</button>
        <span>${tr("мин/точку", "daq/nuqta")}</span>
      </span>
      <span class="lo-ctl">${LO_IC.geo}
        <select id="loCtlStart">
          <option value="campus" ${route.startMode === "campus" ? "selected" : ""}>${tr("Старт: кампус", "Start: kampus")}</option>
          <option value="geo" ${route.startMode === "geo" ? "selected" : ""}>${tr("Старт: я (GPS)", "Start: men (GPS)")}</option>
          <option value="first" ${route.startMode === "first" ? "selected" : ""}>${tr("Старт: 1-я точка", "Start: 1-nuqta")}</option>
        </select>
      </span>
      <button type="button" class="lo-switch ${route.optimize ? "on" : ""}" id="loCtlOpt"><span class="lo-sw-track"></span><span>${tr("Оптимизация", "Optimallaş")}</span></button>
      <button type="button" class="lo-switch ${route.roundTrip ? "on" : ""}" id="loCtlRound"><span class="lo-sw-track"></span><span>${tr("Круговой", "Aylanma")}</span></button>
      <button type="button" class="lo-switch ${route.onlyOverdue ? "on" : ""}" id="loCtlOverdue"><span class="lo-sw-track"></span><span>${tr("Только просроченные", "Faqat muddati ötgan")}</span></button>
      <button type="button" class="lo-switch ${route.labels ? "on" : ""}" id="loCtlLabels"><span class="lo-sw-track"></span><span>${tr("Подписи", "Yozuvlar")}</span></button>
      <span class="lo-ctl">
        <select id="loCtlMapStyle">
          <option value="osm" ${route.mapStyle === "osm" ? "selected" : ""}>OSM</option>
          <option value="light" ${route.mapStyle === "light" ? "selected" : ""}>${tr("Светлая", "Yoruğ")}</option>
        </select>
      </span>
      <button type="button" class="btn-export sm" id="loCtlGeoBtn">${LO_IC.geo}<span>${tr("Моё положение", "Mening joyim")}</span></button>
    `;
    document.getElementById("loCtlTransport").onchange = e => { route.transport = e.target.value; refreshRoute(); };
    document.getElementById("loCtlStart").onchange = e => {
      route.startMode = e.target.value;
      if (route.startMode === "geo" && !route.origin) requestGeo();
      computeOrder(); refreshRoute();
    };
    document.getElementById("loCtlPerStop").onchange = e => { route.perStop = Math.max(3, Math.min(60, Number(e.target.value) || 12)); refreshRoute(); };
    box.querySelectorAll("[data-lo-per]").forEach(b => b.onclick = () => {
      route.perStop = Math.max(3, Math.min(60, route.perStop + Number(b.getAttribute("data-lo-per"))));
      document.getElementById("loCtlPerStop").value = route.perStop;
      refreshRoute();
    });
    const toggle = (id, key, recompute) => {
      document.getElementById(id).onclick = (e) => {
        route[key] = !route[key];
        e.currentTarget.classList.toggle("on", route[key]);
        if (recompute) computeOrder();
        refreshRoute();
        sound("tap");
      };
    };
    toggle("loCtlOpt", "optimize", true);
    toggle("loCtlRound", "roundTrip", true);
    toggle("loCtlOverdue", "onlyOverdue", false);
    toggle("loCtlLabels", "labels", false);
    document.getElementById("loCtlMapStyle").onchange = e => { route.mapStyle = e.target.value; setRouteTiles(); };
    document.getElementById("loCtlGeoBtn").onclick = requestGeo;
    document.getElementById("loCtlOverdue").addEventListener("click", () => renderRouteStopsList());
  }

  function requestGeo() {
    if (route.geoBusy) return;
    if (!navigator.geolocation) { toast(tr("Геолокация недоступна в этом браузере", "Bu brauzerda geolokatsiya mavjud emas")); return; }
    route.geoBusy = true;
    toast(tr("Определяем ваше положение…", "Joylashuvingiz aniqlanmoqda…"));
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        route.geoBusy = false;
        route.origin = { lat: pos.coords.latitude, lng: pos.coords.longitude };
        route.startMode = "geo";
        const sel = document.getElementById("loCtlStart");
        if (sel) sel.value = "geo";
        computeOrder(); refreshRoute();
        toast(tr("Старт маршрута — ваше положение", "Marshrut boshi — sizning joyingiz"));
      },
      () => {
        route.geoBusy = false;
        toast(tr("Не удалось получить GPS — старт от кампуса", "GPS olinmadi — start kampusdan"));
        route.startMode = "campus";
        const sel = document.getElementById("loCtlStart");
        if (sel) sel.value = "campus";
        computeOrder(); refreshRoute();
      },
      { enableHighAccuracy: true, timeout: 9000, maximumAge: 60000 }
    );
  }

  function renderRouteStopsList() {
    const list = document.getElementById("loRouteStopsList");
    if (!list) return;
    const vis = routeVisibleStops();
    const orderedSel = route.order.filter(id => route.selected.has(id));
    list.innerHTML = vis.length ? vis.map(s => {
      const sel = route.selected.has(s.id);
      const num = sel ? orderedSel.indexOf(s.id) + 1 : "•";
      const kindCls = s.coord ? s.kind : "nogeo";
      const kindLbl = s.coord ? (s.kind === "dorm" ? tr("ТТЖ", "TTJ") : tr("Ижара", "Ijara")) : tr("без координат", "koordinatsiz");
      const daysLbl = s.days === null ? tr("не проверялось", "tekşirilmagan") : `${s.days} ${tr("дн.", "kun")}`;
      return `
        <div class="lo-stop ${sel ? "sel" : ""}" data-lo-stop="${esc(s.id)}" draggable="true">
          <input type="checkbox" class="lo-stop-check" data-lo-check="${esc(s.id)}" ${sel ? "checked" : ""} />
          <span class="lo-stop-num">${num}</span>
          <span class="lo-stop-main">
            <span class="lo-stop-title">${esc(s.title)}
              <span class="lo-stop-kind ${kindCls}">${esc(kindLbl)}</span>
              <span class="lo-stop-kind nogeo">${esc(daysLbl)}</span>
            </span>
            <span class="lo-stop-sub">${esc(s.sub || "—")}</span>
          </span>
                    ${s.kind === "dorm" ? `<a class="btn-export sm" style="display:inline-flex;align-items:center;gap:5px;text-decoration:none;" href="${CAMPUS_LINK}" target="_blank" rel="noopener noreferrer" title="${tr("ТТЖ на карте", "TTJ xaritada")}">${LO_IC.pin}</a>` : ""}
          ${!s.coord ? `<button type="button" class="btn-export sm" data-lo-pick="${esc(s.id)}" title="${tr("Указать точку на карте", "Xaritada nuqta belgilaş")}">${LO_IC.pin}</button>` : ""}
          <span class="lo-stop-drag" title="${tr("Перетащить для порядка", "Tartib uçun suring")}">${LO_IC.drag}</span>
        </div>`;
    }).join("") : `<div class="st-meta" style="padding:14px;">${tr("Нет точек по текущим условиям.", "Joriy şartlarda nuqtalar yöq.")}</div>`;

    list.querySelectorAll("[data-lo-check]").forEach(cb => {
      cb.onchange = () => {
        const id = cb.getAttribute("data-lo-check");
        if (cb.checked) route.selected.add(id); else route.selected.delete(id);
        computeOrder(); refreshRoute(); renderRouteStopsList();
      };
    });
    list.querySelectorAll("[data-lo-pick]").forEach(b => {
      b.onclick = () => {
        route.pickStopId = b.getAttribute("data-lo-pick");
        refreshRoute();
        toast(tr("Кликните на карте, чтобы задать точку остановки", "Nuqtani belgilaş uçun xaritada bosing"));
      };
    });
    list.querySelectorAll("[data-lo-stop]").forEach(row => {
      row.addEventListener("dragstart", (e) => {
        route.dragId = row.getAttribute("data-lo-stop");
        e.dataTransfer.effectAllowed = "move";
        try { e.dataTransfer.setData("text/plain", route.dragId); } catch (_) {}
      });
      row.addEventListener("dragover", (e) => { e.preventDefault(); row.classList.add("dragover"); });
      row.addEventListener("dragleave", () => row.classList.remove("dragover"));
      row.addEventListener("drop", (e) => {
        e.preventDefault();
        row.classList.remove("dragover");
        const target = row.getAttribute("data-lo-stop");
        const src = route.dragId;
        if (!src || src === target) return;
        const arr = route.order.filter(id => route.selected.has(id));
        const others = route.order.filter(id => !route.selected.has(id));
        const from = arr.indexOf(src), to = arr.indexOf(target);
        if (from < 0 || to < 0) return;
        arr.splice(from, 1); arr.splice(to, 0, src);
        route.order = arr.concat(others);
        route.optimize = false;
        const optBtn = document.getElementById("loCtlOpt");
        if (optBtn) optBtn.classList.remove("on");
        refreshRoute(); renderRouteStopsList();
      });
    });
  }

  function initRouteMap() {
    const wrap = document.getElementById("loRouteMapWrap");
    if (!wrap) return;
    wrap.innerHTML = "";
    if (window.L && typeof window.L.map === "function") {
      route.map = window.L.map(wrap, { zoomControl: true, attributionControl: true }).setView([CAMPUS.lat, CAMPUS.lng], 13);
      route.layer = window.L.layerGroup().addTo(route.map);
      setRouteTiles();
      route.map.on("click", (e) => {
        if (!route.pickStopId) return;
        const s = route.stops.find(x => x.id === route.pickStopId);
        if (s) {
          s.coord = { lat: e.latlng.lat, lng: e.latlng.lng };
          route.pickStopId = null;
          computeOrder(); refreshRoute(); renderRouteStopsList();
          toast(tr("Точка остановки задана", "Toxtash nuqtasi belgilandi"));
        }
      });
      setTimeout(() => { try { route.map.invalidateSize(); } catch (_) {} }, 120);
    } else {
      const cv = document.createElement("canvas");
      cv.className = "lo-map-fallback";
      wrap.appendChild(cv);
      route.fallbackCanvas = cv;
      wrap.addEventListener("click", (e) => {
        if (!route.pickStopId) return;
        const r = wrap.getBoundingClientRect();
        const pts = route.stops.filter(s => s.coord);
        const bounds = coordBounds(pts.concat([{ coord: CAMPUS }]));
        const fx = (e.clientX - r.left) / r.width, fy = (e.clientY - r.top) / r.height;
        const s = route.stops.find(x => x.id === route.pickStopId);
        if (s) {
          s.coord = {
            lat: bounds.maxLat - fy * (bounds.maxLat - bounds.minLat),
            lng: bounds.minLng + fx * (bounds.maxLng - bounds.minLng)
          };
          route.pickStopId = null;
          computeOrder(); refreshRoute(); renderRouteStopsList();
        }
      });
      drawFallbackMap();
    }
  }
  function setRouteTiles() {
    if (!route.map || !window.L) return;
    if (route.tile) { try { route.map.removeLayer(route.tile); } catch (_) {} }
    const url = route.mapStyle === "light"
      ? "https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
      : "https://tile.openstreetmap.org/{z}/{x}/{y}.png";
    route.tile = window.L.tileLayer(url, { maxZoom: 19, attribution: "© OpenStreetMap" }).addTo(route.map);
  }
  function coordBounds(items) {
    const pts = items.map(s => s.coord).filter(Boolean);
    if (!pts.length) return { minLat: CAMPUS.lat - 0.02, maxLat: CAMPUS.lat + 0.02, minLng: CAMPUS.lng - 0.02, maxLng: CAMPUS.lng + 0.02 };
    let minLat = 90, maxLat = -90, minLng = 180, maxLng = -180;
    pts.forEach(p => { minLat = Math.min(minLat, p.lat); maxLat = Math.max(maxLat, p.lat); minLng = Math.min(minLng, p.lng); maxLng = Math.max(maxLng, p.lng); });
    const padLat = Math.max(0.004, (maxLat - minLat) * 0.18), padLng = Math.max(0.004, (maxLng - minLng) * 0.18);
    return { minLat: minLat - padLat, maxLat: maxLat + padLat, minLng: minLng - padLng, maxLng: maxLng + padLng };
  }
  function drawFallbackMap() {
    const cv = route.fallbackCanvas;
    if (!cv) return;
    const wrap = cv.parentElement;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const W = wrap.clientWidth, H = wrap.clientHeight;
    cv.width = W * dpr; cv.height = H * dpr;
    cv.style.width = W + "px"; cv.style.height = H + "px";
    const ctx = cv.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = getComputedStyle(document.body).getPropertyValue("--surface-alt") || "#f4f5f7";
    ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = "rgba(100,116,139,.12)";
    for (let x = 0; x < W; x += 34) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
    for (let y = 0; y < H; y += 34) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
    const sel = selectedStops();
    const b = coordBounds(sel.concat([{ coord: routeOrigin() }]));
    const px = (c) => ({
      x: ((c.lng - b.minLng) / (b.maxLng - b.minLng || 1)) * (W - 60) + 30,
      y: ((b.maxLat - c.lat) / (b.maxLat - b.minLat || 1)) * (H - 60) + 30
    });
    const seq = [routeOrigin()].concat(sel.filter(s => s.coord).map(s => s.coord));
    ctx.beginPath();
    seq.forEach((c, i) => { const p = px(c); if (i) ctx.lineTo(p.x, p.y); else ctx.moveTo(p.x, p.y); });
    ctx.strokeStyle = accentHex(); ctx.lineWidth = 2.4; ctx.setLineDash([7, 5]); ctx.stroke(); ctx.setLineDash([]);
    sel.forEach((s, i) => {
      if (!s.coord) return;
      const p = px(s.coord);
      ctx.beginPath(); ctx.arc(p.x, p.y, 12, 0, Math.PI * 2);
      const g = ctx.createLinearGradient(p.x - 12, p.y - 12, p.x + 12, p.y + 12);
      g.addColorStop(0, "#f59e0b"); g.addColorStop(1, "#2563eb");
      ctx.fillStyle = g; ctx.fill();
      ctx.strokeStyle = "#fff"; ctx.lineWidth = 2; ctx.stroke();
      ctx.fillStyle = "#fff"; ctx.font = "800 11px system-ui, sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.fillText(String(i + 1), p.x, p.y + 0.5);
    });
    const o = px(routeOrigin());
    ctx.beginPath(); ctx.arc(o.x, o.y, 8, 0, Math.PI * 2);
    ctx.fillStyle = "#10b981"; ctx.fill(); ctx.strokeStyle = "#fff"; ctx.lineWidth = 2; ctx.stroke();
  }

  function refreshRoute() {
    if (!route.open) return;
    const m = routeMetrics();
    const sel = selectedStops();
    const stats = document.getElementById("loRouteStats");
    if (stats) {
      stats.innerHTML = `
        <span class="lo-stat-chip">${LO_IC.pin}<span>${tr("Точек", "Nuqtalar")}: <strong>${m.count}</strong></span></span>
        <span class="lo-stat-chip">${LO_IC.route}<span>${tr("Путь", "Yöl")}: <strong>${fmtKm(m.dist)}</strong></span></span>
        <span class="lo-stat-chip">${LO_IC.walk}<span>${tr("Время", "Vaqt")}: <strong>${fmtMin(m.totalMin)}</strong></span></span>
        <span class="lo-stat-chip"><span>${tr("в пути", "yölda")}: ${fmtMin(m.moveMin)} • ${tr("осмотр", "korik")}: ${fmtMin(m.count * route.perStop)}</span></span>
      `;
    }
    const note = document.getElementById("loRouteFootNote");
    if (note) {
      const noGeo = sel.filter(s => !s.coord).length;
      note.textContent = noGeo
        ? tr(`${noGeo} точк(и) без координат — задайте кликом на карте или они идут в конце списка.`, `${noGeo} nuqta koordinatsiz — xaritada belgilang yoki röyxat oxirida boradi.`)
        : tr("Маршрут оптимизирован по ближайшему соседу + 2-opt. Перетаскивайте точки для ручного порядка.", "Marshrut eng yaqin qöşni + 2-opt böyiça optimallaşgan. Qölda tartib uçun nuqtalarni suring.");
    }
    const hintOld = document.getElementById("loRouteMapHint");
    if (hintOld) hintOld.remove();
    const wrap = document.getElementById("loRouteMapWrap");
    if (wrap) {
      const hint = document.createElement("div");
      hint.id = "loRouteMapHint";
      hint.className = "lo-map-hint" + (route.pickStopId ? " pick" : "");
      hint.textContent = route.pickStopId
        ? tr("Кликните на карте, чтобы задать точку • отмена", "Nuqta belgilaş uçun xaritada bosing • bekor")
        : (window.L ? tr("Нумерованный маршрут • клик по метке = точка списка", "Raqamlangan marshrut • metka = röyxat nuqtasi") : tr("Схема маршрута (карта недоступна офлайн)", "Marshrut sxemasi (xarita oflayn)"));
      if (route.pickStopId) hint.onclick = () => { route.pickStopId = null; refreshRoute(); };
      wrap.appendChild(hint);
    }
    if (route.map && window.L) {
      route.layer.clearLayers();
      const seq = sel.filter(s => s.coord);
      const pts = [routeOrigin()].concat(seq.map(s => s.coord));
      if (route.roundTrip && seq.length) pts.push(routeOrigin());
      window.L.polyline(pts, { color: accentHex(), weight: 3.5, opacity: .85, dashArray: "8 6" }).addTo(route.layer);
      const startIcon = window.L.divIcon({
        className: "lo-marker",
        html: `<div class="lo-marker-dot start"><span>S</span></div>`,
        iconSize: [26, 26], iconAnchor: [13, 26]
      });
      window.L.marker(routeOrigin(), { icon: startIcon }).addTo(route.layer)
        .bindTooltip(tr("Старт", "Start"), { direction: "top" });
      sel.forEach((s, i) => {
        if (!s.coord) return;
        const icon = window.L.divIcon({
          className: "lo-marker",
          html: `<div class="lo-marker-dot"><span>${i + 1}</span></div>${route.labels ? `<span class="lo-marker-label">${esc(s.title)}</span>` : ""}`,
          iconSize: [26, 26], iconAnchor: [13, 26]
        });
        const mk = window.L.marker(s.coord, { icon }).addTo(route.layer);
        mk.bindTooltip(`${i + 1}. ${s.title}${s.sub ? " • " + s.sub : ""}`, { direction: "top" });
        mk.on("click", () => {
          const row = document.querySelector(`[data-lo-stop="${CSS.escape(s.id)}"]`);
          if (row) { row.scrollIntoView({ behavior: "smooth", block: "center" }); row.classList.add("dragover"); setTimeout(() => row.classList.remove("dragover"), 900); }
        });
      });
      if (pts.length > 1) {
        try { route.map.fitBounds(window.L.latLngBounds(pts).pad(0.2)); } catch (_) {}
      } else {
        route.map.setView([CAMPUS.lat, CAMPUS.lng], 13);
      }
      setTimeout(() => { try { route.map.invalidateSize(); } catch (_) {} }, 60);
    } else {
      drawFallbackMap();
    }
  }

  function gmapsUrl() {
    const sel = selectedStops().filter(s => s.coord);
    if (!sel.length) return "";
    const o = routeOrigin();
    const dest = sel[sel.length - 1].coord;
    const mids = sel.slice(0, -1).slice(0, 9).map(s => `${s.coord.lat},${s.coord.lng}`).join("|");
    const mode = route.transport === "walk" ? "walking" : route.transport === "bike" ? "bicycling" : "driving";
    let url = `https://www.google.com/maps/dir/?api=1&origin=${o.lat},${o.lng}&destination=${dest.lat},${dest.lng}&travelmode=${mode}`;
    if (mids) url += `&waypoints=${encodeURIComponent(mids)}`;
    return url;
  }
  function exportRouteGmaps() {
    const url = gmapsUrl();
    if (!url) { toast(tr("Выберите хотя бы одну точку с координатами", "Kamida bitta koordinatli nuqtani tanlang")); return; }
    const sel = selectedStops().filter(s => s.coord);
    if (sel.length > 10) toast(tr("Google Maps принимает до 10 точек — лишние идут в DOCX-лист", "Google Maps 10 nuqtagacha qabul qiladi — qolganlari DOCX da"));
    window.open(url, "_blank", "noopener");
    sound("tap");
  }
  function copyRouteLink() {
    const url = gmapsUrl();
    if (!url) { toast(tr("Нет точек для ссылки", "Havola uçun nuqtalar yöq")); return; }
    try { if (navigator.clipboard) navigator.clipboard.writeText(url).catch(() => {}); } catch (_) {}
    toast(tr("Ссылка на маршрут скопирована", "Marshrut havolasi nusxalandi"));
    sound("tap");
  }
  function exportRouteCalendar() {
    const me = getMe();
    const sel = selectedStops();
    if (!me || !sel.length) { toast(tr("Выберите точки маршрута", "Marshrut nuqtalarini tanlang")); return; }
    const st = getState();
    st.calendarEvents = st.calendarEvents || [];
    const d = new Date(); d.setDate(d.getDate() + 1);
    const dateStr = d.toISOString().slice(0, 10);
    const m = routeMetrics();
    st.calendarEvents.unshift({
      id: "ev_route_" + Date.now().toString(36),
      userId: me.id, date: dateStr, time: "15:00",
      title: tr("Маршрут обхода", "Obxod marshruti") + ` • ${sel.length} ${tr("точек", "nuqta")}`,
      desc: sel.map((s, i) => `${i + 1}. ${s.title}${s.sub ? " — " + s.sub : ""}`).join("\n") + `\n${tr("Путь", "Yöl")}: ${fmtKm(m.dist)} • ${tr("Время", "Vaqt")}: ${fmtMin(m.totalMin)}`,
      color: "#f59e0b"
    });
    try { if (typeof saveState === "function") saveState(); } catch (_) {}
    if (typeof window.renderCalendarAndBlog === "function" && typeof activeTab !== "undefined" && activeTab === "calendar") window.renderCalendarAndBlog();
    celebrate.preset("task", document.getElementById("loRouteCalBtn"));
    toast(tr(`Маршрут добавлен в календарь на ${dateStr}`, `Marshrut ${dateStr} sanasiga taqvimga qöşildi`));
  }
  function exportRouteDocx() {
    const sel = selectedStops();
    if (!sel.length) { toast(tr("Выберите точки маршрута", "Marshrut nuqtalarini tanlang")); return; }
    const me = getMe();
    const m = routeMetrics();
    const dateStr = new Date().toISOString().slice(0, 10);
    const P = (text, opts) => (typeof docxPara === "function" && typeof docxRun === "function")
      ? docxPara(docxRun(text, opts || {}), opts || {})
      : `<w:p><w:r><w:t xml:space="preserve">${esc(text)}</w:t></w:r></w:p>`;
    const parts = [];
    parts.push(P(tr("МАРШРУТНЫЙ ЛИСТ ОБХОДА", "OBXOD MARSHRUT VARAQASI"), { bold: true, sz: 28, align: "center", after: 80 }));
        parts.push(P(`${tr("Дата", "Sana")}: ${dateStr} • ${tr("Тютор", "Tyutor")}: ${me ? me.name : "—"} • ${tr("Транспорт", "Transport")}: ${route.transport === "walk" ? tr("пешком", "piyoda") : route.transport === "bike" ? tr("велосипед", "velosiped") : tr("авто", "avto")}`, { sz: 21, color: "475569", align: "center", after: 60 }));
    parts.push(P(`${tr("Старт (ТТЖ)", "Bosh (TTJ)")}: ${CAMPUS.lat}, ${CAMPUS.lng} — ${CAMPUS_LINK}`, { sz: 19, color: "64748B", align: "center", after: 160 }));
    parts.push(P(`${tr("Точек", "Nuqtalar")}: ${m.count} • ${tr("Путь", "Yöl")}: ${fmtKm(m.dist)} • ${tr("Общее время", "Umumiy vaqt")}: ${fmtMin(m.totalMin)} (${tr("в пути", "yölda")} ${fmtMin(m.moveMin)} + ${tr("осмотр", "korik")} ${fmtMin(m.count * route.perStop)})`, { bold: true, sz: 22, after: 140 }));
    let prev = routeOrigin();
    sel.forEach((s, i) => {
      const leg = s.coord ? haversine(prev, s.coord) * 1.25 : null;
      if (s.coord) prev = s.coord;
      parts.push(P(`${i + 1}. ${s.title}`, { bold: true, sz: 24, color: "1D4ED8", before: 160, after: 40 }));
      parts.push(P(`${tr("Студенты", "Talabalar")}: ${s.sub || "—"}${s.days === null ? " • " + tr("не проверялось", "tekşirilmagan") : " • " + tr("последняя проверка", "oxirgi tekşiruv") + ": " + s.days + " " + tr("дн. назад", "kun oldin")}`, { sz: 21, color: "475569", after: 30 }));
      if (s.residents && s.residents.length) {
        parts.push(P(s.residents.map(r => `${r.name}${r.phone ? " • " + r.phone : ""}`).join("; "), { sz: 20, color: "64748B", after: 30 }));
      }
      parts.push(P(`${tr("Переход", "Ötiş")}: ${leg === null ? tr("координаты не заданы", "koordinatalar belgilanmagan") : fmtKm(leg)} • ${tr("Осмотр", "Korik")}: ${route.perStop} ${tr("мин", "daq")} • ${tr("Отметка о выполнении", "Bajarilganlik belgisi")}: ____________`, { sz: 20, after: 60 }));
    });
    parts.push(P(tr("Подпись тютора: ____________________    Дата: ____________", "Tyutor imzosi: ____________________    Sana: ____________"), { sz: 21, before: 220 }));
    let blob;
    if (typeof buildSimpleTemplateDocxBlob === "function") blob = buildSimpleTemplateDocxBlob(parts.join(""));
    else {
      const xml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>${parts.join("")}<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1134" w:right="850" w:bottom="1134" w:left="1417"/></w:sectPr></w:body></w:document>`;
      blob = new Blob([xml], { type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document" });
    }
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `Marshrut_${dateStr}.docx`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    celebrate.preset("kpi", document.getElementById("loRouteDocxBtn"));
    toast(tr("Маршрутный лист DOCX сформирован", "Marshrut varaqasi DOCX tayyorlandi"));
  }

  function injectRouteEntryButton() {
    const head = document.querySelector("#inspectionPlanContainer .card-head");
    if (!head || document.getElementById("loRouteOpenBtn")) return;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.id = "loRouteOpenBtn";
    btn.className = "btn-export";
    btn.style.height = "36px";
    btn.innerHTML = `${LO_IC.route}<span>${tr("Маршрут обхода", "Obxod marshruti")}</span>`;
    btn.title = tr("Собрать маршрут из просроченных комнат и квартир", "Muddati ötgan xona va xonadonlardan marshrut yiğish");
    btn.onclick = () => window.openRouteBuilder();
    const right = head.querySelector(".pill-tabs-sm");
    if (right) head.insertBefore(btn, right);
    else head.appendChild(btn);
  }

  // ---------- 5. ХУКИ / ИНИЦИАЛИЗАЦИЯ ----------
  function wrapFn(name, after) {
    const orig = window[name];
    if (typeof orig !== "function" || orig.__loWrapped) return;
    const w = function () {
      const res = orig.apply(this, arguments);
      try { after(); } catch (_) {}
      return res;
    };
    w.__loWrapped = true;
    window[name] = w;
  }

  let _syncT = null;
  function syncLiveOps() {
    if (!getMe()) return;
    ensureLiveOpsStyles();
    radarLoadPrefs();
    renderRadarWidget();
    injectRouteEntryButton();
    syncRadarSettingsRow();
    patchWrappedStoryName();
  }
  function queueSync() {
    if (_syncT) return;
    _syncT = setTimeout(() => { _syncT = null; syncLiveOps(); }, 160);
  }

  wrapFn("renderDashboard", queueSync);
  wrapFn("renderAllViews", queueSync);
  wrapFn("setLanguage", queueSync);
  wrapFn("renderInspectionPlanWidget", injectRouteEntryButton);
  wrapFn("switchTab", () => { pushMyPresenceTab(); queueSync(); });
  wrapFn("openDashboardWidgetSettings", () => setTimeout(syncRadarSettingsRow, 60));
  wrapFn("openPortalWrapped", () => {
    setTimeout(patchWrappedStoryName, 30);
    setTimeout(patchWrappedStoryName, 280);
  });

  const origGS = window.renderGlobalSearchResults;
  if (typeof origGS === "function" && !origGS.__loWrapped) {
    const w = function (q) {
      const s = String(q || "").trim().toLowerCase();
      const box = document.getElementById("globalSearchResults");
      if (box && (s.startsWith("/маршрут") || s.startsWith("/route") || s.startsWith("/marshrut"))) {
        box.innerHTML = `<div class="gs-group-title">${tr("Маршрут обхода", "Obxod marshruti")}</div>
          <div class="gs-item" onclick="closeModal('globalSearchModal'); window.openRouteBuilder();">
            <div><div class="gs-item-title">${tr("Открыть конструктор маршрута", "Marshrut konstruktorini oçiş")}</div>
            <div class="gs-item-sub">${tr("Комнаты и квартиры из план-графика → карта, Google Maps, DOCX", "Rejadagi xona va xonadonlar → xarita, Google Maps, DOCX")}</div></div>
            <span class="badge-pill">${tr("Маршрут", "Marshrut")}</span>
          </div>`;
        return;
      }
      return origGS.apply(this, arguments);
    };
    w.__loWrapped = true;
    window.renderGlobalSearchResults = w;
  }

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stopRadarLoop();
    else if (!radar.collapsed && !radar.hidden) startRadarLoop();
    pushMyPresenceTab();
  });
  window.addEventListener("resize", () => {
    if (route.open) { if (route.map) { try { route.map.invalidateSize(); } catch (_) {} } else drawFallbackMap(); }
    if (!radar.collapsed && !radar.hidden) {
      radar.layoutSig = "";
      stopRadarLoop();
      renderRadarWidget();
    }
  }, { passive: true });

  if (typeof IntersectionObserver !== "undefined") {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(en => {
        if (en.target.id === "loRadarHost") {
          radar.inView = en.isIntersecting;
          if (en.isIntersecting) startRadarLoop(); else stopRadarLoop();
        }
      });
    }, { threshold: 0.05 });
    const mo = new MutationObserver(() => {
      const h = document.getElementById("loRadarHost");
      if (h && !h.__loObserved) { h.__loObserved = true; io.observe(h); }
    });
    mo.observe(document.body, { childList: true, subtree: true });
  }

  // Сторис: имя правится при каждой смене слайда
  if (typeof MutationObserver !== "undefined") {
    let storyT = null;
    const storyObs = new MutationObserver((muts) => {
      if (_loRendering || storyT) return;
      const inStory = muts.some(m => {
        const n = m.target;
        if (!n) return false;
        const el = n.nodeType === 1 ? n : n.parentElement;
        return !!(el && el.closest && el.closest("#dlpWrappedModal"));
      });
      if (!inStory) return;
      storyT = requestAnimationFrame(() => { storyT = null; patchWrappedStoryName(); });
    });
    storyObs.observe(document.body, { childList: true, subtree: true, characterData: true });
  }

  // Наблюдатель реагирует ТОЛЬКО на чужие изменения DOM (не на наши собственные),
  // иначе радар перерисовывался бы по кругу и мерцал.
  if (typeof MutationObserver !== "undefined") {
    let t = null;
    const obs = new MutationObserver((muts) => {
      if (_loRendering || t) return;
      const foreign = muts.some(m => !isLoOwnNode(m.target));
      if (!foreign) return;
      t = setTimeout(() => { t = null; queueSync(); }, 220);
    });
    obs.observe(document.body, { childList: true, subtree: true });
  }

  ensureLiveOpsStyles();
  installCelebrateHooks();
  connectPresence();
  if (getMe()) { syncLiveOps(); pushMyPresenceTab(); }
})();
