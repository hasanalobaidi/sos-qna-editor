async function addBuilderLibraryObject(area, id) {
  const QNA=window.QNA || {};
  const prepared=await QNA.prepareBuilderLibraryObject(area,id);
  if(!prepared)return '';
  ({area,id}=prepared);
  const values=window.infographicValues ||= {};
  let list;
  try{list=JSON.parse(values.builderObjects || '[]');}catch(error){console.warn('[QNA] invalid saved objects',error);return;}
  if(!Array.isArray(list)){console.warn('[QNA] saved objects are not a list');return;}
  const key='added_'+crypto.randomUUID().replaceAll('-','_');
  const before = values.builderObjects || '';
  list.push({...prepared,key});
  values.builderObjects=JSON.stringify(list);
  QNA.builderCanvasHistory ||= {undo:[],redo:[]};
  QNA.builderCanvasHistory.undo.push({key:key+'_text0',addedObjects:{before,after:values.builderObjects}});
  QNA.builderCanvasHistory.redo=[];
  // Same defaults as a newly chosen builder portrait; captions keep independent text options.
  values[key+'_photoStyle']='circle';
  await QNA.renderInfographicBuilderPanels();
  const fw=document.getElementById('previewFrame')?.contentWindow;await Promise.resolve(fw?.__builderRendering);
  const doc=QNA.getBuilderCanvasDoc?.();
  const target=doc && QNA.listBuilderCanvasTargets?.(doc).find((t)=>t.key.startsWith(key+'_'));
  if(target)QNA.selectBuilderCanvasKey?.(target.key);
  return key;
}
if(typeof window!=='undefined'){window.QNA ||= {};window.QNA.addBuilderLibraryObject=addBuilderLibraryObject;}
