// v3.11.38 — Adds the admin «📣» button to one infographics-archive card (next to ✏️ / 👁️ / 🗑️), once.
// Cards without a picture (purged) get none. The file name comes from the card's picture URL.
// One function per file (QNA rule).
function addAdminNotifyButtonToCard(card) {
  if (!card || card.querySelector('.circle-btn-admin-notify')) return false;
  const overlay = card.querySelector('.card-overlay');
  const img = card.querySelector('img.card-img');
  if (!overlay || !img || !img.getAttribute('src')) return false;
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'circle-btn circle-btn-admin-notify';
  button.title = 'إرسال تنبيه لهذا الإنفوجرافيك (الأدمن)';
  button.textContent = '📣';
  button.style.background = '#8A1538';
  button.style.color = '#fff';
  // v3.14.75: since v3.13.41 the card shows the small preview «/thumb?src=<archive file>&w=480» — the button must
  // carry the archive file itself (its last part was «thumb», so the server answered «not found in the archive»).
  let url = img.getAttribute('src');
  try {
    const parsed = new URL(url, window.location.href);
    if (parsed.pathname === '/thumb' && parsed.searchParams.get('src')) url = parsed.searchParams.get('src');
  } catch (_) {}
  button.dataset.adminNotifyUrl = url;
  overlay.appendChild(button);
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.addAdminNotifyButtonToCard = addAdminNotifyButtonToCard;
}
if (typeof module !== 'undefined' && module.exports) module.exports = addAdminNotifyButtonToCard;
