// Where the image sits INSIDE its frame, in frame-local coordinates.
//
// THE most important function in the frame tool: the DOM preview and the canvas exporter
// both call it, so they cannot compute the placement differently. Every export bug in
// this editor has come from two renderers doing the same maths in two places — text
// dropped in v2.40, text mispositioned in v2.72.3. One function, two callers.
//
// Returns { x, y, w, h } relative to the frame's top-left, before any border.
//
//   cover   — fill the frame, cropping the overflow (the usual choice for a photo)
//   contain — fit entirely inside, leaving empty space
//   stretch — ignore the aspect ratio and fill exactly
//
// zoom multiplies whatever the fit produced, and the offsets nudge it, so an editor can
// choose which part of a photo the frame shows.
export function getFrameImageRect(layer, naturalWidth, naturalHeight) {
  const fw = Math.max(1, layer.width || 1);
  const fh = Math.max(1, layer.height || 1);
  const nw = Math.max(1, naturalWidth || 1);
  const nh = Math.max(1, naturalHeight || 1);

  const mode = layer.fitMode || 'cover';
  const zoom = Math.max(10, layer.imgZoom ?? 100) / 100;

  let w;
  let h;
  if (mode === 'stretch') {
    w = fw;
    h = fh;
  } else {
    // cover takes the LARGER ratio so no gap is left; contain takes the smaller so
    // nothing is cropped.
    const rx = fw / nw;
    const ry = fh / nh;
    const scale = mode === 'contain' ? Math.min(rx, ry) : Math.max(rx, ry);
    w = nw * scale;
    h = nh * scale;
  }

  w *= zoom;
  h *= zoom;

  // Centred, then nudged. Centring first means zoom pulls toward the middle rather than
  // dragging the image out of the frame from a corner.
  let offsetX = layer.imgOffsetX || 0;
  let offsetY = layer.imgOffsetY || 0;

  if (layer.panX != null) {
    const maxOverflowX = Math.max(0, (w - fw) / 2);
    const nx = (parseFloat(layer.panX) - 50) / 50;
    offsetX += -nx * maxOverflowX;
  }

  if (layer.panY != null) {
    const maxOverflowY = Math.max(0, (h - fh) / 2);
    const ny = (parseFloat(layer.panY) || 0) / 100;
    offsetY += -ny * maxOverflowY;
  }

  const x = (fw - w) / 2 + offsetX;
  const y = (fh - h) / 2 + offsetY;

  return { x, y, w, h };
}
