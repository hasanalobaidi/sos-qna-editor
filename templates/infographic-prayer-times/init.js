import { setPrayerValues } from './set-prayer-values.js';
import { readyPrayer } from './ready-prayer.js';

let resolveInit;
const initPromise = new Promise(resolve => { resolveInit = resolve; });

const values = {};

window.QNA = {
  setAll: setPrayerValues,
  ready: async () => {
    await initPromise;
    await readyPrayer();
    document.documentElement.dataset.exportReady = '1';
    return true;
  }
};

async function initPrayerTimes() {
  try {
    const meta = await (await fetch('/sos-qna-editor/templates/infographic-prayer-times/meta.json')).json();
    try {
      Object.assign(values, JSON.parse(new URLSearchParams(location.search).get('infographicFields') || '{}'));
    } catch {}
    for (const [key, field] of Object.entries(meta.fields)) {
      if (values[key] === undefined) values[key] = field.default || '';
    }
    for (const [key, value] of new URLSearchParams(location.search)) {
      values[key] = value;
    }
    setPrayerValues(values);
    setInterval(setPrayerValues, 30000);
  } finally {
    resolveInit();
  }
}

initPrayerTimes();
