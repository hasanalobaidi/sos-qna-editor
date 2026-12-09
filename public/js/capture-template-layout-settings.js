window.QNA = window.QNA || {};

window.QNA.captureTemplateLayoutSettings = function captureTemplateLayoutSettings(currentState) {
  return {
    photoHeight: currentState.photoHeight,
    photoBaseHeight: currentState.photoBaseHeight,
    picScale: currentState.picScale,
    imageY: currentState.imageY,
    imageX: currentState.imageX,
    textGap: currentState.textGap,
    textSize: currentState.textSize,
    headlineYOffset: currentState.headlineYOffset,
    t2Size: currentState.t2Size,
    t2YOffset: currentState.t2YOffset,
    t2Hide: currentState.t2Hide,
    logoMode: currentState.logoMode,
    logoVariant: currentState.logoVariant,
    imageFormatVerified: currentState.imageFormatVerified,
    imageFormatKind: currentState.imageFormatKind
  };
};
