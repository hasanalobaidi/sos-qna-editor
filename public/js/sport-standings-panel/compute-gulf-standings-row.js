window.QNA = window.QNA || {};

// Computes drawn, goal difference, and points from played, won, lost, for, against.
window.QNA.computeGulfStandingsRow = function computeGulfStandingsRow(row) {
  const p = Number(row.played) || 0;
  const w = Number(row.won) || 0;
  const l = Number(row.lost) || 0;
  const gf = Number(row.forGoals !== undefined ? row.forGoals : (row.for || 0));
  const ga = Number(row.against) || 0;

  const d = Math.max(0, p - w - l);
  const diff = gf - ga;
  const pts = (w * 3) + d;

  return {
    drawn: d,
    goalDiff: diff,
    points: pts
  };
};
