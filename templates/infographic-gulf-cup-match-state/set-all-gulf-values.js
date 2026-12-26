import { gulfTemplateState } from './gulf-template-state.js';
import { setGulfMatchValues } from './set-gulf-match-values.js';

// window.QNA.setAll - the editor pushes new field values here; repaint once meta and assets exist.
export function setAllGulfValues(v) {
  const s = gulfTemplateState;
  if (v && typeof v === 'object') Object.assign(s.values, v);
  if (s.meta && s.assets) setGulfMatchValues(s.values, s.meta, s.assets);
}
