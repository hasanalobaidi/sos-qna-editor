function getQatarDateKey(date = new Date()) {
  const qatarDate = new Date(date.toLocaleString('en-US', { timeZone: 'Asia/Qatar' }));
  const month = String(qatarDate.getMonth() + 1).padStart(2, '0');
  const day = String(qatarDate.getDate()).padStart(2, '0');
  return `${qatarDate.getFullYear()}-${month}-${day}`;
}

window.QNA = window.QNA || {};
window.QNA.getQatarDateKey = getQatarDateKey;
