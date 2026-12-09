// v3.11.08 — Ignore the Arabic tatweel «ـ» (U+0640, kashida) in QNA text before the الثوابت auto data fill reads it.
// QNA sometimes stretches a word with it: on 15 Oct 2026 the opening bulletin wrote «قطاع الاتـصالات», the parser
// looked for «الاتصالات», telecom came back empty and the whole auto fill was refused.
//   • a tatweel BETWEEN two Arabic letters is removed: «الاتـصالات» → «الاتصالات», «بورصـــة» → «بورصة»
//   • a run at the END of a short prefix keeps one tatweel: «بــ 0.67» → «بـ 0.67», «الــ 10:00» → «الـ 10:00»
//     (the parsers read «بـ» as "by", so it must stay)
// Nothing else in the text changes: letters, numbers, signs and spacing are kept exactly.
// One function per file (Rule A1).

function stripArabicTatweel(text) {
  if (text === undefined || text === null) return text;
  return String(text)
    .replace(/([ؠ-ؿف-يٮ-ۓ])ـ+(?=[ؠ-ؿف-يٮ-ۓ])/g, '$1')
    .replace(/ـ{2,}/g, 'ـ');
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.stripArabicTatweel = stripArabicTatweel;
}
if (typeof module !== 'undefined' && module.exports) module.exports = stripArabicTatweel;
