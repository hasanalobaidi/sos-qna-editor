window.QNA = window.QNA || {};

window.QNA.selectChatThread = async function selectChatThread(threadId, onSelectThread, displayName) {
  document.querySelectorAll('.chat-thread-row').forEach(row => {
    const isTarget = row.dataset.threadId === threadId;
    row.classList.toggle('chat-thread-row--active', isTarget);
    if (isTarget) {
      const badge = row.querySelector('.chat-thread-row-badge');
      if (badge) {
        badge.textContent = '';
        badge.hidden = true;
      }
    }
  });
  const label = document.getElementById('chatActiveRecipient');
  if (label) label.textContent = displayName || '';
  const list = document.getElementById('chatMessageList');
  if (list) list.innerHTML = '';
  onSelectThread(threadId);
  try {
    const data = await window.QNA.fetchChatHistory(threadId);
    data.messages.forEach(m => window.QNA.appendChatMessageToDom(m, 'admin'));
    if (typeof window.QNA.applySeenReceipts === 'function') window.QNA.applySeenReceipts(data.messages, data.seenUpToId);
    if (typeof window.QNA.scrollChatToBottom === 'function') window.QNA.scrollChatToBottom();
    const win = document.getElementById('chatWindow');
    if (win && !win.hidden && !win.classList.contains('chat-window--minimized')) {
      window.QNA.markChatThreadRead(threadId);
    }
  } catch (err) {
    console.error('chat thread history load failed', err);
  }
};
