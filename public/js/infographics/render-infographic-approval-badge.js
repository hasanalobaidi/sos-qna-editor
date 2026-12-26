// v3.10.34 — approval pill on infographics-archive cards.
// v3.10.35 (Hasan 2026-10-01): bigger and colour-coded —
//   training → YELLOW «غير معتمد / للتدريب»   (saved with «الحفظ لأغراض التدريب والاختبار / غير معتمد»)
//   approved → GREEN  «معتمد»                (saved with «تمت المراجعة والاعتماد …»)
// Placed at the card's inline END (top-left in the RTL archive) so it never covers the Story / English pill
// (inline start). Cards saved before v3.10.34 have no answer → no pill. One function per file (QNA rule).

function renderInfographicApprovalBadge(file) {
  const approval = ((file && file.metadata) || {}).approval;
  if (approval !== 'training' && approval !== 'approved') return '';
  const training = approval === 'training';
  const text = training ? 'غير معتمد / للتدريب' : 'معتمد';
  const title = training ? 'محفوظ لأغراض التدريب والاختبار — غير معتمد للنشر' : 'تمت المراجعة والاعتماد';
  const colors = training
    ? 'background:#FFD60A;color:#3a2e00;border:2px solid #b38f00;'
    : 'background:#0e703c;color:#fff;border:2px solid #0a5a30;';
  return `<div class="info-approval-pill info-approval-${training ? 'training' : 'approved'}" title="${title}" ` +
    `style="position:absolute;top:8px;inset-inline-end:8px;z-index:3;${colors}font-weight:800;font-size:15px;line-height:1.4;font-family:inherit;` +
    'padding:5px 14px;border-radius:999px;box-shadow:0 2px 8px rgba(0,0,0,.3)">' +
    `${training ? '⚠️ ' : '✅ '}${text}</div>`;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.renderInfographicApprovalBadge = renderInfographicApprovalBadge;
}
if (typeof module !== 'undefined' && module.exports) module.exports = renderInfographicApprovalBadge;
