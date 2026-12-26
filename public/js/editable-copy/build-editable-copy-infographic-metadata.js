window.QNA = window.QNA || {};

// Builds the infographic part of «حفظ نسخة على جهازك» in the SAME shape the infographics
// archive stores (create-infographics-archive.js → metadataFrom), so reopening goes through
// loadArchivedInfographicIntoEditor. Live sidebar values are read with the export helper
// attachInfographicExportFields, exactly as an export would see them.
// One function per file (QNA rule).
window.QNA.buildEditableCopyInfographicMetadata = function buildEditableCopyInfographicMetadata(state) {
  const s = state || window.state || {};
  const profile = window.QNA.editorProfile || {};
  const item = { template: s.template };
  if (typeof window.QNA.attachInfographicExportFields === 'function') {
    window.QNA.attachInfographicExportFields(item, s);
  }
  const values = window.infographicValues || {};
  const fields = { ...values, ...(item.infographicFields || {}) };
  const pick = key => (item[key] !== undefined ? item[key] : (values[key] !== undefined ? values[key] : ''));
  return {
    template: s.template,
    section: s.infographicSection || '',
    headline: pick('headline'),
    date: fields.date || s.date || '',
    pickedDate: s.pickedDate || null,
    dateOffset: Number(s.dateOffset || 0),
    speakerCategory: pick('speakerCategory'),
    highlightQuote: pick('highlightQuote'),
    speakerTitle: pick('speakerTitle'),
    speakerName: pick('speakerName'),
    speakerRole: pick('speakerRole'),
    card1: pick('card1'),
    card2: pick('card2'),
    card3: pick('card3'),
    card4: pick('card4'),
    card5: pick('card5'),
    card6: pick('card6'),
    imageUrl: item.imageUrl || values.imageUrl || values.image || '',
    originalImageUrl: item.imageUrl || values.imageUrl || values.image || '',
    flagsImage: item.flagsImage || values.flagsImage || '',
    backgroundId: values.backgroundId || '',
    backgroundImage: values.backgroundImage || '',
    infographicFields: fields,
    editorName: profile.name || '',
    editorEmail: profile.email || ''
  };
};
