// v3.14.74 — «أسعار المعادن في الأسبوع»: the baseline of a «نسبة التغير» value drawn SMALLER than the artwork size
// (fit-metals-weekly-pct-node.js, e.g. «0.0015» at 31.94 px). Kept on the artwork baseline it sat low in its maroon box
// (Hasan, 26 Nov 2026: «the lower number looks shifted down and needs to be shifted up a little»). The digits' middle
// must stay where the full-size digits' middle is, so the baseline rises by half the lost digit height:
// (artworkSize − size) × DIGIT_HEIGHT / 2. DIGIT_HEIGHT = the DIN Bold digit ascent per 1 px of font size, measured in
// the page (canvas measureText «0123456789.» at 100 px = 68.75). Full size → the artwork baseline unchanged.
// One function per file (Rule A1).

const DIGIT_HEIGHT = 0.6875;

export default function getMetalsWeeklyPctBaseline(artworkBaseline, artworkSize, size) {
  if (!Number.isFinite(artworkBaseline) || !Number.isFinite(artworkSize) || !Number.isFinite(size) || size >= artworkSize) return artworkBaseline;
  return Math.round((artworkBaseline - (artworkSize - size) * DIGIT_HEIGHT / 2) * 100) / 100;
}
