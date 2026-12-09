window.QNA = window.QNA || {};

// Display label for a message's sender. Admin messages always show as
// the localized support identity to editors and in the admin's
// own view; editor messages show the editor's stored name.
window.QNA.resolveChatSenderLabel = function resolveChatSenderLabel(message) {
  if (message && message.senderRole === 'admin') {
    return window.QNA.getChatText('supportIdentity');
  }
  return (message && message.senderName) || window.QNA.getChatText('editor');
};
