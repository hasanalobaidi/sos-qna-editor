import { toWesternDigits } from './to-western-digits.js';
import { measureTextLayerLines } from './measure-text-layer-lines.js';
import { drawTextLineDigitColor } from './draw-text-line-digit-color.js'; // v3.14.98

// Draws a text layer onto the export canvas.
//
// The preview is HTML, where the browser lays text out for free. Canvas has no
// layout engine — fillText draws one line at one point — so wrapping, leading,
// alignment, direction and justification all have to be computed here, and must
// agree with what CSS did in the preview or the PNG will not match the screen.
//
// THE LAYOUT ITSELF NOW LIVES IN measure-text-layer-lines.js. This function decides how a line
// looks; that one decides where it goes. They were one function until a quotation mark had to be
// placed at the start and end of a text field: a mark is drawn BEFORE the text in z-order, so it
// cannot learn the text's position by watching it being drawn, and the only alternative to
// sharing the layout was a second copy of it. Two copies of this arithmetic drifting apart is
// exactly how a preview and an export stop agreeing, which is the bug class this whole pipeline
// exists to prevent.
//
// The wrapping and justification helpers are the SAME ones the post editor uses
// (loaded as classic scripts on the page): Arabic is justified by inserting
// kashida, Latin by widening word gaps. Forking that logic would have meant two
// implementations of the hardest part of Arabic typesetting drifting apart.
export function drawTextLayerToCanvas(ctx, layer, scaleFactor = 1) {
  // Also converted here, not only where it is typed: a design archived before this existed, or
  // text set by any future path, still exports the digits the agency publishes with. The export
  // is the last place it can be got right, so it is the one place worth being certain.
  const raw = toWesternDigits(layer.text || '');
  if (!raw.trim()) return;

  const size = (layer.fontSize || 40) * scaleFactor;
  const layout = measureTextLayerLines(ctx, layer, scaleFactor);

  ctx.save();
  ctx.globalAlpha = (layer.opacity ?? 100) / 100;
  ctx.font = `${size}px '${layer.fontFamily || 'DINNextArabic-Bold'}'`;
  ctx.fillStyle = layer.color || '#111111';
  // Positioned by the BASELINE. Matching CSS means putting the baseline where CSS puts
  // it, and textBaseline 'top' cannot express that - see the half-leading note in the measurer.
  ctx.textBaseline = 'alphabetic';
  ctx.direction = layout.dir;
  // Anchor every line by its LEFT edge, whatever the direction. ctx.direction
  // alone makes fillText treat x as the line's START — the RIGHT edge in RTL — so
  // the manual positioning below would shift every Arabic line left by its own
  // width and push it off the canvas. Direction still drives bidi ordering and
  // shaping; only the anchor point is pinned.
  ctx.textAlign = 'left';
  // letterSpacing is honoured by current Chrome/Edge and ignored elsewhere; the
  // layout was measured AFTER setting it, so spacing is accounted for either way.
  if ('letterSpacing' in ctx) ctx.letterSpacing = `${(layer.letterSpacing || 0) * scaleFactor}px`;

  // Rotation is applied about the layer's centre, matching the preview transform. The measured
  // positions are in UNROTATED space, exactly as they were when this function computed them
  // itself, so the transform still lands them correctly.
  const x = layer.x * scaleFactor;
  const y = layer.y * scaleFactor;
  const w = (layer.width || layout.boxWidth) * scaleFactor;
  const h = (layer.height || 0) * scaleFactor;
  if (layer.rotate) {
    ctx.translate(x + w / 2, y + h / 2);
    ctx.rotate((layer.rotate * Math.PI) / 180);
    ctx.translate(-(x + w / 2), -(y + h / 2));
  }

  if (layer.shadowBlur) {
    ctx.shadowBlur = layer.shadowBlur * scaleFactor;
    ctx.shadowColor = layer.shadowColor || '#000000';
    ctx.shadowOffsetX = (layer.shadowX || 0) * scaleFactor;
    ctx.shadowOffsetY = (layer.shadowY || 0) * scaleFactor;
  }

  for (const line of layout.lines) {
    if (line.extraGap > 0) {
      // Word-spacing justification: draw word by word so the extra gap lands
      // between words rather than being baked into a single measured string.
      const words = line.text.split(/\s+/).filter(Boolean);
      const spaceWidth = ctx.measureText(' ').width + line.extraGap;
      let wx = layout.startX;
      for (const word of words) {
        ctx.fillText(word, wx, line.baselineY);
        wx += ctx.measureText(word).width + spaceWidth;
      }
    } else {
      ctx.fillText(line.text, line.drawX, line.baselineY);
      if (layer.digitColor) drawTextLineDigitColor(ctx, line, layer, size, layout.dir, layer.digitColor); // v3.14.98
    }

    if (layer.underline) {
      const thickness = Math.max(1, size * 0.05);
      ctx.fillRect(line.drawX, line.baselineY + size * 1.02, line.width, thickness);
    }
  }

  ctx.restore();
}
