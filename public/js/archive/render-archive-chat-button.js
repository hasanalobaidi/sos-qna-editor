window.QNA = window.QNA || {};

/**
 * renderArchiveChatButton
 * Renders the Support / Chat widget button inside the archive view header actions.
 *
 * @returns {HTMLButtonElement} The created button element
 */
function renderArchiveChatButton() {
  let button = document.getElementById('chatWidgetButton');
  if (button) return button;

  button = document.createElement('button');
  button.id = 'chatWidgetButton';
  button.className = 'chat-widget-button archive-chat-widget-button';
  button.type = 'button';

  const t = typeof window.QNA.getChatText === 'function' ? window.QNA.getChatText : (k) => k;
  const label = t('chat') || 'الدعم / مساعدة';
  button.setAttribute('aria-label', label);
  button.innerHTML = '<span class="chat-widget-button-icon">💬</span><span id="chatWidgetButtonText" class="chat-widget-button-text">' + label + '</span><span id="chatUnreadBadge" class="chat-unread-badge" hidden>0</span>';

  const headerActions = document.querySelector('.header-actions');
  const btnRefresh = document.getElementById('btnRefresh');
  if (headerActions) {
    if (btnRefresh) {
      headerActions.insertBefore(button, btnRefresh);
    } else {
      headerActions.appendChild(button);
    }
  } else {
    document.body.appendChild(button);
  }

  return button;
}

window.QNA.renderArchiveChatButton = renderArchiveChatButton;

if (typeof module !== 'undefined' && module.exports) {
  module.exports = renderArchiveChatButton;
}
