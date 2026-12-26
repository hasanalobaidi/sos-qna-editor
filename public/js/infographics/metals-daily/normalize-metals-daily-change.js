// v3.12.11 — «أسعار المعادن اليوم» (الثوابت / Nov 2026): the text drawn in a maroon «نسبة التغير» box.
// The artwork sets the number with its minus AFTER it («0.56-»), the «%» is part of the plate.
// Accepts what an editor may type («-0.56», «−0.56 %», «0.56-», «+0.56», «%0.56-») and returns the
// artwork form: «0.56-» for a fall, «0.56» for a rise (no «+», as on the other الثوابت), «0.00» unchanged.
// The digits are kept exactly as typed; text with no number is returned trimmed (never invented).
// One function per file (Rule A1).

export default function normalizeMetalsDailyChange(raw) {
  const text = String(raw ?? '').replace(/[\u2066-\u2069\u200e\u200f]/g, '').trim();
  const match = text.match(/\d[\d.,]*/);
  if (!match) return text.replace(/%/g, '').trim();
  const digits = match[0].replace(/,/g, '');
  const negative = /[-−]/.test(text);
  const isZero = Number(digits) === 0;
  return digits + (negative && !isZero ? '-' : '');
}
