// One score digit, centred on its team name's x and anchored by its baseline.
export function buildGulfScoreDigit(host, g, value, side) {
  const el = document.createElement('div');
  el.className = 'gscore';
  el.style.left = g.centerX[side] + 'px';
  el.style.top = (g.baselineY - g.baselineRatio * g.fontSize) + 'px';
  el.style.fontSize = g.fontSize + 'px';
  el.style.color = g.color;
  el.textContent = value;
  host.append(el);
}
