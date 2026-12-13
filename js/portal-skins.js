// ==================== MYTUTORS PORTAL SKINS v6 (js/portal-skins.js) ====================
// Замените файл целиком. Aurora Glass (+ Classic). Только визуальный слой.
// v6 — «плоское стекло»:
//  • стекло и тень ТОЛЬКО у виджетов верхнего уровня, модалок и реальных всплывающих панелей;
//  • вложенные блоки/строки/секции — плоские: без теней, без blur, без «плашки в плашке»;
//  • реальные оверлеи определяются по computed-стилю (position+z-index), а не по маскам классов;
//  • мягкие тени, тонкие полупрозрачные обводки, фирменные скроллбары;
//  • палитра-ремап CSSOM: оранжевые акценты модулей → фиолетовая гамма скина (обратимо).
(function initPortalSkins() {
  if (window.__portalSkinsLoaded) return;
  window.__portalSkinsLoaded = true;

  const SKIN_KEY = "mytutors_portal_skin_v1_";
  const STYLE_ID = "portalSkinLayer";
  const UI_STYLE_ID = "portalSkinUiStyles";
  const POP_ATTR = "data-aurora-pop";

  function tr(ru, oz) {
    if (typeof window.t === "function") { try { return window.t(ru, oz); } catch (_) {} }
    return (typeof currentLang !== "undefined" && currentLang === "oz") ? oz : ru;
  }
  function getMe() { try { return typeof currentUser !== "undefined" ? currentUser : null; } catch (_) { return null; } }
  function esc(s) { return String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function isDark() { try { return document.body.classList.contains("dark"); } catch (_) { return false; } }

  const P = ['html[data-skin="aurora"]', 'html[data-skin="aurora"] #appShell'];
  function sel(list) {
    const out = [];
    P.forEach(p => list.forEach(s => out.push(`${p} ${s}`)));
    return out.join(",\n    ");
  }

  const FIELD_WRAPS = [
    [".form-input:has(input)", "input"],
    [".form-input:has(textarea)", "textarea"],
    [".form-input:has(select)", "select"],
    ['[class*="search"]:has(input)', "input"],
    ['[class*="input-wrap"]:has(input)', "input"],
    ['[class*="field-wrap"]:has(input)', "input"],
    ['[class*="select-wrap"]:has(select)', "select"]
  ];
  const WRAP_SELS = FIELD_WRAPS.map(x => x[0]);
  const INNER_SELS = FIELD_WRAPS.map(x => `${x[0]} ${x[1]}`);

  const FLAT_ROWS = [
    ".bday-chip-card", ".dws-row", ".lo-feed-row", ".lo-stop", ".tgb-pref-row", ".tgb-step",
    ".srp-card", ".srp-panel", ".attention-card", ".risk-stat-pill", ".clq-pro-row",
    ".dlp-story-list-row", ".psk-card"
  ];

  const AURORA_CSS = `
    @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&display=swap');

    html[data-skin="aurora"]{
      --bg:#f2eeff;
      --surface:rgba(255,255,255,.74);
      --surface-alt:rgba(124,92,255,.055);
      --border:rgba(124,92,255,.14);
      --text:#221d3d; --text-muted:#6d6889;
      --accent:#7c5cff !important; --accent-rgb:124,92,255 !important;
      --skin-bg:
        radial-gradient(58% 66% at 10% 6%, rgba(124,92,255,.17), transparent 62%),
        radial-gradient(48% 56% at 92% 16%, rgba(56,189,248,.14), transparent 62%),
        radial-gradient(62% 58% at 52% 104%, rgba(244,114,182,.11), transparent 62%),
        #f2eeff;
      --skin-topbar:rgba(255,255,255,.80);
      --skin-overlay:rgba(255,255,255,.975);
      --skin-overlay-border:rgba(124,92,255,.16);
      --skin-field-bg:rgba(255,255,255,.86);
      --skin-field-border:rgba(124,92,255,.20);
      --skin-card-shadow:0 1px 2px rgba(34,29,61,.035), 0 10px 28px rgba(34,29,61,.055);
      --skin-pop-shadow:0 10px 34px rgba(34,29,61,.13);
      --skin-btn-shadow:0 2px 8px rgba(124,92,255,.14);
      --skin-hover-glow:0 8px 20px rgba(124,92,255,.24);
      --skin-tint:rgba(124,92,255,.10);
      --skin-radius:20px; --skin-field-radius:11px; --skin-btn-radius:11px;
      --skin-font:'Manrope',Onest,system-ui,sans-serif;
      --skin-scroll:rgba(124,92,255,.26);
      --skin-scroll-hover:rgba(124,92,255,.44);
    }
    html[data-skin="aurora"] body{
      --accent:#7c5cff !important; --accent-rgb:124,92,255 !important;
      font-family:var(--skin-font) !important;
      background:var(--skin-bg) !important;
      background-attachment:fixed !important;
    }
    html[data-skin="aurora"] body.dark{
      --bg:#141127;
      --surface:rgba(40,35,70,.72);
      --surface-alt:rgba(255,255,255,.045);
      --border:rgba(255,255,255,.10);
      --text:#eceaff; --text-muted:#a29dc4;
      --accent:#a78bfa !important; --accent-rgb:167,139,250 !important;
      --skin-bg:
        radial-gradient(58% 66% at 10% 6%, rgba(124,92,255,.26), transparent 62%),
        radial-gradient(48% 56% at 92% 16%, rgba(56,189,248,.13), transparent 62%),
        #141127;
      --skin-topbar:rgba(20,17,39,.80);
      --skin-overlay:rgba(30,26,56,.975);
      --skin-overlay-border:rgba(255,255,255,.12);
      --skin-field-bg:rgba(255,255,255,.06);
      --skin-field-border:rgba(255,255,255,.14);
      --skin-card-shadow:0 1px 2px rgba(0,0,0,.22), 0 10px 28px rgba(0,0,0,.28);
      --skin-pop-shadow:0 12px 38px rgba(0,0,0,.48);
      --skin-btn-shadow:0 2px 8px rgba(0,0,0,.28);
      --skin-hover-glow:0 8px 20px rgba(124,92,255,.38);
      --skin-tint:rgba(167,139,250,.14);
      --skin-scroll:rgba(167,139,250,.30);
      --skin-scroll-hover:rgba(167,139,250,.5);
    }

    html[data-skin="aurora"] h1, html[data-skin="aurora"] h2, html[data-skin="aurora"] h3,
    html[data-skin="aurora"] .card-title { letter-spacing:-.012em !important; }

    /* ---------- 1. Стекло только у виджетов верхнего уровня ---------- */
    ${sel([".bento-card"])} {
      background:var(--surface) !important;
      border:1px solid var(--border) !important;
      border-radius:var(--skin-radius) !important;
      box-shadow:var(--skin-card-shadow) !important;
      -webkit-backdrop-filter:blur(16px) saturate(1.25);
      backdrop-filter:blur(16px) saturate(1.25);
    }
    ${sel([".kpi-card"])} {
      border:1px solid rgba(255,255,255,.16) !important;
      border-radius:var(--skin-radius) !important;
      box-shadow:0 6px 18px rgba(34,29,61,.10) !important;
    }

    /* ---------- 2. Вложенные строки/секции — плоские, без теней и blur ---------- */
    ${sel(FLAT_ROWS)} {
      background:var(--surface-alt) !important;
      border:1px solid var(--border) !important;
      border-radius:12px !important;
      box-shadow:none !important;
      -webkit-backdrop-filter:none !important;
      backdrop-filter:none !important;
    }

    /* Жёсткий сброс «плашка в плашке» внутри модалок, панелей и карточек */
    html[data-skin="aurora"] :is(.modal-box, [${POP_ATTR}], .bento-card)
      :is(div, section, fieldset, ul, ol, li, header, footer, article, aside, span, p, label, h1, h2, h3, h4, table, thead, tbody, tr, td, th)
      :not([${POP_ATTR}]):not(.cs-menu):not(.dpd-pop):not(.modal-box):not(.kpi-card):not(.dlp-ripple) {
      box-shadow:none !important;
      -webkit-backdrop-filter:none !important;
      backdrop-filter:none !important;
    }
    /* Внутренние «карточки» внутри панелей растворяются — остаётся одна поверхность */
    html[data-skin="aurora"] :is(.modal-box, [${POP_ATTR}]) :is(.card, .bento-card, .modal-box) {
      background:transparent !important;
      border:none !important;
      border-radius:0 !important;
      box-shadow:none !important;
    }
    html[data-skin="aurora"] :is(.modal-box, [${POP_ATTR}]) :is(.modal-head, .modal-foot, .dws-head, .dws-foot, .tgb-head, .tpm-head, .ttm-head, .psk-head, .psk-foot) {
      background:transparent !important;
      border-color:var(--border) !important;
    }

    /* ---------- 3. Реальные всплывающие панели и модалки ---------- */
    html[data-skin="aurora"] .modal-box,
    html[data-skin="aurora"] [${POP_ATTR}] {
      background:var(--skin-overlay) !important;
      border:1px solid var(--skin-overlay-border) !important;
      border-radius:18px !important;
      box-shadow:var(--skin-pop-shadow) !important;
      -webkit-backdrop-filter:blur(26px) saturate(1.35) !important;
      backdrop-filter:blur(26px) saturate(1.35) !important;
      color:var(--text) !important;
    }
    html[data-skin="aurora"] .cs-menu, html[data-skin="aurora"] .dpd-pop {
      background:var(--skin-overlay) !important;
      border:1px solid var(--skin-overlay-border) !important;
      border-radius:14px !important;
      box-shadow:var(--skin-pop-shadow) !important;
      -webkit-backdrop-filter:blur(26px) saturate(1.35) !important;
      backdrop-filter:blur(26px) saturate(1.35) !important;
    }

    ${sel(["header.topbar", ".topbar"])} {
      background:var(--skin-topbar) !important;
      border-bottom:1px solid var(--border) !important;
      box-shadow:none !important;
      -webkit-backdrop-filter:blur(18px) saturate(1.2);
      backdrop-filter:blur(18px) saturate(1.2);
    }

    /* ---------- 4. Поля: одна поверхность, родные отступы ---------- */
    ${sel(WRAP_SELS)} {
      background:var(--skin-field-bg) !important;
      border:1px solid var(--skin-field-border) !important;
      border-radius:var(--skin-field-radius) !important;
      box-shadow:none !important;
    }
    ${sel(INNER_SELS)} {
      background:transparent !important;
      background-color:transparent !important;
      border:none !important;
      box-shadow:none !important;
      border-radius:0 !important;
      outline:none !important;
    }
    ${sel(['input[type="text"]', 'input[type="password"]', 'input[type="date"]', 'input[type="number"]',
           'input[type="search"]', 'input[type="tel"]', 'input[type="email"]', "select", "textarea",
           ".form-input", ".cs-trigger", ".dpd-trigger"])} {
      background:var(--skin-field-bg) !important;
      border:1px solid var(--skin-field-border) !important;
      border-radius:var(--skin-field-radius) !important;
      box-shadow:none !important;
      color:var(--text) !important;
      transition:border-color .15s, box-shadow .15s, background .15s;
    }
    ${sel(["textarea"])} { border-radius:13px !important; }
    ${sel(["input:focus", "textarea:focus", "select:focus", ".cs-trigger.open", ".dpd-trigger.open"])} {
      border-color:rgba(124,92,255,.5) !important;
      box-shadow:0 0 0 3px rgba(124,92,255,.13) !important;
      outline:none !important;
    }
    ${sel(WRAP_SELS.map(w => w.replace(":has(", ":focus-within:has(")))} {
      border-color:rgba(124,92,255,.5) !important;
      box-shadow:0 0 0 3px rgba(124,92,255,.13) !important;
    }

    /* ---------- 5. Выбранные значения / hover ---------- */
    ${sel([".cs-option.sel", ".cs-option.on", '.cs-option[aria-selected="true"]',
           ".subtab-btn.active", ".pill-tabs-sm .on"])} {
      background:var(--skin-tint) !important;
      color:var(--accent) !important;
      border-color:rgba(124,92,255,.26) !important;
    }
    ${sel([".cs-option:hover", ".dpd-day:hover:not(:disabled)",
           '[class*="dropdown"] button:hover', '[class*="menu"] button:hover'])} {
      background:var(--skin-tint) !important;
      color:var(--accent) !important;
    }

    /* ---------- 6. Кнопки ---------- */
    ${sel([".btn-orange", ".btn-blue", ".btn-green", ".btn-dark"])} {
      background:linear-gradient(135deg,#7c5cff,#a855f7) !important;
      border:1px solid rgba(255,255,255,.18) !important;
      border-radius:var(--skin-btn-radius) !important;
      box-shadow:var(--skin-btn-shadow) !important;
      color:#fff !important; font-weight:700 !important;
      transition:transform .16s ease, box-shadow .2s ease, filter .2s ease;
    }
    ${sel([".btn-orange:hover", ".btn-blue:hover", ".btn-green:hover", ".btn-dark:hover"])} {
      transform:translateY(-1px); filter:brightness(1.06);
      box-shadow:var(--skin-hover-glow) !important;
    }
    ${sel([".btn-orange:active", ".btn-blue:active", ".btn-green:active", ".btn-dark:active"])} {
      transform:translateY(0) scale(.985); filter:brightness(.97);
    }
    ${sel([".btn-export", ".subtab-btn"])} {
      background:var(--skin-field-bg) !important;
      border:1px solid var(--skin-field-border) !important;
      border-radius:var(--skin-btn-radius) !important;
      box-shadow:none !important;
      color:var(--text) !important;
      transition:transform .15s, border-color .15s, color .15s, background .15s, box-shadow .2s;
    }
    ${sel([".btn-export:hover", ".subtab-btn:hover"])} {
      transform:translateY(-1px);
      border-color:rgba(124,92,255,.42) !important;
      color:var(--accent) !important;
      background:var(--skin-tint) !important;
      box-shadow:0 4px 12px rgba(124,92,255,.14) !important;
    }
    ${sel([".icon-circle-btn"])} {
      background:var(--skin-field-bg) !important;
      border:1px solid var(--skin-field-border) !important;
      border-radius:999px !important;
      box-shadow:none !important;
      transition:transform .15s, border-color .15s, color .15s, background .15s;
    }
    ${sel([".icon-circle-btn:hover", ".icon-circle-btn.on", ".icon-circle-btn.active"])} {
      transform:translateY(-1px);
      border-color:rgba(124,92,255,.42) !important;
      color:var(--accent) !important;
      background:var(--skin-tint) !important;
    }
    ${sel([".badge-pill"])} { border-radius:999px !important; box-shadow:none !important; }

    /* Профиль-чип — одна родная пилюля */
    ${sel(['[class*="profile-chip"]', '[class*="user-chip"]', '[class*="profile-btn"]'])} {
      background:transparent !important; border:none !important; box-shadow:none !important;
    }

    ${sel(["table", "th", "td"])} { border-color:var(--border) !important; }
    html[data-skin="aurora"] #dashWrappedBtn {
      background:linear-gradient(135deg,#7c5cff,#a855f7) !important;
      box-shadow:var(--skin-btn-shadow) !important;
    }

    /* ---------- 7. Скроллбары в палитре скина ---------- */
    html[data-skin="aurora"] * {
      scrollbar-width:thin;
      scrollbar-color:var(--skin-scroll) transparent;
    }
    html[data-skin="aurora"] *::-webkit-scrollbar { width:9px; height:9px; }
    html[data-skin="aurora"] *::-webkit-scrollbar-track { background:transparent; border-radius:99px; }
    html[data-skin="aurora"] *::-webkit-scrollbar-thumb {
      background:var(--skin-scroll); border-radius:99px;
      border:2px solid transparent; background-clip:padding-box;
    }
    html[data-skin="aurora"] *::-webkit-scrollbar-thumb:hover { background:var(--skin-scroll-hover); background-clip:padding-box; }
    html[data-skin="aurora"] *::-webkit-scrollbar-corner { background:transparent; }

    @media (prefers-reduced-motion: reduce) {
      html[data-skin="aurora"] * { transition:none !important; }
    }
  `;

  const SKINS = [
    { id: "classic", ru: "Classic", oz: "Classic", dRu: "Текущий вид портала", dOz: "Portalning joriy körinişi", sw: ["#ff6b3d", "#ffffff"] },
    { id: "aurora", ru: "Aurora Glass", oz: "Aurora Glass", dRu: "Матовое стекло, мягкая глубина", dOz: "Mat şişa, yumşoq çuqurlik", sw: ["#7c5cff", "#e9e4ff"] }
  ];

  // ---------- Определение настоящих всплывающих панелей ----------
  const POP_HINT = /pop|menu|dropdown|panel|drawer|sheet|tooltip|flyout|picker|calendar|overlay|modal|dialog/i;
  const POP_SKIP_IDS = new Set([STYLE_ID, UI_STYLE_ID, "dlpWrappedModal", "dpAmbientCanvas", "authGuardSplash", "portalSkinModal"]);
  function clearPopTags() {
    document.querySelectorAll(`[${POP_ATTR}]`).forEach(el => el.removeAttribute(POP_ATTR));
  }
  function tagOverlays() {
    if (currentSkinId() !== "aurora") { clearPopTags(); return; }
    const nodes = new Set();
    Array.from(document.body.children).forEach(n => nodes.add(n));
    document.querySelectorAll("[class]").forEach(n => {
      const cn = typeof n.className === "string" ? n.className : (n.className && n.className.baseVal) || "";
      if (cn && POP_HINT.test(cn)) nodes.add(n);
    });
    nodes.forEach(el => {
      if (!(el instanceof HTMLElement)) return;
      if (POP_SKIP_IDS.has(el.id)) { el.removeAttribute(POP_ATTR); return; }
      if (el.classList.contains("modal-backdrop") || el.classList.contains("dlp-story-card") ||
          /toast|zen-exit|confetti|ripple/i.test(el.className || "")) { el.removeAttribute(POP_ATTR); return; }
      let cs; try { cs = getComputedStyle(el); } catch (_) { return; }
      const pos = cs.position;
      const z = parseInt(cs.zIndex, 10) || 0;
      const floating = (pos === "fixed" || pos === "absolute") && z >= 40;
      const visible = cs.display !== "none" && cs.visibility !== "hidden" && parseFloat(cs.opacity || "1") > 0.05;
      if (!floating || !visible) { el.removeAttribute(POP_ATTR); return; }
      const r = el.getBoundingClientRect();
      if (r.width >= 150 && r.height >= 72) el.setAttribute(POP_ATTR, "");
      else el.removeAttribute(POP_ATTR);
    });
  }

  // ---------- Палитра-ремап CSSOM (оранжевый акцент портала → фиолетовый) ----------
  const ORANGE_HEX = /#ff6b3d|#ff8a5c|#ff5a24|#ff7a45|#f97316|#fb923c|#ff6a3a/gi;
  const ORANGE_RGB = /255\s*,\s*107\s*,\s*61/g;
  const ORANGE_TEST = /#ff6b3d|#ff8a5c|#ff5a24|#ff7a45|#f97316|#fb923c|#ff6a3a|255\s*,\s*107\s*,\s*61/i;
  const _origins = new Map();
  let _remapping = false;

  function targetColors() {
    return isDark() ? { hex: "#a78bfa", rgb: "167,139,250" } : { hex: "#7c5cff", rgb: "124,92,255" };
  }
  function walkRules(rules, t) {
    for (let i = 0; i < rules.length; i++) {
      const r = rules[i];
      if (!r) continue;
      if (r.cssRules && r.cssRules.length) { walkRules(r.cssRules, t); continue; }
      if (!r.style || !r.style.length) continue;
      const props = [];
      for (let j = 0; j < r.style.length; j++) props.push(r.style[j]);
      let store = null;
      props.forEach(prop => {
        let val; try { val = r.style.getPropertyValue(prop); } catch (_) { return; }
        if (!val || !ORANGE_TEST.test(val)) return;
        const next = val.replace(ORANGE_HEX, t.hex).replace(ORANGE_RGB, t.rgb);
        if (next === val) return;
        if (!store) { store = _origins.get(r); if (!store) { store = new Map(); _origins.set(r, store); } }
        if (!store.has(prop)) store.set(prop, { v: val, p: r.style.getPropertyPriority(prop) });
        try { r.style.setProperty(prop, next, r.style.getPropertyPriority(prop)); } catch (_) {}
      });
    }
  }
  function remapAll() {
    const t = targetColors();
    _remapping = true;
    for (const sheet of Array.from(document.styleSheets)) {
      if (sheet.ownerNode && (sheet.ownerNode.id === STYLE_ID || sheet.ownerNode.id === UI_STYLE_ID)) continue;
      let rules; try { rules = sheet.cssRules; } catch (_) { continue; }
      if (!rules) continue;
      try { walkRules(rules, t); } catch (_) {}
    }
    requestAnimationFrame(() => { _remapping = false; });
  }
  function restoreAll() {
    _remapping = true;
    _origins.forEach((store, rule) => {
      store.forEach((orig, prop) => {
        try {
          if (orig.v) rule.style.setProperty(prop, orig.v, orig.p);
          else rule.style.removeProperty(prop);
        } catch (_) {}
      });
    });
    _origins.clear();
    requestAnimationFrame(() => { _remapping = false; });
  }
  function refreshRemap() {
    restoreAll();
    if (currentSkinId() === "aurora") remapAll();
  }

  // ---------- Применение скина ----------
  let _moving = false;
  function currentSkinId() {
    const me = getMe();
    try {
      const v = localStorage.getItem(SKIN_KEY + (me ? me.id : "guest"));
      if (v && SKINS.some(s => s.id === v)) return v;
    } catch (_) {}
    return "classic";
  }
  function keepLayerLast() {
    const st = document.getElementById(STYLE_ID);
    if (!st) return;
    if (st !== document.head.lastElementChild) {
      _moving = true;
      document.head.appendChild(st);
      requestAnimationFrame(() => { _moving = false; });
    }
  }
  function applySkin(id, silent) {
    const skin = SKINS.find(s => s.id === id) || SKINS[0];
    const me = getMe();
    try { localStorage.setItem(SKIN_KEY + (me ? me.id : "guest"), skin.id); } catch (_) {}
    let st = document.getElementById(STYLE_ID);
    if (skin.id === "classic") {
      document.documentElement.removeAttribute("data-skin");
      if (st) st.remove();
      clearPopTags();
      restoreAll();
    } else {
      document.documentElement.setAttribute("data-skin", skin.id);
      if (!st) { st = document.createElement("style"); st.id = STYLE_ID; document.head.appendChild(st); }
      st.textContent = AURORA_CSS;
      keepLayerLast();
      refreshRemap();
      tagOverlays();
    }
    if (!silent && typeof showToast === "function") showToast(tr("Скин применён", "Skin qöllandi"));
  }
  window.setPortalSkin = function (id) { applySkin(id); };

  // ---------- Наблюдатели ----------
  let _headT = null, _popT = null;
  function schedulePop() {
    if (_popT) return;
    _popT = setTimeout(() => { _popT = null; tagOverlays(); }, 180);
  }
  if (typeof MutationObserver !== "undefined") {
    new MutationObserver(() => {
      if (_moving || _remapping) return;
      keepLayerLast();
      if (currentSkinId() !== "aurora") return;
      schedulePop();
      if (_headT) return;
      _headT = setTimeout(() => { _headT = null; refreshRemap(); }, 300);
    }).observe(document.head, { childList: true, subtree: true, characterData: true });

    new MutationObserver(() => {
      if (currentSkinId() !== "aurora") return;
      schedulePop();
    }).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["class", "style", "hidden"] });

    new MutationObserver(() => {
      if (currentSkinId() !== "aurora" || _remapping) return;
      refreshRemap();
    }).observe(document.body, { attributes: true, attributeFilter: ["class"] });
  }
  window.addEventListener("resize", schedulePop, { passive: true });

  // ---------- UI переключателя ----------
  const IC = {
    palette: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21a9 9 0 1 1 9-9c0 2-1.5 3-3 3h-2a2 2 0 0 0-2 2v2c0 1-1 2-2 2z"/><circle cx="7.5" cy="11.5" r=".8"/><circle cx="11" cy="7.5" r=".8"/><circle cx="15.5" cy="9.5" r=".8"/></svg>`
  };
  function ensureSkinStyles() {
    if (document.getElementById(UI_STYLE_ID)) return;
    const st = document.createElement("style");
    st.id = UI_STYLE_ID;
    st.textContent = `
      #portalSkinModal{z-index:1600 !important}
      #portalSkinModal .modal-box{max-width:520px;width:min(95vw,520px)}
      .psk-head{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:15px 20px;border-bottom:1px solid var(--border)}
      .psk-body{padding:16px 20px;display:grid;grid-template-columns:1fr 1fr;gap:12px}
      @media(max-width:520px){.psk-body{grid-template-columns:1fr}}
      .psk-card{border:1px solid var(--border);border-radius:14px;padding:14px;cursor:pointer;background:var(--surface-alt);transition:border-color .15s, transform .15s;text-align:left;font-family:inherit}
      .psk-card:hover{transform:translateY(-2px);border-color:rgba(124,92,255,.4)}
      .psk-card.on{border-color:var(--accent,#ff6b3d);box-shadow:0 0 0 3px rgba(124,92,255,.12)}
      .psk-sw{display:flex;gap:6px;margin-bottom:10px}
      .psk-sw i{width:26px;height:26px;border-radius:8px;border:1px solid var(--border)}
      .psk-name{font-size:14px;font-weight:800;color:var(--text)}
      .psk-desc{font-size:11.5px;color:var(--text-muted);margin-top:3px;line-height:1.4}
      .psk-foot{padding:12px 20px;border-top:1px solid var(--border);display:flex;justify-content:flex-end}
    `;
    document.head.appendChild(st);
  }
  function openSkinModal() {
    ensureSkinStyles();
    let m = document.getElementById("portalSkinModal");
    if (!m) {
      m = document.createElement("div");
      m.id = "portalSkinModal";
      m.className = "modal-backdrop hidden";
      m.addEventListener("click", e => { if (e.target === m) m.classList.add("hidden"); });
      document.body.appendChild(m);
      document.addEventListener("keydown", e => { if (e.key === "Escape" && !m.classList.contains("hidden")) m.classList.add("hidden"); });
    }
    const cur = currentSkinId();
    m.innerHTML = `<div class="modal-box" onclick="event.stopPropagation()">
      <div class="psk-head">
        <div style="display:flex;align-items:center;gap:10px;">
          <span style="color:var(--accent,#ff6b3d);display:inline-flex;">${IC.palette}</span>
          <div>
            <div style="font-size:16px;font-weight:800;color:var(--text);">${tr("Оформление портала", "Portal ko'rinishi")}</div>
            <div style="font-size:12px;color:var(--text-muted);">${tr("Меняется только внешний вид — функционал полностью сохраняется", "Faqat taşqi köriniş özgaradi — funksional töliq saqlanadi")}</div>
          </div>
        </div>
        <button type="button" class="icon-circle-btn sm" onclick="document.getElementById('portalSkinModal').classList.add('hidden')">✕</button>
      </div>
      <div class="psk-body">
        ${SKINS.map(s => `<button type="button" class="psk-card ${s.id === cur ? "on" : ""}" data-psk="${s.id}">
          <span class="psk-sw"><i style="background:${s.sw[0]}"></i><i style="background:${s.sw[1]}"></i></span>
          <span class="psk-name">${esc(tr(s.ru, s.oz))}</span>
          <span class="psk-desc" style="display:block;">${esc(tr(s.dRu, s.dOz))}</span>
        </button>`).join("")}
      </div>
      <div class="psk-foot"><button type="button" class="btn-orange" onclick="document.getElementById('portalSkinModal').classList.add('hidden')">${tr("Готово", "Tayyor")}</button></div>
    </div>`;
    m.classList.remove("hidden");
    m.querySelectorAll("[data-psk]").forEach(c => {
      c.onclick = () => {
        applySkin(c.getAttribute("data-psk"), true);
        m.querySelectorAll(".psk-card").forEach(x => x.classList.toggle("on", x === c));
      };
    });
    schedulePop();
  }
  window.openPortalSkinModal = openSkinModal;

  function injectButtons() {
    const me = getMe();
    if (!me) return;
    const row = document.getElementById("dlpWidgetBtnRow");
    if (row && !document.getElementById("portalSkinBtn")) {
      const b = document.createElement("button");
      b.type = "button"; b.id = "portalSkinBtn"; b.className = "btn-export"; b.style.height = "40px";
      b.innerHTML = `${IC.palette}<span>${tr("Скин", "Skin")}</span>`;
      b.onclick = openSkinModal;
      row.appendChild(b);
    }
    const scope = document.querySelector("header.topbar") || document.body;
    const editBtn = Array.from(scope.querySelectorAll("button,a,[role='button']")).find(el => {
      const t = String(el.textContent || "").trim();
      const oc = String(el.getAttribute("onclick") || "");
      return (/cv/i.test(t) && /профил|profil/i.test(t)) || /openProfile|editProfile|openMyProfile/i.test(oc);
    });
    if (editBtn && editBtn.parentElement && !editBtn.parentElement.querySelector("#portalSkinMenuItem")) {
      const parent = editBtn.parentElement;
      const mi = document.createElement("button");
      mi.type = "button"; mi.id = "portalSkinMenuItem";
      mi.className = editBtn.className || "";
      mi.style.cssText = "display:flex;align-items:center;gap:8px;width:100%;text-align:left;";
      mi.innerHTML = `${IC.palette}<span>${tr("Оформление (скины)", "Köriniş (skinlar)")}</span>`;
      mi.onclick = () => { try { document.body.click(); } catch (_) {} setTimeout(openSkinModal, 30); };
      const logoutEl = Array.from(parent.querySelectorAll("button,a,[role='button']")).find(el => {
        const oc = String(el.getAttribute("onclick") || "");
        const t = String(el.textContent || "").trim();
        return /logout/i.test(oc) || /выйти|chiqish|çiqish|profildan/i.test(t);
      });
      if (logoutEl) parent.insertBefore(mi, logoutEl); else parent.appendChild(mi);
    }
  }

  const origGS = window.renderGlobalSearchResults;
  if (typeof origGS === "function" && !origGS.__pskWrapped) {
    const w = function (q) {
      const s = String(q || "").trim().toLowerCase();
      const box = document.getElementById("globalSearchResults");
      if (box && (s.startsWith("/skin") || s.startsWith("/скин") || s.startsWith("/оформление"))) {
        box.innerHTML = `<div class="gs-group-title">${tr("Оформление", "Köriniş")}</div>
          <div class="gs-item" onclick="closeModal('globalSearchModal'); window.openPortalSkinModal();">
            <div><div class="gs-item-title">${tr("Выбрать скин портала", "Portal skinini tanlaş")}</div>
            <div class="gs-item-sub">Aurora Glass • Classic</div></div>
            <span class="badge-pill">UI</span></div>`;
        return;
      }
      return origGS.apply(this, arguments);
    };
    w.__pskWrapped = true;
    window.renderGlobalSearchResults = w;
  }

  if (typeof MutationObserver !== "undefined") {
    let t = null;
    new MutationObserver(() => {
      if (t) return;
      t = setTimeout(() => { t = null; injectButtons(); }, 240);
    }).observe(document.body, { childList: true, subtree: true });
  }

  applySkin(currentSkinId(), true);
  injectButtons();
  schedulePop();
})();
