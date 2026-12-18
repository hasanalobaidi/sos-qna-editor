window.QNA = window.QNA || {};

// Admin-only: fetch every registered editor the admin can start a chat with.
window.QNA.fetchChatRecipients = async function fetchChatRecipients() {
  const response = await fetch('/api/chat/recipients', { credentials: 'same-origin' });
  if (!response.ok) throw new Error('failed to load chat recipients');
  const data = await response.json();
  return data.recipients || [];
};
