async function duplicateLinkedBuilderPortrait(key) {
  const QNA=window.QNA||{};
  const parts=await QNA.ensureInfographicBuilderValues();
  const part=parts.find(part=>part?.images?.some(image=>image.key===key&&image.kind==='portrait'));
  const portrait=part?.images.find(image=>image.key===key);
  if (!portrait?.unit?.length) { console.warn('[QNA] linked portrait copy source missing',key); return ''; }
  const texts=portrait.unit.map(key=>part.texts.find(text=>text.key===key));
  if (texts.some(text=>!text)) { console.warn('[QNA] linked portrait copy captions missing'); return ''; }
  const values=window.infographicValues ||= {};
  const before=QNA.readBuilderExtras();
  const newKey='portrait_copy_'+crypto.randomUUID().replaceAll('-','_');
  const captionKeys=Object.fromEntries(texts.map((text,index)=>[text.key,newKey+'_text'+index]));
  for (const [from,to] of [[key,newKey],...Object.entries(captionKeys)]) {
    for (const [field,value] of Object.entries({...values})) {
      const suffix=field.slice(from.length);
      if (field===from || (field.startsWith(from)&&/^[A-Z]/.test(suffix))) values[to+suffix]=value;
    }
    delete values[to+'Hidden'];
  }
  const after=[...before,{kind:'portrait-unit',key:newKey,from:key,area:part.area,dx:-24,dy:24,portrait:JSON.parse(JSON.stringify(portrait)),texts:JSON.parse(JSON.stringify(texts)),captionKeys}];
  await QNA.writeBuilderExtras(after);
  QNA.builderCanvasHistory ||= {undo:[],redo:[]};
  QNA.builderCanvasHistory.undo.push({key:newKey,extras:{before,after}});
  QNA.builderCanvasHistory.redo=[];
  QNA.selectBuilderCanvasKey(newKey);
  return newKey;
}
window.QNA ||= {};
window.QNA.duplicateLinkedBuilderPortrait=duplicateLinkedBuilderPortrait;
