window.QNA.getT2PlatformOffset = function getT2PlatformOffset() {
  // Server renders (Method 3 Puppeteer / Method 7 Playwright on Render) run
  // headless Chromium on Linux, which places the T2 text ~7px higher than
  // desktop browsers. Calibrated 2026-07-15 against a Method 8 (browser)
  // export of the same post.
  const ua = String(navigator.userAgent || '').toLowerCase();
  if (ua.includes('headlesschrome')) return 7;

  const platform = String(
    (navigator.userAgentData && navigator.userAgentData.platform) ||
    navigator.platform ||
    navigator.userAgent ||
    ''
  ).toLowerCase();
  return platform.includes('win') ? 5 : 0;
};
