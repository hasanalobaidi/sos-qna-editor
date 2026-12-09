// v3.10.97 — While the builder is on the canvas, «📋 القوالب الجاهزة» shows «— اختر قالباً جاهزاً —»
// instead of the first template (which also could not be chosen: picking the option already shown
// fires no change). Value -1 matches no template button, so the placeholder itself does nothing.
function markReadyMadeSelectForBuilder() {
  const select = document.getElementById('infographicReadyMadeSelect');
  if (!select) return;
  let placeholder = select.querySelector('option[value="-1"]');
  if (!placeholder) {
    placeholder = document.createElement('option');
    placeholder.value = '-1';
    placeholder.textContent = '— اختر قالباً جاهزاً —';
    select.insertBefore(placeholder, select.firstChild);
  }
  select.value = '-1';
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.markReadyMadeSelectForBuilder = markReadyMadeSelectForBuilder;
}
if (typeof module !== 'undefined' && module.exports) module.exports = markReadyMadeSelectForBuilder;
