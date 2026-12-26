// v3.11.92 — Second pill on an infographics-archive card approved through the admin flow:
// «👤 المحرر ✓ · 🛡️ المسؤول ✓» under the green «معتمد». Other cards: nothing. One function per file (QNA rule).
function renderInfographicAdminApprovalBadge(file) {
  const meta = (file && file.metadata) || {};
  if (meta.adminApproval !== 'approved') return '';
  return '<div class="info-admin-approval-pill" title="اعتمده المحرر ثم وافق عليه المسؤول" ' +
    'style="position:absolute;top:46px;inset-inline-end:8px;z-index:3;background:#fff;color:#0e703c;border:2px solid #0e703c;' +
    'font-weight:800;font-size:12px;line-height:1.4;font-family:inherit;padding:3px 10px;border-radius:999px;box-shadow:0 2px 6px rgba(0,0,0,.2)">' +
    '👤 المحرر ✓ · 🛡️ المسؤول ✓</div>';
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.renderInfographicAdminApprovalBadge = renderInfographicAdminApprovalBadge;
}
if (typeof module !== 'undefined' && module.exports) module.exports = renderInfographicAdminApprovalBadge;
