window.QNA = window.QNA || {};

// Flattens a PNG's transparent areas onto WHITE before it is uploaded.
//
// A transparent PNG does not come out black, which is the usual guess. It comes out PATCHY:
// the photo window is a plain <img> sitting over the template's own artwork, so whatever the
// template happens to draw behind that window shows through the transparent pixels. Measured
// on amir-call-post with a fully transparent backdrop: white in two corners and maroon
// (96,13,38) in the other two. A logo dropped in that way looks broken in a different place
// on every template, and differently again if the photo frame is moved.
//
// Flattening to white gives one predictable result everywhere: a logo on a clean white plate,
// which is what a logo on a QNA post is meant to look like.
//
// WHY THE BROWSER DOES THIS AND NOT THE SERVER: there is no image library in the project -
// no sharp, no jimp - and sips is macOS only, so it does not exist on Render. Adding a native
// dependency to satisfy one upload is a poor trade when the page already has a canvas that
// decodes every PNG variant correctly: palette + tRNS, greyscale + alpha, 16-bit, interlaced.
//
// AN OPAQUE PNG IS RETURNED UNTOUCHED - the original File object, not a re-encode. Re-encoding
// every PNG would change its bytes and its size for no reason, and the archive keeps what was
// uploaded. Only a file that actually has transparency is rewritten.
//
// Fails OPEN. If anything here throws - a canvas larger than the browser will allocate, a
// decode failure, a tainted context - the original file is returned and the upload proceeds
// exactly as it did before. Blocking an editor's upload to fix its background would be a far
// worse bug than the one this fixes.
window.QNA.flattenTransparentPngToWhite = async function flattenTransparentPngToWhite(file) {
  if (!file) return file;
  const isUn = (typeof window !== 'undefined' && window.state && window.state.template && window.state.template.startsWith('un-'))
    || (typeof window !== 'undefined' && window.QNA && typeof window.QNA.isUnTemplateName === 'function' && window.state && window.QNA.isUnTemplateName(window.state.template));
  if (isUn) return file;
  const isPng = file.type === 'image/png' || /\.png$/i.test(file.name || '');
  if (!isPng) return file;

  let objectUrl = '';
  try {
    const bitmap = await new Promise((resolve, reject) => {
      objectUrl = URL.createObjectURL(file);
      const image = new Image();
      image.onload = () => resolve(image);
      image.onerror = () => reject(new Error('png decode failed'));
      image.src = objectUrl;
    });

    const width = bitmap.naturalWidth || bitmap.width;
    const height = bitmap.naturalHeight || bitmap.height;
    if (!width || !height) return file;

    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    ctx.drawImage(bitmap, 0, 0);

    // Read the alpha channel before deciding to rewrite anything. Every fourth byte is alpha;
    // one pixel below 255 is enough, and the scan stops there rather than reading the rest.
    const pixels = ctx.getImageData(0, 0, width, height).data;
    let hasTransparency = false;
    for (let i = 3; i < pixels.length; i += 4) {
      if (pixels[i] !== 255) { hasTransparency = true; break; }
    }
    if (!hasTransparency) return file;

    // destination-over paints the white UNDER what is already drawn, so semi-transparent
    // pixels blend with white instead of being replaced by it. A soft logo edge stays soft;
    // filling first and redrawing would keep the same result for hard edges but this way the
    // anti-aliased ones do not gain a halo.
    ctx.globalCompositeOperation = 'destination-over';
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, width, height);
    ctx.globalCompositeOperation = 'source-over';

    const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
    if (!blob) return file;
    return new File([blob], file.name || 'image.png', {
      type: 'image/png',
      lastModified: file.lastModified || Date.now()
    });
  } catch (error) {
    console.error('Flattening the PNG background to white failed; uploading it unchanged:', error);
    return file;
  } finally {
    if (objectUrl) URL.revokeObjectURL(objectUrl);
  }
};
