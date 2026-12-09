// Single-function file: Handles selecting a post template from the modal and closing it
window.QNA = window.QNA || {};

window.QNA.selectPostTemplateFromModal = function selectPostTemplateFromModal(templateId) {
  if (!templateId) return;

  const selectEl = document.getElementById('templateSelect');
  if (selectEl) {
    selectEl.value = templateId;
    selectEl.dispatchEvent(new Event('change', { bubbles: true }));
  }

  if (typeof window.QNA.closePostTemplatesModal === 'function') {
    window.QNA.closePostTemplatesModal();
  }
};
