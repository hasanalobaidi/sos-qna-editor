window.QNA = window.QNA || {};

// The alert as the editor sees it: a banner at the top of the page that stays until it is
// dismissed.
//
// IT DOES NOT AUTO-HIDE. A toast that fades after five seconds is missed by anyone who was
// looking at the canvas, and being missed is the one failure this whole feature exists to
// prevent. It is dismissed by hand, or by following the link.
//
// Built in JS rather than placed in the HTML because it has to appear on the post editor, the
// admin page and Design Studio alike, and three copies of the same markup would drift.
window.QNA.showAmirAlertBanner = function showAmirAlertBanner(alert) {
  if (!alert) return null;

  const existing = document.getElementById('amirAlertBanner');
  if (existing) existing.remove();

  const banner = document.createElement('div');
  banner.id = 'amirAlertBanner';
  banner.dir = 'rtl';
  banner.setAttribute('role', 'alert');
  banner.style.cssText = [
    'position:fixed', 'top:0', 'left:0', 'right:0', 'z-index:2147483600',
    'display:flex', 'align-items:center', 'gap:14px',
    'padding:14px 20px', 'box-sizing:border-box',
    // QNA maroon, so it is unmistakably an agency alert and not a browser notice.
    'background:linear-gradient(90deg,#8a1538,#a81a45)', 'color:#fff',
    "font-family:'Noto Kufi Arabic','Segoe UI',sans-serif", 'font-size:15px',
    'box-shadow:0 4px 18px rgba(0,0,0,.35)',
    'animation:amirAlertIn .35s ease-out'
  ].join(';');

  if (!document.getElementById('amirAlertBannerStyle')) {
    const style = document.createElement('style');
    style.id = 'amirAlertBannerStyle';
    style.textContent = '@keyframes amirAlertIn{from{transform:translateY(-100%);opacity:0}'
      + 'to{transform:translateY(0);opacity:1}}'
      + '#amirAlertBanner a.amir-open{background:#fff;color:#8a1538;text-decoration:none;'
      + 'padding:7px 16px;border-radius:6px;font-weight:700;white-space:nowrap}'
      + '#amirAlertBanner button.amir-preview-btn{background:#fff;color:#8a1538;border:0;'
      + 'padding:7px 16px;border-radius:6px;font-weight:700;white-space:nowrap;cursor:pointer;font:inherit}'
      + '#amirAlertBanner button.amir-design-btn{background:#fff;color:#8a1538;border:2px solid #fff;'
      + 'padding:7px 18px;border-radius:6px;font-weight:800;white-space:nowrap;cursor:pointer;font:inherit;box-shadow:0 2px 8px rgba(0,0,0,.25)}'
      + '#amirAlertBanner button.amir-design-btn:hover{background:#fdf2f4;color:#700f2c}'
      + '#amirAlertBanner button.amir-close{background:transparent;border:1px solid rgba(255,255,255,.5);'
      + 'color:#fff;width:30px;height:30px;border-radius:6px;cursor:pointer;font-size:17px;line-height:1}';
    document.head.appendChild(style);
  }

  const bell = document.createElement('span');
  bell.textContent = alert.isTest ? '🧪' : '🔔';
  bell.style.cssText = 'font-size:22px;flex:0 0 auto';

  const body = document.createElement('div');
  body.style.cssText = 'flex:1 1 auto;min-width:0';
  const title = document.createElement('div');
  title.style.cssText = 'font-weight:700;margin-bottom:2px';
  title.textContent = alert.title || 'منشور جديد من حساب الأمير';
  const meta = document.createElement('div');
  meta.style.cssText = 'font-size:12.5px;opacity:.9';
  meta.textContent = ['@' + (alert.handle || 'TamimBinHamad'), alert.time || ''].filter(Boolean).join(' · ');
  body.appendChild(title);
  body.appendChild(meta);
  // v3.11.13 — «⏳ جاري تنفيذ البوست آلياً…» (only when the post will be made automatically).
  const pendingNote = typeof window.QNA.createAmirAutoPostPendingNote === 'function'
    ? window.QNA.createAmirAutoPostPendingNote(alert) : null;
  if (pendingNote) body.appendChild(pendingNote);
  // v3.11.14 — the line never promises forever: «تأخّر التنفيذ الآلي…» after 3 minutes.
  if (pendingNote && typeof window.QNA.startAmirAutoPostPendingTimeout === 'function') {
    window.QNA.startAmirAutoPostPendingTimeout(pendingNote);
  }

  const open = document.createElement('a');
  open.className = 'amir-open';
  open.href = alert.link || 'https://x.com/TamimBinHamad';
  open.target = '_blank';
  open.rel = 'noopener noreferrer';
  open.textContent = 'فتح الحساب';

  const close = document.createElement('button');
  close.className = 'amir-close';
  close.type = 'button';
  close.setAttribute('aria-label', 'إغلاق');
  close.textContent = '×';
  close.addEventListener('click', () => banner.remove());

  // Opening the preview is what the editor actually wants next, so it sits before the link to
  // X - reading the post inside the editor is the reason the preview exists.
  const preview = document.createElement('button');
  preview.type = 'button';
  preview.className = 'amir-open amir-preview-btn';
  preview.textContent = 'عرض المنشور';
  preview.addEventListener('click', () => {
    if (typeof window.QNA.openAmirPostPreview === 'function') window.QNA.openAmirPostPreview(true);
  });

  const design = document.createElement('button');
  design.type = 'button';
  design.className = 'amir-open amir-design-btn';
  design.textContent = 'تصميم المنشور في المحرر';
  design.addEventListener('click', () => {
    banner.remove();
    // v3.11.10 — opens THIS alarm's post text, never "the latest" post (which may be another).
    const alertText = String((alert && (alert.postText || (alert.post && alert.post.text))) || '');
    if (typeof window.QNA.openAmirXInCurrentEditor === 'function') {
      window.QNA.openAmirXInCurrentEditor(alertText, { noLatestImport: true });
    }
  });

  banner.appendChild(bell);
  banner.appendChild(body);
  // v3.11.11 — no «تصميم المنشور في المحرر» button (Hasan 2026-10-17): this banner only announces
  // the new post. The ready, editable post comes with the second notification (archive toast).
  if (typeof window.QNA.openAmirPostPreview === 'function') banner.appendChild(preview);
  banner.appendChild(open);
  banner.appendChild(close);
  document.body.appendChild(banner);
  return banner;
};
