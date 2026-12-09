// Retranslates a chat window that is already on screen.
//
// The window's markup is built once, when the widget is installed, so switching
// the interface language afterwards would otherwise leave the header, the
// typing indicator and the input placeholders in the previous language until a
// reload. Newly rendered windows pick the language up on their own; this exists
// only for the one already in the DOM.
//
// Only the fixed furniture is touched. Messages are never retranslated - they
// are what people actually said, in whatever language they said it.
window.QNA = window.QNA || {};

window.QNA.applyChatLanguage = function applyChatLanguage() {
  const t = window.QNA.getChatText;
  if (!t) return;

  const btnText = document.getElementById('chatWidgetButtonText');
  if (btnText) btnText.textContent = t('chat');
  const btn = document.getElementById('chatWidgetButton');
  if (btn) btn.setAttribute('aria-label', t('chat'));

  const win = document.getElementById('chatWindow');
  if (!win) return;

  const isAdmin = !!document.getElementById('chatThreadSidebar');

  const title = win.querySelector('.chat-window-title');
  if (title) title.textContent = isAdmin ? t('conversations') : t('supportIdentity');

  const typing = document.getElementById('chatTypingIndicator');
  if (typing) typing.textContent = t('typing');

  const input = document.getElementById('chatTextInput');
  if (input) input.placeholder = t('messagePlaceholder');

  const search = document.getElementById('chatRecipientSearch');
  if (search) search.placeholder = t('searchEditor');
};
