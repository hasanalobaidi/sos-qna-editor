window.QNA = window.QNA || {};

// Paints a round brush dab into the manual layer at image coordinates (cx, cy): value -1 erase, 1 restore.
window.QNA.paintCutoutBrush = function paintCutoutBrush(brush, width, height, cx, cy, radius, value) {
  const r2 = radius * radius;
  const x0 = Math.max(0, Math.floor(cx - radius)), x1 = Math.min(width - 1, Math.ceil(cx + radius));
  const y0 = Math.max(0, Math.floor(cy - radius)), y1 = Math.min(height - 1, Math.ceil(cy + radius));
  for (let y = y0; y <= y1; y++) {
    const dy = (y - cy) * (y - cy);
    for (let x = x0; x <= x1; x++) if ((x - cx) * (x - cx) + dy <= r2) brush[y * width + x] = value;
  }
};
