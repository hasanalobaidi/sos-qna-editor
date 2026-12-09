function renderInfographicBackgroundSelector(container, meta) {
  if (!container) return;
  const existing = document.getElementById('infographicBackgroundSection');
  if (existing) existing.remove();

  const isEligible = window.isBackgroundEligibleTemplate
    ? window.isBackgroundEligibleTemplate(meta?.name, meta)
    : (meta?.name && meta.name.startsWith('infographic-') && !meta.name.includes('sport'));

  if (!isEligible) return;

  const section = document.createElement('section');
  section.id = 'infographicBackgroundSection';
  section.className = 'field infographic-background-section';
  section.style.cssText = 'margin-top:16px;padding:12px;border:1px solid #c9a050;border-radius:10px;background:#fffdfa';

  const label = document.createElement('label');
  label.htmlFor = 'infographicBackgroundSelect';
  label.style.cssText = 'display:block;font-weight:bold;color:#8A1538;margin-bottom:8px;font-size:14px';
  label.textContent = '🖼️ خلفية الإنفوجرافيك (محلي / اقتصاد / عام)';

  const select = document.createElement('select');
  select.id = 'infographicBackgroundSelect';
  select.style.cssText = 'width:100%;padding:10px;border:1px solid #8A1538;border-radius:8px;background:white;color:#333;font:inherit';

  const getter = window.getInfographicBackgrounds || (window.QNA && window.QNA.getInfographicBackgrounds);
  const list = getter ? getter() : [];

  const optGroupClean = document.createElement('optgroup');
  optGroupClean.label = '— بدون صورة سفلية (مساحة كاملة للنص) —';

  const optGroupLandmarks = document.createElement('optgroup');
  optGroupLandmarks.label = '— مع صورة سفلية (معالم ومرافق) —';

  list.forEach(item => {
    const opt = document.createElement('option');
    opt.value = item.id;
    opt.textContent = item.nameAr;
    if (item.type === 'clean') {
      optGroupClean.appendChild(opt);
    } else {
      optGroupLandmarks.appendChild(opt);
    }
  });

  select.appendChild(optGroupClean);
  select.appendChild(optGroupLandmarks);

  const currentBgId = window.infographicValues?.backgroundId || (meta?.defaultBackgroundId || 'clean');
  select.value = currentBgId;

  select.addEventListener('change', () => {
    if (typeof window.applyInfographicBackground === 'function') {
      window.applyInfographicBackground(select.value);
    }
  });

  section.appendChild(label);
  section.appendChild(select);
  container.appendChild(section);
  window.QNA?.positionInfographicBackgroundBeforeReadyMade?.();

  // Ensure current value is set in values
  if (!window.infographicValues?.backgroundImage) {
    const defaultBg = list.find(item => item.id === select.value) || list[0];
    if (defaultBg) {
      window.infographicValues.backgroundImage = defaultBg.url;
      window.infographicValues.backgroundId = defaultBg.id;
    }
  }
  window.QNA?.polishInfographicImageLibrarySelect?.(section, select, label);
  window.QNA?.installInfographicImageLibrarySearch?.(section, select); // v3.11.64: search in «مكتبة الصور»
}

if (typeof window !== 'undefined') {
  window.renderInfographicBackgroundSelector = renderInfographicBackgroundSelector;
  if (!window.QNA) window.QNA = {};
  window.QNA.renderInfographicBackgroundSelector = renderInfographicBackgroundSelector;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = renderInfographicBackgroundSelector;
}
