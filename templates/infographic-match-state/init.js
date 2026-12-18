import { setMatchValues } from './set-match-values.js';
import { readyMatch } from './ready-match.js';
import { loadMatchAssets } from './load-match-assets.js';
import { loadTemplateFonts } from './load-template-fonts.js';

let resolveInit;
const initPromise = new Promise(resolve => { resolveInit = resolve; });

const values = {};
let meta = null;
let assets = null;

window.QNA = {
  setAll: v => {
    if (v && typeof v === 'object') Object.assign(values, v);
    if (meta && assets) {
      setMatchValues(values, meta, assets);
    }
  },
  ready: async () => {
    await initPromise;
    await readyMatch();
    document.documentElement.dataset.exportReady = '1';
    return true;
  }
};

async function initMatchState() {
  try {
    meta = await (await fetch('/sos-qna-editor/templates/infographic-match-state/meta.json')).json();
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

    await loadTemplateFonts();
    assets = await loadMatchAssets(meta.competitionFolder, meta.stadiumFolder);

    setMatchValues(values, meta, assets);
  } finally {
    resolveInit();
  }
}

initMatchState();
