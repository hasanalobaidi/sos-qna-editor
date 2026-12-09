// Wraps and kashida-justifies a text layer, returning the lines the PREVIEW should show.
//
// WHY THE PREVIEW NEEDS THIS AT ALL: the export already justifies Arabic with kashida - the
// tatweel that stretches a letter's join - while the preview was left to CSS `text-align:
// justify`, which has only one tool: pulling the WORD SPACES apart. So the screen showed ragged
// gaps between words while the PNG showed properly extended letters. The editor was correcting a
// problem that only existed on screen.
//
// MEASURED WITH A CANVAS, deliberately, using the same helpers the export uses - window.wrapTextLines
// and window.justifyLineWithKashidas, both already loaded on this page. Measuring in the DOM
// instead would be a second implementation of Arabic line breaking, and the two would disagree
// exactly where it matters.
//
// The measuring context is created once and reused: making a canvas per keystroke is wasteful,
// and the font is set on every call anyway.
let measuringContext = null;

export function buildKashidaJustifiedLines(layer, text) {
  const raw = String(text == null ? '' : text);
  if (!raw.trim()) return null;
  if (typeof window === 'undefined' || !window.wrapTextLines || !window.justifyLineWithKashidas) return null;

  if (!measuringContext) {
    measuringContext = document.createElement('canvas').getContext('2d');
  }
  const ctx = measuringContext;
  const size = Number(layer.fontSize) || 40;
  ctx.font = `${size}px '${layer.fontFamily || 'DINNextArabic-Bold'}'`;
  if ('letterSpacing' in ctx) ctx.letterSpacing = `${Number(layer.letterSpacing) || 0}px`;

  // The same 4px horizontal padding the preview box carries and the export subtracts, so the
  // usable width is the one both sides actually lay out into.
  const boxWidth = Number(layer.boxWidth || layer.width || 400);
  const innerWidth = Math.max(1, boxWidth - 8);

  const lines = window.wrapTextLines(ctx, raw, innerWidth);
  if (!lines || !lines.length) return null;

  // THE LAST LINE IS NEVER JUSTIFIED - it is left short and aligned to the start, which in
  // Arabic is the right. Stretching it would pull three words across the full width, which is
  // the single most obvious sign of a badly set Arabic paragraph.
  return lines.map((line, index) => (
    index === lines.length - 1 ? line : window.justifyLineWithKashidas(ctx, line, innerWidth)
  ));
}
