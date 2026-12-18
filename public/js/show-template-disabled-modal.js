window.QNA = window.QNA || {};

// Explains why an archived post could not be reopened, naming the template so the
// editor knows which post they are looking at rather than only that "something"
// was refused.
window.QNA.showTemplateDisabledModal = function showTemplateDisabledModal(templateLabel) {
  const modal = document.getElementById('templateDisabledModal');
  if (!modal) return false;
  const slot = document.getElementById('templateDisabledName');
  if (slot) slot.textContent = templateLabel || '';
  modal.style.display = 'flex';
  return true;
};
