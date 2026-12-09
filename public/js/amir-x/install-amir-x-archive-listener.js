window.QNA = window.QNA || {};

// v3.11.07 — listens for 'amir:archive-new' (an auto-made Amir X post saved in the posts archive)
// and shows its toast. The server decides who gets it (the Admin panel's new-post audience).
// Reuses the chat socket (get-amir-chat-socket.js); retried while the chat widget is loading.
window.QNA.installAmirXArchiveListener = function installAmirXArchiveListener(attempt) {
  if (window.QNA.amirXArchiveListenerInstalled) return true;
  const socket = typeof window.QNA.getAmirChatSocket === 'function' ? window.QNA.getAmirChatSocket() : null;
  if (!socket) {
    const tries = (attempt || 0) + 1;
    if (tries < 40) setTimeout(function () { window.QNA.installAmirXArchiveListener(tries); }, 500);
    else console.warn('[QNA] Amir X archive listener: no chat socket');
    return false;
  }
  window.QNA.amirXArchiveListenerInstalled = true;
  // v3.11.14 — the auto post could not be made: say so on the first banner.
  socket.on('amir:archive-failed', function () {
    if (typeof window.QNA.markAmirAutoPostFailedOnBanner === 'function') window.QNA.markAmirAutoPostFailedOnBanner();
  });
  socket.on('amir:archive-new', function (item) {
    if (typeof window.QNA.showAmirXArchiveToast === 'function') window.QNA.showAmirXArchiveToast(item);
    // v3.11.13 — the first banner's «جاري تنفيذ البوست» line becomes «تم تنفيذ البوست».
    if (typeof window.QNA.markAmirAutoPostReadyOnBanner === 'function') window.QNA.markAmirAutoPostReadyOnBanner();
  });
  return true;
};
