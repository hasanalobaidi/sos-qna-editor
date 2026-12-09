function renderInfographicsTemplatesSubmenu(container, activeId, onSelect) {
  if (!container) return;

  const existingSubmenu = document.getElementById('infographicsTemplatesSubmenuBox');
  if (existingSubmenu) existingSubmenu.remove();

  const sectionSelect = document.getElementById('infographicSectionSelect');
  const currentSection = sectionSelect?.value || 'general';

  const getter = window.getInfographicsTemplatesList || (window.QNA && window.QNA.getInfographicsTemplatesList);
  let templates = getter ? getter(currentSection) : [
    { id: 'infographic-single-statement', nameAr: 'تصريح مسؤول واحد', icon: '👤' },
    { id: 'infographic-double-statement', nameAr: 'تصريح مسؤولين اثنين', icon: '👥' },
    { id: 'infographic-lower-image-report', nameAr: 'نموذج ١ (محاور مع صورة سفلية)', icon: '📑' }
  ];

  // Guard: this submenu is only ever rendered for «عام» templates (sport and الثوابت
  // have their own menus), but the section <select> can still be showing a stale value
  // at this point - the active template writes it back a few lines later in
  // select-general-infographic.js. Falling back to the «عام» list keeps the menu from
  // coming up blank in that window.
  if (templates.length === 0 && activeId && getter) {
    const general = getter('general');
    if (general.some(tpl => tpl.id === activeId)) templates = general;
  }

  const submenuBox = document.createElement('div');
  submenuBox.id = 'infographicsTemplatesSubmenuBox';
  submenuBox.className = 'infographics-templates-submenu-box';
  submenuBox.style.cssText = 'margin-bottom:18px;padding:14px;border:1.5px solid #8A1538;border-radius:12px;background:#ffffff;box-shadow:0 2px 10px rgba(138,21,56,0.06)';

  // Section Header
  const header = document.createElement('div');
  header.style.cssText = 'display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;border-bottom:1px solid rgba(138,21,56,0.15);padding-bottom:8px';

  const title = document.createElement('div');
  title.style.cssText = 'font-weight:bold;color:#8A1538;font-size:14px;display:flex;align-items:center;gap:6px';
  title.textContent = '📋 قائمة قوالب الإنفوجرافيك';

  const sectionBadge = document.createElement('span');
  sectionBadge.style.cssText = 'font-size:11px;background:#f5e8ed;color:#8A1538;padding:3px 8px;border-radius:6px;font-weight:bold';
  const secName = sectionSelect?.options[sectionSelect.selectedIndex]?.text || currentSection;
  sectionBadge.textContent = secName;

  header.append(title, sectionBadge);
  submenuBox.appendChild(header);

  // Template List (Submenu Cards)
  const listWrap = document.createElement('div');
  listWrap.style.cssText = 'display:flex;flex-direction:column;gap:8px;margin-bottom:14px';

  // A section with no templates of its own (المحليات / الاقتصاد as of v3.09.34) says so
  // rather than showing an empty bordered card that reads like a loading failure.
  if (templates.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'infographics-submenu-empty';
    empty.style.cssText = 'padding:14px 10px;text-align:center;color:#888888;font-size:12.5px';
    empty.textContent = 'لا توجد قوالب في هذا القسم بعد.';
    listWrap.appendChild(empty);
  }

  templates.forEach(tpl => {
    const isCurrent = tpl.id === activeId;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'infographic-template-submenu-btn' + (isCurrent ? ' is-active' : '');
    btn.style.cssText = isCurrent
      ? 'display:flex;align-items:center;justify-content:space-between;width:100%;padding:10px 12px;border-radius:8px;border:1.5px solid #8A1538;background:#8A1538;color:#ffffff;font:inherit;font-weight:bold;cursor:pointer;text-align:right;transition:all 0.2s ease'
      : 'display:flex;align-items:center;justify-content:space-between;width:100%;padding:10px 12px;border-radius:8px;border:1px solid #e2e2e8;background:#fcfcfd;color:#333333;font:inherit;cursor:pointer;text-align:right;transition:all 0.2s ease';

    const leftPart = document.createElement('div');
    leftPart.style.cssText = 'display:flex;align-items:center;gap:8px';

    const iconSpan = document.createElement('span');
    iconSpan.style.fontSize = '17px';
    iconSpan.textContent = tpl.icon || '📄';

    const textSpan = document.createElement('span');
    textSpan.style.fontSize = '13.5px';
    textSpan.textContent = tpl.nameAr;

    leftPart.append(iconSpan, textSpan);

    const statusBadge = document.createElement('span');
    statusBadge.style.fontSize = '11px';
    if (isCurrent) {
      statusBadge.textContent = '✓ مفعل';
      statusBadge.style.cssText = 'background:rgba(255,255,255,0.25);padding:2px 7px;border-radius:4px';
    } else {
      statusBadge.textContent = 'اختيار';
      statusBadge.style.cssText = 'color:#888888;font-size:11px';
    }

    btn.append(leftPart, statusBadge);

    btn.addEventListener('click', () => {
      if (typeof onSelect === 'function') {
        onSelect(tpl.id);
      }
    });

    listWrap.appendChild(btn);
  });

  submenuBox.appendChild(listWrap);

  const isBgEligible = window.isBackgroundEligibleTemplate
    ? window.isBackgroundEligibleTemplate(activeId)
    : (activeId === 'infographic-single-statement' || activeId === 'infographic-double-statement' || activeId === 'infographic-lower-image-report');

  if (isBgEligible) {
    // Lower Image Mode Options («مع صورة أسفل» / «بدون صورة أسفل»)
    const modeContainer = document.createElement('div');
    modeContainer.style.cssText = 'border-top:1px dashed #d5d5de;padding-top:12px;margin-top:6px';

    const modeLabel = document.createElement('div');
    modeLabel.style.cssText = 'font-weight:bold;font-size:12.5px;color:#555555;margin-bottom:8px';
    modeLabel.textContent = 'نمط التوزيع صورة الخلفية:'; // v3.10.82 (Hasan): the background image is not always at the bottom

    const modeButtonsRow = document.createElement('div');
    modeButtonsRow.style.cssText = 'display:flex;gap:8px';

    const currentBgId = window.infographicValues?.backgroundId || 'clean';
    const isClean = currentBgId === 'clean';

    // Button 1: With Lower Image
    const btnWithLower = document.createElement('button');
    btnWithLower.type = 'button';
    btnWithLower.id = 'btnModeWithLowerImage';
    btnWithLower.className = !isClean ? 'btn-mode is-active' : 'btn-mode';
    btnWithLower.style.cssText = !isClean
      ? 'flex:1;padding:8px;border-radius:6px;border:1px solid #8A1538;background:#8A1538;color:#ffffff;font:inherit;font-size:12px;font-weight:bold;cursor:pointer'
      : 'flex:1;padding:8px;border-radius:6px;border:1px solid #d0d0d8;background:#f5f5f7;color:#333333;font:inherit;font-size:12px;cursor:pointer';
    btnWithLower.textContent = '🖼️ مع صورة أسفل';
    btnWithLower.addEventListener('click', () => {
      if (typeof window.toggleInfographicLowerImageMode === 'function') {
        window.toggleInfographicLowerImageMode('with-lower-image');
      }
    });

    // Button 2: Without Lower Image
    const btnWithoutLower = document.createElement('button');
    btnWithoutLower.type = 'button';
    btnWithoutLower.id = 'btnModeWithoutLowerImage';
    btnWithoutLower.className = isClean ? 'btn-mode is-active' : 'btn-mode';
    btnWithoutLower.style.cssText = isClean
      ? 'flex:1;padding:8px;border-radius:6px;border:1px solid #8A1538;background:#8A1538;color:#ffffff;font:inherit;font-size:12px;font-weight:bold;cursor:pointer'
      : 'flex:1;padding:8px;border-radius:6px;border:1px solid #d0d0d8;background:#f5f5f7;color:#333333;font:inherit;font-size:12px;cursor:pointer';
    btnWithoutLower.textContent = '📄 بدون صورة أسفل';
    btnWithoutLower.addEventListener('click', () => {
      if (typeof window.toggleInfographicLowerImageMode === 'function') {
        window.toggleInfographicLowerImageMode('without-lower-image');
      }
    });

    modeButtonsRow.append(btnWithLower, btnWithoutLower);
    modeContainer.append(modeLabel, modeButtonsRow);
    submenuBox.appendChild(modeContainer);
  }

  container.prepend(submenuBox);
}

if (typeof window !== 'undefined') {
  window.renderInfographicsTemplatesSubmenu = renderInfographicsTemplatesSubmenu;
  if (!window.QNA) window.QNA = {};
  window.QNA.renderInfographicsTemplatesSubmenu = renderInfographicsTemplatesSubmenu;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = renderInfographicsTemplatesSubmenu;
}
