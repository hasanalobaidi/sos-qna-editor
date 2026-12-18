// QND «قوالب الموقع» website templates (Hasan, 2026-12-11: «the frame will be auto adjustable to fit any image size,
// with max high and max width»). The photo frame takes the photo's own shape: as big as it can be inside the
// template's max box (meta.autoFitFrame, canvas px), centred in it, so the whole photo shows with no crop.
// The border stays INSIDE the frame (draw-frame-layer-to-canvas.js), so the picture area keeps the photo's ratio.
// An empty frame (the grey sample photo) or an unknown photo size keeps the full max box.
// No-op for every template without meta.autoFitFrame.
export function fitWebsiteFrameToImage(meta, layers, values = {}) {
  const box = meta && meta.autoFitFrame;
  if (!box || !Array.isArray(layers)) return layers;
  const source = meta.source || {};
  const scale = ((meta.canvas && meta.canvas.width) || 1080) / (source.workspaceWidth || 1080);
  const nw = Number(values.imageWidth) || 0;
  const nh = Number(values.imageHeight) || 0;
  return layers.map(layer => {
    if (!layer || layer.templateRole !== 'image-slot') return layer;
    const src = String(layer.src || '');
    const empty = !src || /new-post-template-photo-placeholder\.png/.test(src);
    const full = { ...layer, x: box.x / scale, y: box.y / scale, width: box.width / scale, height: box.height / scale };
    if (empty || nw <= 0 || nh <= 0) return full;
    const border = (layer.borderWidth || 0) * scale * 2;
    const k = Math.min((box.width - border) / nw, (box.height - border) / nh);
    const width = Math.round(nw * k + border);
    const height = Math.round(nh * k + border);
    const x = box.x + Math.round((box.width - width) / 2);
    const y = box.y + Math.round((box.height - height) / 2);
    return {
      ...layer,
      x: x / scale, y: y / scale, width: width / scale, height: height / scale,
      originalWidth: width / scale, originalHeight: height / scale,
      fitMode: 'cover'
    };
  });
}
