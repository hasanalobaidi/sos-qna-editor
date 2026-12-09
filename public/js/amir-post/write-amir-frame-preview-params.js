window.QNA = window.QNA || {};

// Carries the frame colour and offset into the preview URL used for EXPORT.
//
// The live preview is driven by setAll on the open iframe; an export reloads the iframe at a
// freshly built URL. A setting that is only in the payload and not in the URL looks correct on
// screen and is missing from the exported PNG - which is the worst way for a setting to fail,
// because nobody notices until the post is published.
window.QNA.writeAmirFramePreviewParams = function writeAmirFramePreviewParams(params, item, state) {
  if (!params || !state || !window.QNA.isAmirFrameTemplate(item && item.template ? item.template : state.template)) return false;
  params.set('frameColor', (item && item.frameColor) || state.frameColor || '#ffffff');
  params.set('frameOffsetY', String((item && item.frameOffsetY) ?? state.frameOffsetY ?? 0));
  return true;
};
