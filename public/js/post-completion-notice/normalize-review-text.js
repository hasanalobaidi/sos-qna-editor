window.QNA = window.QNA || {};
window.QNA.normalizeReviewText = function normalizeReviewText(value) {
  if (typeof value !== 'string') return '';
  return value.normalize('NFKC').replace(/[\u0640\u064b-\u065f\u0670\u200b-\u200f\u202a-\u202e\u2066-\u2069\ufeff]/g, '').replace(/\s+/g, ' ').trim().toLowerCase();
};
