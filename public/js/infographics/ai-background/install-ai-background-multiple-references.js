'use strict';
{
function installAiBackgroundMultipleReferences(input, row, pick, thumb, clear, state, setStatus) {
  if (!input || !row || !state) { console.warn('[QNA] reference controls missing'); return; }
  input.multiple=true; state.references=[]; pick.textContent='📎 اختيار أو لصق صور مرجعية (⌘V)';
  thumb.hidden=true;clear.hidden=true;
  const list=document.createElement('div');list.id='aiBgReferenceList';list.style.cssText='display:flex;flex-wrap:wrap;gap:8px;width:100%;';row.append(list);
  let pending=Promise.resolve();
  input.addEventListener('change',(event)=>{
    event.stopImmediatePropagation();
    const files=[...input.files];input.value='';
    pending=pending.then(async()=>{
      for(const file of files){
        if(state.references.length>=4){setStatus('يمكن إضافة أربع صور مرجعية كحد أقصى.','error');break;}
        if(!/^image\/(png|jpeg|webp)$/.test(file.type)||file.size>8*1024*1024){setStatus('استخدم PNG / JPG / WebP حتى 8 MB للصورة.','error');continue;}
        try{const data=await window.QNA.readFileAsDataUrl(file);if(!state.references.includes(data))state.references.push(data);}
        catch(error){console.warn('[QNA] reference image read failed',error);setStatus('تعذرت قراءة الصورة المرجعية.','error');}
      }
      state.reference=state.references[0]||'';
      list.replaceChildren();
      for(const data of state.references){
        const item=document.createElement('div'),image=document.createElement('img'),remove=document.createElement('button');
        item.style.cssText='display:flex;flex-direction:column;align-items:center;gap:4px;';
        image.src=data;image.alt='صورة مرجعية';image.style.cssText='width:72px;height:60px;object-fit:cover;border-radius:6px;';
        remove.type='button';remove.textContent='✕ إزالة';remove.className='ai-bg-gen__btn ai-bg-gen__btn--ghost';
        remove.addEventListener('click',()=>{state.references=state.references.filter((r)=>r!==data);state.reference=state.references[0]||'';item.remove();});
        item.append(image,remove);list.append(item);
      }
    });
    state.referencesReady=pending;
  },true);
}
window.QNA ||= {};window.QNA.installAiBackgroundMultipleReferences=installAiBackgroundMultipleReferences;
}
