window.QNA = window.QNA || {};

// Sends a test infographic notification from the admin control panel.
// Returns the delivery summary, or null on error.
window.QNA.sendAdminTestInfographicNotification = async function sendAdminTestInfographicNotification(payload) {
  try {
    const res = await fetch('/api/admin/infographics/notifications/test', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload || {})
    });
    if (!res.ok) return null;
    const data = await res.json();
    return (data && data.result) || null;
  } catch (_) {
    return null;
  }
};
