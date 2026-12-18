import { fitBuilderTextBackgrounds } from './fit-builder-text-backgrounds.js';
import { attachBuilderTitleUnderlines } from './attach-builder-title-underlines.js'; // v3.12.04
import { applyBuilderTextColors } from './apply-builder-text-colors.js'; // v3.12.04
import { fitBuilderNumberBoxes } from './fit-builder-number-boxes.js'; // v3.12.04
import { resetLinkedBuilderPortraits } from './reset-linked-builder-portraits.js';
import { linkBuilderPortraitCaptions } from './link-builder-portrait-captions.js';
import { applyBuilderPhotoFraming } from './apply-builder-photo-framing.js';
import { appendAddedBuilderObjects } from '/sos-qna-editor/public/js/infographics/builder-objects/append-added-builder-objects.js?v=31205';
import { getBuilderChoices } from './get-builder-choices.js';
import { loadBuilderPart } from './load-builder-part.js';
import { appendBuilderTextUnits } from './append-builder-text-units.js';
import { applyBuilderUnits } from './apply-builder-units.js';
import { createBuilderImageSlot } from './create-builder-image-slot.js';
import { applyBuilderTexts } from './apply-builder-texts.js';
import { applyBuilderImages } from './apply-builder-images.js';
import { loadBuilderFonts } from './load-builder-fonts.js';
import { appendBuilderObjects } from './append-builder-objects.js';
import { createBuilderPortraitCircle } from './create-builder-portrait-circle.js'; // v3.11.45
import { createBuilderObject } from './create-builder-object.js';
import { attachBuilderPortraitsToUnits } from './attach-builder-portraits-to-units.js';
import { applyBuilderPortraitStyles } from './apply-builder-portrait-styles.js';
import { applyBuilderObjects } from './apply-builder-objects.js';
import { groupBuilderPortraitObjects } from './group-builder-portrait-objects.js'; // v3.11.47
import { applyBuilderPortraitGroups } from './apply-builder-portrait-groups.js'; // v3.11.47
import { applyBuilderPortraitCircleEmpty } from './apply-builder-portrait-circle-empty.js'; // v3.11.48
import { applyBuilderPhotoBoxes } from './apply-builder-photo-boxes.js'; // v3.11.48
import { groupBuilderPhotoObjects } from './group-builder-photo-objects.js'; // v3.11.48

// Draws the three chosen parts (rebuilt only when a choice changes), then fills them.
export async function renderBuilderParts(values = {}) {
  const choices = getBuilderChoices(values);
  const signature = [choices.head, choices.body, choices.base, values.builderExtras || '', values.builderObjects || ''].join('|'); // v3.11.21: copies redraw the parts
  const decor = document.getElementById('builderDecor');
  const texts = document.getElementById('builderTexts');
  const portraits = document.getElementById('builderPortraits');
  const photos = document.getElementById('builderPhotos');
  if (!decor || !texts || !portraits || !photos) { console.warn('[QNA] builder layers missing'); return; }
  if (decor.dataset.signature !== signature) {
    const loaded = await Promise.all([
      loadBuilderPart('head', choices.head),
      loadBuilderPart('body', choices.body),
      loadBuilderPart('base', choices.base)
    ]);
    const withObjects = await appendAddedBuilderObjects(loaded, values);
    const latestValues = window.__builderValues || values;
    const latest = getBuilderChoices(latestValues);
    if ([latest.head, latest.body, latest.base, latestValues.builderExtras || '', latestValues.builderObjects || ''].join('|') !== signature) return;
    // v3.11.21: canvas copies (Cmd/Ctrl+D) — shared with the editor (add-builder-extras-to-parts.js)
    const parts = typeof window.addBuilderExtrasToParts === 'function' ? window.addBuilderExtrasToParts(withObjects, values.builderExtras) : withObjects;
    decor.replaceChildren(); texts.replaceChildren(); portraits.replaceChildren(); photos.replaceChildren();
    for (const drawnPart of parts) {
      const part = attachBuilderTitleUnderlines(drawnPart); // v3.12.04: the line under a title is part of the title
      if (!part) continue;
      const img = document.createElement('img');
      img.src = part.decor;
      img.alt = '';
      img.style.top = part.band[0] + 'px';
      img.style.height = (part.band[1] - part.band[0]) + 'px';
      decor.append(img);
      appendBuilderObjects(decor, part); // v3.11.19: free objects, one element each
      appendBuilderTextUnits(texts, part.texts); // v3.11.01: text + shape / number + its texts = one unit
      for (const im of part.images || []) {
        // v3.11.46: a portrait's cut-out objects (arc / line behind the figure) are drawn first, behind it
        const cutouts = im.kind === 'portrait' ? (im.cutoutObjects || []).map((o) => { const el = createBuilderObject(o); el.dataset.cutoutFor = im.key; delete el.dataset.objectKey; delete el.dataset.fieldUnit; return el; }) : [];
        cutouts.forEach((el) => portraits.append(el));
        const slot = createBuilderImageSlot(im);
        (im.kind === 'portrait' ? portraits : photos).append(slot);
        // v3.11.45: circle style; v3.11.46: the portrait is its own object, separate from its caption group
        let circleEl = null;
        if (im.kind === 'portrait' && im.circle) {
          circleEl = createBuilderPortraitCircle(im);
          portraits.append(circleEl);
          attachBuilderPortraitsToUnits(texts, im);
        }
        // v3.11.47: the portrait = one selectable canvas object (cut-out objects + slot + circle)
        if (im.kind === 'portrait') groupBuilderPortraitObjects(portraits, im.key, [...cutouts, slot, circleEl]);
        else groupBuilderPhotoObjects(photos, im, slot, decor); // v3.11.48: the lower photo + its frame line = one object
      }
    }
    decor.dataset.signature = signature;
    document.getElementById('canvas')?.classList.toggle('needs-background-image', parts.some((p) => p && p.needsBackgroundImage));
  }
  await loadBuilderFonts();
  resetLinkedBuilderPortraits();
  applyBuilderTexts(values);
  applyBuilderUnits();
  fitBuilderTextBackgrounds(); // v3.11.61: text keeps its size, the drawn background follows it
  fitBuilderNumberBoxes(); // v3.12.04: a longer number widens its square instead of shrinking
  applyBuilderObjects(values);
  applyBuilderImages(values);
  applyBuilderPhotoFraming(values);
  applyBuilderPortraitStyles(values); // v3.11.45
  applyBuilderPortraitGroups(values); // v3.11.47
  applyBuilderPortraitCircleEmpty(values); // v3.11.48: grey until a photo is placed
  applyBuilderPhotoBoxes(values); // v3.11.48: the lower photo is a canvas box too
  linkBuilderPortraitCaptions(values);
  await applyBuilderTextColors(values); // v3.12.04: «لون النص» / «لون الخلفية» — last: it waits for pictures
}
