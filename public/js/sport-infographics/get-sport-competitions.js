window.QNA = window.QNA || {};

// Every competition under «رياضة».
window.QNA.getSportCompetitions = function getSportCompetitions() {
  return Array.isArray(window.sportInfographicsCatalog) ? window.sportInfographicsCatalog : [];
};
