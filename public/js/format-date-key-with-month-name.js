function formatDateKeyWithMonthName(dateKey) {
  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];
  const match = String(dateKey || '').match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) return String(dateKey || '');
  const year = match[1];
  const monthIndex = Math.max(0, Math.min(11, parseInt(match[2], 10) - 1));
  const day = String(parseInt(match[3], 10));
  return `${day} ${monthNames[monthIndex]} ${year}`;
}

window.QNA = window.QNA || {};
window.QNA.formatDateKeyWithMonthName = formatDateKeyWithMonthName;
