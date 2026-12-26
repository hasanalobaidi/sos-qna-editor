// Wraps a serialized HTML node (with inlined CSS) inside an SVG <foreignObject>,
// rasterizes it onto a 1080x1350 canvas, and encodes a Blob in the requested
// format. Shared final stage of the native foreign-object export method.
async function serializeCanvasToImageBlob(nodeHtml, css, cfg) {
  const W = 1080, H = 1350;
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">` +
      `<foreignObject x="0" y="0" width="${W}" height="${H}">` +
        `<div xmlns="http://www.w3.org/1999/xhtml" style="width:${W}px;height:${H}px;">` +
          `<style>${css}</style>${nodeHtml}` +
        `</div>` +
      `</foreignObject>` +
    `</svg>`;

  const svgUrl = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  const img = await new Promise((resolve, reject) => {
    const im = new Image();
    im.onload = () => resolve(im);
    im.onerror = () => reject(new Error('Native snapshot failed to rasterize (foreignObject/font issue).'));
    im.src = svgUrl;
  });

  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (cfg.format !== 'png') {
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, W, H);
  }
  ctx.drawImage(img, 0, 0, W, H);

  return await new Promise((resolve, reject) => {
    canvas.toBlob(
      blob => blob ? resolve(blob) : reject(new Error('Native snapshot encode failed.')),
      cfg.mime,
      cfg.quality
    );
  });
}
