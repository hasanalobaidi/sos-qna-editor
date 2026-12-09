// v3.12.30 — «أسعار أهم العملات»: place every `[data-baseline]` box of the page on its baseline (the date and the 18
// prices) with the shared baseline/align-text-to-baseline.js. Used by realign-currencies-daily-after-fonts.js after the
// real DIN Bold loads and on every later 'loadingdone'. One function per file (Rule A1).

import alignTextToBaseline from '../baseline/align-text-to-baseline.js';

export default function alignCurrenciesDailyBaselines(root = document) {
  root.querySelectorAll('[data-baseline]').forEach(el => alignTextToBaseline(el, parseFloat(el.dataset.baseline)));
}
