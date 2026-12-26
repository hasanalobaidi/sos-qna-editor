window.QNA = window.QNA || {};

window.QNA.handleIncomingChatMessageEvent = function handleIncomingChatMessageEvent(message, ctx) {
  const isAdmin = ctx.isAdmin;
  const relevantThread = ctx.getActiveThreadId();
  const win = document.getElementById('chatWindow');
  const isOpenAndVisible = win && !win.hidden && !win.classList.contains('chat-window--minimized');

  if (isAdmin && typeof window.QNA.updateThreadSidebarUnreadBadges === 'function') {
    window.QNA.updateThreadSidebarUnreadBadges();
  }

  const belongsToActiveView = isAdmin ? message.threadId === relevantThread : true;
  if (belongsToActiveView) {
    window.QNA.appendChatMessageToDom(message, isAdmin ? 'admin' : 'user');
  }

  const currentEmail = (window.QNA && window.QNA.editorProfile && window.QNA.editorProfile.email) || '';
  const currentName = (window.QNA && window.QNA.editorProfile && window.QNA.editorProfile.name) || '';
  const senderEmail = message ? (message.senderEmail || '') : '';
  const senderName = message ? (message.senderName || '') : '';

  let isFromOther = false;
  if (senderEmail && currentEmail) {
    isFromOther = senderEmail.toLowerCase() !== currentEmail.toLowerCase();
  } else if (senderName && currentName) {
    isFromOther = senderName !== currentName;
  } else {
    isFromOther = isAdmin ? (message.senderRole === 'user' || message.senderRole === 'editor') : (message.senderRole === 'admin' || message.senderRole !== (ctx && ctx.role));
  }

  if (isFromOther && typeof window.QNA.autoOpenChatOnIncomingMessage === 'function') {
    window.QNA.autoOpenChatOnIncomingMessage(message, isFromOther);
  }
  if (isFromOther && isOpenAndVisible && belongsToActiveView && relevantThread &&
      typeof window.QNA.markChatThreadRead === 'function') {
    window.QNA.markChatThreadRead(relevantThread);
  }
  if (isFromOther && (!isOpenAndVisible || !belongsToActiveView) && !isAdmin) {
    const badge = document.getElementById('chatUnreadBadge');
    const current = badge && !badge.hidden ? (parseInt(badge.textContent, 10) || 0) : 0;
    window.QNA.updateChatUnreadBadge(current + 1);
  }

  const shouldAlert = isFromOther && (document.hidden || !isOpenAndVisible || !belongsToActiveView);
  if (shouldAlert) {
    if (typeof window.QNA.playChatNotificationSound === 'function') {
      window.QNA.playChatNotificationSound();
    }
    if (typeof window.QNA.showDesktopNotification === 'function') {
      const label = typeof window.QNA.resolveChatSenderLabel === 'function'
        ? window.QNA.resolveChatSenderLabel(message)
        : '';
      window.QNA.showDesktopNotification(message, label);
    }
    if (typeof window.QNA.showChatMessagePreview === 'function') {
      window.QNA.showChatMessagePreview(message);
    }
  }
};
