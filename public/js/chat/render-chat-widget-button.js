window.QNA = window.QNA || {};

window.QNA.renderChatWidgetButton = function renderChatWidgetButton() {
  const button = document.createElement('button');
  button.id = 'chatWidgetButton';
  button.className = 'chat-widget-button';
  button.type = 'button';
  const t = typeof window.QNA.getChatText === 'function' ? window.QNA.getChatText : (k) => k;
  const label = t('chat');
  button.setAttribute('aria-label', label);
  button.innerHTML = '<span class="chat-widget-button-icon">💬</span><span id="chatWidgetButtonText" class="chat-widget-button-text">' + label + '</span><span id="chatUnreadBadge" class="chat-unread-badge" hidden>0</span>';
  // Attach to canvas preview panel container (.panel-preview) at the upper corner
  const container = document.querySelector('.panel-preview') || document.body;
  container.appendChild(button);
  if (window.QNA && typeof window.QNA.lockChatButtonPosition === 'function') {
    window.QNA.lockChatButtonPosition(button);
  }
  return button;
};
