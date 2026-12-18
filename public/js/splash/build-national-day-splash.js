window.QNA = window.QNA || {};

// National Day opening splash: builds the overlay (sky, stars, fireworks canvas, Doha skyline with Lusail's Katara Towers (L1) in Anabi/white/black tones
// + reflection, white QNA logo, «أنتم ذخر الوطن» slogan, skip hint) and adds it to <body>.
// Images load only when the splash is shown. Returns { root, canvas }.
window.QNA.buildNationalDaySplash = function buildNationalDaySplash() {
  const SKYLINE = '/sos-qna-editor/public/splash/doha-lusail-skyline-l1.webp?v=20261201_nd8';
  const root = document.createElement('div');
  root.id = 'qna-nd-splash';
  root.setAttribute('aria-hidden', 'true');
  root.innerHTML =
    '<svg class="qnd-stars" viewBox="0 0 100 60" preserveAspectRatio="none"><path fill="#FFFFFF"></path></svg>' +
    '<canvas class="qnd-fw"></canvas>' +
    '<div class="qnd-reflect"><img alt="" src="' + SKYLINE + '"></div>' +
    '<div class="qnd-water"></div>' +
    '<div class="qnd-skyline"><img alt="" src="' + SKYLINE + '"></div>' +
    '<div class="qnd-brand">' +
      '<div class="qnd-glow"><div class="qnd-logo"></div></div>' +
      '<div class="qnd-glow qnd-glow-wide"><div class="qnd-slogan"></div></div>' +
    '</div>' +
    '<div class="qnd-skip">حرّك الماوس للمتابعة</div>';

  let seed = 2026;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  let d = '';
  for (let i = 0; i < 70; i++) {
    const x = (rnd() * 100).toFixed(2), y = (rnd() * 60).toFixed(2), r = (0.08 + rnd() * 0.14).toFixed(3);
    d += 'M' + x + ' ' + y + 'm-' + r + ' 0a' + r + ' ' + r + ' 0 1 0 ' + (2 * r) + ' 0a' + r + ' ' + r + ' 0 1 0 -' + (2 * r) + ' 0';
  }
  root.querySelector('.qnd-stars path').setAttribute('d', d);

  document.body.appendChild(root);
  return { root, canvas: root.querySelector('.qnd-fw') };
};
