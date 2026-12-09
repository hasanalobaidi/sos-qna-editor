// v3.11.49 — Hasan (2026-10-19): more logos in the header beside QNA (2, 3 or more), one centred group.
// Under «🏛️ الشعارات / الوزارات / أخرى» (the second logo, unchanged): «➕ إضافة شعار آخر» adds a row (category + logo +
// ✕). Same library (/api/gov-logos) and same cleaning / upload (prepareInfographicSecondLogo) as the second logo.
// Saved as values.extraLogos (write-infographic-builder-extra-logos.js); rows are rebuilt from it on reopen.
async function renderInfographicBuilderExtraLogos(afterEl) {
  if (!afterEl || !afterEl.parentElement) { console.warn('[QNA] extra logos: anchor missing'); return null; }
  document.getElementById('infographicBuilderExtraLogos')?.remove();
  const box = document.createElement('section');
  box.id = 'infographicBuilderExtraLogos';
  box.className = 'infographic-builder-logo-box infographic-builder-extra-logos';
  const list = document.createElement('div');
  list.className = 'infographic-builder-extra-logos__list';
  const add = document.createElement('button');
  add.type = 'button';
  add.className = 'infographic-builder-extra-logos__add';
  add.textContent = '➕ إضافة شعار آخر';
  const hint = document.createElement('div');
  hint.className = 'infographic-builder-logo-box__hint';
  hint.textContent = 'كل الشعارات مع شعار «قنا» مجموعة واحدة في الوسط';
  box.append(list, add, hint);
  afterEl.insertAdjacentElement('afterend', box);

  let data = {};
  try {
    const res = await fetch('/api/gov-logos');
    if (!res.ok) throw new Error(String(res.status));
    data = (await res.json()).categories || {};
  } catch (error) {
    console.warn('[QNA] extra logos: could not load logos', error);
    hint.textContent = 'تعذر تحميل قائمة الشعارات';
  }
  let saved = [];
  try { saved = JSON.parse((window.infographicValues && window.infographicValues.extraLogos) || '[]') || []; } catch (_) { saved = []; }
  const rows = [];
  const save = () => window.QNA.writeInfographicBuilderExtraLogos(rows.map((r) => r.value).filter((v) => v && v.src));
  const addRow = (value) => {
    const row = { value: value || null };
    const el = document.createElement('div');
    el.className = 'infographic-builder-extra-logos__row';
    const cat = document.createElement('select');
    const logo = document.createElement('select');
    const del = document.createElement('button');
    del.type = 'button'; del.className = 'infographic-builder-extra-logos__del'; del.textContent = '✕'; del.title = 'حذف هذا الشعار';
    cat.innerHTML = '<option value="">اختر التصنيف...</option>';
    let currentCat = '';
    for (const name of Object.keys(data)) {
      if (name === 'صور رسمية') continue;
      cat.append(new Option(name, name));
      if (value && value.source && (data[name] || []).some((l) => l.url === value.source)) currentCat = name;
    }
    const fill = (name, keep) => {
      logo.innerHTML = '<option value="">اختر الشعار...</option>';
      for (const l of data[name] || []) logo.append(new Option(l.name, l.url));
      logo.disabled = !name;
      if (keep) logo.value = keep;
    };
    fill(currentCat, value && value.source);
    cat.value = currentCat;
    cat.addEventListener('change', () => fill(cat.value, ''));
    logo.addEventListener('change', async () => {
      const url = logo.value;
      if (!url) { row.value = null; save(); return; }
      logo.disabled = true;
      hint.textContent = 'جاري تجهيز الشعار (إزالة الخلفية البيضاء)…';
      const src = await window.QNA.prepareInfographicSecondLogo(url);
      logo.disabled = false;
      hint.textContent = 'كل الشعارات مع شعار «قنا» مجموعة واحدة في الوسط';
      if (logo.value !== url) return; // another logo was chosen meanwhile
      row.value = { src, source: url };
      save();
    });
    del.addEventListener('click', () => { rows.splice(rows.indexOf(row), 1); el.remove(); save(); });
    el.append(cat, logo, del);
    window.QNA?.restoreBuilderUploadedLogoChoice?.(logo, value); // v3.11.74: uploads come from «رفع شعار جديد»
    list.append(el);
    rows.push(row);
    return row;
  };
  for (const v of saved) if (v && v.src) addRow(v);
  add.addEventListener('click', () => addRow(null));
  window.QNA?.installBuilderAppendLogoUpload?.(box, add, addRow, save); // v3.11.74: one upload button, below «إضافة شعار آخر»
  return box;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.renderInfographicBuilderExtraLogos = renderInfographicBuilderExtraLogos;
}
if (typeof module !== 'undefined' && module.exports) module.exports = renderInfographicBuilderExtraLogos;
