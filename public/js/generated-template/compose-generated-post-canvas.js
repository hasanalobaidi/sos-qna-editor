import { balanceDohaForumHeadlineGaps } from '../doha-forum/balance-doha-forum-headline-gaps.js?v=20261205_v314103';
import { renderLayersToCanvas } from '../image-editor/render-layers-to-canvas.js';
import { resolveAnchoredMarkLayers } from './resolve-anchored-mark-layers.js';
import { applyAnchorFirstLineIndent } from './apply-anchor-first-line-indent.js';
import { shrinkTextFieldsToBox } from './shrink-text-fields-to-box.js';
import { reserveAnchorEndMarkRoom } from './reserve-anchor-end-mark-room.js';
import { splitPostDateParts } from './split-post-date-parts.js';
import { adjustUnTemplateLayers } from '../un-group/adjust-un-template-layers.js?v=20261209_v314146';
import { loadLayerImage } from '../image-editor/load-layer-image.js';
import { resolveUnStatementBadgeImages } from '../un-group/resolve-un-statement-badge-images.js';
import { centerReferenceTextBoxes } from './center-reference-text-boxes.js';
import { resolveImageToggleLayers } from './resolve-image-toggle-layers.js';
import { alignReferenceTextBaselines } from './align-reference-text-baselines.js';
import { normalizeStatementPhotoValues } from './normalize-statement-photo-values.js';
import { applyAmirXTextLayout } from '../amir-x/apply-amir-x-text-layout.js?v=20261016_amir_x_ltr_3';
import { fitUnStatementPortraitNamePlate } from '../un-group/fit-un-statement-portrait-name-plate.js';
import { applyGeneratedPhotoControls } from './apply-generated-photo-controls.js';
import { applyFieldVerticalOffset } from './apply-field-vertical-offset.js';
import { applyFieldFontSize } from './apply-field-font-size.js';
import { applyFieldVisibility } from './apply-field-visibility.js';
import { applyFieldHorizontalOffset } from './apply-field-horizontal-offset.js';
import { applyBuilderProtectionBounds } from './apply-builder-protection-bounds.js';
import { fitUnStatementLandscapeNamePlate } from '../un-group/fit-un-statement-landscape-name-plate.js';
import { resolveStatementsBadgeImages } from './resolve-statements-badge-images.js';
import { resolveTemplateBehaviourMeta } from './resolve-template-behaviour-meta.js'; // v3.14.95 Doha Forum
import { getDohaForumPreviewDefaults } from '../doha-forum/get-doha-forum-preview-defaults.js'; // v3.14.95
import { resolveDohaForumStatementPhoto } from '../doha-forum/resolve-doha-forum-statement-photo.js?v=20261207_v314124'; // v3.14.96
import { addHeadlineSideLine } from './add-headline-side-line.js'; // v3.14.95 Doha Forum side line
import { applyTextOnlyTemplateValues } from '../qnd-2026/apply-text-only-template-values.js'; // QND 2026 text-only post
import { removeTextOnlyImageSlot } from '../qnd-2026/remove-text-only-image-slot.js'; // QND 2026
import { applyQndT2Tab } from '../qnd-2026/apply-qnd-t2-tab.js?v=20261208_v314134'; // v3.14.128 QND T2 tab of the design (v3.14.129 news: hugs its text)
import { applyQndLayerOverrides } from '../qnd-2026/apply-qnd-layer-overrides.js?v=20261207_v314125'; // v3.14.120 QND statements: design boxes
import { applyQndNamePlateInset } from '../qnd-2026/apply-qnd-name-plate-inset.js?v=20261207_v314125';
import { fitWebsiteFrameToImage } from '../qnd-2026/fit-website-frame-to-image.js?v=20261220_v314202'; // v3.14.160 QND «قوالب الموقع»: frame takes the photo's shape
import { removeWebsiteLogoBackground } from '../website-templates/remove-website-logo-background.js?v=20261226_v314272'; // «قوالب الموقع» logo mode: no white box
import { resolveWebsiteSidesLayout } from '../website-templates/resolve-website-sides-layout.js'; // v3.14.269 website calls + flags: right to left in every language
import { fitQndNameInPlate } from '../qnd-2026/fit-qnd-name-in-plate.js?v=20261207_v314125'; // v3.14.125 long names inside the pill // v3.14.120 QND portrait name pill

// Draws a post made on a GENERATED template: the flattened background, then the editable
// layers with this editor's words and pictures in them.
//
// **One function serves both the live preview and the exported PNG.** That is the whole design
// of generated templates. Every built-in template expresses its layout twice — once as HTML and
// CSS for the preview, once as canvas drawing for the export — and every export bug this
// project has had came from those two copies disagreeing: text dropped (v2.40), text
// mispositioned (v2.72.3), corners the wrong shape (v2.76.1), text behind images (v2.66). A
// generated template cannot have that bug, because there is nothing to disagree with.
//
// It also cannot disagree with the DESIGN, since these are the design's own layers rendered by
// the compositor that drew them in Design Studio. The template stores what was drawn; only the
// content is swapped.
//
// Values are keyed by the field NAMES the admin chose, which are the labels the editor sees.
// An absent value leaves the layer empty rather than falling back to the design's sample: a
// blank headline must look blank, or an editor cannot tell they have not filled it in.
export async function composeGeneratedPostCanvas(meta, values = {}, options = {}) {
  // A field whose show/hide checkbox is off renders as if it were empty — before anything else,
  // so it wins over the preview's sample wording in the preview and in the export alike.
  // v3.14.95 — Doha Forum statement templates are laid out by the UN statement code (meta.behavesAs).
  const behavesAsOther = Boolean(meta && meta.behavesAs && meta.behavesAs !== meta.name);
  meta = resolveTemplateBehaviourMeta(meta);
  values = applyTextOnlyTemplateValues(meta, applyFieldVisibility(meta, normalizeStatementPhotoValues(meta, values))); // QND text-only: logo-mode layout, no picture
  const source = meta.source || {};
  // v3.14.96 — Doha Forum «تصريح / حوار»: an empty photo (or the UN sample the preview puts in) becomes the grey sample.
  // v3.14.124: + the UN «تصريح / حوار» themselves (UN templates follow the Doha Forum rules, Hasan 2026-12-07).
  if (/^un-(df|qnd)-/.test(String(meta.templateDir || '')) || /^un-statement-(portrait|landscape)$/.test(String(meta.name || ''))) { // + QND 2026
    values = { ...values };
    (source.layers || []).filter(l => l.templateRole === 'image-slot' && l.fieldName)
      .forEach(l => { values[l.fieldName] = resolveDohaForumStatementPhoto(meta, values[l.fieldName]); });
    if (values.image != null) values.image = resolveDohaForumStatementPhoto(meta, values.image);
  }

  // Per-language overrides, applied on top of the Arabic base. Arabic IS the base, so it has no
  // override block and needs none. A language that was never prepared falls back to the base
  // layout rather than failing — a post in a language nobody laid out is still a post.
  const currentLang = String(options.lang || values.lang || values.contentLang || (typeof window !== 'undefined' && window.QNA && (typeof window.QNA.getContentLanguage === 'function' ? window.QNA.getContentLanguage() : window.QNA.contentLang)) || 'ar').toLowerCase();
  const isLtr = typeof window !== 'undefined' && window.QNA && typeof window.QNA.isLtrContent === 'function'
    ? window.QNA.isLtrContent(currentLang)
    : ['en', 'fr', 'de', 'es', 'ru'].includes(currentLang);
  const languages = meta.languages || {};
  const layout = resolveWebsiteSidesLayout(meta, languages[currentLang] || (isLtr ? (languages.en || languages.ltr) : null) || null, values);
  const scale = ((meta.canvas && meta.canvas.width) || 1080) / (source.workspaceWidth || 800);
  // Overrides are stored in CANVAS units, like `fields`, while layers are in WORKSPACE units.
  // Dividing here rather than storing twice keeps one number as the truth.
  const toWorkspace = value => (value == null ? null : value / scale);

  // Whether this design splits the date into a weekday box and a date box. Decided once, from
  // the template's own layers, rather than guessed per layer.
  const splitsDate = (source.layers || []).some(
    l => l.templateRole === 'date-field' && l.fieldName === 'day');

  const layers = (source.layers || []).map(layer => {
    const value = values[layer.fieldName];
    let placed = layer;

    if (layout) {
      const override = layer.templateRole === 'fixed-element'
        ? (layout.fixedElements || {})[layer.id]
        : (layout.fields || {})[layer.templateRole === 'date-field' ? (layer.fieldName || 'date') : layer.fieldName];
      if (override) {
        const left = toWorkspace(override.left);
        const top = toWorkspace(override.top);
        placed = {
          ...layer,
          ...(left == null ? {} : { x: left }),
          ...(top == null ? {} : { y: top }),
          ...(override.width != null ? { width: toWorkspace(override.width), boxWidth: toWorkspace(override.width) } : {}),
          ...(override.height != null ? { height: toWorkspace(override.height), maxHeight: toWorkspace(override.height) } : {}),
          ...(override.direction ? { direction: override.direction } : {}),
          ...(override.align ? { align: override.align } : {}),
          ...(override.fontSize ? { fontSize: override.fontSize / scale } : {}),
          ...(override.fontFamily ? { fontFamily: override.fontFamily } : {}),
          ...(override.color ? { color: override.color } : {}),
          ...(override.src ? { src: override.src } : {}),
          ...(override.flipX !== undefined ? { flipX: override.flipX } : {}),
          ...(override.flipY !== undefined ? { flipY: override.flipY } : {}),
          ...(override.referenceFirstBaseline !== undefined ? { referenceFirstBaseline: override.referenceFirstBaseline } : (isLtr && meta.name === 'statements-post' ? { referenceFirstBaseline: null } : {})),
          ...(override.referenceVerticalAlign !== undefined ? { referenceVerticalAlign: override.referenceVerticalAlign } : (isLtr && meta.name === 'statements-post' ? { referenceVerticalAlign: null } : {}))
        };
      }
    }

    if (placed.templateRole === 'image-slot') {
      return { ...placed, src: value || placed.src || '' };
    }
    if (placed.templateRole === 'date-field') {
      // A date layer that names a field gets that field's value; otherwise it gets the post's
      // date, as every date layer did before. The «في حوار/تصريح لـ قنا» design splits the
      // footer into a weekday box and a date box either side of a separator painted into the
      // background, and without this both boxes rendered the same string.
      const key = placed.fieldName || 'date';
      const own = values[key];
      if (key !== 'date' && own != null && own !== '') return { ...placed, text: String(own) };
      // The post's date is ONE string - "الأربعاء 1 سبتمبر 2026". A design that prints the
      // weekday and the date in two boxes either side of a separator needs it in two pieces.
      //
      // Split ONLY when this design actually has a 'day' box. A template with a single date
      // layer must keep showing the whole string, so splitting unconditionally would silently
      // strip the weekday off every other generated template's date.
      if (!splitsDate) return { ...placed, text: values.date || '' };
      const parts = splitPostDateParts(values.date);
      let text = (key === 'day' ? parts.day : parts.date) || '';
      if (isLtr && key === 'day' && text && (currentLang === 'en' || !currentLang) && !text.endsWith(',')) {
        text = text + ',';
      }
      return { ...placed, text };
    }
    // A fixed element keeps whatever it was drawn with — it is the QNA mark itself, not a
    // placeholder an editor fills in, and no value is ever keyed to it.
    if (placed.templateRole === 'fixed-element') return placed;
    return { ...placed, text: value == null ? '' : String(value) };
  });

  // For LTR designs with split date (day in maroon, date in black), flow the date right after the day
  if (isLtr && splitsDate) {
    const dayLayer = layers.find(l => l.templateRole === 'date-field' && l.fieldName === 'day');
    const dateLayer = layers.find(l => l.templateRole === 'date-field' && (l.fieldName === 'date' || !l.fieldName));
    if (dayLayer && dateLayer && dayLayer.text) {
      const measureCtx = document.createElement('canvas').getContext('2d');
      measureCtx.font = `${dayLayer.fontSize * scale}px "${dayLayer.fontFamily || 'DINNextArabic-Regular'}", sans-serif`;
      const dayMetrics = measureCtx.measureText(dayLayer.text);
      const spaceMetrics = measureCtx.measureText(' ');
      const gapWorkspace = (dayMetrics.width + spaceMetrics.width) / scale;
      dateLayer.x = dayLayer.x + gapWorkspace;
    }
  }

  // Force the faces this post needs to LOAD before anything is drawn.
  //
  // `document.fonts.ready` — which the compositor awaits — only waits for loads already in
  // flight. A face nothing has used yet has not started loading, and an @font-face declared in
  // CSS is used by nothing on a page whose only content is a canvas. So the FIRST render fell
  // back to a system face while every later one used DIN: 9,703 glyph pixels and 13px of height
  // apart, on identical input. It looked like a rasteriser quirk and was a missing font.
  //
  // For UN and dynamic templates, resolve the image's true aspect ratio before adjusting layers
  const firstSlot = (source.layers || []).find(l => l.templateRole === 'image-slot');
  const imageSrc = values.image || (firstSlot && (values[firstSlot.fieldName] || firstSlot.src));
  if (imageSrc && (!values.imageAspectRatio || !values.imageWidth || !values.imageHeight || values.secondary || (meta && meta.autoFitFrame))) { // v3.14.160: website templates always measure the photo itself
    try {
      const loadedImg = await loadLayerImage({ src: imageSrc, type: 'image' });
      if (loadedImg) {
        const nw = loadedImg.naturalWidth || loadedImg.width;
        const nh = loadedImg.naturalHeight || loadedImg.height;
        if (nw > 0 && nh > 0) {
          values.imageWidth = nw;
          values.imageHeight = nh;
          values.imageAspectRatio = nh / nw;
        }
      }
    } catch (_) {}
  }

  // Local fix (Hasan 2026-12-06: «the export / save should match the same as the post preview») — the UN / Doha layout
  // below MEASURES text (the التمهيدي box width, the main text) with canvas measureText. On the server export page nothing
  // had loaded DIN yet, so the box was measured with a fallback face: narrower box, smaller التمهيدي text than the
  // preview. Load the template's faces (Arabic + Latin + digits) BEFORE the layout is measured.
  await Promise.all([...new Set(['DINNextArabic-Regular', ...(source.layers || []).filter(l => l && l.type === 'text' && l.fontFamily).map(l => l.fontFamily)])]
    .map(family => (typeof document !== 'undefined' && document.fonts && typeof document.fonts.load === 'function'
      ? document.fonts.load(`40px "${family}"`, 'التمهيدي منتدى الدوحة Aa 2026').catch(() => null) : null)));
  // «مساحة الصورة» and the two photo-move sliders, for templates that opt in (51 statement).
  const valuesWithLang = { ...(behavesAsOther && !values.secondary ? getDohaForumPreviewDefaults(values, isLtr) : values), lang: currentLang, contentLang: currentLang, isLtr };
  const adjustedLayers = await removeWebsiteLogoBackground(meta, fitWebsiteFrameToImage(meta, removeTextOnlyImageSlot(meta, resolveImageToggleLayers(meta, resolveStatementsBadgeImages(meta, resolveUnStatementBadgeImages(meta, applyQndT2Tab(meta, applyQndLayerOverrides(meta, adjustUnTemplateLayers(meta, applyGeneratedPhotoControls(meta, layers, valuesWithLang), valuesWithLang, scale), isLtr), valuesWithLang)), isLtr, scale))), values), values); // v3.14.125 QND LTR boxes; v3.14.160 website frame fit (no-op elsewhere)

  await Promise.all(adjustedLayers
    .filter(layer => layer.type === 'text' && layer.fontFamily)
    .map(layer => document.fonts
      .load(`${layer.fontSize || 40}px "${layer.fontFamily}"`, layer.text || '')
      .catch(() => null)));

  // The UN portrait name plate must be measured after DIN loads, or its first preview and
  // subsequent export can differ because canvas measured two different fallback/font faces.
  const namePlateLayers = fitQndNameInPlate(meta, applyQndNamePlateInset(meta, fitUnStatementLandscapeNamePlate(meta, fitUnStatementPortraitNamePlate(meta, adjustedLayers))));

  // Room on line one for anything anchored to the START of a field, BEFORE the shrink: the
  // indent changes where the first line breaks and so how many lines the field needs.
  // «حجم خط نص التصريح» sets the size the text starts from; the shrink below still fits it to its box.
  const boundedLayers = applyBuilderProtectionBounds(meta, namePlateLayers, values, scale);
  const indented = applyAnchorFirstLineIndent(applyAmirXTextLayout(meta, applyFieldFontSize(meta, boundedLayers, values, scale), valuesWithLang));

  // Then fit each field to the box the design drew for it. Without this the compositor draws
  // every field at its design size, which is right for a design and wrong for a template - a
  // two-sentence quote ran off the bottom of the canvas.
  // v3.14.03: room for a CLOSING mark that opts in with anchor.protectEnd (statements-landscape-post).
  const fitted = reserveAnchorEndMarkRoom(shrinkTextFieldsToBox(indented, scale), scale);

  // Decoration anchored to a text field - a quotation mark that opens and closes the quote -
  // is placed only NOW, because where it goes depends on how the text actually wrapped. It has
  // to be after the font load above: a mark positioned against fallback-font measurements would
  // sit wrong on the first render and right on every later one, which is the hardest kind of
  // bug to be told about. A design with no anchors gets the same array back untouched.
  // The vertical-offset slider moves a field WITH its anchored marks, so it runs last.
  const placedLayers = applyFieldHorizontalOffset(
    meta,
    applyFieldVerticalOffset(meta, resolveAnchoredMarkLayers(alignReferenceTextBaselines(centerReferenceTextBoxes(fitted, scale), scale), scale), values, scale),
    values,
    scale
  );

  const background = options.backgroundImage || await new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    // A missing background is fatal and must SAY so. Rendering the layers onto white would
    // produce a post that looks nearly right and is missing the artwork.
    img.onerror = () => reject(new Error(`Template background could not be loaded: ${img.src}`));
    // A language may carry its own artwork — the mechanism the six older built-in templates
    // use, where the layout was redrawn rather than mirrored. Absent, the Arabic background
    // serves, which is the common case once the logo and footer are elements that can move.
    // v3.14.272: a logo on the website general post is shown without the QNA logo (websiteLogoOnly: remove-website-logo-background.js)
    const logoFile = adjustedLayers.some(l => l && l.websiteLogoOnly) ? meta.logoModeBackground : '';
    const file = logoFile || (layout && layout.background) || meta.background || 'background.png'; // v3.14.141: no separate QND logo-mode artwork
    // v3.14.144: meta.assetVersion (QND) → ?v= key, so a changed background is not served from the browser cache.
    const assetKey = meta.assetVersion ? `?v=${encodeURIComponent(meta.assetVersion)}` : '';
    img.src = options.backgroundUrl
      || `/sos-qna-editor/templates/${encodeURIComponent(meta.templateDir || meta.name)}/${file}${assetKey}`;
  });

  // Awaited: the compositor resolves its fonts first and returns the canvas through a promise.
  const canvas = await renderLayersToCanvas({
    layers: addHeadlineSideLine(meta, balanceDohaForumHeadlineGaps(meta, placedLayers, scale), scale, isLtr), // v3.14.100 upper gap ≤ lower gap (Doha Forum) // v3.14.95 — no-op unless meta.headlineSideLine
    width: (meta.canvas && meta.canvas.width) || 1080,
    height: (meta.canvas && meta.canvas.height) || 1350,
    // The layers are stored as they were DRAWN, so the scale must come from the workspace they
    // were drawn against — never from the canvas, and never pre-applied to the coordinates.
    workspaceWidth: source.workspaceWidth || 800,
    backgroundImage: background
  });

  // What each text field was ACTUALLY drawn at, in canvas px, after the fit-to-box shrink. The
  // editor's font-size slider shows this beside the size the editor chose, so a statement that
  // had to be shrunk says so instead of reading 62px while the post shows 50px.
  // v3.14.98 — Where the photo frame is (canvas px) and whether it still shows the grey sample photo, so the preview
  // can lay the «upload a photo» note over it (render-upload-photo-hint.js). Not drawn on the canvas.
  const slotLayer = placedLayers.find(layer => layer && layer.templateRole === 'image-slot');
  canvas.qnaImageSlot = slotLayer ? {
    x: slotLayer.x * scale, y: slotLayer.y * scale,
    width: (slotLayer.width || 0) * scale, height: (slotLayer.height || 0) * scale,
    empty: /new-post-template-photo-placeholder\.png/.test(String(slotLayer.src || ''))
  } : null;
  canvas.qnaFittedFieldSizes = Object.fromEntries(placedLayers
    .filter(layer => layer && layer.type === 'text' && layer.fieldName)
    .map(layer => [layer.fieldName, Math.round((layer.fontSize || 0) * scale * 10) / 10]));
  return canvas;
}
