// v3.11.45 — Portrait style per slot (Hasan 2026-10-19):
//   <photo key>Style       'circle' — the photo inside a framed circle (default for new builder infographics; the editor
//                          writes it, see ensure-builder-portrait-style-values.js) | 'cutout' — the cut-out figure
//                          («تفريغ الأرضية», grey person icon while empty). Missing = 'cutout', so infographics saved
//                          before v3.11.45 look exactly as they were.
//   <photo key>Frame       'dotted' (default) | 'solid' | 'double' | 'thick' — the circle always has a frame
//   <photo key>FrameColor  '#A7A9AC' light grey (default) or any #rrggbb
// The photo's «حجم الصورة» / «موضع الصورة العمودي» (<key>Scale / <key>OffsetY) apply in both styles;
// «موضع الصورة الأفقي» (<key>OffsetX px, v3.11.46) moves the photo sideways inside the circle.
// Also: a caption unit holding a portrait hides only when «إخفاء» is set on it — an empty «اللقب» no longer hides
// the name, the role and the photo with it.
import { drawBuilderPortraitFrame } from './draw-builder-portrait-frame.js';

export function applyBuilderPortraitStyles(values = {}) {
  for (const circle of document.querySelectorAll('.builder-portrait-circle[data-circle-for]')) {
    const key = circle.dataset.circleFor;
    const spec = circle.__spec || {};
    const style = values[key + 'Style'] === 'circle' ? 'circle' : 'cutout';
    const slot = document.querySelector(`.builder-portrait[data-key="${key}"]`);
    if (slot) slot.style.display = style === 'cutout' ? '' : 'none';
    circle.style.display = style === 'circle' ? '' : 'none';
    for (const o of document.querySelectorAll(`[data-cutout-for="${key}"]`)) o.style.visibility = style === 'cutout' ? '' : 'hidden';
    const src = typeof values[key] === 'string' ? values[key].trim() : '';
    const photo = circle.querySelector('.builder-portrait-circle__photo');
    if (src) { if (photo.getAttribute('src') !== src) photo.src = src; photo.style.display = 'block'; }
    else { photo.removeAttribute('src'); photo.style.display = 'none'; }
    const scale = Number(values[key + 'Scale']) || 100;
    const offset = Number(values[key + 'OffsetY']) || 0;
    const shiftX = Number(values[key + 'OffsetX']) || 0;
    photo.style.transform = `translate(${shiftX}px, ${offset}px) scale(${scale / 100})`;
    const d = parseFloat(circle.style.width) || (spec.circle ? spec.circle[2] - spec.circle[0] : 200);
    drawBuilderPortraitFrame(circle.querySelector('.builder-portrait-circle__frame'), d, values[key + 'Frame'], values[key + 'FrameColor']);
  }
  for (const unit of document.querySelectorAll('#builderTexts .builder-unit[data-portrait-unit]')) {
    const v = values[unit.dataset.key + 'Hidden'];
    unit.classList.toggle('is-hidden', v === true || v === '1');
  }
}
