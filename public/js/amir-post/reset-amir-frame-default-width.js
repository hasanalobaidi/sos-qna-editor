window.QNA = window.QNA || {};

// v3.14.56 — «عرض الإطار الافتراضي» starts OFF for every new picture and on a template switch:
// the choice belongs to the picture it was made for.
window.QNA.resetAmirFrameDefaultWidth = function resetAmirFrameDefaultWidth(state) {
  if (!state) return;
  state.amirFrameDefaultWidth = false;
  const input = document.getElementById('amirFrameDefaultWidth');
  if (input) input.checked = false;
};
