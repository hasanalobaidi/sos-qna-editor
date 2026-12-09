window.QNA = window.QNA || {};

// Wires the image-frame controls: the colour picker with its brand swatches, and the slider that
// raises or lowers the whole frame.
//
// The swatches exist because a free colour picker in a newsroom produces off-brand posts: the
// four QNA colours are one click, and the picker is still there for the case the swatches do not
// cover. White is first because it is the design's own frame and the one an editor returns to.
//
// Installed once, from the editor's start-up, and does nothing when the controls are absent -
// so this cannot throw on a page that does not carry them.
window.QNA.installAmirFrameControls = function installAmirFrameControls(state, onChange) {
  const colorInput = document.getElementById('frameColor');
  const offsetInput = document.getElementById('frameOffsetY');
  const offsetValue = document.getElementById('frameOffsetYValue');
  const swatches = document.querySelectorAll('[data-frame-swatch]');
  if (!colorInput && !offsetInput) return false;

  const markActiveSwatch = () => {
    const current = String(state.frameColor || '#ffffff').toLowerCase();
    swatches.forEach((swatch) => {
      const value = String(swatch.getAttribute('data-frame-swatch') || '').toLowerCase();
      swatch.classList.toggle('is-active', value === current);
    });
  };

  const applyColor = (value) => {
    state.frameColor = String(value || '#ffffff').toLowerCase();
    if (colorInput) colorInput.value = state.frameColor;
    markActiveSwatch();
    if (typeof onChange === 'function') onChange();
  };

  if (colorInput) {
    colorInput.value = state.frameColor || '#ffffff';
    // 'input' rather than 'change': the native picker streams as the user drags, and waiting for
    // it to close means the preview only catches up after the choice is already made.
    colorInput.addEventListener('input', () => applyColor(colorInput.value));
  }

  swatches.forEach((swatch) => {
    swatch.addEventListener('click', (event) => {
      event.preventDefault();
      applyColor(swatch.getAttribute('data-frame-swatch'));
    });
  });

  if (offsetInput) {
    offsetInput.value = String(state.frameOffsetY || 0);
    offsetInput.addEventListener('input', () => {
      const value = Number(offsetInput.value);
      state.frameOffsetY = Number.isFinite(value) ? value : 0;
      if (offsetValue) offsetValue.textContent = String(state.frameOffsetY);
      if (typeof onChange === 'function') onChange();
    });
  }

  markActiveSwatch();
  return true;
};
