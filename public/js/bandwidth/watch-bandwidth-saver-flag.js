// v3.13.40 — Pages WITHOUT the editor's connection watch (infographics archive, video archive) learn the «bandwidth
// saver» flag here: /api/version-lite (≈80 bytes) shortly after load and every 5 min while the tab is visible.
// When the connection watch is present it already sets the flag every 20 s, so this does nothing.
// One function per file (QNA rule).
function watchBandwidthSaverFlag() {
  window.QNA = window.QNA || {};
  if (window.QNA.bandwidthSaverFlagWatch) return true;
  window.QNA.bandwidthSaverFlagWatch = true;
  const read = () => {
    if (window.QNA.connectionWatchInstalled || document.hidden) return;
    fetch('/api/version-lite', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((info) => { if (info) window.QNA.bandwidthSaver = Boolean(info.saver); })
      .catch(() => { /* keep the last value; the flag only ever slows background checks */ });
  };
  setTimeout(read, 1500);
  setInterval(read, 5 * 60 * 1000);
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.watchBandwidthSaverFlag = watchBandwidthSaverFlag;
  watchBandwidthSaverFlag();
}
