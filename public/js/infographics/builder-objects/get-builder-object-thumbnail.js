function getBuilderObjectThumbnail(spec) {
  if(!spec){console.warn('[QNA] object thumbnail design missing');return '';}
  return spec.type==='shape' && spec.shapes?.[0]?.image ? spec.shapes[0].image : spec.thumb;
}
if(typeof window!=='undefined'){window.QNA ||= {};window.QNA.getBuilderObjectThumbnail=getBuilderObjectThumbnail;}
