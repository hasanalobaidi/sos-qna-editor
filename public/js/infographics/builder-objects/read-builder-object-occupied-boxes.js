// Read the rendered positions, including existing drag/resize/hide changes, in canvas pixels.
function readBuilderObjectOccupiedBoxes() {
  const QNA = window.QNA || {};
  const doc = QNA.getBuilderCanvasDoc?.();
  const canvas = doc?.getElementById('canvas');
  if (!canvas) { console.warn('[QNA] object placement canvas missing'); return null; }
  const r = canvas.getBoundingClientRect();
  if (!r.width) { console.warn('[QNA] object placement canvas has no width'); return null; }
  const scale = r.width / 1080;
  const boxes = (QNA.listBuilderCanvasTargets?.(doc) || []).map((target) => {
    const b = target.el.getBoundingClientRect();
    return {x:(b.left-r.left)/scale,y:(b.top-r.top)/scale,width:b.width/scale,height:b.height/scale};
  });
  // Portrait and caption are independently adjustable, but keep their intervening space clear.
  let entries = [];
  try { entries = JSON.parse(window.infographicValues?.builderObjects || '[]'); } catch (error) { console.warn('[QNA] placement saved objects invalid', error); }
  for (const entry of Array.isArray(entries) ? entries : []) {
    const elements = [...doc.querySelectorAll('[data-key], [data-field-unit]')].filter((el) => (el.dataset.key || el.dataset.fieldUnit || '').startsWith(entry.key + '_') && el.getClientRects().length && !el.classList.contains('is-hidden'));
    if (!elements.length) continue;
    const rects=elements.map((el)=>el.getBoundingClientRect());
    const x=Math.min(...rects.map((b)=>b.left)), y=Math.min(...rects.map((b)=>b.top));
    boxes.push({x:(x-r.left)/scale,y:(y-r.top)/scale,width:(Math.max(...rects.map((b)=>b.right))-x)/scale,height:(Math.max(...rects.map((b)=>b.bottom))-y)/scale});
  }
  return boxes.filter((b) => b.width > 0 && b.height > 0);
}
if (typeof window !== 'undefined') { window.QNA ||= {}; window.QNA.readBuilderObjectOccupiedBoxes = readBuilderObjectOccupiedBoxes; }
