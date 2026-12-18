// «التداولات العقارية الأسبوعية» (infographic-realestate-weekly): wrap QNA.setAll so every editor update updates the page's
// shared state and re-renders the 11 managed slots and (v3.14.16) the Arabic count words. One function per file (Rule A1).

import renderRealestateWeeklyValues from './render-realestate-weekly-values.js?v=20261217_v314192';
import renderRealestateWeeklyCountLabels from './render-realestate-weekly-count-labels.js?v=20261217_v314192';
import renderRealestateWeeklyMillionWords from './render-realestate-weekly-million-words.js?v=20261217_v314192';

export default function makeRealestateWeeklySetAll(original, state) {
  return function (values = {}) {
    original(values);
    for (const key of Object.keys(state)) {
      if (typeof values[key] === 'string' || typeof values[key] === 'number') {
        state[key] = String(values[key]);
      }
    }
    renderRealestateWeeklyValues(state);
    renderRealestateWeeklyCountLabels(state);
    renderRealestateWeeklyMillionWords(state); // v3.14.191
  };
}
