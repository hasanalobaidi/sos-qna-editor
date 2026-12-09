window.QNA = window.QNA || {};

// v3.10.56 — how the editor shows a notice about the Amir X MONITOR (not about a post):
// a small, quiet card in the corner. No sound, no template switch, no «تصميم المنشور» button.
//
// It must never look like the maroon post banner: a health notice read as "the Amir posted"
// is exactly the false alarm this release removes. Grey/dark card, its own id, so it never
// replaces a real post banner that may be on screen at the same moment.
//
// «عادت للعمل» closes itself after 20 seconds (good news, nothing to do); a breakage stays until
// closed by hand, because that one the admin has to know about.
// Only the admin receives these (server: broadcast-amir-health-notice.js).
window.QNA.showAmirHealthNotice = function showAmirHealthNotice(notice) {
  if (!notice || !document.body) {
    console.warn('[QNA] Amir health notice: nothing to show or no <body>');
    return null;
  }

  const existing = document.getElementById('amirHealthNotice');
  if (existing) existing.remove();

  const isRecovered = notice.kind === 'recovered';
  const card = document.createElement('div');
  card.id = 'amirHealthNotice';
  card.dir = 'rtl';
  card.setAttribute('role', 'status');
  card.style.cssText = [
    'position:fixed', 'bottom:18px', 'left:18px', 'z-index:2147483500',
    'max-width:360px', 'box-sizing:border-box', 'padding:12px 14px',
    'border-radius:10px', 'color:#fff', 'font-size:13px', 'line-height:1.7',
    "font-family:'Noto Kufi Arabic','Segoe UI',sans-serif",
    'box-shadow:0 6px 20px rgba(0,0,0,.3)',
    isRecovered ? 'background:#2f5d3a' : 'background:#3a3f47'
  ].join(';');

  const head = document.createElement('div');
  head.style.cssText = 'display:flex;align-items:flex-start;gap:8px;font-weight:700';
  const title = document.createElement('span');
  title.style.cssText = 'flex:1 1 auto';
  title.textContent = String(notice.text || notice.title || 'تنبيه حول مراقبة حساب الأمير').split('\n')[0];
  const close = document.createElement('button');
  close.type = 'button';
  close.setAttribute('aria-label', 'إغلاق');
  close.textContent = '×';
  close.style.cssText = 'background:transparent;border:0;color:#fff;font-size:18px;line-height:1;cursor:pointer;padding:0 2px';
  close.addEventListener('click', () => card.remove());
  head.appendChild(title);
  head.appendChild(close);

  const body = document.createElement('div');
  body.style.cssText = 'font-weight:400;opacity:.9;white-space:pre-line;margin-top:4px';
  body.textContent = String(notice.text || '').split('\n').slice(1).filter(line => line.trim()).join('\n')
    + '\n(تنبيه للمدير فقط — حالة المراقبة، وليس منشوراً جديداً)';

  card.appendChild(head);
  card.appendChild(body);
  document.body.appendChild(card);

  if (isRecovered) setTimeout(() => { if (card.isConnected) card.remove(); }, 20000);
  return card;
};
