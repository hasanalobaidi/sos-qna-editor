function writeInfographicPreviewParams(params, item = {}, state = {}) {
  const templateId = item.template || state.template || '';
  if (!params || !templateId.startsWith('infographic-')) return;
  const values = window.infographicValues || {};
  const merged = { ...values, ...(item.infographicFields || {}) };
  params.set('infographicFields', JSON.stringify(window.QNA?.packBuilderPreviewFields?.(merged,templateId) || merged));
  for (const key of ['speakerCategory','headline','highlightQuote','speakerTitle','speakerName','speakerRole','card1','card2','card3','card4','card5','card6','flagsImage','round']) {
    const value = merged[key] !== undefined ? merged[key] : item[key];
    if (value !== undefined && value !== null) params.set(key, String(value));
  }
  params.set('image', merged.image || item.imageUrl || values.image || '');
}
window.writeInfographicPreviewParams = writeInfographicPreviewParams;
window.QNA = window.QNA || {};
window.QNA.writeInfographicPreviewParams = writeInfographicPreviewParams;
