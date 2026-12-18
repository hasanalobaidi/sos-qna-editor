// Draws a line layer onto the export canvas.
//
// Mirrors apply-line-layer-styles.js exactly — same inset, same mid-height, same cap and
// dash semantics — because SVG and canvas name these the same way. Where the two
// renderers must agree, expressing the intent in the same vocabulary is what stops them
// drifting; this is the fault that made text vanish from exports in v2.40 and sit too
// high in v2.72.3.
//
// Rotation is applied about the layer's centre, matching every other layer type.
export function drawLineLayerToCanvas(ctx, layer, scaleFactor = 1) {
  if (!layer) return;

  const x = (layer.x || 0) * scaleFactor;
  const y = (layer.y || 0) * scaleFactor;
  const w = Math.max(1, (layer.width || 1) * scaleFactor);
  const h = Math.max(1, (layer.height || 1) * scaleFactor);
  const thickness = Math.max(0.5, (layer.lineThickness || 4) * scaleFactor);

  ctx.save();
  ctx.globalAlpha = (layer.opacity ?? 100) / 100;

  if (layer.rotate) {
    ctx.translate(x + w / 2, y + h / 2);
    ctx.rotate((layer.rotate * Math.PI) / 180);
    ctx.translate(-(x + w / 2), -(y + h / 2));
  }

  const dash = Math.max(0, (layer.lineDash || 0) * scaleFactor);
  const gap = Math.max(0, (layer.lineGap || 0) * scaleFactor);
  // Same fallback as the preview: a dash with no gap would draw solid.
  ctx.setLineDash(dash > 0 ? [dash, gap > 0 ? gap : dash] : []);

  ctx.strokeStyle = layer.lineColor || '#8a1538';
  ctx.lineWidth = thickness;
  ctx.lineCap = layer.lineCap || 'round';

  const inset = thickness / 2;
  const midY = y + h / 2;

  ctx.beginPath();
  ctx.moveTo(x + inset, midY);
  ctx.lineTo(x + w - inset, midY);
  ctx.stroke();

  // setLineDash outlives the save/restore pair on some engines if left set on a shared
  // context, so it is cleared explicitly rather than relied upon.
  ctx.setLineDash([]);
  ctx.restore();
}
