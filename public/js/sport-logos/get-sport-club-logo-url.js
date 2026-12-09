window.QNA = window.QNA || {};

// URL of a club crest inside the sport-logo static mount. The crest PNGs are pre-trimmed to
// their ink box, so the file's own size IS the render size — never re-fit or pad them.
window.QNA.getSportClubLogoUrl = function getSportClubLogoUrl(competition, club) {
  if (!competition || !club || !club.file) return '';
  const rev = club.rev ? '?v=' + encodeURIComponent(club.rev) : '';
  return '/sos-qna-editor/sport-logos-static/' + encodeURIComponent(competition.folder) + '/' + encodeURIComponent(club.file) + rev;
};
