// v3.11.34 — Admin panel card «🪄 الخلفيات المحفوظة — التخزين»: how many backgrounds were saved to the
// shared list, how much storage they use (and their share of the disk), the temporary unsaved pictures
// (deleted after 24 h), per editor and per provider, and the newest ones. Data: GET
// /api/admin/generated-backgrounds/storage. On a failed fetch the previous content stays.
async function renderAdminGeneratedBackgroundsMonitor(container) {
  if (!container) return;
  let data;
  try {
    const res = await fetch('/api/admin/generated-backgrounds/storage', { credentials: 'same-origin' });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    data = await res.json();
  } catch (error) {
    console.warn('[QNA] generated backgrounds monitor failed', error);
    return;
  }
  const mb = (b) => `${((b || 0) / (1024 * 1024)).toFixed(1)} MB`;
  const pct = data.diskTotalBytes ? ((data.totalBytes / data.diskTotalBytes) * 100).toFixed(2) : '';
  const avg = data.savedCount ? mb(data.savedBytes / data.savedCount) : '—';
  const date = (iso) => {
    if (!iso) return '—';
    try { return new Date(iso).toLocaleString('en-GB', { timeZone: 'Asia/Qatar', dateStyle: 'medium', timeStyle: 'short' }); } catch (e) { return iso; }
  };
  const esc = (t) => String(t == null ? '' : t).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const rows = (list, nameKey) => (list || []).map((r) => `<div><span>${esc(r[nameKey] || '—')}</span><span>${r.count} · ${mb(r.bytes)}</span></div>`).join('') || '<div><span>—</span><span></span></div>';
  const newest = (data.newest || []).map((r) => `<div><span>${esc(r.nameAr || '—')} <small style="color:var(--text-muted)">${esc(r.createdBy || '')} · ${esc(date(r.createdAt))}</small></span><span>${mb(r.bytes)}</span></div>`).join('') || '<div><span>لا توجد خلفيات محفوظة بعد</span><span></span></div>';
  container.dir = 'rtl';
  container.innerHTML = `
    <h2 style="margin:0 0 8px;font-size:17px;color:#8A1538">🪄 الخلفيات المحفوظة — التخزين</h2>
    <div class="storage-summary">
      <strong data-gen-bg-count>${data.savedCount}</strong> خلفية محفوظة ·
      <strong data-gen-bg-bytes>${mb(data.savedBytes)}</strong> (متوسط ${avg}) ·
      المجموع مع المؤقتة <strong>${mb(data.totalBytes)}</strong>${pct ? ` = ${pct}% من القرص` : ''}
    </div>
    <div class="storage-breakdown">
      <div><span>صور مولّدة غير محفوظة (تُحذف بعد 24 ساعة)</span><span>${data.rawCount} · ${mb(data.rawBytes)}</span></div>
      ${data.orphanCount ? `<div><span>ملفات غير مسجّلة في القائمة</span><span>${data.orphanCount} · ${mb(data.orphanBytes)}</span></div>` : ''}
      <div><span>أقدم / أحدث خلفية</span><span>${esc(date(data.oldestAt))} / ${esc(date(data.newestAt))}</span></div>
    </div>
    <h3 style="margin:12px 0 4px;font-size:14px">حسب المحرر</h3>
    <div class="storage-breakdown">${rows(data.byEditor, 'name')}</div>
    <h3 style="margin:12px 0 4px;font-size:14px">حسب المزوّد</h3>
    <div class="storage-breakdown">${rows(data.byProvider, 'provider')}</div>
    <h3 style="margin:12px 0 4px;font-size:14px">أحدث الخلفيات المحفوظة</h3>
    <div class="storage-breakdown">${newest}</div>
    <div class="storage-tmp-note" style="margin-top:8px"><span>لا يوجد حد أعلى ولا حذف تلقائي للخلفيات المحفوظة حالياً.</span><span></span></div>`;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.renderAdminGeneratedBackgroundsMonitor = renderAdminGeneratedBackgroundsMonitor;
}
if (typeof module !== 'undefined' && module.exports) module.exports = renderAdminGeneratedBackgroundsMonitor;
