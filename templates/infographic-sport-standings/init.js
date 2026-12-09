import { setStandingsValues } from './set-standings-values.js';
import { readyStandings } from './ready-standings.js';
import { loadStandingsClubs } from './load-standings-clubs.js';
import { loadTemplateFonts } from './load-template-fonts.js';
import { fetchInitialStandings } from './fetch-initial-standings.js';

let resolveInit;
const initPromise = new Promise(resolve => { resolveInit = resolve; });

const values = {};
let meta = null;
let clubsById = null;

window.QNA = {
  setAll: v => {
    if (v && typeof v === 'object') Object.assign(values, v);
    if (meta && clubsById) {
      setStandingsValues(values, meta.geometry, clubsById);
    }
  },
  ready: async () => {
    await initPromise;
    await readyStandings();
    document.documentElement.dataset.exportReady = '1';
    return true;
  }
};

async function initSportStandings() {
  try {
    meta = await (await fetch('/sos-qna-editor/templates/infographic-sport-standings/meta.json')).json();
    try {
      const parsed = JSON.parse(new URLSearchParams(location.search).get('infographicFields') || '{}');
      if (parsed && typeof parsed === 'object') Object.assign(values, parsed);
    } catch {}

    for (const [key, field] of Object.entries(meta.fields)) {
      if (values[key] === undefined) values[key] = field.default || '';
    }
    for (const [key, value] of new URLSearchParams(location.search)) {
      if (key !== 'infographicFields') values[key] = value;
    }

    // Fonts first: the headline and the points column print in DIN Heavy, and painting them in a
    // fallback face causes a visible reflow and can be captured by an export that fires early.
    await loadTemplateFonts();
    clubsById = await loadStandingsClubs(meta.competitionFolder);

    if (typeof values.standings === 'string') {
      try { values.standings = JSON.parse(values.standings); } catch (_) {}
    }

    setStandingsValues(values, meta.geometry, clubsById);

    // Empty table -> fill it from the official source, the way مواقيت الصلاة fills itself on open.
    // Skipped when the editor already supplied rows, so a sync never overwrites someone's edits.
    const hasRows = (() => {
      const s = values.standings;
      if (Array.isArray(s)) return s.length > 0;
      return false;
    })();

    if (!hasRows) {
      const live = await fetchInitialStandings(meta.competitionFolder);
      if (live) {
        values.standings = live.rows;
        if (live.round) values.round = String(live.round);
        window.QNA.liveSync = live;
        try {
          if (window.parent && window.parent !== window && window.parent.infographicValues) {
            window.parent.infographicValues.standings = live.rows;
            if (live.round && !window.parent.infographicValues.round) {
              window.parent.infographicValues.round = String(live.round);
            }
          }
        } catch (_) {}
        setStandingsValues(values, meta.geometry, clubsById);
      }
    }
  } finally {
    resolveInit();
  }
}

initSportStandings();
