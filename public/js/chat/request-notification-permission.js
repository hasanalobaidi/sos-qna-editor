window.QNA = window.QNA || {};

// Ask for browser desktop-notification permission once (only if not already
// decided). Safe to call when the Notification API is unavailable.
window.QNA.requestNotificationPermission = function requestNotificationPermission() {
  try {
    if (!('Notification' in window)) return;
    if (Notification.permission === 'default') {
      Notification.requestPermission().catch(() => {});
    }
  } catch (err) {
    // ignore
  }
};
