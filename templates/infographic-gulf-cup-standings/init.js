import { setGulfStandingsValues } from './set-gulf-standings-values.js';
import { readyGulfStandings } from './ready-gulf-standings.js';
import { loadGulfStandingsFlags } from './load-gulf-standings-flags.js';
import { loadGulfStandingsFonts } from './load-gulf-standings-fonts.js';

let resolveInit;
const initPromise = new Promise(resolve => { resolveInit = resolve; });

const values = {};
let meta = null;
let flagsLookup = null;

window.QNA = {
  setAll: v => {
    if (v && typeof v === 'object') Object.assign(values, v);
    if (meta && flagsLookup) {
      setGulfStandingsValues(values, meta.geometry, flagsLookup);
    }
  },
  ready: async () => {
    await initPromise;
    await readyGulfStandings();
    document.documentElement.dataset.exportReady = '1';
    return true;
  }
};

async function initGulfCupStandings() {
  try {
    meta = await (await fetch('/sos-qna-editor/templates/infographic-gulf-cup-standings/meta.json')).json();

    try {
      const parsed = JSON.parse(new URLSearchParams(location.search).get('infographicFields') || '{}');
      if (parsed && typeof parsed === 'object') Object.assign(values, parsed);
    } catch (_) {}

    for (const [key, field] of Object.entries(meta.fields || {})) {
      if (values[key] === undefined && field.default !== undefined) {
        values[key] = field.default;
      }
    }

    for (const [key, value] of new URLSearchParams(location.search)) {
      if (key !== 'infographicFields') values[key] = value;
    }

    await loadGulfStandingsFonts();
    flagsLookup = loadGulfStandingsFlags();

    setGulfStandingsValues(values, meta.geometry, flagsLookup);
    resolveInit();
  } catch (err) {
    console.error('[QNA Gulf Cup Standings] Init error:', err);
    resolveInit();
  }
}

initGulfCupStandings();
