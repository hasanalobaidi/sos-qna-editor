// Clears everything اتصال معاليه owns when تفريغ الحقول / منشور جديد is pressed.
//
// The shared reset handler only knows about the shared fields, so without this the caller
// lines and the image fit survived into the next post — meaning a new post could go out
// carrying the PREVIOUS caller's name. Each template must clear its own state.
//
// Clears state AND the input elements, so the panel and the preview stay in agreement.
window.QNA = window.QNA || {};
window.QNA.resetExcellencyFields = function(state) {
  if (!state) return false;

  state.exT1 = '';
  state.exT2 = '';
  state.exT3 = '';
  state.exImageFit = 'cover';
  // Centred by default
  state.imageX = 50;
  state.imageY = 50;
  state.exLineHeight = 1.3;
  if (typeof window.QNA.resetExcellencyXOffset === 'function') {
    window.QNA.resetExcellencyXOffset(state);
  } else {
    state.exCallerXOffset = 0;
  }

  const lineHeightSlider = document.getElementById('excellencyLineHeight');
  if (lineHeightSlider) lineHeightSlider.value = 1.3;
  const lineHeightLabel = document.getElementById('excellencyLineHeightVal');
  if (lineHeightLabel) lineHeightLabel.textContent = '1.30';

  ['exT1Input', 'exT2Input', 'exT3Input'].forEach(function(id) {
    const input = document.getElementById(id);
    if (input) input.value = '';
  });

  return true;
};
