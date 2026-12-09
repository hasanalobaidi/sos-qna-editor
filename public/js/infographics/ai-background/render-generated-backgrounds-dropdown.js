// v3.11.30 — Hasan (2026-10-19): «🪄 الخلفيات المولّدة — تنزيل» moves to the RIGHT panel as a compact
// dropdown with search (it took a lot of room on the left). Placed in «خلفية الإنفوجرافيك» right under the
// backgrounds dropdown. Closed: one line «🪄 الخلفيات المولّدة — تنزيل (N) ▾». Open: a search box + the list
// (thumbnail, description, «مولّدة» / «محفوظة», time, ⬇️). Same list and same download as v3.11.23.
// Infographics only; hidden while nothing was generated in this page session. The open state and the
// typed search survive a redraw of the list (a new picture arriving).
function renderGeneratedBackgroundsDropdown() {
  const QNA = window.QNA || {};
  const section = document.getElementById('infographicBackgroundSection');
  const list = QNA.generatedBackgroundsSession || [];
  const isInfo = String((window.state && window.state.template) || '').startsWith('infographic-');
  let box = document.getElementById('qnaGeneratedBackgroundsDropdown');
  if (!section || !list.length || !isInfo) { if (box) box.hidden = true; return null; }
  if (!box || box.parentElement !== section) {
    if (box) box.remove();
    box = document.createElement('div');
    box.id = 'qnaGeneratedBackgroundsDropdown';
    box.className = 'qna-gen-bg-dd';
    box.dir = 'rtl';
    const toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'qna-gen-bg-dd__toggle';
    toggle.setAttribute('aria-expanded', 'false');
    const menu = document.createElement('div');
    menu.className = 'qna-gen-bg-dd__menu';
    menu.hidden = true;
    const search = document.createElement('input');
    search.type = 'search';
    search.className = 'qna-gen-bg-dd__search';
    search.placeholder = '🔍 ابحث في الخلفيات المولّدة…';
    search.addEventListener('input', () => QNA.filterGeneratedBackgroundsDropdown(box, search.value));
    const rows = document.createElement('div');
    rows.className = 'qna-gen-bg-dd__list';
    const empty = document.createElement('div');
    empty.className = 'qna-gen-bg-dd__empty';
    empty.textContent = 'لا توجد نتائج';
    empty.hidden = true;
    menu.append(search, rows, empty);
    toggle.addEventListener('click', () => {
      menu.hidden = !menu.hidden;
      toggle.setAttribute('aria-expanded', String(!menu.hidden));
      box.classList.toggle('is-open', !menu.hidden);
      if (!menu.hidden) search.focus();
    });
    box.append(toggle, menu);
    const select = document.getElementById('infographicBackgroundSelect');
    // v3.11.77 bug fix: since v3.11.70 the select sits inside the image-library search box — go right after
    // whichever of its ancestors is a direct child of the section (was: appended at the end, below the colours)
    let anchor = select;
    while (anchor && anchor.parentElement !== section) anchor = anchor.parentElement;
    if (anchor) anchor.after(box);
    else section.appendChild(box);
  }
  box.hidden = false;
  box.querySelector('.qna-gen-bg-dd__toggle').textContent = `🪄 الخلفيات المولّدة — تنزيل (${list.length}) ▾`;
  const signature = list.map((i) => i.url).join('|');
  if (box.dataset.signature === signature) return box;
  box.dataset.signature = signature;
  const rows = box.querySelector('.qna-gen-bg-dd__list');
  rows.replaceChildren();
  list.forEach((item, index) => {
    const kind = item.kind === 'saved' ? 'محفوظة' : 'مولّدة';
    const d = new Date(item.at || Date.now());
    const time = `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
    const row = document.createElement('div');
    row.className = 'qna-gen-bg-dd__row';
    row.dataset.search = `${item.label || ''} ${kind} ${time} ${list.length - index}`;
    const img = document.createElement('img');
    img.src = item.url;
    img.alt = '';
    img.loading = 'lazy';
    const meta = document.createElement('div');
    meta.className = 'qna-gen-bg-dd__meta';
    const text = document.createElement('span');
    text.className = 'qna-gen-bg-dd__text';
    text.textContent = item.label || 'خلفية بلا وصف';
    text.title = item.label || '';
    const info = document.createElement('span');
    info.className = 'qna-gen-bg-dd__info';
    const tag = document.createElement('span');
    tag.className = 'qna-gen-bg-dd__tag' + (item.kind === 'saved' ? ' is-saved' : '');
    tag.textContent = kind;
    info.append(tag, ` ${time} · #${list.length - index}`);
    meta.append(text, info);
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'qna-gen-bg-dd__btn';
    btn.textContent = '⬇️';
    btn.title = 'تنزيل';
    btn.setAttribute('aria-label', 'تنزيل');
    btn.addEventListener('click', () => QNA.downloadGeneratedBackground(item, index));
    // v3.11.35: «🖼️ استخدام» — put this picture on the infographic (use-generated-background-in-infographic.js)
    const use = document.createElement('button');
    use.type = 'button';
    use.className = 'qna-gen-bg-dd__btn qna-gen-bg-dd__use';
    use.textContent = '🖼️ استخدام';
    use.title = 'استخدام هذه الصورة خلفيةً للإنفوجرافيك';
    use.addEventListener('click', async () => {
      use.disabled = true;
      use.textContent = '⏳';
      const ok = await QNA.useGeneratedBackgroundInInfographic(item);
      use.disabled = false;
      use.textContent = ok ? '✅ مستخدمة' : '🖼️ استخدام';
      if (ok) setTimeout(() => { use.textContent = '🖼️ استخدام'; }, 2500);
    });
    row.append(img, meta, use, btn);
    rows.append(row);
  });
  QNA.filterGeneratedBackgroundsDropdown(box, box.querySelector('.qna-gen-bg-dd__search').value);
  return box;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.renderGeneratedBackgroundsDropdown = renderGeneratedBackgroundsDropdown;
}
if (typeof module !== 'undefined' && module.exports) module.exports = renderGeneratedBackgroundsDropdown;
