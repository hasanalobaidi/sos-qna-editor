// v3.14.96 — The same ascent / descent for a text line on every computer (Hasan, 2026-12-04: «in my Mac the text
// may shift a little down, but in users' PC it may shift a little up … for T2 especially in its background»).
//
// Every line's baseline is placed from the font's ascent + descent (half-leading, like CSS). The browser reports
// them through measureText().fontBoundingBoxAscent/Descent, but it reads them from DIFFERENT tables per system:
// the DIN Next Arabic files carry hhea 1200 / 270 and OS/2 typo 750 / 250 with USE_TYPO_METRICS set, so macOS
// Chrome reports 1.20 / 0.27 while Windows Chrome reports 0.75 / 0.25 — every DIN line then sat about
// 0.21 × font size HIGHER on a PC (≈7 px in a 34 px T2, ≈12 px in a 59 px title), off-centre in its box.
// v3.14.97: for the DIN Next families the PC values (OS/2 typo 0.75 / 0.25, what Windows Chrome reports) are used
// everywhere — a PC export by an editor (Faten, 4 Dec 2026) showed the T2 centred and was matched pixel-exactly by
// these numbers, while the Mac drew every line ≈0.21 × size lower. Any other font keeps the browser's numbers.
export function resolveFontVerticalMetrics(fontFamily, size, metrics) {
  if (/^din/i.test(String(fontFamily || 'DINNextArabic-Bold').trim())) {
    // Rounded to whole px exactly as Chrome reports them (34 px → 26 / 9; 59 px → 44 / 15).
    return { ascent: Math.round(size * 0.75), descent: Math.round(size * 0.25) };
  }
  return {
    ascent: (metrics && metrics.fontBoundingBoxAscent) || size * 0.8,
    descent: (metrics && metrics.fontBoundingBoxDescent) || size * 0.2
  };
}
