window.QNA = window.QNA || {};

window.QNA.isChatAdminViewer = function isChatAdminViewer() {
  const profile = window.QNA.editorProfile || {};
  const email = String(profile.email || '').trim().toLowerCase();
  const name = String(profile.name || '').trim();
  if (name === 'Admin TEST') return false;
  return email === 'h.hussein@qna.org.qa';
};
