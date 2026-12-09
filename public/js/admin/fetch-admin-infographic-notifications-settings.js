window.QNA = window.QNA || {};

// Fetches the current admin settings for infographic archive notifications.
// Returns the settings object, or null on network error.
window.QNA.fetchAdminInfographicNotificationsSettings = async function fetchAdminInfographicNotificationsSettings() {
  try {
    const res = await fetch('/api/admin/infographics/notifications/settings', {
      headers: { 'Accept': 'application/json' }
    });
    if (!res.ok) return null;
    const data = await res.json();
    return (data && data.settings) || null;
  } catch (_) {
    return null;
  }
};
