// «إزالة شعار قنا» chat — asks for a new image (Nano Banana 3) and turns it into a list item like an uploaded photo (v3.14.217).
// answer: { instruction, aspectRatio } from the Helium chat. The file name says it is AI-made.
async function createLogoRemoverGeneratedItem(answer) {
  const QNA = window.QNA;
  const result = await QNA.requestLogoRemover('generate', { instruction: answer.instruction, aspectRatio: answer.aspectRatio });
  const blob = await (await fetch(result.image)).blob();
  const stamp = new Date().toTimeString().slice(0, 8).replace(/:/g, '');
  const ext = { 'image/png': 'png', 'image/webp': 'webp' }[blob.type] || 'jpg';
  const item = await QNA.createLogoRemoverItem(new File([blob], `ai-generated-${stamp}.${ext}`, { type: blob.type }));
  item.generated = true;
  item.textUnchecked = result.textChecked === false;
  item.status = 'generated';
  return item;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.createLogoRemoverGeneratedItem = createLogoRemoverGeneratedItem;
}
if (typeof module !== 'undefined' && module.exports) module.exports = createLogoRemoverGeneratedItem;
