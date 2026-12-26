// Adds this template's own parameters to a preview/export URL.
// Keeps callT1/callT2/callT3 and imageFit out of the shared URL builder, which only
// has to hand the params object over once.
window.QNA = window.QNA || {};
window.QNA.writeAmirCallPreviewParams = function(params, item, state) {
  if (!params) return params;
  const source = item || {};
  const fallback = state || {};
  params.set('callT1', source.callT1 ?? fallback.callT1 ?? '');
  params.set('callT2', source.callT2 ?? fallback.callT2 ?? '');
  params.set('callT3', source.callT3 ?? fallback.callT3 ?? '');
  params.set('imageFit', source.imageFit ?? fallback.imageFit ?? 'cover');
  params.set('callLineHeight', source.callLineHeight ?? fallback.callLineHeight ?? 1.3);
  params.set('callerXOffset', source.callerXOffset ?? fallback.callerXOffset ?? 0);
  return params;
};
