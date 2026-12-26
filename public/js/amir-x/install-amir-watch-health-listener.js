window.QNA = window.QNA || {};

// v3.11.05 — listens for notices about the Amir X MONITOR on their own event, 'amir:watch-health'
// (separate from the new-post alert, 'amir:new-post' — Hasan 2026-10-17). Shows the quiet grey
// card only on the admin's page (isAmirWatchHealthViewer); every other page drops it. Reuses the
// chat socket (get-amir-chat-socket.js); retried while the chat widget is still loading.
window.QNA.installAmirWatchHealthListener = function installAmirWatchHealthListener(attempt) {
  if (window.QNA.amirWatchHealthInstalled) return true;
  const socket = typeof window.QNA.getAmirChatSocket === 'function' ? window.QNA.getAmirChatSocket() : null;
  if (!socket) {
    const tries = (attempt || 0) + 1;
    if (tries < 40) setTimeout(function () { window.QNA.installAmirWatchHealthListener(tries); }, 500);
    else console.warn('[QNA] Amir watch-health listener: no chat socket');
    return false;
  }
  window.QNA.amirWatchHealthInstalled = true;
  socket.on('amir:watch-health', function (notice) {
    const allowed = typeof window.QNA.isAmirWatchHealthViewer === 'function' && window.QNA.isAmirWatchHealthViewer();
    if (!allowed) {
      console.warn('[QNA] Amir watch notice dropped: admin only');
      return;
    }
    if (typeof window.QNA.showAmirHealthNotice === 'function') window.QNA.showAmirHealthNotice(notice);
  });
  return true;
};
