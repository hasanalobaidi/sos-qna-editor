import { measureTextLayerLines } from '../image-editor/measure-text-layer-lines.js';

// Moves a decoration layer to the START or the END of a text field's real, wrapped text.
//
// WHY THIS HAS TO EXIST. A quotation mark drawn as its own layer sits wherever it was dropped in
// Design Studio. The text it brackets is a field: its words change with every post, so it wraps
// onto a different number of lines and its last line ends in a different place. The mark does
// not follow, so it is only ever correct for the sample text it was positioned against.
//
// The «في حوار/تصريح لـ قنا» design shows the problem in its own source: the quote layer's text
// is not «نص التصريح ..» but «      نص التصريح ..», six spaces typed in to push the first word
// clear of the opening mark. That nudge holds for one wording at one size and nothing else.
//
// Measured against the real quote box: with the closing mark pinned at its design position, a
// one-sentence statement ends BELOW it and a two-sentence one ends below it again - so the mark
// that should close the quote lands in the middle of it instead.
//
// Layers opt in through an `anchor` block, so a design with no anchors renders exactly as before:
//
//   anchor: {
//     field:   'quote',   // fieldName of the text layer to follow
//     edge:    'start',   // 'start' = before the first line, 'end' = after the last line
//     gap:     6,         // workspace px between mark and text (default 6)
//     offsetY: 0          // workspace px nudge, + is down (default 0)
//   }
//
// "Before" and "after" are resolved through the text's OWN direction, so an Arabic quote puts
// the opening mark on the right and the closing mark on the left, and a Latin one is mirrored,
// without the design having to know which it is.
//
// Returns a new array; the input layers are not mutated. Positions are written back in WORKSPACE
// units because that is what every layer stores and what the renderer scales from.
export function resolveAnchoredMarkLayers(layers, scaleFactor = 1) {
  const anchored = layers.filter(layer => layer && layer.anchor && layer.anchor.field);
  if (!anchored.length) return layers;

  const measureCanvas = document.createElement('canvas');
  const ctx = measureCanvas.getContext('2d');

  // Measured once per text field, not once per mark: the opening and closing marks of the same
  // quote must agree about where its lines are, and measuring twice invites them not to.
  const layouts = new Map();
  const layoutFor = (fieldName) => {
    if (layouts.has(fieldName)) return layouts.get(fieldName);
    const target = layers.find(l => l.type === 'text' && l.fieldName === fieldName);
    const layout = target ? measureTextLayerLines(ctx, target, scaleFactor) : null;
    layouts.set(fieldName, layout);
    return layout;
  };

  return layers.map((layer) => {
    if (!layer || !layer.anchor || !layer.anchor.field) return layer;
    const layout = layoutFor(layer.anchor.field);
    // No such field, or the editor has not written anything into it yet. Leaving the mark where
    // the design put it would float it against nothing, so it is dropped for this render - a
    // blank quote should look blank, which is the same rule the compositor applies to fields.
    if (!layout || !layout.lines.length) return { ...layer, hidden: true };

    const edge = layer.anchor.edge === 'end' ? 'end' : 'start';
    const line = edge === 'end' ? layout.lines[layout.lines.length - 1] : layout.lines[0];
    const gap = (layer.anchor.gap == null ? 6 : Number(layer.anchor.gap)) * scaleFactor;
    const markWidth = (layer.width || 0) * scaleFactor;
    const markHeight = (layer.height || 0) * scaleFactor;

    // Which side of the line is its beginning depends on the direction of the text itself.
    const rtl = layout.dir === 'rtl';
    const lineStartX = rtl ? line.drawX + line.width : line.drawX;
    const lineEndX = rtl ? line.drawX : line.drawX + line.width;

    let markX;
    if (edge === 'start') {
      markX = rtl ? lineStartX + gap : lineStartX - gap - markWidth;
    } else {
      markX = rtl ? lineEndX - gap - markWidth : lineEndX + gap;
    }

    // Vertically centred on the line's CONTENT AREA - the band from the ascent above the
    // baseline to the descent below it - rather than on the line box, which includes the
    // leading and would sit the mark low on a generously spaced quote.
    const contentMiddle = line.baselineY - (layout.ascent - layout.descent) / 2;
    const markY = Number.isFinite(layer.anchor.baselineOffsetY)
      ? line.baselineY + layer.anchor.baselineOffsetY * scaleFactor
      : contentMiddle - markHeight / 2 + (Number(layer.anchor.offsetY) || 0) * scaleFactor;

    return { ...layer, x: markX / scaleFactor, y: markY / scaleFactor };
  }).filter(layer => !layer.hidden);
}
