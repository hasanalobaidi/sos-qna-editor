// v3.12.11 — «أسعار المعادن اليوم»: fill the three «نسبة التغير» fields once today's prices are in.
// today's sell (fields sell0 / sell1 / sell2, just filled from the QNA bulletin or the paste box) is compared
// with the sell of the previous working day's QNA bulletin (findMetalsDailyPreviousBulletin).
// Rules: the three fields are emptied first, so a change from another date never survives; nothing is
// invented — no previous bulletin, or a price that is not a number, leaves that field empty with a red
// note; a reply that arrives after the editor changed template or date is dropped.
// The values go through the shared applyMetalPricesData, so the panel, the preview and the archive all
// get them like any other field. One function per file (Rule A1).

async function fillMetalsDailyChanges(isoDate) {
  const TEMPLATE = 'infographic-metals-daily';
  const QNA = window.QNA || {};
  if (!window.state || window.state.template !== TEMPLATE) return false;
  const status = QNA.showMetalsDailyChangeStatus || function () {};
  // requested = the date the editor picked (may be empty); only a picked date is part of the stale-reply guard.
  const requested = isoDate || (typeof QNA.getSelectedInfographicIsoDate === 'function' ? QNA.getSelectedInfographicIsoDate() : '') || '';
  const iso = requested || new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Qatar' }).format(new Date());
  const metalNames = { change1: 'الذهب', change2: 'الفضة', change0: 'البلاتين' };
  window.infographicValues = window.infographicValues || {};
  const byTemplate = window.infographicValuesByTemplate && (window.infographicValuesByTemplate[TEMPLATE] = window.infographicValuesByTemplate[TEMPLATE] || {});
  for (const key of Object.keys(metalNames)) {
    const input = document.getElementById('info_field_' + key);
    if (input) { input.value = ''; input.dispatchEvent(new Event('input', { bubbles: true })); }
    window.infographicValues[key] = '';
    if (byTemplate) byTemplate[key] = '';
  }
  status('⏳ جاري جلب نشرة يوم العمل السابق من وكالة قنا لحساب نسبة التغير…', 'busy');
  const previous = typeof QNA.findMetalsDailyPreviousBulletin === 'function' ? await QNA.findMetalsDailyPreviousBulletin(iso) : null;
  if (typeof QNA.isCurrentAutoFillTarget === 'function' && !QNA.isCurrentAutoFillTarget([TEMPLATE], requested || null)) return false;
  if (!previous) {
    status('⚠️ لم يُعثر على نشرة قنا ليوم العمل السابق لتاريخ ' + iso + ' — أدخل نسبة التغير يدوياً لكل معدن.', 'warn');
    if (typeof window.syncInfographicFrame === 'function') { try { window.syncInfographicFrame(); } catch (_) {} }
    return false;
  }
  const changes = {};
  const missing = [];
  for (const key of Object.keys(metalNames)) {
    const sellKey = 'sell' + key.slice(-1);
    const value = (QNA.getMetalsDailyChange || (() => ''))(window.infographicValues[sellKey], previous.metals[sellKey]);
    if (value) changes[key] = value;
    else missing.push(metalNames[key]);
  }
  if (Object.keys(changes).length && typeof QNA.applyMetalPricesData === 'function') {
    QNA.applyMetalPricesData({ metals: changes });
  }
  const basis = 'سعر البيع مقارنة بنشرة ' + previous.isoDate;
  if (missing.length) {
    status('⚠️ تعذر حساب نسبة التغير لـ: ' + missing.join('، ') + ' — أدخلها يدوياً. (' + basis + ')', 'warn');
    return false;
  }
  status('✓ تم حساب نسبة التغير (' + basis + '): الذهب ' + changes.change1 + ' ٪، الفضة ' + changes.change2 + ' ٪، البلاتين ' + changes.change0 + ' ٪', 'ok');
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.fillMetalsDailyChanges = fillMetalsDailyChanges;
}
if (typeof module !== 'undefined' && module.exports) module.exports = fillMetalsDailyChanges;
