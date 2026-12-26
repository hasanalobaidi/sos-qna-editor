// v3.14.240 (Hasan: /work_area in the bot) — answers the server over the chat connection with a picture of this editor's whole tab when
// asked. Like /post_draft, it waits for a short pause in the typing (2 s at most) and then draws all the same. Works in posts and
// infographics alike. Nothing shows in the editor, text work is untouched.
function installWorkAreaRequestListener() {
  const { QNA } = window;
  const socket = typeof QNA.getAmirChatSocket === 'function' ? QNA.getAmirChatSocket() : null;
  if (!socket) { // the chat is still loading
    installWorkAreaRequestListener.tries = (installWorkAreaRequestListener.tries || 0) + 1;
    if (installWorkAreaRequestListener.tries < 60) setTimeout(installWorkAreaRequestListener, 1000);
    return;
  }
  socket.on('work-area:make', async (data, answer) => {
    try {
      if (typeof QNA.waitForEditorPause === 'function') await QNA.waitForEditorPause(150, 2000);
      const image = await QNA.makeWorkAreaPicture();
      answer(image ? { image } : { reason: 'failed' });
    } catch (error) {
      console.warn('[QNA] work area for the bot not made', error);
      answer({ reason: 'failed' });
    }
  });
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installWorkAreaRequestListener = installWorkAreaRequestListener;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', installWorkAreaRequestListener);
  else installWorkAreaRequestListener();
}
if (typeof module !== 'undefined' && module.exports) module.exports = installWorkAreaRequestListener;
