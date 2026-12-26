// «إزالة شعار قنا» — is this photo approved for the post (v3.14.218, Hasan)? The user's tick wins; without one, clean results are
// approved and photos that need a look (check failed / not done, logo over a face, body made by AI, error) are not. A photo still in work never is.
function isLogoRemoverItemApproved(item) {
  if (item.busy || item.status === 'waiting') return false;
  const tick = item.approved; // { yes, status, patch }: counts only for the result it was given for; edited again → decide again
  if (tick && tick.status === item.status && tick.patch === (item.patches || []).slice(-1)[0]) return tick.yes;
  const modes = typeof window !== 'undefined' ? window.QNA.listLogoRemoverModes : require('./list-logo-remover-modes');
  if (modes(Object.assign({ patches: [] }, item)).includes('people')) return false; // also after a later edit or an undo
  return ['done', 'noLogo', 'edited', 'scene', 'generated', 'extended', 'trimmed', 'centered'].includes(item.status);
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.isLogoRemoverItemApproved = isLogoRemoverItemApproved;
}
if (typeof module !== 'undefined' && module.exports) module.exports = isLogoRemoverItemApproved;
