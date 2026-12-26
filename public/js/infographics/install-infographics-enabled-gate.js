window.QNA = window.QNA || {};

// Keeps the Infographics dropdown in step with the admin switch:
// on load, live via the socket event 'infographics:enabled', on window focus, and every 60 s as a fallback.
window.QNA.installInfographicsEnabledGate = function installInfographicsEnabledGate() {
  if (window.QNA.infographicsGateInstalled) return;
  window.QNA.infographicsGateInstalled = true;

  window.QNA.refreshInfographicsEnabled();
  window.addEventListener('focus', window.QNA.refreshInfographicsEnabled);
  // v3.13.40 — bandwidth saver: every 5 min instead of 60 s (socket 'infographics:enabled' unchanged).
  setInterval(() => { if (!(window.QNA.shouldSkipBackgroundCheck && window.QNA.shouldSkipBackgroundCheck('infographics-enabled', 5 * 60 * 1000)) && typeof window.QNA.refreshInfographicsEnabled === 'function') window.QNA.refreshInfographicsEnabled(); }, 60000);

  let tries = 0;
  const timer = setInterval(() => {
    tries += 1;
    const socket = window.QNA.chatSocket;
    if (socket) {
      clearInterval(timer);
      socket.on('infographics:enabled', data => window.QNA.applyInfographicsDropdownEnabled(!(data && data.enabled === false)));
      socket.on('connect', window.QNA.refreshInfographicsEnabled);
    } else if (tries >= 40) {
      clearInterval(timer);
    }
  }, 500);
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', window.QNA.installInfographicsEnabledGate);
} else {
  window.QNA.installInfographicsEnabledGate();
}
