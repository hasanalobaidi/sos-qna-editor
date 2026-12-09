import { getLayerCornerRadii } from './get-layer-corner-radii.js';
import { getFrameImageRect } from './get-frame-image-rect.js';

// Renders the frame in the PREVIEW.
//
// The frame is a clipping box: `overflow: hidden` plus a border-radius, with the picture
// absolutely positioned inside at the rect getFrameImageRect returns. The exporter clips
// and draws using that same rect, which is what keeps the two identical.
//
// Crop and feather come from applyLayerMaskStyles - the SAME CSS masks image layers
// use - so the frame gets the whole existing feather vocabulary rather than its own.
//
// An EMPTY frame shows a dashed outline and a prompt, so it reads as "click me to add a
// picture" rather than as a broken grey box.
import { applyLayerMaskStyles } from './apply-layer-mask-styles.js';
import { getFrameGradientStops } from './get-frame-gradient-stops.js';

export function applyFrameLayerStyles(layer) {
  if (!layer || !layer.el) return;

  const el = layer.el;
  const w = Math.max(1, layer.width || 1);
  const h = Math.max(1, layer.height || 1);
  // Four radii from the shared descriptor — the same numbers the canvas exporter draws with,
  // so a per-corner rounding cannot be round on screen and square in the PNG. It also resolves
  // a circular frame to half the SHORTER side in pixels rather than `50%`, which is elliptical
  // on a non-square box and was the v2.76.1 fault appearing a second time.
  const radius = getLayerCornerRadii(layer, w, h).map(r => `${r}px`).join(' ');
  const border = Math.max(0, layer.borderWidth || 0);

  el.style.overflow = 'hidden';
  el.style.borderRadius = radius;
  el.style.opacity = String((layer.opacity ?? 100) / 100);
  el.style.border = border > 0 ? `${border}px solid ${layer.borderColor || '#8a1538'}` : 'none';
  el.style.boxSizing = 'border-box';
  el.style.background = layer.src ? 'transparent' : (layer.bgColor || '#2f2f2f');

  if (layer.shadowBlur > 0) {
    const o = Math.max(0, Math.min(100, layer.shadowOpacity ?? 50)) / 100;
    el.style.boxShadow = `${layer.shadowX || 0}px ${layer.shadowY || 0}px ${layer.shadowBlur}px rgba(0,0,0,${o})`;
  } else {
    el.style.boxShadow = 'none';
  }

  if (!layer.src) {
    el.innerHTML =
      '<div class="frame-empty-hint" style="width:100%;height:100%;display:flex;align-items:center;' +
      'justify-content:center;text-align:center;font-size:12px;line-height:1.5;color:#bdbdbd;' +
      'border:2px dashed rgba(255,255,255,.25);box-sizing:border-box;padding:8px;pointer-events:none;">' +
      (layer.emptyHint || 'اضغط لإضافة صورة<br>Click to add an image') + '</div>';
    applyLayerMaskStyles(layer);
    return;
  }

  // Border sits INSIDE the box, so the picture area is the box minus both borders.
  const inner = { ...layer, width: w - border * 2, height: h - border * 2 };
  const r = getFrameImageRect(inner, layer.naturalWidth, layer.naturalHeight);

  const grad = getFrameGradientStops(layer);
  const overlay = grad
    ? `<div style="position:absolute;inset:0;pointer-events:none;background:linear-gradient(` +
      `${grad.angle}deg,${grad.stops.map(s => `${s.rgba} ${(s.at * 100).toFixed(1)}%`).join(',')});"></div>`
    : '';

  el.innerHTML =
    `<img src="${layer.src}" alt="" style="position:absolute;left:${r.x}px;top:${r.y}px;` +
    `width:${r.w}px;height:${r.h}px;max-width:none;max-height:none;display:block;pointer-events:none;">` +
    overlay;

  applyLayerMaskStyles(layer);
}
