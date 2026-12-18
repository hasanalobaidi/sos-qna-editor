// v3.11.21 — The canvas copies list (value «builderExtras», JSON text) as an array.
function readBuilderExtras() {
  const raw = (window.infographicValues || {}).builderExtras;
  if (!raw) return [];
  try { const list = JSON.parse(raw); return Array.isArray(list) ? list : []; } catch (e) { console.warn('[QNA] builderExtras unreadable', e); return []; }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.readBuilderExtras = readBuilderExtras;
}
if (typeof module !== 'undefined' && module.exports) module.exports = readBuilderExtras;
