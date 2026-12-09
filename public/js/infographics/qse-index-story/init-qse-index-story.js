// Import guarantees that the existing setAll / ready API exists before the Story hook.
import '../init-fixed-infographic.js?v=20260927_stock_pairs_2';
import renderQseIndexStory from './render-qse-index-story.js';
import setQseIndexStoryValues from './set-qse-index-story-values.js';
import installBaselineWatch from '../baseline/install-baseline-watch.js';

export default async function initQseIndexStory() {
  if (!window.QNA || typeof window.QNA.setAll !== 'function') {
    console.warn('[QNA] Opening Story setAll missing');
    return;
  }
  const params = new URLSearchParams(location.search);
  let supplied = {};
  try { supplied = JSON.parse(params.get('infographicFields') || '{}'); }
  catch (error) { console.warn('[QNA] Opening Story URL fields invalid', error); }
  if (!supplied || typeof supplied !== 'object' || Array.isArray(supplied)) supplied = {};
  const values = {};
  for (const key of ['direction', 'arrow', 'sector0', 'sector1', 'sector2', 'sector3', 'sector4', 'sector5', 'sector6']) {
    values[key] = String(supplied[key] ?? params.get(key) ?? '');
  }
  window.QNA.setAll = setQseIndexStoryValues.bind(null, window.QNA.setAll, values);
  window.QNA.initQseIndexStory = initQseIndexStory;
  renderQseIndexStory(values);
  installBaselineWatch(document);
  await document.fonts.ready;
  window.QNA.setAll({});
  document.fonts.addEventListener('loadingdone', window.QNA.setAll.bind(null, {}));
}
initQseIndexStory();
