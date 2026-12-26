import { measureTextLayerLines } from '../image-editor/measure-text-layer-lines.js';

// Shrinks a generated template's text fields until they fit the boxes the design drew.
//
// WHY THIS WAS MISSING AND WHY IT MATTERS. The compositor draws every text layer at exactly the
// font size it was drawn with. That is right for a design, where the words never change, and
// wrong for a template, where they change with every post. Measured on the «في حوار/تصريح لـ
// قنا» design: the sample quote is one line, a one-sentence statement runs to four, and a
// two-sentence one reaches y=1346 on a 1350px canvas - off the bottom, past the footer, with no
// warning. The name field does the same to the job title underneath it.
//
// The eight built-in templates each solved this in their own fit-to-box function. Generated
// templates had nothing, so this is that step for all of them, once.
//
// ONLY FIELDS SHRINK. A fixed element keeps the design's text forever and therefore always fits;
// re-sizing it would let a template quietly redraw its own furniture.
//
// The box is the layer's drawn height, or `maxHeight` when the design wants to allow more room
// than the sample happened to need. The floor is `minFontSize`, or 45% of the drawn size - low
// enough to absorb a long statement, high enough that the result is still a headline rather than
// body copy. A field that cannot fit even at the floor is left at the floor: clipping is the
// design's business, and silently shrinking to nothing would be worse than visibly too long.
export function shrinkTextFieldsToBox(layers, scaleFactor = 1) {
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');

  return layers.map((layer) => {
    if (!layer || layer.type !== 'text' || !layer.fieldName) return layer;
    if (!String(layer.text || '').trim()) return layer;

    const boxHeight = Number(layer.maxHeight || layer.height || 0) * scaleFactor;
    if (!(boxHeight > 0)) return layer;

    const designSize = Number(layer.fontSize) || 40;
    const floor = Number(layer.minFontSize) > 0
      ? Number(layer.minFontSize)
      : Math.max(8, designSize * 0.45);

    // Compared as LINE BOXES against a box that is at least one line box tall.
    //
    // Both halves of that matter. Design Studio stores an auto-height text layer's height as the
    // text's INK - 14px at font size 12 - while a line BOX at line-height 1.4 is 16.8px. So a
    // single-line layer appears to overflow its own recorded height by its own leading, and the
    // footer's weekday was being shrunk from 27px to 20px for text that fitted perfectly.
    // Flooring the box at one line box says what the design meant: a box drawn around one line
    // holds one line.
    //
    // Line boxes rather than ink for the content, because that is what stacks: two lines occupy
    // two line heights whatever the glyphs in them happen to reach.
    const fits = (size) => {
      const layout = measureTextLayerLines(ctx, { ...layer, fontSize: size }, scaleFactor);
      if (!layout.lines.length) return true;
      return layout.lines.length * layout.lineHeight <= Math.max(boxHeight, layout.lineHeight);
    };

    if (fits(designSize)) return layer;

    // Half a workspace pixel at a time, downwards from the design size. Stepping rather than
    // solving because line COUNT changes in jumps: the height is not a smooth function of the
    // size, so a computed ratio overshoots or undershoots depending on where a word happens to
    // break. At these sizes this is a handful of measurements, not a search.
    let size = designSize;
    while (size > floor && !fits(size)) size -= 0.5;
    return { ...layer, fontSize: Math.max(size, floor) };
  });
}
