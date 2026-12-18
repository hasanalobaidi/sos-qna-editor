window.QNA = window.QNA || {};

// Renders a version string as THREE components, always: 3.00.0, never 3.00.
//
// The stored value carries the meaning - major.minor for a capability, a third digit for a
// patch - but a version that appears as two components one release and three the next looks
// like a different scheme each time, and an editor comparing "is my copy current?" against a
// number that changes shape cannot answer it at a glance.
//
// Padding here rather than at the source means every historic value renders consistently too,
// and a future release that forgets the third digit still displays correctly.
window.QNA.formatVersionDisplay = function formatVersionDisplay(version) {
  const raw = String(version == null ? '' : version).trim();
  if (!raw) return '';

  const parts = raw.split('.');
  // Anything that is not a plain dotted number is shown untouched - a build label or a suffix
  // is meaningful as written, and padding it would corrupt it.
  if (!parts.every(part => /^\d+$/.test(part))) return raw;

  while (parts.length < 3) parts.push('0');
  return parts.slice(0, 3).join('.');
};
