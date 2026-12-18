// Draws what each library contains and what would change if it were published now.
//
// The names of the files are shown, not just a count. "12 pictures would change" is not enough
// to approve — the admin needs to see WHICH, because the difference between a new minister and
// twenty portraits about to be overwritten by a half-synced folder is exactly that list.
window.QNA = window.QNA || {};
window.QNA.renderMediaLibraryStatus = function renderMediaLibraryStatus(container, status) {
  container.textContent = '';

  for (const [key, library] of Object.entries(status)) {
    const card = document.createElement('section');
    card.className = 'library-card';
    card.dataset.library = key;

    const title = document.createElement('h2');
    title.textContent = library.label;
    card.appendChild(title);

    const counts = document.createElement('p');
    counts.className = 'library-counts';
    counts.textContent = library.error
      ? library.error
      : `${library.inRepo} صورة منشورة · ${library.added.length} جديدة · ${library.updated.length} مُحدَّثة · ${(library.removed || []).length} ستُحذف · ${library.unchanged} دون تغيير`;
    if (library.error) counts.classList.add('is-error');
    card.appendChild(counts);

    const pathRow = document.createElement('label');
    pathRow.className = 'library-path';
    pathRow.textContent = 'مجلد المصدر على الجهاز';
    const input = document.createElement('input');
    input.type = 'text';
    input.className = 'library-source';
    input.value = library.source;
    input.spellcheck = false;
    pathRow.appendChild(input);
    card.appendChild(pathRow);

    // The list is what makes publishing a decision rather than a leap.
    const removed = (library.removed || []).map(r => ['ستُحذف',
      r.duplicateOf ? `${r.file}  ←  الاسم القديم لـ ${r.duplicateOf}` : r.file]);
    const changes = [...library.added.map(f => ['جديدة', f]),
                     ...library.updated.map(f => ['مُحدَّثة', f]),
                     ...removed];
    if (changes.length) {
      const list = document.createElement('ul');
      list.className = 'library-changes';
      for (const [kind, file] of changes) {
        const li = document.createElement('li');
        const tag = document.createElement('span');
        // A deletion must not look like an update. It is the one change that cannot be undone
        // by publishing again, so it gets its own colour and its own word.
        tag.className = kind === 'جديدة' ? 'tag tag-new'
                      : kind === 'ستُحذف' ? 'tag tag-removed' : 'tag tag-updated';
        tag.textContent = kind;
        li.append(tag, document.createTextNode(' ' + file));
        list.appendChild(li);
      }
      card.appendChild(list);
    } else if (!library.error) {
      const none = document.createElement('p');
      none.className = 'library-none';
      none.textContent = 'لا توجد صور جديدة — المكتبة محدَّثة.';
      card.appendChild(none);
    }

    const check = document.createElement('label');
    check.className = 'library-choose';
    const box = document.createElement('input');
    box.type = 'checkbox';
    box.className = 'library-selected';
    // Nothing to publish is nothing to tick: the box is only on when it would do something.
    box.checked = changes.length > 0;
    box.disabled = changes.length === 0;
    check.append(box, document.createTextNode(' انشر هذه المكتبة'));
    card.appendChild(check);

    container.appendChild(card);
  }
};
