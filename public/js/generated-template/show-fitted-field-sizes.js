// Shows the size the statement is actually DRAWN at, next to the size the editor chose.
//
// «حجم خط نص التصريح» sets the size the text starts from; a statement too long for its box is
// then shrunk to fit (apply-field-font-size.js), so the slider could read 62px while the post
// showed 50px and nothing said so. The preview reports the fitted sizes after every render and
// this writes them into the slider's own readout: «62px» alone when nothing was shrunk, and
// «62px ← 50px» when it was.
//
// Sizes arrive keyed by FIELD name; the slider is keyed by its meta `valueKey`, so the template's
// own fields table is what joins them.
export function showFittedFieldSizes(sizes, meta) {
  const fields = (meta && meta.fields) || {};
  for (const [name, field] of Object.entries(fields)) {
    const slider = field && field.fontSizeSlider;
    if (!slider) continue;
    const key = slider.valueKey || `${name}FontSize`;
    const readout = document.querySelector(`[data-slider-readout="${key}"]`);
    const input = document.querySelector(`[data-generated-slider="${key}"]`);
    if (!readout || !input) continue;
    const chosen = Math.round(parseFloat(input.value) || 0);
    const drawn = sizes && Number.isFinite(sizes[name]) ? Math.round(sizes[name]) : null;
    readout.textContent = (drawn != null && drawn < chosen)
      ? `${chosen}px ← ${drawn}px`
      : `${chosen}px`;
    readout.title = (drawn != null && drawn < chosen)
      ? (document.body.classList.contains('ui-en')
        ? `The statement is too long for its box at ${chosen}px, so it is drawn at ${drawn}px.`
        : `النص أطول من صندوقه عند ${chosen}px، لذلك يُرسم بحجم ${drawn}px.`)
      : '';
  }
}
