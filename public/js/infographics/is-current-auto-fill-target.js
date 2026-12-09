// One function per file (QNA rule). Ignore responses for a previous template/date.
function isCurrentAutoFillTarget(templates, requestedDate) {
  const currentTemplate = window.state?.template || '';
  if (!templates.includes(currentTemplate)) return false;
  if (!requestedDate) return true;
  return window.QNA?.getSelectedInfographicIsoDate?.() === requestedDate;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.isCurrentAutoFillTarget = isCurrentAutoFillTarget;
}
if (typeof module !== 'undefined' && module.exports) module.exports = isCurrentAutoFillTarget;
