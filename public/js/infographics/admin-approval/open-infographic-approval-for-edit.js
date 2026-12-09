// v3.11.99 — Editor page opened with ?editApproval=<id> («✏️» on a «⏳ قيد المعالجة» card in the archive — any user for a
// waiting card, the owner for «❌ مطلوب تعديل»): loads that
// request's saved fields into the editor (same loader as the archive's ✏️) and remembers the id, so the corrected export
// replaces the old card. Waits for the editor to be ready (up to 30 s). Returns true when opened.
async function openInfographicApprovalForEdit() {
  const QNA = window.QNA = window.QNA || {};
  const id = new URLSearchParams(window.location.search).get('editApproval') || '';
  if (!/^[a-z0-9]{6,40}$/.test(id)) return false;
  const status = document.getElementById('status');
  const say = (text, kind) => { if (status) { status.textContent = text; status.className = `status is-${kind}`; } };
  for (let i = 0; i < 120 && !(typeof QNA.loadArchivedInfographicIntoEditor === 'function' && typeof window.syncPreview === 'function' && window.state); i += 1) {
    await new Promise((resolve) => setTimeout(resolve, 250));
  }
  try {
    const email = encodeURIComponent(((QNA.editorProfile || {}).email) || '');
    const res = await fetch(`/api/infographics/admin-approval/${id}/metadata?email=${email}`, { cache: 'no-store' });
    const data = res.ok ? await res.json() : null;
    if (!data || !data.ok || !data.metadata) throw new Error('الطلب غير متاح');
    await QNA.loadArchivedInfographicIntoEditor(data.metadata, window.state, window.syncPreview);
    // Only the owner's corrected version replaces the old request; anyone else sends a new one of their own.
    QNA.infographicApprovalReplaces = data.mine ? id : '';
    history.replaceState({}, '', '/');
    say(data.mine ? '✏️ فُتح الإنفوجرافيك للتعديل — بعد التعديل اضغط «تصدير / حفظ» لإعادة إرساله إلى المسؤول' : '✏️ فُتح الإنفوجرافيك للتعديل — الحفظ / التصدير يحتاج موافقة المسؤول (طلب جديد باسمك)', 'success');
    return true;
  } catch (error) {
    console.warn('[QNA] approval edit open failed:', error);
    say(`تعذر فتح الطلب للتعديل: ${error.message}`, 'error');
    return false;
  }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.openInfographicApprovalForEdit = openInfographicApprovalForEdit;
  if (typeof document !== 'undefined') openInfographicApprovalForEdit();
}
if (typeof module !== 'undefined' && module.exports) module.exports = openInfographicApprovalForEdit;
