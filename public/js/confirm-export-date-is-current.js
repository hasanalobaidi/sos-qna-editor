function confirmExportDateIsCurrent({ pickedDate, dateOffset, dateInputValue, refreshToday }) {
  // «مواقيت الصلاة» is meant for another day (tomorrow by default); its date follows the prayer date.
  if (window.state && window.state.template === 'infographic-prayer-times') return true;
  const todayKey = window.QNA.getQatarDateKey ? window.QNA.getQatarDateKey() : '';

  if (!pickedDate && Number(dateOffset || 0) === 0) {
    if (typeof refreshToday === 'function') refreshToday();
    return true;
  }

  const selectedKey = pickedDate || dateInputValue || '';
  if (!todayKey || !selectedKey || selectedKey === todayKey) return true;
  const formatDate = window.QNA.formatDateKeyWithMonthName || (value => value);

  return window.confirm(
    'تاريخ المنشور لا يطابق تاريخ اليوم.\n\n' +
    `تاريخ اليوم: ${formatDate(todayKey)}\n` +
    `التاريخ المختار: ${formatDate(selectedKey)}\n\n` +
    'هل تريد المتابعة بهذا التاريخ؟'
  );
}

window.QNA = window.QNA || {};
window.QNA.confirmExportDateIsCurrent = confirmExportDateIsCurrent;
