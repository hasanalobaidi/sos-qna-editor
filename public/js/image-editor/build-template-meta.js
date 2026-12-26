import { getMirroredInsetPosition } from './get-mirrored-inset-position.js';

// Turns a converted design into the `meta.json` a post template is made of.
//
// This is the whole conversion, in data form. A post template is NOT code — the editor
// fetches /templates/<id>/meta.json and drives itself from it, which the `post` template
// proves by having no per-template JavaScript at all. So conversion emits data and never
// generates a line of JS.
//
// Coordinates come out of the design in WORKSPACE units and must be multiplied into canvas
// units — the workspace is a small on-screen stage (480x600 for the 4:5 preset) while the
// export is 1080x1350. render-layers-to-canvas.js scales every layer by
// `canvas.width / state.workspaceWidth` as it draws, and this uses the identical factor, so
// a field lands on exactly the pixels the design's own export painted. Copying the raw
// numbers instead put every box in the top-left 44% of the post.
//
// This is NOT the scaling the plan rules out. That one is re-laying out a design authored at
// another size, which moves boxes by a rounding error at every step; the converter still
// refuses that, and requires the design's export size to already be the template canvas. This
// is the same unit conversion the renderer itself performs, so it cannot disagree with it.
//
// Percentages are NOT scaled: feather, crop, gradient strength and filters are all 0-100 in
// both the preview and the export.
//
// Font sizing: each field carries default / min / max, and the post editor shrinks the type
// to fit the box, never moving or resizing the box itself. The MIN is what stops one very
// long headline from shrinking to something unreadable — it becomes visibly too long
// instead, which is a problem an editor can see and fix.
export function buildTemplateMeta(design, settings = {}) {
  const canvas = {
    width: settings.canvasWidth || design.exportWidth || 1080,
    height: settings.canvasHeight || design.exportHeight || 1350
  };

  // The exact line render-layers-to-canvas.js uses. Width only, as it does — the presets keep
  // the aspect ratio, and deriving x and y from different factors would skew every box.
  const scale = canvas.width / (design.workspaceWidth || 800);
  const px = value => Math.round((Number(value) || 0) * scale);

  const pages = Array.isArray(design.pages) ? design.pages : [];
  const mainLayers = (pages[0] && pages[0].layers) || [];

  const fields = {};

  for (const layer of mainLayers) {
    if (layer.templateRole === 'text-field') {
      const name = String(layer.fieldName || '').trim();
      if (!name) continue;
      fields[name] = {
        type: 'text',
        label: name,
        left: px(layer.x), top: px(layer.y),
        width: px(layer.boxWidth || layer.width), height: px(layer.height),
        fontFamily: layer.fontFamily,
        fontSize: px(layer.fontDefault ?? layer.fontSize),
        fontSizeMin: px(layer.fontMin ?? (layer.fontSize || 40) * 0.6),
        fontSizeMax: px(layer.fontMax ?? layer.fontSize),
        // The box never moves; only the type shrinks inside it.
        shrinkToFit: true,
        color: layer.color,
        align: layer.align,
        direction: layer.direction,
        // Unitless multiplier — the one text value that must NOT be scaled.
        lineHeight: layer.lineHeight,
        letterSpacing: px(layer.letterSpacing),
        // A forgotten field is a blocked export, not a silently missing line.
        required: true
      };
    } else if (layer.templateRole === 'date-field') {
      // The date is DRAWN as a box and generated as CONTENT. The box supplies position, font,
      // size, colour, alignment and direction — everything the admin actually designed — and
      // whatever sample text it holds is discarded, exactly as a text field's is. Being
      // role-marked, it is removed from the background, so nothing is frozen into the artwork.
      fields.date = {
        type: 'date',
        label: 'التاريخ',
        left: px(layer.x), top: px(layer.y),
        width: px(layer.boxWidth || layer.width), height: px(layer.height),
        fontFamily: layer.fontFamily,
        fontSize: px(layer.fontSize),
        color: layer.color,
        align: layer.align,
        direction: layer.direction,
        lineHeight: layer.lineHeight,
        // The same formats the 51 templates already produce, following the post's language —
        // not a new formatting system.
        format: settings.dateFormat || 'long',
        auto: true,
        // Never blocks an export: it is generated, so it cannot be forgotten.
        required: false
      };
    } else if (layer.templateRole === 'image-slot') {
      const name = String(layer.fieldName || '').trim() || 'image';
      fields[name] = {
        type: 'image',
        label: name,
        left: px(layer.x), top: px(layer.y),
        width: px(layer.width), height: px(layer.height),
        fit: layer.fitMode || 'cover',
        borderRadius: layer.frameShape === 'circle' ? '50%' : `${px(layer.frameRadius)}px`,
        stroke: { width: px(layer.borderWidth), color: layer.borderColor || '#8a1538', inset: true },
        // Feather, crop and gradient are PERCENTAGES in both renderers — never scaled.
        feather: {
          top: layer.featherTop || 0, right: layer.featherRight || 0,
          bottom: layer.featherBottom || 0, left: layer.featherLeft || 0,
          radial: layer.featherRadial || 0
        },
        gradient: layer.gradStrength
          ? { strength: layer.gradStrength, color: layer.gradColor,
              angle: layer.gradAngle, start: layer.gradStart }
          : null,
        // An empty frame is not an error: it renders the same default the 51 templates use.
        required: false,
        defaultImage: settings.defaultImage || 'assets/default-image.jpg'
      };
    }
  }

  // Only when no date box was DRAWN. A drawn box wins over typed coordinates every time: it
  // was positioned against the artwork, by eye, at the size it will really print.
  if (!fields.date && settings.date && settings.date.enabled) {
    // Configured in the CONVERTER, never drawn — a drawn date would be flattened into the
    // background and frozen at the date it was designed. Its numbers come from the converter
    // page against the finished 1080x1350 canvas, so they are already canvas units and are
    // the one part of this file that must not go through px().
    fields.date = {
      type: 'date',
      left: settings.date.left, top: settings.date.top,
      width: settings.date.width, height: settings.date.height,
      fontSize: settings.date.fontSize,
      color: settings.date.color || '#ffffff',
      align: settings.date.align || 'start',
      // Same formats the 51 templates already produce, following the post's language.
      format: settings.date.format || 'long',
      auto: true
    };
  }

  // Pages 2+ are secondary posts: pictures only, never text.
  const secondary = pages.slice(1).map((page, i) => ({
    index: i + 1,
    slots: (page.layers || [])
      .filter(l => l.templateRole === 'image-slot')
      .map(l => ({ left: px(l.x), top: px(l.y), width: px(l.width), height: px(l.height),
                   fit: l.fitMode || 'cover' }))
  }));

  // The editable layers themselves, kept VERBATIM in workspace units beside the workspace
  // width they were drawn against.
  //
  // This is what lets an editor's post be composed by `render-layers-to-canvas.js` — the same
  // compositor that drew the design in Design Studio — instead of a second implementation in
  // HTML and CSS. A converted template would otherwise need its layout expressed twice, and
  // the two copies always drift: that is v2.39 (canvas has no layout engine), v2.40 (a second
  // compositor dropped text) and v2.72.3 in one. Filling in an editor's headline and picture
  // and re-rendering cannot disagree with the design, because nothing was re-expressed.
  //
  // Units stay as drawn rather than pre-scaled: the compositor derives its own factor from
  // `workspaceWidth`, so handing it converted numbers would scale them a second time. The
  // `fields` block above is the panel's description and IS in canvas units — the two are for
  // different consumers and are deliberately not the same numbers.
  //
  // Content is stripped: a text field keeps its box, font and colour but not the sample words,
  // and an image slot keeps its frame but not the design's picture.
  // Everything that stays a LAYER: the editable fields, the date, and the fixed elements. They
  // are exactly the layers build-template-background.js leaves OUT of the flattened artwork, and
  // the two lists must agree — a layer in both would be drawn twice, a layer in neither would
  // vanish from the template altogether.
  const editable = mainLayers
    .filter(l => ['text-field', 'image-slot', 'date-field', 'fixed-element'].includes(l.templateRole))
    .map(({ el, textEl, ...layer }) => ({
      ...layer,
      fieldName: String(layer.fieldName || '').trim(),
      // The date's sample text goes the same way a text field's does: it is replaced per post.
      // A fixed element keeps ITS content — it is the QNA mark, not a placeholder for one.
      text: (layer.templateRole === 'text-field' || layer.templateRole === 'date-field')
        ? '' : layer.text,
      src: layer.templateRole === 'image-slot' ? '' : layer.src
    }));

  // Fixed elements, listed separately from the layers that draw them, so a later feature can
  // find "the QNA mark" without walking the layer list and guessing. Positions are in canvas
  // units here, like `fields` — this block describes, the layers draw.
  const fixedElements = mainLayers
    .filter(l => l.templateRole === 'fixed-element')
    .map(layer => ({
      id: layer.id,
      type: layer.fixedType || 'other',
      name: layer.name || '',
      left: px(layer.x), top: px(layer.y),
      width: px(layer.width), height: px(layer.height)
    }));

  // Per-language layouts, as OVERRIDES on the Arabic base rather than separate templates.
  //
  // One template stays one entry in the dropdown, one conversion and one thing to maintain, and
  // it matches how this product already works: content language drives direction and the date,
  // it does not swap templates. Anything a language does not override falls back to the base,
  // so an override list is short and says only what actually differs.
  //
  // The starting point is a mirror BY INSET (get-mirrored-inset-position.js), which is a first
  // draft and not the answer — asymmetric artwork needs the admin's eye. Every entry here is
  // meant to be adjustable per item.
  // The two mechanisms the built-in templates already use, offered per language rather than
  // decided once for the whole product:
  //
  //   MIRROR   — the 51 templates' way. The artwork stays; the QNA mark, the date pill and the
  //              text boxes move to the opposite side, each keeping its distance from the edge.
  //   BACKGROUND — the way the other six work. A different piece of artwork, laid out for that
  //              language, with nothing mirrored because nothing needs to move.
  //
  // A language may use either, both or neither, because real templates need different answers:
  // some only need the text to swap sides, others were redrawn.
  const languages = {};
  for (const entry of settings.languages || []) {
    const lang = typeof entry === 'string' ? { code: entry, mirror: true } : entry;
    if (!lang || !lang.code) continue;
    const layout = { fields: {}, fixedElements: {} };

    if (lang.mirror !== false) {
      for (const [name, field] of Object.entries(fields)) {
        layout.fields[name] = {
          left: getMirroredInsetPosition(field, canvas.width).left,
          // Text reads the other way, so the direction flips — but NOT the alignment, which is
          // logical: `start` already means the right edge in Arabic and the left in English.
          // Flipping both cancels out and looks like nothing happened.
          ...(field.type === 'text' || field.type === 'date' ? { direction: 'ltr' } : {})
        };
      }
      for (const element of fixedElements) {
        layout.fixedElements[element.id] = getMirroredInsetPosition(element, canvas.width);
      }
    } else {
      // Not mirrored, but still left-to-right: an English line laid out on English artwork is
      // in the same place and still reads the other way.
      for (const [name, field] of Object.entries(fields)) {
        if (field.type === 'text' || field.type === 'date') layout.fields[name] = { direction: 'ltr' };
      }
    }

    // Its own artwork, flattened from another page of the same design. Null means "use the
    // Arabic background", which is right whenever the artwork is symmetrical enough — and is
    // what makes lifting the logo and footer out as elements worth doing.
    if (lang.backgroundPage != null) layout.background = `background-${lang.code}.png`;

    languages[lang.code] = layout;
  }

  return {
    name: settings.id,
    displayName: settings.displayName,
    displayNameAr: settings.displayNameAr,
    canvas,
    background: 'background.png',
    variant: 'generated',
    generatedFrom: design.filename || null,
    generatedAt: new Date().toISOString(),
    fields,
    fixedElements,
    languages,
    source: {
      workspaceWidth: design.workspaceWidth || 800,
      workspaceHeight: design.workspaceHeight || 600,
      layers: editable
    },
    secondaryPages: secondary
  };
}
