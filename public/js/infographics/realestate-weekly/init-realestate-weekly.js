// «التداولات العقارية الأسبوعية» (الثوابت / Nov 2026 / اسبوعي — infographic-realestate-weekly): page start-up.
// Reads URL values first (for headless export), wraps QNA.setAll for editor preview updates, and aligns all [data-baseline]
// slots (11 dynamic fields + the Arabic count words, v3.14.16) to their exact baselines on the 1080×1350 plate.
// One function per file (Rule A1).

import renderRealestateWeeklyValues from './render-realestate-weekly-values.js?v=20261217_v314192';
import renderRealestateWeeklyCountLabels from './render-realestate-weekly-count-labels.js?v=20261217_v314192';
import readRealestateWeeklyUrlValues from './read-realestate-weekly-url-values.js?v=20261217_v314192';
import makeRealestateWeeklySetAll from './make-realestate-weekly-set-all.js?v=20261217_v314192';
import renderRealestateWeeklyMillionWords from './render-realestate-weekly-million-words.js?v=20261217_v314192';
import installBaselineWatch from '../baseline/install-baseline-watch.js';

export default function initRealestateWeekly() {
  if (!window.QNA || typeof window.QNA.setAll !== 'function') {
    console.warn('[QNA] «التداولات العقارية الأسبوعية»: QNA.setAll missing — init-fixed-infographic.js must load first');
    return false;
  }
  const state = readRealestateWeeklyUrlValues();
  window.QNA.setAll = makeRealestateWeeklySetAll(window.QNA.setAll, state);
  renderRealestateWeeklyValues(state);
  renderRealestateWeeklyCountLabels(state);
  renderRealestateWeeklyMillionWords(state); // v3.14.191
  installBaselineWatch(document);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => window.QNA.setAll({}));
  // v3.14.16: a row word sits next to its number's drawn width, so place the words again whenever a font finishes loading.
  if (document.fonts && typeof document.fonts.addEventListener === 'function') document.fonts.addEventListener('loadingdone', () => renderRealestateWeeklyCountLabels(state));
  return true;
}

initRealestateWeekly();
