// v3.10.51 — Normalises a company name so the same company always compares equal, whatever source
// wrote it (QSE feed «ميـزة» with tatweel, «قطروعمان» without a space, «الأهلي» / «الاهلي», «بيمة» / «بيمه»,
// trailing spaces, bidi marks, Latin case). Used only to COMPARE names, never to display them.
// One function per file (Rule A1).

function normalizeArabicCompanyName(name) {
  return String(name == null ? '' : name)
    .replace(/[‌-‏‪-‮⁦-⁩ـ]/g, '') // bidi marks, tatweel
    .replace(/[ً-ٰٟ]/g, '')                            // harakat
    .replace(/[إأآٱ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/[()\[\]«»"'.,،:\-–]/g, ' ')
    .replace(/\s+/g, '')
    .toLowerCase();
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.normalizeArabicCompanyName = normalizeArabicCompanyName;
}
if (typeof module !== 'undefined' && module.exports) module.exports = normalizeArabicCompanyName;
