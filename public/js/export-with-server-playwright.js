// Export method 7 — server render via Playwright, a different headless engine
// than the Puppeteer methods. Posts the current post state to /api/render3,
// which drives a Chromium page through Playwright and screenshots it — useful to
// compare font/rendering fidelity against the Puppeteer path. Returns
// { blob, savedUrl }.
async function exportWithServerPlaywright(cfg, item) {
  const res = await fetch('/api/render3', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      template: (item.template && item.template.startsWith('new-templates-51')) ? 'new-templates-51' : item.template,
      section: item.section || '',
      headline: item.headline,
      date: state.date,
      imageUrl: item.imageUrl || '',
      photoHeight: state.photoHeight,
      picScale: item.picScale,
      imageY: item.imageY,
      imageX: item.imageX,
      mainboxY: item.mainboxY,
      textGap: item.textGap,
      textSize: item.textSize,
      headlineYOffset: typeof getEffectiveHeadlineYOffset === 'function' ? getEffectiveHeadlineYOffset(item) : item.headlineYOffset,
      t2Size: item.t2Size,
      logoVariant: item.logoVariant || 'anabi',
      t2: item.t2 || '',
      logoMode: item.logoMode,
      t2YOffset: item.t2YOffset,
      t2Hide: item.t2Hide,
      qnaLogoHide: Boolean(item.qnaLogoHide ?? state.qnaLogoHide),
      secondary: item.secondary,
      secondaryLogo: Boolean(item.secondaryLogo), // v3.14.98
      contentLang: (item && item.contentLang) || (window.QNA && window.QNA.getContentLanguage ? window.QNA.getContentLanguage() : 'ar'),
      filename: item.filename,
      format: cfg.format,
      quality: cfg.quality,
      ...identityPayload()
    })
  });
  if (!res.ok) {
    const e = await res.json().catch(() => ({}));
    throw new Error(e.error || `HTTP ${res.status}`);
  }
  const blob = await res.blob();
  return { blob, savedUrl: res.headers.get('X-QNA-Saved-To') || '' };
}
