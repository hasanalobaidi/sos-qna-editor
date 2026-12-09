import { addImage } from './add-image.js';
import { buildIconDataUrl } from './build-icon-data-url.js';

// Places an icon on the canvas as a normal image layer.
//
// The SVG is converted to a File and handed to addImage(), so the icon is built by
// the editor's real image path — it drags, scales, crops, shadows and EXPORTS with
// no code of its own. A dedicated icon layer type would have meant a second
// renderer in the canvas exporter for no gain.
export async function addIconLayer(icon, color = '#8a1538') {
  const dataUrl = buildIconDataUrl(icon, color, 160);
  const blob = await fetch(dataUrl).then(r => r.blob());
  const file = new File([blob], `${icon.id}.svg`, { type: 'image/svg+xml' });
  const layer = await addImage(file);
  if (layer) {
    layer.name = icon.en || icon.id;
    layer.iconId = icon.id;
  }
  return layer;
}
