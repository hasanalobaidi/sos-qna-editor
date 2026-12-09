// The venue cut-out, its name and the pin. Cut-outs are BOTTOM-anchored: their heights differ
// while their bases sit on one line, so they are placed by baseLineY - placing by a centre would
// leave a shorter venue floating.
//
// The name and its pin are ONE LINE, CENTRED as a unit (v3.09.59, as in the designer's exports):
// a shorter name brings the pin in with it. Before v3.09.59 the name was right-anchored against a
// fixed pin, which left a short name off-centre. Vertically the name is anchored by its BASELINE,
// so a venue name with descenders sits on the same line as one without; the pin keeps its top.
export function buildGulfStadium(host, geometry, stadiumId, stadiums) {
  const g = geometry.stadium;

  const line = document.createElement('div');
  line.className = 'gstadium-line';
  line.style.left = g.name.groupCenterX + 'px';
  host.append(line);

  const name = document.createElement('div');
  name.className = 'gstadium-name';
  name.style.marginTop = (g.name.baselineY - g.name.baselineRatio * g.name.fontSize) + 'px';
  name.style.fontSize = g.name.fontSize + 'px';
  name.style.color = g.name.color;
  line.append(name);

  const pin = document.createElement('img');
  pin.className = 'gpin';
  pin.src = '/sos-qna-editor/templates/infographic-gulf-cup-match-state/assets/' + g.pin.file
    + (g.pin.rev ? '?v=' + encodeURIComponent(g.pin.rev) : '');
  pin.alt = '';
  pin.style.width = g.pin.width + 'px';
  pin.style.height = g.pin.height + 'px';
  pin.style.marginTop = g.pin.top + 'px';
  pin.style.marginLeft = (-g.name.pinOverlap) + 'px';
  line.append(pin);

  if (!stadiumId) return;
  const stadium = stadiums[stadiumId];
  if (!stadium) return;
  name.textContent = stadium.nameAr;
  if (!stadium.url) return;   // name-only venue: its cut-out has not been supplied yet

  const img = document.createElement('img');
  img.className = 'gstadium';
  img.src = stadium.url;
  img.alt = stadium.nameAr;
  img.style.width = stadium.width + 'px';
  img.style.height = stadium.height + 'px';
  // A venue laid out by Hasan in its own place (geometry.stadium.byVenue, v3.09.59) - the shared line
  // otherwise.
  const own = (g.byVenue && g.byVenue[stadiumId]) || {};
  const centerX = own.centerX != null ? own.centerX : g.centerX;
  const baseLineY = own.baseLineY != null ? own.baseLineY : g.baseLineY;
  img.style.left = (centerX - stadium.width / 2) + 'px';
  img.style.top = (baseLineY - stadium.height) + 'px';
  host.append(img);
}
