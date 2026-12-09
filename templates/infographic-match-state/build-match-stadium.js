// The stadium drawing and its name. Drawings are BOTTOM-anchored: their heights run 48.6 to 74.5
// while their bases align, so placing them by a centre would leave a short stadium floating.
export function buildMatchStadium(host, geometry, stadiumId, stadiums) {
  const g = geometry.stadium;

  const name = document.createElement('div');
  name.className = 'mstadium-name';
  name.style.left = g.nameCenter.x + 'px';
  name.style.top = g.nameCenter.y + 'px';
  host.append(name);

  if (!stadiumId) return;
  const stadium = stadiums[stadiumId];
  if (!stadium) return;
  name.textContent = stadium.nameAr;

  const img = document.createElement('img');
  img.className = 'mstadium';
  img.src = stadium.url;
  img.alt = stadium.nameAr;
  img.style.width = stadium.width + 'px';
  img.style.height = stadium.height + 'px';
  img.style.left = (g.centerX - stadium.width / 2) + 'px';
  img.style.top = (g.baseLineY - stadium.height) + 'px';
  host.append(img);
}
