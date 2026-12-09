window.QNA = window.QNA || {};

window.QNA.installQnaLogoXOffsetSlider = function installQnaLogoXOffsetSlider(state, syncPreview) {
  const slider = document.getElementById('qnaLogoXOffset');
  const label = document.getElementById('qnaLogoXOffsetVal');
  if (!slider) return;

  slider.addEventListener('input', () => {
    const val = parseInt(slider.value, 10) || 0;
    state.qnaLogoXOffset = val;
    if (label) {
      label.textContent = (val > 0 ? '+' : '') + val + ' px';
    }
    syncPreview();
  });
};
