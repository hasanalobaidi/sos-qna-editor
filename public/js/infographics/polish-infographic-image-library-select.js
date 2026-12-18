// Keep the clean background as internal state, outside the image library's choices.
function polishInfographicImageLibrarySelect(section, select, heading) {
  if (!section || !select || !heading) { console.warn('[QNA] image library controls missing'); return; }
  const current = select.value;
  const cleanGroup = select.querySelector('optgroup');
  if (cleanGroup && Array.from(cleanGroup.children).some(option => option.value === 'clean')) cleanGroup.remove();
  const placeholder = document.createElement('option');
  placeholder.value = 'clean';
  placeholder.textContent = 'مكتبة الصور';
  placeholder.disabled = true;
  placeholder.hidden = true;
  select.prepend(placeholder);
  select.value = current;
  if (select.selectedIndex < 0) select.value = 'clean';
  select.setAttribute('aria-label', 'مكتبة الصور');
  select.title = 'مكتبة الصور';
  heading.textContent = '🖼️ خلفية الإنفوجرافيك';
}
window.QNA = window.QNA || {};
window.QNA.polishInfographicImageLibrarySelect = polishInfographicImageLibrarySelect;
