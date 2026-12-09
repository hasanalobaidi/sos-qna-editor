window.QNA = window.QNA || {};

// Show the "typing…" indicator when the other side is typing, auto-hiding after
// a short delay. For the admin, only show it for the currently open thread.
window.QNA.handleChatTypingEvent = function handleChatTypingEvent(data, ctx) {
  if (!data) return;
  if (ctx && ctx.isAdmin && data.threadId !== ctx.getActiveThreadId()) return;
  const el = document.getElementById('chatTypingIndicator');
  if (!el) return;
  el.hidden = false;
  if (window.QNA._typingHideTimer) clearTimeout(window.QNA._typingHideTimer);
  window.QNA._typingHideTimer = setTimeout(() => { el.hidden = true; }, 2500);
};
