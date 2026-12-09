'use strict';
{
function installImageLibraryResultList(wrap, select, input, note) {
  if (!wrap || !select || !input) { console.warn('[QNA] image library controls missing'); return; }
  const box = document.createElement('div');
  box.className = 'infographic-image-library-box';
  box.style.cssText = 'border:1px solid #8A1538;border-radius:10px;padding:10px;display:grid;gap:8px;background:white;margin-bottom:10px;';
  wrap.before(box); box.append(wrap, select);
  wrap.style.margin = '0';
  const list = document.createElement('ul');
  list.id = 'infographicImageLibraryResults'; list.hidden = true;
  list.style.cssText = 'list-style:none;margin:0;padding:0;max-height:240px;overflow:auto;';
  box.append(list);
  const refresh = () => window.QNA.renderImageLibraryResults(select, input, note, list);
  input.addEventListener('input', refresh);
  input.addEventListener('keydown', () => queueMicrotask(refresh));
  select.addEventListener('change', refresh);
  new MutationObserver(refresh).observe(select, { childList:true, subtree:true, attributes:true, attributeFilter:['hidden'] });
  refresh();
}
window.QNA ||= {}; window.QNA.installImageLibraryResultList = installImageLibraryResultList;
}
