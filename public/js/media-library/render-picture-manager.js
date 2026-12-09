// Draws every picture in a library as a thumbnail with a delete button.
//
// Thumbnails rather than a list of filenames, because the question being answered is "is the
// right person in there twice" — which is what actually went wrong in production, and which a
// list of long Arabic filenames hides rather than shows.
//
// An UPLOAD is marked. It is the one an editor sees that is not yet in the repository, so it is
// also the one that disappears if the disk is ever lost — worth being visible, not a detail.
window.QNA = window.QNA || {};
window.QNA.renderPictureManager = function renderPictureManager(container, groups, onRemove) {
  container.textContent = '';
  const names = Object.keys(groups);

  if (!names.length) {
    const empty = document.createElement('p');
    empty.className = 'library-none';
    empty.textContent = 'لا توجد صور في هذه المكتبة بعد.';
    container.appendChild(empty);
    return;
  }

  for (const group of names) {
    const section = document.createElement('section');
    section.className = 'picture-group';

    const title = document.createElement('h3');
    title.textContent = `${group} (${groups[group].length})`;
    section.appendChild(title);

    const grid = document.createElement('div');
    grid.className = 'picture-grid';

    for (const picture of groups[group]) {
      const tile = document.createElement('figure');
      tile.className = 'picture-tile';
      if (picture.source === 'upload') tile.classList.add('is-upload');

      const img = document.createElement('img');
      img.src = picture.url;
      img.alt = '';
      img.loading = 'lazy';

      const caption = document.createElement('figcaption');
      caption.textContent = picture.name;
      caption.title = picture.name;

      const remove = document.createElement('button');
      remove.type = 'button';
      remove.className = 'picture-remove';
      remove.textContent = '✕';
      remove.title = picture.source === 'upload'
        ? 'حذف الصورة المرفوعة'
        : 'إخفاء الصورة — تُحذف نهائياً عند النشر من الماك';
      remove.addEventListener('click', () => onRemove(picture));

      if (picture.source === 'upload') {
        const badge = document.createElement('span');
        badge.className = 'picture-badge';
        badge.textContent = 'مرفوعة';
        tile.appendChild(badge);
      }

      tile.append(img, caption, remove);
      grid.appendChild(tile);
    }

    section.appendChild(grid);
    container.appendChild(section);
  }
};
