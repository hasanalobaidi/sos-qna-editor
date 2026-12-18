// v3.11.92 — The admin's list of «عام» infographics waiting for approval: picture, editor, title, time and
// ✅ اعتماد / 💬 محادثة / ❌ عدم الموافقة. requests = the server's pending list.
function openInfographicApprovalAdminList(requests) {
  const QNA = window.QNA || {};
  const old = document.getElementById('qnaInfoApprovalAdminList');
  if (old) old.remove();
  const overlay = document.createElement('div');
  overlay.id = 'qnaInfoApprovalAdminList';
  overlay.dir = 'rtl';
  overlay.setAttribute('role', 'dialog');
  overlay.style.cssText = 'position:fixed;inset:0;z-index:100001;background:rgba(10,12,20,.55);display:flex;align-items:center;justify-content:center;padding:16px';
  const box = document.createElement('div');
  box.style.cssText = 'background:#fff;color:#1b1b1f;border-radius:14px;max-width:640px;width:100%;max-height:88vh;overflow:auto;padding:18px;font-family:inherit;border-top:6px solid #8A1538';
  const head = document.createElement('div');
  head.textContent = `🟠 طلبات اعتماد إنفوجرافيك «عام» (${requests.length})`;
  head.style.cssText = 'font-size:18px;font-weight:800;color:#8A1538;margin-bottom:12px';
  box.appendChild(head);
  if (!requests.length) {
    const none = document.createElement('div');
    none.textContent = 'لا توجد طلبات بانتظار الموافقة.';
    box.appendChild(none);
  }
  const button = (text, bg, onClick) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = text;
    b.style.cssText = `margin:4px;padding:8px 14px;border:0;border-radius:9px;background:${bg};color:#fff;font-weight:800;font-family:inherit;cursor:pointer`;
    b.onclick = onClick;
    return b;
  };
  requests.forEach((request) => {
    const card = document.createElement('div');
    card.className = 'qna-info-approval-request';
    card.dataset.id = request.id;
    card.style.cssText = 'border:1px solid #d7dbe4;border-radius:10px;padding:10px;margin:10px 0';
    (request.files || []).forEach((file) => {
      const img = document.createElement('img');
      img.src = file.url;
      img.alt = file.name;
      img.style.cssText = 'display:block;max-width:100%;max-height:340px;margin:0 auto 8px;border-radius:6px';
      card.appendChild(img);
    });
    const info = document.createElement('div');
    let time = request.submittedAt || request.createdAt;
    try { time = new Date(time).toLocaleString('ar-QA-u-nu-latn', { timeZone: 'Asia/Qatar', hour12: false }); } catch (_) {}
    info.textContent = `👤 ${request.editor.name || ''} ${request.editor.email ? `<${request.editor.email}>` : ''} · 🕒 ${time}${request.headline ? ` · 📝 ${request.headline}` : ''}${request.status === 'rejecting' ? ' · ✍️ بانتظار سبب الرفض في البوت' : ''}`;
    info.style.cssText = 'font-weight:600;font-size:14px;margin-bottom:6px';
    card.appendChild(info);
    card.appendChild(button('✅ اعتماد', '#0e703c', () => QNA.decideInfographicApprovalFromPanel(request.id, 'approve')));
    card.appendChild(button('💬 محادثة المحرر', '#455a64', () => {
      if (typeof QNA.openChat === 'function') QNA.openChat();
      else window.alert(`${request.editor.name || ''} ${request.editor.email || ''}`);
    }));
    card.appendChild(button('❌ عدم الموافقة', '#b42318', () => QNA.decideInfographicApprovalFromPanel(request.id, 'reject')));
    box.appendChild(card);
  });
  const close = button('إغلاق', '#8A1538', () => overlay.remove());
  box.appendChild(close);
  overlay.appendChild(box);
  overlay.addEventListener('click', (event) => { if (event.target === overlay) overlay.remove(); });
  document.body.appendChild(overlay);
  return overlay;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.openInfographicApprovalAdminList = openInfographicApprovalAdminList;
}
if (typeof module !== 'undefined' && module.exports) module.exports = openInfographicApprovalAdminList;
