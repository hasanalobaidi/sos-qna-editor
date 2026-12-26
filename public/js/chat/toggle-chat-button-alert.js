window.QNA = window.QNA || {};

// Toggle the "new message" pulse animation on the floating chat button. Adds the
// animation class when there are unread messages, removes it when the count is 0.
window.QNA.toggleChatButtonAlert = function toggleChatButtonAlert(hasUnread) {
  const button = document.getElementById('chatWidgetButton');
  if (!button) return;
  button.classList.toggle('chat-widget-button--alert', !!hasUnread);
};
