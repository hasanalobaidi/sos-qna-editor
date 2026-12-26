window.QNA = window.QNA || {};

// Show a browser desktop notification for an incoming chat message when
// permission is granted. `label` is the resolved sender label; the body is a
// short preview based on message type. Clicking focuses this window.
window.QNA.showDesktopNotification = function showDesktopNotification(message, label) {
  try {
    if (!('Notification' in window) || Notification.permission !== 'granted') return;
    let body;
    if (message.type === 'image') body = window.QNA.getChatText('imageMessage');
    else if (message.type === 'voice') body = window.QNA.getChatText('voiceMessage');
    else body = String(message.content || '').slice(0, 120);
    const n = new Notification(label || window.QNA.getChatText('newMessage'), {
      body,
      tag: `chat-${message.threadId || ''}`,
      icon: '/sos-qna-editor/public/favicon.ico'
    });
    n.onclick = () => {
      window.focus();
      n.close();
    };
  } catch (err) {
    // notifications are best-effort
  }
};
