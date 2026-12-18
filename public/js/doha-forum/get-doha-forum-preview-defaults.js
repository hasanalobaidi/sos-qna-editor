// v3.14.95 — Sample words for an empty Doha Forum statement preview (instead of the UN Secretary-General sample).
// Only fills fields the editor left empty.
export function getDohaForumPreviewDefaults(values, isLtr) {
  const result = { ...(values || {}) };
  const empty = key => result[key] == null || String(result[key]).trim() === '';
  if (empty('title')) result.title = isLtr ? 'Title' : 'اللقب';
  if (empty('name')) result.name = isLtr ? 'The Name' : 'الاسم الاسم الاسم';
  if (empty('position')) result.position = isLtr ? 'Position Position Position' : 'المنصب المنصب المنصب المنصب';
  if (empty('quote')) {
    result.quote = isLtr
      ? 'Statement text Interview text Statement text Interview text Statement text Interview text'
      : 'نص التصريح نص الحوار نص التصريح نص الحوار نص التصريح نص الحوار نص التصريح نص الحوار';
  }
  return result;
}
