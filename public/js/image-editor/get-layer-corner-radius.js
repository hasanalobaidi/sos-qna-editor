// The corner radius of a layer, in PIXELS, from its stored percentage.
//
// Why this exists: `border-radius: 20%` in CSS is ELLIPTICAL — the horizontal radius is
// 20% of the width and the vertical radius is 20% of the height. On a 260x140 rectangle
// that is a 52x28 oval corner, which is why rounded rectangles looked wrong: a designer
// expects a CIRCULAR corner, as every design tool draws it.
//
// The canvas exporter was already circular (it took Math.min of the two), so the preview
// and the export disagreed as well — 52px across on screen, 28px in the PNG.
//
// Both now call this: the percentage is read against the SHORTER side, giving one
// circular radius that looks right and renders identically in both places.
//
// Capped at half the shorter side, since a radius beyond that is geometrically
// meaningless — the corners would overlap — and 50% is exactly a pill or a circle.
export function getLayerCornerRadius(layer, width, height) {
  const pct = Math.max(0, Math.min(50, layer.borderRadius || layer.strokeRoundness || 0));
  if (!pct) return 0;
  const shorter = Math.min(Math.max(1, width || 1), Math.max(1, height || 1));
  return (shorter * pct) / 100;
}
