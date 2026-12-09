window.QNA = window.QNA || {};

// Ensures #templateSelect keeps a selectable <option> for the active template
// if /api/templates fails during parallel boot.
window.QNA.ensureTemplateSelectFallbackOption = function ensureTemplateSelectFallbackOption(selectEl, templateId) {
  if (!selectEl || !templateId) {
    console.warn('[QNA] ensureTemplateSelectFallbackOption: selectEl or templateId missing');
    return false;
  }
  const hasOption = Array.from(selectEl.options || []).some((o) => o.value === templateId);
  if (hasOption) {
    selectEl.value = templateId;
    return false;
  }
  const fallbackOpt = document.createElement('option');
  fallbackOpt.value = templateId;
  fallbackOpt.textContent = templateId;
  selectEl.appendChild(fallbackOpt);
  selectEl.value = templateId;
  return true;
};
