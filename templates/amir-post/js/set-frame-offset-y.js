window.QNA = window.QNA || {};

// Moves the whole image frame up or down from its designed top of 174px.
//
// This is NOT the same as panning the picture inside the frame, which is what --image-y already
// does. This moves the frame itself, so the gap between the frame and the headline below it
// changes with it - which is the point: some pictures need the frame to sit higher or lower
// against the background artwork than the fixed 174px allows.
//
// Offsets, not absolute positions: the design's 174px stays the single source of truth in the
// stylesheet, and 0 always means "as designed" no matter what the template does later.
window.QNA.setFrameOffsetY = function setFrameOffsetY(offset) {
  const canvas = document.getElementById('canvas');
  if (!canvas) return;
  const value = Number(offset);
  window.QNA.currentFrameOffsetY = Number.isFinite(value) ? value : 0;
  canvas.style.setProperty('--frame-offset-y', `${window.QNA.currentFrameOffsetY}px`);
  if (typeof window.QNA.fitAmirHeadline === 'function') {
    window.QNA.fitAmirHeadline();
  }
};
