window.QNA = window.QNA || {};

// v3.10.47 — applies the admin's new export-format choice to pages that are already open
// (server event «export-format:settings-changed»). Waits up to 10 s for the chat socket.
window.QNA.listenExportFormatSettingsChanges = function listenExportFormatSettingsChanges() {
  if (window.QNA.exportFormatListenerInstalled) return;
  const attach = (socket) => {
    if (!socket || typeof socket.on !== 'function' || window.QNA.exportFormatListenerInstalled) return false;
    window.QNA.exportFormatListenerInstalled = true;
    socket.on('export-format:settings-changed', (settings) => {
      if (typeof window.QNA.applyExportFormatSettings === 'function') window.QNA.applyExportFormatSettings(settings);
    });
    return true;
  };
  if (attach(window.QNA.chatSocket)) return;
  let tries = 0;
  const timer = setInterval(() => {
    tries += 1;
    if (attach(window.QNA.chatSocket) || tries >= 40) clearInterval(timer);
  }, 250);
};
