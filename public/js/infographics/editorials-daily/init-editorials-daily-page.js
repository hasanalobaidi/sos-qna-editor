// Page bootstrap for «افتتاحيات الصحف» (infographic-editorials-daily & infographic-editorials-daily-story).
// Hooks window.QNA.setAll and window.QNA.ready so initial URL params, live editor updates,
// webfont loads, and headless PNG exports render deterministically.
// One function per file (Rule A1).

import './get-editorials-newspapers-catalog.js?v=20261127_ed_8';
import './get-editorials-preview-text.js?v=20261226_v314270';
import './get-default-editorials-items.js?v=20261127_ed_8';
import './normalize-editorials-body-text.js?v=20261127_ed_8';
import './parse-editorials-items.js?v=20261128_ed_12';
import './get-editorials-safe-bounds.js?v=20261127_ed_8';
import './wrap-editorials-body-lines.js?v=20261127_ed_8';
import './justify-editorials-line-with-kashidas.js?v=20261127_ed_8';
import './build-editorials-justified-lines.js?v=20261127_ed_8';
import './measure-editorials-block-height.js?v=20261127_ed_8';
import './stack-editorials-columns-equal-gaps.js?v=20261128_ed_12'; // v3.14.85
import './apply-editorials-column-stacking.js?v=20261128_ed_12'; // v3.14.85
import './compute-editorials-auto-layout.js?v=20261128_ed_12';
import './order-editorials-items-by-visual-grid.js?v=20261127_ed_8';
import './snap-editorials-box-position.js?v=20261127_ed_8';
import './install-editorials-canvas-drag.js?v=20261127_ed_8';
import installBaselineWatch from '../baseline/install-baseline-watch.js';
import renderEditorialsDailyCards from './render-editorials-daily-cards.js?v=20261226_v314270';

export default async function initEditorialsDailyPage() {
  installBaselineWatch();

  // v3.14.78 — export race fix (same as «موجز الأخبار»): the generic init-fixed-infographic ready() could answer
  // BEFORE this page drew its blocks (ready() was only swapped in after the meta.json fetch), so a Method 1 snapshot
  // could export an empty design. Install a ready() at once that waits for the first render, then hands over.
  const origSetAll = window.QNA && window.QNA.setAll;
  const origReady = window.QNA && window.QNA.ready;
  let resolveEditorialsInit;
  const editorialsInit = new Promise(resolve => { resolveEditorialsInit = resolve; });
  window.QNA = window.QNA || {};
  window.QNA.ready = async () => {
    await editorialsInit;
    return window.QNA.__editorialsFullReady();
  };

  let latestValues = {
    headline: 'افتتاحيات الصحف القطرية',
    lastLineAlign: 'center',
    showDivider: '1',
    gridSnap: '1',
    itemsJson: '__DEFAULT__'
  };

  try {
    const tpl = document.documentElement.dataset.template;
    const meta = await (await fetch('/sos-qna-editor/templates/' + tpl + '/meta.json')).json();
    for (const [k, field] of Object.entries(meta.fields || {})) {
      if (field && field.default !== undefined) latestValues[k] = field.default;
    }
  } catch (err) {
    console.warn('[QNA] initEditorialsDailyPage: meta load warning', err);
  }

  const params = new URLSearchParams(location.search);
  let supplied = {};
  try { supplied = JSON.parse(params.get('infographicFields') || '{}'); } catch {}
  for (const [k, v] of Object.entries(supplied)) {
    if (v !== undefined && v !== null) latestValues[k] = String(v);
  }
  for (const key of ['headline', 'lastLineAlign', 'showDivider', 'gridSnap', 'itemsJson', 'date']) {
    if (supplied[key] === undefined && params.has(key) && params.get(key) !== '') {
      latestValues[key] = params.get(key);
    }
  }

  window.QNA.setAll = (nextValues) => {
    if (nextValues && typeof nextValues === 'object') {
      Object.assign(latestValues, nextValues);
    }
    if (typeof origSetAll === 'function') origSetAll(latestValues);
    renderEditorialsDailyCards(latestValues);
  };

  window.QNA.__editorialsFullReady = async () => {
    if (typeof origReady === 'function') await origReady();
    if (document.fonts && document.fonts.ready) await document.fonts.ready;
    // Wait for newspaper masthead images to finish decoding before export capture
    const imgs = Array.from(document.querySelectorAll('.editorials-logo-img'));
    await Promise.all(imgs.map(img => (
      img.complete ? Promise.resolve() : new Promise(res => {
        img.addEventListener('load', res, { once: true });
        img.addEventListener('error', res, { once: true });
      })
    )));
    renderEditorialsDailyCards(latestValues);
    document.documentElement.dataset.exportReady = '1';
    return true;
  };

  window.QNA.ready = window.QNA.__editorialsFullReady;
  try {
    renderEditorialsDailyCards(latestValues);
  } finally {
    resolveEditorialsInit();
  }
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => renderEditorialsDailyCards(latestValues));
  }
  if (document.fonts && typeof document.fonts.addEventListener === 'function') {
    document.fonts.addEventListener('loadingdone', () => renderEditorialsDailyCards(latestValues));
  }
}

initEditorialsDailyPage();
