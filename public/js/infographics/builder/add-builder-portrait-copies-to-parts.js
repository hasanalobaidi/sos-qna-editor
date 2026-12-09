// Neutral composition shared by editor metadata and template/export rendering.
function addBuilderPortraitCopiesToParts(parts, extras) {
  const copies = extras.filter(entry=>entry?.kind==='portrait-unit');
  if (!copies.length) return parts;
  const out = parts.map(part=>part?{...part,texts:[...(part.texts||[])],images:[...(part.images||[])],objects:[...(part.objects||[])]}:part);
  for (const entry of copies) {
    const spec = entry.portrait, texts = entry.texts, keys = entry.captionKeys;
    if (!/^[a-zA-Z0-9_]+$/.test(entry.key||'') || spec?.kind!=='portrait' || !Array.isArray(spec.unit) || !spec.unit.length || !Array.isArray(texts) || !keys || !spec.unit.every(key=>texts.some(text=>text.key===key)&&/^[a-zA-Z0-9_]+$/.test(keys[key]||''))) { console.warn('[QNA] invalid linked portrait copy'); continue; }
    let part = out.find(part=>part?.area===entry.area);
    if (!part && entry.area==='free') {
      part={id:'free-objects',area:'free',nameAr:'عناصر مضافة',band:[150,1260],decor:'/sos-qna-editor/public/infographic-objects/empty.png',texts:[],images:[],objects:[]};
      out.push(part);
    }
    if (!part || part.images.some(image=>image.key===entry.key)) { console.warn('[QNA] linked portrait copy part missing or key repeated'); continue; }
    const dx=Number(entry.dx)||0,dy=Number(entry.dy)||0;
    const shift=box=>[box[0]+dx,box[1]+dy,box[2],box[3]];
    const corners=box=>[box[0]+dx,box[1]+dy,box[2]+dx,box[3]+dy];
    for (const text of texts) {
      const clone={...text,key:keys[text.key],label:text.label+' (نسخة)',box:shift(text.box),copyOf:text.key};
      if (text.shape) clone.shape={...text.shape,box:shift(text.shape.box)};
      if (text.shapes) clone.shapes=text.shapes.map(shape=>({...shape,box:shift(shape.box)}));
      if (text.group && keys[text.group]) clone.group=keys[text.group]; else delete clone.group;
      part.texts.push(clone);
    }
    part.images.push({...spec,key:entry.key,label:spec.label+' (نسخة)',box:corners(spec.box),...(spec.circle?{circle:corners(spec.circle)}:{}),unit:spec.unit.map(key=>keys[key]),cutoutObjects:(spec.cutoutObjects||[]).map(object=>({...object,box:shift(object.box)})),copyOf:entry.from});
  }
  return out;
}
if (typeof window!=='undefined') { window.QNA ||= {}; window.QNA.addBuilderPortraitCopiesToParts=addBuilderPortraitCopiesToParts; }
if (typeof module!=='undefined' && module.exports) module.exports=addBuilderPortraitCopiesToParts;
