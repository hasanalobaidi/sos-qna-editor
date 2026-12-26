// v3.12.96 — «أسعار المعادن اليوم» English Instagram: QNA.setAll that also redraws the changes / prices the English
// way (render-metals-daily-en-values.js) — the English twin of make-metals-daily-set-all.js. One function per file (Rule A1).

import renderMetalsDailyEnValues from './render-metals-daily-en-values.js?v=20261031_1';

export default function makeMetalsDailyEnSetAll(original, state) {
  return function (values = {}) {
    original(values);
    for (const key of Object.keys(state)) if (typeof values[key] === 'string') state[key] = values[key];
    renderMetalsDailyEnValues(state);
  };
}
