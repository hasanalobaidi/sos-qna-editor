window.QNA = window.QNA || {};
// Whole-composition pixel comparison. No faces, embeddings, names or identity inference.
window.QNA.comparePhotoWindow = function comparePhotoWindow(a, b, x, y, width, height) {
  let error = 0, square = 0;
  const means = [0, 0, 0], energies = [0, 0, 0];
  const count = 24 * 24 * 3;
  for (let row = 0; row < 24; row++) {
    for (let col = 0; col < 24; col++) {
      const ax = Math.min(159, Math.floor((x + (col + 0.5) / 24 * width) * 160));
      const ay = Math.min(159, Math.floor((y + (row + 0.5) / 24 * height) * 160));
      const bx = Math.floor((col + 0.5) / 24 * 160), by = Math.floor((row + 0.5) / 24 * 160);
      for (let channel = 0; channel < 3; channel++) {
        const av = a.pixels[(ay * 160 + ax) * 4 + channel] / 255;
        const bv = b.pixels[(by * 160 + bx) * 4 + channel] / 255;
        const delta = av - bv;
        error += Math.abs(delta); square += delta * delta; means[channel] += bv; energies[channel] += bv * bv;
      }
    }
  }
  let variance = 0;
  for (let channel = 0; channel < 3; channel++) variance += energies[channel] / 576 - (means[channel] / 576) ** 2;
  variance /= 3;
  // Flat/near-blank images are ambiguous and must never recommend a template.
  if (variance < 0.006) return Infinity;
  const mae = error / count, rms = Math.sqrt(square / count);
  return mae <= 0.035 && rms <= 0.065 ? mae : 1 + mae;
};
