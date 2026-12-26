// «إزالة شعار قنا» — the finished photo as a File: full size, same format as the upload. Without any edit → the uploaded file itself.
async function exportLogoRemoverFile(item) {
  if (!item.patches.length) return item.file;
  const canvas = window.QNA.drawLogoRemoverItem(item, { colorSpace: item.colorSpace });
  const save = (quality) => new Promise((resolve) => canvas.toBlob(resolve, item.type, quality));
  let blob = await save(1); // top quality, so the untouched part stays as close to the upload as JPEG allows
  if (blob && blob.size > 25 * 1024 * 1024) blob = await save(0.95); // the post takes photos up to 30 MB
  if (!blob) throw new Error('export failed');
  const dot = item.name.lastIndexOf('.');
  const base = dot > 0 ? item.name.slice(0, dot) : item.name;
  const ext = { 'image/png': 'png', 'image/webp': 'webp' }[blob.type] || 'jpg';
  const modes = window.QNA.listLogoRemoverModes(item);
  const suffix = item.generated || modes.includes('scene') || modes.includes('extend') || modes.includes('people') ? 'ai-edited' : (modes.every((mode) => mode === 'trim') ? 'cropped' : 'no-logo');
  return new File([blob], `${base}-${suffix}.${ext}`, { type: blob.type });
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.exportLogoRemoverFile = exportLogoRemoverFile;
}
if (typeof module !== 'undefined' && module.exports) module.exports = exportLogoRemoverFile;
