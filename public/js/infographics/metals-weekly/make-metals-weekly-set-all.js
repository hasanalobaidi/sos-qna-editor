// «أسعار المعادن في الأسبوع»: the page's QNA.setAll. The original (init-fixed-infographic.js) draws and fits the ordinary
// fields (the week's date line); then the six managed prices are updated from what was sent and drawn again
// (render-metals-weekly-values.js). state is the page's shared value object, changed in place. One function per file.

import renderMetalsWeeklyValues from './render-metals-weekly-values.js?v=20261104_1';

export default function makeMetalsWeeklySetAll(original, state) {
  return function (values = {}) {
    original(values);
    for (const key of Object.keys(state)) if (typeof values[key] === 'string') state[key] = values[key];
    renderMetalsWeeklyValues(state);
  };
}
