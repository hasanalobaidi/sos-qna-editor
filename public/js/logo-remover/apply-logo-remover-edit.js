// «إزالة شعار قنا» — one edit of one photo: cut-out → Nano Banana 3 → only the marked area comes back as a patch → Helium reviews it.
// request: { box (shares), mode: 'logo' | 'edit' | 'scene', instruction, people (a body / clothes edit the editor asked for), faces (boxes that keep their own pixels) } ('scene' = the whole photo is replaced, no box). onStage(status) for the list. A result that failed the review is
// tried once more; the last usable try stays. Returns { ok: true | false | null (not reviewed), note }.
async function applyLogoRemoverEdit(item, request, onStage) {
  const QNA = window.QNA;
  const whole = request.mode === 'scene';
  const box = whole ? { x: 0, y: 0, w: 1, h: 1 } : request.box;
  const editStage = { edit: 'editing', scene: 'sceneEditing' }[request.mode] || 'removing';
  if (!whole && (!box || !request.people && box.w * box.h > 0.5)) throw new Error(QNA.getLogoRemoverText('tooLarge')); // before anything is paid
  let instruction = request.instruction || '';
  let last = null;
  let problem = null;
  for (let attempt = 0; attempt < 2; attempt += 1) {
    if (item.removed) throw new Error('removed'); // cleared / new post: no more paid work
    const plan = QNA.pickLogoRemoverCrop(box, item.width, item.height, attempt ? 0.16 : 0.08, whole);
    const { crop } = plan;
    const colorSpace = item.colorSpace;
    const local = { x: plan.area.x - crop.x, y: plan.area.y - crop.y, w: plan.area.w, h: plan.area.h };
    onStage(editStage);
    let answer;
    try {
      answer = await QNA.requestLogoRemover('edit', {
        image: QNA.drawLogoRemoverItem(item, { region: crop, width: plan.sendWidth, height: plan.sendHeight }).toDataURL('image/jpeg', 0.95),
        area: { x: local.x / crop.w, y: local.y / crop.h, w: local.w / crop.w, h: local.h / crop.h },
        mode: request.mode, instruction, people: request.people === true, aspectRatio: plan.aspectRatio, imageSize: plan.imageSize
      });
    } catch (error) {
      if (last) break; // the first try is there: keep it
      throw error;
    }
    const picture = await QNA.loadLogoRemoverImage(answer.image);
    const base = QNA.drawLogoRemoverItem(item, { region: crop, width: crop.w, height: crop.h, colorSpace });
    const resized = document.createElement('canvas');
    resized.width = crop.w;
    resized.height = crop.h;
    const resizedCtx = resized.getContext('2d', { willReadFrequently: true, colorSpace });
    resizedCtx.imageSmoothingQuality = 'high';
    resizedCtx.drawImage(picture, 0, 0, crop.w, crop.h);
    let canvas = resized; // whole photo: the new picture itself
    if (!whole) {
      const blended = QNA.blendLogoRemoverPatch(
        base.getContext('2d').getImageData(0, 0, crop.w, crop.h), resizedCtx.getImageData(0, 0, crop.w, crop.h), local,
        // thin rim around the letters (soft edges, JPEG noise); a rejected first try gets a wider one (shadow / glow)
        request.mode === 'logo' ? { logoSpread: Math.min(12, Math.max(2, Math.min(local.w, local.h) * (attempt ? 0.035 : 0.014))), strokesOnly: Boolean(item.overFace) } : {}
      );
      if (blended.mismatch > 30) { // another framing or another picture: never paste it
        console.warn('[QNA] logo-remover: result does not line up', blended.mismatch, blended.shift);
        problem = new Error(QNA.getLogoRemoverText('misaligned'));
        continue;
      }
      if (!blended.strokeShare) { // no logo strokes recognised: the photo stays as it is, and the editor is told
        problem = new Error(QNA.getLogoRemoverText('noStrokes'));
        continue;
      }
      const faces = (request.people && request.faces) || [];
      QNA.protectLogoRemoverFaces(blended.data, crop.w, crop.h, faces.map((face) => ({ x: face.x * item.width - crop.x, y: face.y * item.height - crop.y, w: face.w * item.width, h: face.h * item.height })));
      canvas = document.createElement('canvas');
      canvas.width = crop.w;
      canvas.height = crop.h;
      canvas.getContext('2d', { colorSpace }).putImageData(new ImageData(blended.data, crop.w, crop.h, { colorSpace }), 0, 0);
    }
    const patch = { x: crop.x, y: crop.y, canvas, mode: request.mode, people: request.people === true };
    if (item.removed) throw new Error('removed');
    onStage('checking');
    const shot = (patches) => QNA.drawLogoRemoverItem(Object.assign({}, item, { patches }), { region: crop, maxSide: 1200 }).toDataURL('image/jpeg', 0.93);
    let check = null;
    try {
      check = await QNA.requestLogoRemover('check', { before: shot(item.patches), after: shot(item.patches.concat(patch)), mode: request.mode, instruction: request.instruction || '', people: request.people === true });
    } catch (error) {
      console.warn('[QNA] logo-remover: review not available', error);
    }
    if (check && request.people && check.faceChanged) { // a face the tool did not know about
      problem = new Error(QNA.getLogoRemoverText('faceChanged'));
      instruction = `${request.instruction} (A first try was rejected: it changed a face.)`.slice(0, 1000);
      continue;
    }
    if (check && check.newText) { // AI images never get writing (Hasan): this try is not used
      problem = new Error(QNA.getLogoRemoverText('newText'));
      instruction = `${request.instruction} (A first try was rejected: it added writing.)`.slice(0, 1000);
      continue;
    }
    last = { patch, ok: check ? check.ok : null, note: check ? check.note : '' };
    if (!check || check.ok) break;
    if (request.mode !== 'logo') instruction = `${request.instruction} (A first try was rejected: ${check.note})`.slice(0, 1000);
  }
  if (!last) throw problem;
  item.patches.push(last.patch);
  item.thumbs = {};
  return { ok: last.ok, note: last.note };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.applyLogoRemoverEdit = applyLogoRemoverEdit;
}
if (typeof module !== 'undefined' && module.exports) module.exports = applyLogoRemoverEdit;
