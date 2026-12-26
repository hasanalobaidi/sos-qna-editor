window.QNA = window.QNA || {};

// Restore read receipts (✓✓) after a history load: every own message up to and
// including the other party's last-read message id (seenUpToId) is marked seen.
// This makes receipts persist across refreshes, not just from live chat:seen.
window.QNA.applySeenReceipts = function applySeenReceipts(messages, seenUpToId) {
  if (!seenUpToId || !Array.isArray(messages)) return;
  const idx = messages.findIndex(m => m.id === seenUpToId);
  if (idx === -1) return;
  for (let i = 0; i <= idx; i++) {
    const bubble = document.querySelector(
      `#chatMessageList .chat-bubble--own[data-message-id="${messages[i].id}"] .chat-bubble-status`
    );
    if (bubble) {
      bubble.textContent = '✓✓';
      bubble.classList.add('chat-bubble-status--seen');
    }
  }
};
