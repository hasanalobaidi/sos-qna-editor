// v3.11.60 — Draws the snap guide lines (Anabi dashed) over the canvas while dragging. Lives on the preview page's
// body, outside #canvas, like the selection frame — never exported. guides = [{ axis, pos, from, to }] in canvas px.
function drawBuilderCanvasSnapGuides(doc, guides) {
  if (!doc) return;
  let layer = doc.getElementById('qnaSnapGuides');
  if (!guides || !guides.length) { if (layer) layer.replaceChildren(); return; }
  const canvas = doc.getElementById('canvas');
  if (!canvas) { console.warn('[QNA] snap guides: canvas missing'); return; }
  const c = canvas.getBoundingClientRect();
  const scale = c.width / 1080 || 1;
  const win = doc.defaultView;
  if (!layer) {
    layer = doc.createElement('div');
    layer.id = 'qnaSnapGuides';
    layer.setAttribute('aria-hidden', 'true');
    doc.body.append(layer);
  }
  layer.style.cssText = `position:absolute;left:${c.left + win.scrollX}px;top:${c.top + win.scrollY}px;width:${c.width}px;height:${c.height}px;pointer-events:none;z-index:2147483001;`;
  layer.replaceChildren(...guides.map((g) => {
    const line = doc.createElement('div');
    line.className = 'qna-snap-guide';
    line.dataset.axis = g.axis;
    const pos = g.pos * scale, from = g.from * scale, len = Math.max(1, (g.to - g.from) * scale);
    line.style.cssText = g.axis === 'x'
      ? `position:absolute;left:${pos}px;top:${from}px;height:${len}px;border-left:1px dashed #8A1538;`
      : `position:absolute;top:${pos}px;left:${from}px;width:${len}px;border-top:1px dashed #8A1538;`;
    return line;
  }));
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.drawBuilderCanvasSnapGuides = drawBuilderCanvasSnapGuides;
}
if (typeof module !== 'undefined' && module.exports) module.exports = drawBuilderCanvasSnapGuides;
