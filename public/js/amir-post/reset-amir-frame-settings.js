window.QNA = window.QNA || {};

// Puts the frame back to how the template was designed: a white border at its designed top.
//
// Called on a new post and on a template switch. Without it, a maroon frame chosen for one post
// would silently carry into the next one - settings belong to a POST, not to the session.
window.QNA.resetAmirFrameSettings = function resetAmirFrameSettings(state) {
  if (!state) return;
  state.frameColor = '#ffffff';
  state.frameOffsetY = 0;
  const colorInput = document.getElementById('frameColor');
  const offsetInput = document.getElementById('frameOffsetY');
  const offsetValue = document.getElementById('frameOffsetYValue');
  if (colorInput) colorInput.value = '#ffffff';
  if (offsetInput) offsetInput.value = '0';
  if (offsetValue) offsetValue.textContent = '0';
};
