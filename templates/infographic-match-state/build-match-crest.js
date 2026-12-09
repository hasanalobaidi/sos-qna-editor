// One club: its crest and its name, on the given side. Crest size and vertical centre are per-club,
// measured from the PSD - the designer sized each one by eye and they are not interchangeable.
export function buildMatchCrest(host, geometry, side, clubId, clubs) {
  if (!clubId) return;
  const club = clubs[clubId];
  const size = geometry.crests[clubId];
  const cx = geometry.crestCenterX[side];

  if (club && size) {
    const img = document.createElement('img');
    img.className = 'mcrest';
    img.src = club.url;
    img.alt = club.nameAr;
    img.style.width = size.width + 'px';
    img.style.height = size.height + 'px';
    img.style.left = (cx - size.width / 2) + 'px';
    img.style.top = (size.centerY - size.height / 2) + 'px';
    host.append(img);
  }

  const name = document.createElement('div');
  name.className = 'mname';
  name.style.left = geometry.nameCenterX[side] + 'px';
  name.style.top = geometry.nameCenterY + 'px';
  name.textContent = club ? club.nameAr : '';
  host.append(name);
}
