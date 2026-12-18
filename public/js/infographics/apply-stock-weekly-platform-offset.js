// v3.10.68 — «بورصة قطر في أسبوع»: the template's positions are calibrated for desktop Chrome on macOS (what
// the editors' Method 1 export renders — measured on Hasan's Mac 2026-10-08). Headless Chromium on Linux
// (server renders on Render, a Linux test machine) draws the same DIN text 6 px HIGHER, so there every value is
// moved down 6 px. On the editors' Windows PCs the digits sit 2–3 px higher than on Hasan's Mac (Hasan,
// 2026-10-08), so there they are moved down 2 px.
// Runs once, before the values are drawn; only moves [data-field] boxes of this template.
// One function per file (QNA rule).

function applyStockWeeklyPlatformOffset() {
  if (typeof document === 'undefined') return 0;
  if (document.documentElement.dataset.template !== 'infographic-stock-weekly') return 0;
  if (document.documentElement.dataset.platformOffsetApplied === '1') return 0;
  var ua = String(navigator.userAgent || '').toLowerCase();
  var platform = String((navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || '').toLowerCase();
  // v3.11.92 bug fix: the 6 px is a LINUX headless difference — headless Chrome on a Mac (local server render,
  // test runs on Hasan's Mac) draws like desktop Mac, and got 6 px too low. Linux (Render) unchanged.
  var headless = ua.indexOf('headlesschrome') !== -1;
  var dy = headless && platform.indexOf('linux') !== -1 ? 6 : (platform.indexOf('win') !== -1 ? 2 : 0);
  document.documentElement.dataset.platformOffsetApplied = '1';
  document.documentElement.dataset.platformOffset = String(dy);
  if (!dy) return 0;
  var nodes = document.querySelectorAll('#infographicCanvas [data-field]');
  if (!nodes.length) { console.warn('[QNA] stock weekly: no value boxes to offset'); return 0; }
  nodes.forEach(function (node) {
    var top = parseFloat(node.style.top);
    if (Number.isFinite(top)) node.style.top = (top + dy) + 'px';
  });
  return dy;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.applyStockWeeklyPlatformOffset = applyStockWeeklyPlatformOffset;
  applyStockWeeklyPlatformOffset();
}
if (typeof module !== 'undefined' && module.exports) module.exports = applyStockWeeklyPlatformOffset;
