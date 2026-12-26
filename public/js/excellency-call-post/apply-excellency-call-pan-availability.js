// Enables only the pan slider whose axis is actually cropped.
//
// With object-fit: cover the image fills the 366x435 window and ONE axis overflows:
//   image wider than the frame  -> the WIDTH is cropped  -> تحريك الصورة أفقياً is active
//   image taller than the frame -> the HEIGHT is cropped -> تحريك الصورة عمودياً is active
// At scale > 100% both axes overflow, so both become active. In إظهار الصورة كاملة
// (contain) nothing is cropped, so neither can move.
//
// A slider with nothing to move is disabled and dimmed rather than left live and inert.
window.QNA = window.QNA || {};
window.QNA.applyExcellencyCallPanAvailability = function(state) {
  if (!state) return;
  const FRAME_ASPECT = 366 / 435;

  const xWrap = document.querySelector('.preview-slider-x-container');
  const yWrap = document.querySelector('.preview-slider-y-container');
  const xInput = document.getElementById('imageX');
  const yInput = document.getElementById('imageY');

  let panX = false;
  let panY = false;

  const zoomed = (parseFloat(state.picScale) || 100) > 100;
  const contain = state.exImageFit === 'contain';
  const w = Number(state.imageWidth) || 0;
  const h = Number(state.imageHeight) || 0;

  if (state.imageUrl && !contain) {
    panY = true;
    if (w > 0 && h > 0) {
      const imageAspect = w / h;
      // A small tolerance: an aspect within ~0.5% of the frame crops nothing worth panning
      if (imageAspect > FRAME_ASPECT * 1.005) panX = true;
    }
    if (zoomed) { panX = true; }
  }

  const apply = function(wrap, input, enabled) {
    if (input) input.disabled = !enabled;
    if (wrap) {
      wrap.style.opacity = enabled ? '' : '0.35';
      wrap.style.pointerEvents = enabled ? '' : 'none';
    }
  };
  apply(xWrap, xInput, panX);
  apply(yWrap, yInput, panY);
};
