// v3.14.85 — «افتتاحيات الصحف»: no export / save while a newspaper is used twice (Hasan, 28 Nov 2026). Listens to
// every export/save button (ids starting «btnExport», capture phase on window — same way as the v3.10.45 English
// scope gate) and, only on the «افتتاحيات الصحف» templates, stops the click and says which boxes share a newspaper
// or still have no logo («بدون شعار (مؤقتاً)» / custom logo not uploaded). Duplicates are allowed while editing.
// Other templates are untouched. Installs itself once on load. One function per file (Rule A1).

function installEditorialsUniquePaperExportGate() {
  if (typeof window === 'undefined' || window.QNA.editorialsUniquePaperGateInstalled) return false;
  window.QNA.editorialsUniquePaperGateInstalled = true;
  window.addEventListener('click', function (event) {
    var target = event.target && event.target.closest ? event.target.closest('[id^="btnExport"]') : null;
    if (!target) return;
    var tpl = (window.state && window.state.template) || document.body.getAttribute('data-template') || '';
    if (String(tpl).indexOf('infographic-editorials-daily') !== 0) return;
    var vals = window.infographicValues || {};
    var items = [];
    try { items = JSON.parse(vals.itemsJson || '[]'); } catch (e) { items = []; }
    if (typeof window.QNA.findEditorialsDuplicatePapers !== 'function') return;
    var dups = window.QNA.findEditorialsDuplicatePapers(items);
    var noLogo = [];
    items.forEach(function (it, i) {
      if (it && (it.paperId === 'none' || (it.paperId === 'custom' && !it.customLogoUrl))) noLogo.push(i + 1);
    });
    if (!dups.length && !noLogo.length) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    var catalog = typeof window.QNA.getEditorialsNewspapersCatalog === 'function' ? window.QNA.getEditorialsNewspapersCatalog() : [];
    var name = function (id) {
      if (id === 'custom') return 'الشعار المخصص';
      var c = catalog.filter(function (x) { return x.id === id; })[0];
      return c ? c.labelAr : id;
    };
    var parts = [];
    if (dups.length) {
      parts.push('صحيفة مستخدمة أكثر من مرة — كل صحيفة تُستخدم مرة واحدة فقط:\n' + dups.map(function (d) { return '• ' + name(d.paperId) + ' — الصناديق ' + d.boxes.join(' و '); }).join('\n'));
    }
    if (noLogo.length) parts.push('صندوق بدون شعار صحيفة: ' + noLogo.join(' و ') + ' — اختر الصحيفة أو ارفع الشعار المخصص.');
    window.alert('لا يمكن الحفظ أو التصدير:\n\n' + parts.join('\n\n'));
  }, true);
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installEditorialsUniquePaperExportGate = installEditorialsUniquePaperExportGate;
  installEditorialsUniquePaperExportGate();
}
if (typeof module !== 'undefined' && module.exports) module.exports = installEditorialsUniquePaperExportGate;
