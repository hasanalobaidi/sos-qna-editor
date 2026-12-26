/**
 * Computes exact layout geometry (x, width, height, asset dimensions) for UN statement badge layers.
 * Supports both portrait and landscape UN statement templates in LTR (Speaking vs Exclusive Interview)
 * and RTL (Tasreeh vs Hewar), ensuring font-size parity by adapting layer width to asset aspect ratio.
 *
 * @param {string} templateName - 'un-statement-portrait' or 'un-statement-landscape'
 * @param {string} badgeText - The text content of the badge
 * @param {boolean} isLtr - Whether LTR mode is active
 * @param {Object} [layer={}] - The incoming badge layer
 * @returns {{ x: number, width: number, height: number, originalWidth: number, originalHeight: number }}
 */
export function computeUnStatementBadgeLayout(templateName, badgeText, isLtr, layer = {}) {
  const text = String(badgeText || '').trim();
  const isInterview = isLtr && (text.toLowerCase().includes('interview') || text.includes('حوار'));
  
  const height = layer.height || (templateName === 'un-statement-portrait' ? 54.671 : 54.670715);
  const assetHeight = 71;

  if (isInterview) {
    const originalWidth = 440;
    const width = height * (originalWidth / assetHeight); // ~338.806px
    const x = templateName === 'un-statement-portrait'
      ? 53.367013
      : (1080 - width) / 2; // centered horizontally on 1080 canvas (~370.597px)

    return {
      x,
      width,
      height,
      originalWidth,
      originalHeight: assetHeight
    };
  }

  // Standard 340x71 badge ("Speaking to QNA", "في تصريح خاص لـ 'قنا'", "في حوار خاص مع 'قنا':")
  const originalWidth = 340;
  const width = templateName === 'un-statement-portrait' ? 261.804789 : 261.803424;
  let x;
  if (templateName === 'un-statement-portrait') {
    x = isLtr ? 53.367013 : (layer.x != null ? layer.x : 764.827711);
  } else {
    x = isLtr ? 411.9045 : (layer.x != null ? layer.x : 411.9045);
  }

  return {
    x,
    width,
    height,
    originalWidth,
    originalHeight: assetHeight
  };
}
