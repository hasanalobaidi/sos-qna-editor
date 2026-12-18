window.QNA = window.QNA || {};

// v3.11.05 — the chat widget's socket (already signed in), or null while the widget is still
// loading. Used by the Amir watch-health listener; the post listener keeps its own copy.
window.QNA.getAmirChatSocket = function getAmirChatSocket() {
  if (window.QNA.chatSocket) return window.QNA.chatSocket;
  if (typeof window.QNA.createChatSocketConnection === 'function' && typeof io === 'function') {
    try { return window.QNA.createChatSocketConnection(); } catch (e) { return null; }
  }
  return null;
};
