// Builds the id -> crest lookup the row renderer needs. The crest PNGs are pre-trimmed to their
// ink box, so the manifest's width/height ARE the render size - never re-fit them here.
export async function loadStandingsClubs(competitionFolder) {
  const byId = {};
  try {
    const res = await fetch('/api/sport-clubs');
    const data = await res.json();
    const competition = (data.competitions || []).find(c => c.folder === competitionFolder)
      || (data.competitions || [])[0];
    if (!competition) return byId;
    for (const club of competition.clubs) {
      byId[club.id] = {
        nameAr: club.nameAr,
        width: club.width,
        height: club.height,
        logoUrl: '/sos-qna-editor/sport-logos-static/' + encodeURIComponent(competition.folder) + '/' + encodeURIComponent(club.file)
          + (club.rev ? '?v=' + encodeURIComponent(club.rev) : '')
      };
    }
  } catch (err) {
    // A missing manifest must not blank the table: names and numbers still print without crests.
  }
  return byId;
}
