import { isUnNewsBlueBased } from '../new-post-template/is-un-news-blue-based.js'; // v3.13.45 New Post Template

// Remove only the photo-top accent, preserving frame borders and lower badge artwork.
export function removeUnPhotoTopBars(meta, layers) {
  if (meta?.name !== 'un-ameer-post' && !isUnNewsBlueBased(meta?.name)) return layers;
  const result = [];
  for (const layer of layers) {
    if (layer.id === 'un-ap-top-bar' || layer.id === 'un-nb-top-bar') continue;
    result.push(layer);
  }
  return result;
}
