// v3.11.92 — «تمت المراجعة والاعتماد» on a «عام» infographic by an editor who is not the admin (Hasan 2026-10-23):
// the export still runs (Method 1, in the browser) but its pictures go to the admin's request, not the archive and
// not the editor's device. Resolves true when it took over the click (held, or stopped with a message), false when
// the export goes on as before (not «عام», or the admin). Never falls back to a direct «معتمد» export on errors.
async function holdGeneralInfographicForAdmin(target) {
  const QNA = window.QNA || {};
  const template = (window.state && window.state.template) || document.body.getAttribute('data-template') || '';
  const meta = (QNA.infographicMetaCache || {})[template];
  if (!meta || meta.section !== 'عام') return false;
  const profile = QNA.editorProfile || {};
  const headline = (window.infographicValues && window.infographicValues.headline) || (window.state && window.state.headline) || '';
  let answer = null;
  try {
    const res = await fetch('/api/infographics/admin-approval/start', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      // v3.11.99 — replaces: a corrected version of a «❌ مطلوب تعديل» request (opened with «✏️ تعديل»)
      body: JSON.stringify({ template, section: meta.section, headline, editorName: profile.name || '', editorEmail: profile.email || '', replaces: QNA.infographicApprovalReplaces || '' })
    });
    answer = res.ok ? await res.json() : null;
  } catch (error) {
    console.warn('[QNA] approval start failed:', error);
  }
  if (!answer || !answer.ok) {
    if (typeof QNA.showInfographicApprovalNotice === 'function') {
      QNA.showInfographicApprovalNotice('error', '⚠️ تعذر إرسال طلب الاعتماد', ['لم يُحفظ شيء. تحقق من الاتصال ثم أعد المحاولة.']);
    }
    return true;
  }
  if (answer.mode !== 'pending') return false;
  QNA.infographicApprovalReplaces = '';
  const button = document.getElementById('btnExportMethod1') || target;
  if (!button) { console.warn('[QNA] approval: export button missing'); return true; }
  // v3.11.97 — the hold remembers its template: it only ever applies to THIS export (never to a post opened later).
  QNA.infographicAdminHold = { id: answer.id, headline, template, active: true, startedAt: Date.now() };
  // The archive upload carries this in its metadata; the server keeps the picture with the request.
  QNA.infographicExportApproval = `pending_admin:${answer.id}`;
  button.dataset.qnaApprovalPass = '1';
  button.click();
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.holdGeneralInfographicForAdmin = holdGeneralInfographicForAdmin;
}
if (typeof module !== 'undefined' && module.exports) module.exports = holdGeneralInfographicForAdmin;
