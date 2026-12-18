import setFixedInfographicValues from './set-fixed-infographic-values.js?v=20261001_en_nog_1';
import './fix-arabic-monday-hamza.js?v=20260928';
import './get-english-daily-auto-date.js?v=20261001_en_nog_1';
import './get-infographic-auto-date.js?v=20261001_en_nog_1';
import readyFixedInfographic from './ready-fixed-infographic.js';

let resolveInit;
const initPromise = new Promise(resolve => { resolveInit = resolve; });
let currentValues = {};

window.QNA = {
  setAll: (v) => {
    if (v && typeof v === 'object') Object.assign(currentValues, v);
    setFixedInfographicValues(currentValues);
  },
  ready: async () => {
    await initPromise;
    await readyFixedInfographic();
    document.documentElement.dataset.exportReady = '1';
    return true;
  }
};

export default async function initFixedInfographic() {
  try {
    const id = document.documentElement.dataset.template;
    const meta = await (await fetch('/sos-qna-editor/templates/' + id + '/meta.json')).json();
    const values = {};
    for (const [key, field] of Object.entries(meta.fields)) values[key] = field.default || '';
    if ((id === 'infographic-fuel-prices' || id === 'infographic-fuel-prices-story') && typeof window.getInfographicAutoDate === 'function') {
      values.month = window.getInfographicAutoDate(id);
    }
    if (id === 'infographic-fuel-prices-en' && typeof window.getInfographicAutoDate === 'function') {
      values.monthEn = window.getInfographicAutoDate(id);
    }
    const params = new URLSearchParams(location.search);
    let supplied = {};
    try { supplied = JSON.parse(params.get('infographicFields') || '{}'); } catch {}
    for (const key of Object.keys(meta.fields)) {
      if (supplied[key] !== undefined && supplied[key] !== null) values[key] = String(supplied[key]);
      else if (params.has(key)) values[key] = params.get(key);
    }
    for (const [key, val] of Object.entries(supplied)) {
      if (values[key] === undefined && val !== undefined && val !== null) values[key] = String(val);
    }
    currentValues = values;
    setFixedInfographicValues(currentValues);
    await readyFixedInfographic();
    window.__templateReady = true;
    setInterval(() => setFixedInfographicValues(currentValues), 30000);
  } finally {
    resolveInit();
  }
}

initFixedInfographic();
