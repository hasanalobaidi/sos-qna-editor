// v3.12.88 — Hasan (2026-10-31): the Video Archive's activity goes to @QNAeGRAPHICSbot — opening, tabs,
// filters, preview, download, with the card's title (video name — date). Delete / restore / permanent
// delete are logged by the SERVER only when they succeed (server/video/activity/), so they are skipped here.
function installVideoArchiveActivityLogger() {
  if (window.__qnaVideoArchiveLogger) return;
  window.__qnaVideoArchiveLogger = true;
  const QNA = window.QNA || {};
  if (typeof QNA.sendVideoActivity !== 'function' || typeof QNA.shouldLogInfographicControl !== 'function') {
    console.warn('[QNA video] archive activity helpers missing');
    return;
  }
  const clean = (text) => String(text || '').replace(/\s+/g, ' ').trim().slice(0, 140);
  const cardTitle = (el) => {
    const card = el.closest('.video-card');
    if (card) {
      // «name — date — ⏰ HH:MM», the same style as the server's lines: the card's <h2> holds the name as text
      // and «date — ⏰ HH:MM:SS» in a <bdi> (no space between them in textContent); seconds dropped.
      const title = card.querySelector('h2');
      if (!title) return '';
      const day = title.querySelector('bdi');
      const name = clean([...title.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent).join(' '));
      const when = day ? clean(day.textContent).replace(/(⏰\s*\d{1,2}:\d{2}):\d{2}/, '$1') : '';
      return [name, when].filter(Boolean).join(' — ');
    }
    if (el.closest('#videoPreviewModal')) {
      const modalTitle = document.getElementById('modalVideoTitle');
      return modalTitle ? clean(modalTitle.textContent).replace(/^🎬\s*/, '') : '';
    }
    return '';
  };
  // field (control id) + raw (its value) let the server write the line in English (Hasan, 2026-10-31).
  const send = (kind, label, value, field, raw, file) => {
    if (!label && !value) return;
    QNA.sendVideoActivity({ template: 'video-archive', kind, label, value, field: field || '', raw: raw || '', ...(file ? { file } : {}) });
  };
  const resolveDownloadFile = (el) => {
    if (!el) return '';
    if (el.dataset && el.dataset.videoFile) return String(el.dataset.videoFile).trim();
    try { return decodeURIComponent(new URL(el.href || '', window.location.href).pathname.split('/').pop() || ''); } catch (_) { return ''; }
  };
  send('open', 'فتح أرشيف الفيديو', '');
  document.addEventListener('click', (event) => {
    const el = event.target && event.target.closest ? event.target.closest('button, [role="button"], a') : null;
    if (!el || !QNA.shouldLogInfographicControl(el)) return;
    if (el.classList.contains('video-action-btn') || el.id === 'modalVideoClose' || el.closest('#qnaArchiveNav, #qnaEditorNav')) return;
    if (el.classList.contains('video-preview-badge')) { send('preview', 'معاينة', cardTitle(el)); return; }
    if (el.classList.contains('download') || el.id === 'modalVideoDownload') { send('download', 'تنزيل MP4', cardTitle(el), '', '', resolveDownloadFile(el)); return; }
    if (el.id === 'tabActive' || el.id === 'tabTrash') { send('tab', 'تبويب', QNA.getInfographicControlLabel(el).replace(/\s*\d+$/, ''), el.id, ''); return; }
    send('button', QNA.getInfographicControlLabel(el), cardTitle(el), el.id, '');
  }, true);
  document.addEventListener('change', (event) => {
    const el = event.target;
    if (!el || !el.tagName || !/^(INPUT|SELECT)$/.test(el.tagName) || !QNA.shouldLogInfographicControl(el)) return;
    send('select', QNA.getInfographicControlLabel(el), QNA.getInfographicControlValue(el) || 'الكل', el.id, el.value);
  }, true);
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installVideoArchiveActivityLogger = installVideoArchiveActivityLogger;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', installVideoArchiveActivityLogger);
  else installVideoArchiveActivityLogger();
}
