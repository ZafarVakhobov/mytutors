// ==================== MYTUTORS TRUST PACK (js/portal-trust-pack.js) ====================
// Подключается после js/portal-live-ops.js. Четыре инструмента доверия и контроля:
// 1. MERGE MASTER — безопасное слияние дублей: значения слева/справа, выбор «что оставить»,
//    живой предпросмотр, объединение массивов, перепривязка всех дневников и ОТКАТ через снимок.
// 2. TIME MACHINE — слайдер даты: контингент, проверки жилья, риски и KPI-составляющие
//    на любую дату (точно по датированным журналам + реконструкция по журналу действий),
//    график динамики и DOCX-отчёт «Динамика за семестр».
// 3. ZEN MODE — двойной клик по заголовку виджета: всё остальное мягко уходит в blur.
// 4. BACKUP TRUST — проверка целостности бэкапа (ошибки/предупреждения/score)
//    и учебное восстановление в песочницу без касания живой базы.
(function initPortalTrustPack() {
  if (window.__portalTrustPackLoaded) return;
  window.__portalTrustPackLoaded = true;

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
  function hasAdmin() { try { if (typeof hasAdminPrivileges === "function") return hasAdminPrivileges(); } catch (_) {} const m = getMe(); return m && (m.role === "admin"); }
  function dayMs() { return 86400000; }
  function isoOf(d) { return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; }
  function parseDay(s) {
    const m = String(s || "").match(/^(\d{4})-(\d{2})-(\d{2})/);
    if (!m) return null;
    const d = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]), 12);
    return isNaN(d.getTime()) ? null : d;
  }
  function auditTs(e) {
    return Number(e && (e.ts || e.at || e.timestamp || e.dateMs || e.created)) || (e && e.date ? Date.parse(e.date) : 0) || 0;
  }
  function deepClone(x) {
    try { if (typeof structuredClone === "function") return structuredClone(x); } catch (_) {}
    try { return JSON.parse(JSON.stringify(x)); } catch (_) { return x; }
  }
  function entryDateTs(e) { const d = parseDay(e && e.date); return d ? d.getTime() : 0; }
  function dormEntriesOf(d) { try { if (typeof getDormLogEntries === "function") return getDormLogEntries(d); } catch (_) {} return d && d.entries || []; }
  function rentEntriesOf(r) { try { if (typeof getRentLogEntries === "function") return getRentLogEntries(r); } catch (_) {} return r && r.entries || []; }

  const TP_IC = {
    merge: `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M8 7l4 -4l4 4"/><path d="M12 3v8"/><path d="M8 17l4 4l4 -4"/><path d="M12 21v-8"/><path d="M4 12h4"/><path d="M16 12h4"/></svg>`,
    clock: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 8v4l3 3"/><path d="M3.05 11a9 9 0 1 1 .5 4m-.5 5v-5h5"/></svg>`,
    shield: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l8 3v6c0 4.5 -3.2 7.8 -8 9c-4.8 -1.2 -8 -4.5 -8 -9v-6z"/><path d="M9 12l2 2l4 -4"/></svg>`,
    eye: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 12m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"/><path d="M22 12c-2.7 4.5 -6 6.5 -10 6.5s-7.3 -2 -10 -6.5c2.7 -4.5 6 -6.5 10 -6.5s7.3 2 10 6.5"/></svg>`,
    undo: `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 14l-4 -4l4 -4"/><path d="M5 10h8a6 6 0 0 1 6 6v1a3 3 0 0 1 -3 3h-3"/></svg>`,
    doc: `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3v4a1 1 0 0 0 1 1h4"/><path d="M17 21h-10a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2h7l5 5v11a2 2 0 0 1 -2 2z"/><path d="M9 13h6"/><path d="M9 17h6"/></svg>`,
    flask: `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3h6"/><path d="M10 3v6l-5.5 9.5a2 2 0 0 0 1.7 3h11.6a2 2 0 0 0 1.7 -3l-5.5 -9.5v-6"/><path d="M7 15h10"/></svg>`
  };

  // ---------- 1. СТИЛИ ----------
  function ensureTrustStyles() {
    let st = document.getElementById("trustPackStyles");
    if (!st) { st = document.createElement("style"); st.id = "trustPackStyles"; document.head.appendChild(st); }
    st.textContent = `
      .tp-scroll::-webkit-scrollbar{width:7px;height:7px}
      .tp-scroll::-webkit-scrollbar-track{background:var(--surface-alt);border-radius:99px}
      .tp-scroll::-webkit-scrollbar-thumb{background:rgba(var(--accent-rgb,255,107,61),.4);border-radius:99px}
      .tp-scroll{scrollbar-width:thin;scrollbar-color:rgba(var(--accent-rgb,255,107,61),.45) var(--surface-alt)}

      /* ===== MERGE MASTER ===== */
      #tpMergeModal{z-index:1570 !important}
      #tpMergeModal .modal-box{max-width:980px;width:min(96vw,980px);max-height:94vh;display:flex;flex-direction:column;overflow:hidden}
      .tpm-head{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:15px 20px;border-bottom:1px solid var(--border);
        background:linear-gradient(120deg,rgba(37,99,235,.10),rgba(16,185,129,.07) 60%,transparent)}
      .tpm-head-left{display:flex;align-items:center;gap:12px;min-width:0}
      .tpm-ico{width:42px;height:42px;border-radius:13px;flex-shrink:0;color:#fff;display:inline-flex;align-items:center;justify-content:center;
        background:linear-gradient(135deg,#2563eb,#10b981);box-shadow:0 8px 20px rgba(37,99,235,.3)}
      .tpm-title{font-size:16px;font-weight:800;color:var(--text)}
      .tpm-sub{font-size:12px;color:var(--text-muted);margin-top:2px}
      .tpm-pick-row{display:flex;align-items:center;gap:10px;flex-wrap:wrap;padding:12px 20px;border-bottom:1px solid var(--border);background:var(--surface-alt)}
      .tpm-pick-row select{height:34px;border-radius:10px;border:1px solid var(--border);background:var(--surface);color:var(--text);font-family:inherit;font-size:12.5px;font-weight:700;padding:0 10px;max-width:340px}
      .tpm-swap{width:32px;height:32px;border-radius:10px;border:1px solid var(--border);background:var(--surface);color:var(--text-muted);cursor:pointer;display:inline-flex;align-items:center;justify-content:center}
      .tpm-swap:hover{border-color:var(--accent,#ff6b3d);color:var(--accent,#ff6b3d)}
      .tpm-body{flex:1;min-height:0;overflow:auto;padding:14px 20px}
      .tpm-grid-head,.tpm-row{display:grid;grid-template-columns:64px minmax(0,1fr) 92px minmax(0,1fr);gap:10px;align-items:center}
      .tpm-grid-head{padding:0 10px 8px;font-size:10.5px;font-weight:800;text-transform:uppercase;letter-spacing:.05em;color:var(--text-muted)}
      .tpm-row{padding:9px 10px;border-radius:12px;background:var(--surface-alt);border:1px solid var(--border);margin-bottom:7px;transition:border-color .15s ease}
      .tpm-row:hover{border-color:rgba(37,99,235,.4)}
      .tpm-row.diff{border-left:3px solid #f59e0b}
      .tpm-row.same{opacity:.82}
      .tpm-field{font-size:11px;font-weight:800;color:var(--text-muted);line-height:1.3}
      .tpm-val{font-size:12.5px;font-weight:600;color:var(--text);min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;
        padding:6px 9px;border-radius:9px;border:1px solid transparent;cursor:pointer;transition:all .14s ease}
      .tpm-val.empty{color:var(--text-muted);font-style:italic;font-weight:500}
      .tpm-val.sel{border-color:rgba(37,99,235,.55);background:rgba(37,99,235,.08);box-shadow:0 0 0 2px rgba(37,99,235,.14)}
      .tpm-val.sel.right{border-color:rgba(16,185,129,.55);background:rgba(16,185,129,.08);box-shadow:0 0 0 2px rgba(16,185,129,.14)}
      .tpm-mid{display:flex;flex-direction:column;align-items:center;gap:3px}
      .tpm-radio{width:16px;height:16px;accent-color:#2563eb;cursor:pointer}
      .tpm-radio.right{accent-color:#10b981}
      .tpm-union-btn{font-size:9.5px;font-weight:800;padding:2px 7px;border-radius:999px;border:1px solid var(--border);background:var(--surface);color:var(--text-muted);cursor:pointer}
      .tpm-union-btn.on{background:#7c3aed;border-color:#7c3aed;color:#fff}
      .tpm-preview{margin-top:12px;padding:12px 14px;border-radius:14px;background:var(--surface);border:1px dashed rgba(37,99,235,.4)}
      .tpm-preview-title{font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:.05em;color:#2563eb;margin-bottom:8px;display:flex;align-items:center;gap:6px}
      .tpm-preview-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:6px 14px;font-size:12px;color:var(--text)}
      .tpm-preview-grid b{color:var(--text-muted);font-weight:700}
      .tpm-undo-box{margin-top:14px;padding:11px 13px;border-radius:13px;background:rgba(245,158,11,.08);border:1px solid rgba(245,158,11,.3)}
      .tpm-undo-row{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:6px 8px;border-radius:9px;background:var(--surface);border:1px solid var(--border);margin-top:6px;font-size:12px}
      .tpm-foot{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;padding:12px 20px;border-top:1px solid var(--border)}

      /* ===== TIME MACHINE ===== */
      #tpTimeModal{z-index:1565 !important}
      #tpTimeModal .modal-box{max-width:900px;width:min(96vw,900px);max-height:94vh;display:flex;flex-direction:column;overflow:hidden}
      .ttm-head{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:15px 20px;border-bottom:1px solid var(--border);
        background:linear-gradient(120deg,rgba(124,58,237,.10),rgba(6,182,212,.08) 60%,transparent)}
      .ttm-ico{width:42px;height:42px;border-radius:13px;flex-shrink:0;color:#fff;display:inline-flex;align-items:center;justify-content:center;
        background:linear-gradient(135deg,#7c3aed,#06b6d4);box-shadow:0 8px 20px rgba(124,58,237,.3)}
      .ttm-body{flex:1;min-height:0;overflow:auto;padding:16px 20px}
      .ttm-slider-row{display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:6px}
      .ttm-date-big{font-size:20px;font-weight:800;color:var(--text);font-variant-numeric:tabular-nums;min-width:132px}
      .ttm-slider{flex:1;min-width:200px;accent-color:#7c3aed;height:26px;cursor:ew-resize}
      .ttm-presets{display:flex;gap:6px;flex-wrap:wrap;margin:8px 0 14px}
      .ttm-preset{height:28px;padding:0 11px;border-radius:999px;border:1px solid var(--border);background:var(--surface-alt);color:var(--text-muted);font-family:inherit;font-size:11.5px;font-weight:700;cursor:pointer;transition:all .14s ease}
      .ttm-preset:hover,.ttm-preset.on{border-color:#7c3aed;color:#7c3aed;background:rgba(124,58,237,.08)}
      .ttm-cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:10px;margin-bottom:14px}
      .ttm-card{padding:11px 13px;border-radius:14px;background:var(--surface-alt);border:1px solid var(--border);position:relative}
      .ttm-card-val{font-size:21px;font-weight:800;color:var(--text);font-variant-numeric:tabular-nums;line-height:1.15}
      .ttm-card-lbl{font-size:10.5px;font-weight:700;text-transform:uppercase;letter-spacing:.04em;color:var(--text-muted);margin-top:3px}
      .ttm-card-delta{font-size:11px;font-weight:800;margin-top:5px}
      .ttm-badge{position:absolute;top:9px;right:10px;font-size:9px;font-weight:800;padding:2px 7px;border-radius:999px}
      .ttm-badge.exact{background:rgba(16,185,129,.14);color:#059669}
      .ttm-badge.recon{background:rgba(245,158,11,.15);color:#d97706}
      .ttm-chart-wrap{padding:12px;border-radius:15px;background:var(--surface-alt);border:1px solid var(--border);margin-bottom:12px}
      .ttm-chart-wrap canvas{width:100%;height:190px;display:block}
      .ttm-legend{display:flex;gap:14px;flex-wrap:wrap;margin-top:8px;font-size:11px;font-weight:700;color:var(--text-muted)}
      .ttm-legend i{display:inline-block;width:10px;height:3px;border-radius:2px;margin-right:5px;vertical-align:middle}

      /* ===== ZEN MODE ===== */
      #view-dashboard.tp-zen-on > *{transition:filter .38s ease,opacity .38s ease,transform .38s ease}
      #view-dashboard.tp-zen-on > *:not(.tp-zen-target){filter:blur(7px) saturate(.55);opacity:.28;pointer-events:none;user-select:none}
      #view-dashboard.tp-zen-on > .tp-zen-target{box-shadow:0 26px 70px rgba(15,23,42,.16);transform:translateY(-2px);position:relative;z-index:5}
      body.dark #view-dashboard.tp-zen-on > .tp-zen-target{box-shadow:0 26px 70px rgba(0,0,0,.55)}
      .tp-zen-exit{position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:4400;display:inline-flex;align-items:center;gap:8px;
        height:38px;padding:0 16px;border-radius:999px;border:1px solid var(--border);background:var(--surface);color:var(--text);
        font-family:inherit;font-size:12.5px;font-weight:800;cursor:pointer;box-shadow:0 12px 34px rgba(15,23,42,.22)}
      .tp-zen-exit:hover{border-color:var(--accent,#ff6b3d);color:var(--accent,#ff6b3d)}
      #view-dashboard .card-head{cursor:default}

      /* ===== BACKUP TRUST ===== */
      .tpb-section{margin-top:16px;padding:14px 16px;border-radius:16px;background:var(--surface-alt);border:1px solid var(--border)}
      .tpb-title{display:flex;align-items:center;gap:8px;font-size:13.5px;font-weight:800;color:var(--text);margin-bottom:4px}
      .tpb-sub{font-size:11.5px;color:var(--text-muted);margin-bottom:11px;line-height:1.45}
      .tpb-actions{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:11px}
      .tpb-score-row{display:flex;align-items:center;gap:14px;flex-wrap:wrap}
      .tpb-ring{position:relative;width:74px;height:74px;flex-shrink:0}
      .tpb-ring svg{transform:rotate(-90deg)}
      .tpb-ring-val{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:17px;font-weight:800;color:var(--text)}
      .tpb-verdict{font-size:12.5px;font-weight:800;padding:4px 12px;border-radius:999px}
      .tpb-verdict.ok{background:rgba(16,185,129,.14);color:#059669}
      .tpb-verdict.warn{background:rgba(245,158,11,.15);color:#d97706}
      .tpb-verdict.bad{background:rgba(239,68,68,.13);color:#dc2626}
      .tpb-list{margin-top:10px;display:flex;flex-direction:column;gap:5px;max-height:190px;overflow:auto;padding-right:6px}
      .tpb-item{display:flex;align-items:flex-start;gap:8px;font-size:12px;padding:7px 10px;border-radius:10px;background:var(--surface);border:1px solid var(--border);line-height:1.4}
      .tpb-item.err{border-left:3px solid #ef4444}
      .tpb-item.warn{border-left:3px solid #f59e0b}
      .tpb-item.ok{border-left:3px solid #10b981}
      .tpb-sandbox{margin-top:12px;padding:12px 14px;border-radius:14px;background:rgba(124,58,237,.07);border:1px dashed rgba(124,58,237,.4)}
      .tpb-sandbox-title{font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:.05em;color:#7c3aed;margin-bottom:7px;display:flex;align-items:center;gap:6px}
      .tpb-diff-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:8px}
      .tpb-diff-cell{padding:8px 10px;border-radius:11px;background:var(--surface);border:1px solid var(--border);font-size:12px}
      .tpb-diff-cell b{display:block;font-size:15px;color:var(--text)}
      @media (max-width:760px){
        .tpm-grid-head{display:none}
        .tpm-row{grid-template-columns:1fr;gap:6px}
        .tpm-mid{flex-direction:row;justify-content:flex-start}
      }
      @media (prefers-reduced-motion:reduce){
        #view-dashboard.tp-zen-on > *,.tpm-row,.tpm-val{transition:none !important}
      }
    `;
  }

  // =====================================================================
  // 2. MERGE MASTER — безопасное слияние дублей
  // =====================================================================
  const MERGE_FIELDS = [
    { k: "name", ru: "Ф.И.О.", oz: "F.I.Sh." },
    { k: "group", ru: "Группа", oz: "Guruh" },
    { k: "course", ru: "Курс", oz: "Kurs" },
    { k: "gender", ru: "Пол", oz: "Jinsi" },
    { k: "phone", ru: "Телефон", oz: "Telefon" },
    { k: "pinfl", ru: "ПИНФЛ", oz: "JShShIR", alt: ["pinfl", "pinflId", "jshshir"] },
    { k: "hemisId", ru: "HEMIS ID", oz: "HEMIS ID", alt: ["hemisId", "hemis_id"] },
    { k: "email", ru: "E-mail", oz: "E-mail" },
    { k: "birthDate", ru: "Дата рождения", oz: "Tuğilgan sana" },
    { k: "housingType", ru: "Тип жилья", oz: "Turar joy turi" },
    { k: "room", ru: "Комната ТТЖ", oz: "TTJ xonasi" },
    { k: "address", ru: "Адрес", oz: "Manzil" },
    { k: "landlord", ru: "Владелец квартиры", oz: "Uy egasi" },
    { k: "tutorId", ru: "Тютор", oz: "Tyutor" },
    { k: "photo", ru: "Фото", oz: "Rasm", alt: ["photo", "photoUrl"] }
  ];
  const MERGE_ARRAYS = [
    { k: "family", ru: "Семья / родители", oz: "Oila / ota-ona" },
    { k: "languages", ru: "Языки", oz: "Tillar" },
    { k: "volunteer", ru: "Волонтёрство", oz: "Volontyorlik" },
    { k: "social", ru: "Соц. активности", oz: "Ijtimoiy faollik" },
    { k: "employment", ru: "Трудоустройство", oz: "Bandlik" },
    { k: "achievements", ru: "Достижения", oz: "Yutuqlar" }
  ];
  const MERGE_STORES = ["students", "monitoring", "psychLogs", "preventiveLogs", "parentMeetings", "dormLogs", "rentLogs", "sportLogs", "dormPedagogueLogs", "womensCouncilLogs", "trash"];

  const _merge = { groups: [], leftId: "", rightId: "", picks: {}, open: false };

  function getFieldVal(s, f) {
    if (!s) return "";
    const keys = f.alt || [f.k];
    for (const k of keys) {
      const v = s[k];
      if (v !== undefined && v !== null && String(v).trim() !== "") return v;
    }
    return "";
  }
  function tutorNameById(id) {
    const u = (getState().users || []).find(x => x.id === id);
    return u ? u.name : String(id || "");
  }
  function displayFieldVal(s, f) {
    const v = getFieldVal(s, f);
    if (v === "") return "";
    if (f.k === "tutorId") return tutorNameById(v);
    if (f.k === "photo") return tr("фото есть", "rasm bor");
    return String(v);
  }

  function collectDupGroupsSafe() {
    try { if (typeof collectStudentDuplicates === "function") return collectStudentDuplicates() || []; } catch (_) {}
    return [];
  }

  window.openDuplicateMergeModal = function (leftId, rightId) {
    if (!hasAdmin()) { toast(tr("Слияние доступно только администратору", "Birlashtirish faqat administratorga mavjud"), { type: "warning" }); return; }
    ensureTrustStyles();
    _merge.leftId = leftId; _merge.rightId = rightId; _merge.picks = {}; _merge.open = true;
    const st = getState();
    const L = st.students.find(s => s.id === leftId), R = st.students.find(s => s.id === rightId);
    MERGE_FIELDS.forEach(f => {
      const lv = getFieldVal(L, f), rv = getFieldVal(R, f);
      _merge.picks[f.k] = (lv !== "" ? "L" : (rv !== "" ? "R" : "L"));
    });
    MERGE_ARRAYS.forEach(f => {
      const la = (L && Array.isArray(L[f.k]) && L[f.k].length) ? 1 : 0;
      const ra = (R && Array.isArray(R[f.k]) && R[f.k].length) ? 1 : 0;
      _merge.picks["arr_" + f.k] = (la && ra) ? "U" : (la ? "L" : "R");
    });
    renderMergeModal();
    sound("tap");
  };

  function ensureMergeModal() {
    let modal = document.getElementById("tpMergeModal");
    if (modal) return modal;
    modal = document.createElement("div");
    modal.id = "tpMergeModal";
    modal.className = "modal-backdrop hidden";
    modal.addEventListener("click", e => { if (e.target === modal) closeMergeModal(); });
    document.body.appendChild(modal);
    document.addEventListener("keydown", e => { if (e.key === "Escape" && _merge.open) closeMergeModal(); });
    return modal;
  }
  function closeMergeModal() {
    _merge.open = false;
    const m = document.getElementById("tpMergeModal");
    if (m) m.classList.add("hidden");
  }

  function mergedPreview() {
    const st = getState();
    const L = st.students.find(s => s.id === _merge.leftId) || {};
    const R = st.students.find(s => s.id === _merge.rightId) || {};
    const out = {};
    MERGE_FIELDS.forEach(f => {
      const side = _merge.picks[f.k] === "R" ? R : L;
      out[f.k] = getFieldVal(side, f);
    });
    MERGE_ARRAYS.forEach(f => {
      const p = _merge.picks["arr_" + f.k];
      const la = Array.isArray(L[f.k]) ? L[f.k] : [];
      const ra = Array.isArray(R[f.k]) ? R[f.k] : [];
      if (p === "U") {
        const seen = new Set(); const uni = [];
        la.concat(ra).forEach(x => { const key = JSON.stringify(x); if (!seen.has(key)) { seen.add(key); uni.push(x); } });
        out[f.k] = uni;
      } else out[f.k] = (p === "R" ? ra : la);
    });
    return out;
  }

  function renderMergeModal() {
    const modal = ensureMergeModal();
    const st = getState();
    const L = st.students.find(s => s.id === _merge.leftId);
    const R = st.students.find(s => s.id === _merge.rightId);
    if (!L || !R) { closeMergeModal(); return; }
    const prev = mergedPreview();
    const valCell = (s, f, side) => {
      const txt = displayFieldVal(s, f);
      const sel = _merge.picks[f.k] === side;
      return `<div class="tpm-val ${sel ? "sel" : ""} ${side === "R" ? "right" : ""} ${txt ? "" : "empty"}" data-tpm-pick="${f.k}" data-tpm-side="${side}" title="${esc(txt || "—")}">${esc(txt || tr("пусто", "bösh"))}</div>`;
    };
    const rowsHtml = MERGE_FIELDS.map(f => {
      const lv = displayFieldVal(L, f), rv = displayFieldVal(R, f);
      const diff = lv !== rv;
      return `<div class="tpm-row ${diff ? "diff" : "same"}">
        <div class="tpm-field">${esc(tr(f.ru, f.oz))}</div>
        ${valCell(L, f, "L")}
        <div class="tpm-mid">
          <input type="radio" class="tpm-radio" name="tpm_${f.k}" ${_merge.picks[f.k] === "L" ? "checked" : ""} data-tpm-pick="${f.k}" data-tpm-side="L" title="${tr("Взять слева", "Chapdan olish")}" />
          <input type="radio" class="tpm-radio right" name="tpm_${f.k}" ${_merge.picks[f.k] === "R" ? "checked" : ""} data-tpm-pick="${f.k}" data-tpm-side="R" title="${tr("Взять справа", "Öngdan olish")}" />
        </div>
        ${valCell(R, f, "R")}
      </div>`;
    }).join("");
    const arrHtml = MERGE_ARRAYS.map(f => {
      const p = _merge.picks["arr_" + f.k];
      const lc = (L[f.k] || []).length, rc = (R[f.k] || []).length;
      return `<div class="tpm-row ${lc !== rc ? "diff" : "same"}">
        <div class="tpm-field">${esc(tr(f.ru, f.oz))}</div>
        <div class="tpm-val ${p === "L" ? "sel" : ""}" data-tpm-arr="${f.k}" data-tpm-side="L">${lc} ${tr("записей", "yozuv")}</div>
        <div class="tpm-mid">
          <button type="button" class="tpm-union-btn ${p === "U" ? "on" : ""}" data-tpm-arr="${f.k}" data-tpm-side="U" title="${tr("Объединить без дублей", "Dublikatsiz birlashtirish")}">${tr("Объединить", "Birlashtirish")}</button>
        </div>
        <div class="tpm-val right ${p === "R" ? "sel right" : ""}" data-tpm-arr="${f.k}" data-tpm-side="R">${rc} ${tr("записей", "yozuv")}</div>
      </div>`;
    }).join("");
    const undoRecs = (getState().tpMergeUndo || []);
    const undoHtml = undoRecs.length ? `
      <div class="tpm-undo-box">
        <div style="font-size:12px;font-weight:800;color:#d97706;display:flex;align-items:center;gap:6px;">${TP_IC.undo}<span>${tr("Журнал слияний (откат)", "Birlashtirish jurnali (bekor qiliş)")}</span></div>
        ${undoRecs.map(u => `<div class="tpm-undo-row">
          <span>${esc(u.title || "")} • ${esc(u.at || "")}</span>
          <button type="button" class="btn-export sm" data-tpm-undo="${esc(u.id)}">${tr("Откатить", "Bekor qiliş")}</button>
        </div>`).join("")}
      </div>` : "";

    modal.innerHTML = `
      <div class="modal-box" onclick="event.stopPropagation()">
        <div class="tpm-head">
          <div class="tpm-head-left">
            <span class="tpm-ico">${TP_IC.merge}</span>
            <div>
              <div class="tpm-title">${tr("Мастер слияния дублей", "Dublikatlarni birlashtirish ustasi")}</div>
              <div class="tpm-sub">${tr("Слева — основная карточка, справа — присоединяемая. Удалённая карточка уходит в корзину, слияние обратимо.", "Chapda — asosiy karta, öngda — qöşiladigan. Öçirilgan karta savatga tushadi, birlashtirishni bekor qiliş mumkin.")}</div>
            </div>
          </div>
          <button type="button" class="icon-circle-btn sm" id="tpmCloseBtn">✕</button>
        </div>
        <div class="tpm-pick-row">
          <span style="font-size:11px;font-weight:800;color:var(--text-muted);">${tr("СЛЕВА (основная)", "ChAPDA (asosiy)")}</span>
          <select id="tpmLeftSel">${(getState().students || []).filter(s => s.id === _merge.leftId || s.id === _merge.rightId).map(s => `<option value="${esc(s.id)}" ${s.id === _merge.leftId ? "selected" : ""}>${esc(s.name)} • ${esc(s.group || "")}</option>`).join("")}</select>
          <button type="button" class="tpm-swap" id="tpmSwapBtn" title="${tr("Поменять местами", "Almashtirish")}">⇄</button>
          <select id="tpmRightSel">${(getState().students || []).filter(s => s.id === _merge.leftId || s.id === _merge.rightId).map(s => `<option value="${esc(s.id)}" ${s.id === _merge.rightId ? "selected" : ""}>${esc(s.name)} • ${esc(s.group || "")}</option>`).join("")}</select>
          <span style="font-size:11px;font-weight:800;color:var(--text-muted);">${tr("СПРАВА", "ÖNGDA")}</span>
        </div>
        <div class="tpm-body tp-scroll">
          <div class="tpm-grid-head">
            <span>${tr("Поле", "Maydon")}</span><span>${esc(L.name)}</span><span style="text-align:center;">${tr("выбор", "tanlov")}</span><span>${esc(R.name)}</span>
          </div>
          ${rowsHtml}
          <div class="tpm-grid-head" style="padding-top:10px;"><span>${tr("Массивы", "Massivlar")}</span><span></span><span></span><span></span></div>
          ${arrHtml}
          <div class="tpm-preview">
            <div class="tpm-preview-title">${TP_IC.eye}<span>${tr("Предпросмотр итоговой карточки", "Yakuniy karta körinişi")}</span></div>
            <div class="tpm-preview-grid">
              ${MERGE_FIELDS.slice(0, 12).map(f => `<div><b>${esc(tr(f.ru, f.oz))}:</b> ${esc(prev[f.k] === "" ? "—" : (f.k === "tutorId" ? tutorNameById(prev[f.k]) : String(prev[f.k])))}</div>`).join("")}
              ${MERGE_ARRAYS.map(f => `<div><b>${esc(tr(f.ru, f.oz))}:</b> ${(prev[f.k] || []).length}</div>`).join("")}
            </div>
          </div>
          ${undoHtml}
        </div>
        <div class="tpm-foot">
          <span class="st-meta">${tr("Все дневники, беседы и обходы правой карточки будут перенесены на основную.", "Öng kartadagi barça kundalik, suhbat va obxodlar asosiy kartaga ötkaziladi.")}</span>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="btn-export" id="tpmCancelBtn">${tr("Отмена", "Bekor")}</button>
            <button type="button" class="btn-orange" id="tpmApplyBtn">${TP_IC.merge}<span>${tr("Объединить карточки", "Kartalarni birlashtirish")}</span></button>
          </div>
        </div>
      </div>`;
    modal.classList.remove("hidden");

    modal.querySelector("#tpmCloseBtn").onclick = closeMergeModal;
    modal.querySelector("#tpmCancelBtn").onclick = closeMergeModal;
    modal.querySelector("#tpmSwapBtn").onclick = () => { const t = _merge.leftId; _merge.leftId = _merge.rightId; _merge.rightId = t; renderMergeModal(); sound("tap"); };
    modal.querySelector("#tpmLeftSel").onchange = e => { _merge.leftId = e.target.value; if (_merge.leftId === _merge.rightId) _merge.rightId = (getState().students.find(s => s.id !== _merge.leftId) || {}).id || ""; renderMergeModal(); };
    modal.querySelector("#tpmRightSel").onchange = e => { _merge.rightId = e.target.value; if (_merge.rightId === _merge.leftId) _merge.leftId = (getState().students.find(s => s.id !== _merge.rightId) || {}).id || ""; renderMergeModal(); };
    modal.querySelector("#tpmApplyBtn").onclick = applyMerge;
    modal.querySelectorAll("[data-tpm-pick]").forEach(el => {
      el.addEventListener("click", () => {
        _merge.picks[el.getAttribute("data-tpm-pick")] = el.getAttribute("data-tpm-side");
        renderMergeModal();
      });
    });
    modal.querySelectorAll("[data-tpm-arr]").forEach(el => {
      el.addEventListener("click", () => {
        _merge.picks["arr_" + el.getAttribute("data-tpm-arr")] = el.getAttribute("data-tpm-side");
        renderMergeModal();
      });
    });
    modal.querySelectorAll("[data-tpm-undo]").forEach(btn => {
      btn.onclick = () => rollbackMerge(btn.getAttribute("data-tpm-undo"));
    });
  }

  function rewireStudentRefs(fromId, toId) {
    const st = getState();
    const fix = (rec) => { if (rec && rec.studentId === fromId) rec.studentId = toId; };
    (st.monitoring || []).forEach(fix);
    (st.psychLogs || []).forEach(fix);
    (st.preventiveLogs || []).forEach(fix);
    (st.parentMeetings || []).forEach(fix);
    const fixArr = (rec) => {
      if (!rec) return;
      if (Array.isArray(rec.studentIds)) rec.studentIds = rec.studentIds.map(x => x === fromId ? toId : x);
      if (Array.isArray(rec.residents)) rec.residents.forEach(r => { if (r && r.id === fromId) r.id = toId; });
      (rec.entries || []).forEach(e => {
        if (e && Array.isArray(e.targetStudentIds)) e.targetStudentIds = e.targetStudentIds.map(x => x === fromId ? toId : x);
        if (e && e.conflictStudent && e.conflictStudent.id === fromId) e.conflictStudent.id = toId;
      });
    };
    (st.dormLogs || []).forEach(fixArr);
    (st.rentLogs || []).forEach(fixArr);
    (st.sportLogs || []).forEach(fixArr);
    (st.dormPedagogueLogs || []).forEach(fixArr);
    (st.womensCouncilLogs || []).forEach(fixArr);
  }

  function applyMerge() {
    const st = getState();
    const L = st.students.find(s => s.id === _merge.leftId);
    const R = st.students.find(s => s.id === _merge.rightId);
    if (!L || !R || L.id === R.id) return;
    const snapshot = {};
    MERGE_STORES.forEach(k => { snapshot[k] = deepClone(st[k] || []); });
    const prev = mergedPreview();
    MERGE_FIELDS.forEach(f => {
      const keys = f.alt || [f.k];
      const v = prev[f.k];
      keys.forEach(k => { if (k in L || v !== "") L[k] = v; });
      if (v === "") keys.forEach(k => { delete L[k]; });
    });
    MERGE_ARRAYS.forEach(f => { L[f.k] = prev[f.k] || []; });
    rewireStudentRefs(R.id, L.id);
    st.students = st.students.filter(s => s.id !== R.id);
    const rightClone = deepClone(R);
    rightClone.mergedInto = L.id;
    st.trash = st.trash || [];
    st.trash.unshift({
      id: "tr_merge_" + Date.now().toString(36),
      item: rightClone, storeKey: "students", title: rightClone.name || "",
      deletedAt: Date.now(), ownerId: (getMe() || {}).id || "", mergedInto: L.id
    });
    st.tpMergeUndo = st.tpMergeUndo || [];
    st.tpMergeUndo.unshift({
      id: "mu_" + Date.now().toString(36),
      at: new Date().toLocaleString(),
      title: `${R.name} → ${L.name}`,
      masterId: L.id, removedId: R.id, snapshot
    });
    st.tpMergeUndo = st.tpMergeUndo.slice(0, 8);
    saveStateSafe();
    try { if (typeof logAuditAction === "function") logAuditAction("student_edit", L.name, tr("Слияние дублей", "Dublikatlarni birlashtirish") + `: ${R.name} → ${L.name}`, { studentId: L.id, studentName: L.name, entityType: "student", entityId: L.id }); } catch (_) {}
    try { if (typeof syncSpecificTutorFolder === "function") syncSpecificTutorFolder(L.tutorId || (getMe() || {}).id); } catch (_) {}
    if (typeof renderAllViews === "function") renderAllViews();
    closeMergeModal();
    sound("save");
    toast(tr(`Слияние выполнено: «${R.name}» объединена с «${L.name}». Откат доступен в журнале слияний.`, `Birlashtirildi: «${R.name}» «${L.name}» ga qöşildi. Bekor qiliş birlashtirish jurnalida mavjud.`));
  }

  function rollbackMerge(undoId) {
    const st = getState();
    const rec = (st.tpMergeUndo || []).find(u => u.id === undoId);
    if (!rec) return;
    MERGE_STORES.forEach(k => { if (Array.isArray(rec.snapshot[k])) st[k] = deepClone(rec.snapshot[k]); });
    st.tpMergeUndo = (st.tpMergeUndo || []).filter(u => u.id !== undoId);
    saveStateSafe();
    if (typeof renderAllViews === "function") renderAllViews();
    renderMergeModal();
    sound("tap");
    toast(tr("Слияние отменено, данные восстановлены из снимка.", "Birlashtirish bekor qilindi, ma’lumotlar снимokdan tiklandi.".replace("снимokdan", "snimokdan")));
  }

  function injectMergeButtonsIntoAuditor() {
    const body = document.getElementById("dupAuditorBody");
    if (!body) return;
    const groups = collectDupGroupsSafe();
    let activeFilter = "all";
    const actPill = body.querySelector(".subtab-btn.active");
    if (actPill) { const m = (actPill.getAttribute("onclick") || "").match(/setDupAuditorFilter\('([^']+)'\)/); if (m) activeFilter = m[1]; }
    const filtered = activeFilter === "all" ? groups : groups.filter(g => g.type === activeFilter);
    body.querySelectorAll(".dup-group-card").forEach((card, idx) => {
      if (card.querySelector("[data-tpm-merge-open]")) return;
      const g = filtered[idx];
      if (!g || !g.students || g.students.length < 2) return;
      const head = card.querySelector(".dup-group-head");
      if (!head) return;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn-orange sm";
      btn.setAttribute("data-tpm-merge-open", "1");
      btn.innerHTML = `${TP_IC.merge}<span>${tr("Объединить", "Birlashtirish")}</span>`;
      btn.onclick = () => window.openDuplicateMergeModal(g.students[0].id, g.students[1].id);
      head.appendChild(btn);
    });
  }

  // =====================================================================
  // 3. TIME MACHINE — реконструкция базы на дату
  // =====================================================================
  const _tm = { ts: 0, min: 0, max: 0, open: false };

  function tmBounds() {
    const st = getState();
    let min = Date.now() - 365 * dayMs();
    (st.auditLog || []).forEach(e => { const t = auditTs(e); if (t && t < min) min = t; });
    (st.kpiHistory || []).forEach(k => { const t = Date.parse(String(k.month || "") + "-01T12:00:00"); if (isFinite(t) && t < min) min = t; });
    return { min, max: Date.now() };
  }

  function rosterAt(ts) {
    const st = getState();
    const createdAfter = new Set(); const createdNames = new Set();
    (st.auditLog || []).forEach(e => {
      if (e.type === "student_create" && auditTs(e) > ts) {
        const id = e.entityId || e.studentId || "";
        if (id) createdAfter.add(id); else createdNames.add(String(e.studentName || e.subject || "").trim());
      }
    });
    let list = (st.students || []).filter(s => !createdAfter.has(s.id) && !createdNames.has(String(s.name || "").trim()));
    (st.trash || []).forEach(t => {
      if (t.storeKey === "students" && t.item && (t.deletedAt || 0) > ts && !createdAfter.has(t.item.id) && !t.mergedInto) list.push(t.item);
    });
    return list;
  }
  function visitsAt(ts) {
    const st = getState();
    let total = 0, last30 = 0;
    const cut = ts - 30 * dayMs();
    const count = (e) => { const t = entryDateTs(e); if (t && t <= ts) { total++; if (t > cut) last30++; } };
    (st.dormLogs || []).forEach(d => dormEntriesOf(d).forEach(count));
    (st.rentLogs || []).forEach(r => rentEntriesOf(r).forEach(count));
    return { total, last30 };
  }
  function overdueAt(ts) {
    const st = getState();
    const cut = ts - 30 * dayMs();
    let dormOver = 0, rentOver = 0;
    const rooms = new Map();
    rosterAt(ts).filter(s => s.housingType === "dorm" && s.room).forEach(s => {
      const r = String(s.room).trim();
      if (!rooms.has(r)) rooms.set(r, []);
      rooms.get(r).push(s);
    });
    rooms.forEach((res, room) => {
      let last = 0;
      (st.dormLogs || []).filter(d => String(d.room || "").trim() === room).forEach(d => dormEntriesOf(d).forEach(e => { const t = entryDateTs(e); if (t <= ts && t > last) last = t; }));
      if (!last || last < cut) dormOver++;
    });
    (st.rentLogs || []).forEach(r => {
      let last = 0;
      rentEntriesOf(r).forEach(e => { const t = entryDateTs(e); if (t <= ts && t > last) last = t; });
      if (!last || last < cut) rentOver++;
    });
    return { dormOver, rentOver };
  }
  function monitoringAt(ts) {
    const st = getState();
    let active = 0;
    (st.monitoring || []).forEach(m => {
      const ents = m.entries || [];
      const first = ents.length ? entryDateTs(ents[0]) : 0;
      const last = ents.length ? entryDateTs(ents[ents.length - 1]) : 0;
      if (first && first <= ts && (m.status === "active" || last >= ts)) active++;
    });
    return active;
  }
  function kpiPartsAt(ts) {
    const st = getState();
    let posts = 0;
    (st.telegramPosts || []).forEach(p => { const t = Date.parse((p.date || "") + "T12:00:00"); if (isFinite(t) && t <= ts) posts++; });
    let diaries = 0;
    const cnt = (e) => { const t = entryDateTs(e); if (t && t <= ts) diaries++; };
    (st.monitoring || []).forEach(m => (m.entries || []).forEach(cnt));
    (st.psychLogs || []).forEach(r => (r.entries || []).forEach(cnt));
    (st.preventiveLogs || []).forEach(r => (r.entries || []).forEach(cnt));
    (st.parentMeetings || []).forEach(pm => ((typeof getParentMeetingEntries === "function" ? getParentMeetingEntries(pm) : pm.entries) || []).forEach(cnt));
    let snap = null;
    (st.kpiHistory || []).forEach(k => {
      const t = Date.parse(String(k.month || "") + "-01T12:00:00");
      if (isFinite(t) && t <= ts) snap = k;
    });
    return { posts, diaries, snap };
  }

  function ensureTimeModal() {
    let modal = document.getElementById("tpTimeModal");
    if (modal) return modal;
    modal = document.createElement("div");
    modal.id = "tpTimeModal";
    modal.className = "modal-backdrop hidden";
    modal.addEventListener("click", e => { if (e.target === modal) closeTimeModal(); });
    document.body.appendChild(modal);
    document.addEventListener("keydown", e => { if (e.key === "Escape" && _tm.open) closeTimeModal(); });
    return modal;
  }
  function closeTimeModal() {
    _tm.open = false;
    const m = document.getElementById("tpTimeModal");
    if (m) m.classList.add("hidden");
  }

  window.openTimeMachine = function () {
    ensureTrustStyles();
    const b = tmBounds();
    _tm.min = b.min; _tm.max = b.max;
    if (!_tm.ts) _tm.ts = b.max;
    _tm.open = true;
    const modal = ensureTimeModal();
    modal.innerHTML = `
      <div class="modal-box" onclick="event.stopPropagation()">
        <div class="ttm-head">
          <div class="tpm-head-left">
            <span class="ttm-ico">${TP_IC.clock}</span>
            <div>
              <div class="tpm-title">${tr("Машина времени базы", "Baza vaqt mashinasi")}</div>
              <div class="tpm-sub">${tr("Контингент, жильё, риски и KPI-составляющие на любую дату журнала действий", "Har qanday sana uçun kontingent, turar joy, xavflar va KPI körSATKICHlari".replace("körSATKICHlari", "körsatkichlari"))}</div>
            </div>
          </div>
          <button type="button" class="icon-circle-btn sm" id="ttmCloseBtn">✕</button>
        </div>
        <div class="ttm-body tp-scroll">
          <div class="ttm-slider-row">
            <span class="ttm-date-big" id="ttmDateLbl"></span>
            <input type="range" class="ttm-slider" id="ttmSlider" min="${_tm.min}" max="${_tm.max}" step="${dayMs()}" value="${_tm.ts}" />
          </div>
          <div class="ttm-presets" id="ttmPresets"></div>
          <div class="ttm-cards" id="ttmCards"></div>
          <div class="ttm-chart-wrap">
            <canvas id="ttmChart"></canvas>
            <div class="ttm-legend">
              <span><i style="background:#7c3aed"></i>${tr("Контингент", "Kontingent")}</span>
              <span><i style="background:#06b6d4"></i>${tr("Проверки жилья / мес", "Turar joy tekşiruvi / oy")}</span>
              <span><i style="background:#f59e0b"></i>${tr("Просрочки", "Muddati ötganlar")}</span>
            </div>
          </div>
          <div class="st-meta">${tr("Значения с меткой «точно» считаются по датированным журналам обходов и мониторинга; «реконструкция» — по журналу действий и снимкам KPI.", "«Aniq» belgili qiymatlar sanali obxod va monitoring jurnallari böyiça; «rekonstruksiya» — amallar jurnali va KPI снимoklari böyiça hisoblanadi.".replace("снимoklari", "snimoklari"))}</div>
        </div>
        <div class="tpm-foot">
          <span class="st-meta" id="ttmDeltaLbl"></span>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="btn-export" id="ttmExportBtn">${TP_IC.doc}<span>${tr("Динамика за семестр (DOCX)", "Semestr dinamikasi (DOCX)")}</span></button>
            <button type="button" class="btn-orange" id="ttmDoneBtn">${tr("Готово", "Tayyor")}</button>
          </div>
        </div>
      </div>`;
    modal.classList.remove("hidden");
    modal.querySelector("#ttmCloseBtn").onclick = closeTimeModal;
    modal.querySelector("#ttmDoneBtn").onclick = closeTimeModal;
    modal.querySelector("#ttmExportBtn").onclick = exportTimeDocx;
    const slider = modal.querySelector("#ttmSlider");
    slider.oninput = () => { _tm.ts = Number(slider.value); renderTimeBody(); };
    renderTimePresets();
    renderTimeBody();
    sound("tap");
  };

  function renderTimePresets() {
    const box = document.getElementById("ttmPresets");
    if (!box) return;
    const now = new Date();
    const y = now.getMonth() >= 8 ? now.getFullYear() : now.getFullYear() - 1;
    const presets = [
      { ts: new Date(y, 8, 1, 12).getTime(), ru: "1 сентября", oz: "1 sentabr" },
      { ts: new Date(y, 11, 15, 12).getTime(), ru: "15 декабря", oz: "15 dekabr" },
      { ts: new Date(now.getFullYear(), 0, 1, 12).getTime(), ru: "1 января", oz: "1 yanvar" },
      { ts: Date.now() - 30 * dayMs(), ru: "30 дней назад", oz: "30 kun oldin" },
      { ts: Date.now(), ru: "Сегодня", oz: "Bugun" }
    ].filter(p => p.ts >= _tm.min && p.ts <= _tm.max);
    box.innerHTML = presets.map(p => `<button type="button" class="tpm-preset" data-ttm-preset="${p.ts}">${esc(tr(p.ru, p.oz))}</button>`).join("");
    box.querySelectorAll("[data-ttm-preset]").forEach(b => {
      b.onclick = () => { _tm.ts = Number(b.getAttribute("data-ttm-preset")); const s = document.getElementById("ttmSlider"); if (s) s.value = _tm.ts; renderTimeBody(); sound("tap"); };
    });
  }

  function renderTimeBody() {
    const lbl = document.getElementById("ttmDateLbl");
    const d = new Date(_tm.ts);
    if (lbl) lbl.textContent = isoOf(d);
    const roster = rosterAt(_tm.ts);
    const visits = visitsAt(_tm.ts);
    const over = overdueAt(_tm.ts);
    const mon = monitoringAt(_tm.ts);
    const kpi = kpiPartsAt(_tm.ts);
    const todayRoster = (getState().students || []).length;
    const dRoster = roster.length - todayRoster;
    const cards = document.getElementById("ttmCards");
    if (cards) {
      cards.innerHTML = `
        <div class="tpm-card"><span class="ttm-badge recon">${tr("реконструкция", "rekonstruksiya")}</span>
          <div class="ttm-card-val">${roster.length}</div><div class="ttm-card-lbl">${tr("Контингент", "Kontingent")}</div>
          <div class="ttm-card-delta" style="color:${dRoster === 0 ? "var(--text-muted)" : dRoster > 0 ? "#059669" : "#dc2626"}">${dRoster === 0 ? tr("как сегодня", "bugungi kabi") : (dRoster > 0 ? `+${dRoster} ` : `${dRoster} `) + tr("к сегодня", "bugunga nisbatan")}</div></div>
        <div class="tpm-card"><span class="ttm-badge exact">${tr("точно", "aniq")}</span>
          <div class="ttm-card-val">${visits.last30}</div><div class="ttm-card-lbl">${tr("Обходы за 30 дн.", "30 kunlik obxodlar")}</div>
          <div class="ttm-card-delta" style="color:var(--text-muted)">${tr("всего", "jami")}: ${visits.total}</div></div>
        <div class="tpm-card"><span class="ttm-badge exact">${tr("точно", "aniq")}</span>
          <div class="ttm-card-val" style="color:${(over.dormOver + over.rentOver) ? "#d97706" : "#059669"}">${over.dormOver + over.rentOver}</div>
          <div class="ttm-card-lbl">${tr("Просрочки >30 дн.", "Muddati ötgan >30 kun")}</div>
          <div class="ttm-card-delta" style="color:var(--text-muted)">${tr("ТТЖ", "TTJ")}: ${over.dormOver} • ${tr("ижара", "ijara")}: ${over.rentOver}</div></div>
        <div class="tpm-card"><span class="ttm-badge recon">${tr("реконструкция", "rekonstruksiya")}</span>
          <div class="ttm-card-val">${mon}</div><div class="ttm-card-lbl">${tr("Активный мониторинг", "Faol monitoring")}</div></div>
        <div class="tpm-card"><span class="ttm-badge exact">${tr("точно", "aniq")}</span>
          <div class="ttm-card-val">${kpi.posts}</div><div class="ttm-card-lbl">${tr("Посты Telegram", "Telegram postlar")}</div>
          <div class="ttm-card-delta" style="color:var(--text-muted)">${tr("дневники", "kundalik")}: ${kpi.diaries}</div></div>
        <div class="tpm-card"><span class="ttm-badge exact">${tr("снимок", "snimok")}</span>
          <div class="ttm-card-val">${kpi.snap && (kpi.snap.total ?? kpi.snap.kpi) !== undefined ? (kpi.snap.total ?? kpi.snap.kpi) : "—"}</div>
          <div class="ttm-card-lbl">${tr("KPI снимок месяца", "Oylik KPI snimok")}</div>
          <div class="ttm-card-delta" style="color:var(--text-muted)">${kpi.snap ? esc(String(kpi.snap.month || "")) : tr("нет снимка", "snimok yöq")}</div></div>
      `;
    }
    const delta = document.getElementById("ttmDeltaLbl");
    if (delta) delta.textContent = tr(`На ${isoOf(d)}: контингент ${roster.length}, обходов за 30 дней ${visits.last30}, просрочек ${over.dormOver + over.rentOver}.`, `${isoOf(d)} sanasida: kontingent ${roster.length}, 30 kunda ${visits.last30} obxod, ${over.dormOver + over.rentOver} muddati ötgan.`);
    drawTimeChart();
    document.querySelectorAll("#ttmPresets .tpm-preset").forEach(b => b.classList.toggle("on", Number(b.getAttribute("data-ttm-preset")) === _tm.ts));
  }

  function tmSeries() {
    const pts = [];
    const start = new Date(_tm.min); start.setDate(1); start.setHours(12, 0, 0, 0);
    const cur = new Date(start);
    while (cur.getTime() <= _tm.max) {
      const ts = cur.getTime();
      const end = new Date(cur.getFullYear(), cur.getMonth() + 1, 0, 23).getTime();
      pts.push({ ts, label: `${cur.getMonth() + 1}/${String(cur.getFullYear()).slice(2)}`, roster: rosterAt(ts).length, visits: visitsAt(end).last30, over: overdueAt(end).dormOver + overdueAt(end).rentOver });
      cur.setMonth(cur.getMonth() + 1);
      if (pts.length > 36) break;
    }
    return pts;
  }

  function drawTimeChart() {
    const cv = document.getElementById("ttmChart");
    if (!cv) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const W = cv.clientWidth || 600, H = 190;
    cv.width = W * dpr; cv.height = H * dpr;
    const ctx = cv.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    const pts = tmSeries();
    if (pts.length < 2) return;
    const padL = 34, padR = 12, padT = 14, padB = 26;
    const maxR = Math.max(...pts.map(p => p.roster), 1);
    const maxV = Math.max(...pts.map(p => p.visits), ...pts.map(p => p.over), 1);
    const x = i => padL + (i / (pts.length - 1)) * (W - padL - padR);
    const yR = v => padT + (1 - v / maxR) * (H - padT - padB);
    const yV = v => padT + (1 - v / maxV) * (H - padT - padB);
    ctx.strokeStyle = "rgba(100,116,139,.16)";
    for (let g = 0; g <= 3; g++) { const yy = padT + (g / 3) * (H - padT - padB); ctx.beginPath(); ctx.moveTo(padL, yy); ctx.lineTo(W - padR, yy); ctx.stroke(); }
    const line = (get, yFn, color) => {
      ctx.beginPath();
      pts.forEach((p, i) => { const xx = x(i), yy = yFn(get(p)); if (i) ctx.lineTo(xx, yy); else ctx.moveTo(xx, yy); });
      ctx.strokeStyle = color; ctx.lineWidth = 2.2; ctx.lineJoin = "round"; ctx.stroke();
      pts.forEach((p, i) => { ctx.beginPath(); ctx.arc(x(i), yFn(get(p)), 2.6, 0, Math.PI * 2); ctx.fillStyle = color; ctx.fill(); });
    };
    line(p => p.roster, yR, "#7c3aed");
    line(p => p.visits, yV, "#06b6d4");
    line(p => p.over, yV, "#f59e0b");
    ctx.fillStyle = "rgba(100,116,139,.8)"; ctx.font = "700 9.5px system-ui, sans-serif"; ctx.textAlign = "center";
    const step = Math.max(1, Math.floor(pts.length / 8));
    pts.forEach((p, i) => { if (i % step === 0 || i === pts.length - 1) ctx.fillText(p.label, x(i), H - 8); });
    ctx.textAlign = "left";
    ctx.fillText(String(maxR), 4, padT + 8);
    ctx.fillText(String(maxV), 4, H - padB);
    // маркер текущей даты
    const idx = pts.reduce((bi, p, i) => Math.abs(p.ts - _tm.ts) < Math.abs(pts[bi].ts - _tm.ts) ? i : bi, 0);
    ctx.strokeStyle = "rgba(124,58,237,.5)"; ctx.setLineDash([4, 4]);
    ctx.beginPath(); ctx.moveTo(x(idx), padT); ctx.lineTo(x(idx), H - padB); ctx.stroke(); ctx.setLineDash([]);
  }

  function exportTimeDocx() {
    const pts = tmSeries();
    if (!pts.length) return;
    const P = (text, opts) => (typeof docxPara === "function" && typeof docxRun === "function")
      ? docxPara(docxRun(text, opts || {}), opts || {})
      : `<w:p><w:r><w:t xml:space="preserve">${esc(text)}</w:t></w:r></w:p>`;
    const parts = [];
    parts.push(P(tr("ДИНАМИКА ПОКАЗАТЕЛЕЙ ЗА СЕМЕСТР", "SEMSTR KÖRSATKICHLARI DINAMIKASI"), { bold: true, sz: 26, align: "center", after: 80 }));
    parts.push(P(`${tr("Период", "Davr")}: ${isoOf(new Date(pts[0].ts))} — ${isoOf(new Date(_tm.ts))} • MyTutors`, { sz: 20, color: "475569", align: "center", after: 140 }));
    pts.forEach(p => {
      parts.push(P(`${p.label}: ${tr("контингент", "kontingent")} ${p.roster} • ${tr("обходы/мес", "obxod/oy")} ${p.visits} • ${tr("просрочки", "muddati ötgan")} ${p.over}`, { sz: 21, after: 40 }));
    });
    const last = pts[pts.length - 1], first = pts[0];
    parts.push(P(tr(`Итог: контингент ${first.roster} → ${last.roster} (${last.roster - first.roster >= 0 ? "+" : ""}${last.roster - first.roster}), просрочки ${first.over} → ${last.over}.`, `Yakun: kontingent ${first.roster} → ${last.roster} (${last.roster - first.roster >= 0 ? "+" : ""}${last.roster - first.roster}), muddati ötganlar ${first.over} → ${last.over}.`), { bold: true, sz: 22, before: 140 }));
    let blob;
    if (typeof buildSimpleTemplateDocxBlob === "function") blob = buildSimpleTemplateDocxBlob(parts.join(""));
    else blob = new Blob([`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>${parts.join("")}</w:body></w:document>`], { type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `Dinamika_${isoOf(new Date(_tm.ts))}.docx`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    sound("save");
    toast(tr("Отчёт «Динамика за семестр» сформирован", "«Semestr dinamikasi» hisoboti tayyorlandi"));
  }

  // =====================================================================
  // 4. ZEN MODE — двойной клик по заголовку виджета
  // =====================================================================
  let _zenTarget = null;
  function exitZen() {
    const dash = document.getElementById("view-dashboard");
    if (!dash) return;
    dash.classList.remove("tp-zen-on");
    if (_zenTarget) _zenTarget.classList.remove("tp-zen-target");
    _zenTarget = null;
    const chip = document.getElementById("tpZenExit");
    if (chip) chip.remove();
  }
  function enterZen(block) {
    const dash = document.getElementById("view-dashboard");
    if (!dash) return;
    exitZen();
    _zenTarget = block;
    block.classList.add("tp-zen-target");
    dash.classList.add("tp-zen-on");
    const chip = document.createElement("button");
    chip.type = "button";
    chip.id = "tpZenExit";
    chip.className = "tp-zen-exit";
    chip.innerHTML = `${TP_IC.eye}<span>${tr("Выйти из Zen (Esc)", "Zen dan chiqish (Esc)")}</span>`;
    chip.onclick = exitZen;
    document.body.appendChild(chip);
    block.scrollIntoView({ behavior: "smooth", block: "center" });
    sound("tap");
  }
  function installZen() {
    const dash = document.getElementById("view-dashboard");
    if (!dash || dash.__tpZenBound) return;
    dash.__tpZenBound = true;
    dash.addEventListener("dblclick", (e) => {
      if (e.target.closest("button, input, select, textarea, a, .lo-stop, .srp-seg")) return;
      const head = e.target.closest(".card-head, .srp-head, .tpm-head");
      if (!head) return;
      let block = head;
      while (block && block.parentElement !== dash) block = block.parentElement;
      if (!block) return;
      if (_zenTarget === block) exitZen();
      else enterZen(block);
    });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && _zenTarget) exitZen(); });
  }

  // =====================================================================
  // 5. BACKUP TRUST — целостность и песочница
  // =====================================================================
  const _sb = { obj: null, report: null };

  function validateBackupObject(obj) {
    const errors = [], warns = [], oks = [];
    if (!obj || typeof obj !== "object") { errors.push(tr("Файл не является объектом JSON", "Fayl JSON obyekti emas")); return { errors, warns, oks, score: 0 }; }
    const req = ["students", "users"];
    req.forEach(k => { if (!Array.isArray(obj[k])) errors.push(tr(`Отсутствует обязательный массив «${k}»`, «${k}» majburiy massivi yöq`.replace(/«|»/g, ""))); });
    if (errors.length) return { errors, warns, oks, score: Math.max(5, 100 - errors.length * 30) };
    oks.push(tr("Обязательные массивы students/users присутствуют", "students/users majburiy massivlari mavjud"));
    const ids = new Set(); let dupIds = 0;
    obj.students.forEach(s => { if (!s || !s.id || !s.name) dupIds++; else if (ids.has(s.id)) dupIds++; else ids.add(s.id); });
    if (dupIds) warns.push(tr(`Битых/дублирующихся карточек студентов: ${dupIds}`, `Noto‘g‘ri/takroriy talaba kartalari: ${dupIds}`.replace(/‘/g, "'")));
    else oks.push(tr("Все карточки студентов имеют id и имя, дублей id нет", "Barça talaba kartalarida id va ism bor, id dublikati yöq"));
    const userIds = new Set((obj.users || []).map(u => u && u.id));
    let orphanTutor = 0;
    obj.students.forEach(s => { if (s.tutorId && !userIds.has(s.tutorId)) orphanTutor++; });
    if (orphanTutor) warns.push(tr(`Студентов с несуществующим тютором: ${orphanTutor}`, `Mavjud bölmagan tyutorli talabalar: ${orphanTutor}`));
    const pinfls = new Map(); let dupPinfl = 0;
    obj.students.forEach(s => { const p = s.pinfl || s.pinflId || s.jshshir; if (p) { if (pinfls.has(p)) dupPinfl++; else pinfls.set(p, 1); } });
    if (dupPinfl) warns.push(tr(`Дублей ПИНФЛ: ${dupPinfl}`, `JShShIR dublikatlari: ${dupPinfl}`));
    let orphanRefs = 0;
    const refCheck = (rec) => { if (rec && rec.studentId && !ids.has(rec.studentId)) orphanRefs++; };
    ["monitoring", "psychLogs", "preventiveLogs", "parentMeetings"].forEach(k => (obj[k] || []).forEach(refCheck));
    if (orphanRefs) warns.push(tr(`Записей дневников без студента в базе: ${orphanRefs}`, `Bazada talabasi yöq kundalik qaydlari: ${orphanRefs}`));
    let badDates = 0;
    (obj.dormLogs || []).forEach(d => (d.entries || []).forEach(e => { if (e.date && !parseDay(e.date)) badDates++; }));
    (obj.rentLogs || []).forEach(r => (r.entries || []).forEach(e => { if (e.date && !parseDay(e.date)) badDates++; }));
    if (badDates) warns.push(tr(`Некорректных дат в журналах обходов: ${badDates}`, `Obxod jurnallarida noto‘g‘ri sanalar: ${badDates}`.replace(/‘/g, "'")));
    else oks.push(tr("Даты журналов обходов корректны", "Obxod jurnallari sanalari töğri"));
    ["telegramPosts", "tasks", "chats", "auditLog", "calendarEvents", "trash"].forEach(k => { if (obj[k] !== undefined && !Array.isArray(obj[k])) warns.push(tr(`Поле «${k}» не массив`, `«${k}» maydoni massiv emas`.replace(/«|»/g, ""))); });
    oks.push(tr(`Объём: студентов ${obj.students.length}, сотрудников ${(obj.users || []).length}, дневников ${(obj.monitoring || []).length + (obj.dormLogs || []).length + (obj.rentLogs || []).length}`, `Hajm: talabalar ${obj.students.length}, xodimlar ${(obj.users || []).length}, kundaliklar ${(obj.monitoring || []).length + (obj.dormLogs || []).length + (obj.rentLogs || []).length}`));
    const score = Math.max(5, Math.min(100, 100 - errors.length * 25 - warns.length * 6));
    return { errors, warns, oks, score };
  }

  function sandboxStats(obj) {
    const students = Array.isArray(obj.students) ? obj.students : [];
    const dorm = students.filter(s => s.housingType === "dorm").length;
    const rent = students.filter(s => s.housingType === "rent").length;
    const mon = (obj.monitoring || []).filter(m => m.status === "active").length;
    return { students: students.length, dorm, rent, mon, users: (obj.users || []).length, posts: (obj.telegramPosts || []).length };
  }

  function renderTrustSection(body) {
    if (!body || body.querySelector("#tpbSection")) return;
    const sec = document.createElement("div");
    sec.id = "tpbSection";
    sec.className = "tpb-section";
    sec.innerHTML = `
      <div class="tpb-title">${TP_IC.shield}<span>${tr("Проверка целостности и песочница", "Yaxlitlik tekşiruvi va sandbox")}</span></div>
      <div class="tpb-sub">${tr("Проверьте бэкап-файл перед восстановлением и отрепетируйте восстановление в изолированной песочнице — живая база не затрагивается.", "Tiklashdan oldin zaxira faylini tekşiring va uni alohida sandboxda sinab köring — jonli baza özgarmaydi.")}</div>
      <div class="tpb-actions">
        <button type="button" class="btn-export" id="tpbCheckBtn">${TP_IC.shield}<span>${tr("Проверить файл бэкапа", "Zaxira faylini tekşiriş")}</span></button>
        <input type="file" id="tpbFile" accept=".json,application/json" style="display:none" />
        <button type="button" class="btn-export" id="tpbSandboxBtn">${TP_IC.flask}<span>${tr("Песочница: загрузить в изолят", "Sandbox: alohida yuklash")}</span></button>
      </div>
      <div id="tpbReport"></div>
      <div id="tpbSandboxBox"></div>
    `;
    body.appendChild(sec);
    const file = sec.querySelector("#tpbFile");
    sec.querySelector("#tpbCheckBtn").onclick = () => file.click();
    file.onchange = () => {
      const f = file.files && file.files[0];
      if (!f) return;
      const rd = new FileReader();
      rd.onload = () => {
        let obj = null;
        try { obj = JSON.parse(String(rd.result)); } catch (_) {}
        paintReport(obj, f.name);
      };
      rd.readAsText(f);
    };
    sec.querySelector("#tpbSandboxBtn").onclick = () => file.click();
    file.addEventListener("change", () => {
      const f = file.files && file.files[0];
      if (!f || !file.dataset.mode) return;
    });
    sec.querySelector("#tpbSandboxBtn").onclick = () => { file.dataset.mode = "sandbox"; file.click(); };
    sec.querySelector("#tpbCheckBtn").onclick = () => { delete file.dataset.mode; file.click(); };
    file.onchange = () => {
      const f = file.files && file.files[0];
      if (!f) return;
      const rd = new FileReader();
      rd.onload = () => {
        let obj = null;
        try { obj = JSON.parse(String(rd.result)); } catch (_) {}
        paintReport(obj, f.name);
        if (file.dataset.mode === "sandbox") loadSandbox(obj, f.name);
      };
      rd.readAsText(f);
    };
  }

  function paintReport(obj, fname) {
    const box = document.getElementById("tpbReport");
    if (!box) return;
    const rep = validateBackupObject(obj);
    const verdict = rep.score >= 85 ? "ok" : rep.score >= 60 ? "warn" : "bad";
    const verdictTxt = verdict === "ok" ? tr("Целостность подтверждена", "Yaxlitlik tasdiqlandi") : verdict === "warn" ? tr("Есть предупреждения", "Ogohlantirishlar bor") : tr("Файл повреждён", "Fayl shikastlangan");
    const R = 30, C = 2 * Math.PI * R;
    box.innerHTML = `
      <div class="tpb-score-row">
        <div class="tpb-ring">
          <svg width="74" height="74" viewBox="0 0 74 74">
            <circle cx="37" cy="37" r="${R}" fill="none" stroke="var(--border)" stroke-width="6"></circle>
            <circle cx="37" cy="37" r="${R}" fill="none" stroke="${verdict === "ok" ? "#10b981" : verdict === "warn" ? "#f59e0b" : "#ef4444"}" stroke-width="6" stroke-linecap="round"
              stroke-dasharray="${C.toFixed(1)}" stroke-dashoffset="${(C * (1 - rep.score / 100)).toFixed(1)}"></circle>
          </svg>
          <span class="tpb-ring-val">${rep.score}</span>
        </div>
        <div style="min-width:0;">
          <span class="tpb-verdict ${verdict}">${verdictTxt}</span>
          <div class="st-meta" style="margin-top:6px;">${esc(fname || "")}</div>
        </div>
      </div>
      <div class="tpb-list tp-scroll">
        ${rep.errors.map(e => `<div class="tpb-item err">⛔ ${esc(e)}</div>`).join("")}
        ${rep.warns.map(w => `<div class="tpb-item warn">⚠️ ${esc(w)}</div>`).join("")}
        ${rep.oks.map(o => `<div class="tpb-item ok">✅ ${esc(o)}</div>`).join("")}
      </div>
    `;
    sound(verdict === "bad" ? "error" : "complete");
  }

  function loadSandbox(obj, fname) {
    const box = document.getElementById("tpbSandboxBox");
    if (!box) return;
    if (!obj || typeof obj !== "object") { box.innerHTML = `<div class="tpb-item err">${tr("Песочница: файл не читается", "Sandbox: fayl o‘qilmaydi".replace(/‘/g, "'"))}</div>`; return; }
    _sb.obj = deepClone(obj);
    const live = sandboxStats(getState());
    const sb = sandboxStats(_sb.obj);
    const cell = (lbl, a, b) => `<div class="tpb-diff-cell"><span style="color:var(--text-muted);font-size:11px;font-weight:700;">${esc(lbl)}</span><b>${b} <span style="font-size:11px;color:${b === a ? "var(--text-muted)" : b > a ? "#059669" : "#dc2626"}">(${b === a ? "=" : b > a ? "+" + (b - a) : b - a})</span></b><span style="font-size:10.5px;color:var(--text-muted);">${tr("сейчас", "hozir")}: ${a}</span></div>`;
    box.innerHTML = `
      <div class="tpb-sandbox">
        <div class="tpb-sandbox-title">${TP_IC.flask}<span>${tr("Песочница активна", "Sandbox faol")} • ${esc(fname || "")}</span></div>
        <div class="st-meta" style="margin-bottom:9px;">${tr("Данные загружены в изолированную копию памяти. Живая база не изменена. Сравнение с текущим состоянием:", "Ma’lumotlar alohida xotira nusxasiga yuklandi. Jonli baza özgarmadi. Joriy holat bilan taqqoslash:")}</div>
        <div class="tpb-diff-grid">
          ${cell(tr("Студенты", "Talabalar"), live.students, sb.students)}
          ${cell(tr("ТТЖ", "TTJ"), live.dorm, sb.dorm)}
          ${cell(tr("Ижара", "Ijara"), live.rent, sb.rent)}
          ${cell(tr("Мониторинг", "Monitoring"), live.mon, sb.mon)}
          ${cell(tr("Посты", "Postlar"), live.posts, sb.posts)}
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:11px;">
          <button type="button" class="btn-orange sm" id="tpbApplySb">${tr("Применить к текущей сессии", "Joriy sessiyaga qöllash")}</button>
          <button type="button" class="btn-export sm" id="tpbDropSb">${tr("Закрыть песочницу", "Sandboxni yopish")}</button>
        </div>
      </div>
    `;
    box.querySelector("#tpbDropSb").onclick = () => { _sb.obj = null; box.innerHTML = ""; toast(tr("Песочница закрыта, живая база не тронута", "Sandbox yopildi, jonli baza tegilmadi")); };
    box.querySelector("#tpbApplySb").onclick = () => {
      if (!_sb.obj) return;
      const st = getState();
      Object.keys(_sb.obj).forEach(k => { st[k] = deepClone(_sb.obj[k]); });
      saveStateSafe();
      try { if (typeof logAuditAction === "function") logAuditAction("student_edit", "Sandbox", tr("Восстановление из песочницы", "Sandboxdan tiklash"), {}); } catch (_) {}
      if (typeof renderAllViews === "function") renderAllViews();
      _sb.obj = null; box.innerHTML = "";
      sound("save");
      toast(tr("Данные песочницы применены к текущей сессии", "Sandbox ma’lumotlari joriy sessiyaga qöllandi"));
    };
    sound("tap");
  }

  function injectTrustSectionIntoBackupHub() {
    const modal = document.getElementById("opsBackupHubModal");
    if (!modal || modal.classList.contains("hidden")) return;
    renderTrustSection(modal.querySelector(".modal-body"));
  }

  // ---------- 6. ХУКИ И ИНИЦИАЛИЗАЦИЯ ----------
  function wrapFn(name, after) {
    const orig = window[name];
    if (typeof orig !== "function" || orig.__tpWrapped) return;
    const w = function () {
      const res = orig.apply(this, arguments);
      try { after(); } catch (_) {}
      return res;
    };
    w.__tpWrapped = true;
    window[name] = w;
  }

  wrapFn("renderBackupHubModalBody", injectTrustSectionIntoBackupHub);
  wrapFn("openBackupSyncHubModal", () => setTimeout(injectTrustSectionIntoBackupHub, 60));
  wrapFn("renderAllViews", () => { installZen(); setTimeout(injectMergeButtonsIntoAuditor, 80); });
  wrapFn("setLanguage", () => { if (_merge.open) renderMergeModal(); if (_tm.open) { renderTimePresets(); renderTimeBody(); } });

  const origDupRender = window.renderDuplicateAuditorBody || window.renderDupAuditorBody;
  if (typeof origDupRender === "function" && !origDupRender.__tpWrapped) {
    const w = function () { const r = origDupRender.apply(this, arguments); setTimeout(injectMergeButtonsIntoAuditor, 40); return r; };
    w.__tpWrapped = true;
    if (window.renderDuplicateAuditorBody) window.renderDuplicateAuditorBody = w; else window.renderDupAuditorBody = w;
  }
  window.setDupAuditorFilterSafe = window.setDupAuditorFilter;
  if (typeof window.setDupAuditorFilter === "function" && !window.setDupAuditorFilter.__tpWrapped) {
    const o = window.setDupAuditorFilter;
    const w = function () { const r = o.apply(this, arguments); setTimeout(injectMergeButtonsIntoAuditor, 40); return r; };
    w.__tpWrapped = true;
    window.setDupAuditorFilter = w;
  }

  if (typeof MutationObserver !== "undefined") {
    let t = null;
    const obs = new MutationObserver(() => {
      if (t) return;
      t = setTimeout(() => {
        t = null;
        injectMergeButtonsIntoAuditor();
        injectTrustSectionIntoBackupHub();
        installZen();
      }, 180);
    });
    obs.observe(document.body, { childList: true, subtree: true });
  }

  // Команды палитры
  const origGS = window.renderGlobalSearchResults;
  if (typeof origGS === "function" && !origGS.__tpWrapped) {
    const w = function (q) {
      const s = String(q || "").trim().toLowerCase();
      const box = document.getElementById("globalSearchResults");
      if (box && (s.startsWith("/время") || s.startsWith("/time") || s.startsWith("/vaqt") || s.startsWith("/слияние") || s.startsWith("/merge") || s.startsWith("/zen") || s.startsWith("/дзен"))) {
        let html = "";
        if (s.startsWith("/слияние") || s.startsWith("/merge")) {
          html = `<div class="gs-group-title">${tr("Слияние дублей", "Dublikatlarni birlashtirish")}</div>
            <div class="gs-item" onclick="closeModal('globalSearchModal'); if (typeof openDuplicateAuditorModal==='function') openDuplicateAuditorModal();">
              <div><div class="gs-item-title">${tr("Открыть аудитор дублей", "Dublikatlar auditorini oçiş")}</div>
              <div class="gs-item-sub">${tr("Пары ПИНФЛ/телефон/HEMIS + мастер слияния", "JShShIR/telefon/HEMIS juftlari + birlashtirish ustasi")}</div></div>
              <span class="badge-pill">Admin</span></div>`;
        } else if (s.startsWith("/zen") || s.startsWith("/дзен")) {
          html = `<div class="gs-group-title">Zen</div>
            <div class="gs-item" onclick="closeModal('globalSearchModal');">
              <div><div class="gs-item-title">${tr("Zen-режим: двойной клик по заголовку виджета", "Zen rejimi: vidjet sarlavhasiga ikki marta bosing")}</div>
              <div class="gs-item-sub">${tr("Остальное уходит в мягкий blur, Esc — выход", "Qolgani yumşoq blur ga ketadi, Esc — chiqish")}</div></div>
              <span class="badge-pill">UX</span></div>`;
        } else {
          html = `<div class="gs-group-title">${tr("Машина времени", "Vaqt mashinasi")}</div>
            <div class="gs-item" onclick="closeModal('globalSearchModal'); window.openTimeMachine();">
              <div><div class="gs-item-title">${tr("Открыть машину времени базы", "Baza vaqt mashinasini oçiş")}</div>
              <div class="gs-item-sub">${tr("Контингент, жильё, риски и KPI на дату", "Sana böyiça kontingent, turar joy, xavflar va KPI")}</div></div>
              <span class="badge-pill">${tr("Динамика", "Dinamika")}</span></div>`;
        }
        box.innerHTML = html;
        return;
      }
      return origGS.apply(this, arguments);
    };
    w.__tpWrapped = true;
    window.renderGlobalSearchResults = w;
  }

  ensureTrustStyles();
  installZen();
  if (getMe()) { installZen(); injectTrustSectionIntoBackupHub(); }
})();
