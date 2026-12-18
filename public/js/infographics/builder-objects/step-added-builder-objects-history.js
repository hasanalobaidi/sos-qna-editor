function stepAddedBuilderObjectsHistory(entry, direction) {
  if (!entry?.addedObjects) { console.warn('[QNA] added-object history missing'); return; }
  const v=window.infographicValues ||= {};
  v.builderObjects=entry.addedObjects[direction==='redo'?'after':'before'];
  const pending=window.QNA.renderInfographicBuilderPanels?.();
  Promise.resolve(pending).then(()=>window.QNA.refreshBuilderCanvasSelection?.()).catch((error)=>console.warn('[QNA] object history redraw failed',error));
}
if(typeof window!=='undefined'){window.QNA ||= {};window.QNA.stepAddedBuilderObjectsHistory=stepAddedBuilderObjectsHistory;}
