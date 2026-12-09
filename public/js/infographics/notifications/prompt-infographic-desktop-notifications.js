window.QNA = window.QNA || {};

// Prompts the user once to enable desktop notifications for new infographics if permission is still default.
window.QNA.promptInfographicDesktopNotifications = async function promptInfographicDesktopNotifications() {
  try {
    if (!('Notification' in window)) return false;
    if (Notification.permission !== 'default') return Notification.permission === 'granted';

    // Only prompt after user has interacted with the document
    const res = await Notification.requestPermission();
    return res === 'granted';
  } catch (_) {
    return false;
  }
};
