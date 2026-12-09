// v3.14.128 — QND 2026 T2 «التمهيدي» exactly as Hasan's InDesign files (Hasan, 2026-12-08: «the t2 / subtitle التمهيدي
// looks different, we need it exactly like the source files … the image and its frame above the t2 background»).
// The design's T2 is a TAB, not the UN pill: square top corners, bottom corners rounded, no shadow, centred on the
// content area. On a photo post it starts meta.t2Tab.hidden px under the photo's lower edge — the photo and its frame
// are drawn over it (the QND metas list the tab before the photo) — and shows meta.t2Tab.visible px below it; the
// shared UN layout already reserved that height (adjust-un-template-layers.js, meta.t2Tab). Logo mode: a full tab at
// the layout's T2 top (meta.t2Tab.logo); text-only «شعار QND»: a tab that hugs its text (meta.t2Tab.textOnly).
// The text is DIN Next Regular at the design size when «حجم خط التمهيدي» is at its default (45), scaled with it,
// shrunk only when it is wider than the design's text frame, and centred in the part of the tab that shows.
// Runs right after the UN layout (compose-generated-post-canvas.js); templates without meta.t2Tab are untouched.
export function applyQndT2Tab(meta, layers, values = {}) {
  const tab = meta && meta.t2Tab;
  if (!tab || !Array.isArray(layers)) return layers;
  const bg = layers.find(layer => layer && String(layer.id || '').endsWith('badge-bg'));
  const label = layers.find(layer => layer && layer.fieldName === 'badge');
  if (!bg || !label) return layers; // T2 hidden (Amir option) or no T2 in this mode
  const photo = layers.find(layer => layer && layer.templateRole === 'image-slot');
  const withPhoto = Boolean(photo && !photo.isUnLogoSlot && !(meta.textOnly && meta.textOnly.t2Top > 0));
  const spec = withPhoto ? tab : (meta.textOnly ? tab.textOnly : tab.logo);
  const centerX = (meta.contentArea && Number(meta.contentArea.centerX)) || 540;

  // Letter size: the design size at the default slider value, following the slider from there.
  // Tracking (InDesign / 1000 em; design -25, «شعار QND» 0): Chrome's canvas does not space joined Arabic letters, so an
  // Arabic T2 gets the same overall narrowing as a smaller size (2 × tracking ≈ the average Arabic advance of ½ em);
  // Latin letters take the real tracking.
  const text = String(label.text || '').trim();
  const tracking = Number(spec.tracking) || 0;
  const arabic = /[\u0600-\u06FF]/.test(text);
  const spacing = arabic ? 0 : tracking;
  const slider = parseFloat(values.t2Size);
  // v3.14.134 (review): floor 16, not 24 — «حجم خط التمهيدي» 20–24 gave the same size (Hydrogen review, verified).
  const minSize = 16;
  let fontSize = Math.max(minSize, Number(spec.fontSize) * (arabic ? 1 + 2 * tracking : 1) * ((slider > 0 ? slider : 45) / 45));
  let textWidth = 0;
  if (typeof document !== 'undefined' && text) {
    const ctx = document.createElement('canvas').getContext('2d');
    const measure = size => {
      ctx.font = `${size}px "DINNextArabic-Regular"`; // the face the T2 is drawn with (below), v3.14.134
      if ('letterSpacing' in ctx) ctx.letterSpacing = `${spacing * size}px`;
      return ctx.measureText(text).width;
    };
    textWidth = measure(fontSize);
    while (textWidth > spec.textWidth && fontSize > minSize) { fontSize = Math.max(minSize, fontSize - 0.5); textWidth = measure(fontSize); }
  }

  // v3.14.129: meta.t2Tab.hugPadding (news post, Hasan) → the tab hugs its text, at most the design's width.
  const hug = Number(tab.hugPadding) > 0 && !spec.maxWidth && textWidth > 0;
  const width = spec.maxWidth ? Math.min(spec.maxWidth, Math.max(textWidth + spec.padding * 2, 200))
    : (hug ? Math.min(spec.width, Math.max(textWidth + tab.hugPadding * 2, 200)) : spec.width);
  // Under the photo the design hides 44.5 px of the tab; here it is tucked only under the frame's own (opaque) border:
  // the same picture, and a transparent or not-filling photo can never show the hidden part of the tab through it
  // (a frame with a picture paints no background behind it). Carbon final review, v3.14.128.
  const tuck = withPhoto ? Math.min(tab.hidden, Math.max(1, Number(photo.borderWidth) || 0)) : 0;
  const top = withPhoto ? Number(photo.y) + Number(photo.height) - tuck : Number(bg.y);
  const height = withPhoto ? tuck + tab.visible : spec.height;
  const showTop = withPhoto ? Number(photo.y) + Number(photo.height) : top; // the part of the tab that shows
  const showHeight = withPhoto ? tab.visible : height;
  const radiusPercent = Math.min(50, (spec.radius / height) * 100); // shape radii are % of the shorter side (the shared helper caps at half the height)
  const left = centerX - width / 2;
  const labelWidth = Math.min(width, spec.textWidth);
  const offset = (parseFloat(values.t2YOffset) || 0) + (Number(meta.t2TextShift) || 0) + (Number(spec.textShift) || 0); // textShift: letters where the design puts them

  // The UN logo-mode dotted line above the T2 is not in any QND design.
  return layers.filter(layer => !(layer && layer.id === 'un-t2-dotted-line')).map(layer => {
    if (layer === bg) {
      return {
        ...layer, x: left, y: top, width, height,
        borderRadius: radiusPercent, cornerRadii: { tl: 0, tr: 0, br: radiusPercent, bl: radiusPercent },
        shadowBlur: 0, shadowOpacity: 0, shadowY: 0, strokeWidth: 0
      };
    }
    if (layer === label) {
      return {
        ...layer,
        x: centerX - labelWidth / 2, width: labelWidth, boxWidth: labelWidth,
        y: showTop + Math.round((showHeight - fontSize) / 2) - Math.round(6 * fontSize / 44) + offset,
        height: Math.round(fontSize * 1.3), maxHeight: Math.round(fontSize * 1.3),
        fontSize, fontFamily: 'DINNextArabic-Regular', align: 'center', letterSpacing: spacing * fontSize
      };
    }
    return layer;
  });
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.applyQndT2Tab = applyQndT2Tab;
}
