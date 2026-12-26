window.QNA = window.QNA || {};
window.QNA.normalizeAdviceText = function normalizeAdviceText(value) {
  return String(value || '').normalize('NFKC').replace(/[ـ\u064B-\u065F\u0670\u200B-\u200F\u202A-\u202E\u2066-\u2069]/g, '')
    .replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/[^\p{L}\p{N}]+/gu, ' ').trim().replace(/\s+/g, ' ');
};
