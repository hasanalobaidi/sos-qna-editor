// v3.11.99 — The infographics archive's «⏳ قيد المعالجة» section, above the archive grid (Hasan 2026-10-23):
//   waiting card (every user): blurred picture (🔒), «👤 <editor>», «✅ اعتمده المحرر · ⏳ بانتظار موافقة المسؤول»,
//     «✏️ فتح للتعديل» (opens in the editor; saving needs the admin) — never open / download / export the picture;
//     the admin sees the real picture + ✅ اعتماد / ❌ عدم الموافقة
//   «❌ مطلوب تعديل» card (owner / admin): reason, «✏️ تعديل», «🗑️ إزالة» (owner).
// data = GET /api/infographics/admin-approval/processing. Hidden when empty or on the trash tab. Returns the section.
function renderInfographicApprovalProcessingSection(data) {
  const QNA = window.QNA || {};
  const grid = document.getElementById('archiveGrid');
  if (!grid || !grid.parentNode) { console.warn('[QNA] archive grid missing'); return null; }
  let section = document.getElementById('qnaInfoApprovalProcessing');
  if (!section) {
    section = document.createElement('section');
    section.id = 'qnaInfoApprovalProcessing';
    section.dir = 'rtl';
    section.style.cssText = 'margin:0 0 18px;padding:14px;border:2px solid #f0a020;border-radius:14px;background:#fffaf0';
    grid.parentNode.insertBefore(section, grid);
  }
  const requests = (data && data.requests) || [];
  const onTrash = ((QNA.infographicsArchiveViewState || {}).currentTab || 'active') !== 'active';
  section.style.display = requests.length && !onTrash ? '' : 'none';
  section.textContent = '';
  const head = document.createElement('div');
  head.textContent = `⏳ قيد المعالجة (${requests.length}) — إنفوجرافيك «عام» بانتظار موافقة المسؤول`;
  head.style.cssText = 'font-size:18px;font-weight:800;color:#8A1538;margin-bottom:10px';
  section.appendChild(head);
  const list = document.createElement('div');
  list.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:12px';
  section.appendChild(list);
  const refresh = () => { if (typeof QNA.refreshInfographicApprovalProcessing === 'function') QNA.refreshInfographicApprovalProcessing(); };
  const button = (text, bg, onClick) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = text;
    b.style.cssText = `margin:3px;padding:7px 12px;border:0;border-radius:9px;background:${bg};color:#fff;font-weight:800;font-size:13px;font-family:inherit;cursor:pointer`;
    b.onclick = (event) => { event.stopPropagation(); onClick(); };
    return b;
  };
  requests.forEach((r) => {
    const card = document.createElement('div');
    card.className = 'qna-info-approval-card';
    card.dataset.id = r.id;
    card.dataset.state = r.state;
    card.style.cssText = 'background:#fff;color:#1b1b1f;border:1px solid #e3d3b0;border-radius:12px;padding:8px;text-align:center';
    const frame = document.createElement('div');
    frame.style.cssText = 'position:relative;border-radius:8px;overflow:hidden;background:#eceef2;aspect-ratio:4/5;user-select:none';
    frame.oncontextmenu = (event) => event.preventDefault();
    const src = r.pictureUrl || r.previewUrl;
    if (src) {
      const img = document.createElement('img');
      img.src = src;
      img.alt = '';
      img.draggable = false;
      img.style.cssText = `width:100%;height:100%;object-fit:cover;display:block;pointer-events:none${r.pictureUrl ? '' : ';filter:blur(4px);transform:scale(1.08)'}`;
      frame.appendChild(img);
    }
    if (!r.pictureUrl) {
      const lock = document.createElement('div');
      lock.textContent = '🔒';
      lock.title = 'لا يمكن فتح أو تنزيل الإنفوجرافيك قبل موافقة المسؤول';
      lock.style.cssText = 'position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:34px';
      frame.appendChild(lock);
    }
    card.appendChild(frame);
    const line = (text, css) => { const el = document.createElement('div'); el.textContent = text; el.style.cssText = css; card.appendChild(el); return el; };
    line(`👤 ${r.editorName}${r.mine ? ' (أنت)' : ''}`, 'font-weight:800;font-size:15px;margin-top:6px;color:#1b1b1f;opacity:1');
    if (r.headline) line(r.headline, 'font-size:13px;color:#444;margin-top:2px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap');
    if (r.state === 'changes') {
      line('❌ مطلوب تعديل', 'display:inline-block;margin-top:6px;padding:3px 10px;border-radius:999px;background:#b42318;color:#fff;font-weight:800;font-size:13px');
      line(r.reason ? `السبب: ${r.reason}` : 'لم يذكر المسؤول سبباً.', 'font-size:13px;margin-top:4px;color:#7a1a12');
    } else {
      line('✅ اعتمده المحرر · ⏳ بانتظار موافقة المسؤول', 'display:inline-block;margin-top:6px;padding:3px 10px;border-radius:999px;background:#fff4e5;color:#7a4b00;border:1px solid #f0a020;font-weight:800;font-size:12px');
    }
    let when = r.sentAt;
    try { when = new Date(r.sentAt).toLocaleString('ar-QA-u-nu-latn', { timeZone: 'Asia/Qatar', hour12: false }); } catch (_) {}
    line(`🕒 ${when}`, 'font-size:12px;color:#666;margin-top:4px');
    const actions = document.createElement('div');
    actions.style.cssText = 'margin-top:6px';
    if (r.canDecide) {
      actions.appendChild(button('✅ اعتماد', '#0e703c', async () => { await QNA.decideInfographicApprovalFromPanel(r.id, 'approve'); refresh(); }));
      actions.appendChild(button('❌ عدم الموافقة', '#b42318', async () => { await QNA.decideInfographicApprovalFromPanel(r.id, 'reject'); refresh(); }));
    }
    if (r.canEdit) {
      actions.appendChild(button(r.state === 'changes' ? '✏️ تعديل' : '✏️ فتح للتعديل', '#8A1538', () => {
        window.location.href = `/?editApproval=${encodeURIComponent(r.id)}`;
      }));
    }
    if (r.state === 'changes' && r.mine) {
      actions.appendChild(button('🗑️ إزالة', '#6b7280', async () => {
        if (!window.confirm('إزالة هذا الطلب من «قيد المعالجة»؟')) return;
        await fetch(`/api/infographics/admin-approval/${encodeURIComponent(r.id)}/close`, { method: 'POST' }).catch(() => null);
        refresh();
      }));
    }
    card.appendChild(actions);
    list.appendChild(card);
  });
  return section;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.renderInfographicApprovalProcessingSection = renderInfographicApprovalProcessingSection;
}
if (typeof module !== 'undefined' && module.exports) module.exports = renderInfographicApprovalProcessingSection;
