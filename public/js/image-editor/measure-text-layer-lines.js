import { toWesternDigits } from './to-western-digits.js';
import { detectTextDirection } from './detect-text-direction.js';
import { resolveFontVerticalMetrics } from './resolve-font-vertical-metrics.js'; // v3.14.96 same on Mac and PC

// Works out where every line of a text layer LANDS, without drawing any of it.
//
// This is the layout half of drawTextLayerToCanvas, lifted out whole so two callers can share
// one answer. The drawer now asks this where the lines go and only fills them; nothing computes
// a line position twice. That matters more here than anywhere else in the project - canvas has
// no layout engine, so wrapping, half-leading, direction and justification are all computed by
// hand, and a second copy of that arithmetic drifting from the first is precisely how a preview
// and an export stop agreeing.
//
// The second caller is the anchored-mark resolver: a quotation mark that has to sit at the
// START of the first line and the END of the last one cannot know where those are until the
// text has been wrapped and shrunk, and it is drawn BEFORE the text in z-order, so it cannot
// find out by watching the text being drawn.
//
// Returns positions in CANVAS units, already scaled, and ignores layer.rotate: the caller
// applies that transform around the layer's centre and anything anchored to the text must be
// rotated with it rather than positioned inside it.
export function measureTextLayerLines(ctx, layer, scaleFactor = 1) {
  const raw = toWesternDigits(layer.text || '');
  const size = (layer.fontSize || 40) * scaleFactor;
  const boxWidth = (layer.boxWidth || layer.width || 400) * scaleFactor;
  const lineHeight = size * (layer.lineHeight || 1.4);
  const dir = layer.direction === 'auto' ? detectTextDirection(raw) : layer.direction;
  const text = layer.textTransform === 'uppercase' ? raw.toUpperCase() : raw;

  const empty = {
    lines: [], dir, size, lineHeight, boxWidth,
    innerWidth: Math.max(1, boxWidth - 4 * scaleFactor * 2),
    startX: layer.x * scaleFactor + 4 * scaleFactor,
    ascent: size * 0.8, descent: size * 0.2, halfLeading: 0
  };
  if (!raw.trim()) return empty;

  ctx.save();
  ctx.font = `${size}px '${layer.fontFamily || 'DINNextArabic-Bold'}'`;
  ctx.direction = dir;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  if ('letterSpacing' in ctx) ctx.letterSpacing = `${(layer.letterSpacing || 0) * scaleFactor}px`;

  // The .text-inner box carries 2px/4px padding in the preview; matching it here is what keeps
  // the PNG's lines on the same pixels as the screen's.
  const padX = 4 * scaleFactor;
  const padY = 2 * scaleFactor;
  const innerWidth = Math.max(1, boxWidth - padX * 2);
  // A first-line indent narrows line one only. It is what makes room for a quotation mark
  // anchored to the START of the text: without it the mark either overlaps the first words or
  // hangs outside the box, which is why the design carried six typed spaces instead.
  const firstLineIndent = (layer.firstLineIndent || 0) * scaleFactor;
  const firstLineWidth = Math.max(1, innerWidth - firstLineIndent);
  const wrap = (typeof window !== 'undefined' && window.wrapTextLines) || null;
  const wrapped = wrap ? wrap(ctx, text, innerWidth, firstLineWidth) : text.split('\n');

  const startX = layer.x * scaleFactor + padX;

  // HALF-LEADING, the way CSS computes it: the content area is the FONT's ascent + descent, not
  // font-size, so the leading has to be derived from the real metrics or every line sits a few
  // pixels off. See the long note in draw-text-layer-to-canvas.js.
  const metrics = ctx.measureText('Hg');
  // v3.14.96: DIN Next uses its file's own numbers, so a PC places the line exactly where the Mac does.
  const { ascent, descent } = resolveFontVerticalMetrics(layer.fontFamily || 'DINNextArabic-Bold', size, metrics);
  const halfLeading = (lineHeight - (ascent + descent)) / 2;

  let cursorY = layer.y * scaleFactor + padY
    + (layer.spaceBefore || 0) * scaleFactor + halfLeading + ascent;

  const lines = wrapped.map((line, index) => {
    const isLast = index === wrapped.length - 1;
    let out = line;
    let extraGap = 0;

    if (layer.align === 'justify' && !isLast) {
      if (dir === 'rtl' && window.justifyLineWithKashidas) {
        out = window.justifyLineWithKashidas(ctx, line, index === 0 ? firstLineWidth : innerWidth);
      } else if (window.justifyLineWithWordSpacing) {
        extraGap = window.justifyLineWithWordSpacing(ctx, line, index === 0 ? firstLineWidth : innerWidth);
      }
    }

    const width = ctx.measureText(out).width;
    // Line one is laid out inside the narrowed width, so an RTL line still ends flush with the
    // box's right edge minus the indent - the indent eats into the START of the line, which is
    // the right in Arabic and the left in Latin, exactly as CSS text-indent does.
    const lineBoxWidth = index === 0 ? firstLineWidth : innerWidth;
    const lineBoxStart = (index === 0 && dir !== 'rtl') ? startX + firstLineIndent : startX;
    let drawX = lineBoxStart;
    const align = layer.align === 'justify' ? 'start' : layer.align;
    if (align === 'left') drawX = lineBoxStart;
    else if (align === 'center') drawX = lineBoxStart + (lineBoxWidth - width) / 2;
    else if (align === 'end') drawX = lineBoxStart + (lineBoxWidth - width);
    else if (dir === 'rtl') drawX = lineBoxStart + (lineBoxWidth - width);

    const entry = { text: out, drawX, width, baselineY: cursorY, extraGap, isLast };
    cursorY += lineHeight;
    return entry;
  });

  ctx.restore();
  return { lines, dir, size, lineHeight, boxWidth, innerWidth, startX, ascent, descent, halfLeading };
}
