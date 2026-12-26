// v3.14.236 (Hasan: /post_draft in the bot) — answers the server over the chat connection: is a post open here, and its small picture when
// asked. The post as it is at that moment: it looks for a short pause in the typing for 2 s at most, then draws all the same (v3.14.239; about
// 0.02 s of work). Nothing shows in the editor, text work is untouched.
function installPostDraftRequestListener() {
  const { QNA } = window;
  const socket = typeof QNA.getAmirChatSocket === 'function' ? QNA.getAmirChatSocket() : null;
  if (!socket) { // the chat is still loading
    installPostDraftRequestListener.tries = (installPostDraftRequestListener.tries || 0) + 1;
    if (installPostDraftRequestListener.tries < 60) setTimeout(installPostDraftRequestListener, 1000);
    return;
  }
  const kind = () => (QNA.isInfographicTemplate && QNA.isInfographicTemplate(state.template) ? 'infographic' : 'post');
  let usedAt = Date.now(); // the page the editor used last is the right one when several are open
  const used = () => { usedAt = Date.now(); };
  ['keydown', 'pointerdown', 'focus'].forEach((name) => window.addEventListener(name, used, { capture: true, passive: true }));
  socket.on('post-draft:look', (data, answer) => answer({ kind: kind(), visible: document.visibilityState === 'visible', focused: document.hasFocus(), idleMs: Date.now() - usedAt }));
  socket.on('post-draft:make', async (data, answer) => {
    try {
      if (kind() !== 'post') { answer({ reason: 'infographic' }); return; }
      await QNA.waitForEditorPause(150, 2000);
      if (kind() !== 'post') { answer({ reason: 'infographic' }); return; }
      answer({ image: await QNA.makePostDraftPicture() });
    } catch (error) {
      console.warn('[QNA] draft for the bot not made', error);
      answer({ reason: 'failed' });
    }
  });
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installPostDraftRequestListener = installPostDraftRequestListener;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', installPostDraftRequestListener);
  else installPostDraftRequestListener();
}
if (typeof module !== 'undefined' && module.exports) module.exports = installPostDraftRequestListener;
