// True for the three templates that show a second party's portrait.
//
// One place decides this, because the answer is needed by the picker, by its availability rule
// and by anything added later — and the three ids are not guessable from a prefix the way the
// 51 sections are. `phone-call-post` is the grey call template; the other two are الأمير and
// معاليه. Adding a fourth call template means editing this list and nothing else.
window.QNA = window.QNA || {};
window.QNA.isPhoneCallTemplate = function isPhoneCallTemplate(templateId) {
  return ['amir-call-post', 'excellency-call-post', 'phone-call-post'].includes(String(templateId || ''));
};
