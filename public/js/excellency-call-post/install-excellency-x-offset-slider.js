// الإزاحة الأفقية لأسماء المتصل slider for اتصال معاليه's call text (t1, t2, t3).
// Range: -30px to +30px.
window.QNA = window.QNA || {};
window.QNA.installExcellencyXOffsetSlider = function(state, onChange) {
  const slider = document.getElementById('excellencyXOffset');
  const label = document.getElementById('excellencyXOffsetVal');
  if (!slider) return;
  slider.addEventListener('input', function() {
    const value = parseInt(slider.value, 10);
    state.exCallerXOffset = isNaN(value) ? 0 : value;
    if (label) label.textContent = (state.exCallerXOffset > 0 ? '+' : '') + state.exCallerXOffset + ' px';
    if (typeof onChange === 'function') onChange();
  });
};
