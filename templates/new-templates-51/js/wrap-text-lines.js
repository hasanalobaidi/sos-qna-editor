function wrapTextLines(ctx, text, maxWidth) {
  const lines = [];
  String(text || '').split(/\n/).forEach(paragraph => {
    const words = paragraph.trim().split(/\s+/).filter(Boolean);
    let line = '';
    words.forEach(word => {
      const test = line ? `${line} ${word}` : word;
      if (line && ctx.measureText(test).width > maxWidth) {
        lines.push(line);
        line = word;
      } else {
        line = test;
      }
    });
    if (line) lines.push(line);
  });
  return lines;
}

if (typeof window !== 'undefined') {
  window.wrapTextLines = wrapTextLines;
}
