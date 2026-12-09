import { addImage } from './add-image.js';

// Places an image that lives at a URL — a ministry logo, a QNA brand mark — onto the
// canvas as an ordinary image layer.
//
// The bytes are fetched and handed to addImage() as a File, exactly as add-icon-layer.js
// does with its generated SVG. That is deliberate: addImage() is the ONE place an image
// layer is constructed, so anything added this way drags, scales, crops, feathers,
// shadows and EXPORTS with no code of its own and no second branch in the canvas
// compositor. Hand-building the layer here is what caused 'Use in post' to silently drop
// text in v2.40 and duplicate to produce broken layers in v2.50.
//
// Returns the new layer, or null if the asset could not be fetched — a missing logo file
// must not take the studio down with an unhandled rejection.
export async function addImageLayerFromUrl(url, name) {
  let file;
  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const blob = await response.blob();
    file = new File([blob], name || 'image.png', { type: blob.type || 'image/png' });
  } catch (error) {
    console.error(`Could not load image asset: ${url}`, error);
    return null;
  }

  const layer = await addImage(file);
  if (layer && name) layer.name = name;
  return layer;
}
