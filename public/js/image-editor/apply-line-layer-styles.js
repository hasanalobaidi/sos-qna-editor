// Draws the line in the PREVIEW, as an inline SVG inside the layer box.
//
// SVG rather than a thin rotated div, because caps and dashes are exactly the properties
// a line needs and SVG names them the same way canvas does — `stroke-linecap` and
// `stroke-dasharray` map one-to-one onto `lineCap` and `setLineDash`. That correspondence
// is what keeps the preview and the export honest: the two renderers express the same
// intent in the same vocabulary rather than approximating each other.
//
// The SVG is rebuilt rather than patched. It is four attributes on one element, and a
// rebuild cannot leave a stale attribute behind from a previous style.
export function applyLineLayerStyles(layer) {
  if (!layer || !layer.el) return;

  const w = Math.max(1, layer.width || 1);
  const h = Math.max(1, layer.height || 1);
  const thickness = Math.max(0.5, layer.lineThickness || 4);
  const dash = Math.max(0, layer.lineDash || 0);
  const gap = Math.max(0, layer.lineGap || 0);

  // A dash length with no gap would render as a solid line, which reads as "the dash
  // setting is broken". Falling back to the dash length gives an even dashed pattern.
  const dashArray = dash > 0 ? `${dash} ${gap > 0 ? gap : dash}` : 'none';

  // Inset by half the thickness so a thick line is not clipped by the layer's own box,
  // and so a round or square cap has room to render.
  const inset = thickness / 2;
  const midY = h / 2;

  layer.el.innerHTML =
    `<svg width="100%" height="100%" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" ` +
    `style="display:block;overflow:visible;pointer-events:none;">` +
      `<line x1="${inset}" y1="${midY}" x2="${w - inset}" y2="${midY}" ` +
      `stroke="${layer.lineColor || '#8a1538'}" stroke-width="${thickness}" ` +
      `stroke-linecap="${layer.lineCap || 'round'}" stroke-dasharray="${dashArray}" />` +
    `</svg>`;

  layer.el.style.opacity = String((layer.opacity ?? 100) / 100);
}
