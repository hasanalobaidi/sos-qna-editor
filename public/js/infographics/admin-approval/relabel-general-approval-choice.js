// v3.11.95 — Hasan (2026-10-23, screenshot): for an editor on a «عام» infographic, the first choice of the approval
// window must not promise «إرسال تنبيه / شارة معتمد» — it reads «✅ تمت المراجعة واعتماد المحتوى ، سيتم ارسال طلب
// الاعتماد الفني للمسؤول» (no second line). The button's answer ('approved') is unchanged. Returns true when relabelled.
function relabelGeneralApprovalChoice(modal) {
  if (!modal) { console.warn('[QNA] approval window missing'); return false; }
  const button = Array.from(modal.querySelectorAll('button')).find((b) => /تمت المراجعة/.test(b.textContent || ''));
  if (!button) { console.warn('[QNA] approval choice missing'); return false; }
  const lines = button.querySelectorAll('div');
  if (!lines.length) return false;
  lines[0].textContent = '✅ تمت المراجعة واعتماد المحتوى ، سيتم ارسال طلب الاعتماد الفني للمسؤول';
  for (let i = 1; i < lines.length; i += 1) lines[i].remove();
  button.dataset.qnaAdminApprovalRequest = '1';
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.relabelGeneralApprovalChoice = relabelGeneralApprovalChoice;
}
if (typeof module !== 'undefined' && module.exports) module.exports = relabelGeneralApprovalChoice;
