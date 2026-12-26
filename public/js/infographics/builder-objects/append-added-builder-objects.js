import { appendFreeBuilderObjectPart } from './append-free-builder-object-part.js';
// Shared by editor panels, preview and exports; no data is stored outside infographicValues.
let libraryPromise;
export async function appendAddedBuilderObjects(parts, values = {}) {
  let entries;
  try { entries = JSON.parse(values.builderObjects || '[]'); }
  catch (error) { console.warn('[QNA] invalid added objects', error); return parts; }
  if (!Array.isArray(entries) || !entries.length) return parts;
  libraryPromise ||= fetch('/sos-qna-editor/public/infographic-objects/index.json').then((r) => { if (!r.ok) throw new Error('Object library unavailable'); return r.json(); }).catch((error) => { libraryPromise = null; throw error; });
  const library = await libraryPromise;
  const out = appendFreeBuilderObjectPart(parts, entries, library).map((p) => p ? { ...p, texts: [...p.texts], images: [...p.images], objects: [...(p.objects || [])] } : p);
  const seen = new Set();
  for (const entry of entries) {
    if (!entry || !/^added_[a-z0-9_]+$/.test(entry.key || '') || seen.has(entry.key)) { console.warn('[QNA] invalid added object key'); continue; }
    if (entry.area === 'free' && (!entry.placement || !Number.isFinite(entry.placement.x) || !Number.isFinite(entry.placement.y) || !(entry.placement.scale > 0 && entry.placement.scale <= 1))) { console.warn('[QNA] invalid free object placement'); continue; }
    seen.add(entry.key);
    const part = out.find((p) => p && p.area === entry.area);
    const spec = library.objects.find((o) => o.id === entry.id);
    if (!part || !spec) { console.warn('[QNA] added object part or design missing', entry.id); continue; }
    const scale = entry.placement?.scale || Math.min(1, 880 / spec.width, 340 / spec.height);
    const x = entry.placement?.x ?? (1080 - spec.width * scale) / 2;
    const y = entry.placement?.y ?? part.band[0] + ((part.band[1] - part.band[0]) - spec.height * scale) / 2;
    const box = (b, corners = false) => corners ? [x+b[0]*scale,y+b[1]*scale,x+b[2]*scale,y+b[3]*scale] : [x+b[0]*scale,y+b[1]*scale,b[2]*scale,b[3]*scale];
    const key = (k) => entry.key + '_' + k;
    const texts = spec.texts.map((t, i) => ({ ...t, key:key(t.key), label:t.label ? spec.nameAr+' — '+t.label : spec.nameAr, /* v3.12.06: no «— » without a label */ box:box(t.box), size:t.size*scale, lead:t.lead*scale, firstBase:t.firstBase*scale, ...(i ? {group:key(spec.texts[0].key)} : {}) }));
    if (texts.length && !spec.images.length) texts[0].shapes = spec.shapes.map((s) => ({...s,box:box(s.box)}));
    if (texts.length > 1 && !texts[0].shapes?.length) texts[0].shapes = []; // appendBuilderTextUnits groups by the leader key
    part.texts.push(...texts);
    for (const im of spec.images) {
      part.images.push({...im,key:key(im.key),label:spec.nameAr,box:box(im.box,true),...(im.circle ? {circle:box(im.circle,true)} : {}),...(im.unit ? {unit:im.unit.map(key)} : {}),radius:(im.radius || 0)*scale});
      for (const s of spec.shapes) part.objects.push({...s,key:key('frame'),label:spec.nameAr,box:box(s.box)});
    }
    if (!texts.length && !spec.images.length) for (const s of spec.shapes) part.objects.push({...s,key:key('shape'),label:spec.nameAr,box:box(s.box)});
  }
  return out;
}
