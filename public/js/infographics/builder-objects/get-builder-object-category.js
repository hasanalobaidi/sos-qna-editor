// v3.11.63 — Hasan (2026-10-20): the text designs built around a number (000, 0000 …) get their own chooser section
// «نص مع أرقام». A text design is «digits» when one of its texts is only digits (Latin or Arabic-Indic, with
// separators / % / sign), so new designs of that kind sort themselves. Every other design keeps its own type.
function getBuilderObjectCategory(spec) {
  if (!spec) { console.warn('[QNA] object category: design missing'); return ''; }
  const digits = /^[0-9٠-٩][0-9٠-٩.,٫٬%+\-\s]*$/;
  if (spec.type === 'text' && (spec.texts || []).some((t) => digits.test(String(t.default || '').trim()))) return 'digits';
  return spec.type || '';
}
if (typeof window !== 'undefined') { window.QNA ||= {}; window.QNA.getBuilderObjectCategory = getBuilderObjectCategory; }
if (typeof module !== 'undefined' && module.exports) module.exports = getBuilderObjectCategory;
