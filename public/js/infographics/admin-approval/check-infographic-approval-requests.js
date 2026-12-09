// v3.11.92 — Asks the server about this browser's waiting requests and acts on the answers:
//   approved → files downloaded + «✅ تمت الموافقة» + export badge «+N» (v3.11.96; archive refreshed)   rejected → «❌ لم تتم الموافقة» + reason
//   expired → «⌛ انتهت مهلة الطلب»   cancelled / unknown → dropped quietly   pending → kept.
//   v3.11.98: only requests the server marks `mine` (the signed-in user's) are shown / counted / acted on.
// A single check runs at a time. Returns the list still waiting.
async function checkInfographicApprovalRequests() {
  const QNA = window.QNA || {};
  if (typeof QNA.readPendingInfographicApprovals !== 'function' || typeof QNA.savePendingInfographicApprovals !== 'function') return [];
  const waiting = QNA.readPendingInfographicApprovals();
  // v3.12.00 — nobody signed in: nothing is shown, downloaded or dropped; the results wait for their owner's sign-in.
  const signedIn = typeof QNA.readSignedInApprovalEditor === 'function' ? QNA.readSignedInApprovalEditor() : null;
  if (!signedIn) { QNA.infographicApprovalVisibleCount = 0; return waiting; }
  if (!waiting.length) {
    QNA.infographicApprovalVisibleCount = 0;
    if (typeof QNA.renderInfographicApprovalWaitingChip === 'function') QNA.renderInfographicApprovalWaitingChip();
    return waiting;
  }
  if (QNA.infographicApprovalCheckBusy) return waiting;
  QNA.infographicApprovalCheckBusy = true;
  try {
    const email = encodeURIComponent(signedIn.email || '');
    const res = await fetch(`/api/infographics/admin-approval/status?ids=${waiting.map((item) => item.id).join(',')}&email=${email}&t=${Date.now()}`, { cache: 'no-store' });
    if (!res.ok) return waiting;
    const data = await res.json();
    const answers = new Map((data.requests || []).map((item) => [item.id, item]));
    const keep = [];
    let visible = 0;
    for (const item of waiting) {
      const answer = answers.get(item.id);
      // v3.11.98 — another user's request in this browser (e.g. Admin TEST, then the admin signed in): kept for its
      // owner, never shown, counted or acted on here.
      if (answer && answer.mine === false) { keep.push(item); continue; }
      if (answer && answer.status === 'pending') visible += 1;
      const name = (answer && answer.headline) || item.headline || '';
      if (answer && answer.status === 'pending') { keep.push(item); continue; }
      if (!answer || answer.status === 'cancelled') continue;
      if (answer.status === 'approved') {
        if (typeof QNA.downloadApprovedInfographicFiles === 'function') await QNA.downloadApprovedInfographicFiles(answer.files);
        // v3.11.96 — the «+N / تم الحفظ بنجاح» export badge and the editor's total come now, not at the held export.
        if (typeof QNA.showExportCountBadge === 'function') QNA.showExportCountBadge((answer.files || []).length || 1);
        document.dispatchEvent(new CustomEvent('qna:archive-updated', { detail: { action: 'approved', id: item.id } }));
        if (typeof QNA.showInfographicApprovalNotice === 'function') {
          QNA.showInfographicApprovalNotice('approved', '✅ تمت موافقة المسؤول', [name ? `«${name}»` : '',
            'حُفظ في أرشيف الإنفوجرافيك (معتمد من المحرر + المسؤول) وأُرسلت التنبيهات، وتم تنزيل الملفات على جهازك.'], answer.files);
        }
        if (typeof window.loadInfographicsArchive === 'function') { try { window.loadInfographicsArchive(); } catch (_) {} }
      } else if (answer.status === 'rejected') {
        if (typeof QNA.showInfographicApprovalNotice === 'function') {
          QNA.showInfographicApprovalNotice('rejected', '❌ لم تتم الموافقة', [name ? `«${name}»` : '',
            answer.reason ? `السبب: ${answer.reason}` : 'لم يذكر المسؤول سبباً.', 'لم يُحفظ شيء ولم يُنزَّل شيء — افتحه من أرشيف الإنفوجرافيك «⏳ قيد المعالجة» ← «✏️ تعديل» لتعديله وإعادة إرساله.']);
        }
      } else if (answer.status === 'expired') {
        if (typeof QNA.showInfographicApprovalNotice === 'function') {
          QNA.showInfographicApprovalNotice('expired', '⌛ انتهت مهلة الطلب', [name ? `«${name}»` : '',
            'لم يرد المسؤول خلال 24 ساعة — لم يُحفظ شيء. يمكنك إرسال الطلب من جديد.']);
        }
      }
    }
    QNA.infographicApprovalVisibleCount = visible;
    QNA.savePendingInfographicApprovals(keep);
    return keep;
  } catch (error) {
    console.warn('[QNA] approval status check failed:', error);
    return waiting;
  } finally {
    QNA.infographicApprovalCheckBusy = false;
  }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.checkInfographicApprovalRequests = checkInfographicApprovalRequests;
}
if (typeof module !== 'undefined' && module.exports) module.exports = checkInfographicApprovalRequests;
