// Clears everything اتصال الأمير owns when تفريغ الحقول / منشور جديد is pressed.
//
// The shared reset handler only knows about the shared fields, so without this the caller
// lines and the image fit survived into the next post — meaning a new post could go out
// carrying the PREVIOUS caller's name. Each template must clear its own state.
//
// Clears state AND the input elements, so the panel and the preview stay in agreement.
window.QNA = window.QNA || {};
window.QNA.resetAmirCallFields = function(state) {
  if (!state) return false;

  state.callT1 = '';
  state.callT2 = '';
  state.callT3 = '';
  state.imageFit = 'cover';
  // Centred by default
  state.imageX = 50;
  state.imageY = 50;
  state.callLineHeight = 1.3;
  if (typeof window.QNA.resetAmirCallXOffset === 'function') {
    window.QNA.resetAmirCallXOffset(state);
  } else {
    state.callerXOffset = 0;
  }

  const lineHeightSlider = document.getElementById('amirCallLineHeight');
  if (lineHeightSlider) lineHeightSlider.value = 1.3;
  const lineHeightLabel = document.getElementById('amirCallLineHeightVal');
  if (lineHeightLabel) lineHeightLabel.textContent = '1.30';

  ['callT1Input', 'callT2Input', 'callT3Input'].forEach(function(id) {
    const input = document.getElementById(id);
    if (input) input.value = '';
  });

  return true;
};
