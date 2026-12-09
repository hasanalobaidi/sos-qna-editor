window.QNA = window.QNA || {};

// v3.10.56 — true when a message on 'amir:new-post' is NOT a post but a notice about the
// monitor itself (تعذر الفحص / ما زالت متوقفة / توقفت / عادت للعمل / ارتفع العدد ولم يُحدَّد).
//
// The server marks those with isHealth:true. The kinds are checked as well so that a notice is
// still recognised if a future server forgets the flag: treating a health notice as a post
// opens the Amir X template with the LAST (old) post and rings the alarm - a false Amir alert.
window.QNA.isAmirHealthNotice = function isAmirHealthNotice(alert) {
  if (!alert || typeof alert !== 'object') return false;
  if (alert.isHealth === true) return true;
  return ['broken', 'still-broken', 'stalled', 'recovered', 'unidentified'].includes(String(alert.kind || ''));
};
