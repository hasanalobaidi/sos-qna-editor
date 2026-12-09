window.QNA = window.QNA || {};

// Calculates canvas headline position and reduced font size for amir-post during client-side export.
// Ensures client canvas export matches the DOM layout protection area and auto-shrink behavior.
window.QNA.calculateAmirCanvasHeadlineLayout = function calculateAmirCanvasHeadlineLayout(ctx, item, frame, baseFontSize, wrapWidth, paragraphs, wrapTextLines) {
  const frameOffsetY = Number(item.frameOffsetY) || 0;
  const rawGap = parseFloat(item.textGap) || 28;
  const safeGap = Math.max(20, rawGap);
  const lowerLimit = 1240;

  // Frame bottom includes frameOffsetY
  const frameBottom = frame.top + frame.height;
  const headlineTop = frameBottom + safeGap;
  const availableHeight = Math.max(60, lowerLimit - headlineTop);

  let fontSize = baseFontSize;
  const minFontSize = 24;
  const step = 0.5;

  if (typeof wrapTextLines === 'function') {
    while (fontSize > minFontSize) {
      ctx.save();
      ctx.font = `300 ${fontSize}px DINNextArabic-Regular`;
      const lineHeight = fontSize * 1.6;
      let totalLines = 0;
      for (let i = 0; i < paragraphs.length; i++) {
        const pLines = wrapTextLines(ctx, paragraphs[i].trim(), wrapWidth);
        totalLines += pLines.length;
      }
      const totalHeight = totalLines * lineHeight;
      ctx.restore();

      if (totalHeight <= availableHeight) {
        break;
      }
      fontSize -= step;
    }
  }

  if (fontSize < minFontSize) fontSize = minFontSize;

  return {
    top: headlineTop,
    fontSize,
    availableHeight
  };
};
