// Makes near-white pixels transparent, in place, on an ImageData buffer.
//
// The use case is a supplied logo delivered on a white rectangle: the mark is wanted,
// the box around it is not. Anything else in the image keeps its colour, so a logo with
// white INSIDE it (a white star on a blue disc) loses only what the tolerance actually
// reaches — this is a colour test, not a flood fill from the edges.
//
// `tolerance` (0-100) is how far from pure white still counts as background.
// `softness` (0-100) is the width of the fade band just below that threshold: without it
// an anti-aliased logo edge, which is a ramp of near-whites, gets cut at one exact value
// and leaves a hard white fringe. Inside the band alpha falls off gradually instead.
//
// A pure function over pixels so it can be reasoned about and tested on its own; the
// caller owns the canvas.
export function removeWhiteFromImageData(imageData, tolerance = 12, softness = 8) {
  const data = imageData.data;

  // Distance from white is measured on the DARKEST channel. Using the average would let
  // a saturated light colour — pale yellow (255,255,200) — average out to "nearly white"
  // and vanish, when only a genuinely neutral pixel should.
  const cut = 255 - (Math.max(0, Math.min(100, tolerance)) / 100) * 255;
  const band = (Math.max(0, Math.min(100, softness)) / 100) * 255;

  for (let i = 0; i < data.length; i += 4) {
    if (data[i + 3] === 0) continue;

    const min = Math.min(data[i], data[i + 1], data[i + 2]);

    if (min >= cut) {
      data[i + 3] = 0;
    } else if (band > 0 && min >= cut - band) {
      // Linear ramp from fully opaque at the bottom of the band to clear at the cut.
      const t = (min - (cut - band)) / band;
      data[i + 3] = Math.round(data[i + 3] * (1 - t));
    }
  }

  return imageData;
}
