// v3.11.92 — The editor's window for the admin-approval flow (RTL, maroon):
//   kind 'sent' | 'approved' | 'rejected' | 'expired' | 'error'; lines = text lines; files = [{ name, savedUrl }]
//   (approved: a download link per file, in case the browser blocked the automatic download).
// Several notices stack (one per request). Returns the overlay element.
function showInfographicApprovalNotice(kind, title, lines, files) {
  const overlay = document.createElement('div');
  overlay.className = 'qna-info-approval-notice';
  overlay.dataset.kind = kind;
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.dir = 'rtl';
  overlay.style.cssText = 'position:fixed;inset:0;z-index:100003;background:rgba(10,12,20,.55);display:flex;align-items:center;justify-content:center;padding:16px';
  const box = document.createElement('div');
  const accent = { approved: '#0e703c', rejected: '#b42318', expired: '#8a6100', error: '#b42318' }[kind] || '#8A1538';
  box.style.cssText = `background:#fff;color:#1b1b1f;border-radius:14px;max-width:560px;width:100%;padding:20px;box-shadow:0 18px 50px rgba(0,0,0,.3);border-top:6px solid ${accent};font-family:inherit;line-height:1.6`;
  const head = document.createElement('div');
  head.textContent = title;
  head.style.cssText = `font-size:19px;font-weight:800;color:${accent};margin-bottom:10px`;
  box.appendChild(head);
  (Array.isArray(lines) ? lines : [lines]).filter(Boolean).forEach((line) => {
    const p = document.createElement('div');
    p.textContent = line;
    p.style.cssText = 'font-size:15px;font-weight:600;margin:6px 0';
    box.appendChild(p);
  });
  (Array.isArray(files) ? files : []).filter((file) => file && file.savedUrl).forEach((file) => {
    const a = document.createElement('a');
    a.href = file.savedUrl;
    a.download = file.name || '';
    a.textContent = `⬇️ ${file.name || 'تنزيل'}`;
    a.style.cssText = 'display:block;margin:6px 0;color:#8A1538;font-weight:700;word-break:break-all';
    box.appendChild(a);
  });
  const ok = document.createElement('button');
  ok.type = 'button';
  ok.textContent = 'حسناً';
  ok.style.cssText = 'margin-top:12px;padding:10px 22px;border:0;border-radius:10px;background:#8A1538;color:#fff;font-weight:800;font-size:15px;cursor:pointer;font-family:inherit';
  ok.onclick = () => overlay.remove();
  box.appendChild(ok);
  overlay.appendChild(box);
  overlay.addEventListener('click', (event) => { if (event.target === overlay) overlay.remove(); });
  document.body.appendChild(overlay);
  try { ok.focus(); } catch (_) {}
  return overlay;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.showInfographicApprovalNotice = showInfographicApprovalNotice;
}
if (typeof module !== 'undefined' && module.exports) module.exports = showInfographicApprovalNotice;
