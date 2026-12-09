import { gulfTemplateState } from './gulf-template-state.js';
import { readyGulfMatch } from './ready-gulf-match.js';

// window.QNA.ready - resolves only after init has finished AND fonts, plate and images are decoded.
export async function readyGulfTemplate() {
  await gulfTemplateState.initialised;
  await readyGulfMatch();
  document.documentElement.dataset.exportReady = '1';
  return true;
}
