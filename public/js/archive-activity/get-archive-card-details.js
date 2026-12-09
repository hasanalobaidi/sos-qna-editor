// v3.11.37 — What an archive card shows (posts or infographics archive): its title, template label, date
// line and image file. Used to say WHAT was viewed / downloaded. Missing parts are ''.
// One function per file (QNA rule).
function getArchiveCardDetails(el) {
  const card = el && el.closest ? el.closest('.card') : null;
  if (!card) return { title: '', template: '', date: '', file: '' };
  const clean = (node) => String((node && node.textContent) || '').replace(/\s+/g, ' ').trim();
  const meta = card.querySelectorAll('.card-meta span');
  const img = card.querySelector('img.card-img');
  let file = '';
  try { file = img && img.src ? decodeURIComponent(new URL(img.src, window.location.href).pathname.split('/').pop()) : ''; } catch (_) {}
  return {
    title: clean(card.querySelector('.card-title')).slice(0, 200),
    template: clean(meta[0]).slice(0, 80),
    date: clean(meta[meta.length - 1]).slice(0, 80),
    file: file.slice(0, 160)
  };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.getArchiveCardDetails = getArchiveCardDetails;
}
if (typeof module !== 'undefined' && module.exports) module.exports = getArchiveCardDetails;
