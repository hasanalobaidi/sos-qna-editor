// One team's flag. Every flag is the same export of one flutter shape, so there is a single size
// and a single frame per side - no per-team measurement, unlike the Qatari club crests. The PNG
// is placed UNTRIMMED: its transparent margin is part of how the artwork registers.
export function buildGulfFlag(host, geometry, side, teamId, teams) {
  if (!teamId) return;
  const team = teams[teamId];
  if (!team) return;
  const g = geometry.flags;

  const img = document.createElement('img');
  img.className = 'gflag';
  img.src = team.url;
  img.alt = team.nameAr;
  img.style.width = g.width + 'px';
  img.style.height = g.height + 'px';
  img.style.left = g.frameLeft[side] + 'px';
  img.style.top = g.top + 'px';
  // The INDD's drop shadow. filter:drop-shadow follows the flag's alpha, so the shadow takes the
  // flutter shape - a box-shadow would draw the 640x480 rectangle instead.
  if (g.shadow) {
    img.style.filter = 'drop-shadow(' + g.shadow.x + 'px ' + g.shadow.y + 'px ' + g.shadow.blur + 'px ' + g.shadow.color + ')';
  }
  host.append(img);
}
