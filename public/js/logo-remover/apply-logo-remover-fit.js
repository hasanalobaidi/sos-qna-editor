// Helium chat — makes a photo fit the post's image area (v3.14.223): big empty areas are cut off first, and only what is then still
// missing is added by AI (apply-logo-remover-extend.js). Helium compares before / after the cut; something important lost → no cut.
// One undo gives the whole photo back. Returns { ok, note, trimmed, extended, problem (why nothing was added) }.
async function applyLogoRemoverFit(item, request, onStage) {
  const QNA = window.QNA;
  const extend = async (target) => Object.assign({ extended: true }, await QNA.applyLogoRemoverExtend(target, request, onStage));
  const onlyCut = !request.sides.length;
  const stop = (words) => { throw Object.assign(new Error(words), { plain: true }); }; // shown to the editor as it is
  const frame = request.amount ? null : QNA.planLogoRemoverTrim(item.width, item.height, request);
  if (!frame && onlyCut) stop(QNA.getLogoRemoverText('nothingToTrim'));
  if (!frame) return extend(item);
  const canvas = QNA.drawLogoRemoverItem(item, { region: { x: frame.x, y: frame.y, w: frame.w, h: frame.h }, colorSpace: item.colorSpace });
  const previous = { image: item.image, width: item.width, height: item.height, patches: item.patches };
  const cut = Object.assign({}, item, { image: canvas, width: frame.w, height: frame.h, patches: [], thumbs: {}, area: null });
  Object.defineProperty(cut, 'removed', { enumerable: true, get: () => item.removed }); // a cleared list also stops the paid work here
  onStage('trimming');
  let check = null;
  try {
    check = await QNA.requestLogoRemover('check', {
      before: QNA.drawLogoRemoverItem(item, { maxSide: 1400 }).toDataURL('image/jpeg', 0.92),
      after: QNA.drawLogoRemoverItem(cut, { maxSide: 1400 }).toDataURL('image/jpeg', 0.92), mode: 'trim'
    });
  } catch (error) {
    console.warn('[QNA] logo-remover: review not available', error);
  }
  if (item.removed) throw new Error('removed');
  if (check && !check.ok) {
    console.warn('[QNA] logo-remover: cut refused', check.note);
    if (onlyCut) stop(QNA.getLogoRemoverText('trimRefused', { note: check.note }));
    return extend(item);
  }
  let result = { ok: check ? true : null, note: '' };
  let patch = { mode: 'trim', parts: [] };
  let problem = '';
  if (!frame.done && !onlyCut) { // no sides = only cut (asked so, or people at the edges)
    try {
      const added = await extend(cut);
      result = Object.assign(added, { ok: added.ok === false ? false : (check ? added.ok : null) });
      [patch] = cut.patches;
    } catch (error) { // the cut itself is good: keep it and say what is missing
      if (item.removed) throw error;
      console.warn('[QNA] logo-remover: cut kept, not extended', error);
      problem = error.message;
    }
  }
  patch.previous = previous;
  Object.assign(item, { image: cut.image, width: cut.width, height: cut.height, patches: [patch], thumbs: {}, area: null });
  return Object.assign(result, { trimmed: true, problem });
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.applyLogoRemoverFit = applyLogoRemoverFit;
}
if (typeof module !== 'undefined' && module.exports) module.exports = applyLogoRemoverFit;
