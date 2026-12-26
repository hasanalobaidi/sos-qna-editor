function setBuilderFooterShadow(mode) {
  if (!['auto','show','hide'].includes(mode) || window.state?.template !== 'infographic-builder') { console.warn('[QNA] invalid footer shadow choice'); return; }
  window.infographicValues ||= {};
  window.infographicValues.footerShadow=mode;
  window.infographicValuesByTemplate ||= {};
  window.infographicValuesByTemplate['infographic-builder']={...window.infographicValues};
  window.QNA.pushInfographicBuilderValuesToFrame?.();
}
if(typeof window!=='undefined'){window.QNA ||= {};window.QNA.setBuilderFooterShadow=setBuilderFooterShadow;}
