import { buildGulfFlag } from './build-gulf-flag.js';
import { buildGulfName } from './build-gulf-name.js';
import { buildGulfTrophy } from './build-gulf-trophy.js';
import { buildGulfStadium } from './build-gulf-stadium.js';
import { buildGulfScore } from './build-gulf-score.js';
import { getGulfMatchState } from './get-gulf-match-state.js';

// Repaints the whole card: two flags, two names, the trophy, the venue and - on three of the four
// states - the score. The trophy goes down before the stadium so the bowl covers its base.
export function setGulfMatchValues(values, meta, assets) {
  const host = document.getElementById('layers');
  const canvas = document.getElementById('gulfMatchCanvas');
  if (!host || !canvas) return;
  host.replaceChildren();

  const state = getGulfMatchState(meta, values.state);
  if (state) {
    canvas.style.backgroundImage =
      "url('/sos-qna-editor/templates/infographic-gulf-cup-match-state/assets/" + state.background
      + (state.rev ? '?v=' + encodeURIComponent(state.rev) : '') + "')";
  }

  const g = meta.geometry;
  const venue = values.stadium ? assets.stadiums[values.stadium] : null;
  buildGulfTrophy(host, g, !!(venue && venue.url), values.stadium);
  buildGulfFlag(host, g, 'right', values.homeClub, assets.teams);
  buildGulfFlag(host, g, 'left', values.awayClub, assets.teams);
  buildGulfName(host, g, 'right', values.homeClub, assets.teams);
  buildGulfName(host, g, 'left', values.awayClub, assets.teams);
  buildGulfStadium(host, g, values.stadium, assets.stadiums);

  if (state && state.score && state.score !== 'none') {
    buildGulfScore(host, g, values.homeScore, values.awayScore);
  }
}
