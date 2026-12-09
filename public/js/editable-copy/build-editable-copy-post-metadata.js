window.QNA = window.QNA || {};

// Builds the post part of «حفظ نسخة على جهازك» in the SAME shape the cloud archive stores
// (create-cloud-archive.js → metadataFrom), so reopening goes through the proven
// loadArchivedPostIntoEditor path. A few extra keys the archive does not keep
// (frame colour/offset, image size) ride along for the open step to restore.
// One function per file (QNA rule).
window.QNA.buildEditableCopyPostMetadata = function buildEditableCopyPostMetadata(state) {
  const s = state || window.state || {};
  const profile = window.QNA.editorProfile || {};
  const template = s.template || 'post';
  const is51 = template.startsWith('new-templates-51');
  return {
    template,
    section: is51 ? template.replace('new-templates-51-', '') : '',
    headline: s.headline || '',
    date: s.date || '',
    pickedDate: s.pickedDate || null,
    dateOffset: Number(s.dateOffset || 0),
    photoHeight: s.photoHeight,
    photoHeightManual: Boolean(s.photoHeightManual), // v3.14.117 (Carbon): keep the hand-set «ارتفاع الإطار» so a reopened post keeps its full-width cropped frame
    picScale: s.picScale,
    imageY: s.imageY,
    imageX: s.imageX,
    mainboxY: s.mainboxY,
    textGap: s.textGap,
    textSize: s.textSize,
    headlineYOffset: s.headlineYOffset,
    t2Size: s.t2Size,
    t2Text: s.t2 || '',
    t2YOffset: s.t2YOffset,
    t2Hide: Boolean(s.t2Hide),
    callT1: s.callT1 || '',
    callT2: s.callT2 || '',
    callT3: s.callT3 || '',
    callLineHeight: s.callLineHeight,
    callerXOffset: s.callerXOffset,
    imageFit: s.imageFit || 'cover',
    exT1: s.exT1 || '',
    exT2: s.exT2 || '',
    exT3: s.exT3 || '',
    exLineHeight: s.exLineHeight,
    exCallerXOffset: s.exCallerXOffset,
    exImageFit: s.exImageFit || 'cover',
    qnaLogoXOffset: s.qnaLogoXOffset,
    qnaLogoHide: Boolean(s.qnaLogoHide),
    logoVariant: s.logoVariant || 'anabi',
    logoMode: s.logoMode !== undefined ? s.logoMode : false,
    frameColor: s.frameColor || '#ffffff',
    frameOffsetY: Number(s.frameOffsetY || 0),
    imageWidth: s.imageWidth || 0,
    imageHeight: s.imageHeight || 0,
    imageAspectRatio: s.imageAspectRatio || 0,
    generatedFields: (typeof window.QNA.getGeneratedFieldValuesForArchive === 'function')
      ? window.QNA.getGeneratedFieldValuesForArchive()
      : null,
    imageUrl: s.imageUrl || '',
    originalImageUrl: s.imageUrl || '',
    editorName: profile.name || '',
    editorEmail: profile.email || '',
    ...(typeof window.QNA.getCurrentPostLanguages === 'function' ? window.QNA.getCurrentPostLanguages() : {})
  };
};
