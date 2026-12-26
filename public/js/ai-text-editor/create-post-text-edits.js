// «✨ تحرير النص AI» — the texts Helium put in the post, newest last, with undo (moved out of install-logo-remover.js, v3.14.241).
// apply(texts, expected, labels) → { words: the chat line, used: the fields as the post took them, or null }; undo() → the chat line.
// Undo works only while the post still has that text, so nothing the editor typed later is lost.
function createPostTextEdits() {
  const QNA = window.QNA;
  const text = QNA.getLogoRemoverText;
  let edits = []; // { changed: [{ field, before, after }] }
  let names = {}; // key → label, also of a template that is closed meanwhile
  const nameOf = (field) => names[field] || text(field);
  const fieldNames = (fields) => fields.map(nameOf).join('، ');
  const pick = (changed, key) => Object.fromEntries(changed.map((one) => [one.field, one[key]]));
  const isStillInPost = (used) => { const now = QNA.readPostTexts(); return Object.keys(used).every((field) => now[field] === used[field]); };
  const canUndo = () => Boolean(edits.length) && isStillInPost(pick(edits[edits.length - 1].changed, 'after'));
  return {
    isStillInPost,
    canUndo,
    clear: () => { edits = []; },
    apply: (texts, expected, labels) => {
      names = Object.assign({}, names, labels, QNA.getPostTextLabels());
      const { changed, skipped } = QNA.applyPostTexts(texts, expected);
      if (changed.length) {
        edits.push({ changed });
        changed.forEach((one) => QNA.logLogoRemoverActivity('text_edited', null, { file: nameOf(one.field), detail: one.after || '(empty)' }));
      }
      return {
        words: [changed.length ? text('textsChanged', { fields: fieldNames(changed.map((one) => one.field)) }) : '',
          skipped.length ? text('textsSkipped', { fields: fieldNames(skipped) }) : ''].filter(Boolean).join('\n'),
        used: changed.length ? pick(changed, 'after') : null
      };
    },
    undo: () => {
      if (!canUndo()) return text('nothingToUndo');
      const last = edits.pop();
      QNA.applyPostTexts(pick(last.changed, 'before'), pick(last.changed, 'after'));
      QNA.logLogoRemoverActivity('text_undone', null, { file: last.changed.map((one) => nameOf(one.field)).join(', ') });
      return text('textsUndone');
    }
  };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.createPostTextEdits = createPostTextEdits;
}
if (typeof module !== 'undefined' && module.exports) module.exports = createPostTextEdits;
