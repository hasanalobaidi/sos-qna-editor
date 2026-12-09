// v3.10.70 — Moves the AI plates in the «خلفية الإنفوجرافيك» dropdown into their own group
// «— خلفيات مولّدة بالذكاء الاصطناعي —» at the end, and adds any that are missing. Keeps the selection.
function groupGeneratedBackgroundOptions(select) {
  if (!select) return;
  const generated = (window.QNA && window.QNA.generatedInfographicBackgrounds) || [];
  const current = select.value;
  let group = select.querySelector('optgroup[data-ai-generated="1"]');
  if (!generated.length) { if (group) group.remove(); return; }
  if (!group) {
    group = document.createElement('optgroup');
    group.dataset.aiGenerated = '1';
    group.label = '— خلفيات مولّدة بالذكاء الاصطناعي —';
    select.appendChild(group);
  }
  generated.forEach((item) => {
    let option = Array.from(select.options).find((opt) => opt.value === item.id);
    if (!option) {
      option = document.createElement('option');
      option.value = item.id;
      option.textContent = item.nameAr;
    }
    group.appendChild(option);
  });
  if (current) select.value = current;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.groupGeneratedBackgroundOptions = groupGeneratedBackgroundOptions;
}
if (typeof module !== 'undefined' && module.exports) module.exports = groupGeneratedBackgroundOptions;
