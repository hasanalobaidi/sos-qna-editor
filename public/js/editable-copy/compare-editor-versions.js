window.QNA = window.QNA || {};

// Compares two editor versions such as "3.10.14" and "3.9.5" part by part.
// Returns 1 when a is newer, -1 when b is newer, 0 when equal or when either is missing.
// One function per file (QNA rule).
window.QNA.compareEditorVersions = function compareEditorVersions(a, b) {
  if (!a || !b) return 0;
  const pa = String(a).split('.').map(n => parseInt(n, 10) || 0);
  const pb = String(b).split('.').map(n => parseInt(n, 10) || 0);
  const len = Math.max(pa.length, pb.length);
  for (let i = 0; i < len; i += 1) {
    const x = pa[i] || 0;
    const y = pb[i] || 0;
    if (x > y) return 1;
    if (x < y) return -1;
  }
  return 0;
};
