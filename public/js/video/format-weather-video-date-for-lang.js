function formatWeatherVideoDateForLang(dateIso, slot, lang) {
  const rawDate = String(dateIso || '').trim();
  const code = String(lang || 'ar').trim().toLowerCase() || 'ar';
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(rawDate);
  if (!m) {
    console.warn('[QNA video] formatWeatherVideoDateForLang: invalid date', dateIso);
    return '';
  }
  const year = Number(m[1]);
  const monthIdx = Number(m[2]) - 1;
  const day = Number(m[3]);
  const dt = new Date(Date.UTC(year, monthIdx, day, 12, 0, 0));
  if (Number.isNaN(dt.getTime()) || dt.toISOString().slice(0, 10) !== rawDate) {
    console.warn('[QNA video] formatWeatherVideoDateForLang: calendar date out of range', dateIso);
    return '';
  }
  const isEvening = slot === 'evening';
  const dayIdx = dt.getUTCDay();
  if (code === 'ar') {
    const dtQatar = new Date(rawDate + 'T12:00:00+03:00');
    const formatted = String(new Intl.DateTimeFormat('ar-QA-u-nu-latn', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      numberingSystem: 'latn',
      timeZone: 'Asia/Qatar'
    }).format(dtQatar))
      .replace(/[\u0660-\u0669]/g, d => d.charCodeAt(0) - 1632)
      .replace(/[\u06F0-\u06F9]/g, d => d.charCodeAt(0) - 1776)
      .replace(/،/g, '');
    return (isEvening ? 'مساء ' : 'صباح ') + formatted;
  }
  if (code === 'en') {
    const weekdays = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    const dayPad = String(day).padStart(2, '0');
    return weekdays[dayIdx] + ' ' + (isEvening ? 'evening' : 'morning') + ', ' + months[monthIdx] + ' ' + dayPad + ', ' + year;
  }
  if (code === 'fr') {
    const weekdays = ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'];
    const months = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
    return weekdays[dayIdx] + ' ' + (isEvening ? 'soir' : 'matin') + ', ' + day + ' ' + months[monthIdx] + ' ' + year;
  }
  if (code === 'de') {
    const weekdays = ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'];
    const months = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];
    return weekdays[dayIdx] + (isEvening ? 'abend' : 'morgen') + ', der ' + day + '. ' + months[monthIdx] + ' ' + year;
  }
  if (code === 'es') {
    const weekdays = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
    const months = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
    return weekdays[dayIdx] + ' ' + (isEvening ? 'por la noche' : 'por la mañana') + ', ' + day + ' de ' + months[monthIdx] + ' de ' + year;
  }
  console.warn('[QNA video] formatWeatherVideoDateForLang: unsupported language', lang);
  return '';
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.formatWeatherVideoDateForLang = formatWeatherVideoDateForLang;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = formatWeatherVideoDateForLang;
}
