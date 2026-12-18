// v3.14.36 — Returns rich human-readable detail text for User Activity Logs (/admin) across all sections:
// video_edit (Video Archive / Video Editor), archive_opened / archive_item_viewed / archive_item_downloaded
// (Posts & Infographics Archives), info_edit (Infographics Editor), and Post exports/edits.
// One function per file (Rule A1).
(function () {
  window.QNA = window.QNA || {};
  window.QNA.describeActivityEntryDetail = function describeActivityEntryDetail(entry) {
    const e = entry || {};
    if (e.action === 'video_edit') {
      const parts = [e.value || '', e.file ? `(${e.file})` : ''].filter(Boolean);
      return parts.join(' ') || e.label || '';
    }
    if (e.action === 'archive_opened' || e.action === 'archive_item_viewed' || e.action === 'archive_item_downloaded') {
      return [e.title || '', e.archiveDate || '', e.file ? `(${e.file})` : ''].filter(Boolean).join(' — ');
    }
    if (e.action === 'info_edit') {
      return [e.label || '', e.value || ''].filter(Boolean).join(': ');
    }
    return e.headline || e.caption || e.xPostUrl || e.originalName || e.title || e.value || '';
  };
})();
