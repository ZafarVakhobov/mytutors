// ==================== MYTUTORS PORTAL SKINS v4 (js/portal-skins.js) ====================
// Aurora Glass (+ Classic). v4: обёртка=поле (отступы/иконки как у умного поиска),
// min-height поисковиков, фиолетовые tint-фоны вместо оранжевых.
(function initPortalSkins() {
  if (window.__portalSkinsLoaded) return;
  window.__portalSkinsLoaded = true;

  const SKIN_KEY = "mytutors_portal_skin_v1_";
  const STYLE_ID = "portalSkinLayer";

  function tr(ru, oz) {
    if (typeof window.t === "function") { try { return window.t(ru, oz); } catch (_) {} }
    return (typeof currentLang !== "undefined" && currentLang === "oz") ? oz : ru;
  }
  function getMe() { try { return typeof currentUser !== "undefined" ? currentUser : null; } catch (_) { return null; } }
  function esc(s) { return String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }

  const AURORA_CSS = `
    @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;600;700;800&display=swap');

    html[data-skin="aurora"]{
      --bg:#efeaff;
      --surface:rgba(255,255,255,.66);
      --surface-alt:rgba(255,255,255,.45);
      --border:rgba(124,92,255,.16);
      --text:#221d3d; --text-muted:#6f6a8c;
      --accent:#7c5cff !important; --accent-rgb:124,92,255 !important;
      --skin-bg:radial-gradient(60% 70% at 12% 8%, rgba(124,92,255,.20), transparent 60%),
                radial-gradient(50% 60% at 88% 20%, rgba(56,189,248,.18), transparent 60%),
                radial-gradient(60% 60% at 50% 100%, rgba(244,114,182,.14), transparent 60%), #efeaff;
      --skin-overlay:rgba(255,255,255,.93);
      --skin-overlay-border:rgba(124,92,255,.20);
      --skin-field-bg:rgba(255,255,255,.78);
      --skin-field-border:rgba(124,92,255,.22);
      --skin-topbar:rgba(255,255,255,.80);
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
      --skin-tint-strong:rgba(124,92,255,.18);
    }
    html[data-skin="aurora"] body{
      --accent:#7c5cff !important; --accent-rgb:124,92,255 !important;
      font-family:var(--skin-font) !important; background:var(--skin-bg) !important;
    }
    html[data-skin="aurora"] body.dark{
      --bg:#141127;
      --surface:rgba(32,28,58,.66);
      --surface-alt:rgba(255,255,255,.06);
      --border:rgba(255,255,255,.12);
      --text:#eceaff; --text-muted:#a09cc0;
      --accent:#a78bfa !important; --accent-rgb:167,139,250 !important;
      --skin-bg:radial-gradient(60% 70% at 12% 8%, rgba(124,92,255,.28), transparent 60%),
                radial-gradient(50% 60% at 88% 20%, rgba(56,189,248,.16), transparent 60%), #141127;
      --skin-overlay:rgba(24,20,45,.93);
      --skin-overlay-border:rgba(255,255,255,.14);
      --skin-field-bg:rgba(255,255,255,.07);
      --skin-field-border:rgba(255,255,255,.16);
      --skin-topbar:rgba(20,17,39,.80);
      --skin-border:1px solid rgba(255,255,255,.12);
      --skin-shadow:0 18px 44px rgba(0,0,0,.45);
      --skin-btn-border:1px solid rgba(255,255,255,.16);
      --skin-btn-shadow:0 6px 16px rgba(0,0,0,.35);
      --skin-hover-glow:0 12px 26px rgba(124,92,255,.45);
      --skin-tint:rgba(167,139,250,.16);
      --skin-tint-strong:rgba(167,139,250,.24);
    }

    html[data-skin="aurora"] h1, html[data-skin="aurora"] h2, html[data-skin="aurora"] h3,
    html[data-skin="aurora"] .card-title { letter-spacing:var(--skin-tracking) !important; }

    /* Карточки/плашки: стекло; KPI-фон НЕ трогаем */
    html[data-skin="aurora"] .bento-card, html[data-skin="aurora"] .card,
    html[data-skin="aurora"] .attention-card, html[data-skin="aurora"] .risk-strip-card,
    html[data-skin="aurora"] .bday-chip-card, html[data-skin="aurora"] .lo-radar-card,
    html[data-skin="aurora"] .lo-feed-row, html[data-skin="aurora"] .lo-stop,
    html[data-skin="aurora"] .dws-row, html[data-skin="aurora"] .tgb-pref-row,
    html[data-skin="aurora"] .tgb-step, html[data-skin="aurora"] .srp-card,
    html[data-skin="aurora"] .srp-panel, html[data-skin="aurora"] .clq-pro-box {
      background:var(--surface) !important;
      border:var(--skin-border) !important;
      border-radius:var(--skin-radius) !important;
      box-shadow:var(--skin-shadow) !important;
      -webkit-backdrop-filter:blur(var(--skin-blur)) saturate(1.35);
      backdrop-filter:blur(var(--skin-blur)) saturate(1.35);
    }
    html[data-skin="aurora"] .kpi-card {
      border:var(--skin-border) !important;
      border-radius:var(--skin-radius) !important;
      box-shadow:var(--skin-shadow) !important;
    }

    /* Оверлеи: только контейнеры */
    html[data-skin="aurora"] .modal-box, html[data-skin="aurora"] .cs-menu,
    html[data-skin="aurora"] .dpd-pop,
    html[data-skin="aurora"] [class*="dropdown"]:not(button):not(a):not([role="button"]):not(.btn-export):not(.icon-circle-btn):not(.cs-trigger):not(.dpd-trigger),
    html[data-skin="aurora"] [class*="popover"]:not(button):not(a):not([role="button"]),
    html[data-skin="aurora"] [class*="profile-menu"]:not(button):not(a),
    html[data-skin="aurora"] [class*="user-menu"]:not(button):not(a):not([role="button"]) {
      background:var(--skin-overlay) !important;
      border:1px solid var(--skin-overlay-border) !important;
      border-radius:18px !important;
      box-shadow:0 24px 60px rgba(20,16,40,.28) !important;
      -webkit-backdrop-filter:blur(28px) saturate(1.4) !important;
      backdrop-filter:blur(28px) saturate(1.4) !important;
      color:var(--text) !important;
    }
    html[data-skin="aurora"] body.dark .modal-box, html[data-skin="aurora"] body.dark .cs-menu,
    html[data-skin="aurora"] body.dark .dpd-pop,
    html[data-skin="aurora"] body.dark [class*="dropdown"]:not(button),
    html[data-skin="aurora"] body.dark [class*="popover"]:not(button) { box-shadow:0 24px 60px rgba(0,0,0,.55) !important; }

    html[data-skin="aurora"] header.topbar, html[data-skin="aurora"] .topbar {
      background:var(--skin-topbar) !important;
      border-bottom:var(--skin-border) !important;
      -webkit-backdrop-filter:blur(var(--skin-blur)); backdrop-filter:blur(var(--skin-blur));
    }

    /* ===== ПОЛЯ: обёртка = поле (как умный поиск), контроль внутри прозрачный ===== */
    html[data-skin="aurora"] .form-input:has(input),
    html[data-skin="aurora"] .form-input:has(textarea),
    html[data-skin="aurora"] .form-input:has(select),
    html[data-skin="aurora"] [class*="search"]:has(input),
    html[data-skin="aurora"] [class*="input-wrap"]:has(input),
    html[data-skin="aurora"] [class*="field-wrap"]:has(input),
    html[data-skin="aurora"] [class*="select-wrap"]:has(select) {
      background:var(--skin-field-bg) !important;
      border:1px solid var(--skin-field-border) !important;
      border-radius:var(--skin-field-radius) !important;
      box-shadow:none !important;
      min-height:40px;
      /* padding НЕ сбрасываем: сохраняем место под иконку лупы и воздух */
    }
    html[data-skin="aurora"] .form-input:has(input) input,
    html[data-skin="aurora"] .form-input:has(textarea) textarea,
    html[data-skin="aurora"] .form-input:has(select) select,
    html[data-skin="aurora"] [class*="search"]:has(input) input,
    html[data-skin="aurora"] [class*="input-wrap"]:has(input) input,
    html[data-skin="aurora"] [class*="field-wrap"]:has(input) input,
    html[data-skin="aurora"] [class*="select-wrap"]:has(select) select {
      background:transparent !important;
      border:none !important;
      box-shadow:none !important;
      border-radius:0 !important;
      padding-left:0 !important;
      padding-right:0 !important;
      width:100%;
    }
    /* Самостоятельные поля (без обёртки): свои отступы и высота */
    html[data-skin="aurora"] input[type="text"], html[data-skin="aurora"] input[type="password"],
    html[data-skin="aurora"] input[type="date"], html[data-skin="aurora"] input[type="number"],
    html[data-skin="aurora"] input[type="search"], html[data-skin="aurora"] select,
    html[data-skin="aurora"] .form-input, html[data-skin="aurora"] .cs-trigger,
    html[data-skin="aurora"] .dpd-trigger {
      background:var(--skin-field-bg) !important;
      border:1px solid var(--skin-field-border) !important;
      border-radius:var(--skin-field-radius) !important;
      box-shadow:none !important;
      color:var(--text) !important;
      min-height:40px;
      padding:0 14px !important;
      transition:border-color .15s, box-shadow .15s, background .15s;
    }
    html[data-skin="aurora"] textarea {
      background:var(--skin-field-bg) !important;
      border:1px solid var(--skin-field-border) !important;
      border-radius:14px !important;
      box-shadow:none !important;
      color:var(--text) !important;
      padding:12px 14px !important;
    }
    html[data-skin="aurora"] input:focus, html[data-skin="aurora"] textarea:focus,
    html[data-skin="aurora"] select:focus, html[data-skin="aurora"] .cs-trigger.open,
    html[data-skin="aurora"] .dpd-trigger.open,
    html[data-skin="aurora"] .form-input:has(input:focus) {
      border-color:rgba(124,92,255,.55) !important;
      box-shadow:0 0 0 3px rgba(124,92,255,.16) !important;
      outline:none !important;
    }

    /* ===== Фиолетовые tint-фоны вместо оранжевых ===== */
    html[data-skin="aurora"] .cs-option.sel,
    html[data-skin="aurora"] .cs-option.on,
    html[data-skin="aurora"] .cs-option[aria-selected="true"],
    html[data-skin="aurora"] .subtab-btn.active,
    html[data-skin="aurora"] .pill-tabs-sm .on,
    html[data-skin="aurora"] .badge-pill:not([style*="background"]):not(.green):not(.red):not(.blue):not(.amber):not(.success):not(.danger):not(.warn) {
      background:var(--skin-tint) !important;
      color:var(--accent) !important;
      border-color:rgba(124,92,255,.30) !important;
    }
    html[data-skin="aurora"] .cs-option:hover,
    html[data-skin="aurora"] [class*="dropdown"] button:hover,
    html[data-skin="aurora"] [class*="dropdown"] a:hover,
    html[data-skin="aurora"] .dpd-day:hover:not(:disabled) {
      background:var(--skin-tint) !important;
      color:var(--accent) !important;
    }

    /* Кнопки + hover */
    html[data-skin="aurora"] .btn-orange, html[data-skin="aurora"] .btn-blue,
    html[data-skin="aurora"] .btn-green, html[data-skin="aurora"] .btn-dark {
      background:var(--skin-btn-solid) !important;
      border:var(--skin-btn-border) !important;
      border-radius:var(--skin-btn-radius) !important;
      box-shadow:var(--skin-btn-shadow) !important;
      color:#fff !important; font-weight:800 !important;
      transition:transform .16s ease, box-shadow .2s ease, filter .2s ease;
    }
    html[data-skin="aurora"] .btn-orange:hover, html[data-skin="aurora"] .btn-blue:hover,
    html[data-skin="aurora"] .btn-green:hover, html[data-skin="aurora"] .btn-dark:hover {
      transform:translateY(-2px); filter:brightness(1.07);
      box-shadow:var(--skin-hover-glow) !important;
    }
    html[data-skin="aurora"] .btn-orange:active, html[data-skin="aurora"] .btn-blue:active,
    html[data-skin="aurora"] .btn-green:active, html[data-skin="aurora"] .btn-dark:active {
      transform:translateY(0) scale(.98); filter:brightness(.97);
    }
    html[data-skin="aurora"] .btn-export, html[data-skin="aurora"] .subtab-btn {
      background:var(--skin-field-bg) !important;
      border:var(--skin-btn-border) !important;
      border-radius:var(--skin-btn-radius) !important;
      box-shadow:none !important; color:var(--text) !important;
      transition:transform .15s, border-color .15s, color .15s, background .15s, box-shadow .2s;
    }
    html[data-skin="aurora"] .btn-export:hover, html[data-skin="aurora"] .subtab-btn:hover {
      transform:translateY(-1px);
      border-color:rgba(124,92,255,.5) !important;
      color:var(--accent) !important;
      background:var(--skin-tint) !important;
      box-shadow:0 8px 18px rgba(124,92,255,.18) !important;
    }
    html[data-skin="aurora"] .icon-circle-btn {
      background:var(--skin-field-bg) !important;
      border:var(--skin-btn-border) !important;
      border-radius:999px !important;
      transition:transform .15s, border-color .15s, color .15s, box-shadow .2s;
    }
    html[data-skin="aurora"] .icon-circle-btn:hover {
      transform:translateY(-1px); border-color:rgba(124,92,255,.5) !important;
      color:var(--accent) !important; box-shadow:0 8px 18px rgba(124,92,255,.2) !important;
    }
    html[data-skin="aurora"] .badge-pill { border-radius:999px !important; }

    /* Профиль-чип: без внешней обводки */
    html[data-skin="aurora"] [class*="profile-chip"],
    html[data-skin="aurora"] [class*="user-chip"],
    html[data-skin="aurora"] [class*="profile-btn"] {
      background:transparent !important;
      border:none !important;
      box-shadow:none !important;
    }

    html[data-skin="aurora"] table, html[data-skin="aurora"] th, html[data-skin="aurora"] td { border-color:var(--border) !important; }
    html[data-skin="aurora"] #dashWrappedBtn { background:var(--skin-btn-solid) !important; box-shadow:var(--skin-btn-shadow) !important; }
  `;

  const SKINS = [
    { id: "classic", ru: "Classic", oz: "Classic", dRu: "Текущий вид портала", dOz: "Portalning joriy ko'rinishi", sw: ["#ff6b3d", "#ffffff"], css: "" },
    { id: "aurora", ru: "Aurora Glass", oz: "Aurora Glass", dRu: "Матовое стекло, мягкое свечение", dOz: "Mat şişa, yumşoq nur", sw: ["#7c5cff", "#e9e4ff"], css: AURORA_CSS }
  ];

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
  function applySkin(id) {
    const skin = SKINS.find(s => s.id === id) || SKINS[0];
    const me = getMe();
    try { localStorage.setItem(SKIN_KEY + (me ? me.id : "guest"), skin.id); } catch (_) {}
    let st = document.getElementById(STYLE_ID);
    if (skin.id === "classic") {
      document.documentElement.removeAttribute("data-skin");
      if (st) st.remove();
      return;
    }
    document.documentElement.setAttribute("data-skin", skin.id);
    if (!st) { st = document.createElement("style"); st.id = STYLE_ID; document.head.appendChild(st); }
    st.textContent = skin.css;
    keepLayerLast();
  }
  window.setPortalSkin = function (id) { applySkin(id); if (typeof showToast === "function") showToast(tr("Скин применён", "Skin qöllandi")); };

  if (typeof MutationObserver !== "undefined") {
    new MutationObserver(() => { if (!_moving) keepLayerLast(); }).observe(document.head, { childList: true });
  }

  const IC = {
    palette: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21a9 9 0 1 1 9-9c0 2-1.5 3-3 3h-2a2 2 0 0 0-2 2v2c0 1-1 2-2 2z"/><circle cx="7.5" cy="11.5" r=".8"/><circle cx="11" cy="7.5" r=".8"/><circle cx="15.5" cy="9.5" r=".8"/></svg>`
  };
  function ensureSkinStyles() {
    if (document.getElementById("portalSkinUiStyles")) return;
    const st = document.createElement("style");
    st.id = "portalSkinUiStyles";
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
        applySkin(c.getAttribute("data-psk"));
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
      if (logoutEl) parent.insertBefore(mi, logoutEl);
      else parent.appendChild(mi);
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
            <div class="gs-item-sub">${tr("Aurora Glass • Classic", "Aurora Glass • Classic")}</div></div>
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
      t = setTimeout(() => { t = null; injectButtons(); }, 200);
    }).observe(document.body, { childList: true, subtree: true });
  }

  applySkin(currentSkinId());
  injectButtons();
})();
