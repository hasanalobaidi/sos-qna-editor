window.QNA = window.QNA || {};

// v3.10.60 — the editor's own identity for an activity log request: { editorName, editorEmail }.
//
// identityPayload() reads the sign-in form, which is EMPTY once the page was opened with a saved
// profile (the form is not shown again). So a log sent while the login session was missing
// (not signed in yet, cookie gone) reached the server with no name at all → the bot showed only
// the IP and the default section «القسم العربي». This adds the profile the page already knows:
// window.QNA.editorProfile, else the saved profile in localStorage. The server still prefers the
// signed-in session (resolve-activity-identity.js); this is only the fallback.
window.QNA.getActivityIdentity = function getActivityIdentity() {
  let profile = window.QNA.editorProfile || {};
  if (!profile.name && !profile.email) {
    try { profile = JSON.parse(localStorage.getItem('qnaEditorProfile') || '{}') || {}; } catch (_) { profile = {}; }
  }
  return {
    editorName: String(profile.name || '').trim(),
    editorEmail: String(profile.email || '').trim().toLowerCase()
  };
};
