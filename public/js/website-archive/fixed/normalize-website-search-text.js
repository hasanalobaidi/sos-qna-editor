// v3.14.281 — Text for the search box of «ثوابت الموقع»: small letters, no Arabic marks / kashida, one form for
// أ إ آ ا, ة ه and ى ي, «&» as a space. One function per file (QNA rule).
window.QNA = window.QNA || {};

window.QNA.normalizeWebsiteSearchText = function normalizeWebsiteSearchText(value) {
  return String(value || '').normalize('NFKC').toLowerCase()
    .replace(/[\u064B-\u065F\u0670\u0640]/g, '')
    .replace(/[أإآٱ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي')
    .replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
};

if (typeof module !== 'undefined' && module.exports) module.exports = window.QNA.normalizeWebsiteSearchText;
