// v3.14.192 — «التداولات العقارية الأسبوعية» (editor side): a dropdown above the «نوع العمارات» input
// (#info_field_mixed_building_type) with the usual types — متنوعة (default) · سكنية · تجارية · سكنية تجارية — and
// «✍️ كتابة يدوية» (the editor types any type or a full label in the input). Choosing a type writes it into the input and
// sends 'input' + 'change' so the preview and export follow; typing in the input moves the dropdown to the matching type
// or to «كتابة يدوية». An empty input on a fresh template is set to «متنوعة». One function per file (Rule A1).

function installRealestateWeeklyBuildingTypeSelect() {
  if (typeof document === 'undefined' || window.__qnaRealestateBuildingTypeSelect) return;
  window.__qnaRealestateBuildingTypeSelect = true;
  const TYPES = ['متنوعة', 'سكنية', 'تجارية', 'سكنية تجارية'];
  const MANUAL = '__manual__';
  const sync = (select, input) => {
    const value = input.value.replace(/\s+/g, ' ').trim();
    select.value = TYPES.includes(value) ? value : MANUAL;
  };
  const attach = () => {
    const input = document.getElementById('info_field_mixed_building_type');
    if (!input || input.dataset.qnaTypeSelect === '1') return;
    input.dataset.qnaTypeSelect = '1';
    const select = document.createElement('select');
    select.id = 'qna-realestate-weekly-building-type';
    select.dir = 'rtl';
    select.style.cssText = 'width:100%;padding:8px;margin:0 0 6px;border:1px solid #b8dabc;border-radius:8px;background:#fff;font:inherit;';
    for (const type of TYPES) select.append(new Option('عمارات ' + type, type));
    select.append(new Option('✍️ كتابة يدوية (اكتب النوع في الخانة)', MANUAL));
    input.before(select);
    if (!input.value.trim()) {
      input.value = TYPES[0];
      input.dispatchEvent(new Event('input', { bubbles: true }));
      input.dispatchEvent(new Event('change', { bubbles: true }));
    }
    sync(select, input);
    select.addEventListener('change', () => {
      if (select.value === MANUAL) { input.focus(); input.select(); return; }
      input.value = select.value;
      input.dispatchEvent(new Event('input', { bubbles: true }));
      input.dispatchEvent(new Event('change', { bubbles: true }));
    });
    input.addEventListener('input', () => sync(select, input));
    input.addEventListener('change', () => sync(select, input)); // v3.14.193 (Carbon review)
  };
  const observer = new MutationObserver(attach);
  if (document.body) observer.observe(document.body, { childList: true, subtree: true });
  attach();
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installRealestateWeeklyBuildingTypeSelect = installRealestateWeeklyBuildingTypeSelect;
  installRealestateWeeklyBuildingTypeSelect();
}
if (typeof module !== 'undefined' && module.exports) module.exports = installRealestateWeeklyBuildingTypeSelect;
