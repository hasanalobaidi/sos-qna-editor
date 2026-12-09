// v3.11.16 — Whether an edit on this control goes to the infographics log: never passwords, the sign-in
// form, the editors' chat, or anything marked data-qna-no-log.
function shouldLogInfographicControl(el) {
  if (!el || !el.closest) return false;
  if (String(el.type || '').toLowerCase() === 'password') return false;
  if (el.closest('[data-qna-no-log]')) return false;
  if (el.closest('#identityModal, #identityForm, .identity-modal, [id^="identity"]')) return false;
  if (el.closest('[id*="chat" i], [class*="chat-" i]')) return false;
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.shouldLogInfographicControl = shouldLogInfographicControl;
}
