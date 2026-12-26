// v3.14.211 — «تحديد منطقة»: shows the ORIGINAL picture over the preview and lets the editor drag a box on it.
// The box is kept as shares of the picture ({ x, y, w, h }, 0–1), so it stays exact whatever the height slider moved.
// options: { container (preview box), src, area?, onChange(area | null) }. Returns { stop() }.
function pickAiBackgroundEditArea(options) {
  const opts = options || {};
  if (!opts.container || !opts.src) { console.warn('[QNA] edit area: preview missing'); return { stop() {} }; }
  const layer = document.createElement('div');
  layer.className = 'ai-bg-gen__area';
  layer.id = 'aiBgEditArea';
  const frame = document.createElement('div');
  frame.className = 'ai-bg-gen__area-frame';
  const img = document.createElement('img');
  img.src = opts.src;
  img.alt = '';
  img.draggable = false;
  const box = document.createElement('div');
  box.className = 'ai-bg-gen__area-box';
  const hint = document.createElement('div');
  hint.className = 'ai-bg-gen__area-hint';
  hint.textContent = 'اسحب لتحديد الجزء المطلوب تعديله';
  frame.append(img, box);
  layer.append(frame, hint);
  opts.container.appendChild(layer);
  const draw = (area) => {
    box.hidden = !area;
    hint.hidden = Boolean(area);
    if (area) Object.assign(box.style, { left: `${area.x * 100}%`, top: `${area.y * 100}%`, width: `${area.w * 100}%`, height: `${area.h * 100}%` });
  };
  draw(opts.area || null);
  let start = null;
  let current = opts.area || null;
  const at = (event) => {
    const r = frame.getBoundingClientRect();
    return { x: Math.max(0, Math.min(1, (event.clientX - r.left) / r.width)), y: Math.max(0, Math.min(1, (event.clientY - r.top) / r.height)) };
  };
  frame.addEventListener('pointerdown', (event) => {
    event.preventDefault();
    if (!img.naturalWidth || !frame.clientHeight) return; // picture still loading
    start = at(event);
    current = null; // a click without a drag clears the box
    try { frame.setPointerCapture(event.pointerId); } catch (error) { /* the drag still works inside the frame */ }
  });
  frame.addEventListener('pointermove', (event) => {
    if (!start) return;
    const p = at(event);
    current = { x: Math.min(start.x, p.x), y: Math.min(start.y, p.y), w: Math.abs(p.x - start.x), h: Math.abs(p.y - start.y) };
    draw(current);
  });
  const end = () => {
    if (!start) return;
    start = null;
    if (!current || current.w < 0.02 || current.h < 0.02) current = null; // a click clears the box
    draw(current);
    if (typeof opts.onChange === 'function') opts.onChange(current);
  };
  frame.addEventListener('pointerup', end);
  frame.addEventListener('pointercancel', end);
  return { stop() { layer.remove(); } };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.pickAiBackgroundEditArea = pickAiBackgroundEditArea;
}
if (typeof module !== 'undefined' && module.exports) module.exports = pickAiBackgroundEditArea;
