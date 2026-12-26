// Helium chat — how much to add around a photo so it fills the post's image area (pure; v3.14.221, Hasan: default 4:3 landscape).
// request: { aspectRatio: '4:3', sides: ['top', 'bottom'] | ['left', 'right'] (where the photo may grow), amount: % of the photo per side,
// 0 = until the ratio is reached, split: share of the first side (default half) }. Returns { width, height, x, y (place of the photo), bands: [{ side, x, y, w, h }] } in px,
// or { problem: 'extendReady' | 'extendBlocked' | 'extendTooMuch' | 'extendOneWay' }.
function planLogoRemoverExtend(width, height, request) {
  const [a, b] = String(request.aspectRatio || '4:3').split(':').map(Number);
  const ratio = a > 0 && b > 0 ? a / b : 4 / 3;
  const amount = Math.max(0, Math.min(100, Number(request.amount) || 0)) / 100;
  const wanted = Array.isArray(request.sides) ? request.sides : [];
  let vertical = width / height > ratio;
  if (amount) vertical = wanted.some((side) => side === 'top' || side === 'bottom');
  else if (Math.abs(Math.log(width / height / ratio)) < 0.01) return { problem: 'extendReady' };
  if (amount && vertical && wanted.some((side) => side === 'left' || side === 'right')) return { problem: 'extendOneWay' };
  const sides = (vertical ? ['top', 'bottom'] : ['left', 'right']).filter((side) => wanted.includes(side));
  if (!sides.length) return { problem: 'extendBlocked' };
  const length = vertical ? height : width;
  const total = Math.round(amount ? length * amount * sides.length : (vertical ? width / ratio - height : height * ratio - width));
  if (total < 1) return { problem: 'extendReady' };
  if (total > length * 1.6) return { problem: 'extendTooMuch' }; // more invented than real picture
  const first = sides.length === 2 ? Math.round(total * (request.split || 0.5)) : (sides[0] === 'top' || sides[0] === 'left' ? total : 0);
  const second = total - first;
  const w = vertical ? width : width + total;
  const h = vertical ? height + total : height;
  const bands = [
    vertical ? { side: 'top', x: 0, y: 0, w, h: first } : { side: 'left', x: 0, y: 0, w: first, h },
    vertical ? { side: 'bottom', x: 0, y: first + height, w, h: second } : { side: 'right', x: first + width, y: 0, w: second, h }
  ].filter((band) => band.w > 0 && band.h > 0);
  return { width: w, height: h, x: vertical ? 0 : first, y: vertical ? first : 0, bands };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.planLogoRemoverExtend = planLogoRemoverExtend;
}
if (typeof module !== 'undefined' && module.exports) module.exports = planLogoRemoverExtend;
