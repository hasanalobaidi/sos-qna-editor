// Greedy line wrapping against a measured font.
//
// `firstLineWidth` is optional and defaults to maxWidth, so every existing caller behaves
// exactly as before. It exists for a first-line indent: a quotation mark anchored to the START
// of a quote has to occupy real space on line one, and the text has to wrap around it rather
// than under it. Taking a second width here keeps ONE wrapping implementation - a separate
// indent-aware copy would be a second answer to "where does this line break", and two answers
// drifting apart is how a preview and an export stop matching.
function wrapTextLines(ctx, text, maxWidth, firstLineWidth) {
  const lines = [];
  const firstWidth = firstLineWidth == null ? maxWidth : firstLineWidth;
  String(text || '').split(/\n/).forEach(paragraph => {
    const words = paragraph.trim().split(/\s+/).filter(Boolean);
    let line = '';
    words.forEach(word => {
      const test = line ? `${line} ${word}` : word;
      // Only the very first line of the whole block is indented, matching CSS text-indent:
      // a paragraph break does not re-indent, and neither does a wrapped continuation.
      const limit = lines.length === 0 ? firstWidth : maxWidth;
      if (line && ctx.measureText(test).width > limit) {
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
