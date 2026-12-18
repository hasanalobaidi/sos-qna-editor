// Adds this template's own fields to the payload pushed into the preview iframe's setAll.
window.QNA = window.QNA || {};
window.QNA.collectExcellencyPreviewPayload = function(state) {
  if (!state) return {};
  return {
    exT1: state.exT1,
    exT2: state.exT2,
    exT3: state.exT3,
    exImageFit: state.exImageFit,
    exLineHeight: state.exLineHeight,
    exCallerXOffset: state.exCallerXOffset
  };
};
