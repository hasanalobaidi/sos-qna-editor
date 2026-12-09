// Two score layouts, each measured from its own sample:
//   «centered» - a digit either side of a colon, between the crests (بداية الشوط الثاني), maroon
//   «outer»    - a digit OUTSIDE each crest, no colon (نهاية المباراة), navy
// They are not interchangeable: positions, colour and size all differ. Never reuse one for the
// other - a score in the wrong place on a published match graphic is the whole risk here.
//
// Nothing is drawn unless BOTH numbers are present. A half-filled score is worse than none.
export function buildMatchScore(host, geometry, layout, homeScore, awayScore) {
  const g = geometry.score && geometry.score[layout];
  if (!g) return;
  const home = String(homeScore ?? '').trim();
  const away = String(awayScore ?? '').trim();
  if (home === '' || away === '') return;

  const digit = (value, x) => {
    const el = document.createElement('div');
    el.className = 'mscore';
    el.style.left = x + 'px';
    el.style.top = g.digitCenterY + 'px';
    el.style.color = g.color;
    el.style.fontSize = g.fontSize + 'px';
    el.textContent = value;
    host.append(el);
  };
  digit(home, g.digitCenterX.right);
  digit(away, g.digitCenterX.left);

  if (g.colonCenter) {
    const colon = document.createElement('div');
    colon.className = 'mscore mscore-colon';
    colon.style.left = g.colonCenter.x + 'px';
    colon.style.top = g.colonCenter.y + 'px';
    colon.style.color = g.color;
    colon.style.fontSize = (g.colonFontSize || g.fontSize) + 'px';
    colon.textContent = ':';
    host.append(colon);
  }
}
