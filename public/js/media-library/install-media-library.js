// Wires the picture library page: look, save a folder path, publish.
//
// Publishing to STABLE asks for confirmation and publishing to beta does not, because they are
// different acts: beta is where things are tried, and stable is the newsroom's live service with
// no rollback. The button says which one it is rather than relying on the admin remembering.
window.QNA = window.QNA || {};
window.QNA.installMediaLibrary = function installMediaLibrary() {
  const cards = document.getElementById('libraryCards');
  const status = document.getElementById('status');
  let cloudMode = false;
  const busy = state => {
    document.querySelectorAll('button').forEach(b => {
      // On the cloud page the publish buttons stay disabled whatever else happens: re-enabling
      // them after an action would offer a button that cannot work.
      b.disabled = state || (cloudMode && b.id !== 'btnRefresh');
    });
  };

  const call = async (payload) => {
    const res = await fetch('/api/media-library', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'same-origin',
      body: JSON.stringify(payload)
    });
    // requireLocalAdmin answers plain text, so the body is read as text and only then parsed —
    // response.json() on a refusal throws a parse error and hides the real reason.
    const raw = await res.text();
    try { return JSON.parse(raw); } catch { return { ok: false, error: raw || `HTTP ${res.status}` }; }
  };

  const refresh = async (message) => {
    status.textContent = message || 'جارٍ الفحص…';
    const result = await call({ action: 'status' });
    if (!result.ok) { status.textContent = result.error; return; }

    // Opened on the cloud service, the source folders cannot exist — they are folders on one
    // Mac. Saying so plainly beats "the folder was not found", which is true and sends the
    // admin to check a drive that was never the problem.
    const notice = document.getElementById('cloudNotice');
    cloudMode = Boolean(result.cloudMode);
    notice.hidden = !cloudMode;
    if (cloudMode) {
      notice.innerHTML = 'هذه الصفحة تعمل على <strong>الجهاز المحلي فقط</strong>. '
        + 'الصور موجودة في مجلدات على الماك، والنشر يحتاج git — وهو ما لا تملكه الخدمة السحابية. '
        + 'افتح: <code>http://localhost:5151/media-library</code>';
      document.getElementById('btnPublishBeta').disabled = true;
      document.getElementById('btnPublishStable').disabled = true;
      document.getElementById('btnSavePaths').disabled = true;
    }

    window.QNA.renderMediaLibraryStatus(cards, result.status);
    if (!message) status.textContent = '';
  };

  const chosen = () => [...cards.querySelectorAll('.library-card')]
    .filter(card => card.querySelector('.library-selected').checked)
    .map(card => card.dataset.library);

  const publish = async (target) => {
    const libraries = chosen();
    if (!libraries.length) { status.textContent = 'اختر مكتبة واحدة على الأقل.'; return; }
    if (target === 'stable' && !window.confirm(
      'سيتم نشر الصور على النسخة المستقرة التي يستخدمها المحررون الآن. هل تريد المتابعة؟')) return;

    busy(true);
    status.textContent = target === 'stable' ? 'جارٍ النشر إلى المستقر…' : 'جارٍ النشر إلى بيتا…';
    const result = await call({ action: 'publish', libraries, target });
    busy(false);

    if (!result.ok) { status.textContent = `فشل النشر: ${result.error}`; return; }
    status.textContent = result.pushed
      ? `تم النشر إلى ${result.branch} — سيظهر لدى المحررين خلال دقيقتين تقريباً.`
      : result.message;
    if (result.status) window.QNA.renderMediaLibraryStatus(cards, result.status);
  };

  document.getElementById('btnRefresh').addEventListener('click', () => refresh());
  document.getElementById('btnPublishBeta').addEventListener('click', () => publish('beta'));
  document.getElementById('btnPublishStable').addEventListener('click', () => publish('stable'));

  document.getElementById('btnSavePaths').addEventListener('click', async () => {
    const sources = {};
    for (const card of cards.querySelectorAll('.library-card')) {
      sources[card.dataset.library] = { source: card.querySelector('.library-source').value };
    }
    busy(true);
    const result = await call({ action: 'save-sources', sources });
    busy(false);
    if (!result.ok) { status.textContent = result.error; return; }
    window.QNA.renderMediaLibraryStatus(cards, result.status);
    status.textContent = 'تم حفظ المسارات.';
  });

  refresh();
};
