// v3.12.00 — Who is signed in on this editor page, for the «عام» approval results: { name, email } or null when nobody is
// (Hasan 2026-10-23: signed out, not yet signed in again — and Admin TEST's ✅ / ❌ results still appeared). Results wait
// until their owner signs in. One function per file (QNA rule).
function readSignedInApprovalEditor() {
  const profile = (window.QNA && window.QNA.editorProfile) || {};
  const name = String(profile.name || '').trim();
  const email = String(profile.email || '').trim().toLowerCase();
  if (!profile.known || (!name && !email)) return null;
  return { name, email };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.readSignedInApprovalEditor = readSignedInApprovalEditor;
}
if (typeof module !== 'undefined' && module.exports) module.exports = readSignedInApprovalEditor;
