// الإزاحة الأفقية لأسماء المتصل slider for اتصال الأمير's call text (t1, t2, t3).
// Range: -30px to +30px.
window.QNA = window.QNA || {};
window.QNA.installAmirCallXOffsetSlider = function(state, onChange) {
  const slider = document.getElementById('amirCallXOffset');
  const label = document.getElementById('amirCallXOffsetVal');
  if (!slider) return;
  slider.addEventListener('input', function() {
    const value = parseInt(slider.value, 10);
    state.callerXOffset = isNaN(value) ? 0 : value;
    if (label) label.textContent = (state.callerXOffset > 0 ? '+' : '') + state.callerXOffset + ' px';
    if (typeof onChange === 'function') onChange();
  });
};
