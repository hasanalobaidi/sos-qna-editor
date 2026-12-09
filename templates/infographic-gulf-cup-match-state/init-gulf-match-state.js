import { gulfTemplateState } from './gulf-template-state.js';
import { setGulfMatchValues } from './set-gulf-match-values.js';
import { loadGulfMatchAssets } from './load-gulf-match-assets.js';
import { loadGulfTemplateFonts } from './load-gulf-template-fonts.js';

// Loads meta, merges the URL's field values over the defaults, loads fonts and assets, paints.
// Never rejects: ready() awaits this, and a failed init must still let the export path finish
// rather than hang.
export async function initGulfMatchState() {
  const s = gulfTemplateState;
  try {
    s.meta = await (await fetch('/sos-qna-editor/templates/infographic-gulf-cup-match-state/meta.json')).json();
    const params = new URLSearchParams(location.search);
    try {
      const parsed = JSON.parse(params.get('infographicFields') || '{}');
      if (parsed && typeof parsed === 'object') Object.assign(s.values, parsed);
    } catch (_) { /* malformed fields - defaults below still apply */ }
    for (const [key, field] of Object.entries(s.meta.fields)) {
      if (s.values[key] === undefined) s.values[key] = field.default || '';
    }
    for (const [key, value] of params) {
      if (key !== 'infographicFields') s.values[key] = value;
    }
    await loadGulfTemplateFonts();
    s.assets = await loadGulfMatchAssets(s.meta.competitionFolder, s.meta.stadiumFolder);
    setGulfMatchValues(s.values, s.meta, s.assets);
  } catch (err) {
    console.error('infographic-gulf-cup-match-state init failed:', err);
  }
}
