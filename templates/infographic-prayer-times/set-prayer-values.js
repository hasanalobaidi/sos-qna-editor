export function setPrayerValues(data = {}) {
  window.prayerPreviewValues = { ...window.prayerPreviewValues, ...data };
  data = { ...window.prayerPreviewValues, speakerRole: window.formatPrayerSelectedDate(window.prayerPreviewValues) };
  for (const element of document.querySelectorAll('[data-field]')) {
    if (data[element.dataset.field] !== undefined) element.textContent = data[element.dataset.field];
  }
}
