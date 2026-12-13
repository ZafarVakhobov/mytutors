// ==================== MYTUTORS PORTAL SKINS (js/portal-skins.js) ====================
// Визуальные скины поверх существующего UI. НЕ меняет ни одной функции портала:
// только добавляет <style>-слой и переключатель. По умолчанию Classic (как сейчас).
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

  // ---------- Общие компонентные правила (питаются переменными скина) ----------
  const COMPONENT_CSS = `
    html[data-skin] body { font-family: var(--skin-font) !important; background: var(--skin-bg) !important; }
    html[data-skin] .bento-card, html[data-skin] .kpi-card, html[data-skin] .card,
    html[data-skin] .modal-box, html[data-skin] .attention-card, html[data-skin] .risk-strip-card,
    html[data-skin] .bday-chip-card, html[data-skin] .lo-radar-card, html[data-skin] .lo-feed-row,
    html[data-skin] .lo-stop, html[data-skin] .dws-row, html[data-skin] .tgb-pref-row,
    html[data-skin] .tgb-step, html[data-skin] .dpd-pop, html[data-skin] .cs-menu,
    html[data-skin] .srp-card, html[data-skin] .srp-panel, html[data-skin] .clq-pro-box {
      background: var(--surface) !important;
      border: var(--skin-border) !important;
      border-radius: var(--skin-radius) !important;
      box-shadow: var(--skin-shadow) !important;
      -webkit-backdrop-filter: blur(var(--skin-blur)) saturate(1.35);
      backdrop-filter: blur(var(--skin-blur)) saturate(1.35);
    }
    html[data-skin] header.topbar, html[data-skin] .topbar {
      background: var(--skin-topbar) !important;
      border-bottom: var(--skin-border) !important;
      -webkit-backdrop-filter: blur(var(--skin-blur));
      backdrop-filter: blur(var(--skin-blur));
    }
    html[data-skin] .btn-export, html[data-skin] .icon-circle-btn, html[data-skin] .cs-trigger,
    html[data-skin] .form-input, html[data-skin] input[type="text"], html[data-skin] input[type="password"],
    html[data-skin] input[type="date"], html[data-skin] input[type="number"], html[data-skin] select,
    html[data-skin] textarea, html[data-skin] .badge-pill, html[data-skin] .subtab-btn {
      border: var(--skin-btn-border) !important;
      border-radius: var(--skin-btn-radius) !important;
      box-shadow: var(--skin-btn-shadow) !important;
      background: var(--surface) !important;
      color: var(--text) !important;
    }
    html[data-skin] .btn-orange, html[data-skin] .btn-blue, html[data-skin] .btn-green, html[data-skin] .btn-dark {
      border: var(--skin-btn-border) !important;
      border-radius: var(--skin-btn-radius) !important;
      box-shadow: var(--skin-btn-shadow) !important;
      background: var(--skin-btn-solid) !important;
      color: #fff !important;
      font-weight: 800 !important;
    }
    html[data-skin] .btn-orange:hover, html[data-skin] .btn-blue:hover,
    html[data-skin] .btn-green:hover, html[data-skin] .btn-dark:hover { transform: translate(-1px,-1px); filter: brightness(1.05); }
    html[data-skin] table, html[data-skin] th, html[data-skin] td { border-color: var(--border) !important; }
    html[data-skin] h1, html[data-skin] h2, html[data-skin] h3, html[data-skin] .card-title { letter-spacing: var(--skin-tracking) !important; }
    html[data-skin] #dashWrappedBtn { background: var(--skin-btn-solid) !important; box-shadow: var(--skin-btn-shadow) !important; }
  `;

  // ---------- Скины ----------
  const SKINS = [
    {
      id: "classic", ru: "Classic", oz: "Classic", dRu: "Текущий вид портала", dOz: "Portalning joriy ko'rinishi",
      sw: ["#ff6b3d", "#ffffff"], css: ""
    },
    {
      id: "aurora", ru: "Aurora Glass", oz: "Aurora Glass", dRu: "Матовое стекло, мягкое свечение", dOz: "Mat shisha, yumshoq nur",
      sw: ["#7c5cff", "#e9e4ff"],
      css: `
        html[data-skin="aurora"]{
          --bg:#efeaff; --surface:rgba(255,255,255,.60); --surface-alt:rgba(255,255,255,.38);
          --border:rgba(255,255,255,.62); --text:#221d3d; --text-muted:#6f6a8c;
          --accent:#7c5cff; --accent-rgb:124,92,255;
          --skin-bg:radial-gradient(60% 70% at 12% 8%, rgba(124,92,255,.20), transparent 60%),
                    radial-gradient(50% 60% at 88% 20%, rgba(56,189,248,.18), transparent 60%),
                    radial-gradient(60% 60% at 50% 100%, rgba(244,114,182,.14), transparent 60%), #efeaff;
          --skin-topbar:rgba(255,255,255,.55);
          --skin-font:'Manrope',Onest,system-ui,sans-serif; --skin-tracking:-.01em;
          --skin-radius:22px; --skin-blur:16px;
          --skin-border:1px solid rgba(255,255,255,.62);
          --skin-shadow:0 18px 44px rgba(34,29,61,.14);
          --skin-btn-radius:999px; --skin-btn-border:1px solid rgba(255,255,255,.5);
          --skin-btn-shadow:0 8px 20px rgba(124,92,255,.22);
          --skin-btn-solid:linear-gradient(135deg,#7c5cff,#b06bff);
        }
        html[data-skin="aurora"] body.dark{
          --bg:#141127; --surface:rgba(32,28,58,.55); --surface-alt:rgba(255,255,255,.06);
          --border:rgba(255,255,255,.14); --text:#eceaff; --text-muted:#a09cc0;
          --skin-bg:radial-gradient(60% 70% at 12% 8%, rgba(124,92,255,.28), transparent 60%),
                    radial-gradient(50% 60% at 88% 20%, rgba(56,189,248,.16), transparent 60%), #141127;
          --skin-topbar:rgba(20,17,39,.6);
          --skin-border:1px solid rgba(255,255,255,.14);
          --skin-shadow:0 18px 44px rgba(0,0,0,.45);
        }
        @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;600;700;800&display=swap');
      `
    },
    {
      id: "neobrutal", ru: "Neobrutal", oz: "Neobrutal", dRu: "Жёсткие бордеры и тени, плакатный вайб", dOz: "Qattiq hoshiya va soya, plakat uslubi",
      sw: ["#ff5c00", "#ffd23f"],
      css: `
        html[data-skin="neobrutal"]{
          --bg:#fff8ec; --surface:#ffffff; --surface-alt:#fff3d6;
          --border:#14120f; --text:#14120f; --text-muted:#5c564b;
          --accent:#ff5c00; --accent-rgb:255,92,0; --skin-ink:#14120f;
          --skin-bg:#fff8ec; --skin-topbar:#ffd23f;
          --skin-font:'Space Grotesk',Onest,system-ui,sans-serif; --skin-tracking:-.02em;
          --skin-radius:12px; --skin-blur:0px;
          --skin-border:3px solid var(--skin-ink);
          --skin-shadow:6px 6px 0 var(--skin-ink);
          --skin-btn-radius:10px; --skin-btn-border:3px solid var(--skin-ink);
          --skin-btn-shadow:4px 4px 0 var(--skin-ink);
          --skin-btn-solid:var(--accent);
        }
        html[data-skin="neobrutal"] body.dark{
          --bg:#171410; --surface:#211d17; --surface-alt:#2b261e;
          --border:#f4efe4; --text:#f4efe4; --text-muted:#b3ac9d; --skin-ink:#f4efe4;
          --skin-bg:#171410; --skin-topbar:#2b261e;
          --skin-border:3px solid var(--skin-ink);
          --skin-shadow:6px 6px 0 var(--skin-ink);
          --skin-btn-border:3px solid var(--skin-ink);
          --skin-btn-shadow:4px 4px 0 var(--skin-ink);
        }
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;600;700;800&display=swap');
      `
    },
    {
      id: "mono", ru: "Mono Zen", oz: "Mono Zen", dRu: "Минимализм, воздух, типографика", dOz: "Minimalizm, havo, tipografika",
      sw: ["#18181b", "#fafafa"],
      css: `
        html[data-skin="mono"]{
          --bg:#fafafa; --surface:#ffffff; --surface-alt:#f4f4f5;
          --border:#e4e4e7; --text:#18181b; --text-muted:#71717a;
          --accent:#18181b; --accent-rgb:24,24,27;
          --skin-bg:#fafafa; --skin-topbar:#ffffff;
          --skin-font:'IBM Plex Sans',Onest,system-ui,sans-serif; --skin-tracking:-.015em;
          --skin-radius:8px; --skin-blur:0px;
          --skin-border:1px solid var(--border);
          --skin-shadow:none;
          --skin-btn-radius:6px; --skin-btn-border:1px solid var(--border);
          --skin-btn-shadow:none;
          --skin-btn-solid:var(--accent);
        }
        html[data-skin="mono"] body.dark{
          --bg:#0a0a0a; --surface:#141414; --surface-alt:#1f1f1f;
          --border:#2e2e2e; --text:#fafafa; --text-muted:#a1a1aa;
          --accent:#fafafa; --accent-rgb:250,250,250;
          --skin-bg:#0a0a0a; --skin-topbar:#141414;
          --skin-btn-solid:#fafafa;
        }
        html[data-skin="mono"] .btn-orange, html[data-skin="mono"] .btn-blue,
        html[data-skin="mono"] .btn-green, html[data-skin="mono"] .btn-dark { color: var(--bg) !important; }
        @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;600;700&display=swap');
      `
    }
  ];

  // ---------- Применение / каскад ----------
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
    if (!st) {
      st = document.createElement("style");
      st.id = STYLE_ID;
      document.head.appendChild(st);
    }
    st.textContent = skin.css + COMPONENT_CSS;
    keepLayerLast();
  }
  window.setPortalSkin = function (id) { applySkin(id); if (typeof showToast === "function") showToast(tr("Скин применён", "Skin qo'llandi")); };

  if (typeof MutationObserver !== "undefined") {
    new MutationObserver(() => { if (!_moving) keepLayerLast(); })
      .observe(document.head, { childList: true });
  }

  // ---------- UI: модалка выбора ----------
  const IC = {
    palette: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21a9 9 0 1 1 9-9c0 2-1.5 3-3 3h-2a2 2 0 0 0-2 2v2c0 1-1 2-2 2z"/><circle cx="7.5" cy="11.5" r=".8"/><circle cx="11" cy="7.5" r=".8"/><circle cx="15.5" cy="9.5" r=".8"/></svg>`
  };
  function ensureSkinStyles() {
    if (document.getElementById("portalSkinUiStyles")) return;
    const st = document.createElement("style");
    st.id = "portalSkinUiStyles";
    st.textContent = `
      #portalSkinModal{z-index:1600 !important}
      #portalSkinModal .modal-box{max-width:560px;width:min(95vw,560px)}
      .psk-head{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:15px 20px;border-bottom:1px solid var(--border)}
      .psk-body{padding:16px 20px;display:grid;grid-template-columns:1fr 1fr;gap:12px}
      @media(max-width:560px){.psk-body{grid-template-columns:1fr}}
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
            <div style="font-size:12px;color:var(--text-muted);">${tr("Меняется только внешний вид — функционал полностью сохраняется", "Faqat tashqi ko'rinish o'zgaradi — funksional to'liq saqlanadi")}</div>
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

  // ---------- Кнопки входа ----------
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
    // пункт в меню профиля (эвристика как у других модулей)
    const scope = document.querySelector("header.topbar") || document.body;
    const editBtn = Array.from(scope.querySelectorAll("button,a,[role='button']")).find(el => {
      const t = String(el.textContent || "").trim();
      const oc = String(el.getAttribute("onclick") || "");
      return (/cv/i.test(t) && /профил|profil/i.test(t)) || /openProfile|editProfile|openMyProfile/i.test(oc);
    });
    if (editBtn && editBtn.parentElement && !editBtn.parentElement.querySelector("#portalSkinMenuItem")) {
      const mi = document.createElement("button");
      mi.type = "button"; mi.id = "portalSkinMenuItem";
      mi.className = editBtn.className || "";
      mi.style.cssText = "display:flex;align-items:center;gap:8px;width:100%;text-align:left;";
      mi.innerHTML = `${IC.palette}<span>${tr("Оформление (скины)", "Ko'rinish (skinlar)")}</span>`;
      mi.onclick = () => { try { document.body.click(); } catch (_) {} setTimeout(openSkinModal, 30); };
      editBtn.parentElement.appendChild(mi);
    }
  }

  // команда /skin в палитре
  const origGS = window.renderGlobalSearchResults;
  if (typeof origGS === "function" && !origGS.__pskWrapped) {
    const w = function (q) {
      const s = String(q || "").trim().toLowerCase();
      const box = document.getElementById("globalSearchResults");
      if (box && (s.startsWith("/skin") || s.startsWith("/скин") || s.startsWith("/оформление"))) {
        box.innerHTML = `<div class="gs-group-title">${tr("Оформление", "Ko'rinish")}</div>
          <div class="gs-item" onclick="closeModal('globalSearchModal'); window.openPortalSkinModal();">
            <div><div class="gs-item-title">${tr("Выбрать скин портала", "Portal skinini tanlash")}</div>
            <div class="gs-item-sub">${tr("Aurora Glass • Neobrutal • Mono Zen • Classic", "Aurora Glass • Neobrutal • Mono Zen • Classic")}</div></div>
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