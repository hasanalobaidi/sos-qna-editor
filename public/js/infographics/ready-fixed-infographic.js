export default async function readyFixedInfographic() {
  await document.fonts.ready;

  const canvas = document.getElementById('infographicCanvas') || document.querySelector('.canvas');
  if (canvas) {
    const bg = window.getComputedStyle(canvas).backgroundImage;
    if (bg && bg !== 'none') {
      const match = bg.match(/url\(['"]?(.*?)['"]?\)/);
      if (match && match[1]) {
        const bgImg = new Image();
        bgImg.src = match[1];
        if (!bgImg.complete) {
          try {
            await bgImg.decode();
          } catch (_) {
            await new Promise(r => { bgImg.onload = r; bgImg.onerror = r; });
          }
        }
      }
    }
  }

  for (const img of document.images) {
    if (!img.complete) { try { await img.decode(); } catch {} }
  }
  return true;
}
