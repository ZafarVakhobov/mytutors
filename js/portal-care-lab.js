// ==================== MYTUTORS CARE LAB (js/portal-care-lab.js) ====================
// Подключается в index.html после всех существующих модулей (последним скриптом).
// 1. Пульс заботы студента (тепловая карта года)  2. Пульс групп на дашборде
// 3. Лента учебного года с фазами и действиями    4. Голосовой набор заметок + deep-link ?st=
(function initCareLab() {
  if (window.__careLabLoaded) return;
  window.__careLabLoaded = true;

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
  function scopedStudents() {
    try { if (typeof getRoleScopedStudents === "function") return getRoleScopedStudents() || []; } catch (_) {}
    const st = getState(); return Array.isArray(st.students) ? st.students : [];
  }
  function allStudents() { const st = getState(); return Array.isArray(st.students) ? st.students : []; }
  function toast(msg, opts) { try { if (typeof showToast === "function") showToast(msg, opts); } catch (_) {} }
  function sound(kind) { try { if (window.portalUiSounds) window.portalUiSounds.play(kind || "tap"); } catch (_) {} }
  function dayMs() { return 86400000; }
  function isoOf(d) {
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }
  function parseDay(s) {
    const m = String(s || "").match(/^(\d{4})-(\d{2})-(\d{2})/);
    if (!m) return null;
    const d = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]), 12, 0, 0);
    return isNaN(d.getTime()) ? null : d;
  }
  function mondayOf(d) {
    const x = new Date(d.getFullYear(), d.getMonth(), d.getDate(), 12);
    const wd = (x.getDay() + 6) % 7;
    x.setDate(x.getDate() - wd);
    return x;
  }
  function daysBetween(a, b) { return Math.round((b.getTime() - a.getTime()) / dayMs()); }

  const KIND_META = {
    monitoring: { ru: "Мониторинг", oz: "Monitoring", tab: "monitoring", color: "#ff6b3d" },
    parents:    { ru: "Родители", oz: "Ota-onalar", tab: "parents", color: "#10b981" },
    dorm:       { ru: "Обход ТТЖ", oz: "TTJ obxodi", tab: "dorm", color: "#2563eb" },
    rent:       { ru: "Обход аренды", oz: "Ijara obxodi", tab: "rent", color: "#059669" },
    psych:      { ru: "Психолог", oz: "Psixolog", tab: "psych", color: "#0d9488" },
    preventive: { ru: "Инспектор", oz: "Inspektor", tab: "preventive", color: "#d97706" },
    sport:      { ru: "Спорт-клуб", oz: "Sport klubi", tab: "sport", color: "#0284c7" },
    dorm_pedagogue: { ru: "Педагог ТТЖ", oz: "TTJ pedagogi", tab: "dorm_pedagogue", color: "#7c3aed" },
    womens_council: { ru: "Женсовет", oz: "Xotin-qizlar", tab: "womens_council", color: "#db2777" }
  };
  function kindLabel(k) { const m = KIND_META[k]; return m ? tr(m.ru, m.oz) : k; }

  // Единый обход всех «касаний» студента во всех дневниках (один проход по базе)
  function walkTouches(cb) {
    const st = getState();
    const push = (sid, date, kind, recId) => {
      const d = parseDay(date);
      if (!sid || !d) return;
      cb(String(sid), d, kind, recId || "");
    };
    (st.monitoring || []).forEach(m => (m.entries || []).forEach(e => push(m.studentId, e.date, "monitoring", m.id)));
    (st.psychLogs || []).forEach(r => (r.entries || []).forEach(e => push(r.studentId, e.date, "psych", r.id)));
    (st.preventiveLogs || []).forEach(r => (r.entries || []).forEach(e => push(r.studentId, e.date, "preventive", r.id)));
    (st.parentMeetings || []).forEach(pm => {
      const ents = (typeof getParentMeetingEntries === "function") ? getParentMeetingEntries(pm) : (pm.entries || [pm]);
      ents.forEach(e => push(pm.studentId, e.date, "parents", pm.id));
    });
    (st.dormLogs || []).forEach(d => {
      const ents = (typeof getDormLogEntries === "function") ? getDormLogEntries(d) : (d.entries || [d]);
      ents.forEach(e => {
        const ids = (Array.isArray(e.targetStudentIds) && e.targetStudentIds.length)
          ? e.targetStudentIds
          : (d.residents || []).map(r => r && r.id).filter(Boolean);
        ids.forEach(sid => push(sid, e.date, "dorm", d.id));
      });
    });
    (st.rentLogs || []).forEach(r => {
      const ents = (typeof getRentLogEntries === "function") ? getRentLogEntries(r) : (r.entries || [r]);
      ents.forEach(e => {
        const ids = (Array.isArray(e.targetStudentIds) && e.targetStudentIds.length)
          ? e.targetStudentIds
          : ((r.studentIds && r.studentIds.length) ? r.studentIds : (r.residents || []).map(x => x && x.id).filter(Boolean));
        ids.forEach(sid => push(sid, e.date, "rent", r.id));
      });
    });
    [["sportLogs", "sport"], ["dormPedagogueLogs", "dorm_pedagogue"], ["womensCouncilLogs", "womens_council"]].forEach(([key, kind]) => {
      (st[key] || []).forEach(rec => {
        const ids = (Array.isArray(rec.studentIds) && rec.studentIds.length) ? rec.studentIds : (rec.studentId ? [rec.studentId] : []);
        (rec.entries || []).forEach(e => ids.forEach(sid => push(sid, e.date, kind, rec.id)));
      });
    });
  }

  function buildTouchIndex() {
    const now = new Date();
    const cutoff14 = now.getTime() - 14 * dayMs();
    const idx = new Map();
    walkTouches((sid, d, kind) => {
      let rec = idx.get(sid);
      if (!rec) { rec = { last: 0, total: 0, count14: 0, weeks: new Map() }; idx.set(sid, rec); }
      const ts = d.getTime();
      if (ts > rec.last) rec.last = ts;
      rec.total++;
      if (ts >= cutoff14) rec.count14++;
      const wk = isoOf(mondayOf(d));
      rec.weeks.set(wk, (rec.weeks.get(wk) || 0) + 1);
    });
    return idx;
  }

  // ---------- 1. СТИЛИ ----------
  function ensureCareLabStyles() {
    if (document.getElementById("careLabStyles")) return;
    const st = document.createElement("style");
    st.id = "careLabStyles";
    st.textContent = `
      .cl-scroll::-webkit-scrollbar{height:8px;width:8px}
      .cl-scroll::-webkit-scrollbar-track{background:var(--surface-alt);border-radius:99px}
      .cl-scroll::-webkit-scrollbar-thumb{background:rgba(16,185,129,.45);border-radius:99px}
      .cl-scroll::-webkit-scrollbar-thumb:hover{background:rgba(16,185,129,.75)}
      .cl-scroll{scrollbar-width:thin;scrollbar-color:rgba(16,185,129,.5) var(--surface-alt)}
      /* ===== Лента учебного года ===== */
      .cl-ribbon{position:relative;margin:0 0 16px;padding:14px 16px 12px;border-radius:18px;background:var(--surface);border:1px solid var(--border);overflow:hidden}
      .cl-ribbon::before{content:"";position:absolute;inset:0;background:radial-gradient(60% 120% at 12% 0%,rgba(245,158,11,.08),transparent 60%),radial-gradient(50% 120% at 88% 100%,rgba(219,39,119,.07),transparent 60%);pointer-events:none}
      .cl-ribbon-head{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:10px;position:relative}
      .cl-ribbon-title{font-size:13.5px;font-weight:800;color:var(--text);display:inline-flex;align-items:center;gap:7px}
      .cl-ribbon-count{display:inline-flex;align-items:center;gap:6px;height:26px;padding:0 11px;border-radius:999px;font-size:11.5px;font-weight:800;background:rgba(var(--accent-rgb,255,107,61),.12);border:1px solid rgba(var(--accent-rgb,255,107,61),.3);color:var(--accent,#ff6b3d)}
      .cl-ribbon-track{position:relative;display:flex;height:34px;border-radius:11px;overflow:hidden;border:1px solid var(--border)}
      .cl-phase{position:relative;display:flex;align-items:center;justify-content:center;gap:5px;border:none;cursor:pointer;font-family:inherit;font-size:10.5px;font-weight:800;color:#fff;letter-spacing:.02em;padding:0 4px;overflow:hidden;white-space:nowrap;transition:filter .15s ease}
      .cl-phase:hover{filter:brightness(1.12)}
      .cl-phase.active{box-shadow:inset 0 0 0 2px rgba(255,255,255,.85)}
      .cl-phase span{overflow:hidden;text-overflow:ellipsis}
      .cl-marker{position:absolute;top:-5px;bottom:-5px;width:3px;border-radius:3px;background:var(--text);transform:translateX(-50%);z-index:3;pointer-events:none}
      .cl-marker::after{content:"";position:absolute;top:-4px;left:50%;transform:translateX(-50%);width:9px;height:9px;border-radius:50%;background:var(--accent,#ff6b3d);box-shadow:0 0 0 3px rgba(var(--accent-rgb,255,107,61),.3);animation:clPulse 1.8s ease-in-out infinite}
      @keyframes clPulse{0%,100%{box-shadow:0 0 0 3px rgba(var(--accent-rgb,255,107,61),.3)}50%{box-shadow:0 0 0 7px rgba(var(--accent-rgb,255,107,61),.08)}}
      .cl-ribbon-panel{margin-top:11px;padding:11px 13px;border-radius:13px;background:var(--surface-alt);border:1px solid var(--border);display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;position:relative}
      .cl-panel-copy{font-size:12px;color:var(--text-muted);line-height:1.45;flex:1 1 240px}
      .cl-panel-copy strong{color:var(--text)}
      .cl-panel-actions{display:flex;gap:6px;flex-wrap:wrap}
      @media (max-width:760px){.cl-phase span{display:none}.cl-ribbon-track{height:26px}}
      /* ===== Пульс групп ===== */
      .cl-gp-row{display:flex;align-items:center;gap:10px;padding:8px 10px;border-radius:12px;background:var(--surface-alt);border:1px solid var(--border);cursor:pointer;transition:border-color .15s ease,transform .14s ease}
      .cl-gp-row:hover{border-color:var(--accent,#ff6b3d);transform:translateY(-1px)}
      .cl-gp-name{font-size:12.5px;font-weight:800;color:var(--text);min-width:74px}
      .cl-gp-heat{display:flex;gap:2px;flex:1;min-width:0}
      .cl-gp-cell{width:100%;max-width:14px;height:14px;border-radius:4px;background:var(--surface);border:1px solid var(--border)}
      .cl-gp-meta{font-size:11px;font-weight:700;color:var(--text-muted);white-space:nowrap}
      .cl-gp-meta.warn{color:#d97706}
      /* ===== Тепловая карта студента ===== */
      #carePulseModal .modal-box{max-width:900px;width:min(96vw,900px)}
      .cl-pulse-stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin-bottom:14px}
      @media (max-width:680px){.cl-pulse-stats{grid-template-columns:repeat(2,1fr)}}
      .cl-stat{padding:10px 12px;border-radius:13px;background:var(--surface-alt);border:1px solid var(--border)}
      .cl-stat-val{font-size:19px;font-weight:800;color:var(--text);line-height:1.15}
      .cl-stat-lbl{font-size:10.5px;font-weight:700;text-transform:uppercase;letter-spacing:.04em;color:var(--text-muted);margin-top:3px}
      .cl-heat-wrap{overflow-x:auto;padding:6px 2px 10px}
      .cl-heat-months{display:flex;gap:3px;margin-left:30px;margin-bottom:4px}
      .cl-heat-months span{width:13px;flex:0 0 13px;font-size:9.5px;font-weight:700;color:var(--text-muted);overflow:visible;white-space:nowrap}
      .cl-heat-body{display:flex;gap:6px}
      .cl-heat-days{display:grid;grid-template-rows:repeat(7,13px);gap:3px;width:24px;flex:0 0 24px}
      .cl-heat-days span{font-size:9px;font-weight:700;color:var(--text-muted);line-height:13px}
      .cl-heat{display:grid;grid-auto-flow:column;grid-template-rows:repeat(7,13px);gap:3px}
      .cl-cell{width:13px;height:13px;border-radius:3.5px;background:var(--surface-alt);border:1px solid var(--border)}
      .cl-cell.l1{background:rgba(16,185,129,.28);border-color:rgba(16,185,129,.3)}
      .cl-cell.l2{background:rgba(16,185,129,.5);border-color:rgba(16,185,129,.5)}
      .cl-cell.l3{background:rgba(16,185,129,.75);border-color:rgba(16,185,129,.75)}
      .cl-cell.l4{background:#059669;border-color:#059669}
      .cl-cell.today{box-shadow:0 0 0 2px var(--accent,#ff6b3d)}
      .cl-legend{display:flex;align-items:center;gap:5px;justify-content:flex-end;font-size:10.5px;color:var(--text-muted);margin-top:6px}
      .cl-legend .cl-cell{width:11px;height:11px}
      .cl-touch-row{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:7px 10px;border-radius:10px;background:var(--surface-alt);border:1px solid var(--border);font-size:12px}
      .cl-touch-dot{width:8px;height:8px;border-radius:50%;flex-shrink:0}
      /* ===== Микрофон диктовки ===== */
      .cl-mic-wrap{position:relative;display:block}
      .cl-mic-wrap textarea{padding-right:46px !important}
      .cl-mic-btn{position:absolute;right:8px;bottom:8px;width:30px;height:30px;border-radius:50%;border:1px solid var(--border);background:var(--surface);color:var(--text-muted);display:inline-flex;align-items:center;justify-content:center;cursor:pointer;z-index:4;transition:all .15s ease}
      .cl-mic-btn:hover{border-color:#ef4444;color:#ef4444}
      .cl-mic-btn.rec{background:#ef4444;border-color:#ef4444;color:#fff;animation:clMicPulse 1.2s ease-in-out infinite}
      @keyframes clMicPulse{0%,100%{box-shadow:0 0 0 0 rgba(239,68,68,.45)}50%{box-shadow:0 0 0 7px rgba(239,68,68,0)}}
      .cl-dict-chip{position:absolute;right:44px;bottom:10px;max-width:60%;padding:4px 9px;border-radius:999px;background:rgba(239,68,68,.12);border:1px solid rgba(239,68,68,.35);color:#dc2626;font-size:11px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;z-index:4;pointer-events:none}
      body.dark .cl-dict-chip{color:#fca5a5}
      @media (prefers-reduced-motion:reduce){.cl-marker::after,.cl-mic-btn.rec{animation:none}}
    `;
    document.head.appendChild(st);
  }

  // ---------- 2. ПУЛЬС ЗАБОТЫ СТУДЕНТА ----------
  let _pulseStudentId = "";
  function collectStudentTouches(sid) {
    const days = new Map();
    const list = [];
    walkTouches((id, d, kind, recId) => {
      if (id !== sid) return;
      const iso = isoOf(d);
      days.set(iso, (days.get(iso) || 0) + 1);
      list.push({ iso, ts: d.getTime(), kind, recId });
    });
    list.sort((a, b) => b.ts - a.ts);
    return { days, list };
  }
  function heatLevel(n) { return n >= 4 ? 4 : n >= 3 ? 3 : n >= 2 ? 2 : n >= 1 ? 1 : 0; }

  window.openCarePulseModal = function (studentId) {
    const sid = studentId || document.getElementById("editStudentId")?.value || "";
    const st = allStudents().find(s => s && s.id === sid);
    if (!st) { toast(tr("Сначала откройте карточку студента", "Avval talaba kartasini oçing")); return; }
    _pulseStudentId = sid;
    ensureCareLabStyles();
    let modal = document.getElementById("carePulseModal");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "carePulseModal";
      modal.className = "modal-backdrop hidden";
      modal.style.zIndex = "1650";
      modal.addEventListener("click", e => { if (e.target === modal) modal.classList.add("hidden"); });
      document.body.appendChild(modal);
      document.addEventListener("keydown", e => { if (e.key === "Escape" && !modal.classList.contains("hidden")) modal.classList.add("hidden"); });
    }
    renderCarePulseBody(modal, st);
    modal.classList.remove("hidden");
    sound("tap");
  };

  function renderCarePulseBody(modal, st) {
    const { days, list } = collectStudentTouches(st.id);
    const today = new Date(); today.setHours(12, 0, 0, 0);
    const start = mondayOf(new Date(today.getTime() - 364 * dayMs()));
    const weeks = [];
    const cur = new Date(start);
    while (cur.getTime() <= today.getTime()) { weeks.push(new Date(cur)); cur.setDate(cur.getDate() + 7); }
    const todayIso = isoOf(today);
    const monthNames = isOz()
      ? ["Yan", "Fev", "Mar", "Apr", "May", "Iyn", "Iyl", "Avg", "Sen", "Okt", "Noy", "Dek"]
      : ["Янв", "Фев", "Мар", "Апр", "Май", "Июн", "Июл", "Авг", "Сен", "Окт", "Ноя", "Дек"];
    let prevMonth = -1;
    const monthsHtml = weeks.map(w => {
      const m = w.getMonth();
      const lbl = (m !== prevMonth) ? monthNames[m] : "";
      prevMonth = m;
      return `<span>${lbl}</span>`;
    }).join("");
    let cellsHtml = "";
    weeks.forEach(w => {
      for (let r = 0; r < 7; r++) {
        const d = new Date(w); d.setDate(d.getDate() + r);
        if (d.getTime() > today.getTime()) { cellsHtml += `<span class="cl-cell" style="visibility:hidden"></span>`; continue; }
        const iso = isoOf(d);
        const n = days.get(iso) || 0;
        const lv = heatLevel(n);
        cellsHtml += `<span class="cl-cell ${lv ? "l" + lv : ""} ${iso === todayIso ? "today" : ""}" title="${iso}: ${n} ${tr("касаний", "ta’sir")}"></span>`;
      }
    });
    const sortedDays = [...days.keys()].sort();
    let recordSilence = 0;
    for (let i = 1; i < sortedDays.length; i++) {
      const gap = daysBetween(parseDay(sortedDays[i - 1]), parseDay(sortedDays[i]));
      if (gap > recordSilence) recordSilence = gap;
    }
    const lastTs = list.length ? list[0].ts : 0;
    const lastDays = lastTs ? daysBetween(new Date(lastTs), today) : null;
    if (lastDays !== null && lastDays > recordSilence) recordSilence = lastDays;
    let streak = 0;
    const wk = mondayOf(today);
    for (;;) {
      const key = isoOf(wk);
      let has = false;
      for (let r = 0; r < 7; r++) { const d = new Date(wk); d.setDate(d.getDate() + r); if (days.has(isoOf(d))) { has = true; break; } }
      if (!has) break;
      streak++; wk.setDate(wk.getDate() - 7);
      if (streak > 60) break;
    }
    const recentHtml = list.slice(0, 6).map(t => {
      const meta = KIND_META[t.kind] || { color: "#64748b", tab: "" };
      return `<div class="cl-touch-row">
        <span style="display:inline-flex;align-items:center;gap:7px;min-width:0;">
          <span class="cl-touch-dot" style="background:${meta.color}"></span>
          <strong>${esc(t.iso)}</strong><span style="color:var(--text-muted)">${esc(kindLabel(t.kind))}</span>
        </span>
        ${t.recId ? `<button type="button" class="btn-export sm" style="height:26px;padding:0 9px;font-size:11px;" onclick="closeModal('carePulseModal'); jumpToDiaryRecord('${meta.tab}', '${esc(t.recId)}')">${tr("Открыть", "Oçiş")}</button>` : ""}
      </div>`;
    }).join("") || `<div class="st-meta">${tr("Касаний пока нет — начните с первой беседы или обхода.", "Hozirça ta’sirlar yöq — birinçi suhbat yoki obxoddan boşlang.")}</div>`;

    modal.innerHTML = `
      <div class="modal-box" onclick="event.stopPropagation()">
        <div class="modal-head">
          <div>
            <h3 class="modal-title">${tr("Пульс заботы", "Ğamxo‘rlik pulsi")}: ${esc(st.name)}</h3>
            <div class="st-meta">${esc(st.group || "—")} • ${tr("год касаний: дневники, беседы, обходы", "yillik ta’sirlar: kundaliklar, suhbatlar, obxodlar")}</div>
          </div>
          <button type="button" class="icon-circle-btn sm" onclick="closeModal('carePulseModal')">×</button>
        </div>
        <div class="modal-body">
          <div class="cl-pulse-stats">
            <div class="cl-stat"><div class="cl-stat-val">${list.length}</div><div class="cl-stat-lbl">${tr("Касаний за год", "Yillik ta’sirlar")}</div></div>
            <div class="cl-stat"><div class="cl-stat-val" style="color:${lastDays === null || lastDays > 14 ? "#d97706" : "#059669"}">${lastDays === null ? "—" : lastDays}</div><div class="cl-stat-lbl">${tr("Дней с последнего", "Oxirgidan kun")}</div></div>
            <div class="cl-stat"><div class="cl-stat-val" style="color:${recordSilence > 30 ? "#dc2626" : "var(--text)"}">${recordSilence}</div><div class="cl-stat-lbl">${tr("Рекорд тишины, дн.", "Sukunat rekordi, kun")}</div></div>
            <div class="cl-stat"><div class="cl-stat-val" style="color:#059669">${streak}</div><div class="cl-stat-lbl">${tr("Недель подряд", "Ketma-ket hafta")}</div></div>
          </div>
          <div class="cl-heat-wrap cl-scroll">
            <div class="cl-heat-months">${monthsHtml}</div>
            <div class="cl-heat-body">
              <div class="cl-heat-days"><span>${tr("Пн", "Du")}</span><span></span><span>${tr("Ср", "Ço")}</span><span></span><span>${tr("Пт", "Ju")}</span><span></span><span>${tr("Вс", "Ya")}</span></div>
              <div class="cl-heat">${cellsHtml}</div>
            </div>
            <div class="cl-legend"><span>${tr("реже", "kamroq")}</span><span class="cl-cell"></span><span class="cl-cell l1"></span><span class="cl-cell l2"></span><span class="cl-cell l3"></span><span class="cl-cell l4"></span><span>${tr("чаще", "köproq")}</span></div>
          </div>
          <div class="form-label" style="margin-top:12px;">${tr("Последние касания", "Oxirgi ta’sirlar")}</div>
          <div style="display:flex;flex-direction:column;gap:6px;">${recentHtml}</div>
        </div>
        <div class="modal-foot" style="justify-content:space-between;flex-wrap:wrap;gap:8px;">
          <button type="button" class="btn-export" onclick="closeModal('carePulseModal')">${tr("Закрыть", "Yopiş")}</button>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="btn-export" onclick="copyCarePulseLink('${esc(st.id)}')">${tr("Ссылка на карту", "Karta havolasi")}</button>
            <button type="button" class="btn-orange" onclick="exportCarePulsePng('${esc(st.id)}')">PNG</button>
          </div>
        </div>
      </div>`;
  }

  window.copyCarePulseLink = function (sid) {
    const url = `${location.origin}${location.pathname}?st=${encodeURIComponent(sid)}`;
    if (navigator.clipboard) navigator.clipboard.writeText(url).catch(() => {});
    toast(tr("Ссылка на карточку скопирована", "Karta havolasi nusxalandi"));
  };

  window.exportCarePulsePng = function (sid) {
    const st = allStudents().find(s => s.id === sid);
    if (!st) return;
    const { days, list } = collectStudentTouches(sid);
    const today = new Date(); today.setHours(12, 0, 0, 0);
    const start = mondayOf(new Date(today.getTime() - 364 * dayMs()));
    const weeks = []; const cur = new Date(start);
    while (cur.getTime() <= today.getTime()) { weeks.push(new Date(cur)); cur.setDate(cur.getDate() + 7); }
    const cell = 15, gap = 3, left = 46, top = 64;
    const W = left + weeks.length * (cell + gap) + 24, H = top + 7 * (cell + gap) + 56;
    const c = document.createElement("canvas"); c.width = W; c.height = H;
    const ctx = c.getContext("2d");
    ctx.fillStyle = "#ffffff"; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = "#0f172a"; ctx.font = "800 20px system-ui, sans-serif";
    ctx.fillText(`${tr("Пульс заботы", "Ğamxo‘rlik pulsi")}: ${st.name} (${st.group || ""})`, 24, 32);
    ctx.fillStyle = "#64748b"; ctx.font = "600 12px system-ui, sans-serif";
    ctx.fillText(`${tr("Касаний за год", "Yillik ta’sirlar")}: ${list.length} • mytutors.uz • ${isoOf(today)}`, 24, 50);
    const ramp = ["#eef2f5", "rgba(16,185,129,.3)", "rgba(16,185,129,.52)", "rgba(16,185,129,.76)", "#059669"];
    weeks.forEach((w, wi) => {
      for (let r = 0; r < 7; r++) {
        const d = new Date(w); d.setDate(d.getDate() + r);
        if (d.getTime() > today.getTime()) continue;
        ctx.fillStyle = ramp[heatLevel(days.get(isoOf(d)) || 0)];
        ctx.fillRect(left + wi * (cell + gap), top + r * (cell + gap), cell, cell);
      }
    });
    ctx.fillStyle = "#64748b"; ctx.font = "700 10px system-ui, sans-serif";
    ["Пн", "Ср", "Пт", "Вс"].forEach((lbl, i) => ctx.fillText(lbl, 16, top + (i * 2) * (cell + gap) + 11));
    const a = document.createElement("a");
    a.download = `CarePulse_${String(st.name).replace(/\s+/g, "_")}.png`;
    a.href = c.toDataURL("image/png"); a.click();
    toast(tr("Пульс сохранён в PNG", "Puls PNG saqlandi"));
  };

  // ---------- 3. ПУЛЬС ГРУПП НА ДАШБОРДЕ ----------
  const CL_GP_COLLAPSE_KEY = "mytutors_cl_gp_collapsed_v1";
  function renderGroupPulseWidget() {
    const dash = document.getElementById("view-dashboard");
    if (!dash || !getMe()) return;
    let host = document.getElementById("clGroupPulseHost");
    if (!host) {
      host = document.createElement("div");
      host.id = "clGroupPulseHost";
      const anchor = document.getElementById("saDashboardRatingWidgetContainer") || document.getElementById("tutorKpiRatingContainer");
      if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(host, anchor);
      else dash.appendChild(host);
    }
    const idx = buildTouchIndex();
    const now = Date.now();
    const groups = new Map();
    scopedStudents().forEach(s => {
      const g = String(s.group || "").trim();
      if (!g) return;
      if (!groups.has(g)) groups.set(g, []);
      groups.get(g).push(s);
    });
    const weekKeys = [];
    const wk = mondayOf(new Date());
    for (let i = 11; i >= 0; i--) { const d = new Date(wk); d.setDate(d.getDate() - i * 7); weekKeys.push(isoOf(d)); }
    const rows = [...groups.entries()].map(([g, list]) => {
      let touched = 0; const neglected = [];
      const weeksSum = weekKeys.map(() => 0);
      list.forEach(s => {
        const rec = idx.get(s.id);
        if (rec && rec.last >= now - 14 * dayMs()) touched++;
        else neglected.push({ s, days: rec && rec.last ? Math.floor((now - rec.last) / dayMs()) : 999 });
        if (rec) rec.weeks.forEach((cnt, key) => { const wi = weekKeys.indexOf(key); if (wi >= 0) weeksSum[wi] += cnt; });
      });
      neglected.sort((a, b) => b.days - a.days);
      return { g, total: list.length, touched, neglected, weeksSum };
    }).sort((a, b) => (a.touched / a.total) - (b.touched / b.total));
    const maxWeek = Math.max(1, ...rows.flatMap(r => r.weeksSum));
    let collapsed = false;
    try { collapsed = localStorage.getItem(CL_GP_COLLAPSE_KEY) === "1"; } catch (_) {}
    const bodyHtml = rows.slice(0, 8).map(r => {
      const pct = Math.round((r.touched / r.total) * 100);
      const heat = r.weeksSum.map(v => {
        const lv = v === 0 ? 0 : v >= maxWeek * .66 ? 4 : v >= maxWeek * .4 ? 3 : v >= maxWeek * .15 ? 2 : 1;
        return `<span class="cl-gp-cell ${lv ? "l" + lv : ""}" style="border-radius:4px;"></span>`;
      }).join("");
      return `<div class="cl-gp-row" onclick="openGroupNeglectModal('${esc(r.g)}')">
        <span class="cl-gp-name">${esc(r.g)}</span>
        <span class="cl-gp-heat cl-scroll">${heat}</span>
        <span class="cl-gp-meta ${pct < 60 ? "warn" : ""}">${pct}% ${tr("за 14 дн.", "14 kunda")}</span>
        <span class="cl-gp-meta ${r.neglected.length ? "warn" : ""}">${r.neglected.length ? `${r.neglected.length} ${tr("тихих", "tinch")}` : "✓"}</span>
      </div>`;
    }).join("") || `<div class="st-meta">${tr("Нет групп со студентами.", "Talabali guruhlar yöq.")}</div>`;
    host.innerHTML = `
      <div class="bento-card">
        <div class="card-head" style="margin-bottom:${collapsed ? 0 : 10}px;">
          <div>
            <h3 class="card-title">${tr("Пульс групп: кто остывает", "Guruhlar pulsi: kim sovyapti")}</h3>
            <p class="card-sub">${tr("Доля студентов с касанием за 14 дней и 12 недель активности. Нажмите на группу — список «тихих» студентов.", "14 kunda ta’sir olgan talabalar ulushi va 12 hafta faolligi. Guruhni bosing — «tinch» talabalar röyxati.")}</p>
          </div>
          <button type="button" class="dash-widget-toggle-btn" onclick="toggleClGroupPulse()" title="${tr("Свернуть / развернуть", "Yiğish / oçiş")}">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" style="transform:rotate(${collapsed ? -90 : 0}deg)"><path d="M6 9l6 6l6 -6"/></svg>
          </button>
        </div>
        ${collapsed ? "" : `<div style="display:flex;flex-direction:column;gap:6px;">${bodyHtml}</div>`}
      </div>`;
  }
  window.toggleClGroupPulse = function () {
    let v = false;
    try { v = localStorage.getItem(CL_GP_COLLAPSE_KEY) === "1"; localStorage.setItem(CL_GP_COLLAPSE_KEY, v ? "0" : "1"); } catch (_) {}
    renderGroupPulseWidget();
  };
  window.openGroupNeglectModal = function (groupName) {
    const idx = buildTouchIndex();
    const now = Date.now();
    const list = scopedStudents().filter(s => String(s.group || "").trim() === groupName)
      .map(s => { const rec = idx.get(s.id); return { s, days: rec && rec.last ? Math.floor((now - rec.last) / dayMs()) : 999 }; })
      .sort((a, b) => b.days - a.days);
    let modal = document.getElementById("clNeglectModal");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "clNeglectModal";
      modal.className = "modal-backdrop hidden";
      modal.style.zIndex = "1655";
      modal.addEventListener("click", e => { if (e.target === modal) modal.classList.add("hidden"); });
      document.body.appendChild(modal);
    }
    modal.innerHTML = `
      <div class="modal-box" style="max-width:560px;" onclick="event.stopPropagation()">
        <div class="modal-head">
          <div><h3 class="modal-title">${esc(groupName)}: ${tr("тихие студенты", "tinch talabalar")}</h3>
          <div class="st-meta">${tr("Дней с последнего касания (999 = касаний не было)", "Oxirgi ta’sirdan kunlar (999 = ta’sir bölmagan)")}</div></div>
          <button type="button" class="icon-circle-btn sm" onclick="closeModal('clNeglectModal')">×</button>
        </div>
        <div class="modal-body cl-scroll" style="max-height:60vh;display:flex;flex-direction:column;gap:6px;">
          ${list.map(x => `<div class="cl-touch-row">
            <span style="min-width:0;"><strong>${esc(x.s.name)}</strong>
              <span style="color:${x.days > 14 ? "#d97706" : "#059669"};font-weight:800;margin-left:8px;">${x.days === 999 ? "—" : x.days + " " + tr("дн.", "kun")}</span></span>
            <span style="display:flex;gap:6px;">
              <button type="button" class="btn-export sm" style="height:26px;padding:0 9px;font-size:11px;" onclick="closeModal('clNeglectModal'); openCarePulseModal('${esc(x.s.id)}')">${tr("Пульс", "Puls")}</button>
              <button type="button" class="btn-orange sm" style="height:26px;padding:0 9px;font-size:11px;" onclick="closeModal('clNeglectModal'); openStudentModal('${esc(x.s.id)}')">${tr("Анкета", "Anketa")}</button>
            </span>
          </div>`).join("")}
        </div>
      </div>`;
    modal.classList.remove("hidden");
  };

  // ---------- 4. ЛЕНТА УЧЕБНОГО ГОДА ----------
  const CL_PHASES = [
    { id: "adapt", ru: "Адаптация", oz: "Moslaşuv", from: [9, 1], to: [10, 31], c1: "#f59e0b", c2: "#d97706",
      copyRu: "Первокурсники входят в ритм: расселение, знакомство с группой, первые пульс-опросы и мягкий мониторинг.",
      copyOz: "Birinçi kurs talabalari ritmga kiradi: joylaşiş, guruh bilan tanışış, birinçi puls-sörovnomalar.",
      actions: [["openDormPlacementWizardModal", "Мастер расселения", "Joylaştiriş"], ["openPulsePollModal", "Пульс-опрос", "Puls-sörovnoma"], ["goMonitoring", "Мониторинг", "Monitoring"]] },
    { id: "rhythm", ru: "Учебный ритм", oz: "Öqiş ritmi", from: [11, 1], to: [12, 14], c1: "#2563eb", c2: "#1d4ed8",
      copyRu: "Время регулярных обходов и перекличек: держите температуру групп и не теряйте «тихих» студентов.",
      copyOz: "Muntazam obxodlar va yöqlamalar vaqti: guruhlar haroratini ushlab turing.",
      actions: [["openAttendanceRollCallModal", "Перекличка", "Yöqlama"], ["goDorm", "Обходы ТТЖ", "TTJ obxodi"], ["goRent", "Обходы аренды", "Ijara obxodi"]] },
    { id: "session", ru: "Зимняя сессия", oz: "Qişki sessiya", from: [12, 15], to: [1, 31], c1: "#7c3aed", c2: "#6d28d9",
      copyRu: "Стресс и тревожность на пике: психологические беседы, забытые кейсы и профилактика раньше, чем последствия.",
      copyOz: "Stress yuqori: psixologik suhbatlar, unutilgan holatlar va profilaktika.",
      actions: [["goPsych", "Психолог", "Psixolog"], ["openForgottenCasesModal", "Забытые кейсы", "Unutilgan holatlar"], ["goPreventive", "Профилактика", "Profilaktika"]] },
    { id: "spring", ru: "Весенний семестр", oz: "Bahorgi semestr", from: [2, 1], to: [4, 30], c1: "#10b981", c2: "#059669",
      copyRu: "Семестр активности: волонтёрство, кружки, культурные визиты — копите баллы социального индекса.",
      copyOz: "Faollik semestri: volontyorlik, tögaraklar, madaniy taşriflar — ijtimoiy indeks ballarini töplang.",
      actions: [["openSocialActivityRatingModal", "Соц. рейтинг", "Ijtimoiy reyting"], ["goVolunteers", "Волонтёры", "Volontyorlar"], ["openCardStudioModal", "Открытки", "Tabriknoma"]] },
    { id: "grants", ru: "Итоги и гранты", oz: "Yakun va grantlar", from: [5, 1], to: [7, 10], c1: "#db2777", c2: "#be185d",
      copyRu: "До 10 июля — подтверждающие документы на гранты. Сверьте рейтинг, ведомость и должников по контракту.",
      copyOz: "10-iyulgaça — grant hujjatlari. Reyting, qaydnoma va kontrakt qarzdorlarini tekşiring.",
      actions: [["openSocialActivityRatingModal", "Кандидаты на грант", "Grant nomzodlari"], ["exportSocialRatingDocx", "Ведомость DOCX", "Qaydnoma DOCX"], ["goDebtors", "Должники", "Qarzdorlar"]] },
    { id: "summer", ru: "Выпуск и каникулы", oz: "Bitiruv va ta’til", from: [7, 11], to: [8, 31], c1: "#64748b", c2: "#475569",
      copyRu: "Закройте год: перевод выпускников в архив, бэкап базы и спокойная подготовка к сентябрю.",
      copyOz: "Yilni yoping: bitiruvçilarni arxivga, baza zaxirasi va sentabrga tayyorgarlik.",
      actions: [["goAlumni", "Выпускники", "Bitiruvçilar"], ["openBackupSyncHubModal", "Бэкап базы", "Baza zaxirasi"], ["exportSummaryExcelReport", "Сводный Excel", "Yiğma Excel"]] }
  ];
  let _clPhaseId = "";
  function phaseDates(y) {
    return CL_PHASES.map(p => {
      const sy = p.from[0] >= 9 ? y : y + 1;
      const ey = p.to[0] >= 9 ? y : y + 1;
      return { ...p, start: new Date(sy, p.from[0] - 1, p.from[1], 0, 0, 0), end: new Date(ey, p.to[0] - 1, p.to[1], 23, 59, 59) };
    });
  }
  function renderSemesterRibbon() {
    const dash = document.getElementById("view-dashboard");
    if (!dash || !getMe()) return;
    let host = document.getElementById("clSemesterRibbonHost");
    if (!host) {
      host = document.createElement("div");
      host.id = "clSemesterRibbonHost";
      const head = dash.querySelector(".page-header, .dash-header, .section-header");
      if (head && head.parentNode) head.insertAdjacentElement("afterend", host);
      else dash.insertBefore(host, dash.firstChild);
    }
    const now = new Date();
    const y = now.getMonth() >= 8 ? now.getFullYear() : now.getFullYear() - 1;
    const phases = phaseDates(y);
    const total = phases[phases.length - 1].end.getTime() - phases[0].start.getTime();
    const pct = Math.max(0, Math.min(100, ((now.getTime() - phases[0].start.getTime()) / total) * 100));
    let curIdx = phases.findIndex(p => now >= p.start && now <= p.end);
    if (curIdx === -1) curIdx = 0;
    if (!_clPhaseId) _clPhaseId = phases[curIdx].id;
    const next = phases[curIdx + 1] || null;
    const nextDays = next ? Math.max(0, Math.ceil((next.start.getTime() - now.getTime()) / dayMs())) : null;
    const trackHtml = phases.map(p => {
      const w = ((p.end.getTime() - p.start.getTime()) / total) * 100;
      return `<button type="button" class="cl-phase ${p.id === _clPhaseId ? "active" : ""}" style="width:${w.toFixed(2)}%;background:linear-gradient(120deg,${p.c1},${p.c2});" onclick="setClPhase('${p.id}')" title="${esc(tr(p.ru, p.oz))}"><span>${esc(tr(p.ru, p.oz))}</span></button>`;
    }).join("");
    host.innerHTML = `
      <div class="cl-ribbon">
        <div class="cl-ribbon-head">
          <span class="cl-ribbon-title">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19l16 0"/><path d="M4 15l4 -6l4 2l4 -5l4 4"/></svg>
            <span>${tr("Лента учебного года", "Öquv yili lentasi")} ${y}/${y + 1}</span>
          </span>
          ${next ? `<span class="cl-ribbon-count">${tr("до", "gaça")} «${esc(tr(next.ru, next.oz))}»: ${nextDays} ${tr("дн.", "kun")}</span>` : `<span class="cl-ribbon-count">${tr("Год завершается", "Yil yakunlanmoqda")}</span>`}
        </div>
        <div class="cl-ribbon-track">${trackHtml}<span class="cl-marker" style="left:${pct.toFixed(2)}%"></span></div>
        <div id="clRibbonPanel"></div>
      </div>`;
    renderRibbonPanel(phases);
  }
  function renderRibbonPanel(phases) {
    const host = document.getElementById("clRibbonPanel");
    if (!host) return;
    const p = phases.find(x => x.id === _clPhaseId) || phases[0];
    const actionsHtml = p.actions.map(([fn, ru, oz]) => {
      const exists = typeof window[fn] === "function" || fn.startsWith("go");
      return `<button type="button" class="btn-export sm" ${exists ? "" : "disabled"} onclick="runClPhaseAction('${fn}')">${esc(tr(ru, oz))}</button>`;
    }).join("");
    host.innerHTML = `
      <div class="cl-ribbon-panel">
        <div class="cl-panel-copy"><strong>${esc(tr(p.ru, p.oz))}.</strong> ${esc(tr(p.copyRu, p.copyOz))}</div>
        <div class="cl-panel-actions">${actionsHtml}</div>
      </div>`;
  }
  window.setClPhase = function (id) {
    _clPhaseId = id;
    sound("tap");
    const now = new Date();
    const y = now.getMonth() >= 8 ? now.getFullYear() : now.getFullYear() - 1;
    document.querySelectorAll(".cl-phase").forEach(b => b.classList.toggle("active", b.getAttribute("onclick")?.includes(`'${id}'`)));
    renderRibbonPanel(phaseDates(y));
  };
  window.runClPhaseAction = function (fn) {
    const go = (tab, sub) => { try { if (sub) { activeStudentSubtab = sub; } else { activeDiarySubtab = tab; } if (typeof switchTab === "function") switchTab(sub ? "students" : "diaries", sub || undefined); } catch (_) {} };
    const map = {
      goMonitoring: () => go("monitoring"), goDorm: () => go("dorm"), goRent: () => go("rent"),
      goPsych: () => go("psych"), goPreventive: () => go("preventive"),
      goVolunteers: () => go("", "volunteers"), goDebtors: () => go("", "debtors"), goAlumni: () => go("", "alumni")
    };
    if (map[fn]) { map[fn](); return; }
    if (typeof window[fn] === "function") window[fn]();
    else toast(tr("Действие недоступно в текущей роли", "Amal joriy rolda mavjud emas"));
  };

  // ---------- 5. ГОЛОСОВОЙ НАБОР ЗАМЕТОК ----------
  const MIC_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M9 2m0 3a3 3 0 0 1 3 -3h0a3 3 0 0 1 3 3v5a3 3 0 0 1 -3 3h0a3 3 0 0 1 -3 -3z"/><path d="M5 10a7 7 0 0 0 14 0"/><path d="M12 17v4"/><path d="M8 21h8"/></svg>`;
  const DICT_SEL = [
    "#monInitialNote", "#dormNotesInput", "#rentNotesInput", "#sessionNotesInput", "#pmNotesInput", "#spNotesInput", "#executionReportText",
    "textarea[id^='noteInput_']", "textarea[id^='pmQuickNote_']", "textarea[id^='dormQuickNote_']",
    "textarea[id^='rentQuickNote_']", "textarea[id^='sessionInlineNote_']", "textarea[id^='spQuickNote_']"
  ].join(",");
  let _rec = null, _recTa = null, _recBtn = null, _recChip = null, _recWant = false, _recTimer = null, _recStart = 0;

  function insertAtCursor(ta, text) {
    const s = typeof ta.selectionStart === "number" ? ta.selectionStart : ta.value.length;
    const e = typeof ta.selectionEnd === "number" ? ta.selectionEnd : s;
    const before = ta.value.slice(0, s), after = ta.value.slice(e);
    const needSpace = before && !/\s$/.test(before);
    const add = (needSpace ? " " : "") + text;
    ta.value = before + add + after;
    const pos = (before + add).length;
    try { ta.setSelectionRange(pos, pos); } catch (_) {}
    ta.dispatchEvent(new Event("input", { bubbles: true }));
  }
  function stopDictation() {
    _recWant = false;
    if (_recTimer) { clearInterval(_recTimer); _recTimer = null; }
    try { if (_rec) _rec.stop(); } catch (_) {}
    _rec = null;
    if (_recBtn) _recBtn.classList.remove("rec");
    if (_recChip) _recChip.remove();
    _recBtn = null; _recChip = null; _recTa = null;
  }
  function startDictation(ta, btn) {
    stopDictation();
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { toast(tr("Браузер не поддерживает диктовку (Chrome / Edge)", "Brauzer diktovkani qöllamaydi (Chrome / Edge)"), { type: "warning" }); return; }
    _recWant = true; _recTa = ta; _recBtn = btn; _recStart = Date.now();
    btn.classList.add("rec");
    const wrap = btn.parentElement;
    _recChip = document.createElement("span");
    _recChip.className = "cl-dict-chip";
    _recChip.textContent = "● 0:00";
    wrap.appendChild(_recChip);
    _recTimer = setInterval(() => {
      if (!_recChip) return;
      const s = Math.floor((Date.now() - _recStart) / 1000);
      const base = _recChip.dataset.interim || "";
      _recChip.textContent = `● ${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}${base ? " · " + base : ""}`;
    }, 500);
    const rec = new SR();
    _rec = rec;
    rec.lang = isOz() ? "uz-UZ" : "ru-RU";
    rec.continuous = true;
    rec.interimResults = true;
    rec.onresult = (ev) => {
      let interim = "", fin = "";
      for (let i = ev.resultIndex; i < ev.results.length; i++) {
        const r = ev.results[i];
        if (r.isFinal) fin += r[0].transcript; else interim += r[0].transcript;
      }
      if (fin.trim() && _recTa) insertAtCursor(_recTa, fin.trim() + " ");
      if (_recChip) {
        _recChip.dataset.interim = interim.trim().slice(-42);
      }
    };
    rec.onerror = (ev) => {
      if (ev.error === "not-allowed" || ev.error === "service-not-allowed") {
        toast(tr("Разрешите доступ к микрофону для диктовки", "Diktovka uçun mikrofonga ruxsat bering"), { type: "error" });
        stopDictation();
      }
    };
    rec.onend = () => {
      if (_recWant && _recTa && document.body.contains(_recTa)) { try { rec.start(); } catch (_) { stopDictation(); } }
      else stopDictation();
    };
    try { rec.start(); sound("tap"); } catch (_) { stopDictation(); }
  }
  function decorateDictationTextareas() {
    document.querySelectorAll(DICT_SEL).forEach(ta => {
      if (ta.dataset.clMic === "1" || !ta.parentElement) return;
      ta.dataset.clMic = "1";
      const wrap = document.createElement("span");
      wrap.className = "cl-mic-wrap";
      ta.parentNode.insertBefore(wrap, ta);
      wrap.appendChild(ta);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "cl-mic-btn";
      btn.title = tr("Голосовой набор заметки", "Ovozli qayd yozish");
      btn.innerHTML = MIC_SVG;
      btn.addEventListener("click", (e) => {
        e.preventDefault(); e.stopPropagation();
        if (_recTa === ta && _recWant) stopDictation();
        else startDictation(ta, btn);
      });
      wrap.appendChild(btn);
    });
    if (_recTa && !document.body.contains(_recTa)) stopDictation();
  }

  // ---------- 6. КНОПКА «ПУЛЬС» В КАРТОЧКЕ + DEEP-LINK + КОМАНДЫ ----------
  function injectPulseTabButton() {
    const bar = document.getElementById("stModalTabsBar");
    if (!bar || bar.classList.contains("hidden")) return;
    let btn = document.getElementById("stTabPulseBtn");
    if (!btn) {
      btn = document.createElement("button");
      btn.type = "button";
      btn.id = "stTabPulseBtn";
      btn.className = "st-modal-tab-btn";
      btn.onclick = (e) => {
        e.stopPropagation();
        window.openCarePulseModal(document.getElementById("editStudentId")?.value || "");
      };
      bar.appendChild(btn);
    }
    const lbl = tr("Пульс", "Puls");
    if (btn.dataset.lbl !== lbl) {
      btn.dataset.lbl = lbl;
      btn.innerHTML = `<span style="display:inline-flex;align-items:center;gap:5px;"><svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M3 12h4l3 8l4 -16l3 8h4"/></svg><span>${lbl}</span></span>`;
    }
  }
  let _deepLinkDone = false;
  function tryOpenDeepLink() {
    if (_deepLinkDone || !getMe()) return;
    const sid = new URLSearchParams(location.search).get("st");
    if (!sid) { _deepLinkDone = true; return; }
    const st = allStudents().find(s => s && s.id === sid);
    _deepLinkDone = true;
    try { history.replaceState({}, "", location.origin + location.pathname); } catch (_) {}
    if (st) setTimeout(() => { if (typeof openStudentModal === "function") openStudentModal(st.id); }, 350);
  }

  function installCareLabHooks() {
    const origDash = window.renderDashboard;
    if (typeof origDash === "function" && !origDash.__clWrapped) {
      const w = function () { const r = origDash.apply(this, arguments); renderSemesterRibbon(); renderGroupPulseWidget(); return r; };
      w.__clWrapped = true; window.renderDashboard = w;
    }
    const origOpenSt = window.openStudentModal;
    if (typeof origOpenSt === "function" && !origOpenSt.__clWrapped) {
      const w = function () { const r = origOpenSt.apply(this, arguments); setTimeout(injectPulseTabButton, 25); return r; };
      w.__clWrapped = true; window.openStudentModal = w;
    }
    const origLang = window.setLanguage;
    if (typeof origLang === "function" && !origLang.__clWrapped) {
      const w = function () {
        const r = origLang.apply(this, arguments);
        renderSemesterRibbon(); renderGroupPulseWidget();
        const pm = document.getElementById("carePulseModal");
        if (pm && !pm.classList.contains("hidden") && _pulseStudentId) {
          const st = allStudents().find(s => s.id === _pulseStudentId);
          if (st) renderCarePulseBody(pm, st);
        }
        return r;
      };
      w.__clWrapped = true; window.setLanguage = w;
    }
    const origLoad = window.loadFromGoogleDrive;
    if (typeof origLoad === "function" && !origLoad.__clWrapped) {
      const w = async function () { try { return await origLoad.apply(this, arguments); } finally { tryOpenDeepLink(); } };
      w.__clWrapped = true; window.loadFromGoogleDrive = w;
    }
    const origGs = window.renderGlobalSearchResults;
    if (typeof origGs === "function" && !origGs.__clWrapped) {
      const w = function (q) {
        const s = String(q || "").trim().toLowerCase();
        const box = document.getElementById("globalSearchResults");
        if (box && (s.startsWith("/пульс") || s.startsWith("/pulse"))) {
          const rest = s.replace(/^\/(пульс|pulse)\s*/, "");
          const list = scopedStudents().filter(x => !rest || String(x.name || "").toLowerCase().includes(rest)).slice(0, 6);
          box.innerHTML = `<div class="gs-group-title">${tr("Пульс заботы", "Ğamxo‘rlik pulsi")} (${list.length})</div>` +
            (list.map(x => `<div class="gs-item" onclick="closeModal('globalSearchModal'); openCarePulseModal('${esc(x.id)}')">
              <div><div class="gs-item-title">${esc(x.name)}</div><div class="gs-item-sub">${esc(x.group || "")}</div></div>
              <span class="badge-pill">${tr("Пульс", "Puls")}</span></div>`).join("") ||
              `<div class="st-meta" style="padding:14px;">${tr("Студенты не найдены", "Talabalar topilmadi")}</div>`);
          return;
        }
        if (box && (s.startsWith("/семестр") || s.startsWith("/semestr"))) {
          box.innerHTML = `<div class="gs-group-title">${tr("Лента учебного года", "Öquv yili lentasi")}</div>
            <div class="gs-item" onclick="closeModal('globalSearchModal'); switchTab('dashboard'); setTimeout(()=>document.getElementById('clSemesterRibbonHost')?.scrollIntoView({behavior:'smooth',block:'center'}),120)">
              <div><div class="gs-item-title">${tr("Открыть ленту семестра", "Semestr lentasini oçiş")}</div>
              <div class="gs-item-sub">${tr("Фазы года, маркер сегодня и рекомендуемые действия", "Yil fazalari, bugungi marker va tavsiya etilgan amallar")}</div></div>
              <span class="badge-pill">→</span></div>`;
          return;
        }
        return origGs.apply(this, arguments);
      };
      w.__clWrapped = true; window.renderGlobalSearchResults = w;
    }
  }

  // ---------- 7. ИНИЦИАЛИЗАЦИЯ ----------
  ensureCareLabStyles();
  installCareLabHooks();
  decorateDictationTextareas();
  injectPulseTabButton();
  if (getMe()) { renderSemesterRibbon(); renderGroupPulseWidget(); tryOpenDeepLink(); }
  if (typeof MutationObserver !== "undefined") {
    let tmr = null;
    const obs = new MutationObserver(() => {
      if (tmr) return;
      tmr = setTimeout(() => {
        tmr = null;
        decorateDictationTextareas();
        injectPulseTabButton();
      }, 140);
    });
    obs.observe(document.body, { childList: true, subtree: true });
  }
})();