window.QNA = window.QNA || {};

// Fetches and caches the stadium manifests on window.QNA.sportStadiums.
window.QNA.loadSportStadiums = async function loadSportStadiums() {
  if (window.QNA.sportStadiums) return window.QNA.sportStadiums;
  try {
    const res = await fetch('/api/sport-stadiums', { credentials: 'same-origin' });
    const data = await res.json();
    window.QNA.sportStadiums = Array.isArray(data.regions) ? data.regions : [];
  } catch (err) {
    window.QNA.sportStadiums = [];
  }
  return window.QNA.sportStadiums;
};
