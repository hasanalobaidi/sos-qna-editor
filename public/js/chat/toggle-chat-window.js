window.QNA = window.QNA || {};

window.QNA.toggleChatWindow = function toggleChatWindow(action, activeThreadId) {
  const win = document.getElementById('chatWindow');
  if (!win) return;
  if (action === 'open') {
    win.hidden = false;
    win.classList.remove('chat-window--minimized');
  } else if (action === 'minimize') {
    win.classList.add('chat-window--minimized');
  } else if (action === 'maximize') {
    win.classList.remove('chat-window--minimized');
  } else if (action === 'close') {
    const wasVisible = !win.hidden && !win.classList.contains('chat-window--minimized');
    win.hidden = true;
    if (wasVisible && activeThreadId && typeof window.QNA.markChatThreadRead === 'function') {
      window.QNA.markChatThreadRead(activeThreadId);
    }
  }
};
