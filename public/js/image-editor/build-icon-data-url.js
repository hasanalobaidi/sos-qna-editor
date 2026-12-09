// Turns an icon definition into an SVG data URL at a given colour and size.
//
// The icon stores the INNER markup of a 24x24 stroke icon (paths, circles, lines),
// so the wrapper is rebuilt here with the requested colour. That is what makes an
// icon recolourable after it has been placed: the artwork is regenerated rather
// than restyled, which CSS cannot do inside an <img>.
//
// encodeURIComponent rather than base64 keeps the markup readable in devtools and
// loads synchronously enough for addImage()'s FileReader path.
export function buildIconDataUrl(icon, color = '#8a1538', size = 120) {
  const body = icon.svg || (icon.d ? `<path d="${icon.d}"/>` : '');
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="${size}" height="${size}" ` +
    `fill="none" stroke="${color}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">` +
    `${body}</svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}
