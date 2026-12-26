// «قوالب الموقع» general photo, logo mode (Hasan, 2026-12-20: «the white background still not removed»): the logo sits
// straight on the template background. Its white becomes transparent and the photo frame's border and fill go away; size
// stays as fitWebsiteFrameToImage set it. v3.14.272: the logo is in the middle of the post and the layer is marked
// websiteLogoOnly, so the background without the QNA logo is drawn (meta.logoModeBackground). Done while drawing; the picture it gets is the white Full HD sheet
// made by fixLogoImage (as on the 51 posts), and «التنسيق الافتراضي» shows that sheet. A logo on another colour keeps its frame. No-op without meta.logoModeScale.
import { removeWhiteFromImageData } from '../image-editor/remove-white-from-image-data.js';
import { centerWebsiteLogoBox } from './center-website-logo-box.js';
import { loadLayerImage } from '../image-editor/load-layer-image.js';

let last = { src: '', out: null, pixels: null }; // the preview redraws often; the same logo is cleaned once

export async function removeWebsiteLogoBackground(meta, layers, values = {}) {
  const logoOn = values.logoMode === true || ['1', 'true'].includes(String(values.logoMode || ''));
  if (!logoOn || !(meta && meta.logoModeScale > 0) || !Array.isArray(layers)) return layers;
  const slot = layers.find((l) => l && l.templateRole === 'image-slot');
  const src = String((slot && slot.src) || '');
  if (!src || /new-post-template-photo-placeholder\.png/.test(src)) return layers;
  if (last.src !== src) {
    const img = await loadLayerImage({ type: 'image', src });
    if (!img) return layers;
    const c = document.createElement('canvas');
    c.width = img.naturalWidth || img.width;
    c.height = img.naturalHeight || img.height;
    const g = c.getContext('2d');
    g.drawImage(img, 0, 0);
    const data = g.getImageData(0, 0, c.width, c.height);
    const px = data.data;
    const corners = [0, c.width - 1, (c.height - 1) * c.width, c.height * c.width - 1].map((i) => i * 4);
    const clear = corners.every((k) => px[k + 3] === 0 || Math.min(px[k], px[k + 1], px[k + 2]) > 240);
    if (clear) {
      removeWhiteFromImageData(data, 15, 8); // same values as the UN logo mode
      g.putImageData(data, 0, 0);
    }
    last = { src, out: clear ? c.toDataURL('image/png') : null, pixels: clear ? data : null };
  }
  if (!last.out) return layers;
  const out = last.out;
  const b = slot.borderWidth || 0; // the border was inside the frame: step in by it, so the logo keeps its exact size
  const k = ((meta.canvas && meta.canvas.width) || 1080) / ((meta.source && meta.source.workspaceWidth) || 1080); // layers are in workspace px
  const box = centerWebsiteLogoBox(last.pixels, { x: slot.x + b, y: slot.y + b, width: slot.width - 2 * b, height: slot.height - 2 * b },
    { width: ((meta.canvas && meta.canvas.width) || 1080) / k, height: ((meta.canvas && meta.canvas.height) || 1350) / k });
  return layers.map((l) => (l === slot
    ? { ...l, ...box, originalWidth: box.width, originalHeight: box.height, src: out, borderWidth: 0, bgColor: '', frameRadius: 0, websiteLogoOnly: true }
    : l));
}
