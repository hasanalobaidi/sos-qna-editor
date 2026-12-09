// Adds this template's own parameters to a preview/export URL.
window.QNA = window.QNA || {};
window.QNA.writeExcellencyPreviewParams = function(params, item, state) {
  if (!params) return params;
  const source = item || {};
  const fallback = state || {};
  params.set('exT1', source.exT1 ?? fallback.exT1 ?? '');
  params.set('exT2', source.exT2 ?? fallback.exT2 ?? '');
  params.set('exT3', source.exT3 ?? fallback.exT3 ?? '');
  params.set('exImageFit', source.exImageFit ?? fallback.exImageFit ?? 'cover');
  params.set('exLineHeight', source.exLineHeight ?? fallback.exLineHeight ?? 1.3);
  params.set('exCallerXOffset', source.exCallerXOffset ?? fallback.exCallerXOffset ?? 0);
  return params;
};
