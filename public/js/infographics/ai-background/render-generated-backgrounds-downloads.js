// v3.11.23 — Hasan (2026-10-19): generated backgrounds can be downloaded from the left panel.
// «🪄 الخلفيات المولّدة — تنزيل» under the infographic fields: every picture generated or saved in this page
// session, newest first (thumbnail, description, «مولّدة» / «محفوظة», ⬇️ تنزيل). Infographics only; hidden
// while the list is empty. Placed after #weeklyBriefingInputsSection (redrawn panels never remove it).
function renderGeneratedBackgroundsDownloads() {
  const QNA = window.QNA || {};
  const anchor = document.getElementById('weeklyBriefingInputsSection');
  let box = document.getElementById('qnaGeneratedBackgroundsDownloads');
  const list = QNA.generatedBackgroundsSession || [];
  const isInfo = String((window.state && window.state.template) || '').startsWith('infographic-');
  if (!anchor || !anchor.parentElement || !list.length || !isInfo) { if (box) box.hidden = true; return null; }
  if (!box) {
    box = document.createElement('section');
    box.id = 'qnaGeneratedBackgroundsDownloads';
    box.className = 'qna-gen-bg-dl';
    box.dir = 'rtl';
  }
  if (box.previousElementSibling !== anchor) anchor.after(box);
  box.hidden = false;
  const signature = list.map((i) => i.url).join('|');
  if (box.dataset.signature === signature) return box;
  box.dataset.signature = signature;
  box.replaceChildren();
  const title = document.createElement('div');
  title.className = 'qna-gen-bg-dl__title';
  title.textContent = `🪄 الخلفيات المولّدة — تنزيل (${list.length})`;
  const grid = document.createElement('div');
  grid.className = 'qna-gen-bg-dl__grid';
  list.forEach((item, index) => {
    const card = document.createElement('div');
    card.className = 'qna-gen-bg-dl__item';
    const img = document.createElement('img');
    img.src = item.url;
    img.alt = '';
    img.loading = 'lazy';
    const meta = document.createElement('div');
    meta.className = 'qna-gen-bg-dl__meta';
    const tag = document.createElement('span');
    tag.className = 'qna-gen-bg-dl__tag' + (item.kind === 'saved' ? ' is-saved' : '');
    tag.textContent = item.kind === 'saved' ? 'محفوظة' : 'مولّدة';
    const text = document.createElement('span');
    text.className = 'qna-gen-bg-dl__text';
    text.textContent = item.label || '';
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'qna-gen-bg-dl__btn';
    btn.textContent = '⬇️ تنزيل';
    btn.addEventListener('click', () => QNA.downloadGeneratedBackground(item, index));
    meta.append(tag, text);
    card.append(img, meta, btn);
    grid.append(card);
  });
  box.append(title, grid);
  return box;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.renderGeneratedBackgroundsDownloads = renderGeneratedBackgroundsDownloads;
}
if (typeof module !== 'undefined' && module.exports) module.exports = renderGeneratedBackgroundsDownloads;
