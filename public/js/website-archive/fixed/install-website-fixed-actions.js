// v3.14.270 — Clicks on the «ثوابت الموقع» buttons of the archive cards. deps = { getFile(id), uiLang, showToast, reload }.
// One function per file (QNA rule).
window.QNA = window.QNA || {};

window.QNA.installWebsiteFixedActions = function installWebsiteFixedActions(grid, deps) {
  const { getFile, uiLang, showToast, reload } = deps;
  const en = uiLang === 'en';
  grid.addEventListener('click', async (event) => {
    const button = event.target.closest('[data-website-fixed]');
    const card = button && button.closest('.card');
    if (!card) return;
    const file = getFile(card.id.replace(/^card-/, ''));
    if (!file) return;
    const action = button.dataset.websiteFixed;
    let change = { section: '' };
    let done = en ? '✓ Removed. The post is still in the website archive.' : '✓ أزيل من الثوابت، والمنشور باقٍ في ارشيف الموقع';
    if (action === 'add') {
      change = await window.QNA.askWebsiteFixedSection(uiLang);
      if (!change) return;
      const picked = window.QNA.getWebsiteFixedSections().find(s => s.id === change.section);
      done = en ? `✓ Added to Fixed website posts · ${picked.en}` : `✓ أضيف إلى ثوابت الموقع · ${picked.ar}`;
    } else if (action === 'rename') {
      const name = await window.QNA.askWebsiteFixedName(file.metadata && file.metadata.fixedName, uiLang);
      if (name === null) return;
      change = { name };
      done = en ? '✓ Name saved' : '✓ حُفظ الاسم';
    }
    button.disabled = true;
    try {
      await window.QNA.saveWebsiteFixedPost(file.id, change);
      showToast(done);
      await reload();
    } catch (err) {
      button.disabled = false;
      showToast((en ? 'Not saved: ' : 'لم يتم الحفظ: ') + err.message);
    }
  });
};
