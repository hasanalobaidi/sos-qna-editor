// Reserves space on a text field's FIRST line for a mark anchored to its start.
//
// A quotation mark anchored to the start of a quote has to go somewhere, and the first line of
// an Arabic quote already ends flush against the right edge of its box. Without reserving room
// the mark either lands on top of the opening words or hangs outside the box entirely - measured
// on the «في حوار/تصريح لـ قنا» design, it sat at x=1017 against a box ending at x=1013.
//
// The design's own answer was to type SIX SPACES into the quote, which reserves the right amount
// of room for exactly one wording at one font size and the wrong amount for everything else.
// This computes it from the mark's real width instead, so it stays right when the text changes,
// when the font shrinks to fit, and when someone swaps the mark for a different one.
//
// Runs BEFORE the shrink, because the indent changes where line one breaks and therefore how
// many lines the field needs; and long before the marks are placed, which needs the final size.
//
// Only 'start' anchors indent. An 'end' anchor follows the last line's trailing edge, where
// there is normally slack already, and reserving room there would push the text off the line it
// belongs to.
export function applyAnchorFirstLineIndent(layers) {
  const indents = new Map();
  for (const layer of layers) {
    if (!layer || !layer.anchor || !layer.anchor.field) continue;
    if (layer.anchor.edge === 'end') continue;
    const gap = layer.anchor.gap == null ? 6 : Number(layer.anchor.gap);
    const width = Number(layer.width) || 0;
    if (!(width > 0)) continue;
    // Two marks anchored to one field's start would each need room; the widest wins rather than
    // the last one seen, so neither is overlapped.
    indents.set(layer.anchor.field, Math.max(indents.get(layer.anchor.field) || 0, width + gap));
  }
  if (!indents.size) return layers;

  return layers.map((layer) => {
    if (!layer || layer.type !== 'text' || !layer.fieldName) return layer;
    const indent = indents.get(layer.fieldName);
    if (!indent) return layer;
    // Added to whatever the design already set, rather than replacing it: a designer who wanted
    // a paragraph indent should keep it, with the mark's room on top.
    return { ...layer, firstLineIndent: (Number(layer.firstLineIndent) || 0) + indent };
  });
}
