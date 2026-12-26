function drawJustifiedTextLine(ctx, line, x, y, wrapWidth, isRTL = true) {
  const words = line.trim().split(/\s+/).filter(Boolean);
  if (words.length <= 1) {
    ctx.fillText(line, x, y);
    return;
  }
  const wordWidths = words.map(w => ctx.measureText(w).width);
  const totalWordWidth = wordWidths.reduce((a, b) => a + b, 0);
  const gapWidth = (wrapWidth - totalWordWidth) / (words.length - 1);
  
  const originalAlign = ctx.textAlign;
  let currentX = x;
  if (isRTL) {
    ctx.textAlign = 'right';
    words.forEach((word, idx) => {
      ctx.fillText(word, currentX, y);
      currentX -= wordWidths[idx] + gapWidth;
    });
  } else {
    ctx.textAlign = 'left';
    words.forEach((word, idx) => {
      ctx.fillText(word, currentX, y);
      currentX += wordWidths[idx] + gapWidth;
    });
  }
  ctx.textAlign = originalAlign;
}
