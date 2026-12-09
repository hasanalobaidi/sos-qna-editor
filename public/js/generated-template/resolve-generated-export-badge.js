// v3.14.05 — «في حوار/تصريح لـ قنا 51 (صورة عرضية)» (statements-landscape-post): the red label comes
// from the template's OWN box in the fields panel. The export block in editor.js fills `badge` from
// the old التمهيدي box (state.t2), which this template never shows, so every exported post had an
// empty red label while the live preview looked right.
//
// v3.14.06 — «في حوار/تصريح لـ قنا 51» (statements-post) had the same cause: picking «تصريح» exported
// as «حوار», because an empty `badge` falls back to the template's default label. Its choice now
// reaches the export too; with nothing chosen it keeps the value it had.
//
// Only these two templates are handled; every other template gets back the value it had (`currentBadge`).
// An empty box falls back to the label's default for the post language, never to an empty label.
export function resolveGeneratedExportBadge(meta, panelValues, currentBadge, lang) {
  if (!meta || !['statements-landscape-post', 'statements-post'].includes(meta.name)) return currentBadge;
  const typed = panelValues && panelValues.badge;
  if (String(typed || '').trim()) return typed;
  if (meta.name === 'statements-post') return currentBadge;
  const field = (meta.fields && meta.fields.badge) || {};
  const blocks = meta.languages || {};
  const block = blocks[lang] || (lang !== 'ar' ? blocks.en : null) || {};
  const own = (block.fields && block.fields.badge) || {};
  return own.default || (lang !== 'ar' && field.defaultEn) || field.default || currentBadge;
}
