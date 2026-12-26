// Helium chat — makes a photo larger (more sky / wall / ceiling / floor …) so it fills the post's image area (v3.14.221).
// Nano Banana 3 gets the photo on a larger grey picture and fills the grey; only the added strips are used: the photo itself keeps its
// own pixels, apart from a thin soft seam. request: { aspectRatio, sides, amount, split, instruction,
// completePeople (v3.14.225: the editor asked for it, so a body cut off at the edge is continued; never a face) }. An answer with new people or writing is
// never used; a rejected one is tried once more. Undo gives the photo back (patch.previous). Returns { ok: true | false | null, note }.
async function applyLogoRemoverExtend(item, request, onStage) {
  const QNA = window.QNA;
  const text = QNA.getLogoRemoverText;
  const plan = QNA.planLogoRemoverExtend(item.width, item.height, request);
  if (plan.problem) throw Object.assign(new Error(text(plan.problem, { ratio: request.aspectRatio || '4:3' })), { plain: true });
  const { width, height, bands } = plan;
  if (width > 16000 || height > 16000 || width * height > 100e6) throw new Error(text('extendTooBig'));
  const { colorSpace } = item;
  const base = document.createElement('canvas');
  base.width = width;
  base.height = height;
  const baseCtx = base.getContext('2d', { colorSpace });
  baseCtx.fillStyle = '#808080';
  baseCtx.fillRect(0, 0, width, height);
  baseCtx.drawImage(QNA.drawLogoRemoverItem(item, { colorSpace }), plan.x, plan.y);
  const grown = (patches) => Object.assign({}, item, { image: base, width, height, patches });
  const send = QNA.pickLogoRemoverCrop({ x: 0, y: 0, w: 1, h: 1 }, width, height, 0, true);
  const sides = bands.map((band) => band.side);
  let instruction = request.instruction || '';
  let last = null;
  let problem = null;
  for (let attempt = 0; attempt < 2; attempt += 1) {
    if (item.removed) throw new Error('removed');
    onStage('extending');
    let answer;
    try {
      answer = await QNA.requestLogoRemover('edit', {
        image: QNA.drawLogoRemoverItem(grown([]), { width: send.sendWidth, height: send.sendHeight }).toDataURL('image/jpeg', 0.95),
        mode: 'extend', sides, instruction, people: request.completePeople === true, aspectRatio: send.aspectRatio, imageSize: '2K'
      });
    } catch (error) {
      if (last) break;
      throw error;
    }
    const picture = await QNA.loadLogoRemoverImage(answer.image);
    const parts = [];
    let mismatch = 0;
    for (const band of bands) {
      // the strip + the part of the photo next to it (to line up position and colours)
      const vertical = band.side === 'top' || band.side === 'bottom';
      const near = Math.round(Math.min(vertical ? item.height : item.width, Math.max(vertical ? band.h : band.w, (vertical ? item.height : item.width) * 0.3)));
      const region = vertical
        ? { x: 0, y: band.side === 'top' ? 0 : band.y - near, w: width, h: band.h + near }
        : { x: band.side === 'left' ? 0 : band.x - near, y: 0, w: band.w + near, h: height };
      const pixels = (source, scaled) => {
        const canvas = document.createElement('canvas');
        canvas.width = region.w;
        canvas.height = region.h;
        const ctx = canvas.getContext('2d', { willReadFrequently: true, colorSpace });
        ctx.imageSmoothingQuality = 'high';
        if (scaled) ctx.drawImage(source, -region.x, -region.y, width, height);
        else ctx.drawImage(source, -region.x, -region.y);
        return ctx.getImageData(0, 0, region.w, region.h);
      };
      const blended = QNA.blendLogoRemoverPatch(pixels(base), pixels(picture, true), { x: band.x - region.x, y: band.y - region.y, w: band.w, h: band.h });
      mismatch = Math.max(mismatch, blended.mismatch);
      const canvas = document.createElement('canvas');
      canvas.width = region.w;
      canvas.height = region.h;
      canvas.getContext('2d', { colorSpace }).putImageData(new ImageData(blended.data, region.w, region.h, { colorSpace }), 0, 0);
      parts.push({ x: region.x, y: region.y, canvas });
    }
    if (mismatch > 30) {
      console.warn('[QNA] logo-remover: extended photo does not line up', mismatch);
      problem = new Error(text('misaligned'));
      continue;
    }
    if (item.removed) throw new Error('removed');
    onStage('checking');
    const patch = { mode: 'extend', parts, people: request.completePeople === true };
    let check = null;
    try {
      check = await QNA.requestLogoRemover('check', {
        before: QNA.drawLogoRemoverItem(item, { maxSide: 1400 }).toDataURL('image/jpeg', 0.92),
        after: QNA.drawLogoRemoverItem(grown([patch]), { maxSide: 1600 }).toDataURL('image/jpeg', 0.92),
        mode: 'extend', sides, instruction: request.instruction || '', people: request.completePeople === true
      });
    } catch (error) {
      console.warn('[QNA] logo-remover: review not available', error);
    }
    if (check && (check.newText || check.newPeople)) {
      problem = new Error(text(check.newPeople ? 'newPeople' : 'newText'));
      instruction = `${request.instruction || ''} (A first try was rejected: it added ${check.newPeople ? (request.completePeople ? 'another person or a face' : 'people or body parts') : 'writing'}.)`.slice(0, 1000);
      continue;
    }
    last = { patch, ok: check ? check.ok : null, note: check ? check.note : '' };
    if (!check || check.ok) break;
    instruction = `${request.instruction || ''} (A first try was rejected: ${check.note})`.slice(0, 1000);
  }
  if (!last) throw problem;
  if (item.removed) throw new Error('removed');
  last.patch.previous = { image: item.image, width: item.width, height: item.height, patches: item.patches };
  Object.assign(item, { image: base, width, height, patches: [last.patch], thumbs: {}, area: null });
  return { ok: last.ok, note: last.note };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.applyLogoRemoverExtend = applyLogoRemoverExtend;
}
if (typeof module !== 'undefined' && module.exports) module.exports = applyLogoRemoverExtend;
