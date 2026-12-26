// Export method 8 — Verified DOM snapshot (beta). Same engine as Method 1
// (modern-screenshot), wrapped in a text-overflow guarantee:
//   1. Pre-check + repair: refitHeadlineForExport verifies via real DOM
//      layout that every headline line fits its background box, re-wrapping
//      after fonts load (and shrinking as a last resort) if it doesn't.
//   2. Snapshot with Method 1's engine.
//   3. Post-check: verifyExportHeadlinePixels scans the ACTUAL exported
//      image for headline pixels outside the box.
//   4. Dirty result → one retry; still dirty → fall back to Server v2
//      (a real Chromium screenshot, immune to snapshot font substitution),
//      whose output is pixel-verified too. Never returns a dirty image.
async function exportWithVerifiedSnapshot(cfg, item) {
  const previewFrame = document.getElementById('previewFrame');
  if (!window.QNA || typeof window.QNA.refitHeadlineForExport !== 'function'
      || typeof window.QNA.verifyExportHeadlinePixels !== 'function') {
    throw new Error('Verified export helpers are not loaded.');
  }

  const attempt = async () => {
    const report = await window.QNA.refitHeadlineForExport(previewFrame);
    const blob = await exportWithModernScreenshot(cfg, item);
    const verdict = await window.QNA.verifyExportHeadlinePixels(blob, report);
    return { blob, verdict };
  };

  let { blob, verdict } = await attempt();
  if (!verdict.clean) {
    ({ blob, verdict } = await attempt());
  }
  if (verdict.clean) return blob;

  // Browser snapshot dirty twice — server fallback (screenshot-grade render).
  if (typeof exportWithServerV2 !== 'function') {
    throw new Error('النص خرج عن الصندوق في اللقطة ولا يتوفر تصدير الخادم البديل. / Headline overflowed in the snapshot and the server fallback is unavailable.');
  }
  const serverResult = await exportWithServerV2(cfg, item);
  const serverBlob = serverResult && serverResult.blob ? serverResult.blob : serverResult;
  const report = window.QNA.getHeadlineFitReport(previewFrame);
  const serverVerdict = await window.QNA.verifyExportHeadlinePixels(serverBlob, report);
  if (!serverVerdict.clean) {
    throw new Error('تعذّر إنتاج صورة نظيفة: النص خارج صندوق العنوان في كل المحاولات. / Verified export failed: headline text stayed outside its box in every attempt.');
  }
  return serverResult;
}
