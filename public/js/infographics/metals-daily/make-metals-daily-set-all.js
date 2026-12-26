// v3.12.11 — «أسعار المعادن اليوم»: the page's QNA.setAll. The original (init-fixed-infographic.js) draws
// and fits the ordinary fields; then the nine managed values are updated from what was sent and drawn
// again (render-metals-daily-values.js). state is the page's shared value object, changed in place.
// One function per file (Rule A1).

import renderMetalsDailyValues from './render-metals-daily-values.js?v=20261026_1';

export default function makeMetalsDailySetAll(original, state) {
  return function (values = {}) {
    original(values);
    for (const key of Object.keys(state)) if (typeof values[key] === 'string') state[key] = values[key];
    renderMetalsDailyValues(state);
  };
}
