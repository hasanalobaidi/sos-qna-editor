// v3.11.21 — Duplicates the selected text / text unit / free object (Cmd/Ctrl+D or «⧉ تكرار»):
// the copy appears 24 px lower-left of the source with the source's current text, size and position,
// with its linked objects (and a number's texts); a text copy gets its own field on the left.
// The copy is selected. Undo removes it.
async function duplicateBuilderCanvasKey(key) {
  const QNA = window.QNA || {};
  const doc = QNA.getBuilderCanvasDoc();
  const target = doc && key ? QNA.listBuilderCanvasTargets(doc).find((t) => t.key === key) : null;
  if (target?.linkedCaptionKey) return QNA.duplicateLinkedBuilderPortrait?.(key) || '';
  if (!target || target.kind === 'portrait' || target.kind === 'photo') return ''; // v3.11.47 / v3.11.48: images are not copied
  const v = (window.infographicValues ||= {});
  const before = QNA.readBuilderExtras();
  const list = before.slice();
  const taken = new Set([...list.map((e) => e.key), ...Object.keys(v).map((k) => k.replace(/(BoxX|BoxY|BoxSize|Hidden)$/, ''))]);
  const newKey = (from) => { let n = 1; while (taken.has(`${from}_c${n}`)) n++; const k = `${from}_c${n}`; taken.add(k); return k; };
  const copyValues = (from, to) => {
    for (const s of ['', 'BoxX', 'BoxY', 'BoxSize']) {
      if (v[from + s] !== undefined && v[from + s] !== '') v[to + s] = v[from + s];
    }
  };
  const d = 24;
  const lead = newKey(key);
  list.push({ key: lead, from: key, dx: -d, dy: d });
  copyValues(key, lead);
  if (target.kind === 'unit') {
    // a number's texts (members of the unit) are copied with it, as members of the copy
    for (const el of target.el.querySelectorAll('.builder-text')) {
      const spec = el.__spec;
      if (!spec || spec.key === key || spec.group !== key) continue;
      const k = newKey(spec.key);
      list.push({ key: k, from: spec.key, dx: -d, dy: d, group: lead });
      copyValues(spec.key, k);
    }
  }
  await QNA.writeBuilderExtras(list);
  QNA.builderCanvasHistory ||= { undo: [], redo: [] };
  QNA.builderCanvasHistory.undo.push({ key: lead, extras: { before, after: list } });
  QNA.builderCanvasHistory.redo = [];
  QNA.selectBuilderCanvasKey(lead);
  return lead;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.duplicateBuilderCanvasKey = duplicateBuilderCanvasKey;
}
if (typeof module !== 'undefined' && module.exports) module.exports = duplicateBuilderCanvasKey;
