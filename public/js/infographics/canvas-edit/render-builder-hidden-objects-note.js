// v3.11.20 — Free objects have no field on the left, so a deleted one is listed under «بناء الإنفوجرافيك»:
// «🗑 عناصر محذوفة من اللوحة: n — ↺ إظهارها». (Texts are shown again from their own «⚙️ خيارات».)
function renderBuilderHiddenObjectsNote() {
  const QNA = window.QNA || {};
  const card = document.getElementById('infographicBuilderCard');
  let note = document.getElementById('qnaBuilderHiddenObjects');
  const doc = QNA.getBuilderCanvasDoc();
  const v = window.infographicValues || {};
  const keys = doc ? [...doc.querySelectorAll('#builderDecor .builder-object[data-object-key], #builderPortraits .builder-portrait-group[data-portrait-group], #builderPhotos .builder-photo-group[data-photo-group]')].map((el) => el.dataset.objectKey || el.dataset.portraitGroup || el.dataset.photoGroup) /* v3.11.47 / v3.11.48 */
    .filter((k) => v[k + 'Hidden'] === '1' || v[k + 'Hidden'] === true) : [];
  if (!card || !keys.length) { if (note) note.remove(); return; }
  if (!note) {
    note = document.createElement('div');
    note.id = 'qnaBuilderHiddenObjects';
    note.className = 'qna-builder-hidden-objects';
    const text = document.createElement('span');
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = '↺ إظهارها';
    btn.addEventListener('click', () => {
      for (const k of (note.__keys || [])) QNA.commitBuilderCanvasChange(k, { Hidden: false });
    });
    note.append(text, btn);
  }
  if (note.previousElementSibling !== card) card.after(note);
  note.__keys = keys;
  note.querySelector('span').textContent = `🗑 عناصر محذوفة من اللوحة: ${keys.length}`;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.renderBuilderHiddenObjectsNote = renderBuilderHiddenObjectsNote;
}
if (typeof module !== 'undefined' && module.exports) module.exports = renderBuilderHiddenObjectsNote;
