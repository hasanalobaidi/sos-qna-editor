// v3.10.97 — «🏛️ الشعارات / الوزارات / أخرى» for the builder: an optional second logo beside the
// QNA logo (QNA is always there). Same library as the Post panel (/api/gov-logos); Post code untouched.
async function renderInfographicBuilderLogoPicker(afterEl) {
  if (!afterEl || !afterEl.parentElement) { console.warn('[QNA] builder logo picker: anchor missing'); return null; }
  const old = document.getElementById('infographicBuilderLogoBox');
  if (old) old.remove();
  const box = document.createElement('section');
  box.id = 'infographicBuilderLogoBox';
  box.className = 'infographic-builder-logo-box';
  const title = document.createElement('div');
  title.className = 'infographic-builder-logo-box__title';
  title.textContent = '🏛️ الشعارات / الوزارات / أخرى';
  const hint = document.createElement('div');
  hint.className = 'infographic-builder-logo-box__hint';
  hint.textContent = 'شعار ثانٍ بجانب شعار «قنا» (اختياري)';
  const cat = document.createElement('select');
  cat.id = 'infographicBuilderLogoCategory';
  const logo = document.createElement('select');
  logo.id = 'infographicBuilderLogoSelect';
  logo.disabled = true;
  const clear = document.createElement('button');
  clear.type = 'button';
  clear.className = 'infographic-builder-logo-box__clear';
  clear.textContent = 'بدون شعار ثانٍ';
  box.append(title, hint, cat, logo, clear);
  afterEl.insertAdjacentElement('afterend', box);

  let data = {};
  try {
    const res = await fetch('/api/gov-logos');
    if (!res.ok) throw new Error(String(res.status));
    data = (await res.json()).categories || {};
  } catch (error) {
    console.warn('[QNA] builder logo picker: could not load logos', error);
    hint.textContent = 'تعذر تحميل قائمة الشعارات';
  }
  // The picker remembers the library file; the canvas gets the cleaned copy (no white, trimmed).
  const current = (window.infographicValues && (window.infographicValues.ministryLogoSource || window.infographicValues.ministryLogo)) || '';
  cat.innerHTML = '<option value="">اختر التصنيف...</option>';
  let currentCat = '';
  for (const name of Object.keys(data)) {
    if (name === 'صور رسمية') continue;
    cat.append(new Option(name, name));
    if (current && (data[name] || []).some((l) => l.url === current)) currentCat = name;
  }
  const fill = (name, keep) => {
    logo.innerHTML = '<option value="">اختر الشعار...</option>';
    for (const l of data[name] || []) logo.append(new Option(l.name, l.url));
    logo.disabled = !name;
    if (keep) logo.value = keep;
  };
  if (currentCat) { cat.value = currentCat; fill(currentCat, current); }
  const apply = async (url) => {
    window.infographicValues ||= {};
    hint.textContent = url ? 'جاري تجهيز الشعار (إزالة الخلفية البيضاء)…' : 'شعار ثانٍ بجانب شعار «قنا» (اختياري)';
    logo.disabled = true;
    const clean = url ? await window.QNA.prepareInfographicSecondLogo(url) : '';
    logo.disabled = !cat.value;
    if (logo.value !== (url || '')) return; // another logo was chosen meanwhile
    const prev = { ministryLogo: window.infographicValues.ministryLogo, ministryLogoSource: window.infographicValues.ministryLogoSource }; // v3.11.66
    window.infographicValues.ministryLogo = clean;
    window.infographicValues.ministryLogoSource = url || '';
    const id = window.state && window.state.template;
    if (id) {
      window.infographicValuesByTemplate ||= {};
      window.infographicValuesByTemplate[id] ||= {};
      window.infographicValuesByTemplate[id].ministryLogo = clean;
      window.infographicValuesByTemplate[id].ministryLogoSource = url || '';
    }
    hint.textContent = url && clean === url ? 'تعذر تنظيف الشعار — استُخدم كما هو' : 'شعار ثانٍ بجانب شعار «قنا» (اختياري)';
    window.QNA.pushInfographicBuilderValuesToFrame();
    if (clean) window.QNA.revertBuilderSecondLogoIfTooWide?.(prev); // v3.11.66: not wider than the infographic
  };
  cat.addEventListener('change', () => fill(cat.value, ''));
  logo.addEventListener('change', () => apply(logo.value));
  clear.addEventListener('click', () => { cat.value = ''; fill('', ''); apply(''); });
  return box;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.renderInfographicBuilderLogoPicker = renderInfographicBuilderLogoPicker;
}
if (typeof module !== 'undefined' && module.exports) module.exports = renderInfographicBuilderLogoPicker;
