// v3.11.45 — The circle portrait of a portrait slot (Hasan 2026-10-19: the default portrait style — no background
// removal, the photo simply inside a framed circle; the cut-out figure stays as the second option).
// Box = spec.circle [x0, y0, x1, y1] (measured from his circle samples / page 1 by make_parts.py).
// <div class="builder-portrait-circle" data-circle-for="<photo key>"> holding a round clip with the photo and
// the frame layer (draw-builder-portrait-frame.js). Filled and switched by apply-builder-portrait-styles.js.
export function createBuilderPortraitCircle(spec) {
  const [x0, y0, x1, y1] = spec.circle;
  const d = Math.min(x1 - x0, y1 - y0);
  const el = document.createElement('div');
  el.className = 'builder-portrait-circle';
  el.dataset.circleFor = spec.key;
  el.__spec = spec;
  el.style.left = x0 + 'px';
  el.style.top = y0 + 'px';
  el.style.width = d + 'px';
  el.style.height = d + 'px';
  const clip = document.createElement('div');
  clip.className = 'builder-portrait-circle__clip';
  const photo = document.createElement('img');
  photo.className = 'builder-portrait-circle__photo';
  photo.alt = '';
  photo.style.display = 'none';
  clip.append(photo);
  const frame = document.createElement('div');
  frame.className = 'builder-portrait-circle__frame';
  el.append(clip, frame);
  return el;
}
