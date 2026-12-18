window.QNA = window.QNA || {};

// Remove a deleted message's bubble from the DOM when the server broadcasts
// chat:deleted. Message ids are server-generated UUIDs, so the attribute
// selector is safe.
window.QNA.handleChatDeletedEvent = function handleChatDeletedEvent(data) {
  if (!data || !data.messageId) return;
  const el = document.querySelector(`[data-message-id="${data.messageId}"]`);
  if (el && el.parentNode) el.parentNode.removeChild(el);
};
