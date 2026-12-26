// The FOUR corner radii of a layer, in pixels, in CSS order: top-left, top-right,
// bottom-right, bottom-left.
//
// One descriptor for both renderers and both layer types. The DOM writes them into
// `border-radius`, the canvas passes them to `roundRect`, and a shape and a frame answer the
// same way — so a corner can never be round on screen and square in the PNG, which is exactly
// the fault that had to be fixed twice already (v2.76.1, and again on the circular frame).
//
// UNITS DIFFER BY TYPE, deliberately, because each control has always spoken its own language:
// a shape's radius is a PERCENTAGE (0-50) so it scales with the box, and a frame's is PIXELS so
// it stays put when the frame is resized. Converting one to the other would change what every
// existing design looks like.
//
// A percentage is measured against the SHORTER side. `border-radius: 20%` in CSS is elliptical —
// 20% of the width across and 20% of the height down — and canvas corners are circular, so the
// two disagree on any rectangle unless the percentage is resolved against one number first.
//
// `layer.cornerRadii` holds per-corner values once the editor has unlinked them. Without it the
// single stored radius answers for all four, so every design made before this feature existed
// renders exactly as it did.
export function getLayerCornerRadii(layer, width, height) {
  const w = Math.max(1, width || 1);
  const h = Math.max(1, height || 1);
  const shorter = Math.min(w, h);

  // A circular frame is a special case that outranks any stored radius: it is half the shorter
  // side on every corner, which is what makes it a circle rather than a rounded rectangle.
  if (layer && layer.type === 'frame' && layer.frameShape === 'circle') {
    const r = shorter / 2;
    return [r, r, r, r];
  }

  const isFrame = layer && layer.type === 'frame';
  const toPixels = (value) => {
    const n = Math.max(0, Number(value) || 0);
    // Never more than half the shorter side: beyond that the corners overlap and the shape is
    // simply a pill, so the browser and the canvas both clamp anyway — doing it here keeps the
    // two from clamping differently.
    return Math.min(isFrame ? n : (shorter * Math.min(50, n)) / 100, shorter / 2);
  };

  const per = layer && layer.cornerRadii;
  if (per && typeof per === 'object') {
    return [toPixels(per.tl), toPixels(per.tr), toPixels(per.br), toPixels(per.bl)];
  }

  const uniform = toPixels(isFrame
    ? layer.frameRadius
    : (layer.borderRadius || layer.strokeRoundness));
  return [uniform, uniform, uniform, uniform];
}
