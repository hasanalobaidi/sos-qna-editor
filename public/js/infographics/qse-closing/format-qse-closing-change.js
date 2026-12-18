// v3.12.10 — «اغلاق البورصة» (الثوابت / Nov 2026): write one «التغيير» value the way the artwork sets it.
//   points:  rise «24.460»,   fall «24.460-»   (minus after the number, as «ختام البورصة» writes it)
//   percent: rise «% 0.250»,  fall «% 0.250-»  (the artwork puts «%» on the left, with a space)
// Accepts every form the shared closing sources produce («24.460-», «-24.460», «%0.250-», «-0.25%», Arabic
// digits, bidi marks). A value with no readable number is returned as typed — never invented.
// Returns { text, negative }. The box is LTR, so the text is drawn exactly in this order.
// One function per file (Rule A1).

export default function formatQseClosingChange(raw, isPercent) {
  const s = String(raw ?? '')
    .replace(/[\u200e\u200f\u202a-\u202e\u2066-\u2069]/g, '')
    .replace(/[٠-٩]/g, d => String(d.charCodeAt(0) - 0x0660))
    .replace(/[۰-۹]/g, d => String(d.charCodeAt(0) - 0x06f0))
    .replace(/٫/g, '.')
    .replace(/−/g, '-')
    .trim();
  if (!s) return { text: '', negative: false };
  const match = s.match(/\d[\d,]*(?:\.\d+)?/);
  const negative = s.indexOf('-') !== -1;
  if (!match) return { text: s, negative };
  const number = match[0] + (negative ? '-' : '');
  return { text: isPercent ? '% ' + number : number, negative };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.formatQseClosingChange = formatQseClosingChange;
}
