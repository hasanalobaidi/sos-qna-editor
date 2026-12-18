import { applyBuilderFooterShadow } from './apply-builder-footer-shadow.js';
import { setBackground } from './set-background.js';
import { applyBuilderFooterColor } from './apply-builder-footer-color.js';

// v3.11.24 — window.QNA.setBackground of the builder: the background as before, then the QNA footer colour
// is checked again («تلقائي» follows the new background). ready() waits for it (window.__builderFooter).
export function setBuilderBackgroundAndFooter(url, bgObj = null) {
  setBackground(url, bgObj);
  applyBuilderFooterShadow(window.__builderValues || {}, bgObj, url);
  window.__builderFooter = applyBuilderFooterColor(window.__builderValues || {});
  return window.__builderFooter;
}
