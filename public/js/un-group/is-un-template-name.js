// Determines whether a template ID or name belongs to the UN 2026 series.
export function isUnTemplateName(name) {
  if (!name) return false;
  const id = typeof name === 'object' ? (name.name || name.template || '') : String(name);
  return id.startsWith('un-');
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.isUnTemplateName = isUnTemplateName;
}
