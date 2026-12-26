// v3.14.191 — «التداولات العقارية الأسبوعية» (infographic-realestate-weekly): the automatic word after a value in
// millions, following Arabic number agreement like the count words (Hasan, 17 Dec 2026: «207» → «ملايين ريال»):
//   whole numbers whose last two digits are 3–10 («5», «207», «1,003») → «ملايين»;
//   everything else («1», «2», «11», «100», «568», decimals like «568.5», QNA's own style) → «مليون».
// Empty or unreadable value → «مليون» (the designer's word on the empty template). Arabic-Indic digits and thousands
// commas are accepted. The editor's «كلمة مليون» field can always override this. One function per file (Rule A1).

function pickRealestateWeeklyMillionWord(rawAmount) {
  const text = String(rawAmount == null ? '' : rawAmount).trim()
    .replace(/[٠-٩]/g, d => String(d.charCodeAt(0) - 0x0660))
    .replace(/[۰-۹]/g, d => String(d.charCodeAt(0) - 0x06F0))
    .replace(/٫/g, '.')
    .replace(/[,٬\s]/g, '');
  const match = /^(\d+)(?:\.(\d+))?$/.exec(text);
  if (!match) return 'مليون';
  if (match[2] && /[1-9]/.test(match[2])) return 'مليون';
  const lastTwo = Number(match[1].slice(-2));
  return lastTwo >= 3 && lastTwo <= 10 ? 'ملايين' : 'مليون';
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.pickRealestateWeeklyMillionWord = pickRealestateWeeklyMillionWord;
}
if (typeof module !== 'undefined' && module.exports) module.exports = pickRealestateWeeklyMillionWord;
