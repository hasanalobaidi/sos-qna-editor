window.QNA = window.QNA || {};

// Draws the Amir's latest X post into the preview window.
//
// LAID OUT BY US, not a screenshot and not an embed. The editor needs to READ the words to
// write from them - selecting a sentence out of a picture is impossible, and an embed would
// load scripts from X into the editor. Everything here is text and images we already hold.
//
// The date is shown in Western digits, per the standing rule. Copying the text sits here beside
// the text it copies; every other action belongs in the window's own row, where the editor
// looks for buttons - actions scattered between the content and the frame get missed.
window.QNA.renderAmirPostPreview = function renderAmirPostPreview(container, data) {
  if (!container) return;

  const esc = (value) => String(value == null ? '' : value)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

  if (!data || !data.ok) {
    const reason = esc((data && data.reason) || 'تعذر تحميل المنشور');
    container.innerHTML = `<div class="amir-preview-error">
        <div class="amir-preview-error-title">تعذر تحميل منشور الأمير</div>
        <div class="amir-preview-error-reason">${reason}</div>
        <a class="amir-preview-open" href="https://x.com/TamimBinHamad" target="_blank" rel="noopener noreferrer">فتح الحساب على إكس</a>
      </div>`;
    return;
  }

  const post = data.post || {};
  const when = (iso) => {
    if (!iso) return '';
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return '';
    return d.toLocaleString('ar-QA-u-nu-latn', {
      year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit'
    });
  };

  const photos = (post.photos || []).slice(0, 4);
  const photoHtml = photos.length
    ? `<div class="amir-preview-photos${photos.length > 1 ? ' is-grid' : ''}">${photos.map((url, i) =>
        `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer" class="amir-preview-photo">
           <img src="${esc(url)}" alt="صورة ${i + 1}" loading="lazy">
         </a>`).join('')}</div>`
    : '';

  // A stale preview says so at the top. An editor reading yesterday's post believing it is
  // today's is worse than an editor told the refresh failed.
  const staleHtml = data.stale
    ? `<div class="amir-preview-stale">⚠️ تعذر تحديث المنشور، هذا آخر منشور تم تحميله${
        data.refreshError ? ` — ${esc(String(data.refreshError).slice(0, 120))}` : ''}</div>`
    : '';

  container.innerHTML = `
    ${staleHtml}
    <div class="amir-preview-head">
      <div class="amir-preview-author">${esc(post.authorName || 'تميم بن حمد')}</div>
      <div class="amir-preview-handle" dir="ltr">@${esc(post.authorHandle || 'TamimBinHamad')}</div>
    </div>
    ${post.text ? `<div class="amir-preview-text">${esc(post.text)}</div>` : ''}
    ${photoHtml}
    <div class="amir-preview-foot">
      <span class="amir-preview-date">${esc(when(post.createdAt))}</span>
      <span class="amir-preview-actions">
        <button type="button" class="amir-preview-copy">نسخ النص</button>
      </span>
    </div>`;

  const copy = container.querySelector('.amir-preview-copy');
  if (copy) {
    copy.addEventListener('click', () => {
      // The clipboard is refused without a secure context or a user gesture in some browsers,
      // so the failure is shown on the button rather than thrown away.
      const done = (text) => { copy.textContent = text; setTimeout(() => { copy.textContent = 'نسخ النص'; }, 1800); };
      if (!navigator.clipboard) return done('غير متاح');
      navigator.clipboard.writeText(post.text || '').then(() => done('تم النسخ')).catch(() => done('تعذر النسخ'));
    });
  }
};
