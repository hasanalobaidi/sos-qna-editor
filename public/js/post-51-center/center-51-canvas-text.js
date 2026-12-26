window.QNA = window.QNA || {};

// v3.14.277 (Hasan, 2026-12-26) — the backup export draws the 51 texts on a canvas. This gives the y of the first line
// that puts the real letters in the middle of their background, like center-51-texts.js does in the template.
// Set ctx.font and ctx.textBaseline first; the answer fits that baseline.
window.QNA.center51CanvasText = function center51CanvasText(ctx, lines, lineHeight, boxTop, boxHeight) {
  let top = Infinity;
  let bottom = -Infinity;
  lines.forEach((line, index) => {
    if (!String(line).trim()) return;
    const m = ctx.measureText(line);
    top = Math.min(top, index * lineHeight - m.actualBoundingBoxAscent);
    bottom = Math.max(bottom, index * lineHeight + m.actualBoundingBoxDescent);
  });
  if (!Number.isFinite(top) || !Number.isFinite(bottom)) return boxTop;
  return boxTop + boxHeight / 2 - (top + bottom) / 2;
};
