// v3.11.60 — With 2 or more objects selected (Shift+click): a second bar on the selection frame with
// «محاذاة» buttons — right / centre / left (one column), top / middle / bottom (one row) and, from 3 objects,
// equal spacing across / down. Below the frame (under the main bar when that one is below too). Removed for a single object.
// The buttons are handled by handleBuilderCanvasGroupPointerDown (data-act align-… / dist-…).
function ensureBuilderCanvasAlignButtons(box, count) {
  if (!box) return null;
  let row = box.querySelector('.qna-cs__align');
  if (!(count > 1)) { if (row) row.remove(); return null; }
  const doc = box.ownerDocument;
  if (!doc.getElementById('qnaCanvasAlignStyle')) {
    const style = doc.createElement('style');
    style.id = 'qnaCanvasAlignStyle';
    style.textContent = '.qna-cs__bar.qna-cs__align { top: auto; bottom: -48px; }'
      + ' .qna-cs__bar.is-below ~ .qna-cs__bar.qna-cs__align { top: auto; bottom: -92px; }' // near the top: both bars below
      + ' .qna-cs__align button[disabled] { opacity: .4; cursor: default; }';
    doc.head.append(style);
  }
  if (!row) {
    row = doc.createElement('div');
    row.className = 'qna-cs__bar qna-cs__align';
    const title = doc.createElement('span');
    title.textContent = 'محاذاة';
    row.append(title);
    for (const [act, text, tip] of [
      ['align-right', '⇥ يمين', 'محاذاة الحواف اليمنى (عمود واحد)'],
      ['align-center', '⇔ وسط', 'توسيط في عمود واحد'],
      ['align-left', '⇤ يسار', 'محاذاة الحواف اليسرى (عمود واحد)'],
      ['align-top', '⤒ أعلى', 'محاذاة الحواف العليا (صف واحد)'],
      ['align-middle', '⇕ منتصف', 'توسيط في صف واحد'],
      ['align-bottom', '⤓ أسفل', 'محاذاة الحواف السفلى (صف واحد)'],
      ['dist-h', '↔ توزيع', 'مسافات متساوية أفقياً (3 عناصر أو أكثر)'],
      ['dist-v', '↕ توزيع', 'مسافات متساوية عمودياً (3 عناصر أو أكثر)']
    ]) {
      const btn = doc.createElement('button');
      btn.type = 'button';
      btn.dataset.act = act;
      btn.textContent = text;
      btn.title = tip;
      row.append(btn);
    }
    box.append(row);
  }
  for (const btn of row.querySelectorAll('button[data-act^="dist-"]')) btn.disabled = count < 3;
  // keep the whole bar inside the canvas (a frame near the right / left edge would push it out)
  row.style.transform = 'translateX(-50%)';
  const canvas = doc.getElementById('canvas');
  if (canvas) {
    const r = row.getBoundingClientRect(), c = canvas.getBoundingClientRect();
    const shift = r.right > c.right ? c.right - r.right : (r.left < c.left ? c.left - r.left : 0);
    if (shift) row.style.transform = `translateX(calc(-50% + ${Math.round(shift)}px))`;
  }
  return row;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.ensureBuilderCanvasAlignButtons = ensureBuilderCanvasAlignButtons;
}
if (typeof module !== 'undefined' && module.exports) module.exports = ensureBuilderCanvasAlignButtons;
