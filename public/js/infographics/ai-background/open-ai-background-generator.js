// v3.10.70 — The «🪄 توليد خلفية للجزء السفلي» window.
// The editor writes what the lower scene should show (buildings, port, desert…), may add a
// reference image, picks the light colour of the clean upper two thirds, the provider (Vertex
// Nano Banana 3 / OpenAI gpt-image-2 when enabled) and how many options. Each result is shown
// already composited as a 1080×1350 Instagram plate; sliders adjust the scene band height, zoom,
// fade and position; «حفظ واستخدام» stores the plate on the server and applies it.
// «التحقق من المصادر الرسمية» (on by default): the server first looks up official sources of a
// real building / landmark (Gemini + Google Search) and the window lists the sources it used.
// options: { onApplied?(item) } — called after the plate is saved and applied.
async function openAiBackgroundGenerator(options) {
  const opts = options || {};
  const QNA = window.QNA || {};
  const previous = document.getElementById('aiBackgroundGenerator');
  // v3.10.91: a minimized window (maybe still generating) is brought back instead of starting over.
  if (previous && previous.hidden && typeof previous.qnaRestore === 'function') { previous.qnaRestore(); return; }
  if (previous) previous.remove();
  const strayChip = document.getElementById('aiBgMinimizedChip');
  if (strayChip) strayChip.remove();

  const el = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  };

  const overlay = el('div', 'ai-bg-gen');
  overlay.id = 'aiBackgroundGenerator';
  overlay.dir = 'rtl';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  const box = el('div', 'ai-bg-gen__box');
  const header = el('div', 'ai-bg-gen__header');
  const title = el('div', 'ai-bg-gen__title', '🪄 توليد صورة الخلفية');
  const close = el('button', 'ai-bg-gen__close', '✕');
  close.type = 'button';
  close.setAttribute('aria-label', 'إغلاق');
  // v3.10.91: «—» minimizes the window; generation keeps running while the editor works on other parts.
  const minimize = el('button', 'ai-bg-gen__close ai-bg-gen__minimize', '—');
  minimize.type = 'button';
  minimize.id = 'aiBgMinimize';
  minimize.title = 'تصغير — يستمر التوليد';
  minimize.setAttribute('aria-label', 'تصغير');
  const headerButtons = el('div', 'ai-bg-gen__header-buttons');
  headerButtons.append(minimize, close);
  header.append(title, headerButtons);

  const body = el('div', 'ai-bg-gen__body');
  const form = el('div', 'ai-bg-gen__form');
  const stage = el('div', 'ai-bg-gen__stage');

  const field = (labelText, control, hintText) => {
    const wrap = el('label', 'ai-bg-gen__field');
    wrap.appendChild(el('span', 'ai-bg-gen__label', labelText));
    wrap.appendChild(control);
    if (hintText) wrap.appendChild(el('span', 'ai-bg-gen__hint', hintText));
    return wrap;
  };

  const providerSelect = el('select', 'ai-bg-gen__input');
  providerSelect.id = 'aiBgProvider';
  const prompt = el('textarea', 'ai-bg-gen__input ai-bg-gen__prompt');
  prompt.id = 'aiBgPrompt';
  prompt.rows = 4;
  prompt.maxLength = 1000;
  prompt.placeholder = 'مثال: أفق الدوحة وأبراج الخليج الغربي في صباح صافٍ، منظر من البحر';
  const countSelect = el('select', 'ai-bg-gen__input');
  countSelect.id = 'aiBgCount';
  [1, 2, 3, 4].forEach((n) => {
    const option = el('option', '', String(n));
    option.value = String(n);
    countSelect.appendChild(option);
  });
  countSelect.value = '2';

  const refInput = el('input');
  refInput.type = 'file';
  refInput.accept = 'image/png,image/jpeg,image/webp';
  refInput.id = 'aiBgReference';
  refInput.className = 'ai-bg-gen__file';
  const refRow = el('div', 'ai-bg-gen__ref');
  const refPick = el('button', 'ai-bg-gen__btn ai-bg-gen__btn--ghost ai-bg-gen__ref-pick', '📎 اختيار أو لصق صورة مرجعية (⌘V)'); // v3.10.87
  refPick.type = 'button';
  const refThumb = el('img', 'ai-bg-gen__ref-thumb');
  refThumb.alt = '';
  refThumb.hidden = true;
  const refClear = el('button', 'ai-bg-gen__btn ai-bg-gen__btn--ghost', '✕ إزالة');
  refClear.type = 'button';
  refClear.hidden = true;
  refRow.append(refPick, refThumb, refClear, refInput);

  const colours = QNA.getAiBackgroundBackdropColors();
  const colourRow = el('div', 'ai-bg-gen__colours');
  colourRow.id = 'aiBgColours';
  colours.forEach((colour) => {
    const chip = el('button', 'ai-bg-gen__colour');
    chip.type = 'button';
    chip.dataset.colour = colour.id;
    chip.title = colour.nameAr;
    chip.style.background = colour.swatch;
    chip.appendChild(el('span', '', colour.nameAr));
    colourRow.appendChild(chip);
  });
  const customColour = el('input', 'ai-bg-gen__colour-custom');
  customColour.type = 'color';
  customColour.id = 'aiBgCustomColour';
  customColour.value = '#E5EEF7';
  customColour.title = 'لون فاتح آخر';
  colourRow.appendChild(customColour);

  // v3.10.77: «صورة كاملة» (default) — the model paints the whole background, no cut;
  // «دمج مع الخلفية» — the v3.10.70 strip merged into the clean texture in the browser.
  const layouts = [
    { id: 'full', nameAr: 'صورة كاملة', hintAr: 'بدون قطع — الموصى به' },
    { id: 'strip', nameAr: 'دمج مع الخلفية', hintAr: 'مشهد يُدمج مع الخلفية الموحدة' }
  ];
  const layoutRow = el('div', 'ai-bg-gen__positions ai-bg-gen__layouts');
  layoutRow.id = 'aiBgLayouts';
  layouts.forEach((item) => {
    const chip = el('button', 'ai-bg-gen__position');
    chip.type = 'button';
    chip.dataset.layout = item.id;
    chip.appendChild(el('strong', '', item.nameAr));
    chip.appendChild(el('small', '', item.hintAr));
    layoutRow.appendChild(chip);
  });
  // v3.10.75: where the image sits; the rest stays clean for text.
  const positions = [
    { id: 'bottom', nameAr: 'أسفل', hintAr: 'النص في الأعلى' },
    { id: 'middle', nameAr: 'وسط', hintAr: 'النص في الأعلى والأسفل' },
    { id: 'top', nameAr: 'أعلى', hintAr: 'النص في الأسفل' }
  ];
  const positionRow = el('div', 'ai-bg-gen__positions');
  positionRow.id = 'aiBgPositions';
  positions.forEach((item) => {
    const chip = el('button', 'ai-bg-gen__position');
    chip.type = 'button';
    chip.dataset.position = item.id;
    chip.appendChild(el('strong', '', item.nameAr));
    chip.appendChild(el('small', '', item.hintAr));
    positionRow.appendChild(chip);
  });

  // v3.10.76: image effects — filled from the server's allow-list after the status check.
  const styleRow = el('div', 'ai-bg-gen__chips');
  styleRow.id = 'aiBgStyles';
  const lightRow = el('div', 'ai-bg-gen__chips');
  lightRow.id = 'aiBgLights';
  // v3.10.78: colour mood of the whole background and optional topic symbols (server allow-list).
  const themeRow = el('div', 'ai-bg-gen__chips');
  themeRow.id = 'aiBgThemes';
  const symbolRow = el('div', 'ai-bg-gen__chips');
  symbolRow.id = 'aiBgSymbols';
  const patternRow = el('div', 'ai-bg-gen__chips');
  patternRow.id = 'aiBgPatterns';
  // v3.10.78: «نوع المشهد» — one scene / two cities or countries merged / background for a real person's photo.
  const compositions = [
    { id: 'single', nameAr: 'مشهد واحد' },
    { id: 'twoCities', nameAr: 'مدينتان أو دولتان' },
    { id: 'hero', nameAr: 'عنصر رمزي في المنتصف' },
    { id: 'portrait', nameAr: 'شخصية مع عناصر' }
  ];
  const compositionRow = el('div', 'ai-bg-gen__chips');
  compositionRow.id = 'aiBgCompositions';
  compositions.forEach((item) => {
    const chip = el('button', 'ai-bg-gen__chip', item.nameAr);
    chip.type = 'button';
    chip.dataset.composition = item.id;
    compositionRow.appendChild(chip);
  });
  const cityBox = el('div', 'ai-bg-gen__cities');
  cityBox.hidden = true;
  const cityA = el('input', 'ai-bg-gen__input');
  cityA.id = 'aiBgCityA';
  cityA.maxLength = 60;
  cityA.placeholder = 'المدينة / الدولة الأولى (يمين) — مثال: الدوحة';
  const cityB = el('input', 'ai-bg-gen__input');
  cityB.id = 'aiBgCityB';
  cityB.maxLength = 60;
  cityB.placeholder = 'المدينة / الدولة الثانية (يسار) — مثال: لندن';
  cityBox.append(cityA, cityB);
  const portraitBox = el('div', 'ai-bg-gen__portrait');
  portraitBox.hidden = true;
  const sideRow = el('div', 'ai-bg-gen__chips');
  sideRow.id = 'aiBgPortraitSide';
  [{ id: 'right', nameAr: 'الشخصية يمين' }, { id: 'left', nameAr: 'الشخصية يسار' }].forEach((item) => {
    const chip = el('button', 'ai-bg-gen__chip', item.nameAr);
    chip.type = 'button';
    chip.dataset.side = item.id;
    sideRow.appendChild(chip);
  });
  portraitBox.append(sideRow, el('span', 'ai-bg-gen__hint', 'تُترك مساحة هادئة لصورة الشخصية الحقيقية، وتُضاف الصورة من خانة الصورة في القالب — لا يرسم الذكاء الاصطناعي الأشخاص أو الوجوه.'));
  const flagsWrap = el('label', 'ai-bg-gen__check');
  const flagsCheck = el('input');
  flagsCheck.type = 'checkbox';
  flagsCheck.id = 'aiBgFlags';
  flagsWrap.append(flagsCheck, el('span', '', 'السماح بالأعلام الحقيقية عندما تكون جزءاً من المكان (مثل أعلام مقر الأمم المتحدة) — راجعها قبل النشر.'));

  const nameInput = el('input', 'ai-bg-gen__input');
  nameInput.type = 'text';
  nameInput.id = 'aiBgName';
  nameInput.maxLength = 80;
  nameInput.placeholder = 'اسم الخلفية في القائمة (مثال: أفق الدوحة صباحاً)';

  const officialWrap = el('label', 'ai-bg-gen__check');
  const officialCheck = el('input');
  officialCheck.type = 'checkbox';
  officialCheck.id = 'aiBgOfficial';
  officialCheck.checked = true;
  officialWrap.append(officialCheck, el('span', '', 'التحقق من المصادر الرسمية للمباني والمعالم الحقيقية (مثل مبنى وزارة التجارة والصناعة) قبل التوليد'));
  // v3.14.76: «نموذج Gemini للتحقق» — Argon (default) / Hydrogen / Neon / Carbon, only used while the check is on.
  const researchModel = QNA.createResearchModelSelect ? QNA.createResearchModelSelect() : null;
  if (!researchModel) console.warn('[QNA] research model menu missing (create-research-model-select.js)');
  if (researchModel) {
    const syncResearchModel = () => { researchModel.select.disabled = !officialCheck.checked; };
    officialCheck.addEventListener('change', syncResearchModel);
    syncResearchModel();
  }
  const officialBox = el('div', 'ai-bg-gen__official');
  officialBox.id = 'aiBgOfficialResult';
  officialBox.hidden = true;

  const generateBtn = el('button', 'ai-bg-gen__btn ai-bg-gen__btn--primary', '✨ توليد');
  generateBtn.type = 'button';
  generateBtn.id = 'aiBgGenerate';
  const status = el('div', 'ai-bg-gen__status');
  status.id = 'aiBgStatus';

  form.append(
    field('مزود التوليد', providerSelect),
    field('وصف الصورة', prompt, 'يُضاف تلقائياً: بدون نصوص أو شعارات أو أشخاص، وأعلى الصورة فاتح ليندمج مع الخلفية.'),
    field('صور مرجعية (اختياري، حتى 4 صور)', refRow, 'للمشهد والأسلوب فقط — لا تُستخدم صور المسؤولين. يمكن نسخ صورة ثم لصقها هنا (⌘V).'),
    field('النمط الفني', styleRow, 'يُطبَّق عند التوليد.'),
    field('الإضاءة والوقت', lightRow, 'يُطبَّق عند التوليد.'),
    field('الطابع اللوني', themeRow, 'يختار لون المساحة النظيفة المناسب تلقائياً.'),
    field('زخرفة خفيفة للمساحة النظيفة', patternRow, 'باهتة جداً مثل العلامة المائية حتى يبقى النص واضحاً.'),
    flagsWrap,
    field('عدد الخيارات', countSelect),
    field('رموز الموضوع (اختياري)', symbolRow),
    field('نوع المشهد', compositionRow),
    cityBox,
    portraitBox,
    field('موضع الصورة', positionRow, 'الصورة تندمج مع الخلفية بدون خط فاصل، والمساحة الباقية نظيفة للنص.'),
    field('طريقة التوليد', layoutRow, 'تُطبَّق عند التوليد.'),
    officialWrap,
    ...(researchModel ? [researchModel.wrap] : []),
    (() => {
      // v3.10.77: the fixed rules the server adds to every prompt, always applied.
      const rules = el('details', 'ai-bg-gen__rules');
      rules.id = 'aiBgRules';
      rules.appendChild(el('summary', '', '📋 قواعد التوليد الثابتة (تُطبَّق دائماً)'));
      const list = el('ul');
      (QNA.getAiBackgroundRulesAr ? QNA.getAiBackgroundRulesAr() : []).forEach((rule) => list.appendChild(el('li', '', rule)));
      rules.appendChild(list);
      return rules;
    })(),
    generateBtn,
    status,
    officialBox
  );

  const results = el('div', 'ai-bg-gen__results');
  results.id = 'aiBgResults';
  const preview = el('div', 'ai-bg-gen__preview');
  const previewImg = el('img', 'ai-bg-gen__preview-img');
  previewImg.id = 'aiBgPreview';
  previewImg.alt = '';
  const previewEmpty = el('div', 'ai-bg-gen__preview-empty', 'ستظهر هنا الخلفية الكاملة بعد التوليد');
  preview.append(previewImg, previewEmpty);
  previewImg.hidden = true;
  // v3.10.84: quick «✨ توليد الصورة» in the middle of the preview (presses the window's own «توليد»).
  const quickBtn = typeof QNA.createAiBackgroundQuickGenerateButton === 'function'
    ? QNA.createAiBackgroundQuickGenerateButton({ onClick: () => generateBtn.click() }) : null;
  // v3.11.00: second option under it — grey «⬆️ رفع خلفية الإنفوجرافيك» (a ready 4:5 background).
  const uploadBtn = typeof QNA.createAiBackgroundUploadButton === 'function'
    ? QNA.createAiBackgroundUploadButton({
      setStatus: (text, kind) => setStatus(text, kind),
      onApplied: (item) => {
        if (typeof opts.onApplied === 'function') {
          try { opts.onApplied(item); } catch (error) { console.warn('[QNA] ai-background onApplied failed', error); }
        }
        shut();
      }
    }) : null;
  const startBox = el('div', 'ai-bg-gen__start');
  if (quickBtn) startBox.appendChild(quickBtn);
  if (uploadBtn) startBox.appendChild(uploadBtn);
  preview.appendChild(startBox);

  const slider = (labelText, id, min, max, step, value, unit) => {
    const wrap = el('label', 'ai-bg-gen__slider');
    const input = el('input');
    input.type = 'range';
    input.id = id;
    input.min = String(min);
    input.max = String(max);
    input.step = String(step);
    input.value = String(value);
    const out = el('span', 'ai-bg-gen__slider-value', `${value}${unit}`);
    input.addEventListener('input', () => { out.textContent = `${input.value}${unit}`; });
    wrap.append(el('span', 'ai-bg-gen__label', labelText), input, out);
    return { wrap, input };
  };
  const bandSlider = slider('ارتفاع الصورة', 'aiBgBand', 20, 60, 1, 38, '%');
  const scaleSlider = slider('تكبير المشهد', 'aiBgScale', 100, 160, 1, 100, '%');
  const fadeSlider = slider('نعومة الدمج', 'aiBgFade', 10, 70, 1, 35, '%');
  const offsetSlider = slider('الموضع العمودي', 'aiBgOffset', 0, 250, 1, 0, 'px');
  const controls = el('div', 'ai-bg-gen__controls');
  const saturationSlider = slider('التشبّع اللوني', 'aiBgSaturation', 0, 200, 5, 100, '%');
  controls.append(bandSlider.wrap, scaleSlider.wrap, offsetSlider.wrap, saturationSlider.wrap);
  // v3.11.73 — Hasan (2026-10-20): «تكبير المشهد» / «الموضع العمودي» did nothing before an image (the preview is only
  // the band guide) — hidden until a «دمج مع الخلفية» result is shown (showMergeSliders), the only case they work.
  [scaleSlider, offsetSlider].forEach((item) => { item.wrap.hidden = true; });
  const saveBtn = el('button', 'ai-bg-gen__btn ai-bg-gen__btn--primary', '💾 حفظ واستخدام كخلفية');
  saveBtn.type = 'button';
  saveBtn.id = 'aiBgSave';
  saveBtn.disabled = true;
  // v3.10.84 (Hasan): «لون المساحة النظيفة» under the preview, above the name and «حفظ واستخدام كخلفية».
  // v3.14.211: «✏️ تعديل الصورة» right under the picture (create-ai-background-edit-panel.js); hidden until there is one.
  const editPanel = typeof QNA.createAiBackgroundEditPanel === 'function'
    ? QNA.createAiBackgroundEditPanel({ preview, getImage: () => state.selected, isBusy: () => state.busy, run: (request) => runEdit(request) })
    : null;
  stage.append(results, preview, ...(editPanel ? [editPanel.element] : []), controls, field('لون المساحة النظيفة', colourRow, 'ألوان فاتحة فقط حتى يبقى النص الأسود والداكن واضحاً.'), field('اسم الخلفية', nameInput), saveBtn);

  body.append(form, stage);
  box.append(header, body);
  overlay.appendChild(box);
  document.body.appendChild(overlay);

  const showOfficial = (check) => {
    officialBox.textContent = '';
    state.officialSources = [];
    if (!check || check.reason === 'off') { officialBox.hidden = true; return; }
    officialBox.hidden = false;
    if (!check.checked) {
      officialBox.dataset.kind = 'warn';
      officialBox.appendChild(el('div', '', `⚠️ تعذر التحقق من المصادر الرسمية: ${check.reason || ''}`));
      return;
    }
    if (!check.found) {
      officialBox.dataset.kind = 'warn';
      officialBox.appendChild(el('div', '', check.note === 'generic'
        ? 'ℹ️ مشهد عام — لا يوجد مبنى أو معلم محدد للتحقق منه.'
        : '⚠️ لم يُعثر على مصدر رسمي لهذا المكان — راجع الصورة جيداً قبل استخدامها.'));
      return;
    }
    officialBox.dataset.kind = 'ok';
    officialBox.appendChild(el('div', 'ai-bg-gen__official-title', `✅ تم الاعتماد على المصادر الرسمية: ${check.subject || ''}`));
    const list = el('ul', 'ai-bg-gen__official-list');
    check.sources.forEach((source) => {
      const item = el('li');
      const link = el('a', '', source.title || source.url);
      link.href = source.url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      item.appendChild(link);
      list.appendChild(item);
    });
    officialBox.appendChild(list);
    if (typeof window.QNA.renderOfficialCheckDetails === 'function') officialBox.appendChild(window.QNA.renderOfficialCheckDetails(check));
    state.officialSources = check.sources;
  };

  const state = { officialSources: [], reference: '', images: [], selected: null, provider: '', model: '', plate: '', busy: false, token: 0, colour: colours[0], position: 'bottom', style: 'qna', light: (window.QNA && window.QNA.getAiBackgroundDefaultLight ? window.QNA.getAiBackgroundDefaultLight() : 'auto') /* v3.11.49: golden hour */, layout: 'full', theme: 'none', symbol: 'nosymbol', pattern: 'nopattern', composition: 'single', portraitSide: 'right' };
  const setStatus = (text, kind) => {
    status.textContent = text || '';
    status.dataset.kind = kind || '';
  };

  const onKey = (event) => { if (event.key === 'Escape' && !state.busy && !overlay.hidden) shut(); };
  // v3.10.87: Cmd/Ctrl+V with an image in the clipboard sets the reference image (same path as picking a file).
  const onPaste = (event) => {
    if (overlay.hidden) return; // v3.10.91: minimized — pastes belong to the editor
    const file = typeof QNA.getClipboardImageFile === 'function' ? QNA.getClipboardImageFile(event) : null;
    if (!file) return;
    event.preventDefault();
    try {
      const transfer = new DataTransfer();
      transfer.items.add(file);
      refInput.files = transfer.files;
      refInput.dispatchEvent(new Event('change'));
      setStatus('📋 تم لصق الصورة المرجعية.', 'ok');
    } catch (error) {
      console.warn('[QNA] ai-background paste failed', error);
      setStatus('تعذر لصق الصورة — استخدم «اختيار صورة مرجعية».', 'error');
    }
  };
  document.addEventListener('paste', onPaste);
  // v3.10.91: minimized state — the overlay is hidden (nothing blocks the editor) and a chip shows progress.
  let chip = null;
  let chipTimer = 0;
  let readyWhileMinimized = false;
  const updateChip = () => {
    if (!chip) return;
    if (state.busy) {
      const seconds = Math.floor((Date.now() - (state.busyStarted || Date.now())) / 1000);
      chip.set(`🪄 ⏳ جارٍ التوليد ${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`, 'busy');
    } else if (readyWhileMinimized) {
      chip.set(state.selected ? '✅ الصور جاهزة — اضغط للعرض' : '⚠️ انتهى التوليد — اضغط للعرض', 'ready');
    } else {
      chip.set('🪄 توليد صورة الخلفية', '');
    }
  };
  const restore = () => {
    clearInterval(chipTimer);
    if (chip) chip.element.remove();
    chip = null;
    readyWhileMinimized = false;
    overlay.hidden = false;
    overlay.setAttribute('aria-modal', 'true');
  };
  const minimizeWindow = () => {
    overlay.hidden = true;
    overlay.setAttribute('aria-modal', 'false');
    if (!chip && typeof QNA.createAiBackgroundMinimizedChip === 'function') chip = QNA.createAiBackgroundMinimizedChip({ onRestore: restore });
    updateChip();
    clearInterval(chipTimer);
    chipTimer = setInterval(updateChip, 500);
  };
  overlay.qnaRestore = restore;
  minimize.addEventListener('click', minimizeWindow);
  const shut = () => {
    clearInterval(chipTimer);
    if (chip) chip.element.remove();
    chip = null;
    overlay.remove();
    document.removeEventListener('keydown', onKey);
    document.removeEventListener('paste', onPaste);
  };
  close.addEventListener('click', shut);
  overlay.addEventListener('click', (event) => { if (event.target === overlay && !state.busy) shut(); });
  document.addEventListener('keydown', onKey);

  QNA.installAiBackgroundMultipleReferences?.(refInput, refRow, refPick, refThumb, refClear, state, setStatus);
  refPick.addEventListener('click', () => refInput.click());
  refInput.addEventListener('change', async () => {
    const file = refInput.files && refInput.files[0];
    if (!file) return;
    if (file.size > 8 * 1024 * 1024) { setStatus('الصورة المرجعية أكبر من 8 MB.', 'error'); refInput.value = ''; return; }
    try {
      state.reference = await QNA.readFileAsDataUrl(file);
      refThumb.src = state.reference;
      refThumb.hidden = false;
      refClear.hidden = false;
    } catch (error) {
      setStatus('تعذرت قراءة الصورة المرجعية.', 'error');
    }
  });
  refClear.addEventListener('click', () => {
    state.reference = '';
    refInput.value = '';
    refThumb.hidden = true;
    refClear.hidden = true;
  });

  const markColour = () => {
    colourRow.querySelectorAll('.ai-bg-gen__colour').forEach((chip) => chip.classList.toggle('is-active', chip.dataset.colour === state.colour.id));
    customColour.classList.toggle('is-active', state.colour.id === 'custom');
  };
  const markPosition = () => {
    positionRow.querySelectorAll('.ai-bg-gen__position').forEach((chip) => chip.classList.toggle('is-active', chip.dataset.position === state.position));
  };
  positionRow.addEventListener('click', (event) => {
    const chip = event.target.closest('.ai-bg-gen__position');
    if (!chip) return;
    state.position = chip.dataset.position;
    markPosition();
    if (state.selected && state.selected.layout === 'full') {
      setStatus('ℹ️ في «صورة كاملة» يرسم النموذج الموضع واللون داخل الصورة نفسها، فيُطبَّقان عند التوليد التالي — كل موضع يحتاج صورة جديدة.', 'warn');
    }
    recomposite();
  });
  markPosition();
  colourRow.addEventListener('click', (event) => {
    const chip = event.target.closest('.ai-bg-gen__colour');
    if (!chip) return;
    state.colour = colours.find((colour) => colour.id === chip.dataset.colour) || colours[0];
    markColour();
    if (state.selected && state.selected.layout === 'full') {
      setStatus('ℹ️ في «صورة كاملة» يرسم النموذج الموضع واللون داخل الصورة نفسها، فيُطبَّقان عند التوليد التالي — كل موضع يحتاج صورة جديدة.', 'warn');
    }
    recomposite();
  });
  customColour.addEventListener('input', () => {
    const hex = customColour.value.toUpperCase();
    if (!QNA.isLightBackgroundColor(hex)) {
      setStatus('⚠️ هذا اللون داكن — اختر لوناً أفتح حتى يبقى النص الداكن واضحاً.', 'error');
      return;
    }
    setStatus('', '');
    state.colour = { id: 'custom', nameAr: 'لون مخصص', nameEn: 'light pastel', hex, promptHex: hex };
    markColour();
    recomposite();
  });
  markColour();

  const markLayout = () => {
    layoutRow.querySelectorAll('.ai-bg-gen__position').forEach((chip) => chip.classList.toggle('is-active', chip.dataset.layout === state.layout));
  };
  layoutRow.addEventListener('click', (event) => {
    const chip = event.target.closest('.ai-bg-gen__position');
    if (!chip) return;
    state.layout = chip.dataset.layout;
    markLayout();
  });
  markLayout();
  // Merge-only sliders are hidden for a «صورة كاملة» result (the picture is used whole).
  const showMergeSliders = (layout) => {
    [scaleSlider, fadeSlider, offsetSlider].forEach((item) => { item.wrap.hidden = layout === 'full'; });
  };

  // v3.10.84: before any image, the preview shows where the image will sit and how tall.
  const showGuide = () => {
    if (state.selected || typeof QNA.renderAiBackgroundBandGuide !== 'function') return;
    previewImg.src = QNA.renderAiBackgroundBandGuide({ band: Number(bandSlider.input.value) / 100, position: state.position, backdropHex: state.colour.hex });
    previewImg.hidden = false;
    previewEmpty.hidden = true;
  };
  const recomposite = async () => {
    if (!state.selected) { showGuide(); return; }
    showMergeSliders(state.selected.layout);
    const token = ++state.token;
    try {
      const plate = await QNA.compositeAiBackgroundPlate({
        sceneSrc: state.selected.url,
        layout: state.selected.layout,
        backdropHex: state.colour.hex,
        band: Number(bandSlider.input.value) / 100,
        // v3.10.84: «صورة كاملة» is fitted from the MEASURED subject height to the slider value.
        genBand: state.selected.measuredBand || state.selected.band,
        position: state.selected.layout === 'full' ? state.selected.position : state.position,
        zoom: Number(scaleSlider.input.value) / 100,
        fade: Number(fadeSlider.input.value) / 100,
        offsetY: Number(offsetSlider.input.value),
        saturation: Number(saturationSlider.input.value) / 100
      });
      if (token !== state.token || !overlay.isConnected) return;
      state.plate = plate;
      previewImg.src = plate;
      previewImg.hidden = false;
      previewEmpty.hidden = true;
      saveBtn.disabled = false;
      if (state.selected.layout === 'full' && typeof QNA.measurePlateCleanArea === 'function') {
        const clean = await QNA.measurePlateCleanArea({ src: plate, position: state.selected.position, band: state.selected.band });
        if (token === state.token && !clean.ok) {
          setStatus('⚠️ المساحة المخصصة للنص في هذه الصورة ليست فاتحة بما يكفي — جرّب خياراً آخر أو أعد التوليد.', 'warn');
        }
      }
    } catch (error) {
      console.warn('[QNA] ai-background composite failed', error);
      setStatus('تعذر تركيب الخلفية من الصورة المولّدة.', 'error');
    }
  };
  let timer = 0;
  [bandSlider.input, scaleSlider.input, fadeSlider.input, offsetSlider.input, saturationSlider.input].forEach((input) => {
    input.addEventListener('input', () => { clearTimeout(timer); timer = setTimeout(recomposite, 120); });
  });

  const renderResults = () => {
    results.textContent = '';
    if (editPanel) editPanel.refresh();
    state.images.forEach((image, index) => {
      const tile = el('button', 'ai-bg-gen__tile' + (state.selected === image ? ' is-active' : ''));
      tile.type = 'button';
      const img = el('img');
      img.src = image.url;
      img.alt = `خيار ${index + 1}`;
      tile.appendChild(img);
      if (image.editNumber) tile.appendChild(el('span', 'ai-bg-gen__tile-badge', `تعديل ${image.editNumber}`));
      tile.addEventListener('click', () => {
        if (state.editing) return; // v3.14.211: the edit result belongs to the picture it started from
        state.selected = image;
        renderResults();
        recomposite();
      });
      results.appendChild(tile);
    });
  };

  // v3.14.211: one edit of the selected picture → a new version in front; the original stays in the row.
  const runEdit = async (request) => {
    const source = state.selected;
    if (state.busy || !source) return false;
    state.busy = true;
    state.editing = true;
    state.busyStarted = Date.now();
    generateBtn.disabled = true;
    saveBtn.disabled = true;
    editPanel.refresh();
    const progress = typeof QNA.startAiBackgroundProgress === 'function'
      ? QNA.startAiBackgroundProgress({ container: preview, expectedSeconds: 25, workingText: 'جارٍ تعديل الصورة…' }) : { stop() {} };
    setStatus('⏳ جارٍ تعديل الصورة… قد يستغرق من 10 إلى 40 ثانية.', 'busy');
    const result = await QNA.requestAiBackgroundJson('/api/infographics/ai-background/edit', {
      imageId: source.id,
      instruction: request.instruction,
      area: request.area || undefined,
      provider: providerSelect.value,
      layout: source.layout,
      position: source.position,
      band: source.measuredBand || source.band,
      allowFlags: flagsCheck.checked
    });
    progress.stop();
    const ok = Boolean(result.ok && result.data && result.data.success && result.data.image);
    if (ok) {
      const image = Object.assign({}, source, result.data.image, { editNumber: (state.editCount = (state.editCount || 0) + 1) });
      delete image.measuredBand;
      if (image.layout === 'full' && typeof QNA.measureAiBackgroundSubjectBand === 'function') {
        try {
          const measured = await QNA.measureAiBackgroundSubjectBand({ src: image.url, position: image.position });
          if (measured.found) image.measuredBand = measured.band;
        } catch (error) { console.warn('[QNA] ai-background height measure failed', error); }
      }
      state.images = [image].concat(state.images).slice(0, 12);
      state.selected = image;
      state.provider = result.data.provider;
      state.model = result.data.model;
    }
    state.busy = false;
    state.editing = false;
    generateBtn.disabled = false;
    saveBtn.disabled = !state.plate;
    if (overlay.hidden) { readyWhileMinimized = true; updateChip(); }
    setStatus(ok ? '✅ تم التعديل — النسخة الجديدة محددة، والأصل ما زال في القائمة.' : `❌ ${(result.data && result.data.error) || 'فشل التعديل.'}`, ok ? 'ok' : 'error');
    renderResults();
    if (ok) recomposite();
    return ok;
  };

  generateBtn.addEventListener('click', async () => {
    if (state.busy) return;
    if (state.referencesReady) await state.referencesReady;
    if (state.busy) return;
    const text = prompt.value.trim();
    // v3.10.89 (Hasan): no generation without a description — a reference image alone is not enough.
    if (text.length < 3) { setStatus(state.reference ? 'اكتب وصفاً للمشهد — الصورة المرجعية وحدها لا تكفي.' : 'اكتب وصفاً للمشهد المطلوب.', 'error'); prompt.focus(); return; }
    if (!providerSelect.value) { setStatus('لا يوجد مزود توليد متاح على هذا الخادم.', 'error'); return; }
    if (state.composition === 'twoCities' && (!cityA.value.trim() || !cityB.value.trim())) {
      setStatus('اكتب اسم المدينة أو الدولة الأولى والثانية.', 'error');
      (cityA.value.trim() ? cityB : cityA).focus();
      return;
    }
    state.busy = true;
    state.busyStarted = Date.now(); // v3.10.91: for the minimized chip timer
    if (editPanel) editPanel.refresh();
    generateBtn.disabled = true;
    saveBtn.disabled = true;
    // v3.10.84: progress with a timer inside the preview while generating.
    if (quickBtn) quickBtn.hidden = true;
    if (uploadBtn) uploadBtn.hidden = true;
    const progress = typeof QNA.startAiBackgroundProgress === 'function'
      ? QNA.startAiBackgroundProgress({ container: preview, checkingSources: officialCheck.checked }) : { stop() {} };
    setStatus(officialCheck.checked
      ? '⏳ جارٍ التحقق من المصادر الرسمية ثم التوليد… قد يستغرق حتى دقيقة ونصف.'
      : '⏳ جارٍ التوليد… قد يستغرق من 20 إلى 60 ثانية.', 'busy');
    const result = await QNA.requestAiBackgroundJson('/api/infographics/ai-background/generate', {
      prompt: text,
      provider: providerSelect.value,
      count: Number(countSelect.value) || 1,
      backdropHex: state.colour.promptHex,
      backdropName: state.colour.nameEn,
      position: state.position,
      layout: state.layout,
      band: Number(bandSlider.input.value) / 100,
      checkOfficialSources: officialCheck.checked,
      researchModel: researchModel ? researchModel.select.value : undefined,
      styles: [state.style, state.light, state.theme, state.symbol, state.pattern],
      composition: state.composition,
      cityA: cityA.value.trim(),
      cityB: cityB.value.trim(),
      portraitSide: state.portraitSide,
      allowFlags: flagsCheck.checked,
      referenceImage: state.reference || undefined,
      referenceImages: state.references || undefined
    });
    state.busy = false;
    generateBtn.disabled = false;
    if (editPanel) editPanel.refresh();
    progress.stop();
    if (overlay.hidden) { readyWhileMinimized = true; updateChip(); } // v3.10.91
    if (quickBtn) quickBtn.hidden = Boolean(state.selected) || Boolean(result.ok && result.data && result.data.success);
    if (uploadBtn && quickBtn) uploadBtn.hidden = quickBtn.hidden;
    if (!overlay.isConnected) return;
    showOfficial(result.data && result.data.officialCheck);
    if (!result.ok || !result.data.success) {
      setStatus(`❌ ${result.data.error || 'فشل التوليد.'}`, 'error');
      saveBtn.disabled = !state.plate;
      return;
    }
    const usedLayout = result.data.layout === 'strip' ? 'strip' : 'full';
    const usedPosition = state.position;
    const usedBand = Number(bandSlider.input.value) / 100;
    result.data.images.forEach((image) => {
      image.officialSources = state.officialSources.slice();
      image.layout = usedLayout;
      image.position = usedPosition;
      image.band = usedBand;
    });
    state.images = result.data.images.concat(state.images).slice(0, 12);
    state.provider = result.data.provider;
    state.model = result.data.model;
    state.selected = result.data.images[0];
    // v3.10.84: measure how tall the model really drew the subject; the plate is fitted to the asked height.
    if (usedLayout === 'full' && typeof QNA.measureAiBackgroundSubjectBand === 'function') {
      await Promise.all(result.data.images.map(async (image) => {
        try {
          const measured = await QNA.measureAiBackgroundSubjectBand({ src: image.url, position: usedPosition });
          if (measured.found) image.measuredBand = measured.band;
        } catch (error) { console.warn('[QNA] ai-background height measure failed', error); }
      }));
    }
    if (!nameInput.value.trim()) nameInput.value = text.slice(0, 60);
    const partial = result.data.errors && result.data.errors.length
      ? ` (تعذر ${result.data.errors.length === 1 ? 'خيار واحد' : 'بعض الخيارات'}: ${result.data.errors[0]})` : '';
    // v3.10.84: say when the model drew the subject taller / shorter than asked (the plate is fitted).
    const drawn = state.selected.measuredBand;
    const heightNote = usedLayout === 'full' && drawn && Math.abs(drawn - usedBand) >= 0.05
      ? ` النموذج رسم الصورة بارتفاع ${Math.round(drawn * 100)}% — تم ضبطها على ${Math.round(usedBand * 100)}%.` : '';
    setStatus(`✅ تم توليد ${result.data.images.length} — اختر واحداً واضبطه ثم احفظه.${heightNote}${partial}`, partial ? 'warn' : 'ok');
    renderResults();
    recomposite();
  });

  saveBtn.addEventListener('click', async () => {
    if (!state.plate || state.busy) return;
    state.busy = true;
    saveBtn.disabled = true;
    setStatus('⏳ جارٍ حفظ الخلفية…', 'busy');
    const result = await QNA.requestAiBackgroundJson('/api/infographics/ai-background/save', {
      imageData: state.plate,
      nameAr: nameInput.value.trim() || prompt.value.trim().slice(0, 60),
      prompt: prompt.value.trim(),
      provider: state.provider,
      model: state.model,
      officialSources: (state.selected && state.selected.officialSources) || []
    });
    state.busy = false;
    if (!result.ok || !result.data.success) {
      saveBtn.disabled = false;
      setStatus(`❌ ${result.data.error || 'تعذر حفظ الخلفية.'}`, 'error');
      return;
    }
    const item = QNA.applyGeneratedBackgroundChoice(result.data.background);
    if (typeof opts.onApplied === 'function') {
      try { opts.onApplied(item); } catch (error) { console.warn('[QNA] ai-background onApplied failed', error); }
    }
    shut();
  });

  setStatus('… جارٍ فحص مزودي التوليد', 'busy');
  generateBtn.disabled = true;
  const access = await QNA.checkAiBackgroundAccess({ force: true });
  if (!overlay.isConnected) return;
  if (!access.allowed) {
    setStatus(`⛔ ${access.error || 'التوليد متاح للمسؤول فقط.'}`, 'error');
    return;
  }
  const fillChips = (row, group, key) => {
    row.textContent = '';
    (access.styles || []).filter((item) => item.group === group).forEach((item) => {
      const chip = el('button', 'ai-bg-gen__chip' + (state[key] === item.id ? ' is-active' : ''), item.nameAr);
      chip.type = 'button';
      chip.dataset.effect = item.id;
      chip.addEventListener('click', () => {
        state[key] = item.id;
        if (group === 'theme' && item.colour) {
          state.colour = colours.find((colour) => colour.id === item.colour) || state.colour;
          markColour();
        }
        row.querySelectorAll('.ai-bg-gen__chip').forEach((other) => other.classList.toggle('is-active', other === chip));
      });
      row.appendChild(chip);
    });
  };
  fillChips(styleRow, 'style', 'style');
  fillChips(lightRow, 'light', 'light');
  fillChips(themeRow, 'theme', 'theme');
  fillChips(symbolRow, 'symbol', 'symbol');
  fillChips(patternRow, 'pattern', 'pattern');
  showGuide(); // v3.10.84: preview shows the image place and height before generating
  const markComposition = () => {
    compositionRow.querySelectorAll('.ai-bg-gen__chip').forEach((chip) => chip.classList.toggle('is-active', chip.dataset.composition === state.composition));
    sideRow.querySelectorAll('.ai-bg-gen__chip').forEach((chip) => chip.classList.toggle('is-active', chip.dataset.side === state.portraitSide));
    cityBox.hidden = state.composition !== 'twoCities';
    portraitBox.hidden = state.composition !== 'portrait';
  };
  compositionRow.addEventListener('click', (event) => {
    const chip = event.target.closest('.ai-bg-gen__chip');
    if (!chip) return;
    state.composition = chip.dataset.composition;
    markComposition();
  });
  sideRow.addEventListener('click', (event) => {
    const chip = event.target.closest('.ai-bg-gen__chip');
    if (!chip) return;
    state.portraitSide = chip.dataset.side;
    markComposition();
  });
  markComposition();
  QNA.compactAiBackgroundControl(symbolRow, 'effect');
  QNA.compactAiBackgroundControl(compositionRow, 'composition');
  QNA.compactAiBackgroundControl(positionRow, 'position');
  providerSelect.textContent = '';
  access.providers.forEach((provider) => {
    const option = el('option', '', provider.available ? provider.nameAr : `${provider.nameAr} — غير متاح`);
    option.value = provider.available ? provider.id : '';
    option.disabled = !provider.available;
    providerSelect.appendChild(option);
  });
  const firstAvailable = access.providers.find((provider) => provider.available);
  if (firstAvailable) {
    providerSelect.value = firstAvailable.id;
    generateBtn.disabled = false;
    setStatus('', '');
  } else {
    const reason = (access.providers[0] && access.providers[0].reasonAr) || 'لا يوجد مزود توليد مفعّل على هذا الخادم.';
    setStatus(`⚠️ ${reason}`, 'error');
  }
  prompt.focus();
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.openAiBackgroundGenerator = openAiBackgroundGenerator;
}
if (typeof module !== 'undefined' && module.exports) module.exports = openAiBackgroundGenerator;
