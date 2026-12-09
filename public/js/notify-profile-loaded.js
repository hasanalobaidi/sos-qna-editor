window.QNA = window.QNA || {};

// Single-function module: Notify all editor listeners that the editor profile is authenticated.
// Triggers chat widget installation and other profile-dependent UI components.
window.QNA.notifyProfileLoaded = function notifyProfileLoaded(profile) {
  const p = profile || window.QNA.editorProfile || {};
  if (!p.known) return;
  document.dispatchEvent(new CustomEvent('qna:profile-loaded', { detail: p }));
  if (typeof window.QNA.installChatWidget === 'function') {
    window.QNA.installChatWidget();
  }
};
