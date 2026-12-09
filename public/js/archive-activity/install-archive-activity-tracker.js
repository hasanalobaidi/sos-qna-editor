// v3.11.37 — Wiring only. On the posts archive (/archive) and the infographics archive (/infographics-archive):
// 'open' once per page load, 'view' for every 👁️ click, 'download' for every «تنزيل» / download link.
// On the editor page it reports only downloads of archived files (e.g. «⬇️ تنزيل للنشر» on a notification).
// Observes clicks only (capture phase); never stops or changes what the page does. One function per file.
function installArchiveActivityTracker() {
  window.QNA = window.QNA || {};
  const QNA = window.QNA;
  if (QNA.archiveActivityTrackerInstalled) return true;
  QNA.archiveActivityTrackerInstalled = true;
  if (typeof QNA.sendArchiveActivity !== 'function' || typeof QNA.getArchiveSectionForUrl !== 'function') {
    console.warn('[QNA] archive activity helpers missing');
    return false;
  }
  const pageSection = QNA.getArchiveSectionForUrl(window.location.href);
  const details = (el) => (typeof QNA.getArchiveCardDetails === 'function' ? QNA.getArchiveCardDetails(el) : {});
  let lastViewed = null;

  if (pageSection) QNA.sendArchiveActivity(pageSection, 'open', {});

  document.addEventListener('click', (event) => {
    const target = event.target && event.target.closest ? event.target : null;
    if (!target) return;
    const viewButton = pageSection ? target.closest('[data-view-id]') : null;
    if (viewButton) {
      lastViewed = details(viewButton);
      QNA.sendArchiveActivity(pageSection, 'view', lastViewed);
      return;
    }
    const link = target.closest('a[href]');
    if (!link) return;
    const section = QNA.getArchiveSectionForUrl(link.href);
    if (!section || (!link.hasAttribute('download') && pageSection !== section)) return;
    if (!link.hasAttribute('download') && !/\.(png|jpe?g|webp|zip|gif)(\?|$)/i.test(link.href)) return;
    let file = '';
    try { file = decodeURIComponent(new URL(link.href, window.location.href).pathname.split('/').pop()); } catch (_) {}
    const inModal = !link.closest('.card');
    const fromCard = inModal ? (lastViewed || {}) : details(link);
    const fallbackTitle = fromCard.title || String(link.getAttribute('download') || '').replace(/\.(png|jpe?g|webp|zip|gif)$/i, '').trim();
    QNA.sendArchiveActivity(section, 'download', { ...fromCard, title: fallbackTitle, file: file || fromCard.file || link.getAttribute('download') || '' });
  }, true);
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installArchiveActivityTracker = installArchiveActivityTracker;
  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', installArchiveActivityTracker);
    else installArchiveActivityTracker();
  }
}
if (typeof module !== 'undefined' && module.exports) module.exports = installArchiveActivityTracker;
