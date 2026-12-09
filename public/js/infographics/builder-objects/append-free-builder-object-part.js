// A neutral extra layer/field section; the three original choices remain unchanged.
export function appendFreeBuilderObjectPart(parts, entries, library) {
  if (!entries.some((entry) => entry?.area === 'free' && /^added_[a-z0-9_]+$/.test(entry.key || '') && entry.placement && Number.isFinite(entry.placement.x) && Number.isFinite(entry.placement.y) && entry.placement.scale > 0 && entry.placement.scale <= 1 && library.objects.some((o) => o.id === entry.id))) return parts;
  return [...parts, {id:'free-objects',area:'free',nameAr:'عناصر مضافة',band:[150,1260],decor:'/sos-qna-editor/public/infographic-objects/empty.png',texts:[],images:[],objects:[]}];
}
