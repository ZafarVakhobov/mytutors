// ==================== MYTUTORS PORTAL SKINS v5 (js/portal-skins.js) ====================
// Aurora Glass (+ Classic). Только визуальный слой: логика портала не изменяется.
// v5:
//  • убраны все переопределения padding/min-height у полей (текст больше не липнет к краю,
//    степперы и компактные селекты не раздуваются);
//  • вложенные контролы гасятся с ID-усилением (#appShell) — исчезает «поле внутри поля»;
//  • палитра-ремап CSSOM: любые захардкоженные оранжевые tint/фоны/бордеры порталных модулей
//    перекрашиваются в фиолетовую гамму скина (и возвращаются обратно при Classic);
//  • оверлеи (поповеры реакций, меню, списки) плотные и с сильным размытием.
(function initPortalSkins() {
  if (window.__portalSkinsLoaded) return;
  window.__portalSkinsLoaded = true;

  const SKIN_KEY = "mytutors_portal_skin_v1_";
  const STYLE_ID = "portalSkinLayer";
  const UI_STYLE_ID = "portalSkinUiStyles";

  function tr(ru, oz) {
    if (typeof window.t === "function") { try { return window.t(ru, oz); } catch (_) {} }
    return (typeof currentLang !== "undefined" && currentLang === "oz") ? oz : ru;
  }
  function getMe() { try { return typeof currentUser !== "undefined" ? currentUser : null; } catch (_) { return null; } }
  function esc(s) { return String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function isDark() { try { return document.body.classList.contains("dark"); } catch (_) { return false; } }

  // ---------- Генератор селекторов ----------
  const PREFIXES = ['html[data-skin="aurora"]', 'html[data-skin="aurora"] #appShell'];
  function sel(list) {
    const out = [];
    PREFIXES.forEach(p => list.forEach(s => out.push(`${p} ${s}`)));
    return out.join(",\n    ");
  }

  const FIELD_WRAPS = [
    [".form-input:has(input)", "input"],
    [".form-input:has(textarea)", "textarea"],
    [".form-input:has(select)", "select"],
    ['[class*="search"]:has(input)', "input"],
    ['[class*="search-bar"]:has(input)', "input"],
    ['[class*="input-wrap"]:has(input)', "input"],
    ['[class*="field-wrap"]:has(input)', "input"],
    ['[class*="select-wrap"]:has(select)', "select"]
  ];
  const WRAP_SELS = FIELD_WRAPS.map(x => x[0]);
  const INNER_SELS = FIELD_WRAPS.map(x => `${x[0]} ${x[1]}`);

  const NOT_TRIGGER = ':not(button):not(a):not([role="button"]):not([class*="item"]):not([class*="row"]):not(.cs-trigger):not(.dpd-trigger):not(.btn-export):not(.icon-circle-btn)';
  const OVERLAY_SELS = [
    ".modal-box", ".cs-menu", ".dpd-pop",
    `[class*="dropdown"]${NOT_TRIGGER}`,
    `[class*="popover"]${NOT_TRIGGER}`,
    `[class*="pop"]${NOT_TRIGGER}`,
    `[class*="menu"]${NOT_TRIGGER}:not([class*="bar"])`,
    `[class*="panel"]${NOT_TRIGGER}:not([class*="side"])`
  ];

  const AURORA_CSS = `
    @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;600;700;800&display=swap');

    html[data-skin="aurora"]{
      --bg:#efeaff;
      --surface:rgba(255,255,255,.68);
      --surface-alt:rgba(255,255,255,.46);
      --border:rgba(124,92,255,.16);
      --text:#221d3d; --text-muted:#6f6a8c;
      --accent:#7c5cff !important; --accent-rgb:124,92,255 !important;
      --skin-bg:radial-gradient(60% 70% at 12% 8%, rgba(124,92,255,.20), transparent 60%),
                radial-gradient(50% 60% at 88% 20%, rgba(56,189,248,.18), transparent 60%),
                radial-gradient(60% 60% at 50% 100%, rgba(244,114,182,.14), transparent 60%), #efeaff;
      --skin-overlay:rgba(255,255,255,.96);
      --skin-overlay-border:rgba(124,92,255,.20);
      --skin-field-bg:rgba(255,255,255,.80);
      --skin-field-border:rgba(124,92,255,.22);
      --skin-topbar:rgba(255,255,255,.82);
      --skin-font:'Manrope',Onest,system-ui,sans-serif; --skin-tracking:-.01em;
      --skin-radius:22px; --skin-field-radius:12px; --skin-btn-radius:12px;
      --skin-blur:22px;
      --skin-border:1px solid rgba(124,92,255,.16);
      --skin-shadow:0 18px 44px rgba(34,29,61,.14);
      --skin-btn-border:1px solid rgba(124,92,255,.22);
      --skin-btn-shadow:0 6px 16px rgba(124,92,255,.18);
      --skin-btn-solid:linear-gradient(135deg,#7c5cff,#b06bff);
      --skin-hover-glow:0 12px 26px rgba(124,92,255,.35);
      --skin-tint:rgba(124,92,255,.12);
    }
    html[data-skin="aurora"] body{
      --accent:#7c5cff !important; --accent-rgb:124,92,255 !important;
      font-family:var(--skin-font) !important; background:var(--skin-bg) !important;
    }
    html[data-skin="aurora"] body.dark{
      --bg:#141127;
      --surface:rgba(32,28,58,.68);
      --surface-alt:rgba(255,255,255,.06);
      --border:rgba(255,255,255,.12);
      --text:#eceaff; --text-muted:#a09cc0;
      --accent:#a78bfa !important; --accent-rgb:167,139,250 !important;
      --skin-bg:radial-gradient(60% 70% at 12% 8%, rgba(124,92,255,.28), transparent 60%),
                radial-gradient(50% 60% at 88% 20%, rgba(56,189,248,.16), transparent 60%), #141127;
      --skin-overlay:rgba(26,22,48,.96);
      --skin-overlay-border:rgba(255,255,255,.14);
      --skin-field-bg:rgba(255,255,255,.07);
      --skin-field-border:rgba(255,255,255,.16);
      --skin-topbar:rgba(20,17,39,.82);
      --skin-border:1px solid rgba(255,255,255,.12);
      --skin-shadow:0 18px 44px rgba(0,0,0,.45);
      --skin-btn-border:1px solid rgba(255,255,255,.16);
      --skin-btn-shadow:0 6px 16px rgba(0,0,0,.35);
      --skin-hover-glow:0 12px 26px rgba(124,92,255,.45);
      --skin-tint:rgba(167,139,250,.16);
    }

    html[data-skin="aurora"] h1, html[data-skin="aurora"] h2, html[data-skin="aurora"] h3,
    html[data-skin="aurora"] .card-title { letter-spacing:var(--skin-tracking) !important; }

    /* Карточки и плашки — стекло. KPI-фон не перекрываем (цветные градиенты сохраняются). */
    ${sel([".bento-card", ".card", ".attention-card", ".risk-strip-card", ".bday-chip-card",
           ".lo-radar-card", ".lo-feed-row", ".lo-stop", ".dws-row", ".tgb-pref-row", ".tgb-step",
           ".srp-card", ".srp-panel", ".clq-pro-box"])} {
      background:var(--surface) !important;
      border:var(--skin-border) !important;
      border-radius:var(--skin-radius) !important;
      box-shadow:var(--skin-shadow) !important;
      -webkit-backdrop-filter:blur(var(--skin-blur)) saturate(1.35);
      backdrop-filter:blur(var(--skin-blur)) saturate(1.35);
    }
    ${sel([".kpi-card"])} {
      border:var(--skin-border) !important;
      border-radius:var(--skin-radius) !important;
      box-shadow:var(--skin-shadow) !important;
    }

    /* Оверлеи: плотные, с сильным размытием; триггеры не затрагиваются. */
    ${sel(OVERLAY_SELS)} {
      background:var(--skin-overlay) !important;
      border:1px solid var(--skin-overlay-border) !important;
      border-radius:16px !important;
      box-shadow:0 24px 60px rgba(20,16,40,.30) !important;
      -webkit-backdrop-filter:blur(30px) saturate(1.4) !important;
      backdrop-filter:blur(30px) saturate(1.4) !important;
      color:var(--text) !important;
    }
    html[data-skin="aurora"] body.dark .modal-box,
    html[data-skin="aurora"] body.dark .cs-menu,
    html[data-skin="aurora"] body.dark .dpd-pop { box-shadow:0 24px 60px rgba(0,0,0,.55) !important; }

    ${sel(["header.topbar", ".topbar"])} {
      background:var(--skin-topbar) !important;
      border-bottom:var(--skin-border) !important;
      -webkit-backdrop-filter:blur(var(--skin-blur)); backdrop-filter:blur(var(--skin-blur));
    }

    /* Обёртка = поле. Padding НЕ трогаем: иконка лупы и воздух остаются на своих местах. */
    ${sel(WRAP_SELS)} {
      background:var(--skin-field-bg) !important;
      border:1px solid var(--skin-field-border) !important;
      border-radius:var(--skin-field-radius) !important;
      box-shadow:none !important;
    }
    /* Внутренний контрол растворяется в обёртке (ID-усиление перебивает модульные #id-правила). */
    ${sel(INNER_SELS)} {
      background:transparent !important;
      background-color:transparent !important;
      border:none !important;
      box-shadow:none !important;
      border-radius:0 !important;
      outline:none !important;
    }
    /* Самостоятельные контролы: только краска и радиус — размеры и отступы родные. */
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
    ${sel(["textarea"])} { border-radius:14px !important; }
    ${sel(["input:focus", "textarea:focus", "select:focus", ".cs-trigger.open", ".dpd-trigger.open"])} {
      border-color:rgba(124,92,255,.55) !important;
      box-shadow:0 0 0 3px rgba(124,92,255,.16) !important;
      outline:none !important;
    }
    ${sel(WRAP_SELS.map(w => w.replace(":has(", ":focus-within:has(")))} {
      border-color:rgba(124,92,255,.55) !important;
      box-shadow:0 0 0 3px rgba(124,92,255,.16) !important;
    }

    /* Выбранные значения и активные табы — фиолетовый tint. */
    ${sel([".cs-option.sel", ".cs-option.on", '.cs-option[aria-selected="true"]',
           ".subtab-btn.active", ".pill-tabs-sm .on"])} {
      background:var(--skin-tint) !important;
      color:var(--accent) !important;
      border-color:rgba(124,92,255,.30) !important;
    }
    ${sel([".cs-option:hover", ".dpd-day:hover:not(:disabled)", '[class*="dropdown"] button:hover',
           '[class*="menu"] button:hover', '[class*="pop"] button:hover'])} {
      background:var(--skin-tint) !important;
      color:var(--accent) !important;
    }

    /* Кнопки */
    ${sel([".btn-orange", ".btn-blue", ".btn-green", ".btn-dark"])} {
      background:var(--skin-btn-solid) !important;
      border:var(--skin-btn-border) !important;
      border-radius:var(--skin-btn-radius) !important;
      box-shadow:var(--skin-btn-shadow) !important;
      color:#fff !important; font-weight:800 !important;
      transition:transform .16s ease, box-shadow .2s ease, filter .2s ease;
    }
    ${sel([".btn-orange:hover", ".btn-blue:hover", ".btn-green:hover", ".btn-dark:hover"])} {
      transform:translateY(-2px); filter:brightness(1.07);
      box-shadow:var(--skin-hover-glow) !important;
    }
    ${sel([".btn-orange:active", ".btn-blue:active", ".btn-green:active", ".btn-dark:active"])} {
      transform:translateY(0) scale(.98); filter:brightness(.97);
    }
    ${sel([".btn-export", ".subtab-btn"])} {
      background:var(--skin-field-bg) !important;
      border:var(--skin-btn-border) !important;
      border-radius:var(--skin-btn-radius) !important;
      box-shadow:none !important; color:var(--text) !important;
      transition:transform .15s, border-color .15s, color .15s, background .15s, box-shadow .2s;
    }
    ${sel([".btn-export:hover", ".subtab-btn:hover"])} {
      transform:translateY(-1px);
      border-color:rgba(124,92,255,.5) !important;
      color:var(--accent) !important;
      background:var(--skin-tint) !important;
      box-shadow:0 8px 18px rgba(124,92,255,.18) !important;
    }
    ${sel([".icon-circle-btn"])} {
      background:var(--skin-field-bg) !important;
      border:var(--skin-btn-border) !important;
      border-radius:999px !important;
      transition:transform .15s, border-color .15s, color .15s, background .15s, box-shadow .2s;
    }
    ${sel([".icon-circle-btn:hover", ".icon-circle-btn.on", ".icon-circle-btn.active"])} {
      transform:translateY(-1px);
      border-color:rgba(124,92,255,.5) !important;
      color:var(--accent) !important;
      background:var(--skin-tint) !important;
      box-shadow:0 8px 18px rgba(124,92,255,.2) !important;
    }
    ${sel([".badge-pill"])} { border-radius:999px !important; }

    /* Профиль-чип: без нашей внешней обводки. */
    ${sel(['[class*="profile-chip"]', '[class*="user-chip"]', '[class*="profile-btn"]'])} {
      background:transparent !important; border:none !important; box-shadow:none !important;
    }

    ${sel(["table", "th", "td"])} { border-color:var(--border) !important; }
    html[data-skin="aurora"] #dashWrappedBtn { background:var(--skin-btn-solid) !important; box-shadow:var(--skin-btn-shadow) !important; }
  `;

  const SKINS = [
    { id: "classic", ru: "Classic", oz: "Classic", dRu: "Текущий вид портала", dOz: "Portalning joriy körinişi", sw: ["#ff6b3d", "#ffffff"] },
    { id: "aurora", ru: "Aurora Glass", oz: "Aurora Glass", dRu: "Матовое стекло, мягкое свечение", dOz: "Mat şişa, yumşoq nur", sw: ["#7c5cff", "#e9e4ff"] }
  ];

  // ---------- Палитра-ремап CSSOM: оранжевый акцент портала → фиолетовый скина ----------
  const ORANGE_HEX = /#ff6b3d|#ff8a5c|#ff5a24|#ff7a45|#f97316|#fb923c|#ff6a3a/gi;
  const ORANGE_RGB = /255\s*,\s*107\s*,\s*61/g;
  const ORANGE_TEST = /#ff6b3d|#ff8a5c|#ff5a24|#ff7a45|#f97316|#fb923c|#ff6a3a|255\s*,\s*107\s*,\s*61/i;
  const _origins = new Map(); // CSSStyleRule -> Map(prop -> {v, p})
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
        let val;
        try { val = r.style.getPropertyValue(prop); } catch (_) { return; }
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
      restoreAll();
    } else {
      document.documentElement.setAttribute("data-skin", skin.id);
      if (!st) { st = document.createElement("style"); st.id = STYLE_ID; document.head.appendChild(st); }
      st.textContent = AURORA_CSS;
      keepLayerLast();
      refreshRemap();
    }
    if (!silent && typeof showToast === "function") showToast(tr("Скин применён", "Skin qöllandi"));
  }
  window.setPortalSkin = function (id) { applySkin(id); };

  // ---------- Наблюдатели: каскад, новые стили, смена темы ----------
  let _headT = null;
  if (typeof MutationObserver !== "undefined") {
    new MutationObserver(() => {
      if (_moving || _remapping) return;
      keepLayerLast();
      if (currentSkinId() !== "aurora") return;
      if (_headT) return;
      _headT = setTimeout(() => { _headT = null; refreshRemap(); }, 260);
    }).observe(document.head, { childList: true, subtree: true, characterData: true });

    new MutationObserver(() => {
      if (currentSkinId() !== "aurora" || _remapping) return;
      refreshRemap();
    }).observe(document.body, { attributes: true, attributeFilter: ["class"] });
  }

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
      .psk-card{border:2px solid var(--border);border-radius:16px;padding:14px;cursor:pointer;background:var(--surface);transition:border-color .15s, transform .15s;text-align:left;font-family:inherit}
      .psk-card:hover{transform:translateY(-2px)}
      .psk-card.on{border-color:var(--accent,#ff6b3d)}
      .psk-sw{display:flex;gap:6px;margin-bottom:10px}
      .psk-sw i{width:26px;height:26px;border-radius:8px;border:1px solid var(--border)}
      .psk-name{font-size:14px;font-weight:800;color:var(--text)}
      .psk-desc{font-size:11.5px;color:var(--text-muted);margin-top:3px;line-height:1.4}
      .psk-foot{padding:12px 20px;border-top:1px solid var(--border);display:flex;justify-content:flex-end}
      .psk-scroll::-webkit-scrollbar{width:7px}
      .psk-scroll::-webkit-scrollbar-track{background:var(--surface-alt);border-radius:99px}
      .psk-scroll::-webkit-scrollbar-thumb{background:rgba(124,92,255,.4);border-radius:99px}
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
    }
    const cur = currentSkinId();
    m.innerHTML = `<div class="modal-box" onclick="event.stopPropagation()">
      <div class="psk-head">
        <div style="display:flex;align-items:center;gap:10px;">
          <span style="color:var(--accent,#ff6b3d);display:inline-flex;">${IC.palette}</span>
          <div>
            <div style="font-size:16px;font-weight:800;color:var(--text);">${tr("Оформление портала", "Portal körinişi")}</div>
            <div style="font-size:12px;color:var(--text-muted);">${tr("Меняется только внешний вид — функционал полностью сохраняется", "Faqat taşqi köriniş özgaradi — funksional töliq saqlanadi")}</div>
          </div>
        </div>
        <button type="button" class="icon-circle-btn sm" onclick="document.getElementById('portalSkinModal').classList.add('hidden')">✕</button>
      </div>
      <div class="psk-body psk-scroll">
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
      t = setTimeout(() => { t = null; injectButtons(); }, 220);
    }).observe(document.body, { childList: true, subtree: true });
  }

  applySkin(currentSkinId(), true);
  injectButtons();
})();
