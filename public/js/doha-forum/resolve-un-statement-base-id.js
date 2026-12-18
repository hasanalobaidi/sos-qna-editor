// v3.14.95 — A Doha Forum statement template behaves exactly like its UN statement template. Returns the UN id
// for 'un-df-statement-portrait' / 'un-df-statement-landscape', and any other id unchanged.
function resolveUnStatementBaseId(templateId) {
  const id = String(templateId || '');
  if (id === 'un-df-statement-portrait') return 'un-statement-portrait';
  if (id === 'un-df-statement-landscape') return 'un-statement-landscape';
  if (id === 'un-qnd-statement-portrait') return 'un-statement-portrait'; // QND 2026
  if (id === 'un-qnd-statement-landscape') return 'un-statement-landscape';
  return id;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.resolveUnStatementBaseId = resolveUnStatementBaseId;
}
if (typeof module !== 'undefined') module.exports = resolveUnStatementBaseId;
