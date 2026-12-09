import { measureTextLayerLines } from '../image-editor/measure-text-layer-lines.js';
import { shrinkTextFieldsToBox } from './shrink-text-fields-to-box.js';

// Keeps a CLOSING quotation mark inside its text field's own box - the "protection area" on the
// side where the last line ends (the LEFT in Arabic, the RIGHT in Latin languages).
//
// WHY. applyAnchorFirstLineIndent reserves room for the OPENING mark on line one, but nothing
// reserves room for the CLOSING mark: resolveAnchoredMarkLayers simply puts it after the last
// line's last word. When that last line is full width, the mark hangs outside the box. Measured
// on «في حوار/تصريح لـ قنا 51 (صورة عرضية)» (statements-landscape-post, v3.14.02): a 4-line Arabic
// statement put the closing mark at x=27 on a 1080 canvas, against a box that starts at x=111 and
// a photo frame that starts at x=129; English reached x=1006 against a box ending at x=973.
//
// WHAT IT DOES. Only when the mark would cross the box edge, the field is laid out again in a
// narrower box - narrowed only as much as needed (4 px steps, v3.14.04), at most the mark's
// width + gap - taken off the side where the last line ends - and off
// BOTH sides when the text is centred, so the column stays centred under the photo. Every line
// then wraps shorter, so even a full last line leaves room for the mark inside the original box.
// The narrower text is shrunk again with the compositor's own shrink if it no longer fits the
// box height. Moving single words onto a new line was tried first and left orphan words
// («الشعوب» alone on the last line), so the whole column is narrowed instead.
//
// OPT-IN. Only a layer whose anchor says `edge: 'end'` AND `protectEnd: true` is handled, so every
// template without that flag gets its layers back untouched (byte-identical output).
//
// Runs AFTER shrinkTextFieldsToBox and BEFORE the marks are placed. Works on the drawn copy of the
// layers only: the editor's field value is never changed.
export function reserveAnchorEndMarkRoom(layers, scaleFactor = 1) {
  const guards = (layers || []).filter(layer => layer && layer.anchor && layer.anchor.field
    && layer.anchor.edge === 'end' && layer.anchor.protectEnd === true);
  if (!guards.length) return layers;

  const ctx = document.createElement('canvas').getContext('2d');

  // Is the closing mark inside the ORIGINAL box? The bounds are always the design's box, even
  // when the text itself is being laid out in a narrower one.
  const markFits = (textLayer, guard, bounds) => {
    const layout = measureTextLayerLines(ctx, textLayer, scaleFactor);
    if (!layout.lines.length) return true;
    const last = layout.lines[layout.lines.length - 1];
    const gap = (guard.anchor.gap == null ? 6 : Number(guard.anchor.gap)) * scaleFactor;
    const markWidth = (Number(guard.width) || 0) * scaleFactor;
    if (layout.dir === 'rtl') return last.drawX - gap - markWidth >= bounds.left * scaleFactor - 0.5;
    return last.drawX + last.width + gap + markWidth <= bounds.right * scaleFactor + 0.5;
  };

  return layers.map((layer) => {
    if (!layer || layer.type !== 'text' || !layer.fieldName) return layer;
    const guard = guards.find(g => g.anchor.field === layer.fieldName);
    if (!guard || !String(layer.text || '').trim()) return layer;
    const width = Number(layer.boxWidth || layer.width) || 0;
    const bounds = { left: layer.x, right: layer.x + width };
    if (markFits(layer, guard, bounds)) return layer;

    const room = (Number(guard.width) || 0) + (guard.anchor.gap == null ? 6 : Number(guard.anchor.gap));
    if (!(room > 0)) return layer;
    const centred = layer.align === 'center';
    const rtl = measureTextLayerLines(ctx, layer, scaleFactor).dir === 'rtl';

    // v3.14.04 (Hasan: «some cases we can increase the text width, reduce the protection area in
    // both sides»): the protection area grows in small steps and stops at the FIRST width where
    // the mark fits, so the text keeps as much width as it can. The full mark width + gap is
    // only the worst case.
    const step = 4;
    let last = layer;
    for (let inset = step; inset < room + step; inset += step) {
      const side = Math.min(inset, room);
      const narrowBy = centred ? side * 2 : side;
      if (width - narrowBy < width * 0.5) break;
      // RTL lines end on the LEFT, so the left edge moves in; LTR lines end on the RIGHT, so the
      // box keeps its x and only loses width. Centred text loses the same amount on both sides.
      const x = (centred || rtl) ? layer.x + side : layer.x;
      const narrowed = { ...layer, x, width: width - narrowBy, boxWidth: width - narrowBy };
      last = shrinkTextFieldsToBox([narrowed], scaleFactor)[0];
      if (markFits(last, guard, bounds)) return last;
    }
    return last;
  });
}
