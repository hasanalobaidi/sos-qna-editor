// Resets exCallerXOffset to 0 for اتصال معاليه.
window.QNA = window.QNA || {};
window.QNA.resetExcellencyXOffset = function(state) {
  if (!state) return;
  state.exCallerXOffset = 0;
  const slider = document.getElementById('excellencyXOffset');
  const label = document.getElementById('excellencyXOffsetVal');
  if (slider) slider.value = 0;
  if (label) label.textContent = '0 px';
};
