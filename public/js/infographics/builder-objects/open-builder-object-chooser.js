async function openBuilderObjectChooser() {
  const QNA = window.QNA || {};
  document.getElementById('infographicObjectChooser')?.remove();
  const dialog = document.createElement('dialog');dialog.id='infographicObjectChooser';dialog.className='infographic-object-chooser';dialog.dir='rtl';
  const heading=document.createElement('h3');heading.textContent='إضافة عنصر';
  const close=document.createElement('button');close.type='button';close.textContent='إغلاق';close.addEventListener('click',()=>dialog.close());
  const filter=document.createElement('select');filter.setAttribute('aria-label','نوع العنصر');
  for (const [value,label] of QNA.builderObjectCategories) { const o=document.createElement('option');o.value=value;o.textContent=label;filter.append(o); }
  const grid=document.createElement('div');grid.className='infographic-object-chooser__grid';
  QNA.renderBuilderObjectChooserHeader(dialog,heading,close,filter,grid);document.body.append(dialog);dialog.addEventListener('close',()=>dialog.remove());dialog.showModal();
  try {
    const response=await fetch('/sos-qna-editor/public/infographic-objects/index.json');if(!response.ok)throw new Error('Object library unavailable');
    const library=await response.json();
    for(const spec of library.objects) {
      const btn=document.createElement('button');btn.type='button';btn.dataset.objectId=spec.id;btn.dataset.type=QNA.getBuilderObjectCategory?.(spec)||spec.type;/* v3.11.63: «نص مع أرقام» */btn.title=spec.nameAr;btn.hidden=btn.dataset.type!==filter.value;
      const img=(spec.type==='shape'&&QNA.createBuilderObjectVectorThumb?.(spec,110,48))||Object.assign(document.createElement('img'),{src:QNA.getBuilderObjectThumbnail(spec),alt:'',loading:'lazy'});/* v3.11.63: shapes drawn, not pictures */
      const name=document.createElement('span');name.textContent=spec.nameAr;btn.append(img,name);
      btn.addEventListener('click',async()=>{if(dialog.dataset.busy)return;dialog.dataset.busy='1';btn.disabled=true;try{const added=await QNA.addBuilderLibraryObject(spec.id);if(added)dialog.close();}catch(error){console.warn('[QNA] add object failed',error);window.alert('تعذرت إضافة العنصر. حاول مرة أخرى.');}finally{delete dialog.dataset.busy;btn.disabled=false;}});
      grid.append(btn);
    }
    filter.addEventListener('change',()=>{for(const btn of grid.children)btn.hidden=btn.dataset.type!==filter.value;});
    filter.focus();
  } catch(error) { console.warn('[QNA] object library failed',error);grid.textContent='تعذر تحميل العناصر. أغلق النافذة وحاول مرة أخرى.'; }
}
if(typeof window!=='undefined'){window.QNA ||= {};window.QNA.openBuilderObjectChooser=openBuilderObjectChooser;}
