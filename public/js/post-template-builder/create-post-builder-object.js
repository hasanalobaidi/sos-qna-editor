// Creates a normalized Post Template Builder object with default bounds, frame/corner/stroke options, QNA Logo/Footer presets, and Editor Show/Hide options.
export function createPostBuilderObject(kind, overrides = {}, existingObjects = []) {
  const list = Array.isArray(existingObjects) ? existingObjects : [];
  const nextIndex = list.length + 1;
  const uid = overrides.id || `obj_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}_${nextIndex}`;
  const usedFields = new Set(list.map((item) => item && item.fieldName).filter(Boolean));

  let defaultField = '';
  let defaultLabelAr = 'عنصر';
  let defaultLabelEn = 'Object';
  let defaults = {};

  if (kind === 'image-slot') {
    defaultField = usedFields.has('image') ? `image_${nextIndex}` : 'image';
    defaultLabelAr = usedFields.has('image') ? `إطار صورة ${nextIndex}` : 'الصورة الرئيسية';
    defaultLabelEn = usedFields.has('image') ? `Image Frame ${nextIndex}` : 'Main Image';
    const rawRadius = overrides.frameRadius !== undefined ? Number(overrides.frameRadius) : 0;
    const rawBorderW = overrides.borderWidth !== undefined ? Number(overrides.borderWidth) : 0;
    const inferredCornerType = overrides.cornerType
      ? overrides.cornerType
      : (overrides.frameShape === 'circle'
        ? 'circle'
        : (rawRadius > 0 ? 'curved' : 'hard'));
    const inferredStrokeEnabled = overrides.strokeEnabled !== undefined
      ? Boolean(overrides.strokeEnabled)
      : (rawBorderW > 0);
    defaults = {
      x: 0,
      y: 0,
      width: 1080,
      height: 740,
      cornerType: inferredCornerType,
      frameRadius: inferredCornerType === 'curved' ? Math.max(1, rawRadius || 24) : 0,
      perCornerEnabled: Boolean(overrides.perCornerEnabled),
      cornerTl: overrides.cornerTl !== false,
      cornerTr: overrides.cornerTr !== false,
      cornerBr: overrides.cornerBr !== false,
      cornerBl: overrides.cornerBl !== false,
      strokeEnabled: inferredStrokeEnabled,
      borderWidth: inferredStrokeEnabled ? Math.max(1, rawBorderW || 6) : 0,
      borderColor: overrides.borderColor || '#FFFFFF',
      frameBgColor: overrides.frameBgColor || 'rgba(0,0,0,0.18)',
      shadowEnabled: Boolean(overrides.shadowEnabled),
      shadowBlur: overrides.shadowBlur !== undefined ? Number(overrides.shadowBlur) : 18,
      shadowColor: overrides.shadowColor || 'rgba(0,0,0,0.45)',
      featherBottom: overrides.featherBottom !== undefined ? Number(overrides.featherBottom) : 0,
      sampleImageUrl: '',
      showHideToggle: false,
      defaultHidden: false,
      previewHidden: false,
      showPhotoControls: true,
      showFrameHeightSlider: true,
      heightMin: 460,
      heightMax: 920,
      showVerticalSlider: false,
      showHorizontalSlider: false,
      horizMin: -250,
      horizMax: 250,
    };
  } else if (kind === 'qna-logo') {
    defaultField = usedFields.has('qnaLogoColor') ? `qnaLogoColor_${nextIndex}` : 'qnaLogoColor';
    defaultLabelAr = 'شعار قنا الرسمي';
    defaultLabelEn = 'QNA Official Logo';
    const logoVariant = (overrides.variant || overrides.colorVariant) === 'anabi' ? 'anabi' : 'white';
    defaults = {
      x: 890,
      y: 52,
      width: 112,
      height: 100,
      variant: logoVariant,
      colorVariant: logoVariant,
      assetUrl: logoVariant === 'anabi'
        ? '/sos-qna-editor/public/qna-brand/qna-logo-anabi.png'
        : '/sos-qna-editor/public/qna-brand/qna-logo-white.png',
      positionPreset: overrides.positionPreset || 'top-right',
      opacity: 1,
      allowEditorVariantToggle: overrides.allowEditorVariantToggle !== false,
      showHideToggle: false,
      defaultHidden: false,
      previewHidden: false,
    };
  } else if (kind === 'qna-footer') {
    defaultField = usedFields.has('qnaFooterColor') ? `qnaFooterColor_${nextIndex}` : 'qnaFooterColor';
    defaultLabelAr = 'فوتر قنا الرسمي';
    defaultLabelEn = 'QNA Official Footer';
    const footerVariant = (overrides.variant || overrides.colorVariant) === 'anabi' ? 'anabi' : 'white';
    const defaultFooterUrl = footerVariant === 'anabi'
      ? '/sos-qna-editor/public/qna-brand/footer-nov-2026-anabi.png'
      : '/sos-qna-editor/public/qna-brand/footer-nov-2026-white.png';
    defaults = {
      x: 265,
      y: 1288,
      width: 550,
      height: 24,
      variant: footerVariant,
      colorVariant: footerVariant,
      assetUrl: defaultFooterUrl,
      positionPreset: overrides.positionPreset || 'bottom-center',
      barEnabled: Boolean(overrides.barEnabled),
      barColor: overrides.barColor || '#8A1538',
      barHeight: overrides.barHeight !== undefined ? Number(overrides.barHeight) : 72,
      opacity: 1,
      allowEditorVariantToggle: overrides.allowEditorVariantToggle !== false,
      showHideToggle: false,
      defaultHidden: false,
      previewHidden: false,
    };
  } else if (kind === 'subtitle') {
    defaultField = usedFields.has('subtitle') ? `subtitle_${nextIndex}` : 'subtitle';
    defaultLabelAr = 'العنوان الفرعي';
    defaultLabelEn = 'Subtitle';
    defaults = {
      x: 90,
      y: 780,
      width: 900,
      height: 82,
      fontFamily: 'DINNextArabic-Bold',
      fontSize: 40,
      minFontSize: 22,
      sliderMax: 68,
      lineHeight: 1.2,
      color: '#FFFFFF',
      align: 'right',
      boxBgEnabled: true,
      boxBgColor: '#6D0F2B',
      boxBgRadius: 14,
      sampleText: 'العنوان الفرعي للخبر أو الجهة الرسمية',
      showHideToggle: true,
      defaultHidden: false,
      previewHidden: false,
      showFontSizeSlider: true,
      showVerticalSlider: true,
      showHorizontalSlider: true,
      horizMin: -250,
      horizMax: 250,
    };
  } else if (kind === 'headline') {
    defaultField = usedFields.has('headline') ? `headline_${nextIndex}` : 'headline';
    defaultLabelAr = 'العنوان الرئيسي';
    defaultLabelEn = 'Main Title';
    defaults = {
      x: 90,
      y: 880,
      width: 900,
      height: 295,
      fontFamily: 'DINNextArabic-Heavy',
      fontSize: 56,
      minFontSize: 28,
      sliderMax: 90,
      lineHeight: 1.24,
      color: '#FFFFFF',
      align: 'right',
      boxBgEnabled: false,
      boxBgColor: '#FFFFFF',
      boxBgRadius: 18,
      sampleText: 'العنوان الرئيسي للخبر يظهر في هذه المساحة مع تصغير تلقائي عند زيادة طول النص',
      showHideToggle: false,
      defaultHidden: false,
      previewHidden: false,
      showFontSizeSlider: true,
      showVerticalSlider: true,
      showHorizontalSlider: true,
      horizMin: -250,
      horizMax: 250,
    };
  } else if (kind === 'date') {
    defaultField = usedFields.has('date') ? `date_${nextIndex}` : 'date';
    defaultLabelAr = 'التاريخ';
    defaultLabelEn = 'Date';
    defaults = {
      x: 90,
      y: 1245,
      width: 360,
      height: 48,
      fontFamily: 'DINNextArabic-Medium',
      fontSize: 28,
      minFontSize: 20,
      sliderMax: 48,
      lineHeight: 1.15,
      color: '#FFFFFF',
      align: 'right',
      boxBgEnabled: false,
      boxBgColor: '#6D0F2B',
      boxBgRadius: 10,
      sampleText: '02 نوفمبر 2026',
      showHideToggle: true,
      defaultHidden: false,
      previewHidden: false,
      showFontSizeSlider: false,
      showVerticalSlider: false,
      showHorizontalSlider: false,
      horizMin: -250,
      horizMax: 250,
    };
  } else if (kind === 'day') {
    defaultField = usedFields.has('day') ? `day_${nextIndex}` : 'day';
    defaultLabelAr = 'اليوم';
    defaultLabelEn = 'Weekday';
    defaults = {
      x: 730,
      y: 1245,
      width: 260,
      height: 48,
      fontFamily: 'DINNextArabic-Medium',
      fontSize: 28,
      minFontSize: 20,
      sliderMax: 48,
      lineHeight: 1.15,
      color: '#FFFFFF',
      align: 'right',
      boxBgEnabled: false,
      boxBgColor: '#6D0F2B',
      boxBgRadius: 10,
      sampleText: 'الاثنين',
      showHideToggle: true,
      defaultHidden: false,
      previewHidden: false,
      showFontSizeSlider: false,
      showVerticalSlider: false,
      showHorizontalSlider: false,
      horizMin: -250,
      horizMax: 250,
    };
  } else if (kind === 'shape') {
    defaultField = '';
    defaultLabelAr = `شكل / شريط ${nextIndex}`;
    defaultLabelEn = `Shape / Box ${nextIndex}`;
    defaults = {
      x: 90,
      y: 740,
      width: 900,
      height: 80,
      fillColor: '#8A1538',
      strokeColor: '#FFFFFF',
      strokeWidth: 0,
      cornerRadius: 16,
      opacity: 1,
      previewHidden: false,
    };
  } else if (kind === 'fixed-image') {
    defaultField = '';
    defaultLabelAr = overrides.labelAr || `شعار / أيقونة ${nextIndex}`;
    defaultLabelEn = overrides.labelEn || `Logo / Asset ${nextIndex}`;
    defaults = {
      x: 90,
      y: 1225,
      width: 220,
      height: 78,
      assetUrl: overrides.assetUrl || '/sos-qna-editor/public/qna-brand/qna-logo-white.png',
      opacity: 1,
      previewHidden: false,
    };
  } else {
    const candidateOrder = ['title', 'name', 'position', 'quote', 'badge'];
    const freeStandard = candidateOrder.find((c) => !usedFields.has(c));
    defaultField = freeStandard || `text_${nextIndex}`;
    const labelMapAr = {
      title: 'اللقب',
      name: 'الاسم',
      position: 'المنصب',
      quote: 'اقتباس / ملاحظة',
      badge: 'شارة نصية',
    };
    const labelMapEn = {
      title: 'Honorific Title',
      name: 'Speaker Name',
      position: 'Position / Role',
      quote: 'Quote / Note',
      badge: 'Text Badge',
    };
    defaultLabelAr = labelMapAr[defaultField] || `مربع نص ${nextIndex}`;
    defaultLabelEn = labelMapEn[defaultField] || `Text Box ${nextIndex}`;
    defaults = {
      x: 90,
      y: 660,
      width: 900,
      height: 90,
      fontFamily: 'DINNextArabic-Bold',
      fontSize: 38,
      minFontSize: 20,
      sliderMax: 68,
      lineHeight: 1.2,
      color: '#FFFFFF',
      align: 'right',
      boxBgEnabled: false,
      boxBgColor: '#6D0F2B',
      boxBgRadius: 12,
      sampleText: defaultLabelAr,
      showHideToggle: true,
      defaultHidden: false,
      previewHidden: false,
      showFontSizeSlider: true,
      showVerticalSlider: true,
      showHorizontalSlider: true,
      horizMin: -250,
      horizMax: 250,
    };
  }

  const result = {
    id: uid,
    kind: kind || 'custom-text',
    fieldName: overrides.fieldName !== undefined ? overrides.fieldName : defaultField,
    labelAr: overrides.labelAr || defaultLabelAr,
    labelEn: overrides.labelEn || defaultLabelEn,
    ...defaults,
    ...overrides,
  };

  if (result.kind === 'qna-logo' || result.kind === 'qna-footer') {
    const syncedVar = (result.variant || result.colorVariant) === 'anabi' ? 'anabi' : 'white';
    result.variant = syncedVar;
    result.colorVariant = syncedVar;
  }

  if (result.kind === 'qna-footer' || result.kind === 'fixed-image') {
    const rawUrl = String(result.assetUrl || '');
    if (rawUrl.includes('qna-footer-anabi') || rawUrl.includes('anabifooter.png')) {
      result.assetUrl = '/sos-qna-editor/public/qna-brand/footer-nov-2026-anabi.png';
    } else if (rawUrl.includes('qna-footer-white')) {
      result.assetUrl = '/sos-qna-editor/public/qna-brand/footer-nov-2026-white.png';
    } else if (result.kind === 'qna-footer') {
      result.assetUrl = result.variant === 'anabi'
        ? '/sos-qna-editor/public/qna-brand/footer-nov-2026-anabi.png'
        : '/sos-qna-editor/public/qna-brand/footer-nov-2026-white.png';
    }
  }

  return result;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.createPostBuilderObject = createPostBuilderObject;
}
