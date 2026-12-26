// The template's web fonts (DINNextArabic-*) are declared with @font-face inside
// the preview iframe, so they are only registered in the iframe document. The
// browser snapshot libs that rely on the parent document — html2canvas draws on
// a parent <canvas>, snapDOM / html-to-image scan parent stylesheets for fonts —
// fall back to a system font and the export looks wrong. This copies the iframe's
// @font-face rules into the parent document (once) and waits for them to load, so
// those methods have the real fonts available. The @font-face src URLs are
// absolute (/sos-qna-editor/fonts/...), so they resolve identically in the parent document.
async function ensureExportFonts() {
  const frame = document.getElementById('previewFrame');
  const doc = frame && (frame.contentDocument || (frame.contentWindow && frame.contentWindow.document));
  if (!doc || !document.fonts) return;

  const faces = [];
  for (const sheet of Array.from(doc.styleSheets)) {
    let rules;
    try { rules = sheet.cssRules; } catch (_) { continue; } // cross-origin sheet — skip
    for (const rule of Array.from(rules || [])) {
      if (rule.type === CSSRule.FONT_FACE_RULE) faces.push(rule.cssText);
    }
  }
  if (!faces.length) return;

  const css = faces.join('\n');
  let styleEl = document.getElementById('qna-export-fonts');
  if (!styleEl) {
    styleEl = document.createElement('style');
    styleEl.id = 'qna-export-fonts';
    document.head.appendChild(styleEl);
  }
  if (styleEl.textContent !== css) styleEl.textContent = css;

  const families = faces
    .map(text => (text.match(/font-family:\s*['"]?([^;'"]+)/i) || [])[1])
    .filter(Boolean);
  try {
    await Promise.all(families.map(f => document.fonts.load(`16px '${f}'`)));
    await document.fonts.ready;
  } catch (_) { /* best-effort: fall back to whatever loaded */ }
}
