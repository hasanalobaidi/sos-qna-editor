// Latin counterpart to justifyLineWithKashidas.
//
// The Arabic justifier stretches a line by inserting tatweel (kashida)
// characters between joinable letters. That is meaningless in Latin script - it
// would print literal "ـ" marks through English words - so English lines are
// stretched by widening the gaps between words instead.
//
// The kashida function returns a rewritten string; this one returns a
// word-spacing value in pixels, because the text itself must not change. The
// caller applies it as style.wordSpacing. Returning 0 means "leave the line
// alone", which is the correct result for a single-word line or a line that is
// already at or beyond the target width.
//
// Each line is rendered in its own nowrap div, so CSS text-align: justify
// cannot do this for us - the browser only justifies lines it broke itself.
function justifyLineWithWordSpacing(ctx, line, maxWidth) {
  const text = String(line || '').trim();
  const words = text.split(/\s+/).filter(Boolean);
  if (words.length <= 1) return 0;

  const naturalWidth = ctx.measureText(text).width;
  if (naturalWidth >= maxWidth) return 0;

  const gaps = words.length - 1;
  const extraPerGap = (maxWidth - naturalWidth) / gaps;

  // A gap stretched past roughly one space-width per gap reads as broken
  // spacing rather than justified text (the classic "rivers" problem on a
  // short last-but-one line). Beyond that cap the line is left ragged, which
  // looks far better than a line of isolated words.
  const spaceWidth = ctx.measureText(' ').width || 0;
  const maxExtraPerGap = spaceWidth * 3;

  return Math.max(0, Math.min(extraPerGap, maxExtraPerGap));
}

if (typeof window !== 'undefined') {
  window.justifyLineWithWordSpacing = justifyLineWithWordSpacing;
  window.QNA = window.QNA || {};
  window.QNA.justifyLineWithWordSpacing = justifyLineWithWordSpacing;
}
