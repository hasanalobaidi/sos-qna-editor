import { createPostBuilderObject } from './create-post-builder-object.js';

// Loads a saved Post Template Builder template from the server into the active builder state and DOM inputs.
export async function loadPostBuilderTemplateIntoState(templateId, state, dom) {
  if (!templateId || !state) return null;

  const res = await fetch(`/api/post-template-builder/templates/${encodeURIComponent(templateId)}`);
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.ok || !data.template) {
    throw new Error((data && data.error) || `تعذر تحميل القالب (${res.status})`);
  }

  const tpl = data.template;
  const meta = tpl.meta || {};
  const bState = meta.builderState || {};

  state.templateId = tpl.id || meta.id || meta.name || templateId;
  state.nameAr = tpl.nameAr || meta.nameAr || meta.title || state.templateId;
  state.nameEn = tpl.nameEn || meta.nameEn || meta.titleEn || state.templateId;
  state.categoryGroup = tpl.categoryGroup || meta.categoryGroup || '51';
  state.categoryAr = tpl.categoryAr || meta.categoryAr || 'العام والأقسام';
  state.categoryEn = tpl.categoryEn || meta.categoryEn || 'General & Sections';
  state.status = tpl.status || 'draft';

  const prot = bState.protection || meta.protection || {};
  state.protection = {
    footerProtectHeight: Math.max(0, Number(prot.footerProtectHeight !== undefined ? prot.footerProtectHeight : 150)),
    imageTextProtectGap: Math.max(0, Number(prot.imageTextProtectGap !== undefined ? prot.imageTextProtectGap : 35)),
    expandMainTextWhenSubtitleHidden: prot.expandMainTextWhenSubtitleHidden !== false,
  };

  state.bgMode = bState.bgMode || 'preset';
  state.bgFitMode = bState.bgFitMode || 'cover';
  state.bgColor = bState.bgColor || '#8A1538';
  state.bgGradientEnd = bState.bgGradientEnd || '#5A0C23';
  const rawPresetUrl = bState.bgPresetUrl || tpl.backgroundUrl || `/sos-qna-editor/templates/${encodeURIComponent(state.templateId)}/background.png`;
  state.bgPresetUrl = rawPresetUrl === '/sos-qna-editor/templates/phone-call-post/background.png'
    ? '/sos-qna-editor/templates/excellency-call-post/background.png'
    : (rawPresetUrl === '/sos-qna-editor/templates/new-templates-51/assets/51_gray_bg.png' || rawPresetUrl === '/sos-qna-editor/templates/un-post/background.png'
      ? '/sos-qna-editor/templates/new-templates-51/assets/51_main_bg.png'
      : rawPresetUrl);

  const restoredObjects = [];
  if (Array.isArray(bState.objects) && bState.objects.length) {
    for (let i = 0; i < bState.objects.length; i += 1) {
      const raw = bState.objects[i];
      if (!raw) continue;
      restoredObjects.push(createPostBuilderObject(raw.kind || 'custom-text', raw, restoredObjects));
    }
  } else if (meta.source && Array.isArray(meta.source.layers)) {
    const fields = meta.fields || {};
    for (let i = 0; i < meta.source.layers.length; i += 1) {
      const layer = meta.source.layers[i];
      if (!layer || layer.linkedToField) continue;
      const fName = layer.fieldName || '';
      const fDef = fields[fName] || {};
      if (layer.templateRole === 'image-slot' || layer.type === 'frame') {
        const rad = Number(layer.frameRadius) || 0;
        const bw = Number(layer.borderWidth) || 0;
        restoredObjects.push(createPostBuilderObject('image-slot', {
          fieldName: fName || 'image',
          labelAr: fDef.label || fDef.labelAr || layer.name || 'الصورة الرئيسية',
          labelEn: fDef.labelEn || 'Main Image',
          x: Number(layer.x) || 0,
          y: Number(layer.y) || 0,
          width: Number(layer.width) || 1080,
          height: Number(layer.height) || 740,
          cornerType: layer.frameShape === 'circle' ? 'circle' : (rad > 0 ? 'curved' : 'hard'),
          frameShape: layer.frameShape || 'rect',
          frameRadius: rad,
          strokeEnabled: bw > 0,
          borderWidth: bw,
          borderColor: layer.borderColor || '#FFFFFF',
          showHideToggle: Boolean(fDef.hideToggle),
          showPhotoControls: fDef.photoControls !== false,
          showFrameHeightSlider: Boolean(fDef.frameHeightSlider),
          showVerticalSlider: Boolean(fDef.verticalSlider),
          showHorizontalSlider: Boolean(fDef.horizontalSlider),
        }, restoredObjects));
      } else if (fDef.control === 'image-toggle') {
        const isFooter = fName.toLowerCase().includes('footer') || Number(layer.y) > 900;
        const brandVar = fDef.default === 'anabi' ? 'anabi' : 'white';
        restoredObjects.push(createPostBuilderObject(isFooter ? 'qna-footer' : 'qna-logo', {
          fieldName: fName,
          variant: brandVar,
          colorVariant: brandVar,
          x: Number(layer.x) || (isFooter ? 265 : 880),
          y: Number(layer.y) || (isFooter ? 1288 : 42),
          width: Number(layer.width) || (isFooter ? 550 : 140),
          height: Number(layer.height) || (isFooter ? 24 : 76),
          showHideToggle: Boolean(fDef.hideToggle),
        }, restoredObjects));
      } else if (layer.type === 'text') {
        const kind = fName === 'subtitle'
          ? 'subtitle'
          : (fName === 'headline'
            ? 'headline'
            : (fName === 'date'
              ? 'date'
              : (fName === 'day' ? 'day' : 'custom-text')));
        restoredObjects.push(createPostBuilderObject(kind, {
          fieldName: fName || `text_${i + 1}`,
          labelAr: fDef.label || fDef.labelAr || layer.name || fName,
          labelEn: fDef.labelEn || fName,
          x: Number(layer.x) || 90,
          y: Number(layer.y) || 780,
          width: Number(layer.width || layer.boxWidth) || 900,
          height: Number(layer.height || layer.maxHeight) || 120,
          fontFamily: layer.fontFamily || 'DINNextArabic-Bold',
          fontSize: Number(layer.fontSize) || 44,
          minFontSize: Number(layer.minFontSize) || 22,
          lineHeight: Number(layer.lineHeight) || 1.22,
          color: layer.color || '#FFFFFF',
          align: layer.align || 'right',
          sampleText: fDef.default || layer.text || '',
          showHideToggle: Boolean(fDef.hideToggle),
          showFontSizeSlider: Boolean(fDef.fontSizeSlider),
          showVerticalSlider: Boolean(fDef.verticalSlider),
          showHorizontalSlider: Boolean(fDef.horizontalSlider),
        }, restoredObjects));
      }
    }
  }

  state.objects = restoredObjects;
  state.selectedObjectId = restoredObjects[0] ? restoredObjects[0].id : null;

  if (state.bgPresetUrl) {
    await new Promise((resolve) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        state.bgImageElement = img;
        resolve();
      };
      img.onerror = () => resolve();
      img.src = state.bgPresetUrl;
    });
  }

  if (dom) {
    if (dom.nameArInput) dom.nameArInput.value = state.nameAr;
    if (dom.nameEnInput) dom.nameEnInput.value = state.nameEn;
    if (dom.templateIdInput) dom.templateIdInput.value = state.templateId;
    if (dom.categorySelect) dom.categorySelect.value = state.categoryGroup;
    if (dom.bgModeSelect) dom.bgModeSelect.value = state.bgMode;
    if (dom.bgFitModeSelect) dom.bgFitModeSelect.value = state.bgFitMode || 'cover';
    if (dom.bgColorInput) dom.bgColorInput.value = state.bgColor;
    if (dom.bgPresetSelect && state.bgPresetUrl && !state.bgPresetUrl.startsWith('data:')) {
      dom.bgPresetSelect.value = state.bgPresetUrl;
    }
    if (dom.footerProtectInput) dom.footerProtectInput.value = String(state.protection.footerProtectHeight);
    if (dom.footerProtectReadout) dom.footerProtectReadout.textContent = `${state.protection.footerProtectHeight}px`;
    if (dom.imageTextGapInput) dom.imageTextGapInput.value = String(state.protection.imageTextProtectGap);
    if (dom.imageTextGapReadout) dom.imageTextGapReadout.textContent = `${state.protection.imageTextProtectGap}px`;
    if (dom.expandSubtitleToggle) dom.expandSubtitleToggle.checked = Boolean(state.protection.expandMainTextWhenSubtitleHidden);
  }

  return tpl;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.loadPostBuilderTemplateIntoState = loadPostBuilderTemplateIntoState;
}
