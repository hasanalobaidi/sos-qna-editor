window.QNA = window.QNA || {};

// Asks the server whether the admin has the main Infographics dropdown enabled.
// Returns true/false, or null when the server could not be reached (caller keeps the last state).
window.QNA.fetchInfographicsEnabled = async function fetchInfographicsEnabled() {
  try {
    const res = await fetch(`/api/infographics/enabled?t=${Date.now()}`, { cache: 'no-store' });
    if (!res.ok) return null;
    const data = await res.json();
    return data.enabled !== false;
  } catch (_) {
    return null;
  }
};
