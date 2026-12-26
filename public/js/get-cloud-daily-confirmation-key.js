function getCloudDailyConfirmationKey(date = new Date(), resetHour = 7) {
  const qatarDate = new Date(date.toLocaleString('en-US', { timeZone: 'Asia/Qatar' }));
  if (qatarDate.getHours() < resetHour) {
    qatarDate.setDate(qatarDate.getDate() - 1);
  }
  const month = String(qatarDate.getMonth() + 1).padStart(2, '0');
  const day = String(qatarDate.getDate()).padStart(2, '0');
  return `${qatarDate.getFullYear()}-${month}-${day}`;
}

window.QNA = window.QNA || {};
window.QNA.getCloudDailyConfirmationKey = getCloudDailyConfirmationKey;
