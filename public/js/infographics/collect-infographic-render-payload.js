function collectInfographicRenderPayload(item) {
  if (!item) return {};
  const templateId = item.template || '';
  if (!templateId || !templateId.startsWith('infographic-')) return {};

  const payload = { flagsImage: item.flagsImage || '', infographicFields: item.infographicFields || {} };
  const fields = ['speakerCategory', 'highlightQuote', 'speakerTitle', 'speakerName', 'speakerRole', 'card1', 'card2', 'card3', 'card4', 'card5', 'card6'];
  fields.forEach(f => {
    if (item[f] !== undefined) {
      payload[f] = item[f];
    }
  });
  return payload;
}

if (typeof window !== 'undefined') {
  window.collectInfographicRenderPayload = collectInfographicRenderPayload;
  if (!window.QNA) window.QNA = {};
  window.QNA.collectInfographicRenderPayload = collectInfographicRenderPayload;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { collectInfographicRenderPayload };
}
