window.QNA = window.QNA || {};

// Only five numbers per team are real inputs. The other three are arithmetic, so the editor never
// types them and can never get them wrong:
//   تعادل = لعب − فاز − خسر      الفرق = له − عليه      النقاط = فاز×3 + تعادل
// Verified against every row of Hasan's round-4 sample.
window.QNA.computeStandingsRow = function computeStandingsRow(row) {
  const n = v => { const x = Number(v); return Number.isFinite(x) && x >= 0 ? x : 0; };
  const played = n(row.played), won = n(row.won), lost = n(row.lost);
  const forGoals = n(row.forGoals), against = n(row.against);
  const drawn = Math.max(0, played - won - lost);
  return {
    ...row,
    played, won, lost, drawn,
    forGoals, against,
    goalDiff: forGoals - against,
    points: won * 3 + drawn,
    invalid: (won + lost) > played
  };
};
