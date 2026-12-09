function positionReadyMadeAboveDate() {
  const ready=document.getElementById('infographicsTemplatesSubmenuBox');
  const date=document.getElementById('mainDateSection');
  if(!ready||!date||!ready.classList.contains('infographic-ready-made--dropdown'))return;
  if(!window.QNA.isGeneralInfographicGuidesTemplate?.()){if(ready.dataset.qnaReadyDocked==='1')ready.style.display='none';return;}
  ready.style.display='';
  if(date.previousElementSibling!==ready)date.before(ready);
  ready.dataset.qnaReadyDocked='1';
}
if(typeof window!=='undefined'){window.QNA ||= {};window.QNA.positionReadyMadeAboveDate=positionReadyMadeAboveDate;}
