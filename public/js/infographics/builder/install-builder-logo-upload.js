'use strict';
{
function installBuilderLogoUpload(box, select) {
  if (!box || !select) { console.warn('[QNA] logo upload controls missing'); return; }
  const input = document.createElement('input'); input.type='file'; input.accept='image/png,image/jpeg,image/webp,image/svg+xml'; input.hidden=true;
  const button=document.createElement('button');button.type='button';button.textContent='⬆ رفع شعار';button.className='infographic-builder-logo-upload';
  button.style.cssText='border:1px dashed #8A1538;border-radius:8px;padding:8px;background:white;color:#8A1538;font:inherit;margin:6px 0;';
  button.addEventListener('click',()=>input.click());
  input.addEventListener('change',async()=>{
    const file=input.files?.[0];if(!file)return;
    if(!/^image\/(png|jpeg|webp|svg\+xml)$/.test(file.type)){window.alert('اختر صورة PNG / JPG / WebP / SVG.');input.value='';return;}
    if(file.size>8*1024*1024){window.alert('حجم الشعار أكبر من 8 MB.');input.value='';return;}
    button.disabled=true;
    try {
      const data=await window.QNA.readFileAsDataUrl(file);
      const option=new Option('شعار مرفوع: '+file.name,data,true,true);select.append(option);select.disabled=false;
      select.dispatchEvent(new Event('change',{bubbles:true}));
    } catch(error){console.warn('[QNA] logo upload failed',error);window.alert('تعذرت قراءة الشعار.');}
    finally{button.disabled=false;input.value='';}
  });
  box.append(button,input);
}
window.QNA ||= {}; window.QNA.installBuilderLogoUpload=installBuilderLogoUpload;
}
