// Renders the list of saved Post Template Builder templates (Draft & Published) with Edit, Publish/Unpublish, and Delete actions.
export function renderPostBuilderTemplatesList(templates, dom, callbacks = {}) {
  if (!dom || !dom.savedTemplatesList) return;
  const listEl = dom.savedTemplatesList;
  listEl.textContent = '';

  const items = Array.isArray(templates) ? templates : [];
  if (!items.length) {
    const empty = document.createElement('div');
    empty.className = 'ptb-empty-note';
    empty.textContent = 'لا توجد قوالب محفوظة بعد. صمم القالب ثم اضغط «حفظ كمسودة» أو «حفظ ونشر في المحرر».';
    listEl.appendChild(empty);
    return;
  }

  for (let i = 0; i < items.length; i += 1) {
    const t = items[i];
    if (!t) continue;

    const card = document.createElement('div');
    card.className = 'ptb-saved-card ptb-saved-item';
    card.dataset.templateId = t.id || '';

    const thumb = document.createElement('img');
    thumb.className = 'ptb-saved-thumb';
    thumb.src = t.thumbUrl || `/sos-qna-editor/templates/${encodeURIComponent(t.id)}/preview.png`;
    thumb.alt = t.nameAr || t.id;
    thumb.loading = 'lazy';

    const info = document.createElement('div');
    info.className = 'ptb-saved-info';

    const title = document.createElement('div');
    title.className = 'ptb-saved-title';
    title.textContent = t.nameAr || t.nameEn || t.id;

    const metaRow = document.createElement('div');
    metaRow.className = 'ptb-saved-meta';
    const statusBadge = document.createElement('span');
    statusBadge.className = `ptb-status-badge ${t.status === 'published' ? 'is-published' : 'is-draft'}`;
    statusBadge.textContent = t.status === 'published' ? 'منشور في المحرر' : 'مسودة';

    const catBadge = document.createElement('span');
    catBadge.className = 'ptb-cat-badge';
    catBadge.textContent = t.categoryAr || t.categoryGroup || 'Post Template Builder';
    metaRow.append(statusBadge, catBadge);

    const actions = document.createElement('div');
    actions.className = 'ptb-saved-actions';

    const editBtn = document.createElement('button');
    editBtn.type = 'button';
    editBtn.className = 'ptb-btn ptb-btn-sm ptb-btn-secondary';
    editBtn.textContent = 'تعديل';
    editBtn.addEventListener('click', () => {
      if (typeof callbacks.onLoadTemplate === 'function') callbacks.onLoadTemplate(t.id);
    });

    const delBtn = document.createElement('button');
    delBtn.type = 'button';
    delBtn.className = 'ptb-btn ptb-btn-sm ptb-btn-danger-ghost';
    delBtn.textContent = 'حذف';
    delBtn.addEventListener('click', () => {
      if (typeof callbacks.onDeleteTemplate === 'function') callbacks.onDeleteTemplate(t.id, t.nameAr || t.id);
    });

    actions.append(editBtn, delBtn);
    info.append(title, metaRow, actions);
    card.append(thumb, info);
    listEl.appendChild(card);
  }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.renderPostBuilderTemplatesList = renderPostBuilderTemplatesList;
}
