window.QNA = window.QNA || {};

// A small delete (trash) button for a message bubble. Wired to request deletion
// of this message; the server enforces who may actually delete it.
window.QNA.renderMessageDeleteButton = function renderMessageDeleteButton(message) {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'chat-bubble-delete';
  btn.setAttribute('aria-label', window.QNA.getChatText('deleteMessage'));
  btn.title = window.QNA.getChatText('delete');
  btn.textContent = '🗑';
  btn.addEventListener('click', () => window.QNA.deleteChatMessage(message.id, message.threadId));
  return btn;
};
