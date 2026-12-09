// Adds this template's own fields to the payload pushed into the preview iframe's setAll.
// The shared syncPreview() merges this in with one call instead of naming each field.
window.QNA = window.QNA || {};
window.QNA.collectAmirCallPreviewPayload = function(state) {
  if (!state) return {};
  return {
    callT1: state.callT1,
    callT2: state.callT2,
    callT3: state.callT3,
    imageFit: state.imageFit,
    callLineHeight: state.callLineHeight,
    callerXOffset: state.callerXOffset
  };
};
