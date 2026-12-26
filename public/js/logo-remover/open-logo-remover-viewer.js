// «إزالة شعار قنا» — the photo in a large window: every version (قبل, each edit, بعد) with «إدراج في المنشور» for the one on screen;
// dragging on the current version marks an area (for the chat or for removing a logo there).
// actions: { removeMarked(item), insert(version), refresh() }; options: { first: true = open on «قبل» }. Returns { close }.
function openLogoRemoverViewer(item, actions, options) {
  const QNA = window.QNA;
  const text = QNA.getLogoRemoverText;
  const make = (tag, className, words) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (words) node.textContent = words;
    if (tag === 'button') node.type = 'button';
    return node;
  };
  document.querySelectorAll('.logo-remover-viewer').forEach((old) => (old.closeViewer ? old.closeViewer() : old.remove()));
  const layer = make('div', 'logo-remover-viewer');
  layer.setAttribute('role', 'dialog');
  layer.setAttribute('aria-label', item.name);
  const bar = make('div', 'logo-remover-viewer__bar');
  const versions = QNA.listLogoRemoverVersions(item);
  const last = versions.length - 1;
  const tabs = versions.map((version, index) => make('button', 'logo-remover__btn', index === 0 ? text('before') : (index === last ? text('after') : text('editNumber', { n: index }))));
  tabs.forEach((tab, index) => { tab.dataset.version = index; tab.hidden = !last; });
  const insert = make('button', 'logo-remover__btn logo-remover__btn--main', text('insert'));
  insert.dataset.action = 'insert-version';
  insert.disabled = Boolean(item.busy);
  let current = last;
  const removeMarked = make('button', 'logo-remover__btn logo-remover__btn--main', text('removeMarked'));
  const hint = make('span', 'logo-remover-viewer__hint');
  const close = make('button', 'logo-remover__btn', text('close'));
  bar.append(...tabs, insert, removeMarked, hint, close);
  const frame = make('div', 'logo-remover-viewer__frame');
  const box = make('div', 'logo-remover-viewer__box');
  frame.append(box);
  const stage = make('div', 'logo-remover-viewer__stage');
  stage.append(frame);
  layer.append(bar, stage);
  document.body.appendChild(layer);

  const show = (index) => {
    current = index;
    const takes = window.QNA.doesPostTakePhotos();
    insert.disabled = Boolean(item.busy) || !takes || window.QNA.isPhotoAlreadyInPost(versions[index]);
    insert.title = insert.disabled && !item.busy ? text(takes ? 'alreadyInPost' : 'noPhotoPlace') : '';
    const canvas = QNA.drawLogoRemoverItem(versions[index], { maxSide: 2400 });
    const old = frame.querySelector('canvas');
    if (old) old.remove();
    frame.prepend(canvas);
    tabs.forEach((tab, at) => tab.classList.toggle('is-active', at === index));
    frame.classList.toggle('is-old', index !== last);
    drawBox();
  };
  const drawBox = () => {
    const area = current === last ? item.area : null; // an area counts for the photo as it is now
    box.hidden = !area;
    removeMarked.hidden = !area;
    hint.textContent = area ? text('marked') : (current === last ? text('markHint') : '');
    if (area) Object.assign(box.style, { left: `${area.x * 100}%`, top: `${area.y * 100}%`, width: `${area.w * 100}%`, height: `${area.h * 100}%` });
  };
  let start = null;
  const at = (event) => {
    const r = frame.getBoundingClientRect();
    return { x: Math.max(0, Math.min(1, (event.clientX - r.left) / r.width)), y: Math.max(0, Math.min(1, (event.clientY - r.top) / r.height)) };
  };
  frame.addEventListener('pointerdown', (event) => {
    if (item.busy || current !== last) return;
    event.preventDefault();
    start = at(event);
    item.area = null;
    frame.setPointerCapture(event.pointerId);
  });
  frame.addEventListener('pointermove', (event) => {
    if (!start) return;
    const p = at(event);
    item.area = { x: Math.min(start.x, p.x), y: Math.min(start.y, p.y), w: Math.abs(p.x - start.x), h: Math.abs(p.y - start.y) };
    drawBox();
  });
  const end = () => {
    if (!start) return;
    start = null;
    if (item.area && (item.area.w < 0.02 || item.area.h < 0.02)) item.area = null; // a click clears the area
    drawBox();
    actions.refresh();
  };
  frame.addEventListener('pointerup', end);
  frame.addEventListener('pointercancel', end);
  const onKey = (event) => { if (event.key === 'Escape') shut(); };
  const shut = () => { document.removeEventListener('keydown', onKey); layer.remove(); };
  layer.closeViewer = shut;
  document.addEventListener('keydown', onKey);
  tabs.forEach((tab, index) => tab.addEventListener('click', () => show(index)));
  insert.addEventListener('click', () => { shut(); actions.insert(versions[current]); });
  close.addEventListener('click', shut);
  removeMarked.addEventListener('click', () => { shut(); actions.removeMarked(item); });
  layer.addEventListener('click', (event) => { if (event.target === stage) shut(); });
  show(options && options.first ? 0 : last);
  return { close: shut };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.openLogoRemoverViewer = openLogoRemoverViewer;
}
if (typeof module !== 'undefined' && module.exports) module.exports = openLogoRemoverViewer;
