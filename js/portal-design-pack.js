// ==================== MYTUTORS DESIGN PACK (js/portal-design-pack.js) ====================
// WOW-эффекты для премиального ощущения портала:
// 1. Directional Page Transitions — анимация перехода между вкладками (iOS-style)
// 2. Ambient Background — живой Canvas-фон с реакциями на события
// 3. Parallax Bento — параллакс-эффект на bento-карточках при скролле
(function initPortalDesignPack() {
  if (window.__portalDesignPackLoaded) return;
  window.__portalDesignPackLoaded = true;

  // ---------- 0. ХЕЛПЕРЫ ----------
  function tr(ru, oz) {
    if (typeof window.t === "function") { try { return window.t(ru, oz); } catch (_) {} }
    return (typeof currentLang !== "undefined" && currentLang === "oz") ? oz : ru;
  }
  function reduceMotion() {
    try { return window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (_) { return false; }
  }
  function coarsePointer() {
    try { return window.matchMedia("(pointer: coarse)").matches; } catch (_) { return false; }
  }
  function getMe() { try { return typeof currentUser !== "undefined" ? currentUser : null; } catch (_) { return null; } }

  // Защита от самопетли MutationObserver
  let _dpRendering = false;
  function withDpGuard(fn) {
    _dpRendering = true;
    try { fn(); } finally { setTimeout(() => { _dpRendering = false; }, 0); }
  }

  // ---------- 1. СТИЛИ ----------
  function ensureDesignStyles() {
    if (document.getElementById("portalDesignStyles")) return;
    const st = document.createElement("style");
    st.id = "portalDesignStyles";
    st.textContent = `
      /* ===== DIRECTIONAL PAGE TRANSITIONS ===== */
      #appShell > .view-section { position: relative; }
      .dp-slide-enter-right {
        animation: dpSlideEnterRight 0.42s cubic-bezier(0.22, 1, 0.36, 1) both;
      }
      .dp-slide-enter-left {
        animation: dpSlideEnterLeft 0.42s cubic-bezier(0.22, 1, 0.36, 1) both;
      }
      @keyframes dpSlideEnterRight {
        from { opacity: 0; transform: translateX(30px); }
        to { opacity: 1; transform: translateX(0); }
      }
      @keyframes dpSlideEnterLeft {
        from { opacity: 0; transform: translateX(-30px); }
        to { opacity: 1; transform: translateX(0); }
      }

      /* ===== AMBIENT BACKGROUND ===== */
      #dpAmbientCanvas {
        position: fixed; top: 0; left: 0; width: 100%; height: 100%;
        pointer-events: none; z-index: 0; opacity: 0.6;
      }
      #appShell { position: relative; z-index: 1; }

      /* ===== PARALLAX BENTO ===== */
      #view-dashboard .bento-card,
      #view-dashboard .kpi-card {
        transition: transform 0.1s ease-out;
        will-change: transform;
      }

      /* ===== REDUCED MOTION ===== */
      @media (prefers-reduced-motion: reduce) {
        .dp-slide-enter-right,
        .dp-slide-enter-left,
        #view-dashboard .bento-card,
        #view-dashboard .kpi-card {
          animation: none !important;
          transition: none !important;
          transform: none !important;
        }
        #dpAmbientCanvas { display: none !important; }
      }
    `;
    document.head.appendChild(st);
  }

  // ---------- 2. DIRECTIONAL PAGE TRANSITIONS ----------
  const TAB_ORDER = ["dashboard", "students", "diaries", "telegram", "calendar", "reports", "settings"];
  let _lastTab = "";

  function installPageTransitions() {
    if (typeof window.switchTab !== "function" || window.switchTab.__dpWrapped) return;
    const orig = window.switchTab;
    const wrapped = function(tabName, subTab) {
      if (!reduceMotion() && tabName !== _lastTab) {
        const fromIdx = TAB_ORDER.indexOf(_lastTab);
        const toIdx = TAB_ORDER.indexOf(tabName);
        const direction = (fromIdx < toIdx) ? "right" : "left";
        const section = document.getElementById(`view-${tabName}`);
        if (section) {
          withDpGuard(() => {
            section.classList.remove("dp-slide-enter-right", "dp-slide-enter-left");
            void section.offsetWidth; // force reflow
            section.classList.add(`dp-slide-enter-${direction}`);
            setTimeout(() => section.classList.remove(`dp-slide-enter-${direction}`), 450);
          });
        }
      }
      _lastTab = tabName;
      return orig.apply(this, arguments);
    };
    wrapped.__dpWrapped = true;
    window.switchTab = wrapped;
  }

  // ---------- 3. AMBIENT BACKGROUND (Canvas) ----------
  let _ambientCanvas = null;
  let _ambientCtx = null;
  let _ambientParticles = [];
  let _ambientWaves = [];
  let _ambientRaf = 0;

  function createAmbientCanvas() {
    if (_ambientCanvas || reduceMotion() || coarsePointer()) return;
    _ambientCanvas = document.createElement("canvas");
    _ambientCanvas.id = "dpAmbientCanvas";
    document.body.insertBefore(_ambientCanvas, document.body.firstChild);
    _ambientCtx = _ambientCanvas.getContext("2d");
    resizeAmbientCanvas();
    window.addEventListener("resize", resizeAmbientCanvas, { passive: true });
    initAmbientParticles();
    animateAmbient();
  }

  function resizeAmbientCanvas() {
    if (!_ambientCanvas) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    _ambientCanvas.width = window.innerWidth * dpr;
    _ambientCanvas.height = window.innerHeight * dpr;
    _ambientCanvas.style.width = window.innerWidth + "px";
    _ambientCanvas.style.height = window.innerHeight + "px";
    _ambientCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function initAmbientParticles() {
    _ambientParticles = [];
    const count = Math.min(40, Math.floor(window.innerWidth / 40));
    for (let i = 0; i < count; i++) {
      _ambientParticles.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        r: 1 + Math.random() * 2,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        alpha: 0.1 + Math.random() * 0.2
      });
    }
  }

  function spawnWave(x, y, color, radius) {
    if (!_ambientCanvas || reduceMotion()) return;
    _ambientWaves.push({
      x, y, color,
      radius: radius || 80,
      maxRadius: radius ? radius * 3 : 240,
      alpha: 0.5,
      growth: 4
    });
  }

  function animateAmbient() {
    if (!_ambientCtx) return;
    const w = window.innerWidth, h = window.innerHeight;
    _ambientCtx.clearRect(0, 0, w, h);

    // Частицы
    _ambientParticles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > w) p.vx *= -1;
      if (p.y < 0 || p.y > h) p.vy *= -1;
      _ambientCtx.beginPath();
      _ambientCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      _ambientCtx.fillStyle = `rgba(var(--accent-rgb, 255, 107, 61), ${p.alpha})`;
      _ambientCtx.fill();
    });

    // Волны
    _ambientWaves = _ambientWaves.filter(wave => {
      wave.radius += wave.growth;
      wave.alpha *= 0.96;
      if (wave.alpha < 0.01 || wave.radius > wave.maxRadius) return false;
      _ambientCtx.beginPath();
      _ambientCtx.arc(wave.x, wave.y, wave.radius, 0, Math.PI * 2);
      _ambientCtx.strokeStyle = wave.color.replace("1)", `${wave.alpha})`);
      _ambientCtx.lineWidth = 2;
      _ambientCtx.stroke();
      return true;
    });

    _ambientRaf = requestAnimationFrame(animateAmbient);
  }

  function installAmbientHooks() {
    // Реакция на toast-уведомления
    if (typeof window.showToast === "function" && !window.showToast.__dpWrapped) {
      const orig = window.showToast;
      const wrapped = function(msg, opts) {
        const res = orig.apply(this, arguments);
        if (_ambientCanvas) {
          const type = (opts && opts.type) || "info";
          const color = type === "error" ? "rgba(239, 68, 68, 1)"
                      : type === "success" ? "rgba(16, 185, 129, 1)"
                      : "rgba(var(--accent-rgb, 255, 107, 61), 1)";
          spawnWave(window.innerWidth / 2, 80, color, 120);
        }
        return res;
      };
      wrapped.__dpWrapped = true;
      window.showToast = wrapped;
    }

    // Реакция на сохранение состояния
    if (typeof window.saveState === "function" && !window.saveState.__dpWrapped) {
      const orig = window.saveState;
      const wrapped = function() {
        const res = orig.apply(this, arguments);
        if (_ambientCanvas) {
          spawnWave(window.innerWidth - 100, 60, "rgba(37, 99, 235, 1)", 80);
        }
        return res;
      };
      wrapped.__dpWrapped = true;
      window.saveState = wrapped;
    }

    // Реакция на загрузку из Google Drive
    if (typeof window.loadFromGoogleDrive === "function" && !window.loadFromGoogleDrive.__dpWrapped) {
      const orig = window.loadFromGoogleDrive;
      const wrapped = async function() {
        const res = await orig.apply(this, arguments);
        if (_ambientCanvas) {
          spawnWave(window.innerWidth / 2, window.innerHeight / 2, "rgba(16, 185, 129, 1)", 200);
        }
        return res;
      };
      wrapped.__dpWrapped = true;
      window.loadFromGoogleDrive = wrapped;
    }
  }

  // ---------- 4. PARALLAX BENTO ----------
  let _parallaxObserver = null;

  function installParallax() {
    if (reduceMotion() || coarsePointer()) return;
    const dash = document.getElementById("view-dashboard");
    if (!dash) return;

    let lastScrollY = window.scrollY;
    let ticking = false;

    function updateParallax() {
      const cards = dash.querySelectorAll(".bento-card, .kpi-card");
      const viewportH = window.innerHeight;
      cards.forEach((card, idx) => {
        const rect = card.getBoundingClientRect();
        const centerY = rect.top + rect.height / 2;
        const offset = (centerY - viewportH / 2) / viewportH;
        const speed = 0.05 + (idx % 3) * 0.02; // разные скорости
        const translateY = offset * speed * 100;
        card.style.setProperty("--dp-parallax-y", `${translateY}px`);
        card.style.transform = `translateY(var(--dp-parallax-y, 0px))`;
      });
      ticking = false;
    }

    window.addEventListener("scroll", () => {
      if (!ticking) {
        requestAnimationFrame(updateParallax);
        ticking = true;
      }
    }, { passive: true });

    updateParallax();
  }

  // ---------- 5. ИНИЦИАЛИЗАЦИЯ ----------
  function initDesignPack() {
    if (!getMe()) return;
    ensureDesignStyles();
    installPageTransitions();
    createAmbientCanvas();
    installAmbientHooks();
    installParallax();
  }

  // Ждём загрузки пользователя
  if (getMe()) {
    initDesignPack();
  } else {
    const bootObs = new MutationObserver(() => {
      if (getMe() && document.getElementById("appShell")) {
        initDesignPack();
        bootObs.disconnect();
      }
    });
    bootObs.observe(document.body, { childList: true, subtree: true });
  }
})();