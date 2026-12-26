async function prepareBuilderLibraryObject(area, id) {
  if (id === undefined) { id = area; area = 'free'; }
  if (!['free','head','body','base'].includes(area) || !/^p[1-9]\d*-u[a-f0-9]+$/.test(id || '')) { console.warn('[QNA] invalid library object'); return null; } // v3.11.63 bug fix: any source page (was pages 1–3 only)
  if (area !== 'free') return {area,id}; // Existing saved callers remain compatible.
  const QNA=window.QNA || {};
  const frame=document.getElementById('previewFrame');
  await Promise.resolve(frame?.contentWindow?.__builderRendering);
  if (window.state?.template !== 'infographic-builder') { console.warn('[QNA] add object requires the general builder'); return null; }
  const response=await fetch('/sos-qna-editor/public/infographic-objects/index.json');
  if (!response.ok) throw new Error('Object library unavailable');
  const library=await response.json();
  const spec=library.objects.find((o)=>o.id===id);
  if (!spec) { console.warn('[QNA] object design missing',id); return null; }
  const occupied=QNA.readBuilderObjectOccupiedBoxes();
  if (!occupied) return null;
  const placement=QNA.findBuilderObjectSpace(spec,occupied);
  if (!placement) { window.alert('لا توجد مساحة فارغة تكفي لهذا العنصر. حرّك العناصر أو صغّرها ثم أعد المحاولة.'); return null; }
  return {area,id,placement};
}
if (typeof window !== 'undefined') { window.QNA ||= {}; window.QNA.prepareBuilderLibraryObject = prepareBuilderLibraryObject; }
