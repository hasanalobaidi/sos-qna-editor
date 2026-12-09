// v3.11.16 — What kind of edit a control makes (icon in the info bot): text, select, language, section,
// toggle, slider, upload, color or button.
function getInfographicControlKind(el) {
  if (!el || !el.tagName) return 'other';
  const tag = el.tagName.toLowerCase();
  const type = String(el.type || '').toLowerCase();
  const name = `${el.id || ''} ${el.name || ''} ${el.className || ''}`.toLowerCase();
  if (tag === 'select') {
    if (/lang/.test(name)) return 'language';
    if (/section|category|periodicity|template|submenu|subsection/.test(name)) return 'section';
    return 'select';
  }
  if (tag === 'textarea') return 'text';
  if (tag === 'input') {
    if (type === 'file') return 'upload';
    if (type === 'checkbox' || type === 'radio') return 'toggle';
    if (type === 'range' || type === 'number') return 'slider';
    if (type === 'color') return 'color';
    return 'text';
  }
  return 'button';
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.getInfographicControlKind = getInfographicControlKind;
}
