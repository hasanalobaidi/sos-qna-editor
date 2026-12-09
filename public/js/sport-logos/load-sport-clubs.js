window.QNA = window.QNA || {};

// Fetches the sport-club manifests once and caches them on window.QNA.sportClubs.
window.QNA.loadSportClubs = async function loadSportClubs() {
  if (window.QNA.sportClubs) return window.QNA.sportClubs;
  try {
    const res = await fetch('/api/sport-clubs', { credentials: 'same-origin' });
    if (!res.ok) throw new Error('sport clubs request failed: ' + res.status);
    const data = await res.json();
    window.QNA.sportClubs = Array.isArray(data.competitions) ? data.competitions : [];
  } catch (err) {
    window.QNA.sportClubs = [];
  }
  return window.QNA.sportClubs;
};
