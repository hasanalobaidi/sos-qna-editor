window.QNA = window.QNA || {};

// The colour of the image frame — the 4px border around the picture, and the plate behind it.
//
// It was hard-coded white in two places, the border and the backing, which have to stay the same
// colour or the frame gains a visible inner edge. One custom property now drives both.
//
// An empty or unrecognised value falls back to white rather than clearing the property, so a
// post can never end up with an invisible frame because a colour failed to parse.
window.QNA.setFrameColor = function setFrameColor(color) {
  const canvas = document.getElementById('canvas');
  if (!canvas) return;
  const value = String(color == null ? '' : color).trim();
  const safe = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(value) ? value : '#ffffff';
  canvas.style.setProperty('--frame-color', safe);
};
