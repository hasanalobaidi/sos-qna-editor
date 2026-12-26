// Helium chat — «ضع الشخص وسط الصورة» (v3.14.225): cuts the far side, then adds the near side by AI (apply-logo-remover-extend.js; a person
// cut off there is completed because the editor asked for it). The photo's own pixels, faces too, stay as they are. When the near side
// cannot be added, nothing changes. One undo gives the photo back. Returns { ok, note, extended, centered }.
async function applyLogoRemoverCenter(item, request, onStage) {
  const QNA = window.QNA;
  const frame = QNA.planLogoRemoverCenter(item.width, item.height, request);
  if (!frame) throw Object.assign(new Error(QNA.getLogoRemoverText('centeredAlready')), { plain: true });
  const canvas = QNA.drawLogoRemoverItem(item, { region: { x: frame.x, y: frame.y, w: frame.w, h: frame.h }, colorSpace: item.colorSpace });
  const previous = { image: item.image, width: item.width, height: item.height, patches: item.patches };
  const cut = Object.assign({}, item, { image: canvas, width: frame.w, height: frame.h, patches: [], thumbs: {}, area: null });
  Object.defineProperty(cut, 'removed', { enumerable: true, get: () => item.removed }); // a cleared list also stops the paid work here
  let result = { ok: true, note: '' };
  let patch = { mode: 'trim', parts: [] };
  if (frame.sides.length) {
    const added = Object.assign({}, request, { sides: frame.sides, split: frame.split, amount: 0 });
    result = Object.assign({ extended: true }, await QNA.applyLogoRemoverExtend(cut, added, onStage));
    [patch] = cut.patches;
  }
  if (item.removed) throw new Error('removed');
  patch.previous = previous;
  Object.assign(item, { image: cut.image, width: cut.width, height: cut.height, patches: [patch], thumbs: {}, area: null });
  return Object.assign(result, { centered: true });
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.applyLogoRemoverCenter = applyLogoRemoverCenter;
}
if (typeof module !== 'undefined' && module.exports) module.exports = applyLogoRemoverCenter;
