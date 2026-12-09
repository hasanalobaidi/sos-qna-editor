// v3.13.62 — «أسعار المعادن في الأسبوع» (redesign): the page's QNA.setAll. The original (init-fixed-infographic.js) draws
// and fits the ordinary fields (headline, date line); then the nine managed values are updated from what was sent and
// drawn again (render-metals-weekly-range-values.js). state is shared and changed in place. One function per file.

import renderMetalsWeeklyRangeValues from './render-metals-weekly-range-values.js?v=20261126_pct_2';

export default function makeMetalsWeeklyRangeSetAll(original, state) {
  return function (values = {}) {
    original(values);
    for (const key of Object.keys(state)) if (typeof values[key] === 'string') state[key] = values[key];
    renderMetalsWeeklyRangeValues(state);
  };
}
