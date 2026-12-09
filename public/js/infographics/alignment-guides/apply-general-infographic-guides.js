// Editor-only overlay OUTSIDE the canvas. No guideline state enters infographic values or export markup.
function applyGeneralInfographicGuides() {
  const QNA=window.QNA || {};
  const doc=document.getElementById('previewFrame')?.contentDocument;
  if(!doc)return;
  let overlay=doc.getElementById('qnaAlignmentOverlay');
  const settings=QNA.infographicGuideSettings || {};
  if(!QNA.isGeneralInfographicGuidesTemplate?.() || (!settings.grid&&!settings.guides)){overlay?.remove();return;}
  const canvas=doc.querySelector('#canvas,#infographicCanvas,.canvas');
  if(!canvas){console.warn('[QNA] alignment canvas missing');return;}
  const r=canvas.getBoundingClientRect();
  if(!r.width||!r.height)return;
  if(!overlay){overlay=doc.createElement('div');overlay.id='qnaAlignmentOverlay';overlay.setAttribute('aria-hidden','true');overlay.dataset.editorOnly='1';doc.body.append(overlay);}
  const scale=r.width/(canvas.offsetWidth||1080);
  const step=([25,50,100].includes(Number(settings.step))?Number(settings.step):50)*scale;
  overlay.style.cssText=`position:fixed;left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px;pointer-events:none;z-index:2147483000;overflow:hidden;box-sizing:border-box;`;
  if(settings.grid){overlay.style.backgroundImage='linear-gradient(to right,rgba(138,21,56,.23) 1px,transparent 1px),linear-gradient(to bottom,rgba(138,21,56,.23) 1px,transparent 1px)';overlay.style.backgroundSize=`${step}px ${step}px`;}
  overlay.replaceChildren();
  if(settings.guides)for(const axis of ['x','y'])for(const percent of [100/3,50,200/3]){const line=doc.createElement('div');line.style.cssText=axis==='x'?`position:absolute;left:${percent}%;top:0;height:100%;border-left:1px dashed #8A1538;`:`position:absolute;top:${percent}%;left:0;width:100%;border-top:1px dashed #8A1538;`;overlay.append(line);}
  if(!canvas.__qnaGuideResize){canvas.__qnaGuideResize=new doc.defaultView.ResizeObserver(()=>QNA.applyGeneralInfographicGuides());canvas.__qnaGuideResize.observe(canvas);doc.addEventListener('scroll',()=>QNA.applyGeneralInfographicGuides(),{passive:true});}
}
if(typeof window!=='undefined'){window.QNA ||= {};window.QNA.applyGeneralInfographicGuides=applyGeneralInfographicGuides;}
