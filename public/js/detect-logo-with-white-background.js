// Detects whether an image is a logo with a white (or transparent) background.
window.QNA = window.QNA || {};

window.QNA.detectLogoWithWhiteBackground = async function detectLogoWithWhiteBackground(imageSource) {
  if (!imageSource) return false;

  try {
    let img;
    if (typeof imageSource === 'string') {
      img = new Image();
      img.crossOrigin = 'Anonymous';
      await new Promise((resolve, reject) => {
        img.onload = () => resolve();
        img.onerror = () => reject(new Error('Image failed to load'));
        img.src = imageSource;
      });
    } else if ((typeof HTMLImageElement !== 'undefined' && imageSource instanceof HTMLImageElement) || (imageSource && imageSource.tagName === 'IMG')) {
      if (imageSource.naturalWidth > 0) {
        img = imageSource;
      } else {
        await new Promise((resolve, reject) => {
          imageSource.addEventListener('load', () => resolve(), { once: true });
          imageSource.addEventListener('error', () => reject(new Error('Image element failed to load')), { once: true });
        });
        img = imageSource;
      }
    } else if ((typeof HTMLCanvasElement !== 'undefined' && imageSource instanceof HTMLCanvasElement) || (imageSource && typeof imageSource.getContext === 'function')) {
      img = imageSource;
    } else {
      return false;
    }

    const width = img.naturalWidth || img.width;
    const height = img.naturalHeight || img.height;
    if (!width || !height) return false;

    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) return false;

    ctx.drawImage(img, 0, 0);

    // 1. Sample border pixels along all 4 edges
    const samplesPerEdge = 20;
    const inset = Math.max(1, Math.min(20, Math.floor(Math.min(width, height) / 20)));
    const borderPoints = [];

    for (let i = 1; i <= samplesPerEdge; i++) {
      const x = Math.round((i * (width - 1)) / (samplesPerEdge + 1));
      const y = Math.round((i * (height - 1)) / (samplesPerEdge + 1));
      borderPoints.push(
        [x, inset],
        [x, height - 1 - inset],
        [inset, y],
        [width - 1 - inset, y]
      );
    }

    let whiteBorderCount = 0;
    for (let i = 0; i < borderPoints.length; i++) {
      const [pxX, pxY] = borderPoints[i];
      const pixel = ctx.getImageData(pxX, pxY, 1, 1).data;
      const r = pixel[0];
      const g = pixel[1];
      const b = pixel[2];
      const a = pixel[3];
      // Transparent or bright white border pixel
      if (a < 20 || (r > 235 && g > 235 && b > 235)) {
        whiteBorderCount++;
      }
    }

    const isWhiteBorder = (whiteBorderCount / borderPoints.length) > 0.85;
    if (!isWhiteBorder) return false;

    // 2. Scan inner center area (inner 80% width & height) for non-white logo content
    const sampleWidth = Math.floor(width * 0.8);
    const sampleHeight = Math.floor(height * 0.8);
    const startX = Math.floor(width * 0.1);
    const startY = Math.floor(height * 0.1);

    const centerData = ctx.getImageData(startX, startY, sampleWidth, sampleHeight).data;
    let hasLogoContent = false;
    for (let i = 0; i < centerData.length; i += 40) {
      const r = centerData[i];
      const g = centerData[i + 1];
      const b = centerData[i + 2];
      const a = centerData[i + 3];
      if (a > 50 && (r < 220 || g < 220 || b < 220)) {
        hasLogoContent = true;
        break;
      }
    }

    return hasLogoContent;
  } catch (err) {
    console.warn('detectLogoWithWhiteBackground error:', err);
    return false;
  }
};
