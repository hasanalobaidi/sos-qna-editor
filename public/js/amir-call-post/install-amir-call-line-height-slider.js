// المسافة بين الأسطر slider for اتصال الأمير's call text.
// Default 1.3 — the PSD auto-leading value, shared with اتصال معاليه so both templates
// start from identical line spacing.
window.QNA = window.QNA || {};
window.QNA.installAmirCallLineHeightSlider = function(state, onChange) {
  const slider = document.getElementById('amirCallLineHeight');
  const label = document.getElementById('amirCallLineHeightVal');
  if (!slider) return;
  slider.addEventListener('input', function() {
    const value = parseFloat(slider.value);
    state.callLineHeight = isNaN(value) ? 1.3 : value;
    if (label) label.textContent = state.callLineHeight.toFixed(2);
    if (typeof onChange === 'function') onChange();
  });
};
