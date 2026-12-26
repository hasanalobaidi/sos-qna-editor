window.QNA = window.QNA || {};

// One line per fixture for the picker: teams, then date/time or the score if it has been played,
// and a warning marker when the venue could not be matched to a drawing we hold.
window.QNA.describeFixture = function describeFixture(fixture) {
  const teams = fixture.homeNameAr + ' × ' + fixture.awayNameAr;
  const when = fixture.played
    ? '(' + fixture.homeScore + ' - ' + fixture.awayScore + ')'
    : [window.QNA.formatFixtureDate(fixture.date), fixture.time].filter(Boolean).join(' ');
  const venue = fixture.stadiumMatched ? fixture.stadiumNameAr : '⚠️ ملعب غير معروف';
  return [teams, when, venue].filter(Boolean).join('  ·  ');
};
