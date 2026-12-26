// «إزالة شعار قنا» — draws the photo cards. actions: { select, approve(item, yes), open(item, side), insert, download, undo, retry, fit, remove } (each gets the item).
function renderLogoRemoverList(container, items, selectedId, actions) {
  const QNA = window.QNA;
  const text = QNA.getLogoRemoverText;
  const button = (label, action, item, options) => {
    const node = document.createElement('button');
    node.type = 'button';
    node.className = `logo-remover__btn${options && options.main ? ' logo-remover__btn--main' : ''}`;
    node.textContent = label;
    node.dataset.action = action;
    node.disabled = Boolean(item.busy || item.status === 'waiting');
    if (action === 'insert' && !QNA.doesPostTakePhotos()) { node.disabled = true; node.title = text('noPhotoPlace'); }
    else if (action === 'insert' && QNA.isPhotoAlreadyInPost(item)) { node.disabled = true; node.title = text('alreadyInPost'); }
    node.addEventListener('click', (event) => { event.stopPropagation(); actions[action](item, options && options.side); });
    return node;
  };
  container.replaceChildren(...items.map((item) => {
    const card = document.createElement('div');
    card.className = 'logo-remover__card';
    card.classList.toggle('is-selected', item.id === selectedId);
    card.dataset.itemId = item.id;
    card.dataset.status = item.status;
    card.addEventListener('click', () => actions.select(item));

    let first = item; // «قبل» = the photo before it changed its size
    while (first.patches[0] && first.patches[0].previous) first = first.patches[0].previous;
    const modes = QNA.listLogoRemoverModes(item);
    const shots = document.createElement('div');
    shots.className = 'logo-remover__shots';
    (item.patches.length ? ['before', 'after'] : ['before']).forEach((side) => {
      const original = side === 'before';
      if (!item.thumbs[side]) item.thumbs[side] = QNA.drawLogoRemoverItem(original ? first : item, { original, maxSide: 480 }).toDataURL('image/jpeg', 0.85);
      const figure = document.createElement('figure');
      const image = document.createElement('img');
      image.src = item.thumbs[side];
      image.alt = `${item.name} — ${text(side)}`;
      image.addEventListener('click', () => { if (!item.busy && item.status !== 'waiting') actions.open(item, side); });
      const enlarge = button('🔍', 'open', item, { side });
      enlarge.classList.add('logo-remover__enlarge');
      enlarge.title = text('open');
      enlarge.setAttribute('aria-label', `${text('open')} — ${text(side)}`);
      figure.append(image, enlarge);
      if (item.patches.length) {
        const caption = document.createElement('figcaption');
        caption.textContent = text(side);
        figure.append(caption);
      }
      shots.append(figure);
    });

    const name = document.createElement('div');
    name.className = 'logo-remover__name';
    name.textContent = item.name;
    name.dir = 'auto';
    const close = document.createElement('button');
    close.type = 'button';
    close.className = 'logo-remover__x';
    close.textContent = '✕';
    close.title = text('remove');
    close.setAttribute('aria-label', text('remove'));
    close.disabled = item.busy;
    close.addEventListener('click', (event) => { event.stopPropagation(); actions.remove(item); });
    const head = document.createElement('div');
    head.className = 'logo-remover__head';
    head.append(name, close);

    const status = document.createElement('div');
    status.className = 'logo-remover__status';
    status.setAttribute('role', 'status');
    status.textContent = text(item.status, item.statusValues);
    if (item.others.length && !item.busy) status.append(document.createElement('br'), text('others', { names: item.others.join('، ') }));

    if (item.generated) status.append(document.createElement('br'), text('generatedNote'), ...(item.textUnchecked ? [document.createElement('br'), text('textNotChecked')] : []));
    else if (modes.includes('people')) status.append(document.createElement('br'), text('peopleNote'));
    else if (modes.includes('scene')) status.append(document.createElement('br'), text('aiNote'));
    else if (modes.includes('extend')) status.append(document.createElement('br'), text('extendNote'));

    const row = document.createElement('div');
    row.className = 'logo-remover__row';
    row.append(button(text('insert'), 'insert', item, { main: true }), button(text('download'), 'download', item));
    if (item.patches.length) row.append(button(text('undo'), 'undo', item));
    if (['failed', 'review', 'noLogo', 'original', 'fromPost', 'fromAbove'].includes(item.status)) row.append(button(text(['fromPost', 'fromAbove'].includes(item.status) ? 'removeLogo' : 'retry'), 'retry', item));
    row.append(button(text('extend'), 'fit', item)); // beside «إزالة شعار قنا» (v3.14.231, Hasan)
    const approve = document.createElement('label');
    approve.className = 'logo-remover__approve';
    const tick = document.createElement('input');
    tick.type = 'checkbox';
    tick.checked = QNA.isLogoRemoverItemApproved(item);
    tick.disabled = Boolean(item.busy || item.status === 'waiting');
    tick.addEventListener('change', () => actions.approve(item, tick.checked));
    approve.addEventListener('click', (event) => event.stopPropagation());
    approve.append(tick, text('approve'));
    card.append(head, shots, status, approve, row);
    return card;
  }));
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.renderLogoRemoverList = renderLogoRemoverList;
}
if (typeof module !== 'undefined' && module.exports) module.exports = renderLogoRemoverList;
