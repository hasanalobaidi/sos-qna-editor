// v3.11.48 — Hasan (2026-10-19): the lower photo is ONE object. Its frame line (an InDesign object of the part with the
// same box as the photo) and the photo box are wrapped together in
// <div class="builder-photo-group" data-photo-group="<key>" data-field-unit="<key>"> (in #builderPhotos, the frame on
// top of the photo), so applyInfographicTextBoxLayout moves / sizes both with <key>BoxX / BoxY / BoxSize and the canvas
// selects them as one. The frame objects stop being free objects (their object key is removed).
export function groupBuilderPhotoObjects(layer, im, slot, decor) {
  const [x0, y0, x1, y1] = im.box;
  const near = (a, b) => Math.abs(a - b) <= 6;
  const frames = [];
  for (const el of decor.querySelectorAll('.builder-object[data-object-key]')) {
    const b = el.__spec && el.__spec.box;
    if (b && near(b[0], x0) && near(b[1], y0) && near(b[0] + b[2], x1) && near(b[1] + b[3], y1)) frames.push(el);
  }
  const items = [slot, ...frames];
  const box = (el) => ({ x: parseFloat(el.style.left) || 0, y: parseFloat(el.style.top) || 0, w: parseFloat(el.style.width) || 0, h: parseFloat(el.style.height) || 0 });
  const boxes = items.map(box);
  const gx = Math.min(...boxes.map((b) => b.x)), gy = Math.min(...boxes.map((b) => b.y));
  const gw = Math.max(...boxes.map((b) => b.x + b.w)) - gx, gh = Math.max(...boxes.map((b) => b.y + b.h)) - gy;
  const group = document.createElement('div');
  group.className = 'builder-photo-group';
  group.dataset.photoGroup = im.key;
  group.dataset.fieldUnit = im.key;
  group.__spec = im;
  Object.assign(group.style, { left: gx + 'px', top: gy + 'px', width: gw + 'px', height: gh + 'px' });
  items.forEach((el, i) => {
    el.style.left = (boxes[i].x - gx) + 'px';
    el.style.top = (boxes[i].y - gy) + 'px';
    if (el !== slot) { el.dataset.frameFor = im.key; delete el.dataset.objectKey; delete el.dataset.fieldUnit; }
    group.append(el);
  });
  layer.append(group);
  return group;
}
