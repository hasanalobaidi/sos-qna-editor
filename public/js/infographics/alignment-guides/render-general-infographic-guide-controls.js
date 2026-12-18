function renderGeneralInfographicGuideControls(container) {
  if(!container){console.warn('[QNA] guidelines panel container missing');return;}
  const QNA=window.QNA ||= {};
  QNA.infographicGuideSettings ||= {guides:false,grid:false,step:50};
  let box=document.getElementById('qnaInfographicGuideControls');
  if(!box){
    box=document.createElement('section');box.id='qnaInfographicGuideControls';box.dir='rtl';box.className='qna-infographic-guides';
    const title=document.createElement('strong');title.textContent='خطوط الإرشاد والشبكة';box.append(title);
    for(const [key,text]of [['guides','خطوط الإرشاد'],['grid','الشبكة']]){const label=document.createElement('label');const input=document.createElement('input');input.type='checkbox';input.id='qnaInfoGuide_'+key;input.checked=!!QNA.infographicGuideSettings[key];input.addEventListener('change',()=>{QNA.infographicGuideSettings[key]=input.checked;QNA.applyGeneralInfographicGuides();});label.append(input,document.createTextNode(text));box.append(label);}
    const label=document.createElement('label');label.textContent='حجم الشبكة';const select=document.createElement('select');select.id='qnaInfoGuideStep';select.setAttribute('aria-label','حجم الشبكة');
    for(const size of [25,50,100]){const option=document.createElement('option');option.value=String(size);option.textContent=size+' px';select.append(option);}select.value=String(QNA.infographicGuideSettings.step);
    select.addEventListener('change',()=>{QNA.infographicGuideSettings.step=Number(select.value);QNA.applyGeneralInfographicGuides();});label.append(select);box.append(label);
    const note=document.createElement('small');note.textContent='للمعاينة فقط — لا تظهر في التصدير';box.append(note);
  }
  QNA.compactGeneralInfographicGuideControls?.(box);
  container.prepend(box);
  const frame=document.getElementById('previewFrame');
  if(frame&&!frame.__qnaGuidesLoad){frame.__qnaGuidesLoad=true;frame.addEventListener('load',()=>{QNA.positionReadyMadeAboveDate?.();if(!QNA.isGeneralInfographicGuidesTemplate()){document.getElementById('qnaInfographicGuideControls')?.remove();}QNA.applyGeneralInfographicGuides();});}
  QNA.applyGeneralInfographicGuides();
}
if(typeof window!=='undefined'){window.QNA ||= {};window.QNA.renderGeneralInfographicGuideControls=renderGeneralInfographicGuideControls;}
