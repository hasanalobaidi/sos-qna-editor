// v3.13.12 — Admin-only button on each active infographics-archive card (Hasan 2026-11-01):
//   «غير معتمد / للتدريب» or no answer → «✅ اعتماد» ; «معتمد» → «🧪 تحويل إلى غير معتمد / للتدريب».
// Staff see nothing (the badge stays as it is). Clicks: install-infographic-approval-switch.js. One function per file.

function renderInfographicApprovalSwitch(file, isAdmin) {
  if (!isAdmin || !file || !file.metadata || file.imagePurged || !file.url) return '';
  const esc = (window.QNA && window.QNA.escapeHtml) || ((s) => String(s));
  const approved = file.metadata.approval === 'approved';
  const next = approved ? 'training' : 'approved';
  const label = approved ? '🧪 تحويل إلى غير معتمد / للتدريب' : '✅ اعتماد (إرسال تنبيه)';
  const colors = approved
    ? 'background:#fff8d6;color:#3a2e00;border:1px solid #b38f00;'
    : 'background:#0e703c;color:#fff;border:1px solid #0a5a30;';
  return `<button type="button" class="info-approval-switch" data-approval-switch-file="${esc(file.name || file.id)}" ` +
    `data-approval-switch-to="${next}" title="للمسؤول فقط" ` +
    `style="display:block;width:100%;margin-top:8px;padding:6px 10px;border-radius:8px;cursor:pointer;font-family:inherit;font-weight:700;font-size:13px;${colors}">` +
    `${label}</button>`;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.renderInfographicApprovalSwitch = renderInfographicApprovalSwitch;
}
if (typeof module !== 'undefined' && module.exports) module.exports = renderInfographicApprovalSwitch;
