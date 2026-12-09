window.QNA.installAmirXTextControls = async function installAmirXTextControls() {
  if(state.template!=='amir-x-post')return;
  const section=document.getElementById('generatedFieldsSection');
  if(!section||section.querySelector('#amirXTextControls'))return;
  const {getGeneratedFieldValues}=await import('/sos-qna-editor/public/js/generated-template/get-generated-field-values.js');
  if(state.template!=='amir-x-post'||section.querySelector('#amirXTextControls'))return;
  const values=getGeneratedFieldValues();
  const input=section.querySelector('textarea');
  if(input){input.maxLength=3000;if(!input.dataset.amirXSized){input.dataset.amirXSized='1';input.style.height=(input.getBoundingClientRect().height*2)+'px';}}
  const labels=(window.QNA.getAmirXControlLabels?window.QNA.getAmirXControlLabels():{size:'حجم الخط',position:'موضع مربع النص عمودياً',importLatest:'استيراد آخر نص للأمير على أكس',openAccount:'فتح حساب الأمير على أكس'});
  const sizeLabel=labels.size,posLabel=labels.position,importLabel=labels.importLatest,openAccountLabel=labels.openAccount;
  const box=document.createElement('div');box.id='amirXTextControls';
  box.innerHTML=`<label>${sizeLabel} <output></output><input aria-label="${sizeLabel}" type="range" min="24" max="72" data-amir-field="xFontSize"></label><label>${posLabel} <output></output><input aria-label="${posLabel}" type="range" min="-20" max="80" data-amir-field="xTextY"></label>`;
  for(const slider of box.querySelectorAll('input')){
    slider.value=values[slider.dataset.amirField]??(slider.dataset.amirField==='xFontSize'?48:0);
    slider.parentElement.querySelector('output').textContent=slider.value;
    slider.addEventListener('input',window.QNA.updateAmirXControl);
  }
  document.getElementById('amirXRightActions')?.remove();
  const actions=document.createElement('section');actions.id='amirXRightActions';actions.className='field';
  actions.innerHTML=`<button type="button" id="amirXImportLatest" class="btn btn-primary">${importLabel}</button><a id="amirXAccountLink" class="btn btn-ghost" href="https://x.com/TamimBinHamad" target="_blank" rel="noopener noreferrer">${openAccountLabel}</a><p id="amirXImportStatus" role="status"></p>`;
  actions.querySelector('button').addEventListener('click',window.QNA.importLatestAmirXText);
  document.querySelector('.panel-image-settings').prepend(actions);
  section.appendChild(box);
};
