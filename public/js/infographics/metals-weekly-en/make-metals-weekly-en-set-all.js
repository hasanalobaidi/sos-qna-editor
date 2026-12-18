// v3.14.151 — «Weekly Metal Prices» English Instagram: the page's QNA.setAll. The original (init-fixed-infographic.js)
// draws and fits the ordinary fields (headline, week line); then the nine managed values are updated from what was sent
// and drawn again the English way (render-metals-weekly-en-values.js). state is shared and changed in place.
// One function per file (Rule A1).

import renderMetalsWeeklyEnValues from './render-metals-weekly-en-values.js?v=20261210_1';

export default function makeMetalsWeeklyEnSetAll(original, state) {
  return function (values = {}) {
    original(values);
    for (const key of Object.keys(state)) if (typeof values[key] === 'string') state[key] = values[key];
    renderMetalsWeeklyEnValues(state);
  };
}
