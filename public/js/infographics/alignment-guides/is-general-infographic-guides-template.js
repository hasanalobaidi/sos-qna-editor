function isGeneralInfographicGuidesTemplate() {
  const id=window.state?.template;
  if(id==='infographic-builder')return true;
  const getter=window.getInfographicsTemplatesList || window.QNA?.getInfographicsTemplatesList;
  return !!(id?.startsWith('infographic-') && typeof getter==='function' && getter('general').some((t)=>t.id===id));
}
if(typeof window!=='undefined'){window.QNA ||= {};window.QNA.isGeneralInfographicGuidesTemplate=isGeneralInfographicGuidesTemplate;}
