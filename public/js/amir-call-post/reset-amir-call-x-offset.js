// Resets callerXOffset to 0 for اتصال الأمير.
window.QNA = window.QNA || {};
window.QNA.resetAmirCallXOffset = function(state) {
  if (!state) return;
  state.callerXOffset = 0;
  const slider = document.getElementById('amirCallXOffset');
  const label = document.getElementById('amirCallXOffsetVal');
  if (slider) slider.value = 0;
  if (label) label.textContent = '0 px';
};
