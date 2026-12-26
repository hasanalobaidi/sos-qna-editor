// Helium chat — faces stay the photo's own pixels when a body or clothes are edited on request (pure; v3.14.225, Hasan).
// data = RGBA of the patch (width × height, changed in place); faces = boxes { x, y, w, h } in px of the patch. The patch becomes
// transparent in the shape of every face (hair, ears and chin included), with a soft edge outside it.
function protectLogoRemoverFaces(data, width, height, faces) {
  faces.forEach((face) => {
    const cx = face.x + face.w / 2;
    const cy = face.y + face.h / 2;
    const rx = Math.max(1, face.w * 0.53);
    const ry = Math.max(1, face.h * 0.52);
    const soft = 1.07;
    for (let y = Math.max(0, Math.floor(cy - ry * soft)); y < Math.min(height, Math.ceil(cy + ry * soft)); y += 1) {
      const power = y < cy ? 6 : 2.3; // hair, forehead and ears: almost the whole box; below them the round of the jaw (a collar stays free)
      for (let x = Math.max(0, Math.floor(cx - rx * soft)); x < Math.min(width, Math.ceil(cx + rx * soft)); x += 1) {
        const far = (Math.abs((x - cx) / rx) ** power + Math.abs((y - cy) / ry) ** power) ** (1 / power);
        if (far < soft) {
          const at = (y * width + x) * 4 + 3;
          data[at] = far <= 1 ? 0 : Math.round(data[at] * (far - 1) / (soft - 1));
        }
      }
    }
  });
  return data;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.protectLogoRemoverFaces = protectLogoRemoverFaces;
}
if (typeof module !== 'undefined' && module.exports) module.exports = protectLogoRemoverFaces;
