window.QNA = window.QNA || {};

// Accept only same-origin, root-relative attachment paths for chat images/voice.
// Blocks javascript:, data:, and remote URLs that a crafted chat:message could
// carry in its `url` field (defense in depth; the server only ever issues
// /api/chat/attachments/... paths).
window.QNA.isSafeChatUrl = function isSafeChatUrl(url) {
  const u = String(url || '');
  return u.startsWith('/') && !u.startsWith('//');
};
