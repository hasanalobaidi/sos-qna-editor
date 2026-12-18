// v3.14.85 — «افتتاحيات الصحف»: each newspaper logo may appear only ONCE (Hasan, 28 Nov 2026: «we will prevent using
// same newspaper logo twice, each newspaper should use its logo one time»). Finds newspapers used by more than one
// box. «شعار صحيفة مخصص» (custom upload) boxes are compared by their uploaded image, so two different custom logos
// are fine. Returns [{ paperId, boxes: [1-based box numbers] }] (empty = all unique). Pure (B1), one function (A1).

function findEditorialsDuplicatePapers(items) {
  var seen = {};
  (Array.isArray(items) ? items : []).forEach(function (it, i) {
    if (!it) return;
    var id = String(it.paperId || 'sharq');
    var key = id === 'custom' ? 'custom:' + String(it.customLogoUrl || '') : id;
    if (id === 'none' || (id === 'custom' && !it.customLogoUrl)) return; // no logo yet («بدون شعار» / custom not uploaded)
    (seen[key] = seen[key] || { paperId: id, boxes: [] }).boxes.push(i + 1);
  });
  return Object.keys(seen).map(function (k) { return seen[k]; }).filter(function (d) { return d.boxes.length > 1; });
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.findEditorialsDuplicatePapers = findEditorialsDuplicatePapers;
}
if (typeof module !== 'undefined' && module.exports) module.exports = findEditorialsDuplicatePapers;
