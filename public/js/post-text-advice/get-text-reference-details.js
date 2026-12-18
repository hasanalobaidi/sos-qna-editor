window.QNA = window.QNA || {};
window.QNA.getTextReferenceDetails = function getTextReferenceDetails(phrase) {
  const normalized = window.QNA.normalizeAdviceText(phrase);
  for (const entry of window.QNA.postTextReferencePhrases || []) {
    for (const candidate of entry.phrases) {
      if (normalized && window.QNA.normalizeAdviceText(candidate) === normalized) {
        return window.QNA.postTextReferenceDisplayDetails?.[entry.label] || null;
      }
    }
  }
  return null;
};
