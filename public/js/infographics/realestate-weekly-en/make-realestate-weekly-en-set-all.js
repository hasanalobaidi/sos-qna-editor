// v3.14.188 — «Weekly Real Estate Transactions» (English): the page's QNA.setAll — the original draws the ordinary fields,
// then the 11 managed values are updated from what was sent and drawn the English way (render-realestate-weekly-en-values.js).
// state is shared and changed in place. One function per file (Rule A1).

import renderRealestateWeeklyEnValues from './render-realestate-weekly-en-values.js?v=20261217_v314192';

export default function makeRealestateWeeklyEnSetAll(original, state) {
  return function (values = {}) {
    original(values);
    for (const key of Object.keys(state)) {
      if (typeof values[key] === 'string' || typeof values[key] === 'number') state[key] = String(values[key]);
    }
    renderRealestateWeeklyEnValues(state);
  };
}
