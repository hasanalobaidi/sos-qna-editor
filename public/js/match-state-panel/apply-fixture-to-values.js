window.QNA = window.QNA || {};

// Copies a chosen fixture into the editor's values. The score is only carried across when the match
// has actually been played - filling 0-0 for an unplayed fixture would be inventing a result.
window.QNA.applyFixtureToValues = function applyFixtureToValues(values, fixture) {
  if (!fixture) return values;
  values.homeClub = fixture.homeClubId || '';
  values.awayClub = fixture.awayClubId || '';
  values.stadium = fixture.stadiumId || '';
  if (fixture.played) {
    values.homeScore = String(fixture.homeScore);
    values.awayScore = String(fixture.awayScore);
  } else {
    values.homeScore = '';
    values.awayScore = '';
  }
  return values;
};
