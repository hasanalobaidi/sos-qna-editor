// v3.14.140 — «الثوابت» manual export: lists the data fields that were not filled (empty, or still exactly the
// template starting value), using getFixedInfographicExportRules(). Pure: meta + values in, [{ key, label }] out.
// values[key] = what the editor's input holds now. Card lists (itemsJson): '__DEFAULT__', no card, or a card
// without text → one entry per empty card. One function per file (QNA rule).

function findFixedInfographicMissingFields(meta, values, rules) {
  var out = [];
  if (!meta || !meta.fields || !rules) return out;
  var vals = values || {};
  Object.keys(meta.fields).forEach(function (key) {
    var field = meta.fields[key];
    if (!field || typeof field !== 'object') return;
    if (rules.ignoreKeys.indexOf(key) !== -1) return;
    var label = field.label || key;
    var raw = vals[key];
    var value = String(raw == null ? '' : raw).trim();

    if (rules.itemsKeys.indexOf(key) !== -1) {
      var items = null;
      if (value && value !== '__DEFAULT__') { try { items = JSON.parse(value); } catch (e) { items = null; } }
      if (!Array.isArray(items) || !items.length) { out.push({ key: key, label: 'البطاقات (لم تُعبّأ)' }); return; }
      items.forEach(function (item, i) {
        if (!item || !String(item.text == null ? '' : item.text).trim()) out.push({ key: key, label: 'البطاقة ' + (i + 1) + ' (فارغة)' });
      });
      return;
    }

    if (rules.checkTypes.indexOf(field.type || 'text') === -1) return;
    // v3.14.143 (Carbon review): «Top 5» rows — a side with fewer than 5 companies (4 Nov: 4 losers) leaves the
    // last rows empty. Same rule as the server (get-qse-top-five-expected-count.js): rows past min(5, count) may
    // be empty; with no whole-number count every row is still required.
    var rank = rules.rankSlot && rules.rankSlot.exec(key);
    if (rank && !value) {
      var countText = String(vals[rank[1] + 's_count'] == null ? '' : vals[rank[1] + 's_count']).trim();
      var sideCount = /^\d+$/.test(countText) ? Number(countText) : -1; // empty / «—» / text → every row required
      if (sideCount >= 0 && Number(rank[2]) >= Math.min(5, sideCount)) return;
    }
    if (!value) { out.push({ key: key, label: label + ' (فارغ)' }); return; }
    var realDefault = rules.realDefaultKeys.some(function (re) { return re.test(key); });
    var start = String(field.default == null ? '' : field.default).trim();
    if (!realDefault && start && value === start) out.push({ key: key, label: label + ' (' + value + ')' });
  });
  return out;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.findFixedInfographicMissingFields = findFixedInfographicMissingFields;
}
if (typeof module !== 'undefined' && module.exports) module.exports = findFixedInfographicMissingFields;
