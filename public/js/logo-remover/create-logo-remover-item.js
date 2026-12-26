// «إزالة شعار قنا» — one uploaded photo → a list item. The original is kept as it is; every edit is a small patch in item.patches,
// so the shown picture = original + patches and undo = drop the last patch. Throws a readable Error for a wrong type / size.
async function createLogoRemoverItem(file) {
  const name = (file && file.name) || 'photo.jpg';
  const bad = () => new Error(window.QNA.getLogoRemoverText('badType', { name }));
  if (!file || !/^image\/(png|jpeg|webp)$/.test(file.type) || file.size > 30 * 1024 * 1024) throw bad();
  let image;
  try { image = await createImageBitmap(file); } catch (error) { throw bad(); }
  // iPhone photos are «Display P3» (wider colours): they are edited and saved in P3, so no colour is lost. All others: sRGB.
  const head = new TextDecoder('latin1').decode(await file.slice(0, 512 * 1024).arrayBuffer()).replace(/\0/g, '');
  return {
    colorSpace: head.includes('Display P3') ? 'display-p3' : 'srgb',
    id: `lr-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`,
    name, type: file.type, file, image, width: image.width, height: image.height,
    patches: [], messages: [], status: 'waiting', statusValues: null, others: [], busy: false, area: null, thumbs: {}
  };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.createLogoRemoverItem = createLogoRemoverItem;
}
if (typeof module !== 'undefined' && module.exports) module.exports = createLogoRemoverItem;
