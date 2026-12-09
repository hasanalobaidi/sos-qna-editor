// المسافة بين الأسطر slider for اتصال معاليه's call text.
// Default 1.3 — the same value اتصال الأمير uses, so the two templates start from
// identical line spacing as requested.
window.QNA = window.QNA || {};
window.QNA.installExcellencyLineHeightSlider = function(state, onChange) {
  const slider = document.getElementById('excellencyLineHeight');
  const label = document.getElementById('excellencyLineHeightVal');
  if (!slider) return;
  slider.addEventListener('input', function() {
    const value = parseFloat(slider.value);
    state.exLineHeight = isNaN(value) ? 1.3 : value;
    if (label) label.textContent = state.exLineHeight.toFixed(2);
    if (typeof onChange === 'function') onChange();
  });
};
