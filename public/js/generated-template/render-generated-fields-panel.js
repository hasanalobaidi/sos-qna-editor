import { getGeneratedFieldValues } from './get-generated-field-values.js';
import { getPendingGeneratedFields } from './get-pending-generated-fields.js';
import { harvestGeneratedFieldDomValues } from './harvest-generated-field-dom-values.js';
import { renderImageToggleField } from './render-image-toggle-field.js';
import { renderFieldVerticalSlider } from './render-field-vertical-slider.js';
import { renderFieldHorizontalSlider } from './render-field-horizontal-slider.js';
import { renderFieldFontSizeSlider } from './render-field-font-size-slider.js';
import { renderFieldFrameHeightSlider } from './render-field-frame-height-slider.js';
import { renderFieldVisibilityToggle } from './render-field-visibility-toggle.js';

// Builds the editor's panel from the TEMPLATE, not from fixed markup: one input per field the
// admin marked in the design, labelled with the name they gave it.
//
// This is the whole difference between a generated template and a built-in one. The eight
// built-in templates have their inputs written by hand in index.html — a headline box, a
// subtitle box, caller lines — so they can only ever offer what someone typed into the HTML. A
// design with two pictures and three text boxes gets two picture inputs and three text inputs
// here, in the newsroom's own vocabulary, with no code written for that design.
//
// The date is deliberately absent: it is generated per post and is not the editor's to type.
//
// Values live in the shared store rather than on the elements, because the exporter reads them
// long after the panel was built and must not have to scrape the DOM for them.
export function renderGeneratedFieldsPanel(container, meta, onChange) {
  const values = getGeneratedFieldValues();

  // Harvest any user-entered text currently in the DOM textareas before clearing the container.
  harvestGeneratedFieldDomValues(container, values);
  container.textContent = '';

  // A post reopened from the archive left its values waiting here, or a language change
  // synchronized new badge defaults. Merged into current values without discarding user text.
  const pending = getPendingGeneratedFields();
  if (pending && pending.values) {
    Object.assign(values, pending.values);
    pending.values = null;
  }

  const fields = (meta && meta.fields) || {};
  const names = Object.keys(fields).filter(name => {
    const f = fields[name];
    if (!f || f.type === 'date') return false;
    if (f.type === 'image') {
      if (name !== 'image') return true;
      return Boolean(f.hideToggle || f.frameHeightSlider || f.verticalSlider || f.horizontalSlider);
    }
    return true;
  });
  container.hidden = !names.length;

  const contentLang = (typeof window !== 'undefined' && window.QNA && typeof window.QNA.getContentLanguage === 'function')
    ? window.QNA.getContentLanguage()
    : 'ar';
  const isLtr = (contentLang && contentLang !== 'ar' && contentLang !== 'fa' && contentLang !== 'ur') ||
    (typeof document !== 'undefined' && document.body && document.body.classList.contains('ui-en'));

  for (const name of names) {
    const field = fields[name];
    const langConfig = meta.languages && (meta.languages[contentLang] || (isLtr ? (meta.languages.en || meta.languages.ltr) : null));
    const langField = (langConfig && langConfig.fields && langConfig.fields[name]) || {};
    const effectiveField = { ...field, ...langField };

    const row = document.createElement('div');
    row.className = 'generated-field-row';

    const label = document.createElement('label');
    // A language block's own label wins; otherwise the pre-v3.10.07 rule (UN templates rely on it).
    label.textContent = langField.label || ((isLtr && field.labelEn) ? field.labelEn : (field.label || name));
    row.appendChild(label);

    const isImageToggle = !isLtr && effectiveField.control === 'image-toggle' && effectiveField.imageOptions && effectiveField.imageOptions.length;

    if (isImageToggle) {
      if (field.hideToggle) renderFieldVisibilityToggle(row, name, field, values, onChange, null);
      renderImageToggleField(row, name, effectiveField, values, onChange);
    } else if (effectiveField.type === 'image' && name === 'image') {
      if (field.hideToggle) renderFieldVisibilityToggle(row, name, field, values, onChange, null);
      if (field.frameHeightSlider) renderFieldFrameHeightSlider(row, name, field, values, onChange);
      if (field.verticalSlider) renderFieldVerticalSlider(row, name, field, values, onChange);
      if (field.horizontalSlider) renderFieldHorizontalSlider(row, name, field, values, onChange);
    } else if (effectiveField.type === 'image') {
      const input = document.createElement('input');
      input.type = 'file';
      input.accept = 'image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp'; // v3.14.115 (Hasan): only JPG / PNG / WEBP (+ PDF on the main photo)

      // A picture already restored from the archive is shown as a thumbnail: a file input
      // cannot display what it did not choose, so without this a reopened post looks as if its
      // picture were missing when it is only unshown.
      const thumb = document.createElement('img');
      thumb.className = 'generated-field-thumb';
      thumb.alt = '';
      thumb.hidden = !values[name];
      if (values[name]) thumb.src = values[name];

      input.addEventListener('change', async () => {
        const file = input.files && input.files[0];
        if (!file) return;
        if (window.QNA && typeof window.QNA.filterAllowedUploadTypes === 'function' && !window.QNA.filterAllowedUploadTypes([file]).length) { input.value = ''; return; } // v3.14.115 (Hasan)
        // UPLOADED, not read into a data URL. The value is archived with the post, and a 2MB
        // data URL per picture would go into the metadata JSON on the persistent disk and be
        // re-parsed on every archive listing. A URL also survives the round trip: the server
        // copies it into the archive's sources/ folder and rewrites it, exactly as it already
        // does for the main image.
        try {
          // Same rule as the main photo upload: a transparent PNG is flattened onto white
          // before it is sent, or the template's artwork shows through it in patches.
          const picture = (window.QNA && typeof window.QNA.flattenTransparentPngToWhite === 'function')
            ? await window.QNA.flattenTransparentPngToWhite(file)
            : file;
          const body = new FormData();
          body.append('photo', picture);
          const res = await fetch('/api/upload', { method: 'POST', body });
          const data = await res.json();
          if (!res.ok || !data.url) throw new Error(data.error || 'upload failed');
          values[name] = data.url;
        } catch (err) {
          // The picture still has to appear, so fall back to a data URL. The post will render
          // and export correctly; only re-editing it from the archive will find no picture.
          console.error('Field picture upload failed, falling back to a data URL:', err);
          values[name] = await new Promise(resolve => {
            const reader = new FileReader();
            reader.onload = () => resolve(String(reader.result));
            reader.readAsDataURL(file);
          });
        }
        thumb.src = values[name];
        thumb.hidden = false;
        onChange();
      });
      row.append(input, thumb);
      if (field.hideToggle) renderFieldVisibilityToggle(row, name, field, values, onChange, input);
      if (field.frameHeightSlider) renderFieldFrameHeightSlider(row, name, field, values, onChange);
      if (field.verticalSlider) renderFieldVerticalSlider(row, name, field, values, onChange);
      if (field.horizontalSlider) renderFieldHorizontalSlider(row, name, field, values, onChange);
    } else {
      if (values[name] == null) {
        const defaultValue = isLtr
          ? (langField.default != null ? langField.default : (field.defaultEn != null ? field.defaultEn : field.default))
          : field.default;
        if (defaultValue != null) values[name] = defaultValue;
      }
      const input = document.createElement('textarea');
      input.rows = effectiveField.multiline ? 4 : 2;
      input.placeholder = langField.placeholder
        || ((isLtr && (field.placeholderEn || field.labelEn)) ? (field.placeholderEn || field.labelEn) : (field.placeholder || field.label || name));
      input.dir = isLtr ? 'ltr' : 'rtl';
      input.style.textAlign = isLtr ? 'left' : 'right';
      // Restored text from an archived post, default, or empty for a new one.
      input.value = values[name] == null ? '' : String(values[name]);
      // A text field blocks the export when empty, so it is marked required here too — the
      // editor should see which box is missing before they try to export, not after.
      input.dataset.required = effectiveField.required === false ? 'false' : 'true';
      // Named so confirm-generated-fields-complete.js can point at an empty box before an export.
      input.dataset.fieldName = name;
      input.addEventListener('input', () => {
        values[name] = input.value;
        input.classList.remove('field-missing');
        onChange();
      });
      row.appendChild(input);

      // Language block presets first (statements-post), then presetsEn (UN templates), then Arabic.
      const presetsList = (isLtr && Array.isArray(langField.presets) && langField.presets.length)
        ? langField.presets
        : ((isLtr && Array.isArray(field.presetsEn) && field.presetsEn.length)
          ? field.presetsEn
          : field.presets);
      if (Array.isArray(presetsList) && presetsList.length > 0) {
        const presetsWrap = document.createElement('div');
        presetsWrap.className = 'generated-field-presets';
        presetsWrap.style.display = 'flex';
        presetsWrap.style.flexWrap = 'wrap';
        presetsWrap.style.gap = '4px';
        presetsWrap.style.marginTop = '4px';
        for (const preset of presetsList) {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'chip btn-sm';
          btn.textContent = preset;
          btn.style.fontSize = '12px';
          btn.style.padding = '3px 8px';
          btn.addEventListener('click', (e) => {
            e.preventDefault();
            input.value = preset;
            values[name] = preset;
            onChange();
          });
          presetsWrap.appendChild(btn);
        }
        row.appendChild(presetsWrap);
      }
      // A field that declares `verticalSlider` in meta.json gets its up/down slider under it.
      // A field that can be switched off gets its checkbox above the box it governs.
      if (field.hideToggle) renderFieldVisibilityToggle(row, name, field, values, onChange, input);
      if (field.fontSizeSlider) renderFieldFontSizeSlider(row, name, field, values, onChange);
      if (field.verticalSlider) renderFieldVerticalSlider(row, name, field, values, onChange);
      if (field.horizontalSlider) renderFieldHorizontalSlider(row, name, field, values, onChange);
    }
    container.appendChild(row);
  }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.renderGeneratedFieldsPanel = renderGeneratedFieldsPanel;
}
