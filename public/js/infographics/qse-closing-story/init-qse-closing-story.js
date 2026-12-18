// Reuse Instagram sorting / change rendering; keep the Story on its IDML baselines.
import '../qse-closing/init-qse-closing.js';
import installBaselineWatch from '../baseline/install-baseline-watch.js';

export default function initQseClosingStory() {
  if (!document.getElementById('infographicCanvas')) {
    console.warn('[QNA] Closing Story canvas missing');
    return;
  }
  window.QNA = window.QNA || {};
  window.QNA.initQseClosingStory = initQseClosingStory;
  installBaselineWatch(document);
}
initQseClosingStory();
