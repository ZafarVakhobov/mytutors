// ==================== MYTUTORS · MY PROFILE CARD v3 (js/portal-profile-card.js) ====================
// Замените файл целиком. Подключение: <script src="js/portal-profile-card.js"></script>
// v3: роли только с реальными пользователями (без дублей), полный рейтинг (все сотрудники),
// тёплая палитра без зелёного в градиентах процентов и в нижней плашке-подсказке.
(function initPortalProfileCard() {
  if (window.__ppcLoaded) return;
  window.__ppcLoaded = true;

  const ROOT_ID = "ppcRoot";
  const STYLE_ID = "ppcStyles";
  const Z = 1850;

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
  function reduceMotion() { try { return matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (_) { return false; } }
  function users() { const u = st().users; return Array.isArray(u) ? u : []; }
  function studentsAll() { const s = st().students; return Array.isArray(s) ? s : []; }
  function iso(d) { return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; }
  function todayIso() { return iso(new Date()); }
  function cutoffIso(p) {
    if (p === "week") { const d = new Date(); d.setDate(d.getDate() - 6); return iso(d); }
    if (p === "month") { const d = new Date(); d.setDate(d.getDate() - 29); return iso(d); }
    return "";
  }
  function dayDiff(s) {
    const m = String(s || "").match(/^(\d{4})-(\d{2})-(\d{2})/);
    if (!m) return null;
    const a = new Date(+m[1], +m[2] - 1, +m[3], 12), b = new Date(); b.setHours(12, 0, 0, 0);
    return Math.round((a - b) / 86400000);
  }
  function initials(n) {
    const p = String(n || "").trim().split(/\s+/).filter(Boolean);
    return p.length ? (p[0][0] + (p[1] ? p[1][0] : "")).toUpperCase() : "?";
  }
  function entriesOf(r) { if (!r) return []; if (Array.isArray(r.entries)) return r.entries; return r.date ? [r] : []; }

  /* ---------------- роли ---------------- */
  const ROLE_CATALOG = [
    { key: "tutor", ru: "Тютор", oz: "Tyutor", re: /tutor|tyutor|тютор|тьютор/i },
    { key: "psychologist", ru: "Психолог", oz: "Psixolog", re: /psych|psix|психолог/i },
    { key: "inspector", ru: "Инспектор", oz: "Inspektor", re: /inspect|инспектор/i },
    { key: "sport", ru: "Спорт-клуб", oz: "Sport klubi", re: /sport|спорт|klub|club/i },
    { key: "dorm", ru: "Педагог общежития", oz: "Yotoqxona", re: /dorm|yotoq|ttj|tarbiya|hostel|общежит|педагог/i },
    { key: "womens", ru: "Женский совет", oz: "Xotin-qizlar kengaşi", re: /women|womens|xotin|qizlar|женск/i }
  ];
  function isAdminLike(u) {
    const x = u || me(); if (!x) return false;
    if (x.role === "admin" || x.partialAdmin === true) return true;
    return /admin|rahbar|leadership|руковод|ректор/i.test(String(x.role || "") + " " + String(x.roleTitle || ""));
  }
  function canonRole(u) {
    if (!u) return "other";
    const raw = String(u.role || "");
    const hit = ROLE_CATALOG.find(r => r.re.test(raw));
    if (hit) return hit.key;
    const title = String(u.roleTitle || "");
    const hit2 = ROLE_CATALOG.find(r => r.re.test(title));
    if (hit2) return hit2.key;
    return raw || "other";
  }
  function roleLabel(u) {
    if (!u) return "—";
    if (isAdminLike(u)) return u.role === "admin" ? tr("Администратор", "Administrator") : tr("Руководство", "Rahbariyat");
    const hit = ROLE_CATALOG.find(r => r.key === canonRole(u));
    if (hit) return tr(hit.ru, hit.oz);
    const cr = (st().customRoles || []).find(r => r && r.value === u.role);
    if (cr && cr.name) return cr.name;
    return String(u.roleTitle || u.role || "—");
  }
  // Группы ролей строятся ТОЛЬКО по реальным пользователям и склеиваются по названию —
  // пустые и продублированные пункты больше не появляются.
  function roleGroups() {
    const byKey = new Map();
    const all = [];
    users().forEach(u => {
      if (!u || isAdminLike(u)) return;
      const k = canonRole(u);
      const label = roleLabel(u);
      const norm = String(label).trim().toLowerCase();
      let g = byKey.get(k) || all.find(x => x.norm === norm);
      if (!g) {
        const ci = ROLE_CATALOG.findIndex(r => r.key === k);
        g = { v: k, keys: new Set(), label, norm, n: 0, order: ci >= 0 ? ci : 90 };
        all.push(g);
      }
      byKey.set(k, g);
      g.keys.add(k); g.n++;
    });
    return all.sort((a, b) => a.order - b.order || a.label.localeCompare(b.label));
  }
  function groupFor(v) {
    if (!v || v === "all") return null;
    return roleGroups().find(g => g.v === v || g.keys.has(v)) || null;
  }
  function roleMatches(u, v) {
    if (!v || v === "all") return true;
    const g = groupFor(v);
    return g ? g.keys.has(canonRole(u)) : canonRole(u) === v;
  }
  function roleOptions() {
    return [{ v: "all", l: tr("Все роли", "Barça rollar") }].concat(roleGroups().map(g => ({ v: g.v, l: g.label })));
  }
  function userName(id) { const u = users().find(x => x && x.id === id); return u ? u.name : ""; }
  function scopedStudents(u) {
    const who = u || me(); if (!who) return [];
    if (!isAdminLike(who) && canonRole(who) === "tutor") return studentsAll().filter(s => s && s.tutorId === who.id);
    if (who.id === (me() || {}).id && typeof getRoleScopedStudents === "function") {
      try { const r = getRoleScopedStudents(); if (Array.isArray(r)) return r; } catch (_) {}
    }
    return studentsAll();
  }

  /* ---------------- icons ---------------- */
  const IC = {
    user: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M8 7a4 4 0 1 0 8 0a4 4 0 0 0 -8 0"/><path d="M6 21v-2a4 4 0 0 1 4 -4h4a4 4 0 0 1 4 4v2"/></svg>`,
    close: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"><path d="M18 6l-12 12"/><path d="M6 6l12 12"/></svg>`,
    arrow: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h13"/><path d="M13 6l6 6l-6 6"/></svg>`,
    up: `<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19v-14"/><path d="M6 11l6 -6l6 6"/></svg>`,
    chev: `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6l6 -6"/></svg>`,
    check: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5l9 -11"/></svg>`,
    home: `<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l-2 0l9 -9l9 9l-2 0"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-7"/><path d="M9 21v-6h6v6"/></svg>`,
    block: `<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h18"/><path d="M5 21v-14l8 -4v18"/><path d="M19 21v-10l-6 -4"/><path d="M9 9v.01"/><path d="M9 12v.01"/><path d="M9 15v.01"/></svg>`,
    alert: `<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 9v4"/><path d="M10.363 3.591l-8.106 13.534a1.914 1.914 0 0 0 1.636 2.871h16.214a1.914 1.914 0 0 0 1.636 -2.87l-8.106 -13.536a1.914 1.914 0 0 0 -3.274 0z"/><path d="M12 16h.01"/></svg>`,
    clip: `<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5h-2a2 2 0 0 0 -2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-12a2 2 0 0 0 -2 -2h-2"/><path d="M9 3m0 2a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2v0a2 2 0 0 1 -2 2h-2a2 2 0 0 1 -2 -2z"/><path d="M9 12l2 2l4 -4"/></svg>`,
    spark: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 5.1l5.1 1.9l-5.1 1.9l-1.9 5.1l-1.9 -5.1l-5.1 -1.9l5.1 -1.9z"/></svg>`,
    chart: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><path d="M7 15l4 -6l4 3l5 -7"/></svg>`,
    dl: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2 -2v-2"/><path d="M7 11l5 5l5 -5"/><path d="M12 4v12"/></svg>`,
    reset: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3.05 11a9 9 0 1 1 .5 4m-.5 5v-5h5"/></svg>`,
    search: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"><path d="M10 10m-7 0a7 7 0 1 0 14 0a7 7 0 1 0 -14 0"/><path d="M21 21l-6 -6"/></svg>`,
    clock: `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0"/><path d="M12 7v5l3 2"/></svg>`,
    ok: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5l9 -11"/></svg>`
  };

  /* ---------------- данные ---------------- */
  function hasParentContact(s) {
    const fam = Array.isArray(s.family) ? s.family : [];
    return fam.some(f => f && String(f.phone || "").trim()) || String(s.parentPhone || "").trim() !== "";
  }
  function hasAddress(s) { return Boolean(String(s.homeAddress || "").trim() || String(s.address || "").trim() || String(s.room || "").trim()); }
  function healthOf(list) {
    let noPhoto = 0, noBirth = 0, noParent = 0, noAddr = 0, complete = 0;
    list.forEach(s => {
      if (!s) return;
      const a = !String(s.photo || "").trim(), b = !String(s.birthDate || "").trim();
      const c = !hasParentContact(s), d = !hasAddress(s);
      let extra = !String(s.phone || "").trim() || !String(s.group || "").trim();
      if (typeof getMissingStudentTextFields === "function") {
        try { extra = (getMissingStudentTextFields(s) || []).length > 0; } catch (_) {}
      }
      if (a) noPhoto++; if (b) noBirth++; if (c) noParent++; if (d) noAddr++;
      if (!a && !b && !c && !d && !extra) complete++;
    });
    const total = list.length;
    return { total, complete, noPhoto, noBirth, noParent, noAddr, pct: total ? Math.round(complete / total * 100) : 0 };
  }
  const DIARY_KEYS = ["monitoring", "parentMeetings", "psychLogs", "preventiveLogs", "sportLogs", "dormPedagogueLogs", "womensCouncilLogs"];
  const HOUSING_KEYS = ["dormLogs", "rentLogs"];
  function countAuthored(keys, uid, from) {
    const s = st(); let n = 0;
    keys.forEach(k => (Array.isArray(s[k]) ? s[k] : []).forEach(rec => {
      entriesOf(rec).forEach(e => {
        if (!e) return;
        const a = e.authorId || rec.authorId || "";
        if (a !== uid) return;
        if (from && String(e.date || "").slice(0, 10) < from) return;
        n++;
      });
    }));
    return n;
  }
  function countPosts(uid, from) {
    return (Array.isArray(st().tgPosts) ? st().tgPosts : []).filter(p => p && p.authorId === uid && (!from || String(p.date || "").slice(0, 10) >= from)).length;
  }
  function stamp(s) {
    if (!s) return 0;
    if (s.createdAt) { const t = Date.parse(s.createdAt); if (!isNaN(t)) return t; }
    const m = String(s.id || "").match(/(\d{13})/);
    return m ? Number(m[1]) : 0;
  }
  function todayBreakdown(u) {
    const t = todayIso(), start = new Date(); start.setHours(0, 0, 0, 0);
    const rows = [];
    const cards = scopedStudents(u).filter(s => stamp(s) >= start.getTime()).length;
    if (cards) rows.push([tr("новые анкеты студентов", "yangi talaba anketasi"), cards]);
    const mon = countAuthored(["monitoring"], u.id, t); if (mon) rows.push([tr("записи в мониторинге", "monitoring yozuvlari"), mon]);
    const psy = countAuthored(["psychLogs"], u.id, t); if (psy) rows.push([tr("психологические беседы", "psixologik suhbatlar"), psy]);
    const prv = countAuthored(["preventiveLogs"], u.id, t); if (prv) rows.push([tr("профилактические записи", "profilaktik yozuvlar"), prv]);
    const par = countAuthored(["parentMeetings"], u.id, t); if (par) rows.push([tr("встречи с родителями", "ota-onalar bilan uçraşuvlar"), par]);
    const oth = countAuthored(["sportLogs", "dormPedagogueLogs", "womensCouncilLogs"], u.id, t); if (oth) rows.push([tr("прочие записи дневника", "bösqa kundalik yozuvlari"), oth]);
    const vis = countAuthored(HOUSING_KEYS, u.id, t); if (vis) rows.push([tr("обходы жилья", "turar joy obxodlari"), vis]);
    const pst = countPosts(u.id, t); if (pst) rows.push([tr("посты в Telegram", "Telegram postlari"), pst]);
    const aud = (Array.isArray(st().auditLog) ? st().auditLog : []).filter(a => a && a.actorId === u.id && (Number(a.ts) || Date.parse(a.date || "") || 0) >= start.getTime()).length;
    if (aud) rows.push([tr("действия в карточках", "kartalardagi amallar"), aud]);
    return { rows, total: rows.reduce((a, r) => a + r[1], 0) };
  }
  function attentionTiles(u) {
    const s = st(), scoped = scopedStudents(u), ids = new Set(scoped.map(x => x && x.id));
    const now = Date.now(), DAY = 86400000;
    const rooms = new Set(); scoped.forEach(x => { if (x && x.housingType === "dorm" && x.room) rooms.add(String(x.room).trim()); });
    const lastRoom = new Map();
    (Array.isArray(s.dormLogs) ? s.dormLogs : []).forEach(d => {
      const r = String(d.room || "").trim(); if (!r) return;
      entriesOf(d).forEach(e => { const t = Date.parse(e.date || ""); if (!isNaN(t)) lastRoom.set(r, Math.max(lastRoom.get(r) || 0, t)); });
    });
    let dormLate = 0; rooms.forEach(r => { const t = lastRoom.get(r) || 0; if (!t || now - t > 30 * DAY) dormLate++; });
    let rentLate = 0;
    (Array.isArray(s.rentLogs) ? s.rentLogs : []).forEach(r => {
      const res = Array.isArray(r.residents) ? r.residents : [];
      if (!isAdminLike(u) && !res.some(x => x && ids.has(x.id))) return;
      let last = 0; entriesOf(r).forEach(e => { const t = Date.parse(e.date || ""); if (!isNaN(t)) last = Math.max(last, t); });
      if (!last || now - last > 30 * DAY) rentLate++;
    });
    let monStale = 0;
    (Array.isArray(s.monitoring) ? s.monitoring : []).forEach(m => {
      if (!m || m.status === "closed") return;
      if (!isAdminLike(u) && m.studentId && !ids.has(m.studentId)) return;
      let last = 0; entriesOf(m).forEach(e => { const t = Date.parse(e.date || ""); if (!isNaN(t)) last = Math.max(last, t); });
      if (!last || now - last > 14 * DAY) monStale++;
    });
    const h = healthOf(scoped);
    return [
      { n: rentLate, c: "#f59e0b", icon: IC.home, d: tr("Аренда без проверки >30 дней", "30 kundan ortiq tekşirilmagan ijara"), go: "students" },
      { n: dormLate, c: "#f97316", icon: IC.block, d: tr("Комнат ТТЖ без обхода >30 дней", "30 kundan ortiq tekşirilmagan yotoqxona"), go: "diaries" },
      { n: monStale, c: "#10b981", icon: IC.alert, d: tr("Мониторинг не обновлялся >14 дней", "14 kundan ortiq yangilanmagan monitoring"), go: "diaries" },
      { n: h.total - h.complete, c: "#2563eb", icon: IC.clip, d: tr("Карточек с пробелами в данных", "Ma’lumotlari töliq bölmagan kartalar"), go: "incomplete" }
    ];
  }
  function myTasks(u) {
    return (Array.isArray(st().tasks) ? st().tasks : [])
      .filter(t => t && t.status === "active" && ((Array.isArray(t.assignees) && t.assignees.includes(u.id)) || t.authorId === u.id))
      .map(t => {
        const items = Array.isArray(t.items) ? t.items : (Array.isArray(t.checklist) ? t.checklist : []);
        return { raw: t, title: t.title || tr("Без названия", "Nomsiz"), author: userName(t.authorId) || "—",
          deadline: t.deadline || "", items: items.length, done: items.filter(i => i && (i.done || i.checked)).length, mine: t.authorId === u.id };
      })
      .sort((a, b) => (dayDiff(a.deadline) ?? 9999) - (dayDiff(b.deadline) ?? 9999));
  }

  /* ---------------- KPI ---------------- */
  const MC = { students: "#7c3aed", posts: "#2563eb", housing: "#f59e0b", diary: "#0ea5e9", tasks: "#ec4899", mon: "#06b6d4", prev: "#8b5cf6" };
  function metricDefs(u, period) {
    const from = cutoffIso(period), scoped = scopedStudents(u), h = healthOf(scoped);
    const posts = countPosts(u.id, from), visits = countAuthored(HOUSING_KEYS, u.id, from);
    const diary = countAuthored(DIARY_KEYS, u.id, from), mon = countAuthored(["monitoring"], u.id, from);
    const psy = countAuthored(["psychLogs"], u.id, from), prv = countAuthored(["preventiveLogs"], u.id, from);
    const raw = Array.isArray(st().tasks) ? st().tasks : [];
    const asg = raw.filter(t => t && Array.isArray(t.assignees) && t.assignees.includes(u.id));
    const doneT = asg.filter(t => t.status === "done" || t.status === "completed").length;
    const tp = asg.length ? Math.round(doneT / asg.length * 20) : 20;
    const L = (ru, oz) => tr(ru, oz);
    const cap = (v, target, max) => Math.max(0, Math.min(max, Math.round(v / target * max)));
    const taskM = { k: "tasks", n: L("Задачи", "Vazifalar"), v: `${doneT}/${asg.length}`, max: 20, p: tp, c: MC.tasks, hint: L("выполнено / назначено", "bajarilgan / biriktirilgan") };
    const r = canonRole(u);
    if (r === "tutor") return [
      { k: "students", n: L("Студенты", "Talabalar"), v: scoped.length, max: 20, p: Math.round(h.pct / 100 * 20), c: MC.students, hint: L(`полнота анкет ${h.pct}%`, `anketa töliqliği ${h.pct}%`) },
      { k: "posts", n: L("Посты", "Postlar"), v: posts, max: 16, p: Math.min(16, posts * 4), c: MC.posts, hint: L("4 балла за пост", "har post uçun 4 ball") },
      { k: "housing", n: L("Жильё", "Turar joy"), v: visits, max: 20, p: Math.min(20, visits * 5), c: MC.housing, hint: L("5 баллов за обход", "har obxod uçun 5 ball") },
      { k: "diary", n: L("Дневник", "Kundalik"), v: diary, max: 24, p: cap(diary, 8, 24), c: MC.diary, hint: L("8 записей = максимум", "8 yozuv = maksimum") },
      taskM
    ];
    if (r === "psychologist") return [
      { k: "mon", n: L("Мониторинг", "Monitoring"), v: mon, max: 25, p: cap(mon, 10, 25), c: MC.mon, hint: L("10 записей = максимум", "10 yozuv = maksimum") },
      { k: "diary", n: L("Беседы", "Suhbatlar"), v: psy, max: 30, p: cap(psy, 10, 30), c: MC.diary, hint: L("10 бесед = максимум", "10 suhbat = maksimum") },
      { k: "prev", n: L("Профилактика", "Profilaktika"), v: prv, max: 15, p: cap(prv, 6, 15), c: MC.prev, hint: L("6 записей = максимум", "6 yozuv = maksimum") },
      { k: "posts", n: L("Посты", "Postlar"), v: posts, max: 10, p: Math.min(10, posts * 5), c: MC.posts, hint: L("5 баллов за пост", "har post uçun 5 ball") },
      taskM
    ];
    if (r === "inspector") return [
      { k: "prev", n: L("Профилактика", "Profilaktika"), v: prv, max: 30, p: cap(prv, 10, 30), c: MC.prev, hint: L("10 записей = максимум", "10 yozuv = maksimum") },
      { k: "mon", n: L("Мониторинг", "Monitoring"), v: mon, max: 20, p: cap(mon, 8, 20), c: MC.mon, hint: L("8 записей = максимум", "8 yozuv = maksimum") },
      { k: "housing", n: L("Обходы", "Obxodlar"), v: visits, max: 20, p: Math.min(20, visits * 5), c: MC.housing, hint: L("5 баллов за обход", "har obxod uçun 5 ball") },
      { k: "posts", n: L("Посты", "Postlar"), v: posts, max: 10, p: Math.min(10, posts * 5), c: MC.posts, hint: L("5 баллов за пост", "har post uçun 5 ball") },
      taskM
    ];
    if (r === "dorm") return [
      { k: "housing", n: L("Обходы ТТЖ", "TTJ obxodlari"), v: visits, max: 35, p: cap(visits, 14, 35), c: MC.housing, hint: L("14 обходов = максимум", "14 obxod = maksimum") },
      { k: "mon", n: L("Мониторинг", "Monitoring"), v: mon, max: 20, p: cap(mon, 8, 20), c: MC.mon, hint: L("8 записей = максимум", "8 yozuv = maksimum") },
      { k: "diary", n: L("Дневник", "Kundalik"), v: diary, max: 15, p: cap(diary, 6, 15), c: MC.diary, hint: L("6 записей = максимум", "6 yozuv = maksimum") },
      { k: "posts", n: L("Посты", "Postlar"), v: posts, max: 10, p: Math.min(10, posts * 5), c: MC.posts, hint: L("5 баллов за пост", "har post uçun 5 ball") },
      taskM
    ];
    if (r === "sport") return [
      { k: "diary", n: L("Спортивные записи", "Sport yozuvlari"), v: countAuthored(["sportLogs"], u.id, from), max: 35, p: cap(countAuthored(["sportLogs"], u.id, from), 10, 35), c: MC.diary, hint: L("10 записей = максимум", "10 yozuv = maksimum") },
      { k: "mon", n: L("Мониторинг", "Monitoring"), v: mon, max: 20, p: cap(mon, 8, 20), c: MC.mon, hint: L("8 записей = максимум", "8 yozuv = maksimum") },
      { k: "posts", n: L("Посты", "Postlar"), v: posts, max: 15, p: Math.min(15, posts * 5), c: MC.posts, hint: L("5 баллов за пост", "har post uçun 5 ball") },
      { k: "housing", n: L("Обходы", "Obxodlar"), v: visits, max: 10, p: Math.min(10, visits * 5), c: MC.housing, hint: L("5 баллов за обход", "har obxod uçun 5 ball") },
      taskM
    ];
    if (r === "womens") return [
      { k: "diary", n: L("Записи совета", "Kengash yozuvlari"), v: countAuthored(["womensCouncilLogs"], u.id, from), max: 35, p: cap(countAuthored(["womensCouncilLogs"], u.id, from), 10, 35), c: MC.diary, hint: L("10 записей = максимум", "10 yozuv = maksimum") },
      { k: "mon", n: L("Мониторинг", "Monitoring"), v: mon, max: 20, p: cap(mon, 8, 20), c: MC.mon, hint: L("8 записей = максимум", "8 yozuv = maksimum") },
      { k: "posts", n: L("Посты", "Postlar"), v: posts, max: 15, p: Math.min(15, posts * 5), c: MC.posts, hint: L("5 баллов за пост", "har post uçun 5 ball") },
      { k: "housing", n: L("Встречи", "Uçraşuvlar"), v: countAuthored(["parentMeetings"], u.id, from), max: 10, p: cap(countAuthored(["parentMeetings"], u.id, from), 4, 10), c: MC.housing, hint: L("4 встречи = максимум", "4 uçraşuv = maksimum") },
      taskM
    ];
    return [
      { k: "diary", n: L("Записи", "Yozuvlar"), v: diary, max: 35, p: cap(diary, 10, 35), c: MC.diary, hint: L("10 записей = максимум", "10 yozuv = maksimum") },
      { k: "mon", n: L("Мониторинг", "Monitoring"), v: mon, max: 20, p: cap(mon, 8, 20), c: MC.mon, hint: L("8 записей = максимум", "8 yozuv = maksimum") },
      { k: "posts", n: L("Посты", "Postlar"), v: posts, max: 15, p: Math.min(15, posts * 5), c: MC.posts, hint: L("5 баллов за пост", "har post uçun 5 ball") },
      { k: "housing", n: L("Обходы", "Obxodlar"), v: visits, max: 10, p: Math.min(10, visits * 5), c: MC.housing, hint: L("5 баллов за обход", "har obxod uçun 5 ball") },
      taskM
    ];
  }
  function kpiFor(u, period) {
    const defs = metricDefs(u, period);
    let total = defs.reduce((a, d) => a + d.p, 0);
    if (period === "all" && canonRole(u) === "tutor" && typeof computeTutorKpiMetrics === "function") {
      try {
        const m = computeTutorKpiMetrics(u);
        if (m && typeof m.total === "number") {
          const map = { students: ["students", "talabalar"], posts: ["posts", "postlar"], housing: ["housing", "turarJoy", "turar"], diary: ["diary", "kundalik"], tasks: ["tasks", "vazifalar"] };
          defs.forEach(d => {
            for (const key of (map[d.k] || [])) {
              const p = m[key]; if (!p) continue;
              if (typeof p === "object") { if (typeof p.points === "number") d.p = p.points; if (p.value !== undefined) d.v = p.value; if (typeof p.max === "number") d.max = p.max; }
              else if (typeof p === "number") d.p = p;
              break;
            }
          });
          total = Math.round(m.total);
        }
      } catch (_) {}
    }
    return { defs, total: Math.max(0, Math.min(100, total)) };
  }
  function kpiPeers(roleVal, period) {
    return users().filter(x => x && !isAdminLike(x) && roleMatches(x, roleVal))
      .map(x => ({ u: x, k: kpiFor(x, period) })).sort((a, b) => b.k.total - a.k.total);
  }
  function kpiAverage(roleVal, period) {
    const peers = kpiPeers(roleVal, period); if (!peers.length) return null;
    const avg = {};
    peers[0].k.defs.forEach(d => {
      let s = 0, n = 0;
      peers.forEach(p => { const x = p.k.defs.find(y => y.k === d.k); if (x) { s += x.p / x.max; n++; } });
      avg[d.k] = n ? s / n : 0;
    });
    avg.total = peers.reduce((a, p) => a + p.k.total, 0) / peers.length;
    return avg;
  }

  /* ---------------- стили ---------------- */
  function ensureStyles() {
    let s = document.getElementById(STYLE_ID);
    if (!s) { s = document.createElement("style"); s.id = STYLE_ID; document.head.appendChild(s); }
    s.textContent = `
#${ROOT_ID}{
  --a:var(--accent,#ff6b3d);
  --ar:var(--accent-rgb,255,107,61);
  --a2:var(--a); --a2:color-mix(in srgb, var(--a) 62%, #d946ef);
  --a3:var(--a); --a3:color-mix(in srgb, var(--a) 52%, #ef4444);
  --a-soft:var(--a); --a-soft:color-mix(in srgb, var(--a) 62%, #ffd8a8);
  --ok:#10b981; --ok-ink:#059669; --warn:#f59e0b; --bad:#ef4444; --info:#2563eb;
  --ink:var(--text,#171432); --ink2:var(--text-muted,#6b7280);
  --sf:var(--surface,#ffffff); --sf2:var(--surface-alt,#f5f6fa); --ln:var(--border,#e8eaf0);
  position:fixed !important; inset:0 !important; z-index:${Z} !important;
  display:flex !important; align-items:center !important; justify-content:center !important; padding:20px !important;
  background:rgba(18,12,32,.44) !important;
  -webkit-backdrop-filter:blur(9px) saturate(1.2); backdrop-filter:blur(9px) saturate(1.2);
  font-family:'Onest','Manrope',system-ui,-apple-system,'Segoe UI',sans-serif;
  opacity:0; transition:opacity .24s ease;
}
#${ROOT_ID}.ppc-open{opacity:1}
#${ROOT_ID}.ppc-hide{display:none !important}
body.dark #${ROOT_ID}{background:rgba(5,3,14,.64) !important; --ok-ink:#34d399; --a-soft:color-mix(in srgb, var(--a) 70%, #ffe6c7)}
#${ROOT_ID} .ppc-card{
  position:relative; width:min(96vw,560px); max-height:min(90vh,880px);
  background:var(--sf); color:var(--ink); border:1px solid var(--ln); border-radius:26px;
  box-shadow:0 30px 80px rgba(24,16,54,.22), 0 2px 8px rgba(24,16,54,.06);
  display:flex; flex-direction:column; overflow:hidden;
  transform:translateY(14px) scale(.975); opacity:0;
  transition:transform .34s cubic-bezier(.22,1,.36,1), opacity .28s ease;
  -webkit-backdrop-filter:blur(20px) saturate(1.3); backdrop-filter:blur(20px) saturate(1.3);
}
#${ROOT_ID}.ppc-open .ppc-card{transform:none; opacity:1}
#${ROOT_ID} .ppc-card::before{
  content:""; position:absolute; inset:0 0 auto 0; height:220px; pointer-events:none;
  background:
    radial-gradient(70% 100% at 88% -18%, rgba(var(--ar),.20), transparent 62%),
    radial-gradient(58% 92% at 6% -12%, color-mix(in srgb, var(--a-soft) 24%, transparent), transparent 60%),
    radial-gradient(46% 80% at 52% -30%, color-mix(in srgb, var(--a2) 16%, transparent), transparent 62%);
}
#${ROOT_ID} .ppc-head{position:relative; z-index:2; display:flex; align-items:center; justify-content:space-between; gap:12px; padding:20px 22px 12px}
#${ROOT_ID} .ppc-head-l{display:flex; align-items:center; gap:11px; min-width:0}
#${ROOT_ID} .ppc-head-ico{width:34px;height:34px;border-radius:11px;flex:0 0 auto;color:#fff;display:inline-flex;align-items:center;justify-content:center;background:linear-gradient(140deg,var(--a),var(--a2));box-shadow:0 8px 18px rgba(var(--ar),.34)}
#${ROOT_ID} .ppc-title{font-size:17px;font-weight:800;letter-spacing:-.015em;line-height:1.2}
#${ROOT_ID} .ppc-sub{font-size:11.5px;color:var(--ink2);font-weight:600;margin-top:2px}
#${ROOT_ID} .ppc-x{width:32px;height:32px;flex:0 0 auto;border-radius:50%;cursor:pointer;border:1px solid var(--ln);background:var(--sf2);color:var(--ink2);display:inline-flex;align-items:center;justify-content:center;transition:transform .18s,background .16s,color .16s,border-color .16s}
#${ROOT_ID} .ppc-x:hover{background:var(--bad);border-color:var(--bad);color:#fff;transform:rotate(90deg)}
#${ROOT_ID} .ppc-tabs{position:relative;z-index:2;margin:4px 22px 0;padding:4px;display:flex;gap:2px;background:var(--sf2);border-radius:999px;border:1px solid var(--ln)}
#${ROOT_ID} .ppc-tab{position:relative;z-index:2;flex:1 1 0;min-width:0;height:34px;border:none;background:transparent;font-family:inherit;font-size:12.5px;font-weight:700;color:var(--ink2);cursor:pointer;border-radius:999px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;padding:0 8px;transition:color .2s}
#${ROOT_ID} .ppc-tab[aria-selected="true"]{color:var(--ink)}
#${ROOT_ID} .ppc-tab:hover{color:var(--ink)}
#${ROOT_ID} .ppc-tab-ind{position:absolute;z-index:1;top:4px;left:4px;width:0;height:34px;border-radius:999px;background:var(--sf);box-shadow:0 2px 8px rgba(24,16,54,.12),0 0 0 1px var(--ln);transition:left .34s cubic-bezier(.22,1,.36,1),width .34s cubic-bezier(.22,1,.36,1)}
#${ROOT_ID} .ppc-body{position:relative;z-index:2;padding:16px 22px 22px;overflow-y:auto;overscroll-behavior:contain;scrollbar-width:thin;scrollbar-color:rgba(var(--ar),.34) transparent}
#${ROOT_ID} .ppc-body::-webkit-scrollbar{width:8px}
#${ROOT_ID} .ppc-body::-webkit-scrollbar-track{background:transparent;margin:6px 0}
#${ROOT_ID} .ppc-body::-webkit-scrollbar-thumb{background:rgba(var(--ar),.32);border-radius:99px;border:2px solid transparent;background-clip:padding-box}
#${ROOT_ID} .ppc-body::-webkit-scrollbar-thumb:hover{background:rgba(var(--ar),.6);background-clip:padding-box}
#${ROOT_ID} .ppc-pane{animation:ppcIn .32s cubic-bezier(.22,1,.36,1) both}
@keyframes ppcIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
#${ROOT_ID} .ppc-idrow{display:flex;align-items:center;gap:16px}
#${ROOT_ID} .ppc-ava{position:relative;width:88px;height:88px;flex:0 0 auto;border-radius:50%;padding:3px;background:conic-gradient(from 210deg,var(--a),var(--a-soft),var(--a2),var(--a));box-shadow:0 10px 26px rgba(var(--ar),.26)}
#${ROOT_ID} .ppc-ava-in{width:100%;height:100%;border-radius:50%;overflow:hidden;background:var(--sf2);border:3px solid var(--sf);display:flex;align-items:center;justify-content:center;font-size:26px;font-weight:800;color:var(--a);letter-spacing:-.02em}
#${ROOT_ID} .ppc-ava-in img{width:100%;height:100%;object-fit:cover;display:block}
#${ROOT_ID} .ppc-ava-dot{position:absolute;right:5px;bottom:5px;width:15px;height:15px;border-radius:50%;background:var(--ok);border:3px solid var(--sf);animation:ppcLive 2.4s infinite}
@keyframes ppcLive{0%{box-shadow:0 0 0 0 rgba(16,185,129,.5)}70%{box-shadow:0 0 0 8px rgba(16,185,129,0)}100%{box-shadow:0 0 0 0 rgba(16,185,129,0)}}
#${ROOT_ID} .ppc-idtxt{min-width:0;flex:1}
#${ROOT_ID} .ppc-lbl{font-size:9.5px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;color:var(--ink2)}
#${ROOT_ID} .ppc-name{font-size:22px;font-weight:800;letter-spacing:-.02em;line-height:1.18;margin-top:4px;color:var(--ink)}
#${ROOT_ID} .ppc-role{font-size:15.5px;font-weight:700;color:var(--ink);margin-top:3px;display:flex;align-items:center;gap:7px;flex-wrap:wrap}
#${ROOT_ID} .ppc-role-tag{display:inline-flex;align-items:center;height:22px;padding:0 9px;border-radius:999px;font-size:10.5px;font-weight:800;background:rgba(var(--ar),.12);color:var(--a);border:1px solid rgba(var(--ar),.26)}
#${ROOT_ID} .ppc-hr{height:1px;background:var(--ln);margin:18px 0 16px}
#${ROOT_ID} .ppc-statrow{display:flex;align-items:flex-start;justify-content:space-between;gap:12px}
#${ROOT_ID} .ppc-big{font-size:40px;font-weight:800;letter-spacing:-.035em;line-height:1.02;margin-top:5px;font-variant-numeric:tabular-nums;color:var(--ink)}
#${ROOT_ID} .ppc-big small{font-size:16px;font-weight:700;color:var(--ink2);margin-left:4px}
#${ROOT_ID} .ppc-delta-wrap{position:relative;flex:0 0 auto;margin-top:16px}
#${ROOT_ID} .ppc-delta{display:inline-flex;align-items:center;gap:5px;height:26px;padding:0 10px;border-radius:999px;font-size:12.5px;font-weight:800;cursor:help;border:1px solid rgba(16,185,129,.26);background:rgba(16,185,129,.13);color:var(--ok-ink);font-variant-numeric:tabular-nums;font-family:inherit;transition:transform .16s,box-shadow .2s}
#${ROOT_ID} .ppc-delta:hover{transform:translateY(-1px);box-shadow:0 6px 16px rgba(16,185,129,.24)}
#${ROOT_ID} .ppc-delta.zero{background:var(--sf2);color:var(--ink2);border-color:var(--ln)}
#${ROOT_ID} .ppc-hint{position:absolute;right:0;bottom:calc(100% + 9px);width:min(280px,74vw);z-index:40;background:var(--ink);color:var(--sf);border-radius:14px;padding:11px 13px;box-shadow:0 18px 40px rgba(15,10,40,.34);font-size:12px;line-height:1.45;font-weight:600;opacity:0;visibility:hidden;transform:translateY(6px) scale(.97);transform-origin:bottom right;transition:opacity .2s,transform .24s cubic-bezier(.22,1,.36,1),visibility .2s;pointer-events:none}
body.dark #${ROOT_ID} .ppc-hint{background:#0d0a20;color:#f0eeff;border:1px solid var(--ln)}
#${ROOT_ID} .ppc-hint::after{content:"";position:absolute;right:16px;top:100%;border:7px solid transparent;border-top-color:var(--ink)}
body.dark #${ROOT_ID} .ppc-hint::after{border-top-color:#0d0a20}
#${ROOT_ID} .ppc-delta-wrap:hover .ppc-hint,#${ROOT_ID} .ppc-delta-wrap.ppc-hint-on .ppc-hint{opacity:1;visibility:visible;transform:none}
#${ROOT_ID} .ppc-hint-t{font-size:10px;font-weight:800;letter-spacing:.09em;text-transform:uppercase;opacity:.62;margin-bottom:7px}
#${ROOT_ID} .ppc-hint-r{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:3px 0}
#${ROOT_ID} .ppc-hint-r b{font-variant-numeric:tabular-nums;color:#6ee7b7}
#${ROOT_ID} .ppc-stackrow{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:18px}
#${ROOT_ID} .ppc-stack{display:flex;align-items:center;padding-left:2px}
#${ROOT_ID} .ppc-stack button{width:36px;height:36px;border-radius:50%;padding:0;margin-left:-10px;cursor:pointer;border:2.5px solid var(--sf);background:var(--sf2);overflow:hidden;display:inline-flex;align-items:center;justify-content:center;font-size:11.5px;font-weight:800;color:var(--a);font-family:inherit;position:relative;transition:transform .2s cubic-bezier(.22,1,.36,1),box-shadow .2s}
#${ROOT_ID} .ppc-stack button:first-child{margin-left:0}
#${ROOT_ID} .ppc-stack button:hover{transform:translateY(-4px) scale(1.07);z-index:3;box-shadow:0 8px 18px rgba(24,16,54,.22)}
#${ROOT_ID} .ppc-stack button img{width:100%;height:100%;object-fit:cover}
#${ROOT_ID} .ppc-stack .ppc-more{background:linear-gradient(140deg,var(--a),var(--a2));color:#fff;font-size:10.5px}
#${ROOT_ID} .ppc-all{display:inline-flex;align-items:center;gap:7px;height:34px;padding:0 14px;border-radius:999px;border:1px solid var(--ln);background:var(--sf2);color:var(--ink);font-family:inherit;font-size:12.5px;font-weight:800;cursor:pointer;white-space:nowrap;transition:background .18s,border-color .18s,transform .18s,box-shadow .2s,color .18s}
#${ROOT_ID} .ppc-all:hover{background:var(--a);border-color:var(--a);color:#fff;transform:translateY(-1px);box-shadow:0 8px 20px rgba(var(--ar),.3)}
#${ROOT_ID} .ppc-all svg{transition:transform .22s cubic-bezier(.22,1,.36,1)}
#${ROOT_ID} .ppc-all:hover svg{transform:translateX(3px)}
#${ROOT_ID} .ppc-health{margin-top:18px;padding:13px 14px;border-radius:16px;background:var(--sf2);border:1px solid var(--ln)}
#${ROOT_ID} .ppc-health-top{display:flex;align-items:center;gap:10px}
#${ROOT_ID} .ppc-pct{font-size:15px;font-weight:800;font-variant-numeric:tabular-nums;letter-spacing:-.02em}
#${ROOT_ID} .ppc-track{flex:1;height:8px;border-radius:99px;background:var(--ln);overflow:hidden;min-width:40px}
#${ROOT_ID} .ppc-fill{display:block;height:100%;width:0;border-radius:99px;transition:width .9s cubic-bezier(.22,1,.36,1)}
#${ROOT_ID} .ppc-health-cap{font-size:11px;font-weight:700;color:var(--ink2);white-space:nowrap}
#${ROOT_ID} .ppc-chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:11px}
#${ROOT_ID} .ppc-chip{display:inline-flex;align-items:center;gap:6px;height:26px;padding:0 10px;border-radius:999px;border:1px solid var(--ln);background:var(--sf);color:var(--ink2);font-family:inherit;font-size:11px;font-weight:700;cursor:pointer;transition:transform .16s,border-color .16s,box-shadow .18s}
#${ROOT_ID} .ppc-chip:hover{transform:translateY(-1px);border-color:rgba(var(--ar),.45);box-shadow:0 5px 14px rgba(24,16,54,.09)}
#${ROOT_ID} .ppc-chip b{font-variant-numeric:tabular-nums;font-weight:800}
/* Нижняя плашка-подсказка: только тёплая оранжевая гамма, светлее к правому краю */
#${ROOT_ID} .ppc-note{display:flex;gap:9px;align-items:flex-start;margin-top:16px;padding:12px 14px;border-radius:15px;background:linear-gradient(120deg,rgba(var(--ar),.14),rgba(var(--ar),.075) 55%,rgba(var(--ar),.035));border:1px solid rgba(var(--ar),.22);font-size:12px;line-height:1.5;color:var(--ink2);font-weight:600}
#${ROOT_ID} .ppc-note b{color:var(--ink);font-weight:800}
#${ROOT_ID} .ppc-note-ico{flex:0 0 auto;color:var(--a);margin-top:1px}
#${ROOT_ID} .ppc-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(200px,100%),1fr));gap:10px}
#${ROOT_ID} .ppc-tile{position:relative;display:flex;align-items:center;gap:11px;padding:12px 13px 12px 15px;border-radius:15px;border:1px solid var(--ln);background:var(--sf2);cursor:pointer;text-align:left;font-family:inherit;overflow:hidden;transition:transform .18s cubic-bezier(.22,1,.36,1),box-shadow .2s,border-color .18s}
#${ROOT_ID} .ppc-tile::before{content:"";position:absolute;left:0;top:0;bottom:0;width:4px;background:var(--tc,var(--a));border-radius:0 4px 4px 0}
#${ROOT_ID} .ppc-tile:hover{transform:translateY(-2px);box-shadow:0 10px 24px rgba(24,16,54,.11)}
#${ROOT_ID} .ppc-tile-ico{width:34px;height:34px;border-radius:11px;flex:0 0 auto;display:inline-flex;align-items:center;justify-content:center;color:var(--tc,var(--a));background:color-mix(in srgb,var(--tc,var(--a)) 13%,transparent)}
#${ROOT_ID} .ppc-tile-n{font-size:20px;font-weight:800;letter-spacing:-.03em;line-height:1.1;font-variant-numeric:tabular-nums;color:var(--ink);display:block}
#${ROOT_ID} .ppc-tile-d{font-size:11px;font-weight:600;color:var(--ink2);line-height:1.35;margin-top:2px;display:block}
#${ROOT_ID} .ppc-sect{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:18px 0 10px}
#${ROOT_ID} .ppc-sect-t{font-size:10px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;color:var(--ink2)}
#${ROOT_ID} .ppc-count{display:inline-flex;align-items:center;height:21px;padding:0 9px;border-radius:999px;font-size:10.5px;font-weight:800;background:rgba(var(--ar),.12);color:var(--a);border:1px solid rgba(var(--ar),.24);font-variant-numeric:tabular-nums}
#${ROOT_ID} .ppc-task{padding:12px 13px;border-radius:15px;border:1px solid var(--ln);background:var(--sf2);margin-bottom:9px;transition:border-color .18s,box-shadow .2s,transform .18s}
#${ROOT_ID} .ppc-task:hover{border-color:rgba(var(--ar),.4);box-shadow:0 8px 20px rgba(24,16,54,.08);transform:translateY(-1px)}
#${ROOT_ID} .ppc-task-top{display:flex;align-items:flex-start;justify-content:space-between;gap:10px}
#${ROOT_ID} .ppc-task-t{font-size:13.5px;font-weight:800;line-height:1.3;color:var(--ink)}
#${ROOT_ID} .ppc-task-m{font-size:11px;font-weight:600;color:var(--ink2);margin-top:3px}
#${ROOT_ID} .ppc-due{display:inline-flex;align-items:center;gap:5px;height:23px;padding:0 9px;border-radius:999px;font-size:10.5px;font-weight:800;white-space:nowrap;flex:0 0 auto;font-variant-numeric:tabular-nums}
#${ROOT_ID} .ppc-due.late{background:rgba(239,68,68,.13);color:#dc2626;border:1px solid rgba(239,68,68,.26)}
#${ROOT_ID} .ppc-due.today{background:rgba(245,158,11,.15);color:#b45309;border:1px solid rgba(245,158,11,.3)}
#${ROOT_ID} .ppc-due.soon{background:rgba(37,99,235,.11);color:#2563eb;border:1px solid rgba(37,99,235,.24)}
body.dark #${ROOT_ID} .ppc-due.late{color:#fca5a5}
body.dark #${ROOT_ID} .ppc-due.today{color:#fcd34d}
body.dark #${ROOT_ID} .ppc-due.soon{color:#93c5fd}
#${ROOT_ID} .ppc-task-bar{height:5px;border-radius:99px;background:var(--ln);overflow:hidden;margin-top:10px}
#${ROOT_ID} .ppc-task-bar i{display:block;height:100%;width:0;border-radius:99px;background:linear-gradient(90deg,var(--a),var(--a3));transition:width .7s cubic-bezier(.22,1,.36,1)}
#${ROOT_ID} .ppc-task-foot{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:9px}
#${ROOT_ID} .ppc-mini{font-size:10.5px;font-weight:700;color:var(--ink2);font-variant-numeric:tabular-nums}
#${ROOT_ID} .ppc-open-btn{display:inline-flex;align-items:center;gap:6px;height:28px;padding:0 11px;border-radius:999px;border:1px solid rgba(var(--ar),.3);background:rgba(var(--ar),.09);color:var(--a);font-family:inherit;font-size:11.5px;font-weight:800;cursor:pointer;transition:all .16s}
#${ROOT_ID} .ppc-open-btn:hover{background:var(--a);border-color:var(--a);color:#fff;transform:translateY(-1px)}
#${ROOT_ID} .ppc-empty{text-align:center;padding:26px 16px;border-radius:18px;border:1.5px dashed var(--ln);background:var(--sf2)}
#${ROOT_ID} .ppc-empty-ico{width:52px;height:52px;margin:0 auto 12px;border-radius:17px;display:flex;align-items:center;justify-content:center;color:#fff;background:linear-gradient(140deg,var(--a),var(--a-soft));box-shadow:0 10px 24px rgba(var(--ar),.28)}
#${ROOT_ID} .ppc-empty-t{font-size:14px;font-weight:800;color:var(--ink)}
#${ROOT_ID} .ppc-empty-s{font-size:12px;color:var(--ink2);font-weight:600;margin-top:5px;line-height:1.45}
#${ROOT_ID} .ppc-filters{display:grid;grid-template-columns:1fr 1fr;gap:9px;padding:12px;border-radius:16px;background:var(--sf2);border:1px solid var(--ln);margin-bottom:14px}
#${ROOT_ID} .ppc-f{display:flex;flex-direction:column;gap:5px;min-width:0}
#${ROOT_ID} .ppc-f-l{font-size:9.5px;font-weight:800;letter-spacing:.09em;text-transform:uppercase;color:var(--ink2)}
#${ROOT_ID} .ppc-inp{height:36px;width:100%;border-radius:12px;border:1px solid var(--ln);background:var(--sf);color:var(--ink);font-family:inherit;font-size:12.5px;font-weight:700;padding:0 11px;outline:none;transition:border-color .16s,box-shadow .16s}
#${ROOT_ID} .ppc-inp:focus{border-color:rgba(var(--ar),.6);box-shadow:0 0 0 3px rgba(var(--ar),.14)}
#${ROOT_ID} .ppc-search{position:relative;display:block}
#${ROOT_ID} .ppc-search svg{position:absolute;left:10px;top:50%;transform:translateY(-50%);color:var(--ink2);pointer-events:none}
#${ROOT_ID} .ppc-search .ppc-inp{padding-left:30px}
#${ROOT_ID} .ppc-sel-trigger{display:flex;align-items:center;justify-content:space-between;gap:8px;width:100%;height:36px;padding:0 11px;border-radius:12px;border:1px solid var(--ln);background:var(--sf);color:var(--ink);font-family:inherit;font-size:12.5px;font-weight:700;cursor:pointer;text-align:left;transition:border-color .16s,box-shadow .16s}
#${ROOT_ID} .ppc-sel-trigger:hover{border-color:rgba(var(--ar),.45)}
#${ROOT_ID} .ppc-sel-trigger.open{border-color:rgba(var(--ar),.6);box-shadow:0 0 0 3px rgba(var(--ar),.14)}
#${ROOT_ID} .ppc-sel-val{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#${ROOT_ID} .ppc-sel-val.ph{color:var(--ink2);font-weight:600}
#${ROOT_ID} .ppc-sel-chev{color:var(--ink2);display:inline-flex;transition:transform .2s}
#${ROOT_ID} .ppc-sel-trigger.open .ppc-sel-chev{transform:rotate(180deg)}
#${ROOT_ID} .ppc-sel-list{position:fixed;z-index:60;background:var(--sf);border:1px solid var(--ln);border-radius:14px;box-shadow:0 18px 44px rgba(24,16,54,.22);padding:5px;overflow-y:auto;overscroll-behavior:contain;scrollbar-width:thin;scrollbar-color:rgba(var(--ar),.34) transparent;animation:ppcSelIn .16s cubic-bezier(.22,1,.36,1) both}
@keyframes ppcSelIn{from{opacity:0;transform:translateY(-4px)}to{opacity:1;transform:none}}
#${ROOT_ID} .ppc-sel-list::-webkit-scrollbar{width:7px}
#${ROOT_ID} .ppc-sel-list::-webkit-scrollbar-track{background:transparent}
#${ROOT_ID} .ppc-sel-list::-webkit-scrollbar-thumb{background:rgba(var(--ar),.32);border-radius:99px}
#${ROOT_ID} .ppc-sel-list::-webkit-scrollbar-thumb:hover{background:rgba(var(--ar),.6)}
#${ROOT_ID} .ppc-sel-opt{display:flex;align-items:center;justify-content:space-between;gap:8px;width:100%;padding:9px 10px;border:none;background:transparent;border-radius:10px;font-family:inherit;font-size:12.5px;font-weight:700;color:var(--ink);cursor:pointer;text-align:left;transition:background .14s,color .14s}
#${ROOT_ID} .ppc-sel-opt span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#${ROOT_ID} .ppc-sel-opt:hover,#${ROOT_ID} .ppc-sel-opt:focus-visible{background:rgba(var(--ar),.12);color:var(--a);outline:none}
#${ROOT_ID} .ppc-sel-opt.on{color:var(--a)}
#${ROOT_ID} .ppc-sel-empty{padding:12px 10px;font-size:12px;font-weight:600;color:var(--ink2);text-align:center}
#${ROOT_ID} .ppc-f-row{display:flex;align-items:center;gap:8px;flex-wrap:wrap;grid-column:1/-1}
#${ROOT_ID} .ppc-toggle{display:inline-flex;align-items:center;gap:8px;height:32px;padding:0 12px 0 8px;border-radius:999px;border:1px solid var(--ln);background:var(--sf);cursor:pointer;font-family:inherit;font-size:11.5px;font-weight:700;color:var(--ink2);transition:all .18s}
#${ROOT_ID} .ppc-toggle i{width:32px;height:18px;border-radius:99px;background:var(--ln);position:relative;transition:background .2s;flex:0 0 auto}
#${ROOT_ID} .ppc-toggle i::after{content:"";position:absolute;top:2px;left:2px;width:14px;height:14px;border-radius:50%;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.28);transition:transform .22s cubic-bezier(.22,1,.36,1)}
#${ROOT_ID} .ppc-toggle.on{border-color:rgba(var(--ar),.4);color:var(--a)}
#${ROOT_ID} .ppc-toggle.on i{background:var(--a)}
#${ROOT_ID} .ppc-toggle.on i::after{transform:translateX(14px)}
#${ROOT_ID} .ppc-fbtn{display:inline-flex;align-items:center;gap:6px;height:32px;padding:0 12px;border-radius:999px;border:1px solid var(--ln);background:var(--sf);color:var(--ink2);font-family:inherit;font-size:11.5px;font-weight:800;cursor:pointer;transition:all .16s}
#${ROOT_ID} .ppc-fbtn:hover{border-color:rgba(var(--ar),.45);color:var(--a);transform:translateY(-1px)}
#${ROOT_ID} .ppc-fbtn.pri{background:linear-gradient(135deg,var(--a),var(--a2));border-color:transparent;color:#fff;box-shadow:0 6px 16px rgba(var(--ar),.28)}
#${ROOT_ID} .ppc-fbtn.pri:hover{color:#fff;filter:brightness(1.07)}
#${ROOT_ID} .ppc-score{display:flex;align-items:center;gap:16px;padding:15px;border-radius:18px;margin-bottom:12px;background:linear-gradient(125deg,rgba(var(--ar),.15),rgba(var(--ar),.08) 58%,rgba(var(--ar),.04));border:1px solid rgba(var(--ar),.22)}
#${ROOT_ID} .ppc-gauge{position:relative;width:82px;height:82px;flex:0 0 auto}
#${ROOT_ID} .ppc-gauge svg{transform:rotate(-90deg)}
#${ROOT_ID} .ppc-gauge-v{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:23px;font-weight:800;letter-spacing:-.03em;font-variant-numeric:tabular-nums;color:var(--ink)}
#${ROOT_ID} .ppc-gauge-v small{font-size:9px;font-weight:800;letter-spacing:.08em;color:var(--ink2);margin-top:1px}
#${ROOT_ID} .ppc-score-t{font-size:15px;font-weight:800;color:var(--ink);line-height:1.25}
#${ROOT_ID} .ppc-score-s{font-size:11.5px;font-weight:600;color:var(--ink2);margin-top:4px;line-height:1.45}
#${ROOT_ID} .ppc-rank{display:inline-flex;align-items:center;gap:6px;margin-top:8px;height:24px;padding:0 10px;border-radius:999px;background:var(--sf);border:1px solid var(--ln);font-size:11px;font-weight:800;color:var(--a)}
#${ROOT_ID} .ppc-metric{padding:10px 12px;border-radius:14px;border:1px solid var(--ln);background:var(--sf2);margin-bottom:8px}
#${ROOT_ID} .ppc-metric-top{display:flex;align-items:baseline;justify-content:space-between;gap:10px}
#${ROOT_ID} .ppc-metric-n{font-size:12px;font-weight:800;color:var(--ink);display:flex;align-items:center;gap:7px}
#${ROOT_ID} .ppc-dot{width:8px;height:8px;border-radius:3px;background:var(--mc,var(--a));flex:0 0 auto}
#${ROOT_ID} .ppc-metric-v{font-size:12px;font-weight:700;color:var(--ink2);font-variant-numeric:tabular-nums;white-space:nowrap}
#${ROOT_ID} .ppc-metric-v b{color:var(--ink);font-size:13px;font-weight:800}
#${ROOT_ID} .ppc-mbar{position:relative;height:7px;border-radius:99px;background:var(--ln);overflow:hidden;margin-top:8px}
#${ROOT_ID} .ppc-mbar i{display:block;height:100%;width:0;border-radius:99px;background:var(--mc,var(--a));transition:width .75s cubic-bezier(.22,1,.36,1)}
#${ROOT_ID} .ppc-avg{position:absolute;top:-3px;width:2px;height:13px;border-radius:2px;background:var(--ink);opacity:.5}
/* Полный рейтинг: все сотрудники, тёплый градиент оранжевый → красноватый */
#${ROOT_ID} .ppc-board{display:flex;flex-direction:column;gap:2px}
#${ROOT_ID} .ppc-lb{display:flex;align-items:center;gap:10px;padding:8px 11px;border-radius:12px;border:1px solid transparent;cursor:pointer;transition:all .16s;background:transparent;width:100%;font-family:inherit;text-align:left}
#${ROOT_ID} .ppc-lb:hover{background:var(--sf2);border-color:var(--ln)}
#${ROOT_ID} .ppc-lb.on{background:rgba(var(--ar),.1);border-color:rgba(var(--ar),.3)}
#${ROOT_ID} .ppc-lb-n{width:22px;font-size:11px;font-weight:800;color:var(--ink2);font-variant-numeric:tabular-nums;flex:0 0 auto}
#${ROOT_ID} .ppc-lb-name{flex:1;min-width:0;font-size:12px;font-weight:700;color:var(--ink);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#${ROOT_ID} .ppc-lb-bar{width:74px;height:6px;border-radius:99px;background:var(--ln);overflow:hidden;flex:0 0 auto}
#${ROOT_ID} .ppc-lb-bar i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,var(--a),var(--a3))}
#${ROOT_ID} .ppc-lb-v{width:26px;text-align:right;font-size:12px;font-weight:800;color:var(--ink);font-variant-numeric:tabular-nums;flex:0 0 auto}
@media (max-width:540px){
  #${ROOT_ID}{padding:12px !important}
  #${ROOT_ID} .ppc-head{padding:16px 16px 10px}
  #${ROOT_ID} .ppc-tabs{margin:4px 16px 0}
  #${ROOT_ID} .ppc-body{padding:14px 16px 18px}
  #${ROOT_ID} .ppc-ava{width:72px;height:72px}
  #${ROOT_ID} .ppc-name{font-size:18px}
  #${ROOT_ID} .ppc-big{font-size:33px}
  #${ROOT_ID} .ppc-tab{font-size:11.5px}
  #${ROOT_ID} .ppc-filters{grid-template-columns:1fr}
  #${ROOT_ID} .ppc-lb-bar{width:52px}
}
@media (prefers-reduced-motion:reduce){#${ROOT_ID} *,#${ROOT_ID} *::before,#${ROOT_ID} *::after{animation:none !important;transition:none !important}}
.ppc-name-link{position:relative;display:inline-block;cursor:pointer;outline:none;color:inherit}
.ppc-name-link::after{content:"";position:absolute;left:0;right:0;bottom:-3px;height:2px;background-image:radial-gradient(circle at 1px 1px, currentColor 1px, transparent 1.35px);background-size:5px 2px;background-repeat:repeat-x;opacity:.7;transform:scaleX(0);transform-origin:right center;transition:transform .38s cubic-bezier(.22,1,.36,1),opacity .2s ease}
.ppc-name-link:hover::after,.ppc-name-link:focus-visible::after{transform:scaleX(1);transform-origin:left center}
.ppc-name-link:focus-visible{border-radius:4px;box-shadow:0 0 0 3px rgba(var(--accent-rgb,255,107,61),.3)}
`;
  }

  /* ---------------- состояние ---------------- */
  const S = { tab: "profile", kpi: { role: "all", userId: "", sort: "total", period: "all", compare: false, q: "" } };
  let root = null, lastFocus = null, selApis = [], userSelApi = null;

  function closeAllSelects() { selApis.forEach(a => { try { a.close(); } catch (_) {} }); }
  function destroySelects() { closeAllSelects(); selApis = []; }

  function makeSelect(host, opts, value, onChange, placeholder) {
    host.innerHTML = "";
    const btn = document.createElement("button");
    btn.type = "button"; btn.className = "ppc-sel-trigger";
    btn.setAttribute("aria-haspopup", "listbox"); btn.setAttribute("aria-expanded", "false");
    const val = document.createElement("span"); val.className = "ppc-sel-val";
    const chev = document.createElement("span"); chev.className = "ppc-sel-chev"; chev.innerHTML = IC.chev;
    btn.append(val, chev); host.appendChild(btn);
    let list = opts.slice(), cur = value, menu = null;
    function paint() { const f = list.find(o => o.v === cur); val.textContent = f ? f.l : (placeholder || "—"); val.classList.toggle("ph", !f); }
    function close() {
      if (menu) { menu.remove(); menu = null; }
      btn.classList.remove("open"); btn.setAttribute("aria-expanded", "false");
      document.removeEventListener("pointerdown", outside, true);
    }
    function outside(e) { if (menu && !menu.contains(e.target) && !btn.contains(e.target)) close(); }
    function open() {
      closeAllSelects();
      menu = document.createElement("div"); menu.className = "ppc-sel-list"; menu.setAttribute("role", "listbox");
      menu.innerHTML = list.length
        ? list.map(o => `<button type="button" role="option" aria-selected="${o.v === cur}" class="ppc-sel-opt${o.v === cur ? " on" : ""}" data-v="${esc(o.v)}"><span>${esc(o.l)}</span>${o.v === cur ? IC.check : ""}</button>`).join("")
        : `<div class="ppc-sel-empty">${esc(placeholder || "—")}</div>`;
      root.appendChild(menu);
      const r = btn.getBoundingClientRect();
      const w = Math.max(r.width, 210);
      const mh = Math.min(268, Math.max(56, list.length * 38 + 12));
      let top = r.bottom + 6;
      if (top + mh > window.innerHeight - 10) top = Math.max(10, r.top - mh - 6);
      menu.style.width = w + "px";
      menu.style.left = Math.max(8, Math.min(r.left, window.innerWidth - w - 8)) + "px";
      menu.style.top = top + "px";
      menu.style.maxHeight = mh + "px";
      btn.classList.add("open"); btn.setAttribute("aria-expanded", "true");
      menu.addEventListener("click", e => {
        const o = e.target.closest("[data-v]"); if (!o) return;
        cur = o.dataset.v; paint(); close(); sound("tap"); onChange(cur);
      });
      menu.addEventListener("keydown", e => {
        const items = Array.from(menu.querySelectorAll(".ppc-sel-opt"));
        const i = items.indexOf(document.activeElement);
        if (e.key === "ArrowDown") { e.preventDefault(); (items[i + 1] || items[0]).focus(); }
        else if (e.key === "ArrowUp") { e.preventDefault(); (items[i - 1] || items[items.length - 1]).focus(); }
        else if (e.key === "Escape") { e.preventDefault(); close(); btn.focus(); }
      });
      document.addEventListener("pointerdown", outside, true);
      const on = menu.querySelector(".ppc-sel-opt.on") || menu.querySelector(".ppc-sel-opt");
      if (on) { on.focus({ preventScroll: true }); on.scrollIntoView({ block: "nearest" }); }
    }
    btn.addEventListener("click", () => { menu ? close() : open(); });
    btn.addEventListener("keydown", e => { if (e.key === "ArrowDown") { e.preventDefault(); open(); } });
    const api = { close, setOptions(n, v) { list = n.slice(); cur = v; paint(); close(); }, setValue(v) { cur = v; paint(); } };
    selApis.push(api); paint();
    return api;
  }

  /* ---------------- панели ---------------- */
  function avatarInner(u) {
    const ph = String(u && u.photo || "").trim();
    if (ph) return `<img src="${esc(ph)}" alt="${esc(u.name || "")}" loading="lazy">`;
    return esc(initials(u && u.name));
  }

  function paneProfile(u) {
    const scoped = scopedStudents(u), h = healthOf(scoped), bd = todayBreakdown(u);
    const recent = scoped.slice().sort((a, b) => stamp(b) - stamp(a)).slice(0, 4);
    const rest = Math.max(0, scoped.length - recent.length);
    const bar = h.pct < 60
      ? "linear-gradient(90deg,#ef4444,#f97316)"
      : h.pct < 80
        ? "linear-gradient(90deg,#f59e0b,#fbbf24)"
        : "linear-gradient(90deg,var(--a),var(--a-soft))";
    const need = Math.max(0, Math.ceil(h.total * 0.8) - h.complete);
    const note = h.total === 0
      ? tr("Пока нет закреплённых студентов. Добавьте первую анкету — и здесь появится живая аналитика полноты базы.",
           "Hozirça biriktirilgan talabalar yöq. Birinchi anketani qöşing — şu yerda baza töliqliği analitikasi paydo böladi.")
      : need > 0
        ? tr(`Заполните ещё <b>${need}</b> анкет — и полнота базы достигнет <b>80%</b>. Начните с фото и контактов родителей.`,
             `Yana <b>${need}</b> anketani töldiring — baza töliqliği <b>80%</b> ga yetadi. Rasm va ota-ona kontaktlaridan boşlang.`)
        : tr(`База заполнена на <b>${h.pct}%</b> — отличный результат. Поддерживайте актуальность контактов и адресов.`,
             `Baza <b>${h.pct}%</b> töldirilgan — ajoyib natija. Kontakt va manzillarni dolzarb saqlang.`);
    const hint = bd.rows.length
      ? bd.rows.map(r => `<div class="ppc-hint-r"><span>${esc(r[0])}</span><b>+${r[1]}</b></div>`).join("")
      : `<div class="ppc-hint-r"><span>${esc(tr("Сегодня записей пока нет", "Bugun yozuvlar hozirça yöq"))}</span><b>0</b></div>`;
    return `<div class="ppc-pane">
      <div class="ppc-idrow">
        <div class="ppc-ava"><div class="ppc-ava-in">${avatarInner(u)}</div><span class="ppc-ava-dot" title="${esc(tr("В сети", "Onlayn"))}"></span></div>
        <div class="ppc-idtxt">
          <div class="ppc-lbl">${esc(tr("Сотрудник", "Xodim"))}</div>
          <div class="ppc-name">${esc(u.name || "—")}</div>
          <div class="ppc-lbl" style="margin-top:10px">${esc(tr("Роль", "Rol"))}</div>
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
          <button type="button" class="ppc-delta ${bd.total ? "" : "zero"}" id="ppcDelta">
            ${bd.total ? IC.up : IC.clock}<span>${bd.total ? "+" + bd.total : "0"}</span>
            <span style="font-weight:700;opacity:.85">${esc(tr("сегодня", "bugun"))}</span>
          </button>
          <div class="ppc-hint" role="tooltip"><div class="ppc-hint-t">${esc(tr("Записи за сегодня", "Bugungi yozuvlar"))}</div>${hint}</div>
        </div>
      </div>
      <div class="ppc-stackrow">
        <div class="ppc-stack">
          ${recent.map(s => `<button type="button" data-ppc-student="${esc(s.id)}" title="${esc(s.name)}">${s.photo ? `<img src="${esc(s.photo)}" alt="${esc(s.name)}" loading="lazy">` : esc(initials(s.name))}</button>`).join("")}
          ${rest > 0 ? `<button type="button" class="ppc-more" data-ppc-all="1">+${rest > 99 ? "99" : rest}</button>` : ""}
          ${!recent.length ? `<span style="font-size:11.5px;font-weight:600;color:var(--ink2)">${esc(tr("Студентов пока нет", "Talabalar hozirça yöq"))}</span>` : ""}
        </div>
        <button type="button" class="ppc-all" data-ppc-all="1">${esc(tr("Все студенты", "Barça talabalar"))}${IC.arrow}</button>
      </div>
      <div class="ppc-health">
        <div class="ppc-health-top">
          <span class="ppc-pct">${h.pct}%</span>
          <span class="ppc-track"><i class="ppc-fill" data-w="${h.pct}" style="background:${bar}"></i></span>
          <span class="ppc-health-cap">${esc(tr("анкет заполнено", "anketa töldirilgan"))} (${h.complete}/${h.total})</span>
        </div>
        <div class="ppc-chips">
          <button type="button" class="ppc-chip" data-ppc-gap="photo">${esc(tr("Без фото", "Rasmsiz"))} <b style="color:${h.noPhoto ? "#ef4444" : "#10b981"}">${h.noPhoto}</b></button>
          <button type="button" class="ppc-chip" data-ppc-gap="birth">${esc(tr("Без даты рождения", "Tuğilgan sanasiz"))} <b style="color:${h.noBirth ? "#ef4444" : "#10b981"}">${h.noBirth}</b></button>
          <button type="button" class="ppc-chip" data-ppc-gap="parent">${esc(tr("Без контактов родителей", "Ota-ona kontaktisiz"))} <b style="color:${h.noParent ? "#ef4444" : "#10b981"}">${h.noParent}</b></button>
          <button type="button" class="ppc-chip" data-ppc-gap="addr">${esc(tr("Без адреса", "Manzilsiz"))} <b style="color:${h.noAddr ? "#ef4444" : "#10b981"}">${h.noAddr}</b></button>
        </div>
      </div>
      <div class="ppc-note"><span class="ppc-note-ico">${IC.spark}</span><span>${note}</span></div>
    </div>`;
  }

  function paneTasks(u) {
    const tiles = attentionTiles(u), tasks = myTasks(u);
    const late = tasks.filter(t => { const d = dayDiff(t.deadline); return d !== null && d < 0; }).length;
    const tilesHtml = tiles.map(t => `<button type="button" class="ppc-tile" style="--tc:${t.c}" data-ppc-go="${t.go}">
        <span class="ppc-tile-ico">${t.icon}</span>
        <span style="min-width:0"><span class="ppc-tile-n">${t.n}</span><span class="ppc-tile-d">${esc(t.d)}</span></span>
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
          <button type="button" class="ppc-open-btn" data-ppc-task="${esc(t.raw.id)}">${esc(tr("Открыть", "Oçiş"))}${IC.arrow}</button>
        </div>
      </div>`;
    }).join("") : `<div class="ppc-empty">
        <div class="ppc-empty-ico">${IC.ok}</div>
        <div class="ppc-empty-t">${esc(tr("Активных задач нет", "Faol vazifalar yöq"))}</div>
        <div class="ppc-empty-s">${esc(tr("Все поручения закрыты. Новые задачи появятся здесь автоматически.", "Barça topşiriqlar yopilgan. Yangi vazifalar şu yerda avtomatik paydo böladi."))}</div>
      </div>`;
    const note = late > 0
      ? tr(`<b>${late}</b> задач с истёкшим сроком. Начните день с них — это быстрее всего поднимет ваш KPI.`, `<b>${late}</b> vazifa muddati ötgan. Kunni oşalardan boşlang — bu KPI ni eng tez kötaradi.`)
      : tasks.length
        ? tr(`В работе <b>${tasks.length}</b> задач, просрочек нет. Отличный темп — держите ритм.`, `Işda <b>${tasks.length}</b> vazifa bor, keçikkişlar yöq. Ajoyib sur’at — ritmni saqlang.`)
        : tr("Свободный фронт работ. Загляните в план обходов — там всегда есть следующий полезный шаг.", "Iş fronti boş. Obxodlar rejasiga qarang — u yerda doim navbatdagi foydali qadam bor.");
    return `<div class="ppc-pane">
      <div class="ppc-sect" style="margin-top:2px"><span class="ppc-sect-t">${esc(tr("Требует внимания", "E’tibor talab qiladi"))}</span><span class="ppc-count">${tiles.reduce((a, t) => a + t.n, 0)}</span></div>
      <div class="ppc-grid">${tilesHtml}</div>
      <div class="ppc-sect"><span class="ppc-sect-t">${esc(tr("Активные задачи", "Faol vazifalar"))}</span><span class="ppc-count">${tasks.length}${late ? ` · ${late} ${esc(tr("просрочено", "keçikkan"))}` : ""}</span></div>
      ${tasksHtml}
      <div class="ppc-note"><span class="ppc-note-ico">${IC.spark}</span><span>${note}</span></div>
    </div>`;
  }

  function gaugeHtml(total) {
    const R = 34, C = 2 * Math.PI * R;
    const col = total >= 75 ? "var(--a)" : total >= 50 ? "#f59e0b" : "#ef4444";
    return `<div class="ppc-gauge">
      <svg width="82" height="82" viewBox="0 0 82 82">
        <circle cx="41" cy="41" r="${R}" fill="none" stroke="var(--ln)" stroke-width="8"/>
        <circle cx="41" cy="41" r="${R}" fill="none" stroke="${col}" stroke-width="8" stroke-linecap="round"
          stroke-dasharray="${C}" stroke-dashoffset="${C}" data-ring="${(C * (1 - total / 100)).toFixed(1)}"
          style="transition:stroke-dashoffset 1s cubic-bezier(.22,1,.36,1)"/>
      </svg>
      <div class="ppc-gauge-v">${total}<small>/ 100</small></div>
    </div>`;
  }

  function paneKpi(u) {
    const admin = isAdminLike(u);
    if (!admin) S.kpi.userId = u.id;
    const opts = roleOptions();
    if (!opts.some(o => o.v === S.kpi.role)) S.kpi.role = "all";
    const f = (label, inner) => `<div class="ppc-f"><span class="ppc-f-l">${esc(label)}</span>${inner}</div>`;
    const filters = admin
      ? `<div class="ppc-filters">
          ${f(tr("Поиск сотрудника", "Xodimni qidiriş"), `<span class="ppc-search">${IC.search}<input class="ppc-inp" id="ppcQ" type="text" value="${esc(S.kpi.q)}" placeholder="${esc(tr("Имя или логин…", "Ism yoki login…"))}"></span>`)}
          ${f(tr("Роль", "Rol"), `<span id="ppcRoleSel"></span>`)}
          ${f(tr("Сотрудник", "Xodim"), `<span id="ppcUserSel"></span>`)}
          ${f(tr("Период", "Davr"), `<span id="ppcPeriodSel"></span>`)}
          ${f(tr("Сортировка рейтинга", "Reyting saralovi"), `<span id="ppcSortSel"></span>`)}
          <div class="ppc-f-row">
            <button type="button" class="ppc-toggle ${S.kpi.compare ? "on" : ""}" id="ppcCmp"><i></i>${esc(tr("Средний балл", "Örtacha ball"))}</button>
            <button type="button" class="ppc-fbtn" id="ppcReset">${IC.reset}${esc(tr("Сбросить", "Tozalaş"))}</button>
            <button type="button" class="ppc-fbtn pri" id="ppcCsv">${IC.dl}${esc(tr("Экспорт CSV", "CSV yuklab oliş"))}</button>
          </div>
        </div>`
      : `<div class="ppc-filters">
          ${f(tr("Период", "Davr"), `<span id="ppcPeriodSel"></span>`)}
          <div class="ppc-f"><span class="ppc-f-l">${esc(tr("Действия", "Amallar"))}</span>
            <div style="display:flex;gap:8px;align-items:center;height:36px">
              <button type="button" class="ppc-toggle ${S.kpi.compare ? "on" : ""}" id="ppcCmp"><i></i>${esc(tr("Средний балл", "Örtacha ball"))}</button>
              <button type="button" class="ppc-fbtn pri" id="ppcCsv">${IC.dl}CSV</button>
            </div>
          </div>
        </div>`;
    return `<div class="ppc-pane">${filters}<div id="ppcKpiOut"></div></div>`;
  }

  function kpiTarget() {
    const own = me();
    if (!isAdminLike(own)) return own;
    const list = users().filter(x => x && !isAdminLike(x));
    return list.find(x => x.id === S.kpi.userId) || list[0] || own;
  }
  function filteredStaff() {
    const q = S.kpi.q.trim().toLowerCase();
    return users().filter(x => x && !isAdminLike(x) && roleMatches(x, S.kpi.role) &&
      (!q || String(x.name || "").toLowerCase().includes(q) || String(x.login || "").toLowerCase().includes(q)));
  }
  function refreshUserSelect() {
    if (!userSelApi) return;
    const list = filteredStaff();
    if (!list.length) { S.kpi.userId = ""; userSelApi.setOptions([], ""); return; }
    if (!list.some(x => x.id === S.kpi.userId)) S.kpi.userId = list[0].id;
    userSelApi.setOptions(list.map(x => ({ v: x.id, l: x.name })), S.kpi.userId);
  }

  function refreshKpiOut() {
    const out = root && root.querySelector("#ppcKpiOut");
    if (!out) return;
    const own = me(), target = kpiTarget();
    if (!target) {
      out.innerHTML = `<div class="ppc-empty"><div class="ppc-empty-ico">${IC.chart}</div>
        <div class="ppc-empty-t">${esc(tr("Нет данных", "Ma’lumot yöq"))}</div>
        <div class="ppc-empty-s">${esc(tr("Измените фильтры, чтобы увидеть KPI сотрудников.", "Xodimlar KPI sini köriş uçun filtrlarni özgartiring."))}</div></div>`;
      return;
    }
    const roleVal = canonRole(target);
    const k = kpiFor(target, S.kpi.period);
    const peers = kpiPeers(roleVal, S.kpi.period);
    const rank = peers.findIndex(p => p.u.id === target.id) + 1;
    const avg = S.kpi.compare ? kpiAverage(roleVal, S.kpi.period) : null;
    const pl = S.kpi.period === "week" ? tr("за 7 дней", "7 kun içida") : S.kpi.period === "month" ? tr("за 30 дней", "30 kun içida") : tr("за всё время", "barça vaqt");
    const metrics = k.defs.map(d => {
      const pct = Math.round(d.p / d.max * 100);
      const mark = avg && avg[d.k] !== undefined ? `<span class="ppc-avg" style="left:${Math.round(avg[d.k] * 100)}%"></span>` : "";
      return `<div class="ppc-metric" style="--mc:${d.c}">
        <div class="ppc-metric-top">
          <span class="ppc-metric-n"><i class="ppc-dot"></i>${esc(d.n)}</span>
          <span class="ppc-metric-v">${esc(String(d.v))} · <b>${d.p}</b>/${d.max} ${esc(tr("б.", "b."))}</span>
        </div>
        <div class="ppc-mbar"><i data-w="${pct}"></i>${mark}</div>
        <div class="ppc-mini" style="margin-top:6px">${esc(d.hint)}</div>
      </div>`;
    }).join("");

    // Полный список: показываем ВСЕХ сотрудников роли, без обрезки до 8.
    let board = "";
    if (isAdminLike(own)) {
      let list = peers.slice();
      if (S.kpi.sort === "name") list.sort((a, b) => String(a.u.name).localeCompare(String(b.u.name)));
      else if (S.kpi.sort === "students" || S.kpi.sort === "posts") {
        const val = p => { const d = p.k.defs.find(x => x.k === S.kpi.sort); return d ? Number(d.v) || 0 : 0; };
        list.sort((a, b) => val(b) - val(a));
      }
      const q = S.kpi.q.trim().toLowerCase();
      if (q) list = list.filter(p => String(p.u.name).toLowerCase().includes(q) || String(p.u.login || "").toLowerCase().includes(q));
      board = `<div class="ppc-sect"><span class="ppc-sect-t">${esc(tr("Рейтинг сотрудников", "Xodimlar reytingi"))}</span><span class="ppc-count">${list.length}</span></div>
        <div class="ppc-board">${list.map((p, i) => `<button type="button" class="ppc-lb ${p.u.id === target.id ? "on" : ""}" data-ppc-pick="${esc(p.u.id)}">
          <span class="ppc-lb-n">${i + 1}</span><span class="ppc-lb-name">${esc(p.u.name)}</span>
          <span class="ppc-lb-bar"><i style="width:${p.k.total}%"></i></span><span class="ppc-lb-v">${p.k.total}</span>
        </button>`).join("") || `<div class="ppc-mini" style="padding:8px 2px">${esc(tr("Ничего не найдено", "Heç narsa topilmadi"))}</div>`}</div>`;
    } else if (peers.length > 1) {
      board = `<div class="ppc-sect"><span class="ppc-sect-t">${esc(tr("Ваша позиция среди коллег", "Hamkasblar orasidagi örningiz"))}</span><span class="ppc-count">${rank} / ${peers.length}</span></div>
        <div class="ppc-board">${peers.map((p, i) => `<div class="ppc-lb ${p.u.id === target.id ? "on" : ""}" style="cursor:default">
          <span class="ppc-lb-n">${i + 1}</span><span class="ppc-lb-name">${esc(p.u.id === own.id ? tr("Вы", "Siz") : p.u.name)}</span>
          <span class="ppc-lb-bar"><i style="width:${p.k.total}%"></i></span><span class="ppc-lb-v">${p.k.total}</span>
        </div>`).join("")}</div>`;
    }

    out.innerHTML = `<div class="ppc-score">${gaugeHtml(k.total)}
        <div style="min-width:0">
          <div class="ppc-score-t">${esc(target.name)}</div>
          <div class="ppc-score-s">${esc(roleLabel(target))} · ${esc(pl)}${avg ? `<br>${esc(tr("Средний по роли", "Rol böyiça örtacha"))}: <b>${Math.round(avg.total)}</b>` : ""}</div>
          ${rank ? `<span class="ppc-rank">${IC.chart}${esc(tr("Место", "Örin"))} ${rank} ${esc(tr("из", "/"))} ${peers.length}</span>` : ""}
        </div>
      </div>${metrics}${board}
      <div class="ppc-note"><span class="ppc-note-ico">${IC.spark}</span><span>${
        k.total >= 75
          ? tr(`Показатель <b>${k.total}/100</b> — вы в зелёной зоне. Удерживайте темп по дневнику и обходам.`, `Körsatkiç <b>${k.total}/100</b> — siz yuqori zonada. Kundalik va obxodlar sur’atini saqlang.`)
          : tr(`До верхней зоны (<b>75</b>) не хватает <b>${Math.max(0, 75 - k.total)}</b> баллов. Быстрее всего их дают обходы жилья и записи дневника.`, `Yuqori zonaga (<b>75</b>) <b>${Math.max(0, 75 - k.total)}</b> ball yetmaydi. Eng tez ballni turar joy obxodlari va kundalik yozuvlari beradi.`)
      }</span></div>`;
    animateBars(out);
  }

  function bindKpiControls() {
    const perHost = root.querySelector("#ppcPeriodSel");
    if (perHost) makeSelect(perHost, [
      { v: "all", l: tr("Всё время", "Barça vaqt") },
      { v: "month", l: tr("30 дней", "30 kun") },
      { v: "week", l: tr("7 дней", "7 kun") }
    ], S.kpi.period, v => { S.kpi.period = v; refreshKpiOut(); });
    const cmp = root.querySelector("#ppcCmp");
    if (cmp) cmp.onclick = () => { S.kpi.compare = !S.kpi.compare; cmp.classList.toggle("on", S.kpi.compare); refreshKpiOut(); sound("tap"); };
    const csv = root.querySelector("#ppcCsv");
    if (csv) csv.onclick = exportCsv;
    if (!isAdminLike(me())) return;
    const q = root.querySelector("#ppcQ");
    if (q) q.addEventListener("input", () => { S.kpi.q = q.value; refreshUserSelect(); refreshKpiOut(); });
    const roleHost = root.querySelector("#ppcRoleSel");
    if (roleHost) makeSelect(roleHost, roleOptions(), S.kpi.role, v => { S.kpi.role = v; S.kpi.userId = ""; refreshUserSelect(); refreshKpiOut(); });
    const userHost = root.querySelector("#ppcUserSel");
    if (userHost) { userSelApi = makeSelect(userHost, [], S.kpi.userId, v => { S.kpi.userId = v; refreshKpiOut(); }, tr("Никого не найдено", "Heç kim topilmadi")); refreshUserSelect(); }
    const sortHost = root.querySelector("#ppcSortSel");
    if (sortHost) makeSelect(sortHost, [
      { v: "total", l: tr("По итоговому KPI", "Yakuniy KPI böyiça") },
      { v: "name", l: tr("По имени", "Ism böyiça") },
      { v: "students", l: tr("По студентам", "Talabalar böyiça") },
      { v: "posts", l: tr("По постам", "Postlar böyiça") }
    ], S.kpi.sort, v => { S.kpi.sort = v; refreshKpiOut(); });
    const rst = root.querySelector("#ppcReset");
    if (rst) rst.onclick = () => { S.kpi = { role: "all", userId: "", sort: "total", period: "all", compare: false, q: "" }; renderPane(); sound("tap"); };
  }

  function animateBars(scope) {
    requestAnimationFrame(() => {
      (scope || root).querySelectorAll("[data-w]").forEach(el => { el.style.width = Math.max(0, Math.min(100, Number(el.dataset.w) || 0)) + "%"; });
      (scope || root).querySelectorAll("[data-ring]").forEach(el => { el.style.strokeDashoffset = el.dataset.ring; });
    });
  }
  function moveIndicator() {
    if (!root) return;
    const ind = root.querySelector(".ppc-tab-ind");
    const act = root.querySelector('.ppc-tab[aria-selected="true"]');
    if (!ind || !act) return;
    ind.style.left = act.offsetLeft + "px";
    ind.style.width = act.offsetWidth + "px";
  }
  function renderPane() {
    const u = me(); if (!u || !root) return;
    destroySelects(); userSelApi = null;
    const body = root.querySelector(".ppc-body");
    body.innerHTML = S.tab === "profile" ? paneProfile(u) : S.tab === "tasks" ? paneTasks(u) : paneKpi(u);
    body.scrollTop = 0;
    if (S.tab === "kpi") { bindKpiControls(); refreshKpiOut(); } else animateBars(body);
    body.addEventListener("scroll", closeAllSelects, { passive: true });
    requestAnimationFrame(moveIndicator);
    setTimeout(moveIndicator, 360);
  }
  function setTab(id) {
    if (S.tab === id) return;
    S.tab = id;
    root.querySelectorAll(".ppc-tab").forEach(b => b.setAttribute("aria-selected", String(b.dataset.tab === id)));
    sound("tap"); renderPane();
  }

  /* ---------------- действия ---------------- */
  function goStudents() { closeModal(); if (typeof switchTab === "function") switchTab("students"); sound("tap"); }
  function openStudent(id) {
    closeModal();
    if (typeof switchTab === "function") switchTab("students");
    setTimeout(() => { try { if (typeof openStudentModal === "function") openStudentModal(id); } catch (_) {} }, 280);
  }
  function openTask(id) {
    closeModal();
    if (typeof switchTab === "function") switchTab("calendar");
    setTimeout(() => {
      try {
        if (typeof activeChatTabId !== "undefined") window.activeChatTabId = "tasks";
        if (typeof activeTaskDiscussionId !== "undefined") window.activeTaskDiscussionId = id;
        if (typeof openTaskDiscussion === "function") openTaskDiscussion(id);
        else if (typeof toggleChatDrawer === "function") toggleChatDrawer(true);
      } catch (_) {}
    }, 280);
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
    const h = healthOf(scopedStudents(me()));
    const map = {
      photo: [h.noPhoto, tr("без фото", "rasmsiz")],
      birth: [h.noBirth, tr("без даты рождения", "tuğilgan sanasiz")],
      parent: [h.noParent, tr("без контактов родителей", "ota-ona kontaktisiz")],
      addr: [h.noAddr, tr("без адреса", "manzilsiz")]
    };
    const v = map[kind] || [0, ""];
    toast(`${v[0]} ${tr("карточек", "karta")} ${v[1]} — ${tr("открываю раздел «Студенты»", "«Talabalar» bölimini oçyapman")}`);
    goStudents();
  }
  function exportCsv() {
    const own = me(), rows = [];
    if (isAdminLike(own)) {
      rows.push([tr("Сотрудник", "Xodim"), tr("Логин", "Login"), tr("Роль", "Rol"), tr("Период", "Davr"), tr("Итоговый KPI", "Yakuniy KPI")]);
      kpiPeers(S.kpi.role, S.kpi.period).forEach(p => rows.push([p.u.name, p.u.login || p.u.id, roleLabel(p.u), S.kpi.period, p.k.total]));
    } else {
      const k = kpiFor(own, S.kpi.period);
      rows.push([tr("Метрика", "Metrika"), tr("Значение", "Qiymat"), tr("Баллы", "Ball"), tr("Максимум", "Maksimum")]);
      k.defs.forEach(d => rows.push([d.n, String(d.v), d.p, d.max]));
      rows.push([tr("Итого", "Jami"), "", k.total, 100]);
    }
    const csv = "\uFEFF" + rows.map(r => r.map(c => `"${String(c).replace(/"/g, '""')}"`).join(";")).join("\r\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    a.download = `MyTutors_KPI_${todayIso()}.csv`;
    a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1500);
    sound("save"); toast(tr("KPI выгружен в CSV", "KPI CSV ga yuklandi"));
  }

  /* ---------------- модалка ---------------- */
  function buildRoot() {
    if (root) return root;
    ensureStyles();
    root = document.createElement("div");
    root.id = ROOT_ID; root.className = "modal-backdrop ppc-hide";
    root.setAttribute("role", "dialog"); root.setAttribute("aria-modal", "true");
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
    root.innerHTML = `<div class="ppc-card">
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
    setTimeout(() => { moveIndicator(); const c = root.querySelector("#ppcClose"); if (c) c.focus({ preventScroll: true }); }, 80);
    sound("tap");
  }
  function onRootClick(e) {
    const t = e.target;
    if (t.closest("[data-ppc-all]")) return goStudents();
    const stu = t.closest("[data-ppc-student]"); if (stu) return openStudent(stu.dataset.ppcStudent);
    const gap = t.closest("[data-ppc-gap]"); if (gap) return gapInfo(gap.dataset.ppcGap);
    const go = t.closest("[data-ppc-go]"); if (go) return goSection(go.dataset.ppcGo);
    const task = t.closest("[data-ppc-task]"); if (task) return openTask(task.dataset.ppcTask);
    const pick = t.closest("[data-ppc-pick]");
    if (pick) { S.kpi.userId = pick.dataset.ppcPick; if (userSelApi) userSelApi.setValue(S.kpi.userId); refreshKpiOut(); sound("tap"); return; }
    if (t.closest("#ppcDelta")) { const w = root.querySelector("#ppcDeltaWrap"); if (w) w.classList.toggle("ppc-hint-on"); }
  }
  function closeModal() {
    if (!root || root.classList.contains("ppc-hide")) return;
    destroySelects(); userSelApi = null;
    root.classList.remove("ppc-open"); sound("tap");
    setTimeout(() => {
      root.classList.add("ppc-hide"); root.innerHTML = "";
      if (lastFocus && lastFocus.focus) { try { lastFocus.focus({ preventScroll: true }); } catch (_) {} }
    }, reduceMotion() ? 0 : 240);
  }
  document.addEventListener("keydown", e => {
    if (!root || root.classList.contains("ppc-hide")) return;
    if (e.key === "Escape") {
      if (root.querySelector(".ppc-sel-list")) { closeAllSelects(); return; }
      e.preventDefault(); closeModal(); return;
    }
    if ((e.key === "ArrowRight" || e.key === "ArrowLeft") && document.activeElement && document.activeElement.classList.contains("ppc-tab")) {
      e.preventDefault();
      const tabs = ["profile", "tasks", "kpi"], i = tabs.indexOf(S.tab);
      const n = e.key === "ArrowRight" ? (i + 1) % 3 : (i + 2) % 3;
      setTab(tabs[n]);
      const b = root.querySelector(`[data-tab="${tabs[n]}"]`); if (b) b.focus();
    }
    if (e.key === "Tab") {
      const f = root.querySelectorAll('button,input,[tabindex]:not([tabindex="-1"])');
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  window.addEventListener("resize", () => { if (root && !root.classList.contains("ppc-hide")) { closeAllSelects(); moveIndicator(); } }, { passive: true });

  /* ---------------- ссылка на имени ---------------- */
  function wrapNameIn(host) {
    const u = me(); if (!u || !u.name || !host) return false;
    if (host.querySelector(".ppc-name-link")) return false;
    const walker = document.createTreeWalker(host, NodeFilter.SHOW_TEXT, null);
    let node, target = null;
    while ((node = walker.nextNode())) {
      if (String(node.nodeValue || "").includes(u.name)) { target = node; break; }
    }
    if (!target) return false;
    const text = target.nodeValue, idx = text.indexOf(u.name);
    const before = document.createTextNode(text.slice(0, idx));
    const after = document.createTextNode(text.slice(idx + u.name.length));
    const link = document.createElement("span");
    link.className = "ppc-name-link";
    link.setAttribute("role", "button"); link.setAttribute("tabindex", "0");
    link.setAttribute("title", tr("Открыть мой профиль", "Mening profilimni oçiş"));
    link.textContent = u.name;
    const parent = target.parentNode;
    parent.insertBefore(before, target);
    parent.insertBefore(link, target);
    parent.insertBefore(after, target);
    parent.removeChild(target);
    const open = ev => { ev.preventDefault(); ev.stopPropagation(); openModal("profile"); };
    link.addEventListener("click", open, true);
    link.addEventListener("keydown", ev => { if (ev.key === "Enter" || ev.key === " ") open(ev); });
    return true;
  }
  function bindNameLinks() {
    const u = me(); if (!u || !u.name) return;
    const dash = document.getElementById("view-dashboard");
    if (dash) {
      let host = null;
      Array.from(dash.querySelectorAll("h1,h2,h3,.dash-title,.page-title,.welcome-title,div,span,p")).forEach(el => {
        if (el.closest("#" + ROOT_ID)) return;
        if (el.closest('[class*="dropdown"],[class*="menu"],.modal-backdrop')) return;
        const txt = (el.textContent || "").trim();
        if (!txt.includes(u.name)) return;
        if (!/kelibsiz|добро пожаловать|welcome/i.test(txt)) return;
        if (Array.from(el.children).some(c => (c.textContent || "").includes(u.name))) return;
        host = el;
      });
      if (host) wrapNameIn(host);
    }
    const header = document.querySelector("header.topbar") || document.querySelector(".topbar");
    if (header) {
      let chip = null;
      Array.from(header.querySelectorAll("span,div,strong,b,p")).forEach(el => {
        if (el.closest('[class*="dropdown"],[class*="menu"],.modal-backdrop')) return;
        if ((el.textContent || "").trim() !== u.name) return;
        if (Array.from(el.children).some(c => (c.textContent || "").trim() === u.name)) return;
        chip = el;
      });
      if (chip) wrapNameIn(chip);
    }
  }
  let bindT = null;
  function scheduleBind() { if (bindT) return; bindT = setTimeout(() => { bindT = null; try { bindNameLinks(); } catch (_) {} }, 200); }
  if (typeof MutationObserver !== "undefined") {
    new MutationObserver(scheduleBind).observe(document.body, { childList: true, subtree: true });
  }
  ["renderAllViews", "renderDashboard", "updateHeaderAndGreeting", "setLanguage"].forEach(fn => {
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
    w.__ppcWrapped = true; window[fn] = w;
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
    w.__ppcWrapped = true; window.renderGlobalSearchResults = w;
  }

  window.openMyProfileCard = openModal;
  window.closeMyProfileCard = closeModal;

  ensureStyles();
  scheduleBind();
  if (me()) bindNameLinks();
})();
