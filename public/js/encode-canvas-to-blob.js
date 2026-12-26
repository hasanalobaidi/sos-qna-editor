// Encodes an already-rendered <canvas> into a Blob in the requested format.
// Shared final stage for the canvas-producing browser export methods (snapDOM,
// html2canvas, html-to-image). For non-PNG formats it flattens onto a white
// background first, since JPG/WebP have no alpha channel.
async function encodeCanvasToBlob(canvas, cfg) {
  let out = canvas;
  if (cfg.format !== 'png') {
    const flat = document.createElement('canvas');
    flat.width = canvas.width;
    flat.height = canvas.height;
    const ctx = flat.getContext('2d');
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, flat.width, flat.height);
    ctx.drawImage(canvas, 0, 0);
    out = flat;
  }
  return await new Promise((resolve, reject) => {
    out.toBlob(
      blob => blob ? resolve(blob) : reject(new Error('Canvas encode failed.')),
      cfg.mime,
      cfg.quality
    );
  });
}
