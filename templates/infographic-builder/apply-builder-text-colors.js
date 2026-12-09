import { findBuilderTextBackgroundPiece } from './find-builder-text-background-piece.js';
import { readBuilderImageMainColor } from './read-builder-image-main-color.js';
import { tintBuilderBackgroundImage } from './tint-builder-background-image.js';

// v3.12.04 — Hasan (2026-10-24): every text with its own background gets «لون النص» / «لون الخلفية» in «⚙️ خيارات».
// Values <key>TextColor / <key>BgColor ('#RRGGBB', '' = as designed). Runs after fitBuilderTextBackgrounds (which puts
// every unit back to its design style first, so a cleared colour returns by itself). Drawn backgrounds get the new
// fill; a part's picture background gets a tinted copy of its picture (only its main colour changes). Each unit
// also carries data-bg-default = its designed background colour, read by the editor's colour menu.
export async function applyBuilderTextColors(values = {}) {
  const ok = (v) => (typeof v === 'string' && /^#[0-9a-f]{6}$/i.test(v) ? v.toUpperCase() : '');
  const jobs = [];
  for (const unit of document.querySelectorAll('#builderTexts .builder-unit[data-key]')) {
    const found = findBuilderTextBackgroundPiece(unit);
    if (!found) continue;
    const key = unit.dataset.key, text = ok(values[key + 'TextColor']), bg = ok(values[key + 'BgColor']);
    if (text) found.leader.style.color = text;
    const piece = found.piece;
    if (!found.part) {
      unit.dataset.bgDefault = ((piece.__piece && piece.__piece.fill && piece.__piece.fill.hex) || '').toUpperCase();
      if (bg) piece.style.background = bg;
      continue;
    }
    const src = (piece.style.borderImageSource.match(/^url\("?(.*?)"?\)$/) || [])[1] || '';
    jobs.push(readBuilderImageMainColor(src).then(async (main) => {
      unit.dataset.bgDefault = main;
      if (!bg || !main || bg === main) return;
      const tinted = await tintBuilderBackgroundImage(src, main, bg);
      const latest = ok((window.__builderValues || values)[key + 'BgColor']); // a newer redraw may have changed it
      if (tinted && piece.isConnected && latest === bg) piece.style.borderImageSource = `url("${tinted}")`;
    }));
  }
  await Promise.all(jobs);
}
