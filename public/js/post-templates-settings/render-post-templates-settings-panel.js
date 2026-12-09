window.QNA = window.QNA || {};

// v3.13.46 — «Post Templates Settings» → «🗂️ إدارة قوالب المنشورات»: every post template in its group, with
// 🙈 hide / 👁️ show / 🗑️ delete for a whole group and for each template, and «المحذوفة» with ♻️ restore.
//   • hide  = gone from the dropdown and the posts gallery for everyone (Admin included), kept in this list.
//   • delete = hidden and moved to «المحذوفة». Built-in / 51 / Builder templates are code, so nothing is erased and
//     ♻️ brings them back. A «🆕 New Post Template» template goes to that tool's trash (restore it there).
// Fires `qna:new-post-templates-changed` after deleting New Post Template templates, so the page redraws that box.
window.QNA.renderPostTemplatesSettingsPanel = async function renderPostTemplatesSettingsPanel(container) {
  if (!container) { console.warn('[QNA] post templates settings container missing'); return; }
  const api = window.QNA.callPostTemplatesSettingsApi;
  const nptApi = window.QNA.callNewPostTemplateApi;
  const buildGroups = window.QNA.buildPostTemplatesSettingsGroups;
  if (typeof api !== 'function' || typeof buildGroups !== 'function') { console.warn('[QNA] post templates settings helpers missing'); return; }
  const el = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  };
  const button = (text, cls, action, onClick) => {
    const b = el('button', 'pts__btn' + (cls ? ' ' + cls : ''), text);
    b.type = 'button';
    b.dataset.action = action;
    b.addEventListener('click', onClick);
    return b;
  };

  container.innerHTML = '';
  const panel = el('div', 'amir-watch-panel pts');
  panel.dir = 'rtl';
  panel.appendChild(el('h3', '', '🗂️ إدارة قوالب المنشورات — إخفاء / حذف'));
  panel.appendChild(el('div', 'pts__note',
    'كل قوالب قسم المنشورات حسب مجموعاتها. «🙈 إخفاء» يخفي القالب من قائمة القوالب ومعرض قسم المنشورات لكل المستخدمين (وأنت أيضاً) ويبقى هنا لإظهاره متى شئت. '
    + '«🗑️ حذف» يخفيه وينقله إلى «المحذوفة» — قوالب المحرر الأساسية لا تُمحى ويمكن استعادتها بـ «♻️ استعادة»، وقوالب «🆕 New Post Template» تنتقل إلى سلة تلك الأداة. '
    + 'المنشورات المؤرشفة بقالب مخفي تُفتح على القالب الافتراضي. الصفحات المفتوحة تحتاج تحديث الصفحة.'));
  const status = el('div', 'pts__status');
  status.setAttribute('role', 'status');
  panel.appendChild(status);
  const body = el('div', 'pts__groups');
  panel.appendChild(body);
  const deletedBox = el('div', 'pts__deleted');
  panel.appendChild(deletedBox);
  container.appendChild(panel);
  const setStatus = (text, kind) => { status.textContent = text || ''; status.dataset.kind = kind || ''; };

  let groups = [];
  let state = { hidden: {}, deleted: {} };
  let busy = false;
  const nameOf = (t) => t.nameAr || t.id;

  // ids → { builtin: [...], npt: [...] } then the right API for each kind.
  const act = async (action, items, label) => {
    if (busy || !items.length) return;
    busy = true;
    setStatus(label, 'busy');
    const npt = action === 'delete' ? items.filter((t) => t.kind === 'npt') : [];
    const rest = items.filter((t) => !npt.includes(t));
    let error = '';
    if (rest.length) {
      const names = {};
      rest.forEach((t) => { names[t.id] = nameOf(t); });
      const r = await api(action, { ids: rest.map((t) => t.id), names });
      if (r.ok) state = r; else error = r.error;
    }
    for (const t of npt) {
      if (typeof nptApi !== 'function') { error = 'أداة New Post Template غير محمّلة.'; break; }
      const r = await nptApi('remove', { id: t.id });
      if (!r.ok) { error = r.error; break; }
    }
    if (npt.length) window.dispatchEvent(new CustomEvent('qna:new-post-templates-changed'));
    busy = false;
    await load(false);
    setStatus(error ? '⚠️ ' + error : '✅ تم — يظهر التغيير للمحررين بعد تحديث الصفحة.', error ? 'error' : 'ok');
  };

  const draw = () => {
    body.innerHTML = '';
    groups.forEach((group) => {
      const live = group.templates.filter((t) => !state.deleted[t.id]);
      if (!live.length) return;
      const hiddenCount = live.filter((t) => state.hidden[t.id]).length;
      const section = el('div', 'pts__group');
      section.dataset.group = group.key;
      const head = el('div', 'pts__group-head');
      const title = el('div', 'pts__group-title', group.titleAr || group.titleEn);
      title.appendChild(el('span', 'pts__count', ` ${live.length} قالب${hiddenCount ? ` · ${hiddenCount} مخفي` : ''}`));
      const tools = el('div', 'pts__tools');
      if (hiddenCount < live.length) {
        tools.appendChild(button('🙈 إخفاء المجموعة', '', 'hide-group', () => {
          if (!window.confirm(`إخفاء كل قوالب «${group.titleAr}» (${live.length}) من المحررين؟`)) return;
          act('hide', live.filter((t) => !state.hidden[t.id]), '⏳ جارٍ إخفاء المجموعة…');
        }));
      }
      if (hiddenCount) tools.appendChild(button('👁️ إظهار المجموعة', '', 'show-group', () => act('show', live.filter((t) => state.hidden[t.id]), '⏳ جارٍ الإظهار…')));
      tools.appendChild(button('🗑️ حذف المجموعة', 'is-danger', 'delete-group', () => {
        if (!window.confirm(`حذف مجموعة «${group.titleAr}» بكل قوالبها (${live.length})؟ يمكن استعادتها من «المحذوفة».`)) return;
        act('delete', live, '⏳ جارٍ حذف المجموعة…');
      }));
      head.append(title, tools);
      section.appendChild(head);
      const grid = el('div', 'pts__grid');
      live.forEach((t) => {
        const isHidden = Boolean(state.hidden[t.id]);
        const card = el('div', 'pts__card' + (isHidden ? ' is-hidden' : ''));
        card.dataset.id = t.id;
        const img = el('img', 'pts__thumb');
        img.alt = nameOf(t);
        img.loading = 'lazy';
        if (t.thumb) img.src = t.thumb;
        card.appendChild(img);
        card.appendChild(el('div', 'pts__name', nameOf(t)));
        const idEl = el('div', 'pts__id', t.id);
        idEl.dir = 'ltr';
        card.appendChild(idEl);
        const chip = el('span', 'pts__chip', isHidden ? '🙈 مخفي' : '🟢 ظاهر');
        chip.dataset.hidden = isHidden ? '1' : '';
        card.appendChild(chip);
        const row = el('div', 'pts__actions');
        row.appendChild(isHidden
          ? button('👁️ إظهار', '', 'show', () => act('show', [t], '⏳ جارٍ الإظهار…'))
          : button('🙈 إخفاء', '', 'hide', () => act('hide', [t], '⏳ جارٍ الإخفاء…')));
        row.appendChild(button('🗑️ حذف', 'is-danger', 'delete', () => {
          if (!window.confirm(`حذف «${nameOf(t)}»؟ ${t.kind === 'npt' ? 'ينتقل إلى سلة «New Post Template».' : 'يمكن استعادته من «المحذوفة».'}`)) return;
          act('delete', [t], '⏳ جارٍ الحذف…');
        }));
        card.appendChild(row);
        grid.appendChild(card);
      });
      section.appendChild(grid);
      body.appendChild(section);
    });

    deletedBox.innerHTML = '';
    const deletedIds = Object.keys(state.deleted || {});
    if (deletedIds.length) {
      deletedBox.appendChild(el('div', 'pts__deleted-title', `🗑️ المحذوفة (${deletedIds.length})`));
      deletedIds.forEach((id) => {
        const rowEl = el('div', 'pts__deleted-row');
        rowEl.appendChild(el('span', '', (state.deleted[id] && state.deleted[id].name) || id));
        const idEl = el('span', 'pts__id', id);
        idEl.dir = 'ltr';
        rowEl.appendChild(idEl);
        rowEl.appendChild(button('♻️ استعادة', '', 'restore', () => act('restore', [{ id, kind: 'builtin' }], '⏳ جارٍ الاستعادة…')));
        deletedBox.appendChild(rowEl);
      });
    }
  };

  const load = async (showLoading) => {
    if (showLoading) setStatus('⏳ جارٍ التحميل…', 'busy');
    try {
      const [tplRes, visRes] = await Promise.all([
        fetch('/api/templates', { credentials: 'same-origin', cache: 'no-store' }).then((r) => r.json()),
        api('list')
      ]);
      if (!visRes.ok) { setStatus('⚠️ ' + visRes.error, 'error'); return; }
      state = visRes;
      groups = buildGroups((tplRes && tplRes.templates) || [], 'ar');
      draw();
      if (showLoading) setStatus('', '');
    } catch (err) {
      console.warn('[QNA] post templates settings load failed:', err);
      setStatus('⚠️ تعذّر تحميل القوالب.', 'error');
    }
  };
  window.addEventListener('qna:post-templates-changed', () => load(false));
  await load(true);
};
