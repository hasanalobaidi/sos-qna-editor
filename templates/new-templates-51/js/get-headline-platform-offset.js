window.QNA.getHeadlinePlatformOffset = function getHeadlinePlatformOffset() {
  // Server renders (Method 3 Puppeteer / Method 7 Playwright / Copy Post /
  // old Experimental export) run headless Chromium on Linux, whose Arabic
  // baseline sits ~7px higher than desktop browsers. Same calibration as
  // get-t2-platform-offset.js (2026-07-15, Method 3 vs browser pair).
  const ua = String(navigator.userAgent || '').toLowerCase();
  if (ua.includes('headlesschrome')) return 7;

  const platform = String(
    (navigator.userAgentData && navigator.userAgentData.platform) ||
    navigator.platform ||
    navigator.userAgent ||
    ''
  ).toLowerCase();
  return platform.includes('win') ? 7 : 0;
};
