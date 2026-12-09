window.QNA = window.QNA || {};

// Finds a club by id, by Arabic name, or by any alias — tolerant of the spelling variants
// that normalize-club-name folds together.
window.QNA.resolveSportClub = function resolveSportClub(competition, needle) {
  if (!competition || !Array.isArray(competition.clubs) || !needle) return null;
  const norm = window.QNA.normalizeClubName;
  const key = norm(needle);
  const raw = String(needle).trim();
  for (const club of competition.clubs) {
    if (club.id === raw) return club;
    if (norm(club.nameAr) === key) return club;
    if (norm(club.nameShort) === key) return club;
    if ((club.aliases || []).some(a => norm(a) === key)) return club;
  }
  return null;
};
