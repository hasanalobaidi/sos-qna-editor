import { publishGeneratedTemplate } from './publish-generated-template.js';

// Draws the "القوالب المُحوَّلة" panel: every template the converter has made, its state, and
// the one button that changes it.
//
// Each row is a template, not a file. What an admin needs to decide here is only ever: is this
// one ready for the newsroom? So the row shows the tile, the Arabic name editors will read, when
// it was made, a link that opens it at its real size, and a single switch.
//
// Rows are rebuilt from the server's answer after every change rather than patched in place: two
// tabs open on this page, or a template published from the Mac while the cloud page is open,
// would otherwise leave one of them showing a state that is no longer true.
export function renderGeneratedTemplatesList(container, templates, onChanged) {
  container.textContent = '';

  if (!templates.length) {
    container.textContent = 'لا توجد قوالب محوّلة بعد.';
    return;
  }

  for (const tpl of templates) {
    const row = document.createElement('div');
    row.className = 'generated-row';
    row.dataset.status = tpl.status;

    const thumb = document.createElement('img');
    thumb.className = 'generated-thumb';
    thumb.alt = '';
    // A template converted before thumbnails existed has no preview.png; the row still works.
    thumb.src = tpl.hasThumbnail ? tpl.thumbUrl : '/sos-qna-editor/images/qna-placeholder.png';
    thumb.onerror = () => { thumb.style.visibility = 'hidden'; };

    const title = document.createElement('div');
    title.className = 'generated-title';
    title.textContent = tpl.displayNameAr || tpl.displayName || tpl.id;

    const sub = document.createElement('div');
    sub.className = 'generated-sub';
    const made = tpl.generatedAt ? new Date(tpl.generatedAt).toLocaleString('ar-QA') : '';
    sub.textContent = `${tpl.id}${made ? ' · ' + made : ''}`;

    const state = document.createElement('span');
    state.className = 'generated-state';
    state.textContent = tpl.status === 'published' ? 'منشور للمحررين' : 'مسودة — للمشرف فقط';

    const open = document.createElement('a');
    open.className = 'generated-open';
    open.href = tpl.previewUrl;
    open.target = '_blank';
    open.rel = 'noopener';
    open.textContent = 'فتح للاختبار';

    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'generated-toggle';
    button.textContent = tpl.status === 'published' ? 'سحب من القائمة' : 'نشر للمحررين';
    button.addEventListener('click', async () => {
      // Disabled for the whole round trip: publishing twice is harmless, but a second click
      // while the first is in flight makes the panel flicker between two true answers.
      button.disabled = true;
      const previous = button.textContent;
      button.textContent = '…';
      try {
        await publishGeneratedTemplate(tpl.id, tpl.status === 'published' ? 'draft' : 'published');
        await onChanged();
      } catch (err) {
        button.textContent = previous;
        button.disabled = false;
        alert(err.message);
      }
    });

    const text = document.createElement('div');
    text.className = 'generated-text';
    text.append(title, sub, state);

    const actions = document.createElement('div');
    actions.className = 'generated-actions';
    actions.append(open, button);

    row.append(thumb, text, actions);
    container.appendChild(row);
  }
}
