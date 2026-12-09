import { setValues } from './set-values.js';
import { setBackground } from './set-background.js';
import { ready } from './ready.js';

let resolveInit;
const initPromise = new Promise(resolve => { resolveInit = resolve; });

window.QNA = {
  setAll: setValues,
  setBackground,
  ready: async () => {
    await initPromise;
    await ready();
    document.documentElement.dataset.exportReady = '1';
    return true;
  }
};

async function initEconomyReport() {
  try {
    const meta = await (await fetch('/sos-qna-editor/templates/infographic-economy-report/meta.json')).json();
    const values = {};
    for (const [key, field] of Object.entries(meta.fields)) {
      values[key] = field.default || '';
    }

    values.backgroundImage = '/sos-qna-editor/images/infographics-backgrounds/infographics%20BG.png';

    const searchParams = new URLSearchParams(location.search);
    if (searchParams.has('infographicFields')) {
      try {
        Object.assign(values, JSON.parse(searchParams.get('infographicFields')));
      } catch (e) {}
    }
    for (const [key, value] of searchParams) {
      if (key !== 'infographicFields') values[key] = value;
    }

    setValues(values);
  } finally {
    resolveInit();
  }
}

initEconomyReport();
