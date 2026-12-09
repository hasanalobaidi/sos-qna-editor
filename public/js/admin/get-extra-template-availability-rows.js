// Single-function file: rows for templates the availability panel does not list by hand
window.QNA = window.QNA || {};

// The panel's own list is written by hand, id and Arabic label, one line per template. That is
// right for the built-in templates — their labels are editorial decisions, not data — and it
// cannot cover templates made in Design Studio, which did not exist when the list was written.
//
// So the matrix itself supplies the rest. The server builds it from what is actually on disk,
// which means a published generated template already has a column of true/false values; without
// a row it simply had no switch, and the admin could not turn it off for French the way every
// other template can be turned off.
//
// Labels come from the templates list when it has been loaded (the Arabic name editors read),
// and fall back to the id — never to nothing, because a switch with no label is worse than no
// switch at all.
window.QNA.getExtraTemplateAvailabilityRows = function getExtraTemplateAvailabilityRows(matrix, knownIds, templates) {
  const known = new Set(Array.isArray(knownIds) ? knownIds : []);
  const byId = new Map((Array.isArray(templates) ? templates : []).map(t => [t.id, t]));
  const first = matrix && (matrix.ar || matrix[Object.keys(matrix)[0]]);
  if (!first) return [];

  return Object.keys(first)
    .filter(id => !known.has(id))
    .sort()
    .map(id => {
      const tpl = byId.get(id);
      const name = tpl && (tpl.displayNameAr || tpl.displayName);
      return { id, label: name ? `${name} (Design Studio)` : `${id} (Design Studio)` };
    });
};
