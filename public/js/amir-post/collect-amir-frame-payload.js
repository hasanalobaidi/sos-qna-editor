window.QNA = window.QNA || {};

// Contributes the frame colour and vertical offset to the live preview payload.
//
// Follows collectAmirCallPreviewPayload and collectExcellencyPreviewPayload: setAll gains one
// more spread rather than another branch. Returns NOTHING for every other template, so their
// payload is byte-for-byte what it was.
window.QNA.collectAmirFramePayload = function collectAmirFramePayload(state) {
  if (!state || !window.QNA.isAmirFrameTemplate(state.template)) return {};
  return {
    frameColor: state.frameColor || '#ffffff',
    frameOffsetY: Number(state.frameOffsetY) || 0
  };
};
