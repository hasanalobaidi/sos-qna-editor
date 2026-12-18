// Page bootstrap for «موجز الأخبار» (infographic-mojaz-daily & infographic-mojaz-daily-story).
// Hooks window.QNA.setAll and window.QNA.ready so initial URL params, live editor updates,
// late webfont loads, and headless exports all render and baseline-align deterministically.
// One function per file (Rule A1).

import './normalize-mojaz-body-text.js?v=20261127_mojaz_10';
import './wrap-mojaz-body-lines.js?v=20261127_mojaz_10';
import './justify-mojaz-line-with-kashidas.js?v=20261127_mojaz_10';
import './build-mojaz-justified-lines.js?v=20261127_mojaz_10';
import './get-mojaz-safe-bounds.js?v=20261127_mojaz_10';
import './get-mojaz-preview-text.js?v=20261127_mojaz_10';
import './get-default-mojaz-items.js?v=20261127_mojaz_10';
import './parse-mojaz-items.js?v=20261127_mojaz_10';
import './measure-mojaz-card-height.js?v=20261127_mojaz_10';
import './assign-mojaz-group-cells.js?v=20261128_mojaz_16'; // v3.14.85
import './place-mojaz-cells-equal-gaps.js?v=20261128_mojaz_16'; // v3.14.85
import './assign-mojaz-compact-cells.js?v=20261128_mojaz_16'; // v3.14.85
import './compute-mojaz-group-layout.js?v=20261128_mojaz_16'; // v3.14.85
import './shrink-mojaz-preview-items.js?v=20261128_mojaz_16'; // v3.14.86
import './compute-mojaz-auto-layout.js?v=20261128_mojaz_16';
import './order-mojaz-items-by-visual-grid.js?v=20261127_mojaz_10';
import './snap-mojaz-box-position.js?v=20261127_mojaz_10';
import './install-mojaz-canvas-drag.js?v=20261127_mojaz_10';
import './fit-mojaz-card-elements.js?v=20261128_mojaz_16';
import installBaselineWatch from '../baseline/install-baseline-watch.js';
import renderMojazDailyCards from './render-mojaz-daily-cards.js?v=20261128_mojaz_16';

export default async function initMojazDailyPage() {
  installBaselineWatch();

  // v3.14.78 — export race fix (Hasan, 27 Nov 2026: «boxes not showing in the exported png»). The generic
  // init-fixed-infographic ready() could answer BEFORE this page drew its boxes (it only swapped ready() in after
  // its own meta.json fetch), so Method 1 snapshots sometimes caught an empty canvas. Install a ready() right away
  // that waits for this page's first render, then hands over to the full ready() below.
  const origSetAll = window.QNA && window.QNA.setAll;
  const origReady = window.QNA && window.QNA.ready;
  let resolveMojazInit;
  const mojazInit = new Promise(resolve => { resolveMojazInit = resolve; });
  window.QNA = window.QNA || {};
  window.QNA.ready = async () => {
    await mojazInit;
    return window.QNA.__mojazFullReady();
  };

  let latestValues = {
    headline: 'موجز لأهم أخبار أمس',
    cardBorder: 'gold',
    alignMode: 'top',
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
    console.warn('[QNA] initMojazDailyPage: meta load warning', err);
  }

  const params = new URLSearchParams(location.search);
  let supplied = {};
  try { supplied = JSON.parse(params.get('infographicFields') || '{}'); } catch {}
  for (const [k, v] of Object.entries(supplied)) {
    if (v !== undefined && v !== null) latestValues[k] = String(v);
  }
  for (const key of ['headline', 'cardBorder', 'alignMode', 'gridSnap', 'itemsJson', 'date']) {
    if (supplied[key] === undefined && params.has(key) && params.get(key) !== '') {
      latestValues[key] = params.get(key);
    }
  }

  window.QNA.setAll = (nextValues) => {
    if (nextValues && typeof nextValues === 'object') {
      Object.assign(latestValues, nextValues);
    }
    if (typeof origSetAll === 'function') origSetAll(latestValues);
    renderMojazDailyCards(latestValues);
  };

  window.QNA.__mojazFullReady = async () => {
    if (typeof origReady === 'function') await origReady();
    if (document.fonts && document.fonts.ready) await document.fonts.ready;
    renderMojazDailyCards(latestValues);
    document.documentElement.dataset.exportReady = '1';
    return true;
  };

  window.QNA.ready = window.QNA.__mojazFullReady;
  try {
    renderMojazDailyCards(latestValues);
  } finally {
    resolveMojazInit();
  }
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => renderMojazDailyCards(latestValues));
  }
  if (document.fonts && typeof document.fonts.addEventListener === 'function') {
    document.fonts.addEventListener('loadingdone', () => renderMojazDailyCards(latestValues));
  }
}

initMojazDailyPage();
