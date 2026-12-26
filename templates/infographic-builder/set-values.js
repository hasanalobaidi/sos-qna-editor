import { applyBuilderFooterShadow } from './apply-builder-footer-shadow.js';
import { renderBuilderParts } from './render-builder-parts.js';
import { setBuilderSecondLogo } from './set-builder-second-logo.js';
import { setBackground } from './set-background.js';
import { applyBuilderFooterColor } from './apply-builder-footer-color.js';
import { setBuilderExtraLogos } from './set-builder-extra-logos.js'; // v3.11.49
import { fitBuilderLogos } from './fit-builder-logos.js'; // v3.11.49
import { setBuilderLogoSeparator } from './set-builder-logo-separator.js'; // v3.11.65

// window.QNA.setAll — keeps every value the editor sends and redraws.
export function setValues(data = {}) {
  window.__builderValues = { ...(window.__builderValues || {}), ...data };
  const values = window.__builderValues;
  applyBuilderFooterShadow(values);
  if (data.ministryLogo !== undefined) setBuilderSecondLogo(data.ministryLogo);
  if (data.extraLogos !== undefined) setBuilderExtraLogos(data.extraLogos); // v3.11.49: logos 3, 4, …
  if (data.ministryLogo !== undefined || data.extraLogos !== undefined) {
    setBuilderLogoSeparator(); // v3.11.65: line between QNA and the other logos
    window.__builderLogos = fitBuilderLogos(); // v3.11.49: one centred group that fits
  }
  if (data.backgroundImage !== undefined || data.backgroundId !== undefined) {
    setBackground(values.backgroundImage, { id: values.backgroundId });
  }
  // v3.10.99: «⚙️ خيارات» position / size, once the boxes of the chosen parts exist.
  window.__builderRendering = renderBuilderParts(values).then((r) => { window.applyInfographicTextBoxLayout?.(values); return r; })
    .then(async (r) => { await applyBuilderFooterColor(window.__builderValues || values); return r; }); // v3.11.24: QNA footer colour
  return window.__builderRendering;
}
