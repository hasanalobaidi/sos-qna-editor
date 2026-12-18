// v3.11.95 — Wiring: wraps QNA.askInfographicExportApproval (original unchanged). When the open template is «عام»
// and this user is not the admin (needs-admin true, or unknown), the window's first choice is relabelled as a
// request to the admin. The admin, and every other section, keep the old wording.
function installGeneralApprovalChoiceLabel() {
  const QNA = window.QNA = window.QNA || {};
  if (QNA.generalApprovalChoiceLabelInstalled) return true;
  if (typeof QNA.askInfographicExportApproval !== 'function') { console.warn('[QNA] approval window missing'); return false; }
  QNA.generalApprovalChoiceLabelInstalled = true;
  const original = QNA.askInfographicExportApproval;
  QNA.askInfographicExportApproval = function askInfographicExportApprovalWithLabel() {
    const answer = original.apply(this, arguments);
    const template = (window.state && window.state.template) || document.body.getAttribute('data-template') || '';
    const meta = (QNA.infographicMetaCache || {})[template];
    if (meta && meta.section === 'عام' && QNA.infographicApprovalNeedsAdmin !== false && typeof QNA.relabelGeneralApprovalChoice === 'function') {
      QNA.relabelGeneralApprovalChoice(document.getElementById('qnaInfoApprovalModal'));
    }
    return answer;
  };
  if (typeof QNA.fetchInfographicApprovalNeedsAdmin === 'function') QNA.fetchInfographicApprovalNeedsAdmin();
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installGeneralApprovalChoiceLabel = installGeneralApprovalChoiceLabel;
  if (typeof document !== 'undefined') installGeneralApprovalChoiceLabel();
}
if (typeof module !== 'undefined' && module.exports) module.exports = installGeneralApprovalChoiceLabel;
