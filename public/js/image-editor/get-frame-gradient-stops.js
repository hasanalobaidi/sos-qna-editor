// The colour stops and direction of a frame's gradient overlay, in ONE place.
//
// The overlay is a separate idea from feather. Feather fades a layer to TRANSPARENT so
// what is behind shows through. A gradient overlay fades it into a CHOSEN COLOUR — which
// is how a newsroom puts white or maroon under a headline sitting on a photograph, and it
// cannot be expressed by feathering at all.
//
// Returns { angle, stops } where each stop is { at: 0-1, rgba }. The DOM builds a
// linear-gradient() from it and the canvas builds a createLinearGradient from it, so the
// two cannot describe different gradients — the same rule that governs
// get-frame-image-rect.js.
//
// `gradAngle` is in CSS degrees: 0 = to top, 90 = to right, matching what an editor sees
// in every other tool. The canvas helper converts it once.
export function getFrameGradientStops(layer) {
  const strength = Math.max(0, Math.min(100, layer.gradStrength ?? 0)) / 100;
  if (!strength) return null;

  const colour = layer.gradColor || '#000000';
  const start = Math.max(0, Math.min(100, layer.gradStart ?? 40)) / 100;
  const angle = Number.isFinite(layer.gradAngle) ? layer.gradAngle : 180;

  const hex = String(colour).replace('#', '');
  const r = parseInt(hex.slice(0, 2), 16) || 0;
  const g = parseInt(hex.slice(2, 4), 16) || 0;
  const b = parseInt(hex.slice(4, 6), 16) || 0;

  // Fully transparent until `start`, then ramping to `strength`. A gradient that begins
  // at the very edge washes the whole picture; starting part-way is what leaves the
  // subject visible and only darkens the area the text sits on.
  return {
    angle,
    stops: [
      { at: 0, rgba: `rgba(${r},${g},${b},0)` },
      { at: start, rgba: `rgba(${r},${g},${b},0)` },
      { at: 1, rgba: `rgba(${r},${g},${b},${strength})` }
    ]
  };
}
