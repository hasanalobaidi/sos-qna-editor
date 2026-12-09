window.QNA = window.QNA || {};

// Folds the Arabic spellings that differ only cosmetically, so «السيليه» and «السيلية»,
// or «الاهلي» and «الأهلي», match the same club.
window.QNA.normalizeClubName = function normalizeClubName(name) {
  return String(name || '')
    .replace(/[ً-ْـ]/g, '')
    .replace(/[أإآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
};
