// v3.14.95 — How far to move the UN headline box so the VISIBLE space between the T2 and the first line of text
// stays the same at every font size (Hasan, 2026-12-04: «the space between the T2 and the main text is fixed»).
// The first line's ink starts about half a font size below the box top (line height 1.38 + DIN ascent), so a
// bigger font shows a bigger gap. Returns the px to ADD to the box top, relative to the default size (59 px).
// v3.14.97: ratio 0.29 — with the PC font values (resolve-font-vertical-metrics.js) the ink starts ≈0.29 × size below the box top.
export function calculateUnHeadlineInkShift(fontSize, referenceSize = 59, ratio = 0.29) {
  const size = Number(fontSize) || referenceSize;
  return Math.round(ratio * (referenceSize - size));
}
