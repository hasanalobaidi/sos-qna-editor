// Keep both logo controls in one existing panel, immediately below preview alignment controls.
function arrangeBuilderLogoControls() {
  const logos=document.getElementById('infographicBuilderLogoBox');
  const extras=document.getElementById('infographicBuilderExtraLogos');
  const guides=document.getElementById('qnaInfographicGuideControls');
  if(!logos||!extras||!guides){console.warn('[QNA] combined logo controls missing');return;}
  if(extras.parentElement!==logos)logos.append(extras);
  if(logos.parentElement!==guides.parentElement || guides.nextElementSibling!==logos)guides.after(logos);
  window.QNA?.compactBuilderLogoBox?.(logos); // v3.11.76: the logo box is a dropdown like the guides box
}
if(typeof window!=='undefined'){window.QNA ||= {};window.QNA.arrangeBuilderLogoControls=arrangeBuilderLogoControls;}
