window.QNA = window.QNA || {};

// Saves the admin settings for infographic archive notifications.
// Returns the saved settings object, or null on error.
window.QNA.saveAdminInfographicNotificationsSettings = async function saveAdminInfographicNotificationsSettings(settings) {
  try {
    const res = await fetch('/api/admin/infographics/notifications/settings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(settings || {})
    });
    if (!res.ok) return null;
    const data = await res.json();
    return (data && data.settings) || null;
  } catch (_) {
    return null;
  }
};
