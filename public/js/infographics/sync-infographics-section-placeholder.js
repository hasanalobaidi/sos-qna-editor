window.QNA = window.QNA || {};

// v3.10.48 — the topbar «الانفوجرافيك» menu shows «اختيار» (EN "Choose") while no infographic
// section is in use (the Post section is active), instead of a misleading «عام».
// Adds the hidden placeholder option once; picks it when the active template is not an
// infographic and the editor has not just picked a section (data-qna-section-chosen, e.g. «الرياضة»
// before a competition template is chosen). Returns false if the menu is not drawn yet.
window.QNA.syncInfographicsSectionPlaceholder = function syncInfographicsSectionPlaceholder() {
  const select = document.getElementById('infographicSectionSelect');
  if (!select) return false;
  const isEn = document.body.classList.contains('ui-en') || document.documentElement.lang === 'en';
  const text = isEn ? 'Choose' : 'اختيار';
  let placeholder = select.querySelector('option[data-qna-placeholder="1"]');
  if (!placeholder) {
    placeholder = document.createElement('option');
    placeholder.value = '';
    placeholder.dataset.qnaPlaceholder = '1';
    placeholder.hidden = true;
    select.insertBefore(placeholder, select.firstChild);
  }
  if (placeholder.textContent !== text) placeholder.textContent = text;
  const template = (window.state && window.state.template) || '';
  const isInfographic = template.indexOf('infographic-') === 0;
  if (!isInfographic && select.dataset.qnaSectionChosen !== '1' &&
      document.activeElement !== select && select.value !== '') {
    select.value = '';
  }
  return true;
};
