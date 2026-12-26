window.QNA = window.QNA || {};

// Removes leftover spots: keeps only the largest connected shape of the mask (the person) and clears
// every separate blob (a flag corner, a chair edge). Soft edge values inside the kept shape are untouched.
window.QNA.keepLargestMaskRegion = function keepLargestMaskRegion(mask, width, height) {
  const labels = new Int32Array(width * height);
  const stack = new Int32Array(width * height);
  let best = 0, bestSize = 0, label = 0;
  for (let start = 0; start < mask.length; start++) {
    if (labels[start] || mask[start] < 128) continue;
    label++; let top = 0, size = 0; stack[top++] = start; labels[start] = label;
    while (top) {
      const p = stack[--top]; size++;
      const x = p % width;
      if (x > 0 && !labels[p - 1] && mask[p - 1] >= 128) { labels[p - 1] = label; stack[top++] = p - 1; }
      if (x < width - 1 && !labels[p + 1] && mask[p + 1] >= 128) { labels[p + 1] = label; stack[top++] = p + 1; }
      if (p >= width && !labels[p - width] && mask[p - width] >= 128) { labels[p - width] = label; stack[top++] = p - width; }
      if (p + width < mask.length && !labels[p + width] && mask[p + width] >= 128) { labels[p + width] = label; stack[top++] = p + width; }
    }
    if (size > bestSize) { bestSize = size; best = label; }
  }
  const cleaned = new Uint8ClampedArray(mask.length);
  if (!best) return cleaned;
  // Pixels below the threshold keep their soft value only when they touch the kept shape (anti-aliased edge).
  for (let p = 0; p < mask.length; p++) {
    if (labels[p] === best) { cleaned[p] = mask[p]; continue; }
    if (labels[p] || mask[p] === 0) continue;
    const x = p % width;
    if ((x > 0 && labels[p - 1] === best) || (x < width - 1 && labels[p + 1] === best) ||
        (p >= width && labels[p - width] === best) || (p + width < mask.length && labels[p + width] === best)) cleaned[p] = mask[p];
  }
  return cleaned;
};
