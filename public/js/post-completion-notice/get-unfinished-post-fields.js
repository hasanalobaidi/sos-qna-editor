window.QNA = window.QNA || {};
window.QNA.getUnfinishedPostFields = function getUnfinishedPostFields(context) {
  const state = context?.state || {}, used = context?.used || {}, defaults = context?.defaults || {};
  const normalize = window.QNA.normalizeReviewText, missing = [];
  const image = typeof state.imageUrl === 'string' ? state.imageUrl.trim() : '';
  if (used.image && (!image || /^\/templates\/[^/]+\/assets\/default_placeholder\.(?:jpe?g|png|svg)(?:\?|$)/i.test(image))) missing.push('image');
  if (used.t2) {
    const text = normalize(state.t2);
    let isDefault = false;
    for (const candidate of (Array.isArray(defaults.t2) ? defaults.t2 : [])) if (normalize(candidate) && text === normalize(candidate)) isDefault = true;
    if (!text || isDefault) missing.push('t2');
  }
  if (used.headline) {
    const text = normalize(state.headline);
    let isDefault = /^(?:النص الرئيسي\s*)+$/.test(text) || /^(?:main text\s*)+$/.test(text);
    for (const candidate of (Array.isArray(defaults.headline) ? defaults.headline : [])) if (normalize(candidate) && text === normalize(candidate)) isDefault = true;
    if (!text || isDefault) missing.push('headline');
  }
  return missing;
};
