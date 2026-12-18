window.QNA = window.QNA || {};

// Requests browser notification permission if not already determined.
// Returns a Promise resolving to true if granted, false otherwise.
window.QNA.requestInfographicNotificationPermission = async function requestInfographicNotificationPermission() {
  try {
    if (!('Notification' in window)) return false;
    if (Notification.permission === 'granted') return true;
    if (Notification.permission === 'denied') return false;

    const res = await Notification.requestPermission();
    return res === 'granted';
  } catch (_) {
    return false;
  }
};
