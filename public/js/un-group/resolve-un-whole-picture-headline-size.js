// v3.14.106 (Hasan, 2026-12-05: «the text can be smaller, but it didn't; the image can show more details or show fully»).
// Templates with meta.fullImageFrame (Doha Forum news + Amir): when a long main text keeps the picture from showing whole
// at full width, the main text gets smaller first — step by step from its size down to minSize. Returns the largest size
// at which the whole picture fits at full width, or minSize when even that is not enough (then the picture is as big as
// the layout allows: «the text should take the minimum size allowed», Hasan 2026-12-05).
// fitsWhole(size) → true when the photo frame at that text size shows the whole picture at full width.
export function resolveUnWholePictureHeadlineSize({ startSize, minSize, fitsWhole }) {
  const start = Math.round(startSize);
  const min = Math.min(start, Math.round(minSize));
  for (let size = start; size >= min; size -= 1) {
    if (fitsWhole(size)) return size;
  }
  return min;
}
