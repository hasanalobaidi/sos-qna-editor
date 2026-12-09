import { buildMatchCrest } from './build-match-crest.js';
import { buildMatchStadium } from './build-match-stadium.js';
import { getMatchState } from './get-match-state.js';
import { buildMatchScore } from './build-match-score.js';

// Repaints the whole card. Two crests, two names, a stadium and - depending on the state - a score.
export function setMatchValues(values, meta, assets) {
  const host = document.getElementById('layers');
  const canvas = document.getElementById('matchCanvas');
  if (!host || !canvas) return;
  host.replaceChildren();

  const state = getMatchState(meta, values.state);
  if (state) {
    canvas.style.backgroundImage =
      "url('/sos-qna-editor/templates/infographic-match-state/assets/" + state.background + "')";
  }

  const g = meta.geometry;
  buildMatchCrest(host, g, 'right', values.homeClub, assets.clubs);
  buildMatchCrest(host, g, 'left', values.awayClub, assets.clubs);
  buildMatchStadium(host, g, values.stadium, assets.stadiums);

  // Score layout is per state and each was measured from its own sample. 'none' draws nothing.
  if (state && state.score && state.score !== 'none') {
    buildMatchScore(host, g, state.score, values.homeScore, values.awayScore);
  }
}
