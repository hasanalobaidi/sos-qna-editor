window.QNA = window.QNA || {};

// v3.13.45 — Admin box «🆕 New Post Template»: the fast way to add a post template.
//
// Upload a background + write a name (and, optionally, a group, an English / LTR background, the T2 / subtitle
// background colour, the subtitle text colour and the November 2026 footer). Like the blue UN template, the photo
// frame has no top bar and the T2 sits over the frame's lower edge; the frame border follows the T2 colour.
// The template is a copy of the blue UN template «UN — إخباري أزرق» with that background, saved on the server
// disk (no deploy) and shown to editors right away in its own group in the posts section.
// Each saved template can be edited, kept «🧪 for the Admin only» (testing), deleted (to a restorable trash) and restored.
// v3.13.46: lives on the page «Post Templates Settings»; after every change it fires `qna:post-templates-changed`
// (the page's «إدارة قوالب المنشورات» list reloads) and it reloads itself on `qna:new-post-templates-changed`.
//
// All names are written with textContent only: they are user input.
window.QNA.renderAdminNewPostTemplatePanel = async function renderAdminNewPostTemplatePanel(container) {
  if (!container) { console.warn('[QNA] new post template admin container missing'); return; }
  const api = window.QNA.callNewPostTemplateApi;
  const readFile = window.QNA.readNewPostTemplateImageFile;
  const capture = window.QNA.captureNewPostTemplatePreview;
  if (typeof api !== 'function' || typeof readFile !== 'function' || typeof capture !== 'function') {
    console.warn('[QNA] new post template admin helpers missing');
    return;
  }
  const DEFAULTS = { t2Bg: '#4189DD', t2Text: '#FFFFFF', borderWidth: 2, frameRadius: 0 };
  const FOOTER_LABELS = { background: 'موجود في الخلفية', anabi: 'فوتر نوفمبر 2026 — عنابي', white: 'فوتر نوفمبر 2026 — أبيض' };
  const FOOTER_SRC = { anabi: '/sos-qna-editor/public/qna-brand/footer-nov-2026-anabi.png', white: '/sos-qna-editor/public/qna-brand/footer-nov-2026-white.png' };

  const el = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  };
  const field = (labelText, control, hint) => {
    const wrap = el('label', 'npt-admin__field');
    wrap.appendChild(el('span', 'npt-admin__label', labelText));
    wrap.appendChild(control);
    if (hint) wrap.appendChild(el('span', 'npt-admin__hint', hint));
    return wrap;
  };
  const divField = (labelText, control, hint) => {
    const wrap = el('div', 'npt-admin__field');
    wrap.appendChild(el('span', 'npt-admin__label', labelText));
    wrap.appendChild(control);
    if (hint) wrap.appendChild(el('span', 'npt-admin__hint', hint));
    return wrap;
  };
  const sectionFrame = (titleText, subText, ...children) => {
    const frame = el('fieldset', 'npt-admin__section-frame');
    const legend = el('legend', 'npt-admin__section-legend', titleText);
    frame.appendChild(legend);
    if (subText) frame.appendChild(el('div', 'npt-admin__section-sub', subText));
    const body = el('div', 'npt-admin__section-grid');
    children.forEach((child) => { if (child) body.appendChild(child); });
    frame.appendChild(body);
    return frame;
  };
  const input = (id, type, placeholder) => {
    const node = el('input');
    node.id = id;
    node.type = type;
    if (placeholder) node.placeholder = placeholder;
    if (type === 'text') node.maxLength = 80;
    return node;
  };

  container.innerHTML = '';
  const panel = el('div', 'amir-watch-panel npt-admin');
  panel.dir = 'rtl';
  panel.appendChild(el('h3', '', '🆕 New Post Template — قالب منشور جديد'));
  panel.appendChild(el('div', 'npt-admin__note',
    'أضف قالب منشور جديداً بسرعة: ارفع الخلفية واكتب اسم القالب. القالب نسخة من «UN — إخباري أزرق (شارة زرقاء)» '
    + 'بنفس الصورة والتمهيدي (T2) والعنوان والتاريخ وكل خيارات قوالب الأمم المتحدة، لكن بخلفيتك. '
    + 'يُحفظ على قرص الخادم (بلا تحديث للمحرر) ويظهر للمحررين فوراً في مجموعته في قسم المنشورات — الصفحات المفتوحة تحتاج تحديث الصفحة.'));

  // ---- form ----
  const form = el('div', 'npt-admin__form');
  const formTitle = el('div', 'npt-admin__form-title', '➕ قالب جديد');
  form.appendChild(formTitle);
  const grid = el('div', 'npt-admin__form-grid');
  const nameAr = input('nptNameAr', 'text', 'مثال: الانتخابات الأمريكية — أخبار عامة');
  const nameEn = input('nptNameEn', 'text', 'e.g. US Elections — General News');
  nameEn.dir = 'ltr';
  const groupAr = input('nptGroupAr', 'text', 'مثال: الانتخابات الأمريكية');
  const groupEn = input('nptGroupEn', 'text', 'e.g. US Elections');
  groupEn.dir = 'ltr';
  const bgAr = input('nptBgAr', 'file');
  bgAr.accept = 'image/png,image/jpeg,image/webp';
  const bgEn = input('nptBgEn', 'file');
  bgEn.accept = 'image/png,image/jpeg,image/webp';
  const t2Bg = input('nptT2Bg', 'color');
  const t2Text = input('nptT2Text', 'color');
  const accent = input('nptAccent', 'color');
  const accentSame = input('nptAccentSame', 'checkbox');
  const accentSameLabel = el('label', 'npt-admin__check npt-admin__check--pill');
  accentSameLabel.append(accentSame, el('span', '', 'نفس لون T2'));
  const accentRow = el('div', 'npt-admin__inline npt-admin__control-box');
  accentRow.append(accent, accentSameLabel);

  const borderWidthRange = input('nptBorderWidthRange', 'range');
  borderWidthRange.min = '0';
  borderWidthRange.max = '20';
  borderWidthRange.step = '1';
  const borderWidth = input('nptBorderWidth', 'number');
  borderWidth.min = '0';
  borderWidth.max = '20';
  borderWidth.step = '1';
  const borderWidthUnit = el('span', 'npt-admin__unit-badge', 'px');
  const borderWidthRow = el('div', 'npt-admin__inline npt-admin__control-box');
  borderWidthRow.append(borderWidthRange, borderWidth, borderWidthUnit);

  const frameRadiusRange = input('nptFrameRadiusRange', 'range');
  frameRadiusRange.min = '0';
  frameRadiusRange.max = '80';
  frameRadiusRange.step = '1';
  const frameRadius = input('nptFrameRadius', 'number');
  frameRadius.min = '0';
  frameRadius.max = '80';
  frameRadius.step = '1';
  const frameRadiusUnit = el('span', 'npt-admin__unit-badge', 'px');
  const frameRadiusRow = el('div', 'npt-admin__inline npt-admin__control-box');
  frameRadiusRow.append(frameRadiusRange, frameRadius, frameRadiusUnit);

  const footer = el('select');
  footer.id = 'nptFooter';
  Object.keys(FOOTER_LABELS).forEach((key) => {
    const opt = el('option', '', FOOTER_LABELS[key]);
    opt.value = key;
    footer.appendChild(opt);
  });
  const publish = input('nptPublish', 'checkbox');
  const removeEn = input('nptRemoveEn', 'checkbox');

  const publishLabel = el('label', 'npt-admin__check npt-admin__check--card');
  publishLabel.append(publish, el('span', '', '🟢 يظهر للمحررين فوراً (بدون الصح: تجربة تظهر لك فقط)'));
  const removeEnLabel = el('label', 'npt-admin__check npt-admin__check--card');
  removeEnLabel.append(removeEn, el('span', '', 'إزالة الخلفية الإنجليزية (تُستخدم العربية لكل اللغات)'));

  const identityFrame = sectionFrame(
    '🏷️ هوية القالب والمجموعة',
    'حدد اسم القالب باللغتين والمجموعة التي سيظهر داخلها في نافذة قوالب المنشورات.',
    field('اسم القالب (عربي) *', nameAr),
    field('Template name (English)', nameEn, 'اختياري — يُستخدم أيضاً في معرّف القالب'),
    field('اسم المجموعة في قسم المنشورات (عربي)', groupAr, 'فارغ = اسم القالب. القوالب بنفس الاسم تظهر في مجموعة واحدة'),
    field('Group name (English)', groupEn)
  );

  const mediaFrame = sectionFrame(
    '🖼️ خلفيات القالب وفوتر قنا',
    'ارفع الخلفية الأساسية بنسبة 4:5 (1080×1350)، وخلفية اللغات الأجنبية (اختياري)، واختر الفوتر المعتمد.',
    field('الخلفية (عربي) *', bgAr, 'PNG / JPG / WEBP بنسبة 4:5 — الأفضل 1080×1350'),
    field('الخلفية الإنجليزية / LTR', bgEn, 'اختياري — EN/FR/DE/ES/RU. بدونها تُستخدم الخلفية العربية'),
    field('فوتر قنا', footer, 'إذا لم يكن الفوتر في الخلفية: فوتر نوفمبر 2026 المعتمد')
  );
  mediaFrame.appendChild(removeEnLabel);

  const badgeColorsFrame = sectionFrame(
    '🎨 ألوان شارة التمهيدي (T2 / Subtitle Badge)',
    'تتحكم هذه الألوان في خلفية مستطيل التمهيدي (T2) ولون النص بداخله.',
    field('لون خلفية التمهيدي (T2 / subtitle)', t2Bg),
    field('لون نص التمهيدي (subtitle text)', t2Text)
  );

  const photoFrameStyleFrame = sectionFrame(
    '📐 إعدادات إطار الصورة (Image Frame)',
    'تحكّم في لون إطار الصورة، وسمك الخط المحيط (Stroke Width)، وتدوير الزوايا (Corner Radius).',
    divField('لون إطار الصورة (Image Frame Color)', accentRow, 'اختر لوناً مخصصاً أو اترك «نفس لون T2» مفعّلاً'),
    divField('سمك إطار الصورة (Stroke Width px)', borderWidthRow, '0 = بدون إطار، الافتراضي 2px'),
    divField('تدوير زوايا الإطار (Corner Radius px)', frameRadiusRow, '0 = زوايا حادة (الافتراضي)، أكبر من 0 = زوايا دائرية')
  );

  grid.append(identityFrame, mediaFrame, badgeColorsFrame, photoFrameStyleFrame);
  form.appendChild(grid);

  const bottomWorkspace = el('div', 'npt-admin__bottom-workspace');

  const previewWrap = el('div', 'npt-admin__preview-wrap npt-admin__section-frame');
  const previewHeader = el('div', 'npt-admin__section-legend', '👁️ معاينة حية للقالب');
  const preview = el('div', 'npt-admin__preview npt-admin__preview--clickable');
  preview.title = 'اضغط لتكبير المعاينة بملء الشاشة (1080×1350)';
  const pBg = el('img', 'npt-admin__p-bg');
  pBg.alt = '';
  const pFrame = el('div', 'npt-admin__p-frame', '📷');
  const pBadge = el('div', 'npt-admin__p-badge');
  const pBadgeText = el('span', '', 'التمهيدي');
  pBadge.append(pBadgeText);
  const pHead = el('div', 'npt-admin__p-head', 'العنوان الرئيسي العنوان الرئيسي\nالعنوان الرئيسي العنوان الرئيسي');
  const pDate = el('div', 'npt-admin__p-date', '04 / 11 / 2026');
  const pFooter = el('img', 'npt-admin__p-footer');
  pFooter.alt = '';
  preview.append(pBg, pFrame, pBadge, pHead, pDate, pFooter);

  const previewToolbar = el('div', 'npt-admin__preview-toolbar');
  const previewLangGroup = el('div', 'npt-admin__btn-group');
  const previewLangArBtn = el('button', 'npt-admin__btn is-small is-active', '🇦🇪 عربي (RTL)');
  previewLangArBtn.type = 'button';
  previewLangArBtn.id = 'nptPreviewLangAr';
  const previewLangEnBtn = el('button', 'npt-admin__btn is-small', '🇬🇧 LTR / EN');
  previewLangEnBtn.type = 'button';
  previewLangEnBtn.id = 'nptPreviewLangEn';
  previewLangGroup.append(previewLangArBtn, previewLangEnBtn);

  const fullscreenBtn = el('button', 'npt-admin__btn is-fullscreen-trigger', '🔍 معاينة بملء الشاشة (1080×1350)');
  fullscreenBtn.type = 'button';
  fullscreenBtn.id = 'nptFullscreenPreviewBtn';
  previewToolbar.append(previewLangGroup, fullscreenBtn);

  const previewMetaCol = el('div', 'npt-admin__preview-meta');
  previewMetaCol.append(
    previewHeader,
    el('div', 'npt-admin__hint', 'معاينة تقريبية فورية — اضغط «🔍 معاينة بملء الشاشة» أو على بطاقة المعاينة لفحص جميع التفاصيل بدقة 1080×1350.'),
    previewToolbar
  );
  const bgInfo = el('div', 'npt-admin__hint npt-admin__bg-info');
  previewMetaCol.appendChild(bgInfo);
  previewWrap.append(preview, previewMetaCol);

  const publishActionsFrame = el('div', 'npt-admin__publish-frame npt-admin__section-frame');
  publishActionsFrame.appendChild(el('div', 'npt-admin__section-legend', '🚀 خيارات النشر والحفظ'));
  publishActionsFrame.appendChild(publishLabel);

  const actions = el('div', 'npt-admin__actions npt-admin__actions--form');
  const saveBtn = el('button', 'npt-admin__btn is-primary', '✅ إنشاء القالب');
  saveBtn.type = 'button';
  saveBtn.id = 'nptSave';
  const cancelBtn = el('button', 'npt-admin__btn', 'إلغاء التعديل');
  cancelBtn.type = 'button';
  cancelBtn.id = 'nptCancel';
  actions.append(saveBtn, cancelBtn);
  publishActionsFrame.appendChild(actions);

  bottomWorkspace.append(previewWrap, publishActionsFrame);
  form.appendChild(bottomWorkspace);
  panel.appendChild(form);

  const status = el('div', 'npt-admin__status');
  status.id = 'nptStatus';
  status.setAttribute('role', 'status');
  panel.appendChild(status);
  const list = el('div', 'npt-admin__grid');
  list.id = 'nptList';
  panel.appendChild(list);
  const trashBox = el('div', 'npt-admin__trash');
  trashBox.id = 'nptTrash';
  panel.appendChild(trashBox);
  container.appendChild(panel);

  // ---- state + behaviour ----
  let editing = null;   // the template being edited, or null for «new»
  let picked = { ar: null, en: null };
  let previewLang = 'ar';
  let busy = false;
  const setStatus = (text, kind) => { status.textContent = text || ''; status.dataset.kind = kind || ''; };

  const getPreviewState = () => {
    const arUrl = picked.ar ? picked.ar.dataUrl : (editing ? editing.backgroundUrl : '');
    const enUrl = (!removeEn.checked && picked.en)
      ? picked.en.dataUrl
      : (!removeEn.checked && editing && editing.backgroundEnUrl ? editing.backgroundEnUrl : '');
    const frameColor = accentSame.checked ? t2Bg.value : accent.value;
    const bw = Math.min(20, Math.max(0, Math.round(Number(borderWidth.value) || 0)));
    const fr = Math.min(80, Math.max(0, Math.round(Number(frameRadius.value) || 0)));
    const frameTop = editing && Number(editing.frameTop) === 210 ? 210 : 190;
    return {
      lang: previewLang,
      nameAr: nameAr.value.trim(),
      nameEn: nameEn.value.trim(),
      bgArUrl: arUrl,
      bgEnUrl: enUrl,
      t2Bg: t2Bg.value,
      t2Text: t2Text.value,
      frameColor,
      borderWidth: bw,
      frameRadius: fr,
      frameTop,
      footer: footer.value,
      footerSrc: FOOTER_SRC[footer.value] || '',
      dateText: '04 / 11 / 2026',
      onLangChange: (nextLang) => {
        if (nextLang && nextLang !== previewLang) {
          previewLang = nextLang;
          drawPreview();
        }
      },
    };
  };

  const drawPreview = () => {
    if (accentSame.checked) accent.value = t2Bg.value;
    const st = getPreviewState();
    const isLtr = st.lang === 'en';
    const bgUrl = isLtr ? (st.bgEnUrl || st.bgArUrl) : st.bgArUrl;
    pBg.hidden = !bgUrl;
    if (bgUrl) pBg.src = bgUrl; else pBg.removeAttribute('src');
    pFrame.style.borderColor = st.frameColor;
    pFrame.style.borderWidth = st.borderWidth > 0 ? Math.max(1, Math.round((st.borderWidth / 4) * 2) / 2) + 'px' : '0px';
    pFrame.style.borderStyle = st.borderWidth > 0 ? 'solid' : 'none';
    pFrame.style.borderRadius = (st.frameRadius / 4) + 'px';
    pBadge.style.background = st.t2Bg;
    pBadge.style.color = st.t2Text;
    pBadge.style.direction = isLtr ? 'ltr' : 'rtl';
    pBadgeText.textContent = isLtr ? 'Subtitle (T2)' : 'التمهيدي';
    pHead.style.direction = isLtr ? 'ltr' : 'rtl';
    pHead.textContent = isLtr
      ? 'Main News Headline Preview Line\nMain News Headline Preview Line'
      : 'العنوان الرئيسي العنوان الرئيسي\nالعنوان الرئيسي العنوان الرئيسي';
    pDate.style.left = isLtr ? '12.5px' : 'auto';
    pDate.style.right = isLtr ? 'auto' : '12.5px';
    pDate.style.textAlign = isLtr ? 'left' : 'right';
    pDate.style.direction = isLtr ? 'ltr' : 'rtl';
    const src = st.footerSrc;
    pFooter.hidden = !src;
    if (src) {
      pFooter.src = src;
      const fw = st.footer === 'white' ? 549 : 550;
      pFooter.style.left = (isLtr ? ((1080 - 44 - fw) / 4) : 10) + 'px';
      pFooter.style.width = (fw / 4) + 'px';
    }
    previewLangArBtn.classList.toggle('is-active', !isLtr);
    previewLangEnBtn.classList.toggle('is-active', isLtr);
    const files = [];
    if (picked.ar) files.push(`العربية ${picked.ar.width}×${picked.ar.height}${picked.ar.warning ? ' — ' + picked.ar.warning : ''}`);
    if (picked.en) files.push(`الإنجليزية ${picked.en.width}×${picked.en.height}${picked.en.warning ? ' — ' + picked.en.warning : ''}`);
    bgInfo.textContent = files.join(' · ');
    saveBtn.disabled = busy || !nameAr.value.trim() || (!editing && !picked.ar);
  };

  const openFullscreen = () => {
    if (window.QNA && typeof window.QNA.openAdminNewPostTemplateFullscreenPreview === 'function') {
      window.QNA.openAdminNewPostTemplateFullscreenPreview(getPreviewState);
    }
  };
  previewLangArBtn.addEventListener('click', () => { previewLang = 'ar'; drawPreview(); });
  previewLangEnBtn.addEventListener('click', () => { previewLang = 'en'; drawPreview(); });
  fullscreenBtn.addEventListener('click', openFullscreen);
  preview.addEventListener('click', openFullscreen);

  const resetForm = () => {
    editing = null;
    picked = { ar: null, en: null };
    [nameAr, nameEn, groupAr, groupEn].forEach((n) => { n.value = ''; });
    bgAr.value = '';
    bgEn.value = '';
    t2Bg.value = DEFAULTS.t2Bg;
    t2Text.value = DEFAULTS.t2Text;
    accentSame.checked = true;
    accent.value = DEFAULTS.t2Bg;
    borderWidth.value = String(DEFAULTS.borderWidth);
    borderWidthRange.value = String(DEFAULTS.borderWidth);
    frameRadius.value = String(DEFAULTS.frameRadius);
    frameRadiusRange.value = String(DEFAULTS.frameRadius);
    footer.value = 'background';
    publish.checked = true;
    removeEn.checked = false;
    removeEnLabel.hidden = true;
    formTitle.textContent = '➕ قالب جديد';
    saveBtn.textContent = '✅ إنشاء القالب';
    cancelBtn.hidden = true;
    form.classList.remove('is-editing');
    drawPreview();
  };

  const startEdit = (tpl) => {
    resetForm();
    editing = tpl;
    const o = tpl.options || {};
    nameAr.value = o.nameAr || '';
    nameEn.value = o.nameEn || '';
    groupAr.value = o.groupAr || '';
    groupEn.value = o.groupEn || '';
    t2Bg.value = o.t2Bg || DEFAULTS.t2Bg;
    t2Text.value = o.t2Text || DEFAULTS.t2Text;
    accentSame.checked = o.accentSameAsT2 !== false;
    accent.value = (o.accentSameAsT2 === false && o.accent) ? o.accent : t2Bg.value;
    const bw = o.borderWidth != null ? o.borderWidth : DEFAULTS.borderWidth;
    const fr = o.frameRadius != null ? o.frameRadius : DEFAULTS.frameRadius;
    borderWidth.value = String(bw);
    borderWidthRange.value = String(bw);
    frameRadius.value = String(fr);
    frameRadiusRange.value = String(fr);
    footer.value = FOOTER_LABELS[o.footer] ? o.footer : 'background';
    publish.checked = tpl.status === 'published';
    removeEnLabel.hidden = !(tpl.files && tpl.files.en);
    formTitle.textContent = `✏️ تعديل «${o.nameAr || tpl.id}» — اختر خلفية جديدة فقط إذا أردت استبدالها`;
    saveBtn.textContent = '💾 حفظ التعديل';
    cancelBtn.hidden = false;
    form.classList.add('is-editing');
    drawPreview();
    form.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  // drawList is assigned below; run() and refreshTile() only call it after it exists.
  let drawList = () => {};
  const run = async (label, action, payload) => {
    if (busy) return null;
    busy = true;
    drawPreview();
    setStatus(label, 'busy');
    const result = await api(action, payload);
    busy = false;
    drawPreview();
    if (!result.ok) { setStatus('⚠️ ' + result.error, 'error'); return null; }
    drawList(result);
    window.dispatchEvent(new CustomEvent('qna:post-templates-changed'));
    return result;
  };

  const refreshTile = async (id) => {
    setStatus('⏳ جارٍ التقاط صورة البطاقة من القالب…', 'busy');
    const dataUrl = await capture(id);
    if (!dataUrl) { setStatus('⚠️ تم الحفظ، لكن تعذّر التقاط صورة البطاقة — البطاقة تعرض الخلفية. جرّب «🔄 صورة البطاقة».', 'error'); return; }
    const result = await api('preview', { id, dataUrl });
    if (!result.ok) { setStatus('⚠️ صورة البطاقة: ' + result.error, 'error'); return; }
    drawList(result);
    window.dispatchEvent(new CustomEvent('qna:post-templates-changed'));
    setStatus('✅ تم — القالب جاهز في قسم المنشورات.', 'ok');
  };

  const swatch = (color, title) => {
    const s = el('span', 'npt-admin__swatch');
    s.style.background = color || '#ccc';
    s.title = title;
    return s;
  };

  const specItem = (swatchEl, labelText) => {
    const item = el('span', 'npt-admin__spec-pill');
    if (swatchEl) item.appendChild(swatchEl);
    item.appendChild(el('span', '', labelText));
    return item;
  };

  drawList = (data) => {
    list.innerHTML = '';
    const templates = (data && data.templates) || [];
    if (!templates.length) list.appendChild(el('div', 'npt-admin__empty', 'لا توجد قوالب بعد — أنشئ أول قالب من النموذج أعلاه.'));
    templates.forEach((tpl) => {
      const o = tpl.options || {};
      const card = el('div', 'npt-admin__card');
      card.dataset.id = tpl.id;
      const thumb = el('a', 'npt-admin__thumb');
      thumb.href = tpl.previewUrl;
      thumb.target = '_blank';
      thumb.rel = 'noopener';
      const img = el('img');
      img.alt = o.nameAr || tpl.id;
      img.src = tpl.thumbUrl;
      thumb.appendChild(img);
      card.appendChild(thumb);

      const infoBox = el('div', 'npt-admin__card-info');
      infoBox.appendChild(el('div', 'npt-admin__name', o.nameAr || tpl.id));
      if (o.nameEn) {
        const en = el('div', 'npt-admin__sub', o.nameEn);
        en.dir = 'ltr';
        infoBox.appendChild(en);
      }
      infoBox.appendChild(el('div', 'npt-admin__sub npt-admin__group-tag', '📁 ' + (o.groupAr || o.nameAr || '')));
      const meta = el('div', 'npt-admin__meta');
      const chip = el('span', 'npt-admin__chip', tpl.status === 'published' ? '🟢 منشور للمحررين' : '🧪 تجربة — للمدير فقط');
      chip.dataset.status = tpl.status;
      const idEl = el('span', 'npt-admin__id', tpl.id);
      idEl.dir = 'ltr';
      meta.append(chip, idEl);
      infoBox.appendChild(meta);
      card.appendChild(infoBox);

      const colors = el('div', 'npt-admin__meta npt-admin__specs-frame');
      const bwCard = o.borderWidth != null ? o.borderWidth : DEFAULTS.borderWidth;
      const frCard = o.frameRadius != null ? o.frameRadius : DEFAULTS.frameRadius;
      colors.append(
        specItem(swatch(o.t2Bg, 'T2'), 'T2'),
        specItem(swatch(o.t2Text, 'subtitle'), 'النص'),
        specItem(swatch(o.accent || o.t2Bg, 'frame'), `إطار ${bwCard}px${frCard ? ' · زوايا ' + frCard + 'px' : ''}`),
        specItem(null, FOOTER_LABELS[o.footer] || FOOTER_LABELS.background),
        specItem(null, tpl.files && tpl.files.en ? 'EN ✔' : 'EN = AR')
      );
      card.appendChild(colors);

      const row = el('div', 'npt-admin__actions');
      const toolsGroup = el('div', 'npt-admin__btn-group');
      const statusGroup = el('div', 'npt-admin__btn-group npt-admin__btn-group--status');
      const btn = (targetGroup, text, cls, action, onClick) => {
        const b = el('button', 'npt-admin__btn' + (cls ? ' ' + cls : ''), text);
        b.type = 'button';
        b.dataset.action = action;
        b.addEventListener('click', onClick);
        targetGroup.appendChild(b);
      };
      btn(toolsGroup, '👁️ معاينة', '', 'preview', () => window.open(tpl.previewUrl, '_blank', 'noopener'));
      btn(toolsGroup, '✏️ تعديل', '', 'edit', () => startEdit(tpl));
      btn(toolsGroup, '🔄 صورة البطاقة', '', 'tile', () => refreshTile(tpl.id));
      btn(statusGroup, tpl.status === 'published' ? '🧪 للمدير فقط' : '▶️ نشر للمحررين', '', 'toggle', async () => {
        const next = tpl.status === 'published' ? 'draft' : 'published';
        const r = await run('⏳ جارٍ الحفظ…', 'update', { id: tpl.id, status: next });
        if (r) setStatus(next === 'published' ? '✅ القالب منشور للمحررين.' : '✅ القالب للتجربة — يظهر لك فقط.', 'ok');
      });
      btn(statusGroup, '🗑️ حذف', 'is-danger', 'remove', async () => {
        if (!window.confirm(`حذف «${o.nameAr || tpl.id}»؟ يختفي من قسم المنشورات فوراً، ويمكن استعادته من «القوالب المحذوفة».`)) return;
        if (editing && editing.id === tpl.id) resetForm();
        const r = await run('⏳ جارٍ الحذف…', 'remove', { id: tpl.id });
        if (r) setStatus('✅ حُذف القالب — يمكن استعادته من الأسفل.', 'ok');
      });
      row.append(toolsGroup, statusGroup);
      card.appendChild(row);
      list.appendChild(card);
    });

    trashBox.innerHTML = '';
    const trash = (data && data.trash) || [];
    if (trash.length) {
      trashBox.appendChild(el('div', 'npt-admin__trash-title', `🗑️ القوالب المحذوفة (${trash.length})`));
      trash.forEach((tpl) => {
        const rowEl = el('div', 'npt-admin__trash-row');
        rowEl.appendChild(el('span', '', (tpl.options && tpl.options.nameAr) || tpl.templateId));
        const b = el('button', 'npt-admin__btn', '♻️ استعادة');
        b.type = 'button';
        b.dataset.action = 'restore';
        b.addEventListener('click', async () => {
          const r = await run('⏳ جارٍ الاستعادة…', 'restore', { trashId: tpl.trashId });
          if (r) setStatus('✅ استُعيد القالب.', 'ok');
        });
        rowEl.appendChild(b);
        trashBox.appendChild(rowEl);
      });
    }
  };

  const onPick = async (slot, inputEl) => {
    const file = inputEl.files && inputEl.files[0];
    if (!file) { picked[slot] = null; drawPreview(); return; }
    const r = await readFile(file);
    if (!r.ok) { picked[slot] = null; inputEl.value = ''; setStatus('⚠️ ' + r.error, 'error'); drawPreview(); return; }
    picked[slot] = r;
    if (slot === 'en') removeEn.checked = false;
    setStatus('', '');
    drawPreview();
  };
  bgAr.addEventListener('change', () => onPick('ar', bgAr));
  bgEn.addEventListener('change', () => onPick('en', bgEn));
  [nameAr, t2Bg, t2Text].forEach((n) => n.addEventListener('input', drawPreview));
  accent.addEventListener('input', () => { accentSame.checked = false; drawPreview(); });
  accentSame.addEventListener('change', () => { if (accentSame.checked) accent.value = t2Bg.value; drawPreview(); });
  borderWidthRange.addEventListener('input', () => { borderWidth.value = borderWidthRange.value; drawPreview(); });
  borderWidth.addEventListener('input', () => {
    const v = Math.min(20, Math.max(0, Math.round(Number(borderWidth.value) || 0)));
    borderWidthRange.value = String(v);
    drawPreview();
  });
  frameRadiusRange.addEventListener('input', () => { frameRadius.value = frameRadiusRange.value; drawPreview(); });
  frameRadius.addEventListener('input', () => {
    const v = Math.min(80, Math.max(0, Math.round(Number(frameRadius.value) || 0)));
    frameRadiusRange.value = String(v);
    drawPreview();
  });
  footer.addEventListener('change', drawPreview);
  cancelBtn.addEventListener('click', () => { resetForm(); setStatus('', ''); });

  saveBtn.addEventListener('click', async () => {
    const bw = Math.min(20, Math.max(0, Math.round(Number(borderWidth.value) || 0)));
    const fr = Math.min(80, Math.max(0, Math.round(Number(frameRadius.value) || 0)));
    const payload = {
      nameAr: nameAr.value, nameEn: nameEn.value, groupAr: groupAr.value, groupEn: groupEn.value,
      t2Bg: t2Bg.value, t2Text: t2Text.value,
      accentSameAsT2: accentSame.checked,
      accent: accentSame.checked ? t2Bg.value : accent.value,
      borderWidth: bw,
      frameRadius: fr,
      footer: footer.value, status: publish.checked ? 'published' : 'draft'
    };
    if (picked.ar) payload.backgroundAr = picked.ar.dataUrl;
    if (picked.en) payload.backgroundEn = picked.en.dataUrl;
    let result;
    if (editing) {
      payload.id = editing.id;
      if (removeEn.checked && !picked.en) payload.removeBackgroundEn = true;
      result = await run('⏳ جارٍ حفظ التعديل…', 'update', payload);
    } else {
      result = await run('⏳ جارٍ إنشاء القالب…', 'create', payload);
    }
    if (!result || !result.id) return;
    resetForm();
    await refreshTile(result.id);
  });

  window.addEventListener('qna:new-post-templates-changed', async () => {
    const fresh = await api('list');
    if (fresh.ok) drawList(fresh);
  });

  resetForm();
  setStatus('⏳ جارٍ التحميل…', 'busy');
  const first = await api('list');
  if (!first.ok) { setStatus('⚠️ ' + first.error, 'error'); return; }
  setStatus('', '');
  drawList(first);
};
