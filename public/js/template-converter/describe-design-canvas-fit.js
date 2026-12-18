// Says, the moment a design is selected, whether it can become a template at all.
//
// The size rule is the one refusal a designer cannot act on after the fact: the background is
// flattened at the DESIGN's export size while meta.json copies the same layers' coordinates, so
// the two only agree when the design is already the template canvas — and the converter refuses
// to scale, because scaling moves every box by a rounding error (v2.72.3). A design drawn at
// 1600×1200 has to be redrawn, not adjusted.
//
// Which is exactly why it must not be discovered by pressing Convert on finished work. The
// design's own size was already printed here as a fact with no verdict attached; it now says
// whether that size is the right one, in the same glance, before any roles are assigned.
import { formatArabicCount } from '../image-editor/format-arabic-count.js';
export function describeDesignCanvasFit(design, layerCount, target = {}) {
  // «5 عنصر» is the machine-written shape; Arabic counts in four.
  const width = Number(design.exportWidth || 0);
  const height = Number(design.exportHeight || 0);
  const targetWidth = Number(target.width || 1080);
  const targetHeight = Number(target.height || 1350);
  const ok = width === targetWidth && height === targetHeight;

  const size = `${width}×${height}`;
  const count = formatArabicCount(layerCount, {
    one: 'عنصر واحد', two: 'عنصران', few: 'عناصر', many: 'عنصراً'
  });

  return {
    ok,
    text: ok
      ? `${size} — ${count} · المقاس مطابق لمقاس القالب`
      : `${size} — ${count} · لا يمكن تحويله: مقاس القالب ${targetWidth}×${targetHeight}. `
        + 'أعد رسم التصميم على هذا المقاس من قائمة مقاس اللوحة في ستوديو التصميم.'
  };
}
