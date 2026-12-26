window.QNA = window.QNA || {};

window.QNA.validateNewUserArabicName = function validateNewUserArabicName(name) {
  const cleaned = String(name || '').replace(/\s+/g, ' ').trim();
  return cleaned.length >= 2;
};
