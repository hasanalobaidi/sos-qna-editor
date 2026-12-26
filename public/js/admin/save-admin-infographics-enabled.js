window.QNA = window.QNA || {};

// Saves the admin switch for the main Infographics dropdown. Returns the saved state, or null on failure.
window.QNA.saveAdminInfographicsEnabled = async function saveAdminInfographicsEnabled(enabled) {
  try {
    const res = await fetch('/api/admin/infographics/enabled', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ enabled: !!enabled })
    });
    if (!res.ok) return null;
    const data = await res.json();
    return data.enabled !== false;
  } catch (_) {
    return null;
  }
};
