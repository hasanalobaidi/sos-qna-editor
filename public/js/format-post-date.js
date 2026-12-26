// The date printed on the post, in the language of the post text.
//
// Arabic keeps the exact wording the editor has always produced (it mirrors the
// original Bot_Prepare.jsx), so Arabic posts are unchanged. English uses the
// same day-date-month-year order rather than a US-style ordering, because the
// date sits in a fixed-width pill on several templates and reordering it would
// change where the line breaks.
function formatPostDate(date, contentLang) {
  const lang = String(contentLang || '').toLowerCase();

  const AR_DAYS = ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
  const AR_MONTHS = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو',
    'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];

  const EN_DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const EN_MONTHS = ['January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'];

  const FR_DAYS = ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'];
  const FR_MONTHS = ['Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin',
    'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'];

  const DE_DAYS = ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'];
  const DE_MONTHS = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni',
    'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];

  const ES_DAYS = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
  const ES_MONTHS = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
    'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];

  const RU_DAYS = ['Воскресенье', 'Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота'];
  const RU_MONTHS = ['Января', 'Февраля', 'Марта', 'Апреля', 'Мая', 'Июня',
    'Июля', 'Августа', 'Сентября', 'Октября', 'Ноября', 'Декабря'];

  let days = AR_DAYS;
  let months = AR_MONTHS;

  if (lang === 'fr') {
    days = FR_DAYS;
    months = FR_MONTHS;
  } else if (lang === 'de') {
    days = DE_DAYS;
    months = DE_MONTHS;
  } else if (lang === 'es') {
    days = ES_DAYS;
    months = ES_MONTHS;
  } else if (lang === 'ru') {
    days = RU_DAYS;
    months = RU_MONTHS;
  } else if (lang === 'en' || (window.QNA && window.QNA.isLtrContent && window.QNA.isLtrContent(lang))) {
    days = EN_DAYS;
    months = EN_MONTHS;
  }

  // v3.14.270 (German team, 2026-12-25): «Freitag, der 25. Dezember 2026» — German only
  if (lang === 'de') return `${days[date.getDay()]}, der ${date.getDate()}. ${months[date.getMonth()]} ${date.getFullYear()}`;
  return `${days[date.getDay()]} ${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()}`;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.formatPostDate = formatPostDate;
}
