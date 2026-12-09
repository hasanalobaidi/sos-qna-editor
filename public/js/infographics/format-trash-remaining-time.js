window.QNA = window.QNA || {};

window.QNA.formatTrashRemainingTime = function formatTrashRemainingTime(remainingMs, lang = 'ar') {
  const isAr = lang === 'ar';
  if (!remainingMs || remainingMs <= 0) {
    return isAr ? 'أوشكت على الحذف نهائياً' : 'Expiring permanently now';
  }

  const totalMinutes = Math.floor(remainingMs / (1000 * 60));
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;

  if (isAr) {
    if (hours >= 2) {
      return minutes > 0
        ? `متبقي ${hours === 2 ? 'ساعتان' : hours + ' ساعات'} و ${minutes} دقيقة`
        : `متبقي ${hours === 2 ? 'ساعتان' : hours + ' ساعات'}`;
    }
    if (hours === 1) {
      return minutes > 0
        ? `متبقي ساعة و ${minutes} دقيقة`
        : 'متبقي ساعة واحدة';
    }
    if (minutes > 0) {
      return `متبقي ${minutes} دقيقة`;
    }
    return 'متبقي أقل من دقيقة';
  }

  // English
  if (hours > 0) {
    return minutes > 0 ? `${hours}h ${minutes}m remaining` : `${hours}h remaining`;
  }
  if (minutes > 0) {
    return `${minutes}m remaining`;
  }
  return 'Less than a minute remaining';
};
