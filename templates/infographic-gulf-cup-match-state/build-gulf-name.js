import { elongateArabicName } from './elongate-arabic-name.js';

// One team's name, centred under its flag and kashida-justified to the designer's fixed width.
// Positioned by its BASELINE, not by the box or the ink: baselineRatio is where the baseline sits
// inside a line-height:1 box as a fraction of fontSize, so a name with descenders and one without
// still sit on the same line. Measured headless for this exact face.
export function buildGulfName(host, geometry, side, teamId, teams) {
  const g = geometry.name;
  const team = teamId ? teams[teamId] : null;

  const el = document.createElement('div');
  el.className = 'gname';
  el.style.left = g.centerX[side] + 'px';
  el.style.top = (g.baselineY - g.baselineRatio * g.fontSize) + 'px';
  el.style.fontSize = g.fontSize + 'px';
  el.style.color = g.color;
  el.textContent = team ? team.nameAr : '';
  host.append(el);

  if (team && g.justifyWidth) elongateArabicName(el, g.justifyWidth);
}
