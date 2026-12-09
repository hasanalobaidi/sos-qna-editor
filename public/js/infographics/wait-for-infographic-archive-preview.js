window.QNA = window.QNA || {};

window.QNA.waitForInfographicArchivePreview = async function waitForInfographicArchivePreview(frame, templateId, timeoutMs = 8000, expectedSearch = '') {
  if (!frame || !templateId) {
    console.warn('[QNA] Archived infographic preview frame or template missing');
    throw new Error('Archived infographic preview is unavailable');
  }
  const expectedPath = `/sos-qna-editor/preview/${templateId}`;
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    try {
      const win = frame.contentWindow;
      if (win && win.location.pathname === expectedPath
        && (!expectedSearch || win.location.search === expectedSearch)
        && win.document.readyState === 'complete'
        && win.performance.getEntriesByType('navigation')[0]?.loadEventEnd > 0
        && typeof win.QNA?.setAll === 'function') return;
    } catch (_) { /* Wait for the new iframe document. */ }
    await new Promise(resolve => setTimeout(resolve, 50));
  }
  throw new Error('Archived infographic preview did not finish loading');
};
