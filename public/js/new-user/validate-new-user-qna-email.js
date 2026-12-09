window.QNA = window.QNA || {};

window.QNA.validateNewUserQnaEmail = function validateNewUserQnaEmail(email) {
  const cleaned = String(email || '').replace(/\s+/g, '').trim().toLowerCase();
  return /^[a-z0-9._%+-]+@qna\.org\.qa$/i.test(cleaned);
};
