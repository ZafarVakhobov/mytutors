// ==================== MYTUTORS DATA STUDIO (js/portal-data-studio.js) ====================
// Четыре инструмента целостности данных и презентации:
// 1. MERGE  — мастер слияния дублей поле-за-полем (предпросмотр, перенос связей, откат).
// 2. TIME   — «Машина времени» базы: слайдер даты, метрики на дату, графики, DOCX/CSV.
// 3. ZEN    — дзен-режим виджета по двойному клику (блюр фона, зум, навигация, печать).
// 4. LAB    — лаборатория бэкапа: проверка целостности, песочница, автоисправление, журнал.
(function initPortalDataStudio() {
  if (window.__portalDataStudioLoaded) return;
  window.__portalDataStudioLoaded = true;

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
  function toast(m, o) { try { if (typeof showToast === "function") showToast(m, o); } catch (_) {} }
  function sound(k) { try { if (window.portalUiSounds) window.portalUiSounds.play(k || "tap"); } catch (_) {} }
  function confetti(kind, el) { try { if (window.portalConfetti) window.portalConfetti.preset(kind || "task", el || null); } catch (_) {} }
  function clone(o) { try { return JSON.parse(JSON.stringify(o)); } catch (_) { return o; } }
  function save() { try { if (typeof saveState === "function") saveState(); } catch (_) {} }
  function rerender() { try { if (typeof renderAllViews === "function") renderAllViews(); } catch (_) {} }
  function audit(type, subject, desc, extra) {
    try { if (typeof logAuditAction === "function") logAuditAction(type, subject, desc, extra || {}); } catch (_) {}
  }
  function syncTutor(id) { try { if (id && typeof syncSpecificTutorFolder === "function") syncSpecificTutorFolder(id); } catch (_) {} }
  function download(blob, name) {
    try {
      if (typeof triggerDownload === "function") { triggerDownload(URL.createObjectURL(blob), name); return; }
    } catch (_) {}
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob); a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 5000);
  }
  function userName(id) {
    const u = (getState().users || []).find(x => x && x.id === id);
    return u ? u.name : (id ? String(id) : "—");
  }
  function dayMs() { return 86400000; }
  function iso(d) {
    const x = new Date(d);
    return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, "0")}-${String(x.getDate()).padStart(2, "0")}`;
  }
  function tsOf(s) {
    if (!s) return 0;
    if (typeof s === "number") return s;
    const m = String(s).match(/^(\d{4})-(\d{2})-(\d{2})/);
    if (m) return new Date(+m[1], +m[2] - 1, +m[3], 12).getTime();
    const p = Date.parse(s);
    return isFinite(p) ? p : 0;
  }
  function fmtDate(s) {
    const t = tsOf(s); if (!t) return "—";
    const d = new Date(t);
    const M = isOz()
      ? ["yan", "fev", "mar", "apr", "may", "iyn", "iyl", "avg", "sen", "okt", "noy", "dek"]
      : ["янв", "фев", "мар", "апр", "мая", "июн", "июл", "авг", "сен", "окт", "ноя", "дек"];
    return `${d.getDate()} ${M[d.getMonth()]} ${d.getFullYear()}`;
  }
  function upperBound(arr, v) {
    let lo = 0, hi = arr.length;
    while (lo < hi) { const mid = (lo + hi) >> 1; if (arr[mid] <= v) lo = mid + 1; else hi = mid; }
    return lo;
  }
  function uid(p) { return (p || "id") + "_" + Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }
  function lsGet(k, def) { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? def : v; } catch (_) { return def; } }
  function lsSet(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (_) { return false; } }
  function postsOf(st) { return st.telegramPosts || st.posts || st.tgPosts || []; }
  function dormEntries(d) {
    try { if (typeof getDormLogEntries === "function") return getDormLogEntries(d) || []; } catch (_) {}
    return d && Array.isArray(d.entries) ? d.entries : [];
  }
  function rentEntries(r) {
    try { if (typeof getRentLogEntries === "function") return getRentLogEntries(r) || []; } catch (_) {}
    return r && Array.isArray(r.entries) ? r.entries : [];
  }
  function rentResidents(r) {
    try { if (typeof getRentLogResidents === "function") return getRentLogResidents(r) || []; } catch (_) {}
    return (r && (r.residents || [])) || [];
  }
  function pmEntries(pm) {
    try { if (typeof getParentMeetingEntries === "function") return getParentMeetingEntries(pm) || []; } catch (_) {}
    return pm && Array.isArray(pm.entries) ? pm.entries : [pm];
  }
  function hasText(v) { return String(v ?? "").trim() !== ""; }
  function cardComplete(s) {
    const need = [s.name, s.group, s.course, s.phone, s.pinfl, s.birthDate];
    const housing = s.housingType === "dorm" ? s.room : s.address;
    const parent = Array.isArray(s.family) && s.family.some(m => m && (hasText(m.name) || hasText(m.phone)));
    let ok = need.filter(hasText).length + (hasText(housing) ? 1 : 0) + (parent ? 1 : 0);
    return Math.round((ok / 8) * 100);
  }

  const C = {
    merge: "#6366f1", time: "#06b6d4", zen: "#10b981", lab: "#f59e0b",
    danger: "#db2777", blue: "#2563eb", violet: "#7c3aed", ok: "#059669", warn: "#d97706"
  };
  const IC = {
    flask: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3h6"/><path d="M10 3v6l-5.5 9.5a2 2 0 0 0 1.7 3h11.6a2 2 0 0 0 1.7 -3l-5.5 -9.5v-6"/><path d="M7 15h10"/></svg>`,
    merge: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M7 21v-6a4 4 0 0 1 4 -4h6"/><path d="M17 3l4 4l-4 4"/><path d="M7 3v6a4 4 0 0 0 4 4h2"/><path d="M4 18l3 3l3 -3"/></svg>`,
    clock: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0"/><path d="M12 7v5l3 3"/></svg>`,
    zen: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8v-2a2 2 0 0 1 2 -2h2"/><path d="M4 16v2a2 2 0 0 0 2 2h2"/><path d="M16 4h2a2 2 0 0 1 2 2v2"/><path d="M16 20h2a2 2 0 0 0 2 -2v-2"/><path d="M9 12h6"/><path d="M12 9v6"/></svg>`,
    shield: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l8 4v5c0 5 -3.5 8.5 -8 9c-4.5 -.5 -8 -4 -8 -9v-5z"/><path d="M9 12l2 2l4 -4"/></svg>`,
    x: `<svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M18 6l-12 12"/><path d="M6 6l12 12"/></svg>`,
    chevL: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6l-6 6l6 6"/></svg>`,
    chevR: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6l-6 6"/></svg>`,
    play: `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M6 4l14 8l-14 8z"/></svg>`,
    pause: `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M6 4h4v16h-4z"/><path d="M14 4h4v16h-4z"/></svg>`,
    doc: `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3v4a1 1 0 0 0 1 1h4"/><path d="M17 21h-10a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2h7l5 5v11a2 2 0 0 1 -2 2z"/><path d="M9 13h6"/><path d="M9 17h6"/></svg>`,
    print: `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M17 17h2a2 2 0 0 0 2 -2v-4a2 2 0 0 0 -2 -2h-14a2 2 0 0 0 -2 2v4a2 2 0 0 0 2 2h2"/><path d="M17 9v-4a2 2 0 0 0 -2 -2h-6a2 2 0 0 0 -2 2v4"/><path d="M7 13m0 2a2 2 0 0 1 2 -2h6a2 2 0 0 1 2 2v4a2 2 0 0 1 -2 2h-6a2 2 0 0 1 -2 -2z"/></svg>`,
    undo: `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 14l-4 -4l4 -4"/><path d="M5 10h11a4 4 0 1 1 0 8h-1"/></svg>`,
    search: `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M10 10m-7 0a7 7 0 1 0 14 0a7 7 0 1 0 -14 0"/><path d="M21 21l-6 -6"/></svg>`,
    up: `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19v-14"/><path d="M6 11l6 -6l6 6"/></svg>`
  };

  // ---------- 1. СТИЛИ ----------
  function ensureStyles() {
    let st = document.getElementById("pdsStyles");
    if (!st) { st = document.createElement("style"); st.id = "pdsStyles"; document.head.appendChild(st); }
    st.textContent = `
      .pds-scroll::-webkit-scrollbar{width:8px;height:8px}
      .pds-scroll::-webkit-scrollbar-track{background:var(--surface-alt);border-radius:99px}
      .pds-scroll::-webkit-scrollbar-thumb{background:rgba(99,102,241,.42);border-radius:99px}
      .pds-scroll::-webkit-scrollbar-thumb:hover{background:rgba(99,102,241,.72)}
      .pds-scroll{scrollbar-width:thin;scrollbar-color:rgba(99,102,241,.5) var(--surface-alt)}
      .pds-modal{z-index:1580!important}
      .pds-modal .modal-box{display:flex;flex-direction:column;overflow:hidden;max-height:94vh}
      .pds-head{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:15px 20px;border-bottom:1px solid var(--border);
        background:linear-gradient(120deg,rgba(var(--pds-rgb,99,102,241),.12),rgba(6,182,212,.06) 62%,transparent)}
      .pds-head-l{display:flex;align-items:center;gap:12px;min-width:0}
      .pds-head-ico{width:42px;height:42px;border-radius:13px;flex-shrink:0;display:inline-flex;align-items:center;justify-content:center;
        color:var(--pds-c,#6366f1);background:rgba(var(--pds-rgb,99,102,241),.13);border:1px solid rgba(var(--pds-rgb,99,102,241),.28)}
      .pds-title{font-size:16px;font-weight:800;color:var(--text);letter-spacing:-.01em}
      .pds-sub{font-size:12px;color:var(--text-muted);margin-top:2px}
      .pds-body{padding:16px 20px 18px;overflow-y:auto;min-height:0}
      .pds-foot{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;padding:12px 20px;border-top:1px solid var(--border);background:var(--surface)}
      .pds-chip{display:inline-flex;align-items:center;gap:6px;height:26px;padding:0 10px;border-radius:999px;font-size:11px;font-weight:800;
        background:var(--surface-alt);border:1px solid var(--border);color:var(--text-muted);white-space:nowrap;font-variant-numeric:tabular-nums}
      .pds-chip.ok{background:rgba(16,185,129,.12);border-color:rgba(16,185,129,.32);color:#059669}
      .pds-chip.warn{background:rgba(245,158,11,.13);border-color:rgba(245,158,11,.34);color:#d97706}
      .pds-chip.err{background:rgba(219,39,119,.12);border-color:rgba(219,39,119,.32);color:#be185d}
      body.dark .pds-chip.ok{color:#34d399}body.dark .pds-chip.warn{color:#fbbf24}body.dark .pds-chip.err{color:#f472b6}
      .pds-sect{font-size:10.5px;font-weight:800;text-transform:uppercase;letter-spacing:.06em;color:var(--text-muted);margin:14px 2px 8px}
      .pds-sect:first-child{margin-top:0}
      .pds-box{background:var(--surface-alt);border:1px solid var(--border);border-radius:14px;padding:12px 14px}
      .pds-btn{display:inline-flex;align-items:center;gap:6px;height:34px;padding:0 13px;border-radius:11px;border:1px solid var(--border);
        background:var(--surface);color:var(--text);font-family:inherit;font-size:12.5px;font-weight:700;cursor:pointer;white-space:nowrap;transition:all .15s ease}
      .pds-btn:hover{border-color:var(--pds-c,#6366f1);color:var(--pds-c,#6366f1);background:var(--surface-alt)}
      .pds-btn:disabled{opacity:.45;cursor:not-allowed}
      .pds-btn.solid{background:var(--pds-c,#6366f1);border-color:transparent;color:#fff}
      .pds-btn.solid:hover{filter:brightness(1.08);color:#fff}
      .pds-btn.danger{border-color:rgba(219,39,119,.4);color:#be185d}
      .pds-btn.sm{height:28px;padding:0 10px;font-size:11.5px;border-radius:9px}
      .pds-inp{height:34px;border-radius:10px;border:1px solid var(--border);background:var(--surface);color:var(--text);
        font-family:inherit;font-size:12.5px;padding:0 11px;outline:none;min-width:0}
      .pds-inp:focus{border-color:var(--pds-c,#6366f1)}
      .pds-sel{height:34px;border-radius:10px;border:1px solid var(--border);background:var(--surface);color:var(--text);
        font-family:inherit;font-size:12.5px;font-weight:700;padding:0 9px;outline:none;cursor:pointer}
      .pds-grid2{display:grid;grid-template-columns:1fr 1fr;gap:12px}
      .pds-grid3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
      .pds-grid4{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}
      @media(max-width:860px){.pds-grid4{grid-template-columns:repeat(2,1fr)}.pds-grid3{grid-template-columns:1fr}.pds-grid2{grid-template-columns:1fr}}

      /* ==== ХАБ ==== */
      #pdsStudioModal .modal-box{max-width:760px;width:min(95vw,760px)}
      .pds-tile{display:flex;gap:12px;align-items:flex-start;padding:13px 14px;border-radius:15px;background:var(--surface-alt);
        border:1px solid var(--border);cursor:pointer;text-align:left;font-family:inherit;transition:all .16s ease;width:100%}
      .pds-tile:hover{border-color:var(--tc);transform:translateY(-2px);box-shadow:0 10px 26px rgba(15,23,42,.09)}
      .pds-tile-ico{width:38px;height:38px;border-radius:12px;flex-shrink:0;display:inline-flex;align-items:center;justify-content:center;
        color:var(--tc);background:color-mix(in srgb,var(--tc) 13%,transparent);border:1px solid color-mix(in srgb,var(--tc) 26%,transparent)}
      .pds-tile-t{font-size:13.5px;font-weight:800;color:var(--text)}
      .pds-tile-d{font-size:11.5px;color:var(--text-muted);margin-top:3px;line-height:1.45}
      .pds-tile-m{font-size:10.5px;font-weight:800;color:var(--tc);margin-top:6px}

      /* ==== MERGE ==== */
      #pdsMergeModal .modal-box{max-width:1080px;width:min(97vw,1080px)}
      .pds-mg-picker{display:flex;align-items:center;gap:10px;flex-wrap:wrap;padding:11px 13px;border-radius:13px;
        background:var(--surface-alt);border:1px solid var(--border);margin-bottom:12px}
      .pds-mg-table{display:flex;flex-direction:column;gap:6px}
      .pds-mg-row{display:grid;grid-template-columns:minmax(130px,.85fr) minmax(0,1fr) minmax(0,1fr) 132px;gap:10px;align-items:center;
        padding:9px 11px;border-radius:12px;background:var(--surface-alt);border:1px solid var(--border)}
      .pds-mg-row.diff{border-left:3px solid ${C.merge}}
      .pds-mg-row.same{opacity:.72}
      @media(max-width:820px){.pds-mg-row{grid-template-columns:1fr;gap:6px}}
      .pds-mg-key{font-size:12px;font-weight:800;color:var(--text)}
      .pds-mg-key small{display:block;font-size:9.5px;font-weight:600;color:var(--text-muted);font-family:ui-monospace,monospace;margin-top:2px}
      .pds-mg-val{font-size:12px;color:var(--text);word-break:break-word;padding:6px 9px;border-radius:9px;background:var(--surface);border:1px solid var(--border);min-height:32px;display:flex;align-items:center}
      .pds-mg-val.empty{color:var(--text-muted);font-style:italic}
      .pds-mg-val.picked{border-color:${C.merge};background:rgba(99,102,241,.08);font-weight:700}
      .pds-mg-opts{display:flex;gap:4px;flex-wrap:wrap}
      .pds-mg-opt{height:26px;padding:0 9px;border-radius:8px;border:1px solid var(--border);background:var(--surface);
        color:var(--text-muted);font-family:inherit;font-size:11px;font-weight:800;cursor:pointer;transition:all .14s ease}
      .pds-mg-opt:hover{border-color:${C.merge};color:${C.merge}}
      .pds-mg-opt.on{background:${C.merge};border-color:transparent;color:#fff}
      .pds-mg-head{display:grid;grid-template-columns:minmax(130px,.85fr) minmax(0,1fr) minmax(0,1fr) 132px;gap:10px;padding:0 11px 6px}
      @media(max-width:820px){.pds-mg-head{display:none}}
      .pds-mg-hcard{padding:8px 10px;border-radius:11px;background:var(--surface);border:1px solid var(--border)}
      .pds-mg-hcard.prim{border-color:${C.merge};box-shadow:0 0 0 2px rgba(99,102,241,.14)}
      .pds-mg-hname{font-size:12.5px;font-weight:800;color:var(--text);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
      .pds-mg-hmeta{font-size:10.5px;color:var(--text-muted);margin-top:2px}
      .pds-mg-preview{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.1fr);gap:12px;margin-top:12px}
      @media(max-width:820px){.pds-mg-preview{grid-template-columns:1fr}}
      .pds-mg-res{padding:12px 14px;border-radius:14px;background:var(--surface);border:1px solid ${C.merge};box-shadow:0 0 0 3px rgba(99,102,241,.09)}
      .pds-mg-res-name{font-size:15px;font-weight:800;color:var(--text)}
      .pds-mg-res-line{font-size:11.5px;color:var(--text-muted);margin-top:5px;line-height:1.5}
      .pds-mg-link{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:6px 9px;border-radius:9px;
        background:var(--surface);border:1px solid var(--border);font-size:11.5px;margin-bottom:5px}
      .pds-mg-link strong{color:${C.merge}}
      .pds-jrn{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:9px 11px;border-radius:11px;
        background:var(--surface-alt);border:1px solid var(--border);margin-bottom:6px;flex-wrap:wrap}
      #pdsUndoBar{position:fixed;left:50%;bottom:22px;transform:translateX(-50%) translateY(16px);z-index:4400;
        display:flex;align-items:center;gap:12px;padding:11px 14px;border-radius:15px;background:var(--surface);
        border:1px solid ${C.merge};box-shadow:0 18px 46px rgba(15,23,42,.28);opacity:0;transition:all .3s cubic-bezier(.22,1,.36,1);max-width:min(94vw,560px)}
      #pdsUndoBar.on{opacity:1;transform:translateX(-50%) translateY(0)}
      .pds-undo-txt{font-size:12.5px;font-weight:700;color:var(--text);min-width:0}
      .pds-undo-bar{height:3px;border-radius:99px;background:rgba(99,102,241,.2);overflow:hidden;margin-top:5px}
      .pds-undo-bar>div{height:100%;background:${C.merge};transition:width .3s linear}

      /* ==== TIME ==== */
      #pdsTimeModal .modal-box{max-width:1040px;width:min(97vw,1040px)}
      .pds-tm-slider{display:flex;align-items:center;gap:12px;flex-wrap:wrap;padding:12px 14px;border-radius:14px;
        background:var(--surface-alt);border:1px solid var(--border);margin-bottom:12px}
      .pds-tm-range{flex:1 1 240px;min-width:180px;-webkit-appearance:none;appearance:none;height:6px;border-radius:99px;outline:none;
        background:linear-gradient(90deg,${C.time} var(--pds-pct,50%),var(--border) var(--pds-pct,50%))}
      .pds-tm-range::-webkit-slider-thumb{-webkit-appearance:none;width:20px;height:20px;border-radius:50%;background:var(--surface);
        border:3px solid ${C.time};cursor:grab;box-shadow:0 3px 10px rgba(6,182,212,.4)}
      .pds-tm-range::-moz-range-thumb{width:16px;height:16px;border-radius:50%;background:var(--surface);border:3px solid ${C.time};cursor:grab}
      .pds-tm-date{font-size:15px;font-weight:800;color:var(--text);font-variant-numeric:tabular-nums;min-width:132px}
      .pds-tm-metric{padding:11px 13px;border-radius:14px;background:var(--surface-alt);border:1px solid var(--border);border-top:3px solid var(--mc)}
      .pds-tm-mv{font-size:22px;font-weight:800;color:var(--text);line-height:1.1;font-variant-numeric:tabular-nums}
      .pds-tm-ml{font-size:10.5px;font-weight:800;text-transform:uppercase;letter-spacing:.04em;color:var(--text-muted);margin-top:4px}
      .pds-tm-md{font-size:11px;font-weight:700;margin-top:5px}
      .pds-tm-chart{position:relative;background:var(--surface-alt);border:1px solid var(--border);border-radius:14px;padding:10px 12px 6px;margin-bottom:10px}
      .pds-tm-ct{font-size:11.5px;font-weight:800;color:var(--text);margin-bottom:4px;display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap}
      .pds-tm-legend{display:flex;gap:10px;flex-wrap:wrap;font-size:10.5px;font-weight:700;color:var(--text-muted)}
      .pds-tm-legend i{width:14px;height:3px;border-radius:2px;display:inline-block;margin-right:5px;vertical-align:middle}
      .pds-tm-svg{width:100%;height:132px;display:block;cursor:crosshair}
      .pds-tm-tip{position:absolute;pointer-events:none;padding:7px 10px;border-radius:10px;background:var(--surface);
        border:1px solid var(--border);box-shadow:0 10px 26px rgba(15,23,42,.2);font-size:11px;z-index:5;white-space:nowrap;display:none}
      .pds-tm-note{font-size:11px;color:var(--text-muted);line-height:1.55}
      .pds-tm-note b{color:var(--text)}
      .pds-tm-table{width:100%;border-collapse:collapse;font-size:11.5px}
      .pds-tm-table th{text-align:left;padding:7px 9px;color:var(--text-muted);font-weight:800;border-bottom:1px solid var(--border);position:sticky;top:0;background:var(--surface-alt)}
      .pds-tm-table td{padding:7px 9px;border-bottom:1px solid var(--border);font-variant-numeric:tabular-nums}

      /* ==== ZEN ==== */
      #pdsZenOverlay{position:fixed;inset:0;z-index:3600;display:none;align-items:center;justify-content:center;padding:74px 20px 24px}
      #pdsZenOverlay.on{display:flex}
      #pdsZenScrim{position:absolute;inset:0;background:rgba(15,23,42,.55);backdrop-filter:blur(var(--pds-blur,7px));-webkit-backdrop-filter:blur(var(--pds-blur,7px));animation:pdsFade .3s ease}
      #pdsZenOverlay.light #pdsZenScrim{background:rgba(248,250,252,.72)}
      #pdsZenOverlay.clear #pdsZenScrim{background:transparent;backdrop-filter:none;-webkit-backdrop-filter:none}
      @keyframes pdsFade{from{opacity:0}to{opacity:1}}
      #pdsZenStage{position:relative;z-index:2;width:min(1180px,96vw);max-height:calc(100vh - 104px);overflow:auto;
        transform:scale(var(--pds-zoom,1));transform-origin:center center;animation:pdsZenIn .34s cubic-bezier(.22,1,.36,1)}
      @keyframes pdsZenIn{from{opacity:0;transform:scale(calc(var(--pds-zoom,1) * .96))}to{opacity:1;transform:scale(var(--pds-zoom,1))}}
      #pdsZenStage>.bento-card{width:100%;box-shadow:0 30px 80px rgba(15,23,42,.4);margin:0!important}
      #pdsZenBar{position:fixed;top:14px;left:50%;transform:translateX(-50%);z-index:3610;display:flex;align-items:center;gap:7px;
        flex-wrap:wrap;justify-content:center;padding:8px 11px;border-radius:15px;background:var(--surface);border:1px solid var(--border);
        box-shadow:0 14px 40px rgba(15,23,42,.24);max-width:min(96vw,1020px)}
      .pds-zen-count{font-size:11.5px;font-weight:800;color:var(--text-muted);padding:0 6px;font-variant-numeric:tabular-nums;white-space:nowrap}
      .pds-zen-lbl{font-size:10.5px;font-weight:800;color:var(--text-muted);text-transform:uppercase;letter-spacing:.04em}
      .pds-zen-range{width:88px;-webkit-appearance:none;appearance:none;height:5px;border-radius:99px;background:var(--border);outline:none}
      .pds-zen-range::-webkit-slider-thumb{-webkit-appearance:none;width:15px;height:15px;border-radius:50%;background:${C.zen};cursor:grab;border:2px solid var(--surface)}
      .pds-zen-range::-moz-range-thumb{width:12px;height:12px;border-radius:50%;background:${C.zen};border:2px solid var(--surface);cursor:grab}
      .pds-zen-hint{position:absolute;right:8px;top:8px;font-size:9.5px;font-weight:800;color:var(--text-muted);opacity:0;transition:opacity .2s;pointer-events:none}
      .card-head:hover .pds-zen-hint{opacity:.75}
      @media print{
        body.pds-zen-active>*:not(#pdsZenOverlay){display:none!important}
        #pdsZenOverlay{position:static!important;display:block!important;padding:0!important}
        #pdsZenScrim,#pdsZenBar{display:none!important}
        #pdsZenStage{transform:none!important;max-height:none!important;overflow:visible!important;width:100%!important;animation:none!important}
        #pdsZenStage>.bento-card{box-shadow:none!important;border:none!important}
      }

      /* ==== LAB ==== */
      #pdsLabModal .modal-box{max-width:1000px;width:min(97vw,1000px)}
      .pds-lab-drop{border:1.5px dashed var(--border);border-radius:15px;padding:18px;text-align:center;background:var(--surface-alt);
        transition:all .18s ease;cursor:pointer}
      .pds-lab-drop:hover,.pds-lab-drop.over{border-color:${C.lab};background:rgba(245,158,11,.07)}
      .pds-lab-score{display:flex;align-items:center;gap:14px;padding:13px 15px;border-radius:15px;background:var(--surface-alt);border:1px solid var(--border);margin-bottom:12px;flex-wrap:wrap}
      .pds-lab-check{display:flex;align-items:flex-start;gap:10px;padding:10px 12px;border-radius:12px;background:var(--surface-alt);
        border:1px solid var(--border);border-left:3px solid var(--sc);margin-bottom:6px}
      .pds-lab-ct{font-size:12.5px;font-weight:800;color:var(--text)}
      .pds-lab-cd{font-size:11px;color:var(--text-muted);margin-top:2px;line-height:1.45}
      .pds-lab-items{margin-top:6px;display:flex;flex-direction:column;gap:3px;max-height:132px;overflow:auto}
      .pds-lab-item{font-size:10.5px;font-family:ui-monospace,monospace;color:var(--text-muted);padding:3px 7px;border-radius:6px;background:var(--surface)}
      .pds-sb-badge{display:inline-flex;align-items:center;gap:6px;height:26px;padding:0 11px;border-radius:999px;font-size:11px;font-weight:800;
        background:rgba(245,158,11,.15);border:1px solid rgba(245,158,11,.4);color:#b45309}
      body.dark .pds-sb-badge{color:#fbbf24}
      .pds-sb-table{width:100%;border-collapse:collapse;font-size:12px}
      .pds-sb-table th{position:sticky;top:0;background:var(--surface-alt);text-align:left;padding:8px 10px;font-size:10.5px;font-weight:800;
        text-transform:uppercase;letter-spacing:.04em;color:var(--text-muted);border-bottom:1px solid var(--border);z-index:2}
      .pds-sb-table td{padding:8px 10px;border-bottom:1px solid var(--border);color:var(--text)}
      .pds-sb-table tr:hover td{background:rgba(245,158,11,.06);cursor:pointer}
      .pds-diff{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:7px 10px;border-radius:10px;
        background:var(--surface-alt);border:1px solid var(--border);font-size:11.5px;margin-bottom:5px}
      .pds-delta.up{color:#059669;font-weight:800}.pds-delta.down{color:#be185d;font-weight:800}.pds-delta.eq{color:var(--text-muted)}
      @media (prefers-reduced-motion:reduce){
        .pds-tile,#pdsUndoBar,#pdsZenStage,#pdsZenScrim{transition:none!important;animation:none!important}
      }
    `;
  }

  // ---------- 2. ОБЩИЙ КАРКАС МОДАЛКИ ----------
  function makeModal(id, color, rgb, icon, title, sub, maxW) {
    let m = document.getElementById(id);
    if (!m) {
      m = document.createElement("div");
      m.id = id; m.className = "modal-backdrop hidden pds-modal";
      m.addEventListener("click", e => { if (e.target === m) m.classList.add("hidden"); });
      document.body.appendChild(m);
      document.addEventListener("keydown", e => {
        if (e.key === "Escape" && !m.classList.contains("hidden")) m.classList.add("hidden");
      });
    }
    m.innerHTML = `
      <div class="modal-box" style="--pds-c:${color};--pds-rgb:${rgb};${maxW ? `max-width:${maxW};width:min(97vw,${maxW});` : ""}" onclick="event.stopPropagation()">
        <div class="pds-head">
          <div class="pds-head-l">
            <span class="pds-head-ico">${icon}</span>
            <div style="min-width:0"><div class="pds-title">${esc(title)}</div><div class="pds-sub">${esc(sub)}</div></div>
          </div>
          <button type="button" class="icon-circle-btn sm" data-pds-close>${IC.x}</button>
        </div>
        <div class="pds-body pds-scroll" data-pds-body></div>
        <div class="pds-foot" data-pds-foot></div>
      </div>`;
    m.querySelector("[data-pds-close]").onclick = () => { m.classList.add("hidden"); sound("tap"); };
    m.classList.remove("hidden");
    return m;
  }

  // ==================================================================================
  // 3. MERGE — МАСТЕР СЛИЯНИЯ ДУБЛЕЙ
  // ==================================================================================
  const MERGE_JOURNAL = "mytutors_merge_journal_v1";
  const mg = { groupKey: "", leftId: "", rightId: "", choices: {}, groups: [], tab: "merge" };

  const KNOWN_FIELDS = [
    ["name", "Ф.И.О.", "F.I.Ş."], ["group", "Группа", "Guruh"], ["course", "Курс", "Kurs"],
    ["gender", "Пол", "Jinsi"], ["birthDate", "Дата рождения", "Tuğilgan sana"],
    ["studyForm", "Форма обучения", "Öqiş şakli"], ["tutorId", "Тютор", "Tyutor"],
    ["phone", "Телефон", "Telefon"], ["email", "E-mail", "E-mail"],
    ["pinfl", "ПИНФЛ", "JŞŞIR"], ["hemisId", "HEMIS ID", "HEMIS ID"],
    ["housingType", "Тип жилья", "Turar joy turi"], ["room", "Комната ТТЖ", "TTJ xonasi"],
    ["address", "Адрес", "Manzil"], ["landlord", "Владелец жилья", "Uy egasi"],
    ["contractAmount", "Сумма контракта", "Kontrakt summasi"], ["contractDebt", "Долг по контракту", "Kontrakt qarzi"],
    ["empOrg", "Место работы", "İş joyi"], ["empPosition", "Должность", "Lavozim"],
    ["photo", "Фото", "Rasm"], ["family", "Семья / родители", "Oila / ota-onalar"],
    ["languages", "Языки", "Tillar"], ["volunteer", "Волонтёрство", "Volontyorlik"],
    ["social", "Социальный реестр", "Ijtimoiy reestr"], ["achievements", "Достижения", "Yutuqlar"]
  ];
  const SKIP_KEYS = new Set(["id", "createdAt", "updatedAt", "importedAt", "_mergeFrom"]);

  function dupGroups() {
    try { if (typeof collectStudentDuplicates === "function") return collectStudentDuplicates() || []; } catch (_) {}
    const st = getState(), out = [], byKey = new Map();
    const add = (type, key, label, s) => {
      if (!hasText(key)) return;
      const k = type + ":" + String(key).replace(/\D/g, type === "phone" ? "" : "");
      if (!byKey.has(k)) byKey.set(k, { type, key: String(key), label, students: [] });
      byKey.get(k).students.push(s);
    };
    (st.students || []).forEach(s => {
      add("pinfl", s.pinfl, "ПИНФЛ", s);
      add("phone", String(s.phone || "").replace(/\D/g, "").slice(-9), "Телефон", s);
      add("hemis", s.hemisId, "HEMIS ID", s);
    });
    byKey.forEach(g => { if (g.students.length > 1) out.push(g); });
    return out;
  }

  function fmtVal(v, key) {
    if (v === undefined || v === null || v === "") return "—";
    if (key === "tutorId") return userName(v);
    if (Array.isArray(v)) {
      if (!v.length) return "—";
      const parts = v.slice(0, 3).map(x => typeof x === "object" && x ? (x.name || x.title || x.value || x.lang || JSON.stringify(x)) : String(x));
      return `${v.length} · ${parts.join(", ")}${v.length > 3 ? "…" : ""}`;
    }
    if (typeof v === "object") return JSON.stringify(v).slice(0, 110);
    if (typeof v === "boolean") return v ? tr("Да", "Ha") : tr("Нет", "Yöq");
    const s = String(v);
    return s.length > 110 ? s.slice(0, 107) + "…" : s;
  }
  function isEmptyVal(v) {
    return v === undefined || v === null || v === "" || (Array.isArray(v) && !v.length);
  }
  function sameVal(a, b) { return JSON.stringify(a ?? null) === JSON.stringify(b ?? null); }
  function mergeArrays(a, b) {
    const out = [], seen = new Set();
    [...(Array.isArray(a) ? a : []), ...(Array.isArray(b) ? b : [])].forEach(x => {
      const k = JSON.stringify(x);
      if (!seen.has(k)) { seen.add(k); out.push(x); }
    });
    return out;
  }
  function fieldKeys(a, b) {
    const known = KNOWN_FIELDS.map(f => f[0]);
    const extra = [...new Set([...Object.keys(a || {}), ...Object.keys(b || {})])]
      .filter(k => !known.includes(k) && !SKIP_KEYS.has(k)).sort();
    return { known, extra };
  }
  function labelOf(k) {
    const f = KNOWN_FIELDS.find(x => x[0] === k);
    if (f) return tr(f[1], f[2]);
    return k.replace(/([A-Z])/g, " $1").replace(/^./, c => c.toUpperCase());
  }
  function defaultChoice(a, b) {
    if (sameVal(a, b)) return "a";
    if (Array.isArray(a) || Array.isArray(b)) return "merge";
    if (isEmptyVal(a)) return "b";
    if (isEmptyVal(b)) return "a";
    return "a";
  }

  function relinkRefs(state, fromSet, toId, apply, affected) {
    let count = 0;
    const IDF = ["studentId", "partnerId", "targetStudentId"];
    const ARF = ["studentIds", "targetStudentIds"];
    Object.keys(state).forEach(store => {
      if (store === "students" || store === "trash") return;
      const arr = state[store];
      if (!Array.isArray(arr)) return;
      arr.forEach(rec => {
        if (!rec || typeof rec !== "object") return;
        let changed = false;
        const before = apply ? clone(rec) : null;
        const handle = obj => {
          if (!obj || typeof obj !== "object") return;
          IDF.forEach(f => { if (fromSet.has(obj[f])) { count++; if (apply) { obj[f] = toId; changed = true; } } });
          ARF.forEach(f => {
            if (!Array.isArray(obj[f])) return;
            const orig = obj[f];
            const mapped = orig.map(id => { if (fromSet.has(id)) { count++; return toId; } return id; });
            const uniq = [...new Set(mapped)];
            if (apply) { obj[f] = uniq; if (JSON.stringify(uniq) !== JSON.stringify(orig)) changed = true; }
          });
          ["conflictStudent"].forEach(f => {
            if (obj[f] && fromSet.has(obj[f].id)) { count++; if (apply) { obj[f].id = toId; changed = true; } }
          });
          ["residents", "targetStudents"].forEach(f => {
            if (!Array.isArray(obj[f])) return;
            obj[f].forEach(r => { if (r && fromSet.has(r.id)) { count++; if (apply) { r.id = toId; changed = true; } } });
            if (apply) {
              const seen = new Set(); const dd = [];
              obj[f].forEach(r => { const k = r && r.id; if (k && seen.has(k)) { changed = true; return; } if (k) seen.add(k); dd.push(r); });
              obj[f] = dd;
            }
          });
          if (Array.isArray(obj.entries)) obj.entries.forEach(handle);
        };
        handle(rec);
        if (apply && changed && affected) affected.push({ store, id: rec.id, before });
      });
    });
    return count;
  }

  function buildMerged() {
    const st = getState();
    const a = (st.students || []).find(s => s.id === mg.leftId);
    const b = (st.students || []).find(s => s.id === mg.rightId);
    if (!a || !b) return null;
    const { known, extra } = fieldKeys(a, b);
    const out = clone(a);
    [...known, ...extra].forEach(k => {
      const av = a[k], bv = b[k];
      const ch = mg.choices[k] || defaultChoice(av, bv);
      if (ch === "a") out[k] = clone(av);
      else if (ch === "b") out[k] = clone(bv);
      else if (ch === "merge") out[k] = mergeArrays(av, bv);
      else if (ch === "empty") out[k] = Array.isArray(av) || Array.isArray(bv) ? [] : "";
    });
    out.id = a.id;
    out._mergeFrom = [...new Set([...(a._mergeFrom || []), b.id, ...(b._mergeFrom || [])])];
    return { merged: out, a, b };
  }

  window.pdsOpenMerge = function (groupKey, leftId, rightId) {
    ensureStyles();
    mg.groups = dupGroups();
    mg.tab = "merge";
    if (groupKey) mg.groupKey = groupKey;
    if (!mg.groupKey && mg.groups.length) mg.groupKey = mg.groups[0].type + ":" + mg.groups[0].key;
    const g = mg.groups.find(x => (x.type + ":" + x.key) === mg.groupKey);
    const list = g ? g.students : [];
    mg.leftId = leftId || (list[0] && list[0].id) || "";
    mg.rightId = rightId || (list[1] && list[1].id) || "";
    mg.choices = {};
    const m = makeModal("pdsMergeModal", C.merge, "99,102,241", IC.merge,
      tr("Мастер слияния дублей", "Dublikatlarni birlaştiriş ustasi"),
      tr("Выберите значения поле за полем, проверьте предпросмотр и перенос связей", "Har bir maydon qiymatini tanlang, oldindan korib chiqing"), "1080px");
    renderMergeBody(m);
  };

  function renderMergeBody(m) {
    const body = m.querySelector("[data-pds-body]");
    const foot = m.querySelector("[data-pds-foot]");
    const st = getState();
    const groups = mg.groups;
    const g = groups.find(x => (x.type + ":" + x.key) === mg.groupKey);
    const list = g ? g.students : [];
    const a = (st.students || []).find(s => s.id === mg.leftId);
    const b = (st.students || []).find(s => s.id === mg.rightId);

    if (mg.tab === "journal") { renderMergeJournal(m); return; }

    if (!groups.length) {
      body.innerHTML = `<div class="pds-box" style="text-align:center;padding:26px">
        <div style="font-size:14px;font-weight:800;color:var(--text)">${tr("Дубликатов не найдено", "Dublikatlar topilmadi")}</div>
        <div class="pds-sub" style="margin-top:6px">${tr("База чистая по ПИНФЛ, телефону и HEMIS ID.", "Baza JŞŞIR, telefon va HEMIS ID böyiça toza.")}</div></div>`;
      foot.innerHTML = `<button type="button" class="pds-btn" data-mg-journal>${IC.undo}<span>${tr("История слияний", "Birlaştirişlar tarixi")}</span></button>
        <button type="button" class="pds-btn solid" data-pds-close2>${tr("Закрыть", "Yopish")}</button>`;
      foot.querySelector("[data-mg-journal]").onclick = () => { mg.tab = "journal"; renderMergeBody(m); };
      foot.querySelector("[data-pds-close2]").onclick = () => m.classList.add("hidden");
      return;
    }

    const opts = list.map(s => `<option value="${esc(s.id)}">${esc(s.name)} · ${esc(s.group || "—")}</option>`).join("");
    const picker = `
      <div class="pds-mg-picker">
        <span class="pds-chip">${tr("Группа дублей", "Dublikat guruhi")}: <strong style="color:${C.merge};margin-left:4px">${esc(g.label)} ${esc(g.key)}</strong></span>
        <select class="pds-sel" data-mg-group>${groups.map(x => `<option value="${esc(x.type + ":" + x.key)}" ${(x.type + ":" + x.key) === mg.groupKey ? "selected" : ""}>${esc(x.label)}: ${esc(x.key)} (${x.students.length})</option>`).join("")}</select>
        <span class="pds-chip">${tr("Основная", "Asosiy")}</span>
        <select class="pds-sel" data-mg-left>${list.map(s => `<option value="${esc(s.id)}" ${s.id === mg.leftId ? "selected" : ""}>${esc(s.name)} · ${esc(s.group || "—")}</option>`).join("")}</select>
        <span class="pds-chip">${tr("Поглощаемая", "Qöşiladigan")}</span>
        <select class="pds-sel" data-mg-right>${list.map(s => `<option value="${esc(s.id)}" ${s.id === mg.rightId ? "selected" : ""}>${esc(s.name)} · ${esc(s.group || "—")}</option>`).join("")}</select>
        <button type="button" class="pds-btn sm" data-mg-swap>⇄ ${tr("Поменять", "Almaştiriş")}</button>
      </div>`;

    if (!a || !b || a.id === b.id) {
      body.innerHTML = picker + `<div class="pds-box">${tr("Выберите две разные карточки для слияния.", "Birlaştiriş uçun ikkita har xil kartani tanlang.")}</div>`;
      wirePicker(m); foot.innerHTML = ""; return;
    }

    const { known, extra } = fieldKeys(a, b);
    const rowHtml = (k) => {
      const av = a[k], bv = b[k];
      const same = sameVal(av, bv);
      const ch = mg.choices[k] || defaultChoice(av, bv);
      const isArr = Array.isArray(av) || Array.isArray(bv);
      const avT = fmtVal(av, k), bvT = fmtVal(bv, k);
      return `<div class="pds-mg-row ${same ? "same" : "diff"}">
        <div class="pds-mg-key">${esc(labelOf(k))}<small>${esc(k)}</small></div>
        <div class="pds-mg-val ${isEmptyVal(av) ? "empty" : ""} ${ch === "a" ? "picked" : ""}">${esc(avT)}</div>
        <div class="pds-mg-val ${isEmptyVal(bv) ? "empty" : ""} ${ch === "b" ? "picked" : ""}">${esc(bvT)}</div>
        <div class="pds-mg-opts">
          <button type="button" class="pds-mg-opt ${ch === "a" ? "on" : ""}" data-mg-set="${esc(k)}" data-mg-v="a">A</button>
          <button type="button" class="pds-mg-opt ${ch === "b" ? "on" : ""}" data-mg-set="${esc(k)}" data-mg-v="b">B</button>
          ${isArr ? `<button type="button" class="pds-mg-opt ${ch === "merge" ? "on" : ""}" data-mg-set="${esc(k)}" data-mg-v="merge" title="${tr("Объединить списки", "Röyxatlarni birlaştiriş")}">A+B</button>` : ""}
          <button type="button" class="pds-mg-opt ${ch === "empty" ? "on" : ""}" data-mg-set="${esc(k)}" data-mg-v="empty" title="${tr("Очистить", "Tozalaş")}">∅</button>
        </div>
      </div>`;
    };
    const diffCount = [...known, ...extra].filter(k => !sameVal(a[k], b[k])).length;
    const relinks = relinkRefs(clone(st), new Set([b.id]), a.id, false, null);
    const built = buildMerged();
    const mm = built ? built.merged : null;

    body.innerHTML = picker + `
      <div class="pds-mg-head">
        <div></div>
        <div class="pds-mg-hcard prim"><div class="pds-mg-hname">A · ${esc(a.name)}</div><div class="pds-mg-hmeta">${esc(a.group || "—")} · ${esc(a.phone || "—")} · ID ${esc(a.id)}</div></div>
        <div class="pds-mg-hcard"><div class="pds-mg-hname">B · ${esc(b.name)}</div><div class="pds-mg-hmeta">${esc(b.group || "—")} · ${esc(b.phone || "—")} · ID ${esc(b.id)}</div></div>
        <div style="display:flex;align-items:center;font-size:10.5px;font-weight:800;color:var(--text-muted)">${tr("ЧТО ОСТАВИТЬ", "NIMANI QOLDİRİŞ")}</div>
      </div>
      <div class="pds-sect">${tr("Основные поля", "Asosiy maydonlar")} · ${tr("различий", "farqlar")}: ${diffCount}</div>
      <div class="pds-mg-table">${known.map(rowHtml).join("")}</div>
      ${extra.length ? `<div class="pds-sect">${tr("Дополнительные поля карточки", "Kartaning qöşimça maydonlari")} (${extra.length})</div><div class="pds-mg-table">${extra.map(rowHtml).join("")}</div>` : ""}
      <div class="pds-mg-preview">
        <div class="pds-mg-res">
          <div style="font-size:10.5px;font-weight:800;letter-spacing:.05em;color:${C.merge};text-transform:uppercase">${tr("Предпросмотр результата", "Natija oldindan korinişi")}</div>
          <div class="pds-mg-res-name" style="margin-top:6px">${esc(mm.name || "—")}</div>
          <div class="pds-mg-res-line">${esc(mm.group || "—")} · ${mm.course || "—"} ${tr("курс", "kurs")} · ${esc(mm.phone || "—")}</div>
          <div class="pds-mg-res-line">${tr("Жильё", "Turar joy")}: ${esc(mm.housingType === "dorm" ? tr("ТТЖ №", "TTJ №") + (mm.room || "—") : (mm.address || "—"))}</div>
          <div class="pds-mg-res-line">${tr("ПИНФЛ", "JŞŞIR")}: ${esc(mm.pinfl || "—")} · HEMIS: ${esc(mm.hemisId || "—")}</div>
          <div class="pds-mg-res-line">${tr("Тютор", "Tyutor")}: ${esc(userName(mm.tutorId))} · ${tr("заполненность", "töliqligi")}: <strong>${cardComplete(mm)}%</strong></div>
        </div>
        <div class="pds-box">
          <div style="font-size:12px;font-weight:800;color:var(--text);margin-bottom:8px">${tr("Перенос связей и безопасность", "Aloqalarni ötkaziş va xavfsizlik")}</div>
          <div class="pds-mg-link"><span>${tr("Записей дневников и связей будет перенесено", "Kundalik qaydlari va aloqalar ötkaziladi")}</span><strong>${relinks}</strong></div>
          <div class="pds-mg-link"><span>${tr("Карточка B отправится в корзину", "B kartasi savatçaga tüşadi")}</span><strong>1</strong></div>
          <div class="pds-mg-link"><span>${tr("ID основной карточки сохраняется", "Asosiy karta ID si saqlanadi")}</span><strong>${esc(a.id)}</strong></div>
          <div class="pds-tm-note" style="margin-top:8px">${tr("Слияние обратимо: снимок изменяемых записей сохраняется в журнале, откат доступен 60 секунд после операции и в любой момент из истории.", "Birlaştiriş qaytariladi: özgaruvçi qaydlar nusxasi jurnalda saqlanadi, qaytariş 60 soniya va tarixdan istalgan vaqtda mavjud.")}</div>
        </div>
      </div>`;

    foot.innerHTML = `
      <div style="display:flex;gap:7px;flex-wrap:wrap">
        <button type="button" class="pds-btn sm" data-mg-auto="fill">${tr("Заполнить пробелы", "Böşlarni töldiriş")}</button>
        <button type="button" class="pds-btn sm" data-mg-auto="a">${tr("Всё из A", "Hammasi A dan")}</button>
        <button type="button" class="pds-btn sm" data-mg-auto="b">${tr("Всё из B", "Hammasi B dan")}</button>
        <button type="button" class="pds-btn sm" data-mg-journal>${IC.undo}<span>${tr("История", "Tarix")}</span></button>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        <button type="button" class="pds-btn" data-pds-close2>${tr("Отмена", "Bekor qiliş")}</button>
        <button type="button" class="pds-btn solid" data-mg-commit>${IC.merge}<span>${tr("Слить карточки", "Kartalarni birlaştiriş")}</span></button>
      </div>`;

    wirePicker(m);
    body.querySelectorAll("[data-mg-set]").forEach(btn => {
      btn.onclick = () => { mg.choices[btn.dataset.mgSet] = btn.dataset.mgV; sound("tap"); renderMergeBody(m); };
    });
    foot.querySelectorAll("[data-mg-auto]").forEach(btn => {
      btn.onclick = () => {
        const mode = btn.dataset.mgAuto;
        [...known, ...extra].forEach(k => {
          const av = a[k], bv = b[k];
          if (mode === "a") mg.choices[k] = "a";
          else if (mode === "b") mg.choices[k] = "b";
          else mg.choices[k] = (Array.isArray(av) || Array.isArray(bv)) ? "merge" : defaultChoice(av, bv);
        });
        sound("tap"); renderMergeBody(m);
      };
    });
    foot.querySelector("[data-mg-journal]").onclick = () => { mg.tab = "journal"; renderMergeBody(m); };
    foot.querySelector("[data-pds-close2]").onclick = () => m.classList.add("hidden");
    foot.querySelector("[data-mg-commit]").onclick = () => commitMerge(m);
  }

  function wirePicker(m) {
    const body = m.querySelector("[data-pds-body]");
    const gs = body.querySelector("[data-mg-group]");
    if (gs) gs.onchange = () => {
      mg.groupKey = gs.value; mg.choices = {};
      const g = mg.groups.find(x => (x.type + ":" + x.key) === mg.groupKey);
      mg.leftId = g.students[0].id; mg.rightId = (g.students[1] || g.students[0]).id;
      renderMergeBody(m);
    };
    const ls = body.querySelector("[data-mg-left]");
    if (ls) ls.onchange = () => { mg.leftId = ls.value; mg.choices = {}; renderMergeBody(m); };
    const rs = body.querySelector("[data-mg-right]");
    if (rs) rs.onchange = () => { mg.rightId = rs.value; mg.choices = {}; renderMergeBody(m); };
    const sw = body.querySelector("[data-mg-swap]");
    if (sw) sw.onclick = () => { const t = mg.leftId; mg.leftId = mg.rightId; mg.rightId = t; mg.choices = {}; sound("tap"); renderMergeBody(m); };
  }

  function commitMerge(m) {
    const st = getState();
    const built = buildMerged();
    if (!built) return;
    const { merged, a, b } = built;
    const affected = [];
    const primaryBefore = clone(a);
    const secondary = clone(b);
    const idxA = st.students.findIndex(s => s.id === a.id);
    if (idxA < 0) return;
    st.students[idxA] = merged;
    relinkRefs(st, new Set([b.id]), a.id, true, affected);
    st.students = st.students.filter(s => s.id !== b.id);
    st.trash = st.trash || [];
    const trashId = uid("trash");
    st.trash.unshift({
      id: trashId, storeKey: "students", item: secondary, ownerId: secondary.tutorId || (getMe() || {}).id,
      title: secondary.name, deletedAt: Date.now(), reason: "merge"
    });
    const journal = lsGet(MERGE_JOURNAL, []);
    const entry = {
      id: uid("mrg"), at: Date.now(), actor: (getMe() || {}).name || "—",
      primaryId: a.id, primaryName: merged.name, secondaryName: secondary.name,
      primaryBefore, secondary, affected, trashId, relinks: affected.length
    };
    journal.unshift(entry);
    while (journal.length > 8) journal.pop();
    if (!lsSet(MERGE_JOURNAL, journal)) { journal.length = 3; lsSet(MERGE_JOURNAL, journal); }
    save();
    syncTutor(merged.tutorId); syncTutor(secondary.tutorId);
    audit("student_edit", merged.name, tr("Слияние дублей карточек студента", "Talaba kartalari dublikatlari birlaştirildi"), { studentId: a.id, studentName: merged.name });
    rerender();
    confetti("resolved", null);
    m.classList.add("hidden");
    showUndoBar(entry);
    toast(tr(`Карточки слиты. Перенесено связей: ${affected.length}. Откат доступен.`, `Kartalar birlaştirildi. Ötkazilgan aloqalar: ${affected.length}. Qaytariş mavjud.`));
  }

  let _undoTimer = null, _undoTick = null;
  function showUndoBar(entry) {
    let bar = document.getElementById("pdsUndoBar");
    if (!bar) { bar = document.createElement("div"); bar.id = "pdsUndoBar"; document.body.appendChild(bar); }
    const total = 60000; const start = Date.now();
    bar.innerHTML = `
      <span style="color:${C.merge};display:inline-flex">${IC.merge}</span>
      <div style="flex:1;min-width:0">
        <div class="pds-undo-txt">${tr("Слияние выполнено", "Birlaştiriş bajarildi")}: ${esc(entry.primaryName)} ← ${esc(entry.secondaryName)}</div>
        <div class="pds-undo-bar"><div style="width:100%"></div></div>
      </div>
      <button type="button" class="pds-btn sm" data-undo>${IC.undo}<span>${tr("Откатить", "Qaytariş")}</span></button>
      <button type="button" class="icon-circle-btn sm" data-undo-x>${IC.x}</button>`;
    requestAnimationFrame(() => bar.classList.add("on"));
    const fill = bar.querySelector(".pds-undo-bar > div");
    const hide = () => { bar.classList.remove("on"); clearInterval(_undoTick); clearTimeout(_undoTimer); };
    bar.querySelector("[data-undo]").onclick = () => { hide(); pdsUndoMerge(entry.id); };
    bar.querySelector("[data-undo-x]").onclick = hide;
    clearInterval(_undoTick); clearTimeout(_undoTimer);
    _undoTick = setInterval(() => {
      const left = Math.max(0, total - (Date.now() - start));
      if (fill) fill.style.width = (left / total * 100) + "%";
    }, 250);
    _undoTimer = setTimeout(hide, total);
  }

  window.pdsUndoMerge = function (entryId) {
    const journal = lsGet(MERGE_JOURNAL, []);
    const e = journal.find(x => x.id === entryId);
    if (!e) { toast(tr("Запись отката не найдена", "Qaytariş yozuvi topilmadi")); return; }
    const st = getState();
    const idx = (st.students || []).findIndex(s => s.id === e.primaryId);
    if (idx >= 0) st.students[idx] = clone(e.primaryBefore);
    else st.students.unshift(clone(e.primaryBefore));
    if (!st.students.some(s => s.id === e.secondary.id)) st.students.unshift(clone(e.secondary));
    (e.affected || []).forEach(a => {
      const arr = st[a.store];
      if (!Array.isArray(arr)) return;
      const i = arr.findIndex(r => r && r.id === a.id);
      if (i >= 0) arr[i] = clone(a.before); else arr.unshift(clone(a.before));
    });
    st.trash = (st.trash || []).filter(x => x.id !== e.trashId);
    lsSet(MERGE_JOURNAL, journal.filter(x => x.id !== entryId));
    save();
    syncTutor(e.primaryBefore.tutorId); syncTutor(e.secondary.tutorId);
    audit("student_edit", e.primaryName, tr("Откат слияния дублей", "Dublikat birlaştirişi qaytarildi"), { studentId: e.primaryId });
    rerender();
    const m = document.getElementById("pdsMergeModal");
    if (m && !m.classList.contains("hidden")) { mg.groups = dupGroups(); renderMergeBody(m); }
    toast(tr("Слияние откачено, обе карточки восстановлены", "Birlaştiriş qaytarildi, ikkala karta tiklandi"));
    sound("save");
  };

  function renderMergeJournal(m) {
    const body = m.querySelector("[data-pds-body]");
    const foot = m.querySelector("[data-pds-foot]");
    const journal = lsGet(MERGE_JOURNAL, []);
    body.innerHTML = journal.length ? journal.map(e => `
      <div class="pds-jrn">
        <div style="min-width:0">
          <div style="font-size:12.5px;font-weight:800;color:var(--text)">${esc(e.primaryName)} ← ${esc(e.secondaryName)}</div>
          <div class="pds-sub">${fmtDate(e.at)} · ${esc(e.actor)} · ${tr("перенесено связей", "ötkazilgan aloqalar")}: ${e.relinks}</div>
        </div>
        <div style="display:flex;gap:6px">
          <button type="button" class="pds-btn sm" data-jrn-undo="${esc(e.id)}">${IC.undo}<span>${tr("Откатить", "Qaytariş")}</span></button>
          <button type="button" class="pds-btn sm danger" data-jrn-del="${esc(e.id)}">${tr("Убрать", "Öçiriş")}</button>
        </div>
      </div>`).join("")
      : `<div class="pds-box" style="text-align:center;padding:24px">${tr("Журнал слияний пуст.", "Birlaştirişlar jurnali böş.")}</div>`;
    foot.innerHTML = `<button type="button" class="pds-btn" data-jrn-back>${IC.chevL}<span>${tr("К слиянию", "Birlaştirişga")}</span></button>
      <button type="button" class="pds-btn solid" data-pds-close2>${tr("Закрыть", "Yopish")}</button>`;
    foot.querySelector("[data-jrn-back]").onclick = () => { mg.tab = "merge"; mg.groups = dupGroups(); renderMergeBody(m); };
    foot.querySelector("[data-pds-close2]").onclick = () => m.classList.add("hidden");
    body.querySelectorAll("[data-jrn-undo]").forEach(b => b.onclick = () => window.pdsUndoMerge(b.dataset.jrnUndo));
    body.querySelectorAll("[data-jrn-del]").forEach(b => b.onclick = () => {
      lsSet(MERGE_JOURNAL, lsGet(MERGE_JOURNAL, []).filter(x => x.id !== b.dataset.jrnDel));
      renderMergeJournal(m);
    });
  }

  // ==================================================================================
  // 4. TIME MACHINE
  // ==================================================================================
  const tm = { idx: null, date: 0, min: 0, max: 0, series: [], playing: false, raf: 0, speed: 1, hover: -1, saved: [] };
  const TM_SAVED = "mytutors_time_checkpoints_v1";

  function buildTmIndex() {
    const st = getState();
    const students = st.students || [];
    const trash = st.trash || [];
    const auditLog = st.auditLog || [];
    const createTs = new Map();
    auditLog.forEach(a => {
      if (a && a.type === "student_create" && a.studentId) {
        const t = tsOf(a.ts || a.at || a.date);
        if (t && (!createTs.has(a.studentId) || t < createTs.get(a.studentId))) createTs.set(a.studentId, t);
      }
    });
    const delTs = new Map();
    trash.forEach(x => { if (x && x.storeKey === "students" && x.item && x.item.id) delTs.set(x.item.id, Number(x.deletedAt) || 0); });
    const people = students.map(s => ({
      id: s.id, tutorId: s.tutorId, housingType: s.housingType,
      room: s.housingType === "dorm" ? String(s.room || "").trim() : "",
      debt: Number(s.contractDebt) || 0, complete: cardComplete(s),
      born: createTs.get(s.id) || tsOf(s.createdAt || s.importedAt || s.addedAt) || 0,
      died: delTs.get(s.id) || 0, alive: true
    }));
    trash.forEach(x => {
      if (x && x.storeKey === "students" && x.item && x.item.id && !people.some(p => p.id === x.item.id)) {
        const s = x.item;
        people.push({
          id: s.id, tutorId: s.tutorId, housingType: s.housingType,
          room: s.housingType === "dorm" ? String(s.room || "").trim() : "",
          debt: Number(s.contractDebt) || 0, complete: cardComplete(s),
          born: createTs.get(s.id) || tsOf(s.createdAt) || 0, died: Number(x.deletedAt) || 0, alive: false
        });
      }
    });
    const roomSeries = new Map(), rentSeries = new Map(), studentRent = new Map();
    (st.dormLogs || []).forEach(d => {
      const key = String(d.room || "").trim(); if (!key) return;
      const arr = dormEntries(d).map(e => tsOf(e.date)).filter(Boolean);
      roomSeries.set(key, [...(roomSeries.get(key) || []), ...arr].sort((a, b) => a - b));
    });
    (st.rentLogs || []).forEach(r => {
      const arr = rentEntries(r).map(e => tsOf(e.date)).filter(Boolean).sort((a, b) => a - b);
      rentSeries.set(r.id, arr);
      const ids = new Set([...(r.studentIds || []), ...rentResidents(r).map(x => x && x.id)].filter(Boolean));
      ids.forEach(id => studentRent.set(id, [...(studentRent.get(id) || []), r.id]));
    });
    const monIntervals = new Map();
    (st.monitoring || []).forEach(m => {
      const ents = [...(m.entries || [])].sort((a, b) => tsOf(a.date) - tsOf(b.date));
      const iv = []; let open = 0;
      ents.forEach(e => {
        const t = tsOf(e.date); if (!t) return;
        const ty = String(e.type || "").toLowerCase();
        if (!open) open = t;
        if (/arch|clos|resolv|positiv|снят|ijobiy/.test(ty)) { iv.push([open, t]); open = 0; }
        else if (/reopen|возврат|qayta/.test(ty) && !open) open = t;
      });
      if (open) iv.push([open, m.status === "archived" ? tsOf(ents[ents.length - 1]?.date) || open : Infinity]);
      monIntervals.set(m.studentId, [...(monIntervals.get(m.studentId) || []), ...iv]);
    });
    const postsByTutor = new Map(); let allPosts = [];
    postsOf(st).forEach(p => {
      const t = tsOf(p.date); if (!t) return;
      allPosts.push(t);
      const tid = p.tutorId || p.authorId || "";
      if (!postsByTutor.has(tid)) postsByTutor.set(tid, []);
      postsByTutor.get(tid).push(t);
    });
    allPosts.sort((a, b) => a - b);
    postsByTutor.forEach(v => v.sort((a, b) => a - b));
    const diaryByTutor = new Map(); let allDiary = [];
    const pushD = (tid, t) => {
      if (!t) return; allDiary.push(t);
      if (!tid) return;
      if (!diaryByTutor.has(tid)) diaryByTutor.set(tid, []);
      diaryByTutor.get(tid).push(t);
    };
    const collect = (arr, getTid, getEnts) => (arr || []).forEach(r => getEnts(r).forEach(e => pushD(getTid(r), tsOf(e.date))));
    collect(st.monitoring, r => r.tutorId, r => r.entries || []);
    collect(st.psychLogs, r => r.tutorId || r.authorId, r => r.entries || []);
    collect(st.preventiveLogs, r => r.tutorId || r.authorId, r => r.entries || []);
    collect(st.parentMeetings, r => r.tutorId, r => pmEntries(r));
    ["sportLogs", "dormPedagogueLogs", "womensCouncilLogs"].forEach(k => collect(st[k], r => r.tutorId || r.authorId, r => r.entries || []));
    collect(st.dormLogs, r => r.tutorId, r => dormEntries(r));
    collect(st.rentLogs, r => r.tutorId, r => rentEntries(r));
    allDiary.sort((a, b) => a - b);
    diaryByTutor.forEach(v => v.sort((a, b) => a - b));
    const tasksByUser = new Map();
    (st.tasks || []).forEach(t => {
      const list = Array.isArray(t.assignees) ? t.assignees : (t.assigneeId ? [t.assigneeId] : []);
      list.forEach(u => {
        if (!tasksByUser.has(u)) tasksByUser.set(u, []);
        tasksByUser.get(u).push({ created: tsOf(t.createdAt || t.date), done: t.done ? (tsOf(t.doneAt || t.updatedAt || t.deadline) || Date.now()) : 0 });
      });
    });
    const tutors = (st.users || []).filter(u => u && u.role === "tutor");
    let min = Date.now(), max = Date.now();
    [...allPosts, ...allDiary].forEach(t => { if (t < min) min = t; });
    people.forEach(p => { if (p.born && p.born < min) min = p.born; });
    if (!isFinite(min) || min >= max) min = max - 120 * dayMs();
    return { people, roomSeries, rentSeries, studentRent, monIntervals, postsByTutor, allPosts, diaryByTutor, allDiary, tasksByUser, tutors, min, max };
  }

  function tmSnapshot(D) {
    const I = tm.idx; if (!I) return null;
    let students = 0, covered = 0, risk = 0, high = 0, debtors = 0, incomplete = 0;
    I.people.forEach(p => {
      if (p.born && p.born > D) return;
      if (p.died && p.died <= D) return;
      students++;
      let last = 0;
      if (p.housingType === "dorm" && p.room) {
        const s = I.roomSeries.get(p.room) || [];
        const n = upperBound(s, D); if (n) last = s[n - 1];
      } else {
        (I.studentRent.get(p.id) || []).forEach(rid => {
          const s = I.rentSeries.get(rid) || [];
          const n = upperBound(s, D); if (n && s[n - 1] > last) last = s[n - 1];
        });
      }
      const overdue = !last || (D - last) > 30 * dayMs();
      if (!overdue) covered++;
      const mon = (I.monIntervals.get(p.id) || []).some(([a, b]) => a <= D && D < b);
      const debt = p.debt > 0; if (debt) debtors++;
      const inc = p.complete < 100; if (inc) incomplete++;
      const score = (overdue ? 30 : 0) + (mon ? 25 : 0) + (debt ? 20 : 0) + (inc ? 15 : 0);
      risk += score; if (score >= 50) high++;
    });
    const posts = upperBound(I.allPosts, D);
    const diary = upperBound(I.allDiary, D);
    let kpiSum = 0;
    I.tutors.forEach(u => {
      const pc = upperBound(I.postsByTutor.get(u.id) || [], D);
      const dc = upperBound(I.diaryByTutor.get(u.id) || [], D);
      const mine = I.people.filter(p => p.tutorId === u.id && (!p.born || p.born <= D) && (!p.died || p.died > D));
      let checks = 0;
      mine.forEach(p => {
        if (p.housingType === "dorm" && p.room) { const s = I.roomSeries.get(p.room) || []; if (upperBound(s, D)) checks++; }
        else (I.studentRent.get(p.id) || []).forEach(rid => { const s = I.rentSeries.get(rid) || []; if (upperBound(s, D)) checks++; });
      });
      const tk = I.tasksByUser.get(u.id) || [];
      const total = tk.filter(x => !x.created || x.created <= D).length;
      const done = tk.filter(x => x.done && x.done <= D).length;
      const base = mine.length ? mine.reduce((a, p) => a + p.complete, 0) / mine.length : 0;
      kpiSum += Math.min(20, pc * 2) + Math.min(20, dc * 2) + Math.min(20, checks * 2) + (base / 100 * 20) + (total ? done / total * 20 : 20);
    });
    return {
      date: D, students, posts, diary,
      coverage: students ? Math.round(covered / students * 100) : 0,
      risk: students ? Math.round(risk / students) : 0,
      high, debtors, incomplete,
      kpi: I.tutors.length ? Math.round(kpiSum / I.tutors.length) : 0
    };
  }

  function tmBuildSeries() {
    const N = 26, out = [];
    for (let i = 0; i < N; i++) {
      const D = tm.min + (tm.max - tm.min) * (i / (N - 1));
      out.push(tmSnapshot(Math.round(D)));
    }
    tm.series = out;
  }

  window.pdsOpenTimeMachine = function () {
    ensureStyles();
    tm.idx = buildTmIndex();
    tm.min = tm.idx.min; tm.max = tm.idx.max;
    tm.saved = lsGet(TM_SAVED, []);
    const sep = new Date(new Date().getFullYear(), 8, 1, 12).getTime();
    tm.date = (sep >= tm.min && sep <= tm.max) ? sep : tm.max;
    tm.playing = false;
    tmBuildSeries();
    const m = makeModal("pdsTimeModal", C.time, "6,182,212", IC.clock,
      tr("Машина времени базы", "Baza vaqt maşinasi"),
      tr("Как выглядели контингент, покрытие обходами, риски и KPI на выбранную дату", "Tanlangan sanada kontingent, obxod qamrovi, xavf va KPI qanday bölgan"), "1040px");
    renderTmBody(m);
  };

  function tmChart(title, series, maxOverride) {
    const W = 900, H = 132, pad = { l: 34, r: 74, t: 10, b: 18 };
    const iw = W - pad.l - pad.r, ih = H - pad.t - pad.b;
    const maxV = maxOverride || Math.max(1, ...series.flatMap(s => s.data));
    const n = tm.series.length;
    const x = i => pad.l + (i / (n - 1)) * iw;
    const y = v => pad.t + ih - (v / maxV) * ih;
    const grid = [0, .25, .5, .75, 1].map(f => {
      const yy = pad.t + ih - f * ih;
      return `<line x1="${pad.l}" y1="${yy}" x2="${pad.l + iw}" y2="${yy}" stroke="var(--border)" stroke-width="1" stroke-dasharray="${f ? "3 5" : ""}"/>
        <text x="${pad.l - 6}" y="${yy + 3}" text-anchor="end" font-size="8.5" fill="var(--text-muted)" font-weight="700">${Math.round(maxV * f)}</text>`;
    }).join("");
    const lines = series.map((s, si) => {
      const d = s.data.map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(" ");
      const lastV = s.data[n - 1];
      return `<path d="${d}" fill="none" stroke="${s.c}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" ${si % 2 ? 'stroke-dasharray="7 4"' : ""}/>
        <circle cx="${x(n - 1)}" cy="${y(lastV)}" r="3.4" fill="${s.c}" stroke="var(--surface-alt)" stroke-width="1.6"/>
        <text x="${x(n - 1) + 8}" y="${y(lastV) + 3.5}" font-size="9.5" font-weight="800" fill="${s.c}">${esc(s.label)} ${lastV}</text>`;
    }).join("");
    const mi = Math.round((tm.date - tm.min) / (tm.max - tm.min) * (n - 1));
    const mx = x(Math.max(0, Math.min(n - 1, mi)));
    const legend = series.map(s => `<span><i style="background:${s.c}"></i>${esc(s.label)}</span>`).join("");
    return `<div class="pds-tm-chart" data-tm-chart>
      <div class="pds-tm-ct"><span>${esc(title)}</span><span class="pds-tm-legend">${legend}</span></div>
      <svg class="pds-tm-svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" data-tm-svg>
        ${grid}${lines}
        <line x1="${mx}" y1="${pad.t}" x2="${mx}" y2="${pad.t + ih}" stroke="${C.time}" stroke-width="2" opacity=".85"/>
        <circle cx="${mx}" cy="${pad.t}" r="3.5" fill="${C.time}"/>
        <line class="pds-tm-hover" x1="0" y1="${pad.t}" x2="0" y2="${pad.t + ih}" stroke="var(--text-muted)" stroke-width="1" stroke-dasharray="3 3" opacity="0"/>
      </svg>
      <div class="pds-tm-tip" data-tm-tip></div>
    </div>`;
  }

  function renderTmBody(m) {
    const body = m.querySelector("[data-pds-body]");
    const foot = m.querySelector("[data-pds-foot]");
    const cur = tmSnapshot(tm.date);
    const now = tmSnapshot(tm.max);
    const delta = (a, b, inv) => {
      const d = a - b;
      if (!d) return `<span class="pds-tm-md" style="color:var(--text-muted)">= ${tr("без изменений", "özgarişsiz")}</span>`;
      const good = inv ? d < 0 : d > 0;
      return `<span class="pds-tm-md" style="color:${good ? C.ok : C.danger}">${d > 0 ? "↑ +" : "↓ "}${d} ${tr("к сегодня", "bugunga nisbatan")}</span>`;
    };
    const pct = ((tm.date - tm.min) / (tm.max - tm.min) * 100).toFixed(1);
    const metric = (v, label, c, d) => `<div class="pds-tm-metric" style="--mc:${c}"><div class="pds-tm-mv">${v}</div><div class="pds-tm-ml">${esc(label)}</div>${d}</div>`;

    body.innerHTML = `
      <div class="pds-tm-slider">
        <button type="button" class="pds-btn sm" data-tm-play>${tm.playing ? IC.pause : IC.play}<span>${tm.playing ? tr("Пауза", "Pauza") : tr("Проиграть", "Oynatiş")}</span></button>
        <input type="range" class="pds-tm-range" data-tm-range min="${tm.min}" max="${tm.max}" step="${dayMs()}" value="${tm.date}" style="--pds-pct:${pct}%">
        <span class="pds-tm-date">${fmtDate(tm.date)}</span>
        <select class="pds-sel" data-tm-speed>
          <option value="1" ${tm.speed === 1 ? "selected" : ""}>×1</option>
          <option value="2" ${tm.speed === 2 ? "selected" : ""}>×2</option>
          <option value="4" ${tm.speed === 4 ? "selected" : ""}>×4</option>
        </select>
        <button type="button" class="pds-btn sm" data-tm-preset="sep">1 ${tr("сен", "sen")}</button>
        <button type="button" class="pds-btn sm" data-tm-preset="m30">−30 ${tr("дн", "kun")}</button>
        <button type="button" class="pds-btn sm" data-tm-preset="today">${tr("Сегодня", "Bugun")}</button>
        <button type="button" class="pds-btn sm" data-tm-save>${tr("Сохранить точку", "Nuqtani saqlaş")}</button>
      </div>
      ${tm.saved.length ? `<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px">${tm.saved.map((s, i) =>
        `<button type="button" class="pds-chip" data-tm-load="${i}" style="cursor:pointer">${fmtDate(s)} ✕</button>`).join("")}</div>` : ""}
      <div class="pds-grid4" style="margin-bottom:12px">
        ${metric(cur.students, tr("Контингент", "Kontingent"), C.blue, delta(cur.students, now.students))}
        ${metric(cur.coverage + "%", tr("Покрытие обходами ≤30 дн", "Obxod qamrovi ≤30 kun"), C.ok, delta(cur.coverage, now.coverage))}
        ${metric(cur.risk, tr("Средний индекс риска", "Ortaça xavf indeksi"), C.danger, delta(cur.risk, now.risk, true))}
        ${metric(cur.kpi, tr("KPI тюторов ★", "Tyutorlar KPI ★"), C.lab, delta(cur.kpi, now.kpi))}
      </div>
      <div class="pds-grid4" style="margin-bottom:14px">
        ${metric(cur.posts, tr("Постов накоплено", "Jami postlar"), C.violet, delta(cur.posts, now.posts))}
        ${metric(cur.diary, tr("Записей дневников", "Kundalik qaydlari"), C.merge, delta(cur.diary, now.diary))}
        ${metric(cur.high, tr("Высокий риск", "Yuqori xavf"), C.danger, delta(cur.high, now.high, true))}
        ${metric(cur.debtors, tr("Должники ★", "Qarzdorlar ★"), C.warn, delta(cur.debtors, now.debtors, true))}
      </div>
      ${tmChart(tr("Контингент и накопленные посты", "Kontingent va jami postlar"), [
        { label: tr("Студенты", "Talabalar"), c: C.blue, data: tm.series.map(s => s.students) },
        { label: tr("Посты", "Postlar"), c: C.violet, data: tm.series.map(s => s.posts) }
      ])}
      ${tmChart(tr("Записи дневников и обходы (накопительно)", "Kundalik qaydlari va obxodlar (jami)"), [
        { label: tr("Дневники", "Kundaliklar"), c: C.merge, data: tm.series.map(s => s.diary) },
        { label: tr("Должники", "Qarzdorlar"), c: C.warn, data: tm.series.map(s => s.debtors) }
      ])}
      ${tmChart(tr("Покрытие, риск и KPI, %", "Qamrov, xavf va KPI, %"), [
        { label: tr("Покрытие", "Qamrov"), c: C.ok, data: tm.series.map(s => s.coverage) },
        { label: tr("Риск", "Xavf"), c: C.danger, data: tm.series.map(s => s.risk) },
        { label: "KPI", c: C.lab, data: tm.series.map(s => s.kpi) }
      ], 100)}
      <div class="pds-grid2" style="margin-top:12px">
        <div class="pds-box">
          <div style="font-size:12px;font-weight:800;color:var(--text);margin-bottom:8px">${tr("Динамика за период", "Davr dinamikasi")}</div>
          <div style="max-height:220px;overflow:auto" class="pds-scroll">
            <table class="pds-tm-table">
              <thead><tr><th>${tr("Дата", "Sana")}</th><th>${tr("Студ.", "Tal.")}</th><th>${tr("Посты", "Post")}</th><th>${tr("Покр.", "Qamr.")}</th><th>${tr("Риск", "Xavf")}</th><th>KPI</th></tr></thead>
              <tbody>${tm.series.filter((_, i) => i % 3 === 0 || i === tm.series.length - 1).map(s =>
                `<tr><td>${fmtDate(s.date)}</td><td>${s.students}</td><td>${s.posts}</td><td>${s.coverage}%</td><td>${s.risk}</td><td>${s.kpi}</td></tr>`).join("")}</tbody>
            </table>
          </div>
        </div>
        <div class="pds-box">
          <div style="font-size:12px;font-weight:800;color:var(--text);margin-bottom:8px">${tr("Что точно, а что оценка", "Nima aniq, nima baho")}</div>
          <div class="pds-tm-note">
            <b>${tr("Точно", "Aniq")}:</b> ${tr("посты, записи дневников и обходы восстанавливаются по датам записей; состав — по журналу создания и корзине удалений.", "postlar, kundalik qaydlari va obxodlar qayd sanalari böyiça tiklanadi; tarkib — yaratiliş jurnali va savatça böyiça.")}<br><br>
            <b>★ ${tr("Оценка", "Baho")}:</b> ${tr("заполненность карточек, долги и статусы заданий не имеют истории — берутся текущие значения. Индекс риска считается по прозрачной модели: просрочка обхода 30 + активный мониторинг 25 + долг 20 + неполная карточка 15.", "karta töliqligi, qarzlar va vazifa holatlari tarixga ega emas — joriy qiymatlar olinadi. Xavf indeksi aniq model: obxod keçikişi 30 + faol monitoring 25 + qarz 20 + töliq emas karta 15.")}
          </div>
        </div>
      </div>`;

    foot.innerHTML = `
      <span class="pds-chip">${tr("Диапазон", "Oraliq")}: ${fmtDate(tm.min)} — ${fmtDate(tm.max)}</span>
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        <button type="button" class="pds-btn" data-tm-csv>${tr("CSV динамики", "Dinamika CSV")}</button>
        <button type="button" class="pds-btn solid" data-tm-docx>${IC.doc}<span>${tr("Отчёт DOCX", "Hisobot DOCX")}</span></button>
      </div>`;

    const range = body.querySelector("[data-tm-range]");
    range.oninput = () => { tm.date = Number(range.value); tm.playing = false; renderTmBody(m); };
    body.querySelector("[data-tm-play]").onclick = () => { tm.playing = !tm.playing; if (tm.playing) tmPlay(m); else cancelAnimationFrame(tm.raf); renderTmBody(m); };
    body.querySelector("[data-tm-speed]").onchange = e => { tm.speed = Number(e.target.value); };
    body.querySelectorAll("[data-tm-preset]").forEach(b => b.onclick = () => {
      const p = b.dataset.tmPreset;
      const sep = new Date(new Date().getFullYear(), 8, 1, 12).getTime();
      tm.date = p === "sep" ? Math.max(tm.min, Math.min(tm.max, sep)) : p === "m30" ? Math.max(tm.min, tm.max - 30 * dayMs()) : tm.max;
      tm.playing = false; sound("tap"); renderTmBody(m);
    });
    body.querySelector("[data-tm-save]").onclick = () => {
      if (!tm.saved.includes(tm.date)) { tm.saved.unshift(tm.date); tm.saved = tm.saved.slice(0, 8); lsSet(TM_SAVED, tm.saved); }
      sound("save"); renderTmBody(m);
    };
    body.querySelectorAll("[data-tm-load]").forEach(b => b.onclick = (e) => {
      const i = Number(b.dataset.tmLoad);
      if (e.offsetX > b.offsetWidth - 22) { tm.saved.splice(i, 1); lsSet(TM_SAVED, tm.saved); }
      else tm.date = tm.saved[i];
      renderTmBody(m);
    });
    body.querySelectorAll("[data-tm-chart]").forEach(box => {
      const svg = box.querySelector("[data-tm-svg]");
      const tip = box.querySelector("[data-tm-tip]");
      const hover = svg.querySelector(".pds-tm-hover");
      svg.addEventListener("mousemove", ev => {
        const r = svg.getBoundingClientRect();
        const fx = (ev.clientX - r.left) / r.width;
        const i = Math.max(0, Math.min(tm.series.length - 1, Math.round(((fx * 900) - 34) / (900 - 108) * (tm.series.length - 1))));
        const s = tm.series[i];
        hover.setAttribute("x1", 34 + (i / (tm.series.length - 1)) * (900 - 108));
        hover.setAttribute("x2", 34 + (i / (tm.series.length - 1)) * (900 - 108));
        hover.setAttribute("opacity", ".6");
        tip.style.display = "block";
        tip.innerHTML = `<b>${fmtDate(s.date)}</b><br>${tr("Студ", "Tal")}: ${s.students} · ${tr("Посты", "Post")}: ${s.posts}<br>${tr("Покрытие", "Qamrov")}: ${s.coverage}% · ${tr("Риск", "Xavf")}: ${s.risk} · KPI: ${s.kpi}`;
        const bx = box.getBoundingClientRect();
        tip.style.left = Math.min(bx.width - 190, Math.max(6, ev.clientX - bx.left + 12)) + "px";
        tip.style.top = (ev.clientY - bx.top + 12) + "px";
      });
      svg.addEventListener("mouseleave", () => { tip.style.display = "none"; hover.setAttribute("opacity", "0"); });
      svg.addEventListener("click", ev => {
        const r = svg.getBoundingClientRect();
        const fx = (ev.clientX - r.left) / r.width;
        const i = Math.max(0, Math.min(tm.series.length - 1, Math.round(((fx * 900) - 34) / (900 - 108) * (tm.series.length - 1))));
        tm.date = tm.series[i].date; tm.playing = false; sound("tap"); renderTmBody(m);
      });
    });
    foot.querySelector("[data-tm-csv]").onclick = tmExportCsv;
    foot.querySelector("[data-tm-docx]").onclick = tmExportDocx;
  }

  function tmPlay(m) {
    cancelAnimationFrame(tm.raf);
    let last = performance.now();
    const step = ts => {
      if (!tm.playing || m.classList.contains("hidden")) return;
      const dt = ts - last; last = ts;
      tm.date += dt * tm.speed * ((tm.max - tm.min) / 14000);
      if (tm.date >= tm.max) { tm.date = tm.max; tm.playing = false; renderTmBody(m); return; }
      const range = m.querySelector("[data-tm-range]");
      if (range) {
        range.value = tm.date;
        range.style.setProperty("--pds-pct", ((tm.date - tm.min) / (tm.max - tm.min) * 100).toFixed(1) + "%");
      }
      const dEl = m.querySelector(".pds-tm-date"); if (dEl) dEl.textContent = fmtDate(tm.date);
      tm.raf = requestAnimationFrame(step);
    };
    tm.raf = requestAnimationFrame(step);
  }

  function tmExportCsv() {
    const head = ["date", "students", "posts", "diary", "coverage_pct", "risk_avg", "high_risk", "debtors", "kpi"];
    const rows = tm.series.map(s => [iso(s.date), s.students, s.posts, s.diary, s.coverage, s.risk, s.high, s.debtors, s.kpi]);
    const csv = "\uFEFF" + [head.join(";"), ...rows.map(r => r.join(";"))].join("\r\n");
    download(new Blob([csv], { type: "text/csv;charset=utf-8" }), `MyTutors_Dynamics_${iso(tm.min)}_${iso(tm.max)}.csv`);
    toast(tr("CSV динамики выгружен", "Dinamika CSV yuklandi"));
  }

  function tmExportDocx() {
    const P = (text, o) => (typeof docxPara === "function" && typeof docxRun === "function")
      ? docxPara(docxRun(text, o || {}), o || {})
      : `<w:p><w:r><w:t xml:space="preserve">${esc(text)}</w:t></w:r></w:p>`;
    const cur = tmSnapshot(tm.date), now = tmSnapshot(tm.max);
    const parts = [];
    parts.push(P(tr("ДИНАМИКА БАЗЫ MYTUTORS", "MYTUTORS BAZASI DINAMIKASI"), { bold: true, sz: 28, align: "center", after: 80 }));
    parts.push(P(`${tr("Период", "Davr")}: ${fmtDate(tm.min)} — ${fmtDate(tm.max)} · ${tr("Точка отсчёта", "Sanoq nuqtasi")}: ${fmtDate(tm.date)}`, { sz: 21, color: "475569", align: "center", after: 160 }));
    parts.push(P(tr("Срез на выбранную дату", "Tanlangan sana kesimi"), { bold: true, sz: 24, color: "0E7490", before: 120, after: 60 }));
    [[tr("Контингент", "Kontingent"), cur.students, now.students], [tr("Покрытие обходами, %", "Obxod qamrovi, %"), cur.coverage, now.coverage],
     [tr("Средний индекс риска", "Ortaça xavf indeksi"), cur.risk, now.risk], ["KPI", cur.kpi, now.kpi],
     [tr("Постов", "Postlar"), cur.posts, now.posts], [tr("Записей дневников", "Kundalik qaydlari"), cur.diary, now.diary],
     [tr("Высокий риск", "Yuqori xavf"), cur.high, now.high]].forEach(([l, v, n]) => {
      parts.push(P(`${l}: ${v}   (${tr("сегодня", "bugun")}: ${n}, ${v - n >= 0 ? "+" : ""}${v - n})`, { sz: 22, after: 40 }));
    });
    parts.push(P(tr("Динамика по контрольным точкам", "Nazorat nuqtalari böyiça dinamika"), { bold: true, sz: 24, color: "0E7490", before: 180, after: 60 }));
    tm.series.forEach((s, i) => {
      if (i % 3 && i !== tm.series.length - 1) return;
      parts.push(P(`${fmtDate(s.date)} — ${tr("студ", "tal")}: ${s.students}, ${tr("посты", "post")}: ${s.posts}, ${tr("покрытие", "qamrov")}: ${s.coverage}%, ${tr("риск", "xavf")}: ${s.risk}, KPI: ${s.kpi}`, { sz: 20, after: 30 }));
    });
    parts.push(P(tr("Методика: посты, дневники и обходы восстановлены по датам записей; состав — по журналу создания и корзине. Заполненность карточек, долги и статусы заданий истории не имеют и взяты текущими. Модель риска: просрочка обхода 30 + мониторинг 25 + долг 20 + неполная карточка 15.", "Metodika: postlar, kundalik va obxodlar qayd sanalari böyiça tiklandi; tarkib — yaratiliş jurnali va savatça böyiça. Karta töliqligi, qarz va vazifa holatlari tarixga ega emas, joriy qiymatlar olindi. Xavf modeli: obxod keçikişi 30 + monitoring 25 + qarz 20 + töliq emas karta 15."), { italic: true, sz: 19, color: "64748B", before: 180 }));
    let blob;
    if (typeof buildSimpleTemplateDocxBlob === "function") blob = buildSimpleTemplateDocxBlob(parts.join(""));
    else blob = new Blob([`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>${parts.join("")}</w:body></w:document>`], { type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document" });
    download(blob, `MyTutors_Dynamics_${iso(tm.date)}.docx`);
    confetti("kpi", null);
    toast(tr("Отчёт динамики DOCX сформирован", "Dinamika hisoboti DOCX tayyorlandi"));
  }

  // ==================================================================================
  // 5. ZEN MODE
  // ==================================================================================
  const zen = { active: false, card: null, origin: null, list: [], i: 0, zoom: 1, blur: 7, scrim: "dark" };

  function zenCards() {
    const view = document.querySelector(".tab-view:not(.hidden)") || document.getElementById("view-dashboard");
    if (!view) return [];
    return [...view.querySelectorAll(".bento-card")].filter(c => {
      if (c.closest("#pdsZenStage")) return false;
      const host = c.parentElement;
      if (host && host.style && host.style.display === "none") return false;
      const r = c.getBoundingClientRect();
      return r.height > 40 && c.offsetParent !== null;
    });
  }
  function zenEnsureOverlay() {
    let ov = document.getElementById("pdsZenOverlay");
    if (ov) return ov;
    ov = document.createElement("div");
    ov.id = "pdsZenOverlay";
    ov.innerHTML = `<div id="pdsZenScrim"></div><div id="pdsZenStage" class="pds-scroll"></div>`;
    document.body.appendChild(ov);
    ov.querySelector("#pdsZenScrim").addEventListener("click", () => zenExit());
    let bar = document.getElementById("pdsZenBar");
    if (!bar) { bar = document.createElement("div"); bar.id = "pdsZenBar"; document.body.appendChild(bar); }
    return ov;
  }
  function zenBarRender() {
    const bar = document.getElementById("pdsZenBar");
    if (!bar) return;
    const title = zen.card ? (zen.card.querySelector(".card-title")?.textContent || tr("Виджет", "Vidjet")).trim() : "";
    bar.innerHTML = `
      <span style="color:${C.zen};display:inline-flex">${IC.zen}</span>
      <span class="pds-zen-lbl">ZEN</span>
      <button type="button" class="pds-btn sm" data-zen-prev title="${tr("Предыдущий виджет", "Oldingi vidjet")}">${IC.chevL}</button>
      <span class="pds-zen-count">${zen.i + 1} / ${zen.list.length}</span>
      <button type="button" class="pds-btn sm" data-zen-next title="${tr("Следующий виджет", "Keyingi vidjet")}">${IC.chevR}</button>
      <span class="pds-zen-count" style="max-width:230px;overflow:hidden;text-overflow:ellipsis">${esc(title)}</span>
      <span class="pds-zen-lbl">${tr("Зум", "Massştab")}</span>
      <button type="button" class="pds-btn sm" data-zen-zoom="-1">−</button>
      <span class="pds-zen-count">${Math.round(zen.zoom * 100)}%</span>
      <button type="button" class="pds-btn sm" data-zen-zoom="1">+</button>
      <span class="pds-zen-lbl">${tr("Блюр", "Xiralik")}</span>
      <input type="range" class="pds-zen-range" data-zen-blur min="0" max="18" step="1" value="${zen.blur}">
      <select class="pds-sel" data-zen-scrim style="height:28px;font-size:11.5px">
        <option value="dark" ${zen.scrim === "dark" ? "selected" : ""}>${tr("Тёмный фон", "Quyuq fon")}</option>
        <option value="light" ${zen.scrim === "light" ? "selected" : ""}>${tr("Светлый фон", "Yoruğ fon")}</option>
        <option value="clear" ${zen.scrim === "clear" ? "selected" : ""}>${tr("Без фона", "Fonsiz")}</option>
      </select>
      <button type="button" class="pds-btn sm" data-zen-print>${IC.print}<span>${tr("Печать / PDF", "Çop etiş / PDF")}</span></button>
      <button type="button" class="pds-btn sm solid" style="--pds-c:${C.zen}" data-zen-exit>${IC.x}<span>Esc</span></button>`;
    bar.querySelector("[data-zen-prev]").onclick = () => zenGo(-1);
    bar.querySelector("[data-zen-next]").onclick = () => zenGo(1);
    bar.querySelectorAll("[data-zen-zoom]").forEach(b => b.onclick = () => {
      zen.zoom = Math.max(.6, Math.min(1.6, zen.zoom + Number(b.dataset.zenZoom) * .1));
      document.getElementById("pdsZenStage").style.setProperty("--pds-zoom", zen.zoom.toFixed(2));
      zenBarRender(); sound("tap");
    });
    bar.querySelector("[data-zen-blur]").oninput = e => {
      zen.blur = Number(e.target.value);
      document.getElementById("pdsZenOverlay").style.setProperty("--pds-blur", zen.blur + "px");
    };
    bar.querySelector("[data-zen-scrim]").onchange = e => {
      zen.scrim = e.target.value;
      const ov = document.getElementById("pdsZenOverlay");
      ov.classList.toggle("light", zen.scrim === "light");
      ov.classList.toggle("clear", zen.scrim === "clear");
    };
    bar.querySelector("[data-zen-print]").onclick = () => window.print();
    bar.querySelector("[data-zen-exit]").onclick = () => zenExit();
  }
  function zenEnter(card) {
    if (!card) return;
    ensureStyles();
    zen.list = zenCards();
    zen.i = Math.max(0, zen.list.indexOf(card));
    const ov = zenEnsureOverlay();
    const stage = ov.querySelector("#pdsZenStage");
    zen.origin = { parent: card.parentNode, next: card.nextSibling };
    zen.card = card;
    stage.appendChild(card);
    zen.active = true;
    document.body.classList.add("pds-zen-active");
    ov.classList.add("on");
    ov.classList.toggle("light", zen.scrim === "light");
    ov.classList.toggle("clear", zen.scrim === "clear");
    ov.style.setProperty("--pds-blur", zen.blur + "px");
    stage.style.setProperty("--pds-zoom", zen.zoom.toFixed(2));
    document.getElementById("pdsZenBar").style.display = "flex";
    zenBarRender();
    window.dispatchEvent(new Event("resize"));
    sound("tap");
  }
  function zenRestore() {
    if (zen.card && zen.origin && zen.origin.parent) {
      try { zen.origin.parent.insertBefore(zen.card, zen.origin.next && zen.origin.next.parentNode === zen.origin.parent ? zen.origin.next : null); } catch (_) {}
    }
    zen.card = null; zen.origin = null;
  }
  function zenExit() {
    if (!zen.active) return;
    zenRestore();
    zen.active = false;
    document.body.classList.remove("pds-zen-active");
    const ov = document.getElementById("pdsZenOverlay"); if (ov) ov.classList.remove("on");
    const bar = document.getElementById("pdsZenBar"); if (bar) bar.style.display = "none";
    window.dispatchEvent(new Event("resize"));
    sound("tap");
  }
  function zenGo(dir) {
    if (!zen.active) return;
    zenRestore();
    zen.list = zenCards();
    if (!zen.list.length) { zenExit(); return; }
    zen.i = (zen.i + dir + zen.list.length) % zen.list.length;
    const card = zen.list[zen.i];
    const stage = document.getElementById("pdsZenStage");
    zen.origin = { parent: card.parentNode, next: card.nextSibling };
    zen.card = card;
    stage.appendChild(card);
    zenBarRender();
    window.dispatchEvent(new Event("resize"));
    sound("tap");
  }
  window.pdsZenEnter = zenEnter;
  window.pdsZenExit = zenExit;

  document.addEventListener("dblclick", e => {
    const head = e.target.closest && e.target.closest(".card-head, .card-title");
    if (!head) return;
    if (head.closest(".pds-modal") || head.closest("#pdsZenStage")) return;
    const card = head.closest(".bento-card");
    if (!card) return;
    e.preventDefault();
    zenEnter(card);
  }, true);
  document.addEventListener("keydown", e => {
    if (!zen.active) return;
    if (e.key === "Escape") { e.preventDefault(); zenExit(); }
    else if (e.key === "ArrowRight") { e.preventDefault(); zenGo(1); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); zenGo(-1); }
    else if (e.key === "+" || e.key === "=") { zen.zoom = Math.min(1.6, zen.zoom + .1); document.getElementById("pdsZenStage").style.setProperty("--pds-zoom", zen.zoom.toFixed(2)); zenBarRender(); }
    else if (e.key === "-") { zen.zoom = Math.max(.6, zen.zoom - .1); document.getElementById("pdsZenStage").style.setProperty("--pds-zoom", zen.zoom.toFixed(2)); zenBarRender(); }
  });
  function zenHints() {
    document.querySelectorAll(".tab-view .bento-card .card-head").forEach(h => {
      if (h.dataset.pdsZenHint) return;
      h.dataset.pdsZenHint = "1";
      if (getComputedStyle(h).position === "static") h.style.position = "relative";
      const s = document.createElement("span");
      s.className = "pds-zen-hint";
      s.textContent = tr("2× клик — Zen", "2× bosuş — Zen");
      h.appendChild(s);
    });
  }

  // ==================================================================================
  // 6. BACKUP LAB
  // ==================================================================================
  const LAB_JOURNAL = "mytutors_backup_lab_journal_v1";
  const lab = { data: null, name: "", sha: "", checks: [], score: 0, sandbox: null, tab: "check", sbTab: "students", sbQ: "", sbGroup: "all", sbPage: 0, fixed: null };

  const COLLECTIONS = ["students", "users", "monitoring", "psychLogs", "preventiveLogs", "parentMeetings",
    "dormLogs", "rentLogs", "telegramPosts", "calendarEvents", "chats", "tasks", "notifications", "auditLog", "kpiHistory", "trash"];

  function pinflOk(v) {
    const s = String(v || "").replace(/\D/g, "");
    if (s.length !== 14) return false;
    const w = [7, 3, 1]; let sum = 0;
    for (let i = 0; i < 13; i++) sum += Number(s[i]) * w[i % 3];
    return sum % 10 === Number(s[13]);
  }

  function runChecks(data) {
    const checks = [];
    const push = (id, title, status, detail, items, weight) => checks.push({ id, title, status, detail, items: items || [], weight: weight || 1 });
    const students = Array.isArray(data.students) ? data.students : [];
    const users = Array.isArray(data.users) ? data.users : [];
    const missing = COLLECTIONS.filter(k => !Array.isArray(data[k]));
    push("struct", tr("Структура коллекций", "Kolleksiyalar tuzilmasi"), missing.length ? "warn" : "ok",
      `${COLLECTIONS.length - missing.length} / ${COLLECTIONS.length} ${tr("коллекций на месте", "kolleksiya joyida")}`, missing, 2);
    const badType = Object.keys(data).filter(k => /Logs$|^students$|^users$|^tasks$|^chats$/.test(k) && data[k] != null && !Array.isArray(data[k]));
    push("types", tr("Типы данных", "Ma’lumot turlari"), badType.length ? "err" : "ok",
      badType.length ? `${badType.length} ${tr("коллекций не являются массивами", "kolleksiya massiv emas")}` : tr("Все коллекции — массивы", "Barça kolleksiyalar massiv"), badType, 3);
    const dupIds = [];
    COLLECTIONS.forEach(k => {
      const arr = data[k]; if (!Array.isArray(arr)) return;
      const seen = new Set();
      arr.forEach(r => { if (r && r.id) { if (seen.has(r.id)) dupIds.push(`${k}: ${r.id}`); seen.add(r.id); } });
    });
    push("ids", tr("Уникальность идентификаторов", "Identifikatorlar yagonaligi"), dupIds.length ? "err" : "ok",
      dupIds.length ? `${dupIds.length} ${tr("повторяющихся ID", "takroriy ID")}` : tr("Дубликатов ID нет", "ID dublikatlari yöq"), dupIds.slice(0, 40), 3);
    const userIds = new Set(users.map(u => u && u.id).filter(Boolean));
    const stIds = new Set(students.map(s => s && s.id).filter(Boolean));
    const broken = [];
    students.forEach(s => { if (s && s.tutorId && !userIds.has(s.tutorId)) broken.push(`students/${s.id}: tutorId → ${s.tutorId}`); });
    ["monitoring", "psychLogs", "preventiveLogs", "parentMeetings"].forEach(k => (data[k] || []).forEach(r => {
      if (r && r.studentId && !stIds.has(r.studentId)) broken.push(`${k}/${r.id}: studentId → ${r.studentId}`);
    }));
    (data.dormLogs || []).forEach(d => (d.residents || []).forEach(r => { if (r && r.id && !stIds.has(r.id)) broken.push(`dormLogs/${d.id}: resident → ${r.id}`); }));
    (data.rentLogs || []).forEach(r => (r.studentIds || []).forEach(id => { if (!stIds.has(id)) broken.push(`rentLogs/${r.id}: studentIds → ${id}`); }));
    (data.tasks || []).forEach(t => (t.assignees || []).forEach(id => { if (!userIds.has(id)) broken.push(`tasks/${t.id}: assignee → ${id}`); }));
    (data.chats || []).forEach(c => (c.members || []).forEach(id => { if (!userIds.has(id)) broken.push(`chats/${c.id}: member → ${id}`); }));
    push("refs", tr("Ссылочная целостность", "Havolalar butunligi"), broken.length ? "warn" : "ok",
      broken.length ? `${broken.length} ${tr("битых ссылок", "buzuq havola")}` : tr("Все ссылки ведут на существующие записи", "Barça havolalar mavjud yozuvlarga"), broken.slice(0, 40), 3);
    const noReq = students.filter(s => !s || !hasText(s.name) || !hasText(s.group)).map(s => `${(s && s.id) || "?"}: ${(s && s.name) || "—"}`);
    push("required", tr("Обязательные поля студентов", "Talaba majburiy maydonlari"), noReq.length ? "warn" : "ok",
      noReq.length ? `${noReq.length} ${tr("карточек без Ф.И.О. или группы", "karta F.I.Ş. yoki guruhsiz")}` : tr("Ф.И.О. и группа заполнены у всех", "F.I.Ş. va guruh hammasida töldirilgan"), noReq.slice(0, 40), 2);
    const badPin = students.filter(s => hasText(s.pinfl) && !pinflOk(s.pinfl)).map(s => `${s.name}: ${s.pinfl}`);
    push("pinfl", tr("Контрольная сумма ПИНФЛ", "JŞŞIR nazorat raqami"), badPin.length ? "warn" : "ok",
      badPin.length ? `${badPin.length} ${tr("ПИНФЛ с неверной суммой", "JŞŞIR xato summali")}` : tr("Все ПИНФЛ корректны", "Barça JŞŞIR töğri"), badPin.slice(0, 40), 2);
    const badDates = [];
    const nowTs = Date.now() + 2 * dayMs();
    ["monitoring", "psychLogs", "preventiveLogs", "dormLogs", "rentLogs"].forEach(k => (data[k] || []).forEach(r => {
      (r.entries || []).forEach(e => {
        if (!e || !e.date) return;
        const t = tsOf(e.date);
        if (!t || t > nowTs) badDates.push(`${k}/${r.id}: ${e.date}`);
      });
    }));
    push("dates", tr("Корректность дат", "Sanalar töğriligi"), badDates.length ? "warn" : "ok",
      badDates.length ? `${badDates.length} ${tr("некорректных или будущих дат", "notöğri yoki kelajak sanalar")}` : tr("Даты в записях корректны", "Qayd sanalari töğri"), badDates.slice(0, 40), 1);
    const dupSt = [];
    const byPin = new Map();
    students.forEach(s => { const k = String(s.pinfl || "").replace(/\D/g, ""); if (k.length === 14) { if (byPin.has(k)) dupSt.push(`${k}: ${byPin.get(k)} ↔ ${s.name}`); else byPin.set(k, s.name); } });
    push("dupes", tr("Дубликаты студентов", "Talaba dublikatlari"), dupSt.length ? "warn" : "ok",
      dupSt.length ? `${dupSt.length} ${tr("пар по ПИНФЛ", "JŞŞIR böyiça juft")}` : tr("Дублей по ПИНФЛ нет", "JŞŞIR dublikatlari yöq"), dupSt.slice(0, 40), 2);
    const total = checks.reduce((a, c) => a + c.weight, 0);
    const got = checks.reduce((a, c) => a + c.weight * (c.status === "ok" ? 1 : c.status === "warn" ? .55 : 0), 0);
    return { checks, score: Math.round(got / total * 100) };
  }

  window.pdsOpenBackupLab = function () {
    ensureStyles();
    lab.tab = "check";
    const m = makeModal("pdsLabModal", C.lab, "245,158,11", IC.shield,
      tr("Лаборатория бэкапа", "Zaxira laboratoriyasi"),
      tr("Проверка целостности, песочница и автоисправление — без риска для рабочей базы", "Butunlik tekşiruvi, qumdon va avtotuzatiş — işçi baza uçun xavfsiz"), "1000px");
    renderLabBody(m);
  };

  function renderLabBody(m) {
    const body = m.querySelector("[data-pds-body]");
    const foot = m.querySelector("[data-pds-foot]");
    const journal = lsGet(LAB_JOURNAL, []);

    if (lab.tab === "sandbox") { renderSandbox(m); return; }

    if (!lab.data) {
      body.innerHTML = `
        <div class="pds-lab-drop" data-lab-drop>
          <div style="color:${C.lab};display:flex;justify-content:center;margin-bottom:8px">${IC.up}</div>
          <div style="font-size:13.5px;font-weight:800;color:var(--text)">${tr("Перетащите JSON-бэкап или нажмите для выбора", "JSON zaxirani taşlang yoki tanlaş uçun bosing")}</div>
          <div class="pds-sub" style="margin-top:5px">${tr("Файл читается локально в браузере и никуда не отправляется.", "Fayl brauzerda lokal oqiladi va hech qayerga yuborilmaydi.")}</div>
          <input type="file" accept=".json,application/json" data-lab-file style="display:none">
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px">
          <button type="button" class="pds-btn" data-lab-current>${IC.shield}<span>${tr("Проверить текущую базу", "Joriy bazani tekşiriş")}</span></button>
        </div>
        <div class="pds-sect">${tr("Журнал проверок", "Tekşiruvlar jurnali")}</div>
        ${journal.length ? journal.map(j => `<div class="pds-diff">
            <span style="min-width:0"><b>${esc(j.name)}</b><br><span class="pds-sub">${fmtDate(j.at)} · SHA-256 ${esc(String(j.sha).slice(0, 16))}…</span></span>
            <span class="pds-chip ${j.score >= 90 ? "ok" : j.score >= 70 ? "warn" : "err"}">${j.score}%</span>
          </div>`).join("") : `<div class="pds-box">${tr("Проверок пока не было.", "Tekşiruvlar hali bölmagan.")}</div>`}`;
      foot.innerHTML = `<span class="pds-chip">${tr("Данные не покидают браузер", "Ma’lumot brauzerdan chiqmaydi")}</span>
        <button type="button" class="pds-btn solid" data-pds-close2>${tr("Закрыть", "Yopish")}</button>`;
      const drop = body.querySelector("[data-lab-drop]");
      const file = body.querySelector("[data-lab-file]");
      drop.onclick = () => file.click();
      drop.addEventListener("dragover", e => { e.preventDefault(); drop.classList.add("over"); });
      drop.addEventListener("dragleave", () => drop.classList.remove("over"));
      drop.addEventListener("drop", e => {
        e.preventDefault(); drop.classList.remove("over");
        const f = e.dataTransfer.files && e.dataTransfer.files[0];
        if (f) loadLabFile(f, m);
      });
      file.onchange = () => { if (file.files[0]) loadLabFile(file.files[0], m); };
      body.querySelector("[data-lab-current]").onclick = async () => {
        const text = JSON.stringify(getState());
        lab.data = clone(getState()); lab.name = tr("Текущая база (снимок)", "Joriy baza (nusxa)");
        lab.sha = await sha256(text);
        finishLabCheck(m, text);
      };
      foot.querySelector("[data-pds-close2]").onclick = () => m.classList.add("hidden");
      return;
    }

    const errs = lab.checks.filter(c => c.status === "err").length;
    const warns = lab.checks.filter(c => c.status === "warn").length;
    const col = lab.score >= 90 ? C.ok : lab.score >= 70 ? C.warn : C.danger;
    const counts = COLLECTIONS.map(k => [k, Array.isArray(lab.data[k]) ? lab.data[k].length : 0]).filter(x => x[1]);
    body.innerHTML = `
      <div class="pds-lab-score">
        <svg width="62" height="62" viewBox="0 0 62 62" style="flex-shrink:0">
          <circle cx="31" cy="31" r="26" fill="none" stroke="var(--border)" stroke-width="7"/>
          <circle cx="31" cy="31" r="26" fill="none" stroke="${col}" stroke-width="7" stroke-linecap="round"
            stroke-dasharray="${(2 * Math.PI * 26).toFixed(1)}" stroke-dashoffset="${(2 * Math.PI * 26 * (1 - lab.score / 100)).toFixed(1)}" transform="rotate(-90 31 31)"/>
          <text x="31" y="36" text-anchor="middle" font-size="16" font-weight="800" fill="var(--text)">${lab.score}</text>
        </svg>
        <div style="flex:1;min-width:180px">
          <div style="font-size:14px;font-weight:800;color:var(--text)">${esc(lab.name)}</div>
          <div class="pds-sub">SHA-256: ${esc(lab.sha.slice(0, 40))}…</div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:7px">
            <span class="pds-chip ok">${tr("Норма", "Joyida")}: ${lab.checks.filter(c => c.status === "ok").length}</span>
            <span class="pds-chip warn">${tr("Предупреждения", "Ogohlantirişlar")}: ${warns}</span>
            <span class="pds-chip err">${tr("Ошибки", "Xatolar")}: ${errs}</span>
          </div>
        </div>
        <div style="display:flex;gap:7px;flex-wrap:wrap">
          <button type="button" class="pds-btn" data-lab-reset>${tr("Другой файл", "Boşqa fayl")}</button>
          <button type="button" class="pds-btn solid" data-lab-sandbox>${tr("Открыть песочницу", "Qumdonni oçiş")}</button>
        </div>
      </div>
      <div class="pds-grid2">
        <div>
          <div class="pds-sect">${tr("Проверки целостности", "Butunlik tekşiruvlari")}</div>
          ${lab.checks.map(c => {
            const cc = c.status === "ok" ? C.ok : c.status === "warn" ? C.warn : C.danger;
            return `<div class="pds-lab-check" style="--sc:${cc}">
              <span class="pds-chip ${c.status === "ok" ? "ok" : c.status === "warn" ? "warn" : "err"}" style="flex-shrink:0">${c.status === "ok" ? "OK" : c.status === "warn" ? "!" : "×"}</span>
              <div style="flex:1;min-width:0">
                <div class="pds-lab-ct">${esc(c.title)}</div>
                <div class="pds-lab-cd">${esc(c.detail)}</div>
                ${c.items.length ? `<div class="pds-lab-items pds-scroll">${c.items.map(i => `<div class="pds-lab-item">${esc(i)}</div>`).join("")}</div>` : ""}
              </div>
            </div>`;
          }).join("")}
        </div>
        <div>
          <div class="pds-sect">${tr("Состав снимка", "Nusxa tarkibi")}</div>
          <div class="pds-box" style="margin-bottom:10px">
            ${counts.map(([k, n]) => `<div class="pds-diff"><span>${esc(k)}</span><strong>${n}</strong></div>`).join("")}
          </div>
          <div class="pds-sect">${tr("Учебное восстановление", "Öquv tiklaş")}</div>
          <div class="pds-box">
            <div class="pds-tm-note">${tr("Песочница — изолированная копия снимка: просмотр, поиск, сравнение с рабочей базой и автоисправление. Рабочая база и Google Drive не изменяются.", "Qumdon — nusxaning izolyatsiyalangan nusxasi: köriş, qidiruv, işçi baza bilan soliştiriş va avtotuzatiş. İşçi baza va Google Drive özgarmaydi.")}</div>
            <div style="display:flex;gap:7px;flex-wrap:wrap;margin-top:10px">
              <button type="button" class="pds-btn sm" data-lab-fix>${tr("Автоисправление", "Avtotuzatiş")}</button>
              <button type="button" class="pds-btn sm" data-lab-report>${IC.doc}<span>${tr("Отчёт DOCX", "Hisobot DOCX")}</span></button>
              <button type="button" class="pds-btn sm" data-lab-json>${tr("Отчёт JSON", "Hisobot JSON")}</button>
            </div>
          </div>
        </div>
      </div>`;
    foot.innerHTML = `<span class="pds-chip">${tr("Проверка выполнена локально", "Tekşiruv lokal bajarildi")}</span>
      <button type="button" class="pds-btn solid" data-pds-close2>${tr("Закрыть", "Yopish")}</button>`;
    body.querySelector("[data-lab-reset]").onclick = () => { lab.data = null; lab.checks = []; renderLabBody(m); };
    body.querySelector("[data-lab-sandbox]").onclick = () => { lab.sandbox = clone(lab.data); lab.tab = "sandbox"; lab.sbPage = 0; renderLabBody(m); };
    body.querySelector("[data-lab-fix]").onclick = () => { lab.fixed = autoFix(clone(lab.data)); renderFixResult(m); };
    body.querySelector("[data-lab-report]").onclick = labReportDocx;
    body.querySelector("[data-lab-json]").onclick = () => download(new Blob([JSON.stringify({ name: lab.name, sha256: lab.sha, score: lab.score, checks: lab.checks, at: new Date().toISOString() }, null, 2)], { type: "application/json" }), `Backup_Report_${iso(Date.now())}.json`);
    foot.querySelector("[data-pds-close2]").onclick = () => m.classList.add("hidden");
  }

  async function sha256(text) {
    try {
      const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
      return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, "0")).join("");
    } catch (_) { return "n/a-" + text.length; }
  }
  async function loadLabFile(f, m) {
    try {
      const text = await f.text();
      lab.data = JSON.parse(text);
      lab.name = f.name;
      lab.sha = await sha256(text);
      finishLabCheck(m, text);
    } catch (e) {
      toast(tr("Файл не является корректным JSON-бэкапом", "Fayl töğri JSON zaxira emas"), { type: "error" });
    }
  }
  function finishLabCheck(m) {
    const r = runChecks(lab.data);
    lab.checks = r.checks; lab.score = r.score;
    const j = lsGet(LAB_JOURNAL, []);
    j.unshift({ at: Date.now(), name: lab.name, sha: lab.sha, score: lab.score, err: r.checks.filter(c => c.status === "err").length });
    lsSet(LAB_JOURNAL, j.slice(0, 10));
    renderLabBody(m);
    if (lab.score >= 90) confetti("health", null);
    sound("save");
  }
  function autoFix(data) {
    const log = [];
    COLLECTIONS.forEach(k => {
      if (!Array.isArray(data[k])) return;
      const seen = new Set(); const out = [];
      data[k].forEach(r => {
        if (!r || typeof r !== "object") { log.push(`${k}: ${tr("удалена пустая запись", "böş yozuv öçirildi")}`); return; }
        if (!r.id) { r.id = uid(k); log.push(`${k}: ${tr("назначен ID", "ID berildi")}`); }
        if (seen.has(r.id)) { log.push(`${k}: ${tr("удалён дубль ID", "ID dublikati öçirildi")} ${r.id}`); return; }
        seen.add(r.id); out.push(r);
      });
      data[k] = out;
    });
    const stIds = new Set((data.students || []).map(s => s.id));
    const uIds = new Set((data.users || []).map(u => u.id));
    let fixedRefs = 0;
    (data.students || []).forEach(s => {
      ["name", "group", "phone", "address", "room", "pinfl"].forEach(f => { if (typeof s[f] === "string") s[f] = s[f].trim(); });
      if (s.tutorId && !uIds.has(s.tutorId)) { s.tutorId = ""; fixedRefs++; }
    });
    ["monitoring", "psychLogs", "preventiveLogs", "parentMeetings"].forEach(k => (data[k] || []).forEach(r => {
      if (r.studentId && !stIds.has(r.studentId)) { r.studentId = ""; fixedRefs++; }
    }));
    (data.dormLogs || []).forEach(d => {
      const before = (d.residents || []).length;
      d.residents = (d.residents || []).filter(r => r && stIds.has(r.id));
      fixedRefs += before - d.residents.length;
    });
    (data.rentLogs || []).forEach(r => {
      const before = (r.studentIds || []).length;
      r.studentIds = (r.studentIds || []).filter(id => stIds.has(id));
      fixedRefs += before - r.studentIds.length;
    });
    (data.tasks || []).forEach(t => {
      const before = (t.assignees || []).length;
      t.assignees = (t.assignees || []).filter(id => uIds.has(id));
      fixedRefs += before - t.assignees.length;
    });
    (data.chats || []).forEach(c => {
      const before = (c.members || []).length;
      c.members = (c.members || []).filter(id => uIds.has(id));
      fixedRefs += before - c.members.length;
    });
    log.push(tr(`Исправлено битых ссылок: ${fixedRefs}`, `Buzuq havolalar tuzatildi: ${fixedRefs}`));
    return { data, log };
  }
  function renderFixResult(m) {
    const body = m.querySelector("[data-pds-body]");
    const after = runChecks(lab.fixed.data);
    body.innerHTML = `
      <div class="pds-lab-score">
        <span class="pds-sb-badge">${tr("АВТОИСПРАВЛЕНИЕ · ПРЕДПРОСМОТР", "AVTOTUZATIŞ · OLDİNDAN KORİŞ")}</span>
        <div style="flex:1;min-width:160px">
          <div style="font-size:14px;font-weight:800;color:var(--text)">${tr("Оценка после исправления", "Tuzatişdan keyingi baho")}: ${lab.score}% → <span style="color:${C.ok}">${after.score}%</span></div>
          <div class="pds-sub">${tr("Рабочая база не изменена. Скачайте исправленный снимок и восстановите его штатным способом.", "İşçi baza özgarmadi. Tuzatilgan nusxani yuklab oling va odatdagi usulda tiklang.")}</div>
        </div>
        <div style="display:flex;gap:7px;flex-wrap:wrap">
          <button type="button" class="pds-btn" data-fix-back>${IC.chevL}<span>${tr("Назад", "Orqaga")}</span></button>
          <button type="button" class="pds-btn solid" data-fix-dl>${tr("Скачать исправленный JSON", "Tuzatilgan JSON ni yuklaş")}</button>
        </div>
      </div>
      <div class="pds-sect">${tr("Журнал исправлений", "Tuzatişlar jurnali")} (${lab.fixed.log.length})</div>
      <div class="pds-box pds-scroll" style="max-height:340px;overflow:auto">
        ${lab.fixed.log.map(l => `<div class="pds-lab-item" style="margin-bottom:3px">${esc(l)}</div>`).join("")}
      </div>`;
    body.querySelector("[data-fix-back]").onclick = () => renderLabBody(m);
    body.querySelector("[data-fix-dl]").onclick = () => {
      download(new Blob([JSON.stringify(lab.fixed.data, null, 2)], { type: "application/json" }), `MyTutors_Backup_Fixed_${iso(Date.now())}.json`);
      confetti("kpi", null);
      toast(tr("Исправленный снимок выгружен", "Tuzatilgan nusxa yuklandi"));
    };
  }
  function labReportDocx() {
    const P = (t, o) => (typeof docxPara === "function" && typeof docxRun === "function") ? docxPara(docxRun(t, o || {}), o || {}) : `<w:p><w:r><w:t xml:space="preserve">${esc(t)}</w:t></w:r></w:p>`;
    const parts = [];
    parts.push(P(tr("ОТЧЁТ О ЦЕЛОСТНОСТИ БЭКАПА", "ZAXIRA BUTUNLIGI HISOBOTI"), { bold: true, sz: 28, align: "center", after: 80 }));
    parts.push(P(`${lab.name} · ${fmtDate(Date.now())} · ${tr("Оценка", "Baho")}: ${lab.score}/100`, { sz: 21, color: "475569", align: "center", after: 60 }));
    parts.push(P(`SHA-256: ${lab.sha}`, { sz: 17, color: "64748B", align: "center", after: 160 }));
    lab.checks.forEach(c => {
      parts.push(P(`${c.status === "ok" ? "[OK]" : c.status === "warn" ? "[!]" : "[X]"} ${c.title}`, { bold: true, sz: 23, color: c.status === "ok" ? "059669" : c.status === "warn" ? "B45309" : "BE185D", before: 130, after: 30 }));
      parts.push(P(c.detail, { sz: 21, after: 30 }));
      c.items.slice(0, 12).forEach(i => parts.push(P("• " + i, { sz: 18, color: "64748B", after: 20 })));
    });
    parts.push(P(tr("Проверка выполнена локально в браузере. Рабочая база и Google Drive не изменялись.", "Tekşiruv brauzerda lokal bajarildi. İşçi baza va Google Drive özgarmadi."), { italic: true, sz: 19, color: "64748B", before: 180 }));
    const blob = typeof buildSimpleTemplateDocxBlob === "function"
      ? buildSimpleTemplateDocxBlob(parts.join(""))
      : new Blob([`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>${parts.join("")}</w:body></w:document>`], { type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document" });
    download(blob, `Backup_Integrity_${iso(Date.now())}.docx`);
    toast(tr("Отчёт DOCX сформирован", "Hisobot DOCX tayyorlandi"));
  }

  function renderSandbox(m) {
    const body = m.querySelector("[data-pds-body]");
    const foot = m.querySelector("[data-pds-foot]");
    const sb = lab.sandbox || {};
    const live = getState();
    const tabs = [["students", tr("Студенты", "Talabalar")], ["users", tr("Сотрудники", "Xodimlar")],
      ["monitoring", tr("Мониторинг", "Monitoring")], ["telegramPosts", tr("Посты", "Postlar")], ["tasks", tr("Задания", "Vazifalar")]];
    const rows = Array.isArray(sb[lab.sbTab]) ? sb[lab.sbTab] : [];
    const groups = [...new Set((sb.students || []).map(s => s.group).filter(Boolean))].sort();
    let filtered = rows;
    if (lab.sbQ) {
      const q = lab.sbQ.toLowerCase();
      filtered = filtered.filter(r => JSON.stringify(r).toLowerCase().includes(q));
    }
    if (lab.sbTab === "students" && lab.sbGroup !== "all") filtered = filtered.filter(s => s.group === lab.sbGroup);
    const per = 20, pages = Math.max(1, Math.ceil(filtered.length / per));
    lab.sbPage = Math.min(lab.sbPage, pages - 1);
    const page = filtered.slice(lab.sbPage * per, lab.sbPage * per + per);
    const cols = lab.sbTab === "students" ? ["name", "group", "course", "phone", "housingType", "room"]
      : lab.sbTab === "users" ? ["name", "role", "login"]
      : lab.sbTab === "monitoring" ? ["studentName", "category", "status", "date"]
      : lab.sbTab === "telegramPosts" ? ["date", "text"]
      : ["title", "done", "deadline"];
    const diffRows = COLLECTIONS.map(k => {
      const a = Array.isArray(sb[k]) ? sb[k].length : 0;
      const b = Array.isArray(live[k]) ? live[k].length : (k === "telegramPosts" ? postsOf(live).length : 0);
      return { k, a, b, d: a - b };
    }).filter(x => x.a || x.b);

    body.innerHTML = `
      <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:12px">
        <span class="pds-sb-badge">${tr("ПЕСОЧНИЦА · данные не сохраняются", "QUMDON · ma’lumot saqlanmaydi")}</span>
        <button type="button" class="pds-btn sm" data-sb-back>${IC.chevL}<span>${tr("К проверкам", "Tekşiruvlarga")}</span></button>
        <div style="flex:1"></div>
        <button type="button" class="pds-btn sm" data-sb-export>${tr("Экспорт снимка", "Nusxani eksport")}</button>
      </div>
      <div class="pds-grid2">
        <div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:9px">
            ${tabs.map(([k, l]) => `<button type="button" class="pds-btn sm ${lab.sbTab === k ? "solid" : ""}" data-sb-tab="${k}">${esc(l)} (${(sb[k] || []).length})</button>`).join("")}
          </div>
          <div style="display:flex;gap:7px;flex-wrap:wrap;margin-bottom:9px">
            <input class="pds-inp" style="flex:1 1 150px" data-sb-q placeholder="${tr("Поиск по снимку...", "Nusxa böyiça qidiruv...")}" value="${esc(lab.sbQ)}">
            ${lab.sbTab === "students" ? `<select class="pds-sel" data-sb-group><option value="all">${tr("Все группы", "Barça guruhlar")}</option>${groups.map(g => `<option value="${esc(g)}" ${lab.sbGroup === g ? "selected" : ""}>${esc(g)}</option>`).join("")}</select>` : ""}
          </div>
          <div class="pds-scroll" style="max-height:340px;overflow:auto;border:1px solid var(--border);border-radius:12px">
            <table class="pds-sb-table">
              <thead><tr>${cols.map(c => `<th>${esc(c)}</th>`).join("")}</tr></thead>
              <tbody>${page.length ? page.map(r => `<tr>${cols.map(c => `<td>${esc(fmtVal(r[c], c))}</td>`).join("")}</tr>`).join("")
                : `<tr><td colspan="${cols.length}" style="color:var(--text-muted);padding:16px;text-align:center">${tr("Нет записей", "Yozuvlar yöq")}</td></tr>`}</tbody>
            </table>
          </div>
          <div style="display:flex;align-items:center;justify-content:flex-end;gap:8px;margin-top:9px">
            <button type="button" class="pds-btn sm" data-sb-prev ${lab.sbPage === 0 ? "disabled" : ""}>${IC.chevL}</button>
            <span class="pds-chip">${lab.sbPage + 1} / ${pages} · ${filtered.length}</span>
            <button type="button" class="pds-btn sm" data-sb-next ${lab.sbPage >= pages - 1 ? "disabled" : ""}>${IC.chevR}</button>
          </div>
        </div>
        <div>
          <div class="pds-sect">${tr("Снимок ↔ рабочая база", "Nusxa ↔ işçi baza")}</div>
          <div class="pds-box pds-scroll" style="max-height:380px;overflow:auto">
            ${diffRows.map(x => `<div class="pds-diff">
              <span>${esc(x.k)}</span>
              <span><strong>${x.a}</strong> <span class="pds-sub">/ ${x.b}</span>
                <span class="pds-delta ${x.d > 0 ? "up" : x.d < 0 ? "down" : "eq"}">${x.d > 0 ? "+" + x.d : x.d || "="}</span></span>
            </div>`).join("")}
          </div>
          <div class="pds-tm-note" style="margin-top:10px">${tr("Песочница не пишет в рабочую базу. Для боевого восстановления используйте штатный бэкап-хаб после проверки отчёта.", "Qumdon işçi bazaga yozmaydi. Jangovar tiklaş uçun hisobotni tekşirgach odatdagi zaxira habidan foydalaning.")}</div>
        </div>
      </div>`;
    foot.innerHTML = `<span class="pds-chip warn">${tr("Изолированная копия", "Izolyatsiyalangan nusxa")}</span>
      <button type="button" class="pds-btn solid" data-pds-close2>${tr("Закрыть", "Yopish")}</button>`;
    body.querySelector("[data-sb-back]").onclick = () => { lab.tab = "check"; renderLabBody(m); };
    body.querySelector("[data-sb-export]").onclick = () => download(new Blob([JSON.stringify(sb, null, 2)], { type: "application/json" }), `Sandbox_${iso(Date.now())}.json`);
    body.querySelectorAll("[data-sb-tab]").forEach(b => b.onclick = () => { lab.sbTab = b.dataset.sbTab; lab.sbPage = 0; renderLabBody(m); });
    const q = body.querySelector("[data-sb-q]");
    q.oninput = () => { lab.sbQ = q.value; lab.sbPage = 0; renderLabBody(m); setTimeout(() => { const n = m.querySelector("[data-sb-q]"); if (n) { n.focus(); n.setSelectionRange(n.value.length, n.value.length); } }, 0); };
    const gs = body.querySelector("[data-sb-group]"); if (gs) gs.onchange = () => { lab.sbGroup = gs.value; lab.sbPage = 0; renderLabBody(m); };
    body.querySelector("[data-sb-prev]").onclick = () => { lab.sbPage--; renderLabBody(m); };
    body.querySelector("[data-sb-next]").onclick = () => { lab.sbPage++; renderLabBody(m); };
    foot.querySelector("[data-pds-close2]").onclick = () => m.classList.add("hidden");
  }

  // ==================================================================================
  // 7. ХАБ, КНОПКИ, КОМАНДЫ, ХУКИ
  // ==================================================================================
  window.pdsOpenStudio = function () {
    ensureStyles();
    const st = getState();
    const dupes = dupGroups().length;
    const journal = lsGet(MERGE_JOURNAL, []);
    const labJ = lsGet(LAB_JOURNAL, []);
    const cards = zenCards().length;
    const m = makeModal("pdsStudioModal", C.merge, "99,102,241", IC.flask,
      tr("Лаборатория данных", "Ma’lumot laboratoriyasi"),
      tr("Целостность базы, история, презентация и проверка бэкапов", "Baza butunligi, tarix, taqdimot va zaxira tekşiruvi"), "760px");
    const body = m.querySelector("[data-pds-body]");
    const foot = m.querySelector("[data-pds-foot]");
    const tile = (id, c, icon, title, desc, meta) => `
      <button type="button" class="pds-tile" style="--tc:${c}" data-studio="${id}">
        <span class="pds-tile-ico">${icon}</span>
        <span style="min-width:0">
          <span class="pds-tile-t">${esc(title)}</span>
          <span class="pds-tile-d" style="display:block">${esc(desc)}</span>
          <span class="pds-tile-m" style="display:block">${esc(meta)}</span>
        </span>
      </button>`;
    body.innerHTML = `
      <div class="pds-grid2">
        ${tile("merge", C.merge, IC.merge, tr("Мастер слияния дублей", "Dublikatlarni birlaştiriş"),
          tr("Поле за полем: что оставить, предпросмотр, перенос связей и откат.", "Maydonma-maydon: nimani qoldiriş, oldindan köriş, aloqalarni ötkaziş va qaytariş."),
          `${tr("Групп дублей", "Dublikat guruhlari")}: ${dupes} · ${tr("слияний в журнале", "jurnalda birlaştirişlar")}: ${journal.length}`)}
        ${tile("time", C.time, IC.clock, tr("Машина времени базы", "Baza vaqt maşinasi"),
          tr("Слайдер даты: контингент, обходы, риски и KPI на любую дату семестра.", "Sana slayderi: semestrning istalgan sanasidagi kontingent, obxod, xavf va KPI."),
          `${tr("Записей в журнале", "Jurnalda yozuvlar")}: ${(st.auditLog || []).length}`)}
        ${tile("zen", C.zen, IC.zen, tr("Дзен-режим виджета", "Vidjet Zen rejimi"),
          tr("Двойной клик по заголовку виджета. Зум, блюр, стрелки, печать в PDF.", "Vidjet sarlavhasiga ikki marta bosuş. Massştab, xiralik, strelkalar, PDF çop etiş."),
          `${tr("Виджетов на экране", "Ekrandagi vidjetlar")}: ${cards}`)}
        ${tile("lab", C.lab, IC.shield, tr("Лаборатория бэкапа", "Zaxira laboratoriyasi"),
          tr("Проверка целостности, песочница, автоисправление и журнал проверок.", "Butunlik tekşiruvi, qumdon, avtotuzatiş va tekşiruvlar jurnali."),
          labJ.length ? `${tr("Последняя оценка", "Oxirgi baho")}: ${labJ[0].score}% · ${fmtDate(labJ[0].at)}` : tr("Проверок ещё не было", "Tekşiruvlar hali bölmagan"))}
      </div>
      <div class="pds-box" style="margin-top:12px">
        <div class="pds-tm-note">${tr("Все операции выполняются локально. Слияние изменяет рабочую базу, но сохраняется в журнале отката; песочница и проверка бэкапа рабочую базу не трогают.", "Barça amallar lokal bajariladi. Birlaştiriş işçi bazani özgartiradi, lekin qaytariş jurnalida saqlanadi; qumdon va zaxira tekşiruvi işçi bazaga tegmaydi.")}</div>
      </div>`;
    foot.innerHTML = `<span class="pds-chip">${tr("Студентов в базе", "Bazadagi talabalar")}: ${(st.students || []).length}</span>
      <button type="button" class="pds-btn solid" data-pds-close2>${tr("Закрыть", "Yopish")}</button>`;
    body.querySelectorAll("[data-studio]").forEach(b => b.onclick = () => {
      const id = b.dataset.studio;
      m.classList.add("hidden");
      if (id === "merge") window.pdsOpenMerge();
      else if (id === "time") window.pdsOpenTimeMachine();
      else if (id === "lab") window.pdsOpenBackupLab();
      else if (id === "zen") {
        try { if (typeof switchTab === "function") switchTab("dashboard"); } catch (_) {}
        setTimeout(() => {
          const list = zenCards();
          if (list.length) zenEnter(list[0]);
          else toast(tr("Нет видимых виджетов для дзен-режима", "Zen rejimi uçun körinadigan vidjetlar yöq"));
        }, 260);
      }
    });
    foot.querySelector("[data-pds-close2]").onclick = () => m.classList.add("hidden");
  };

  function ensureStudioButton() {
    if (!getMe()) return;
    const row = document.getElementById("dlpWidgetBtnRow") || document.getElementById("dashboardFilters");
    if (!row || document.getElementById("pdsStudioBtn")) return;
    const b = document.createElement("button");
    b.type = "button"; b.id = "pdsStudioBtn"; b.className = "btn-export"; b.style.height = "40px";
    b.innerHTML = `${IC.flask}<span>${tr("Лаборатория данных", "Ma’lumot laboratoriyasi")}</span>`;
    b.title = tr("Слияние дублей, машина времени, дзен-режим, проверка бэкапа", "Dublikat birlaştiriş, vaqt maşinasi, Zen rejimi, zaxira tekşiruvi");
    b.onclick = () => window.pdsOpenStudio();
    row.appendChild(b);
  }
  function injectMergeButtons() {
    const body = document.getElementById("dupAuditorBody");
    if (!body) return;
    const groups = dupGroups();
    body.querySelectorAll(".dup-group-card").forEach((card, i) => {
      if (card.querySelector("[data-pds-merge]")) return;
      const head = card.querySelector(".dup-group-head");
      if (!head) return;
      const g = groups[i];
      const b = document.createElement("button");
      b.type = "button"; b.className = "pds-btn sm"; b.dataset.pdsMerge = "1";
      b.style.cssText = `--pds-c:${C.merge};border-color:rgba(99,102,241,.4);color:${C.merge}`;
      b.innerHTML = `${IC.merge}<span>${tr("Слить", "Birlaştiriş")}</span>`;
      b.onclick = () => {
        const key = g ? g.type + ":" + g.key : "";
        window.pdsOpenMerge(key, g && g.students[0] && g.students[0].id, g && g.students[1] && g.students[1].id);
      };
      head.appendChild(b);
    });
  }
  function injectLabButton() {
    const m = document.getElementById("opsBackupHubModal");
    if (!m || m.classList.contains("hidden") || document.getElementById("pdsLabEntryBtn")) return;
    const foot = m.querySelector(".modal-foot") || m.querySelector(".modal-body");
    if (!foot) return;
    const b = document.createElement("button");
    b.type = "button"; b.id = "pdsLabEntryBtn"; b.className = "pds-btn";
    b.style.cssText = `--pds-c:${C.lab};border-color:rgba(245,158,11,.45);color:#b45309;height:40px`;
    b.innerHTML = `${IC.shield}<span>${tr("Проверка целостности и песочница", "Butunlik tekşiruvi va qumdon")}</span>`;
    b.onclick = () => window.pdsOpenBackupLab();
    foot.appendChild(b);
  }

  function wrapFn(name, pre, post) {
    const orig = window[name];
    if (typeof orig !== "function" || orig.__pdsWrapped) return;
    const w = function () {
      try { if (pre) pre(); } catch (_) {}
      const res = orig.apply(this, arguments);
      try { if (post) post(); } catch (_) {}
      return res;
    };
    w.__pdsWrapped = true;
    window[name] = w;
  }
  let _syncT = null;
  function sync() {
    if (!getMe()) return;
    ensureStyles(); ensureStudioButton(); injectMergeButtons(); injectLabButton(); zenHints();
  }
  function queue() { if (_syncT) return; _syncT = setTimeout(() => { _syncT = null; sync(); }, 180); }

  wrapFn("renderDashboard", () => { if (zen.active) zenExit(); }, queue);
  wrapFn("renderAllViews", null, queue);
  wrapFn("setLanguage", null, queue);
  wrapFn("switchTab", () => { if (zen.active) zenExit(); }, queue);
  wrapFn("renderDuplicateAuditorBody", null, () => setTimeout(injectMergeButtons, 30));

  const origGS = window.renderGlobalSearchResults;
  if (typeof origGS === "function" && !origGS.__pdsWrapped) {
    const w = function (q) {
      const s = String(q || "").trim().toLowerCase();
      const box = document.getElementById("globalSearchResults");
      const cmds = [
        { k: ["/лаборатория", "/studio", "/lab"], t: tr("Лаборатория данных", "Ma’lumot laboratoriyasi"), h: tr("Все четыре инструмента целостности", "Butunlikning төrt vositasi"), fn: "pdsOpenStudio", c: C.merge, i: IC.flask },
        { k: ["/слияние", "/merge", "/birlaştiriş"], t: tr("Мастер слияния дублей", "Dublikatlarni birlaştiriş"), h: tr("Поле за полем, предпросмотр, откат", "Maydonma-maydon, oldindan köriş, qaytariş"), fn: "pdsOpenMerge", c: C.merge, i: IC.merge },
        { k: ["/машина", "/time", "/vaqt"], t: tr("Машина времени базы", "Baza vaqt maşinasi"), h: tr("Метрики и динамика на любую дату", "İstalgan sanadagi metrika va dinamika"), fn: "pdsOpenTimeMachine", c: C.time, i: IC.clock },
        { k: ["/бэкаплаб", "/backuplab", "/zaxira"], t: tr("Лаборатория бэкапа", "Zaxira laboratoriyasi"), h: tr("Целостность, песочница, автоисправление", "Butunlik, qumdon, avtotuzatiş"), fn: "pdsOpenBackupLab", c: C.lab, i: IC.shield },
        { k: ["/дзен", "/zen"], t: tr("Дзен-режим виджета", "Vidjet Zen rejimi"), h: tr("Фокус на одном виджете для планёрки", "Planёрka uçun bitta vidjetga fokus"), fn: "__zen", c: C.zen, i: IC.zen }
      ];
      const hit = cmds.filter(c => c.k.some(k => k.startsWith(s) || s.startsWith(k)));
      if (box && s.startsWith("/") && hit.length) {
        box.innerHTML = `<div class="gs-group-title">${tr("Лаборатория данных", "Ma’lumot laboratoriyasi")} (${hit.length})</div>` +
          hit.map((c, i) => `<div class="gs-item ${i === 0 ? "gs-kbd-active" : ""}" onclick="closeModal('globalSearchModal'); ${c.fn === "__zen" ? "(function(){var l=document.querySelectorAll('.tab-view:not(.hidden) .bento-card'); if(l.length) window.pdsZenEnter(l[0]);})()" : `window.${c.fn}()`}">
            <div style="display:flex;align-items:center;gap:10px">
              <span style="color:${c.c};display:inline-flex">${c.i}</span>
              <div><div class="gs-item-title">${esc(c.t)}</div><div class="gs-item-sub">${esc(c.h)}</div></div>
            </div><span class="badge-pill">${esc(c.k[0])}</span></div>`).join("");
        return;
      }
      return origGS.apply(this, arguments);
    };
    w.__pdsWrapped = true;
    window.renderGlobalSearchResults = w;
  }

  if (typeof MutationObserver !== "undefined") {
    let t = null;
    const obs = new MutationObserver(muts => {
      if (t) return;
      const own = muts.every(m => {
        const el = m.target.nodeType === 1 ? m.target : m.target.parentElement;
        return el && el.closest && el.closest(".pds-modal, #pdsZenOverlay, #pdsZenBar, #pdsUndoBar");
      });
      if (own) return;
      t = setTimeout(() => { t = null; queue(); }, 240);
    });
    obs.observe(document.body, { childList: true, subtree: true });
  }

  ensureStyles();
  if (getMe()) sync();
})();