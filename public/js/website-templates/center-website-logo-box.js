// v3.14.272 (Hasan, 2026-12-26: «the logo will be centered vertically and horizontally») — logo mode of the general photo
// template: moves the picture box so that the VISIBLE logo (its pixels, not the empty sheet around it) is in the middle of
// the post. The size does not change. pixels = ImageData of the cleaned logo; box and canvasSize in canvas px.
// One function per file (QNA rule).
export function centerWebsiteLogoBox(pixels, box, canvasSize) {
  const { data, width, height } = pixels;
  let x0 = width; let y0 = height; let x1 = -1; let y1 = -1;
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      if (data[(y * width + x) * 4 + 3] < 40) continue;
      if (x < x0) x0 = x;
      if (x > x1) x1 = x;
      if (y < y0) y0 = y;
      if (y > y1) y1 = y;
    }
  }
  if (x1 < 0) return box;
  return {
    ...box,
    x: canvasSize.width / 2 - ((x0 + x1 + 1) / 2) * (box.width / width),
    y: canvasSize.height / 2 - ((y0 + y1 + 1) / 2) * (box.height / height)
  };
}
