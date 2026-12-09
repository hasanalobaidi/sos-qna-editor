window.QNA = window.QNA || {};

// One competition out of the loaded manifests, by its competitionId.
window.QNA.getSportCompetition = function getSportCompetition(competitionId) {
  const all = window.QNA.sportClubs || [];
  return all.find(c => c && c.competitionId === competitionId) || null;
};
