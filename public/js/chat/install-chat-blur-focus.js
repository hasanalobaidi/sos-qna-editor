// ============================================================================
// QNA Post Editor — Chat Window Open Blur & Focus Effect
// Single-function file: Blurs the editor layout when the chat window opens
// and restores 100% crisp focus when the chat window is closed.
// ============================================================================

(function installChatBlurFocus() {
  if (window.QNA_CHAT_BLUR_INSTALLED) return;
  window.QNA_CHAT_BLUR_INSTALLED = true;

  function updateChatBlurState() {
    const chatWin = document.getElementById('chatWindow');
    if (chatWin && !chatWin.hidden && chatWin.style.display !== 'none') {
      document.body.classList.add('chat-open-blur-active');
    } else {
      document.body.classList.remove('chat-open-blur-active');
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    const chatWin = document.getElementById('chatWindow');
    if (chatWin) {
      const observer = new MutationObserver(updateChatBlurState);
      observer.observe(chatWin, { attributes: true, attributeFilter: ['hidden', 'style', 'class'] });
    }

    // Direct event listener fallback for floating chat button & close controls
    document.addEventListener('click', (e) => {
      setTimeout(updateChatBlurState, 50);
    });
  });
})();
