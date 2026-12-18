window.QNA = window.QNA || {};

// v3.11.05 — second lock, in the page itself: a notice about the Amir X MONITOR is shown only on
// the admin's own page (the server already sends it to the admin only). On the cloud that is
// Hasan's admin email (not «Admin TEST»); on the local Mac, a page opened on the Mac itself.
// Anyone else: the notice is dropped silently — never shown to a user, in any scenario.
window.QNA.isAmirWatchHealthViewer = function isAmirWatchHealthViewer() {
  const host = String((window.location && window.location.hostname) || '');
  if (host === '127.0.0.1' || host === 'localhost' || host === '::1' || host === '[::1]') return true;
  const profile = window.QNA.editorProfile || {};
  const email = String(profile.email || '').trim().toLowerCase();
  const name = String(profile.name || '').trim();
  return email === 'h.hussein@qna.org.qa' && name !== 'Admin TEST';
};
