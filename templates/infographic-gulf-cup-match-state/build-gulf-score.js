import { buildGulfScoreDigit } from './build-gulf-score-digit.js';

// The score: one digit centred under each team name, sharing that name's centre x exactly.
// There is only ONE layout here - the three scoring states are identical apart from the title
// baked into the plate.
//
// Nothing is drawn unless BOTH numbers are present. A half-filled score on a published match
// graphic is worse than no score at all.
export function buildGulfScore(host, geometry, homeScore, awayScore) {
  const g = geometry.score;
  const home = String(homeScore ?? '').trim();
  const away = String(awayScore ?? '').trim();
  if (home === '' || away === '') return;
  buildGulfScoreDigit(host, g, home, 'right');
  buildGulfScoreDigit(host, g, away, 'left');
}
