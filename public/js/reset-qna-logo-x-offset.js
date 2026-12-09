window.QNA = window.QNA || {};

window.QNA.resetQnaLogoXOffset = function resetQnaLogoXOffset(state) {
  state.qnaLogoXOffset = 0;
  const slider = document.getElementById('qnaLogoXOffset');
  const label = document.getElementById('qnaLogoXOffsetVal');
  if (slider) slider.value = 0;
  if (label) label.textContent = '0 px';
};
