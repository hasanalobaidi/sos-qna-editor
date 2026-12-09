// A portrait (cut-out photo standing on its collar) or a framed photo (lower area).
export function createBuilderImageSlot(spec) {
  const [x0, y0, x1, y1] = spec.box;
  const el = document.createElement('div');
  el.dataset.key = spec.key;
  el.__spec = spec;
  if (spec.kind === 'portrait') {
    const w = x1 - x0;
    const wide = w * 1.3;
    el.className = 'builder-portrait';
    el.style.left = (x0 - (wide - w) / 2) + 'px';
    el.style.top = y0 + 'px';
    el.style.width = wide + 'px';
    el.style.height = (y1 - y0) + 'px';
    const placeholder = document.createElement('img');
    placeholder.className = 'builder-portrait-placeholder';
    placeholder.src = '/sos-qna-editor/templates/infographic-builder/assets/person-placeholder.png';
    placeholder.alt = '';
    placeholder.style.cssText = `left:${(wide - w) / 2}px;width:${w}px`;
    const photo = document.createElement('img');
    photo.className = 'builder-portrait-photo';
    photo.alt = '';
    photo.style.display = 'none';
    el.append(placeholder, photo);
  } else {
    el.className = 'builder-photo is-empty';
    el.style.left = (x0 + 0.5) + 'px';
    el.style.top = (y0 + 0.5) + 'px';
    el.style.width = (x1 - x0 - 1) + 'px';
    el.style.height = (y1 - y0 - 1) + 'px';
    el.style.borderRadius = (spec.radius || 0) + 'px';
    const photo = document.createElement('img');
    photo.alt = '';
    photo.style.display = 'none';
    el.append(photo);
  }
  return el;
}
