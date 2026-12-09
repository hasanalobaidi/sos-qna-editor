// v3.11.92 — Small chip «⏳ بانتظار موافقة المسؤول (N)» at the bottom of the editor while the signed-in user has
// requests waiting (v3.11.98; was: any request stored in this browser); a click checks now. Hidden at 0.
function renderInfographicApprovalWaitingChip() {
  const QNA = window.QNA || {};
  // v3.11.98 — the signed-in user's waiting requests only (set by check-infographic-approval-requests.js), not every
  // request stored in this browser.
  const count = typeof QNA.infographicApprovalVisibleCount === 'number' ? QNA.infographicApprovalVisibleCount : 0;
  let chip = document.getElementById('qnaInfoApprovalWaitingChip');
  if (!count) { if (chip) chip.remove(); return null; }
  if (!chip) {
    chip = document.createElement('button');
    chip.type = 'button';
    chip.id = 'qnaInfoApprovalWaitingChip';
    chip.dir = 'rtl';
    chip.title = 'اضغط للتحقق الآن';
    chip.style.cssText = 'position:fixed;bottom:16px;left:50%;transform:translateX(-50%);z-index:9990;background:#fff4e5;color:#7a4b00;border:2px solid #f0a020;border-radius:999px;padding:6px 16px;font-weight:800;font-size:14px;font-family:inherit;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.18)';
    chip.onclick = () => { if (typeof QNA.checkInfographicApprovalRequests === 'function') QNA.checkInfographicApprovalRequests(); };
    document.body.appendChild(chip);
  }
  chip.textContent = `⏳ بانتظار موافقة المسؤول (${count})`;
  return chip;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.renderInfographicApprovalWaitingChip = renderInfographicApprovalWaitingChip;
}
if (typeof module !== 'undefined' && module.exports) module.exports = renderInfographicApprovalWaitingChip;
