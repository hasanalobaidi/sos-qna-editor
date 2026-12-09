(function () {
  window.QNA = window.QNA || {};

  const MIGRATION_FLAG = 'officeMigration';
  const NAME_PARAM = 'officeName';
  const EMAIL_PARAM = 'officeEmail';

  function cleanName(value) {
    return String(value || '').replace(/\s+/g, ' ').trim().slice(0, 80);
  }

  function cleanEmail(value) {
    return String(value || '').replace(/\s+/g, '').trim().toLowerCase().slice(0, 120);
  }

  function isQnaEmail(value) {
    return /^[a-z0-9._%+-]+@qna\.org\.qa$/i.test(String(value || '').trim());
  }

  function readMigrationProfile() {
    const params = new URLSearchParams(window.location.search || '');
    if (params.get(MIGRATION_FLAG) !== '1') return null;
    const name = cleanName(params.get(NAME_PARAM));
    const email = cleanEmail(params.get(EMAIL_PARAM));
    if (!name || !isQnaEmail(email)) return null;
    return { name, email, source: 'office' };
  }

  function clearMigrationQuery() {
    const url = new URL(window.location.href);
    let changed = false;
    [MIGRATION_FLAG, NAME_PARAM, EMAIL_PARAM].forEach(key => {
      if (url.searchParams.has(key)) {
        url.searchParams.delete(key);
        changed = true;
      }
    });
    if (changed && window.history && window.history.replaceState) {
      window.history.replaceState({}, document.title, url.toString());
    }
  }

  window.QNA.getPendingOfficeMigrationProfile = readMigrationProfile;
  window.QNA.clearOfficeMigrationQuery = clearMigrationQuery;
})();
