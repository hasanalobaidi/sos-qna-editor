window.QNA = window.QNA || {};

// v3.11.07 — how long ago a notification arrived, in Arabic, for the age line under a toast
// (Hasan 2026-10-17: «… في الأرشيف منذ ١٥ دقيقة»). Counts from the SERVER's time stamp of the
// event, so a page opened later still shows the true age. Arabic number forms:
// دقيقة / دقيقتين / ٣–١٠ دقائق / ١١+ دقيقة (same for ساعة). Returns '' for under a minute.
window.QNA.formatArabicElapsedTime = function formatArabicElapsedTime(sinceIso, nowMs) {
  const since = Date.parse(sinceIso || '');
  if (Number.isNaN(since)) return '';
  const now = typeof nowMs === 'number' ? nowMs : Date.now();
  const minutes = Math.max(0, Math.floor((now - since) / 60000));
  if (minutes < 1) return '';
  const digits = typeof window.QNA.toArabicIndicDigits === 'function' ? window.QNA.toArabicIndicDigits : String;
  if (minutes < 60) {
    if (minutes === 1) return 'منذ دقيقة';
    if (minutes === 2) return 'منذ دقيقتين';
    return `منذ ${digits(minutes)} ${minutes <= 10 ? 'دقائق' : 'دقيقة'}`;
  }
  const hours = Math.floor(minutes / 60);
  if (hours === 1) return 'منذ ساعة';
  if (hours === 2) return 'منذ ساعتين';
  return `منذ ${digits(hours)} ${hours <= 10 ? 'ساعات' : 'ساعة'}`;
};
