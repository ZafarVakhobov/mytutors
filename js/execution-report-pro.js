// ==================== EXECUTION REPORT PRO (js/execution-report-pro.js) ====================
// Подключается в index.html сразу после <script src="js/app.js"></script>
// (порядок относительно других enhancement-модулей не важен).
// Исправляет: отступы модалки Ijro xati, фирменный select языка, фото и разделители в DOCX/PDF.
(function initExecutionReportPro() {
  if (window.__execReportProLoaded) return;
  window.__execReportProLoaded = true;

  function tr(ru, oz) {
    if (typeof window.t === "function") { try { return window.t(ru, oz); } catch (_) {} }
    return (typeof currentLang !== "undefined" && currentLang === "oz") ? oz : ru;
  }
  function esc(s) { return typeof escapeHtml === "function" ? escapeHtml(s) : String(s ?? ""); }
  function workerBase() {
    try {
      if (typeof TELEGRAM_WORKER_URL === "string" && TELEGRAM_WORKER_URL.startsWith("http"))
        return TELEGRAM_WORKER_URL.replace(/\/+$/, "");
    } catch (_) {}
    return "";
  }

  // ---------- 1. СТИЛИ (ВОЗДУХ МЕЖДУ СЕКЦИЯМИ + ФИРМЕННЫЙ SELECT) ----------
  function ensureExecProStyles() {
    if (document.getElementById("execReportProStyles")) return;
    const st = document.createElement("style");
    st.id = "execReportProStyles";
    st.textContent = `
      #executionCertificateModal .modal-body { padding: 20px 22px; }
      .exec-pro-grid { display: grid; grid-template-columns: repeat(3, minmax(0,1fr)); gap: 14px; margin-bottom: 20px; }
      .exec-pro-grid .form-group { margin-bottom: 0; }
      @media (max-width: 760px) { .exec-pro-grid { grid-template-columns: 1fr; } }
      .exec-pro-lang .cs-trigger { height: 42px; padding: 0 14px; font-size: 14px; border-radius: 12px; background: var(--surface-alt); }
      .exec-pro-section { margin-bottom: 20px; }
      .exec-pro-tags-head { display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap; margin-bottom: 12px; }
      .exec-pro-tags-head .form-label { margin: 0; }
      .exec-pro-tags-actions { display: inline-flex; align-items: center; gap: 8px; }
      #executionReportTagSearch { margin-bottom: 12px; }
      .exec-pro-tags-box { display: flex; flex-wrap: wrap; gap: 8px; max-height: 158px; overflow-y: auto; padding: 12px; border: 1px solid var(--border); border-radius: 12px; background: var(--surface-alt); }
      .exec-tag-chip { display: inline-flex; align-items: center; gap: 7px; padding: 6px 12px; margin: 0; cursor: pointer; }
      .exec-tag-chip input { margin: 0; }
      .exec-pro-hint { margin-top: 10px; }
      #executionReportStats { margin-bottom: 20px; }
      .exec-pro-preview-label { display: block; margin-bottom: 10px; }
      #executionReportText { min-height: 300px; resize: vertical; line-height: 1.55; font-family: inherit; }
      .exec-pro-options-row { display: flex; align-items: center; gap: 10px; margin-top: 14px; flex-wrap: wrap; }
      .exec-pro-options-row label { display: inline-flex; align-items: center; gap: 8px; font-size: 12.5px; font-weight: 600; color: var(--text); cursor: pointer; }
      .exec-pro-footnote { margin-top: 10px; }
      #executionCertificateModal .modal-foot { gap: 10px; }
      .exec-pro-foot-actions { display: inline-flex; align-items: center; gap: 10px; flex-wrap: wrap; }
    `;
    document.head.appendChild(st);
  }

  // ---------- 2. МОДАЛКА С ПРАВИЛЬНЫМИ ОТСТУПАМИ И КАСТОМНЫМ SELECT ----------
  function renderExecLangSelect() {
    const hidden = document.getElementById("executionReportLang");
    const val = hidden ? hidden.value : "ru";
    const opts = [
      { value: "ru", label: "Русский" },
      { value: "uz", label: "O'zbekcha" }
    ];
    if (typeof renderCustomSelect === "function") {
      renderCustomSelect("executionReportLangWrap", opts, val, (v) => {
        if (hidden) hidden.value = v;
        renderExecLangSelect();
        if (typeof updateExecutionReportPreview === "function") updateExecutionReportPreview();
      });
    }
  }

  // Переопределяем рендер тегов: те же ID и та же логика, но с воздухом и фирменными чипами
  window.renderExecutionReportTags = function () {
    const box = document.getElementById("executionReportTags");
    if (!box) return;
    const query = (document.getElementById("executionReportTagSearch")?.value || "").trim().toLowerCase();
    const source = typeof getExecutionReportSourcePosts === "function" ? getExecutionReportSourcePosts() : [];
    const available = [...new Set(source.flatMap(p => Array.isArray(p.tags) ? p.tags : []))]
      .sort((a, b) => a.localeCompare(b));
    const tags = available.filter(tg => !query || tg.toLowerCase().includes(query));
    box.innerHTML = tags.length ? tags.map(tg => `
      <label class="tag-chip exec-tag-chip ${executionReportSelectedTags.has(tg) ? "active" : ""}">
        <input type="checkbox" value="${esc(tg)}" ${executionReportSelectedTags.has(tg) ? "checked" : ""}
               onchange="toggleExecutionReportTag(this.value, this.checked)" />
        <span>${esc(tg)}</span>
      </label>
    `).join("") : `<span class="st-meta">${tr("Теги не найдены", "Teglar topilmadi")}</span>`;
  };

  // Разделители в текстовом предпросмотре (пустая строка перед каждым постом и тег-секцией)
  const _origMakeExecText = window.makeExecutionCertificateText;
  if (typeof _origMakeExecText === "function") {
    window.makeExecutionCertificateText = function () {
      const raw = _origMakeExecText.apply(this, arguments);
      const out = [];
      String(raw || "").split(/\r?\n/).forEach(line => {
        if (/^\s*(\d{2}\.\d{2}\.\d{4}\s*[—–-]|•\s)/.test(line) && out.length && out[out.length - 1].trim() !== "") out.push("");
        out.push(line);
      });
      return out.join("\n");
    };
  }

  window.openExecutionCertificateBuilder = function () {
    ensureExecProStyles();
    let modal = document.getElementById("executionCertificateModal");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "executionCertificateModal";
      modal.className = "modal-backdrop hidden";
      modal.style.zIndex = "1380";
      modal.addEventListener("click", e => { if (e.target === modal) closeModal("executionCertificateModal"); });
      document.body.appendChild(modal);
      document.addEventListener("keydown", e => {
        if (e.key === "Escape" && !modal.classList.contains("hidden")) closeModal("executionCertificateModal");
      });
    }

    const today = new Date();
    const todayIso = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
    const fromVal = document.getElementById("reportDateFrom")?.value || `${today.getFullYear()}-01-01`;
    const toVal = document.getElementById("reportDateTo")?.value || todayIso;
    const langVal = (typeof currentLang !== "undefined" && currentLang === "oz") ? "uz" : "ru";
    executionReportSelectedTags = new Set(typeof reportSelectedTag !== "undefined" && reportSelectedTag !== "all" ? [reportSelectedTag] : []);

    modal.innerHTML = `
      <div class="modal-box" style="width:min(920px,96vw);max-width:920px;max-height:92vh;display:flex;flex-direction:column;" onclick="event.stopPropagation()">
        <div class="modal-head">
          <div>
            <h3 class="modal-title">${tr("Конструктор справки / Ijro xati", "Ma'lumotnoma / Ijro xati konstruktori")}</h3>
            <div class="st-meta">${tr("Формирует справку по сохранённым публикациям Telegram, с фото и разделителями между постами.", "Saqlangan Telegram postlari asosida, foto va postlar orasidagi ajratgichlar bilan ma'lumotnoma tayyorlaydi.")}</div>
          </div>
          <button type="button" class="icon-circle-btn sm" onclick="closeModal('executionCertificateModal')" aria-label="${tr("Закрыть", "Yopish")}">×</button>
        </div>
        <div class="modal-body" style="overflow:auto;">
          <div class="exec-pro-grid">
            <div class="form-group">
              <label class="form-label">${tr("Период с", "Davr boshlanishi")}</label>
              <input id="executionReportFrom" type="date" class="form-input" value="${fromVal}" onchange="updateExecutionReportPreview()" />
            </div>
            <div class="form-group">
              <label class="form-label">${tr("Период по", "Davr tugashi")}</label>
              <input id="executionReportTo" type="date" class="form-input" value="${toVal}" onchange="updateExecutionReportPreview()" />
            </div>
            <div class="form-group">
              <label class="form-label">${tr("Язык документа", "Hujjat tili")}</label>
              <div class="custom-select exec-pro-lang" id="executionReportLangWrap"></div>
              <input type="hidden" id="executionReportLang" value="${langVal}" />
            </div>
          </div>

          <div class="exec-pro-section">
            <div class="exec-pro-tags-head">
              <label class="form-label">${tr("Направления / теги", "Yo'nalishlar / teglar")}</label>
              <div class="exec-pro-tags-actions">
                <button type="button" class="btn-export sm" onclick="selectExecutionReportTags(true)">${tr("Выбрать все", "Barchasini tanlash")}</button>
                <button type="button" class="btn-export sm" onclick="selectExecutionReportTags(false)">${tr("Очистить", "Tozalash")}</button>
              </div>
            </div>
            <input id="executionReportTagSearch" type="search" class="form-input" placeholder="${tr("Найти тег...", "Tegni qidirish...")}" oninput="renderExecutionReportTags()" />
            <div id="executionReportTags" class="exec-pro-tags-box"></div>
            <div class="st-meta exec-pro-hint">${tr("Если теги не выбраны, попадут все направления.", "Teg tanlanmasa, barcha yo'nalishlar olinadi.")}</div>
          </div>

          <div id="executionReportStats" class="report-summary-box"></div>

          <div class="exec-pro-section" style="margin-bottom:0;">
            <label class="form-label exec-pro-preview-label">${tr("Предпросмотр справки — текст можно поправить перед выгрузкой", "Ma'lumotnoma oldindan ko'rish — eksportdan oldin matnni tahrirlash mumkin")}</label>
            <textarea id="executionReportText" class="form-input" spellcheck="true"></textarea>
            <div class="exec-pro-options-row">
              <label><input type="checkbox" id="execProIncludePhotos" checked /> ${tr("Включить фото постов в DOCX и PDF", "Postlar fotolarini DOCX va PDF ga qo'shish")}</label>
            </div>
            <div class="st-meta exec-pro-footnote">${tr("Охват рассчитывается по текущему числу студентов в отмеченных группах. Это оценка аудитории, а не фактическая посещаемость.", "Qamrov tanlangan guruhlardagi talabalar soni bo'yicha hisoblanadi. Bu auditoriya bahosi, amaldagi qatnashuv soni emas.")}</div>
          </div>
        </div>
        <div class="modal-foot" style="justify-content:space-between;">
          <button type="button" class="btn-ghost" onclick="closeModal('executionCertificateModal')">${tr("Закрыть", "Yopish")}</button>
          <div class="exec-pro-foot-actions">
            <button type="button" class="btn-export" id="execProPdfBtn" onclick="exportExecutionCertificatePdf()">PDF</button>
            <button type="button" class="btn-blue" id="execProDocxBtn" onclick="exportExecutionCertificateDocx()">DOCX</button>
          </div>
        </div>
      </div>
    `;

    renderExecLangSelect();
    window.renderExecutionReportTags();
    if (typeof updateExecutionReportPreview === "function") updateExecutionReportPreview();
    modal.classList.remove("hidden");
  };

  // ---------- 3. ПАРСЕР ТЕКСТА СПРАВКИ В СТРУКТУРНЫЕ БЛОКИ ----------
  function execParseBlocks(text, posts) {
    const lines = String(text || "").split(/\r?\n/);
    const blocks = [];
    let cur = null, nonEmpty = 0;
    const dateRe = /^\s*(\d{2}\.\d{2}\.\d{4})\s*[—–-]\s*(.*)$/;
    const srcRe = /^\s*(Manba|Источник)\s*:\s*(\S+)/i;
    const metaRe = /^\s*(Guruhlar|Группы|Qamrov|Охват)\s*:/i;
    const flush = () => { if (cur) { blocks.push(cur); cur = null; } };

    for (const rawLine of lines) {
      const line = rawLine.replace(/\s+$/, "");
      const dm = line.match(dateRe);
      if (dm) { flush(); cur = { type: "post", date: dm[1], head: dm[2] || "", body: [], meta: [], src: "", srcLabel: "" }; continue; }
      if (/^\s*•\s+/.test(line)) { flush(); blocks.push({ type: "tag", text: line.trim() }); continue; }
      if (cur) {
        const sm = line.match(srcRe);
        if (sm) { cur.srcLabel = sm[1]; cur.src = sm[2]; continue; }
        if (metaRe.test(line)) { cur.meta.push(line.trim()); continue; }
        cur.body.push(line.trim());
        continue;
      }
      if (!line.trim()) continue;
      nonEmpty++;
      if (nonEmpty === 1) { blocks.push({ type: "title", text: line.trim() }); continue; }
      if (nonEmpty === 2 && /\d{4}-\d{2}-\d{2}/.test(line)) { blocks.push({ type: "subtitle", text: line.trim() }); continue; }
      if (/^\s*(Eslatma|Примечание)\s*:/i.test(line)) { blocks.push({ type: "note", text: line.trim() }); continue; }
      if (/^\s*(Yönalişlar|Направления)\s*:/i.test(line)) { blocks.push({ type: "label", text: line.trim() }); continue; }
      blocks.push({ type: "para", text: line.trim() });
    }
    flush();

    const byUrl = new Map(posts.map(p => [p.url, p]));
    const norm = s => String(s || "").replace(/\s+/g, " ").trim().toLowerCase();
    for (const b of blocks) {
      if (b.type !== "post") continue;
      let p = b.src ? byUrl.get(b.src) : null;
      if (!p) {
        const iso = b.date.split(".").reverse().join("-");
        const cands = posts.filter(x => x.date === iso);
        if (cands.length === 1) p = cands[0];
        else if (cands.length > 1) {
          const head = norm(b.head).slice(0, 40);
          p = cands.find(x => head && norm(x.text).includes(head)) || null;
        }
      }
      b.post = p || null;
    }
    return blocks;
  }

  // ---------- 4. ЗАГРУЗКА И ПОДГОТОВКА ФОТО ДЛЯ DOCX ----------
  async function execFetchImageBytes(url) {
    const tries = [];
    const wb = workerBase();
    if (wb) tries.push(`${wb}/img?url=${encodeURIComponent(url)}`);
    tries.push(url);
    for (const u of tries) {
      try {
        const ctrl = new AbortController();
        const tm = setTimeout(() => ctrl.abort(), 15000);
        const res = await fetch(u, { signal: ctrl.signal });
        clearTimeout(tm);
        if (!res.ok) continue;
        const ct = (res.headers.get("content-type") || "").toLowerCase();
        const bytes = new Uint8Array(await res.arrayBuffer());
        if (bytes.length < 100) continue;
        let mime = ct.startsWith("image/") ? ct.split(";")[0] : "";
        if (!mime) {
          if (bytes[0] === 0x89 && bytes[1] === 0x50) mime = "image/png";
          else if (bytes[0] === 0xFF && bytes[1] === 0xD8) mime = "image/jpeg";
          else if (bytes[0] === 0x52 && bytes[1] === 0x49) mime = "image/webp";
          else if (bytes[0] === 0x47 && bytes[1] === 0x49) mime = "image/gif";
          else continue;
        }
        return { bytes, mime };
      } catch (_) {}
    }
    return null;
  }
  function execB64ToBytes(b64) {
    const bin = atob(b64);
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }
  function execMeasure(dataUrl) {
    return new Promise(resolve => {
      const img = new Image();
      img.onload = () => resolve({ w: img.naturalWidth || img.width, h: img.naturalHeight || img.height, img });
      img.onerror = () => resolve(null);
      img.src = dataUrl;
    });
  }
  async function execPrepareImage(url) {
    let raw = null;
    if (String(url).startsWith("data:")) {
      const m = String(url).match(/^data:([^;]+);base64,([\s\S]*)$/);
      if (m) raw = { bytes: execB64ToBytes(m[2]), mime: m[1] };
    } else if (/^https?:\/\//i.test(url)) {
      raw = await execFetchImageBytes(url);
    }
    if (!raw) return null;
    const dataUrl = await new Promise(r => {
      const fr = new FileReader();
      fr.onload = () => r(fr.result);
      fr.onerror = () => r("");
      fr.readAsDataURL(new Blob([raw.bytes], { type: raw.mime }));
    });
    if (!dataUrl) return null;
    const dim = await execMeasure(dataUrl);
    if (!dim || !dim.w) return null;
    const needReencode = raw.mime === "image/webp" || dim.w > 1280 || raw.bytes.length > 350000;
    if (!needReencode) {
      const ext = raw.mime === "image/png" ? "png" : (raw.mime === "image/gif" ? "gif" : "jpg");
      return { bytes: raw.bytes, ext, mime: raw.mime, width: dim.w, height: dim.h };
    }
    const scale = Math.min(1, 1280 / dim.w);
    const c = document.createElement("canvas");
    c.width = Math.max(1, Math.round(dim.w * scale));
    c.height = Math.max(1, Math.round(dim.h * scale));
    const ctx = c.getContext("2d");
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, c.width, c.height);
    ctx.drawImage(dim.img, 0, 0, c.width, c.height);
    return { bytes: execB64ToBytes(c.toDataURL("image/jpeg", 0.85).split(",")[1]), ext: "jpg", mime: "image/jpeg", width: c.width, height: c.height };
  }

  // ---------- 5. DOCX С ФОТО И ВИДИМЫМИ РАЗДЕЛИТЕЛЯМИ МЕЖДУ ПОСТАМИ ----------
  window.exportExecutionCertificateDocx = async function () {
    const text = document.getElementById("executionReportText")?.value || "";
    const { posts, invalidRange } = getExecutionReportPosts();
    if (invalidRange || !posts.length || !text.trim()) {
      showToast(tr("Проверьте даты и выберите период с публикациями.", "Sanalarni tekshirib, postlar bor davrni tanlang."));
      return;
    }
    if (typeof buildDocxZipBlob !== "function" || typeof docxPara !== "function" || typeof docxRun !== "function") {
      showToast(tr("Модуль DOCX недоступен.", "DOCX moduli mavjud emas."), { type: "error" });
      return;
    }
    const includePhotos = document.getElementById("execProIncludePhotos")?.checked !== false;
    const lang = document.getElementById("executionReportLang")?.value || "ru";
    const btn = document.getElementById("execProDocxBtn");
    if (btn) { btn.disabled = true; btn.textContent = tr("Формирование…", "Tayyorlanmoqda…"); }
    if (window.portalProgressBar) window.portalProgressBar.start();
    showToast(tr("Формирование DOCX с фото и разделителями...", "Foto va ajratgichlar bilan DOCX tayyorlanmoqda..."));

    try {
      const blocks = execParseBlocks(text, posts);
      const rels = [];
      const media = [];
      const exts = new Set();
      let nextRid = 1, docPrId = 100, skippedPhotos = 0;
      const registerHyperlink = url => {
        const ex = rels.find(r => r.type === "hyperlink" && r.target === url);
        if (ex) return ex.id;
        const id = `rId${nextRid++}`;
        rels.push({ id, type: "hyperlink", target: url });
        return id;
      };
      const parts = [];
      const separator = () => parts.push(docxPara(docxRun("", { sz: 4 }), { borderBottom: true, before: 160, after: 120 }));

      for (const b of blocks) {
        if (b.type === "title") { parts.push(docxPara(docxRun(b.text, { bold: true, sz: 28 }), { align: "center", after: 40 })); continue; }
        if (b.type === "subtitle") { parts.push(docxPara(docxRun(b.text, { sz: 21, color: "475569" }), { align: "center", after: 160 })); continue; }
        if (b.type === "label") { parts.push(docxPara(docxRun(b.text, { bold: true, sz: 22 }), { before: 120, after: 60 })); continue; }
        if (b.type === "note") { parts.push(docxPara(docxRun(b.text, { italic: true, sz: 20, color: "64748B" }), { before: 200, after: 40 })); continue; }
        if (b.type === "tag") { parts.push(docxPara(docxRun(b.text, { bold: true, sz: 24, color: "C2410C" }), { before: 260, after: 60 })); continue; }
        if (b.type === "para") { parts.push(docxPara(docxRun(b.text, { sz: 22 }), { align: "both", after: 70 })); continue; }
        if (b.type !== "post") continue;

        // Видимый разделитель перед каждым постом
        separator();
        parts.push(docxPara(
          docxRun(`${b.date} — `, { bold: true, sz: 23, color: "0F172A" }) + docxRun(b.head || "", { sz: 22 }),
          { align: "both", before: 40, after: 70 }
        ));
        b.body.forEach(ln => {
          if (!ln) { parts.push(docxPara(docxRun("", { sz: 8 }), { after: 40 })); return; }
          parts.push(docxPara(docxRun(ln, { sz: 22 }), { align: "both", after: 55 }));
        });
        b.meta.forEach(ln => {
          const idx = ln.indexOf(":");
          const label = idx > -1 ? ln.slice(0, idx + 1) : ln;
          const value = idx > -1 ? ln.slice(idx + 1) : "";
          parts.push(docxPara(
            docxRun(label + " ", { bold: true, sz: 20, color: "475569" }) + docxRun(value, { sz: 20, color: "475569" }),
            { after: 45 }
          ));
        });
        if (b.src) {
          const rid = registerHyperlink(b.src);
          const linkRun = docxRun(b.src, { sz: 20, color: "2563EB" }).replace(/<w:rPr>/g, '<w:rPr><w:u w:val="single"/>');
          parts.push(docxPara(
            docxRun(`${b.srcLabel || "Manba"}: `, { bold: true, sz: 20, color: "475569" }) +
            `<w:hyperlink r:id="${rid}" w:history="1">${linkRun}</w:hyperlink>`,
            { after: 70 }
          ));
        }
        // Фото поста
        if (includePhotos && b.post) {
          const imgs = (b.post.images || []).filter(u => typeof isRealPostPhoto !== "function" || isRealPostPhoto(u));
          for (const imgUrl of imgs) {
            const im = await execPrepareImage(imgUrl);
            if (!im) { skippedPhotos++; continue; }
            const rid = `rId${nextRid++}`;
            const num = media.length + 1;
            rels.push({ id: rid, type: "image", target: `media/exec_img_${num}.${im.ext}` });
            media.push({ name: `word/media/exec_img_${num}.${im.ext}`, data: im.bytes });
            exts.add(im.ext);
            let cx = Math.round(im.width * 9525), cy = Math.round(im.height * 9525);
            const maxW = 6000000, maxH = 7600000;
            if (cx > maxW) { cy = Math.round(cy * (maxW / cx)); cx = maxW; }
            if (cy > maxH) { cx = Math.round(cx * (maxH / cy)); cy = maxH; }
            const id = docPrId++;
            const drawing = `<w:r><w:drawing><wp:inline distT="0" distB="0" distL="0" distR="0"><wp:extent cx="${cx}" cy="${cy}"/><wp:effectExtent l="0" t="0" r="0" b="0"/><wp:docPr id="${id}" name="ExecImg${num}"/><wp:cNvGraphicFramePr><a:graphicFrameLocks xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" noChangeAspect="1"/></wp:cNvGraphicFramePr><a:graphic xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main"><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:pic xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:nvPicPr><pic:cNvPr id="${id}" name="exec_img_${num}.${im.ext}"/><pic:cNvPicPr/></pic:nvPicPr><pic:blipFill><a:blip r:embed="${rid}"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill><pic:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="${cx}" cy="${cy}"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></pic:spPr></pic:pic></a:graphicData></a:graphic></wp:inline></w:drawing></w:r>`;
            parts.push(docxPara(drawing, { align: "center", before: 60, after: 80 }));
          }
        }
      }

      const documentXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing">
<w:body>${parts.join("")}
<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1134" w:right="850" w:bottom="1134" w:left="1417" w:header="708" w:footer="708" w:gutter="0"/></w:sectPr>
</w:body></w:document>`;
      const extTypes = [...exts].map(e => `<Default Extension="${e}" ContentType="${e === "png" ? "image/png" : e === "gif" ? "image/gif" : "image/jpeg"}"/>`).join("");
      const contentTypes = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
<Default Extension="xml" ContentType="application/xml"/>${extTypes}
<Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>
</Types>`;
      const rootRels = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>
</Relationships>`;
      const docRels = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
${rels.map(r => r.type === "hyperlink"
        ? `<Relationship Id="${r.id}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/hyperlink" Target="${docxXmlEsc(r.target)}" TargetMode="External"/>`
        : `<Relationship Id="${r.id}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="${r.target}"/>`).join("")}
</Relationships>`;

      const blob = buildDocxZipBlob([
        { name: "[Content_Types].xml", data: contentTypes },
        { name: "_rels/.rels", data: rootRels },
        { name: "word/_rels/document.xml.rels", data: docRels },
        { name: "word/document.xml", data: documentXml },
        ...media
      ]);
      triggerDownload(URL.createObjectURL(blob), `Ijro_xati_${new Date().toISOString().slice(0, 10)}.docx`);
      showToast(skippedPhotos
        ? tr(`DOCX сформирован. Часть фото (${skippedPhotos}) недоступна и пропущена.`, `DOCX tayyorlandi. Ba'zi fotolar (${skippedPhotos}) mavjud emas va o'tkazib yuborildi.`)
        : tr("Справка DOCX с фото и разделителями сформирована.", "Foto va ajratgichlar bilan DOCX ma'lumotnoma tayyorlandi."));
    } catch (err) {
      console.error("Execution DOCX error:", err);
      showToast(tr("Не удалось сформировать DOCX.", "DOCX faylni yaratib bo'lmadi."), { type: "error" });
    } finally {
      if (btn) { btn.disabled = false; btn.textContent = "DOCX"; }
      if (window.portalProgressBar) window.portalProgressBar.done();
    }
  };

  // ---------- 6. PDF-ПЕЧАТЬ С ТЕМ ЖЕ СТРУКТУРИРОВАНИЕМ И ФОТО ----------
  window.exportExecutionCertificatePdf = function () {
    const text = document.getElementById("executionReportText")?.value || "";
    const { posts, invalidRange } = getExecutionReportPosts();
    if (invalidRange || !posts.length || !text.trim()) {
      showToast(tr("Проверьте даты и выберите период с публикациями.", "Sanalarni tekshirib, postlar bor davrni tanlang."));
      return;
    }
    const win = window.open("", "_blank");
    if (!win) { showToast(tr("Разрешите всплывающее окно для печати в PDF.", "PDF ga chop etish uchun qalqib chiquvchi oynaga ruxsat bering.")); return; }
    const includePhotos = document.getElementById("execProIncludePhotos")?.checked !== false;
    const wb = workerBase();
    const blocks = execParseBlocks(text, posts);
    const html = blocks.map(b => {
      if (b.type === "title") return `<h1>${esc(b.text)}</h1>`;
      if (b.type === "subtitle") return `<div class="sub">${esc(b.text)}</div>`;
      if (b.type === "label") return `<div class="lbl">${esc(b.text)}</div>`;
      if (b.type === "note") return `<div class="note">${esc(b.text)}</div>`;
      if (b.type === "tag") return `<h2>${esc(b.text)}</h2>`;
      if (b.type === "para") return `<p>${esc(b.text)}</p>`;
      if (b.type !== "post") return "";
      let out = `<hr class="sep"/><p class="post"><strong>${esc(b.date)} —</strong> ${esc(b.head)}</p>`;
      b.body.forEach(ln => { if (ln) out += `<p>${esc(ln)}</p>`; });
      b.meta.forEach(ln => { out += `<div class="meta">${esc(ln)}</div>`; });
      if (b.src) out += `<div class="meta">${esc(b.srcLabel || "Manba")}: <a href="${esc(b.src)}">${esc(b.src)}</a></div>`;
      if (includePhotos && b.post) {
        (b.post.images || []).filter(u => typeof isRealPostPhoto !== "function" || isRealPostPhoto(u)).forEach(u => {
          out += `<div class="ph"><img src="${esc(u)}" data-orig="${esc(u)}" referrerpolicy="no-referrer" onerror="this.onerror=null;${wb ? `this.src='${wb}/img?url='+encodeURIComponent(this.dataset.orig);` : `this.style.display='none';`}" /></div>`;
        });
      }
      return out;
    }).join("");
    win.document.write(`<!doctype html><html><head><meta charset="utf-8"><title>Ijro xati</title><style>
      body{font:12pt 'Times New Roman',serif;color:#111;margin:20mm;line-height:1.5}
      h1{text-align:center;font-size:15pt;margin:0 0 4pt}
      .sub{text-align:center;color:#475569;font-size:11pt;margin-bottom:14pt}
      h2{color:#c2410c;font-size:12.5pt;margin:16pt 0 6pt}
      .lbl{font-weight:700;margin:10pt 0 4pt}
      p{margin:0 0 6pt;text-align:justify}
      p.post{margin-top:4pt}
      .meta{color:#475569;font-size:10.5pt;margin-bottom:3pt}
      .note{color:#64748b;font-style:italic;font-size:10.5pt;margin-top:14pt}
      hr.sep{border:none;border-top:1px solid #cbd5e1;margin:12pt 0}
      .ph{text-align:center;margin:6pt 0}
      .ph img{max-width:100%;max-height:170mm}
      .print-note{font:10pt Arial,sans-serif;color:#666;margin-bottom:14px}
      @page{size:A4;margin:16mm}
      @media print{.print-note{display:none}}
    </style></head><body>
    <div class="print-note">${tr("В диалоге печати выберите «Сохранить как PDF».", "Chop etish oynasida «PDF sifatida saqlash»ni tanlang.")}</div>
    ${html}
    <script>
      window.addEventListener('load',function(){
        var imgs=[].slice.call(document.images);
        var wait=Promise.all(imgs.map(function(i){return i.complete?Promise.resolve():new Promise(function(r){i.onload=i.onerror=r;});}));
        var timeout=new Promise(function(r){setTimeout(r,4000);});
        Promise.race([wait,timeout]).then(function(){setTimeout(function(){window.print();},200);});
      });
    <\/script></body></html>`);
    win.document.close();
  };
})();