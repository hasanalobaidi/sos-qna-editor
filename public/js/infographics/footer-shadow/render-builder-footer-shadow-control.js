function renderBuilderFooterShadowControl() {
  const parent=document.getElementById('qnaFooterColorControl');
  let row=document.getElementById('qnaFooterShadowControl');
  if (!parent || window.state?.template !== 'infographic-builder') { row?.remove();return null; }
  if (!row || row.parentElement!==parent) {
    row?.remove();row=document.createElement('label');row.id='qnaFooterShadowControl';
    row.style.cssText='display:flex;align-items:center;gap:8px;margin-top:10px;font-size:12px';
    const text=document.createElement('span');text.textContent='ظل تذييل قنا';
    const select=document.createElement('select');select.id='qnaFooterShadowSelect';select.setAttribute('aria-label','ظل تذييل قنا');
    select.style.cssText='flex:1;padding:6px;border:1px solid #ccc;border-radius:6px;font:inherit';
    for(const [value,label]of [['auto','تلقائي'],['show','إظهار'],['hide','إخفاء']]){const o=document.createElement('option');o.value=value;o.textContent=label;select.append(o);}
    select.addEventListener('change',()=>window.QNA.setBuilderFooterShadow(select.value));
    row.append(text,select);parent.append(row);
  }
  const mode=window.infographicValues?.footerShadow;
  row.querySelector('select').value=['show','hide'].includes(mode)?mode:'auto';
  return row;
}
if(typeof window!=='undefined'){window.QNA ||= {};window.QNA.renderBuilderFooterShadowControl=renderBuilderFooterShadowControl;}
