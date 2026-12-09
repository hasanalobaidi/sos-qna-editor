import { getLayerCornerRadii } from './get-layer-corner-radii.js';
import { getFrameImageRect } from './get-frame-image-rect.js';
import { drawFeatheredLayerToCanvas } from './draw-feathered-layer-to-canvas.js';
import { getFrameGradientStops } from './get-frame-gradient-stops.js';

// Draws a frame layer onto the export canvas, WITH crop, feather and gradient.
//
// Two stages, deliberately:
//   1. paint the frame's own contents — background, the clipped picture, the border —
//      into an offscreen canvas the exact size the shared renderer expects;
//   2. hand that canvas to drawFeatheredLayerToCanvas as if it were an image.
//
// Stage 2 is the whole point. That function already owns crop, 4-side feather, radial
// gradient feather, colour filters, position and rotation, and it has been rendering
// image and shape layers correctly since v2.20. Re-implementing gradient masking here
// would be a second copy of the hardest part of the exporter, and the second copy is
// always the one that drifts — text dropped in v2.40, text mispositioned in v2.72.3.
// A canvas is a valid drawImage source, so the frame simply becomes its input.
//
// Because stage 2 owns position and rotation, stage 1 paints at 0,0 with no transform.
export function drawFrameLayerToCanvas(ctx, layer, image, scaleFactor = 1) {
  if (!layer) return;

  const fullW = Math.max(1, Math.round((layer.width || 1) * scaleFactor));
  const fullH = Math.max(1, Math.round((layer.height || 1) * scaleFactor));

  const off = document.createElement('canvas');
  off.width = fullW;
  off.height = fullH;
  const o = off.getContext('2d');

  const border = Math.max(0, (layer.borderWidth || 0) * scaleFactor);
  // Scaled to the export, then handed to roundRect as an array — the descriptor works in the
  // layer's own units, so the scale is applied here exactly as it is to every other dimension.
  const radius = getLayerCornerRadii(layer, layer.width, layer.height).map(r => r * scaleFactor);

  const path = new Path2D();
  if (radius.some(r => r > 0)) path.roundRect(0, 0, fullW, fullH, radius);
  else path.rect(0, 0, fullW, fullH);

  o.save();
  o.clip(path);

  if (image && layer.src) {
    // Border sits INSIDE the box, so the picture area is the box minus both borders —
    // identical to the preview, and computed by the SAME function it uses.
    const innerW = (layer.width || 1) - (layer.borderWidth || 0) * 2;
    const innerH = (layer.height || 1) - (layer.borderWidth || 0) * 2;
    const r = getFrameImageRect({ ...layer, width: innerW, height: innerH },
                                layer.naturalWidth || (image && (image.naturalWidth || image.width)),
                                layer.naturalHeight || (image && (image.naturalHeight || image.height)));
    o.drawImage(image, border + r.x * scaleFactor, border + r.y * scaleFactor,
                r.w * scaleFactor, r.h * scaleFactor);
  } else if (layer.bgColor) {
    // An EMPTY frame exports as its background only. The dashed "click to add an image"
    // prompt is editing chrome, like the centre guides, and must never reach the output.
    o.fillStyle = layer.bgColor;
    o.fill(path);
  }

  // Gradient overlay, from the SAME stops the preview uses. Painted inside the clip so it
  // follows the frame's shape, and before the border so the border stays crisp.
  //
  // CSS angles run clockwise from "to top"; canvas gradients are two points. Converting
  // here, once, is what lets both sides share one description of the gradient.
  const grad = getFrameGradientStops(layer);
  if (grad) {
    const rad = ((grad.angle - 90) * Math.PI) / 180;
    const cx = fullW / 2;
    const cy = fullH / 2;
    const half = (Math.abs(fullW * Math.cos(rad)) + Math.abs(fullH * Math.sin(rad))) / 2;
    const g = o.createLinearGradient(cx - Math.cos(rad) * half, cy - Math.sin(rad) * half,
                                     cx + Math.cos(rad) * half, cy + Math.sin(rad) * half);
    for (const s of grad.stops) g.addColorStop(Math.max(0, Math.min(1, s.at)), s.rgba);
    o.fillStyle = g;
    o.fill(path);
  }

  o.restore();

  if (border > 0) {
    // Stroke sits on the path centre, so inset by half to keep it inside the box.
    const inset = border / 2;
    const inner = new Path2D();
    // Per corner, since the radii differ now. A border drawn with one averaged radius would
    // trace a curve the fill does not follow — the same class of fault as the stroke path in
    // v2.76.1, where an outline and its own shape disagreed.
    const ir = radius.map(r => Math.max(0, r - inset));
    if (ir.some(r => r > 0)) inner.roundRect(inset, inset, fullW - border, fullH - border, ir);
    else inner.rect(inset, inset, fullW - border, fullH - border);
    o.strokeStyle = layer.borderColor || '#8a1538';
    o.lineWidth = border;
    o.stroke(inner);
  }

  drawFeatheredLayerToCanvas(ctx, layer, off, scaleFactor);
}
