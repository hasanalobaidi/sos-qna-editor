'use strict';
{
function renderImageLibraryResults(select, input, note, list) {
  if (!select || !input || !list) { console.warn('[QNA] image result list missing'); return; }
  list.replaceChildren(); list.hidden = !input.value.trim();
  if (list.hidden) return;
  const options = [...select.querySelectorAll('option')].filter((o) => !o.hidden && o.value !== 'clean' && !o.disabled);
  note.textContent = options.length ? `${options.length} نتيجة — اختر من القائمة` : 'لا توجد نتائج';
  for (const option of options) {
    const item = document.createElement('li'), button = document.createElement('button');
    button.type = 'button'; button.textContent = option.textContent;
    button.style.cssText = 'display:block;width:100%;text-align:right;padding:9px 10px;font:inherit;color:#8A1538;border:0;border-bottom:1px solid #eee;background:white;cursor:pointer;';
    button.setAttribute('aria-pressed', String(select.value === option.value));
    button.addEventListener('click', () => { select.value = option.value; select.dispatchEvent(new Event('change', { bubbles:true })); });
    item.append(button); list.append(item);
  }
}
window.QNA ||= {}; window.QNA.renderImageLibraryResults = renderImageLibraryResults;
}
