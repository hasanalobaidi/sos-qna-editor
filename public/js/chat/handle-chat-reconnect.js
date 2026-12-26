window.QNA = window.QNA || {};

window.QNA.handleChatReconnect = async function handleChatReconnect(ctx) {
  try {
    const threadId = ctx.isAdmin ? ctx.getActiveThreadId() : null;
    if (ctx.isAdmin && !threadId) return;
    const data = await window.QNA.fetchChatHistory(threadId);
    const list = document.getElementById('chatMessageList');
    if (list) list.innerHTML = '';
    data.messages.forEach(m => window.QNA.appendChatMessageToDom(m, ctx.isAdmin ? 'admin' : 'user'));
  } catch (err) {
    console.error('chat reconnect history reload failed', err);
  }
};
