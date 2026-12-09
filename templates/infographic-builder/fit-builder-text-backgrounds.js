import { fitBuilderTextBackground } from './fit-builder-text-background.js';

// v3.11.61 — After the texts are written: every text unit with a drawn background gets its background fitted to
// its text (fit-builder-text-background.js). Runs on every redraw; units with picture backgrounds are unchanged.
export function fitBuilderTextBackgrounds() {
  const units = document.querySelectorAll('#builderTexts .builder-unit');
  let fitted = 0;
  for (const unit of units) {
    try { if (fitBuilderTextBackground(unit)) fitted++; } catch (error) { console.warn('[QNA] text background fit failed', unit.dataset.key, error); }
  }
  return fitted;
}
