// Pure packing: search the highest usable row first, then centre/right/left on that row.
function findBuilderObjectSpace(spec, occupied = []) {
  if (!spec || !(spec.width > 0) || !(spec.height > 0)) return null;
  const scale = Math.min(1, 880 / spec.width, 340 / spec.height);
  const width = spec.width * scale, height = spec.height * scale;
  const left = 40, right = 1040, top = 150, bottom = 1260, gap = 12;
  const xs = [...new Set([(1080 - width) / 2, right - width, left, ...occupied.flatMap((b) => [b.x - width - gap, b.x + b.width + gap])])].filter((x) => x >= left && x + width <= right);
  const ys = [...new Set([top, ...occupied.map((b) => b.y + b.height + gap)])].filter((y) => y >= top && y + height <= bottom).sort((a,b) => a-b);
  for (const y of ys) for (const x of xs) {
    if (!occupied.some((b) => x < b.x + b.width + gap && x + width + gap > b.x && y < b.y + b.height + gap && y + height + gap > b.y)) return {x, y, scale};
  }
  return null;
}
if (typeof window !== 'undefined') { window.QNA ||= {}; window.QNA.findBuilderObjectSpace = findBuilderObjectSpace; }
if (typeof module !== 'undefined' && module.exports) module.exports = findBuilderObjectSpace;
