// «إزالة شعار قنا» — the main job for one photo: Helium finds the QNA logo → it is removed → Helium reviews the result.
// refresh() redraws the list. Never throws: every end state is shown on the photo's card.
async function processLogoRemoverItem(item, refresh) {
  const QNA = window.QNA;
  const setStatus = (status, values) => { item.status = status; item.statusValues = values || null; refresh(); };
  item.busy = true;
  try {
    setStatus('scanning');
    const scan = await QNA.requestLogoRemover('scan', { image: QNA.drawLogoRemoverItem(item, { maxSide: 1600 }).toDataURL('image/jpeg', 0.92) });
    item.others = scan.others || [];
    item.overFace = scan.logos.some((logo) => logo.overFace);
    if (scan.note) item.messages.push({ role: 'helium', text: scan.note });
    if (!scan.logos.length) { setStatus('noLogo'); return; }
    let result = { ok: true, note: '' };
    for (const logo of scan.logos) {
      const one = await QNA.applyLogoRemoverEdit(item, { box: logo.box, mode: 'logo' }, setStatus);
      if (one.ok !== true && result.ok !== false) result = one;
    }
    if (result.ok === false) setStatus('review', { note: result.note });
    else if (item.overFace) setStatus('overFace');
    else setStatus(result.ok === null ? 'unchecked' : 'done');
  } catch (error) {
    console.warn('[QNA] logo-remover failed', error);
    setStatus('failed', { error: error.message });
  } finally {
    QNA.logLogoRemoverResult(item);
    item.busy = false;
    refresh();
  }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.processLogoRemoverItem = processLogoRemoverItem;
}
if (typeof module !== 'undefined' && module.exports) module.exports = processLogoRemoverItem;
