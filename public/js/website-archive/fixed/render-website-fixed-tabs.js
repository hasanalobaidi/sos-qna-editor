// v3.14.270 — The submenu of «ثوابت الموقع» (عام / قطر › الوزارات / اقتصاد / متفرقة) with the number of posts in each, above the cards.
// onSelect(sectionId) is called on a click. Removes the bar when section is ''. One function per file (QNA rule).
window.QNA = window.QNA || {};

window.QNA.renderWebsiteFixedTabs = function renderWebsiteFixedTabs(grid, files, section, uiLang, onSelect) {
  let bar = document.getElementById('websiteFixedTabs');
  if (!section) { if (bar) bar.remove(); return; }
  if (!bar) {
    bar = document.createElement('div');
    bar.id = 'websiteFixedTabs';
    bar.className = 'website-fixed-tabs';
    bar.setAttribute('role', 'group');
    bar.setAttribute('aria-label', uiLang === 'en' ? 'Fixed website posts sections' : 'أقسام ثوابت الموقع');
    grid.parentNode.insertBefore(bar, grid);
  }
  const sections = window.QNA.getWebsiteFixedSections();
  const count = (id) => (files || []).filter(f => f.metadata && f.metadata.fixedSection === id).length;
  const open = sections.find(s => s.id === section) || {};
  const topId = open.parent || open.id;
  const add = (row, id, label, active) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.dataset.section = id;
    b.className = 'website-fixed-tabs__tab' + (active ? ' is-active' : '');
    b.setAttribute('aria-pressed', active ? 'true' : 'false');
    b.textContent = label;
    b.addEventListener('click', () => onSelect(id));
    row.appendChild(b);
  };
  const en = uiLang === 'en';
  bar.textContent = '';
  sections.filter(s => !s.parent).forEach((s) => {
    const total = count(s.id) + sections.filter(c => c.parent === s.id).reduce((n, c) => n + count(c.id), 0);
    add(bar, s.id, `${en ? s.en : s.ar} (${total})`, s.id === topId);
  });
  // v3.14.279 (Hasan: «we will open the section Qatar, we will add the الوزارات section»): second line for the sections inside
  let sub = document.getElementById('websiteFixedSubTabs');
  if (sub) sub.remove();
  const inside = sections.filter(s => s.parent === topId);
  if (!inside.length) return;
  const top = sections.find(s => s.id === topId);
  sub = document.createElement('div');
  sub.id = 'websiteFixedSubTabs';
  sub.className = 'website-fixed-tabs website-fixed-tabs--sub';
  sub.setAttribute('role', 'group');
  sub.setAttribute('aria-label', en ? `Inside ${top.en}` : `داخل ${top.ar}`);
  add(sub, topId, `${en ? `${top.en} posts` : `منشورات ${top.ar}`} (${count(topId)})`, section === topId);
  inside.forEach(s => add(sub, s.id, `${en ? s.en : s.ar} (${count(s.id)})`, section === s.id));
  bar.after(sub);
};
