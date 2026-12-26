window.QNA = window.QNA || {};

// Editor panel for «بداية ونهاية المباراة» — shared by every competition that has one
// (دوري نجوم بنك الدوحة and خليجي 27). Labels come from the template's own meta.fields, so a
// national-team competition can say «المنتخب» where a league says «الفريق». Fixture sync, the
// stadium and the score. Everything the sync fills stays editable afterwards.
window.QNA.renderMatchStatePanel = async function renderMatchStatePanel(container, meta) {
  if (!container) return;
  container.replaceChildren();
  container.style.display = '';

  const [competitions, regions] = await Promise.all([
    window.QNA.loadSportClubs(), window.QNA.loadSportStadiums()
  ]);
  const competition = competitions.find(c => c.folder === meta.competitionFolder) || competitions[0];
  const region = regions.find(r => r.folder === meta.stadiumFolder) || regions[0];
  if (!competition) { container.textContent = 'تعذّر تحميل شعارات الأندية.'; return; }

  const values = window.infographicValues || (window.infographicValues = {});
  const push = () => { if (window.syncInfographicFrame) window.syncInfographicFrame(); };

  const field = (labelText, node) => {
    const label = document.createElement('label');
    label.textContent = labelText;
    label.style.cssText = 'display:block;margin:12px 0 5px;font-weight:bold;color:#8A1538';
    container.append(label, node);
    return node;
  };
  const select = () => {
    const el = document.createElement('select');
    el.style.cssText = 'width:100%;padding:8px;border:1px solid #8A1538;border-radius:8px;background:#fff;font:inherit';
    return el;
  };

  // ---- fixture sync --------------------------------------------------------
  const box = document.createElement('div');
  box.style.cssText = 'border:1px solid #8A1538;border-radius:10px;padding:10px;margin-bottom:6px;background:#fff8fa';
  const title = document.createElement('div');
  title.textContent = 'مزامنة المباريات من المصدر الرسمي';
  title.style.cssText = 'font-weight:bold;color:#8A1538;margin-bottom:8px';
  const syncBtn = document.createElement('button');
  syncBtn.type = 'button';
  syncBtn.textContent = '🔄 جلب المباريات';
  syncBtn.style.cssText = 'padding:9px 14px;border:0;border-radius:8px;background:#8A1538;color:#fff;cursor:pointer;font:inherit;font-weight:bold';
  const fixtureSelect = select();
  fixtureSelect.style.marginTop = '8px';
  fixtureSelect.replaceChildren(new Option('— اجلب المباريات أولاً —', ''));
  const status = document.createElement('div');
  status.style.cssText = 'margin-top:8px;font-size:13px;color:#555;min-height:18px';
  status.textContent = 'اختر مباراة بعد الجلب، ثم عدّل ما تشاء.';
  box.append(title, syncBtn, fixtureSelect, status);
  container.append(box);

  // ---- fields --------------------------------------------------------------
  const stateSelect = field(meta.fields?.state?.label || 'حالة المباراة', select());
  for (const st of meta.states) stateSelect.append(new Option(st.titleAr, st.id));
  stateSelect.value = values.state || meta.states[0].id;

  const homeSelect = field(meta.fields?.homeClub?.label || 'الفريق (يمين)', select());
  window.QNA.renderSportClubOptions(homeSelect, competition, values.homeClub);
  const awaySelect = field(meta.fields?.awayClub?.label || 'الفريق (يسار)', select());
  window.QNA.renderSportClubOptions(awaySelect, competition, values.awayClub);

  const stadiumSelect = field(meta.fields?.stadium?.label || 'الملعب', select());
  if (region) window.QNA.renderStadiumOptions(stadiumSelect, region, values.stadium);

  const scoreWrap = document.createElement('div');
  scoreWrap.style.cssText = 'display:flex;gap:8px;align-items:center';
  const num = v => {
    const el = document.createElement('input');
    el.type = 'number'; el.min = '0'; el.value = v || '';
    el.style.cssText = 'width:70px;padding:8px;text-align:center;border:1px solid #b8dabc;border-radius:8px;background:#f2fff4;font:inherit';
    return el;
  };
  const homeScore = num(values.homeScore), awayScore = num(values.awayScore);
  const sep = document.createElement('span'); sep.textContent = ':'; sep.style.cssText = 'font-weight:bold;color:#8A1538';
  scoreWrap.append(homeScore, sep, awayScore);
  const scoreLabel = field('النتيجة (يمين : يسار)', scoreWrap);

  // the score only exists on states that print one
  const syncScoreVisibility = () => {
    const st = meta.states.find(s => s.id === stateSelect.value);
    const shows = !!(st && st.score && st.score !== 'none');
    scoreLabel.previousElementSibling.style.display = shows ? '' : 'none';
    scoreWrap.style.display = shows ? 'flex' : 'none';
  };

  const collect = () => {
    values.state = stateSelect.value;
    values.homeClub = homeSelect.value;
    values.awayClub = awaySelect.value;
    values.stadium = stadiumSelect.value;
    values.homeScore = homeScore.value;
    values.awayScore = awayScore.value;
    syncScoreVisibility();
    push();
  };
  for (const el of [stateSelect, homeSelect, awaySelect, stadiumSelect, homeScore, awayScore]) {
    el.addEventListener('change', collect);
    el.addEventListener('input', collect);
  }
  syncScoreVisibility();

  let fixtures = [];
  syncBtn.addEventListener('click', async () => {
    // A click the panel makes itself on open carries data-prefer="bundled": list the STORED official
    // schedule instantly, without touching the network. A real click always goes live.
    const prefer = syncBtn.dataset.prefer || '';
    delete syncBtn.dataset.prefer;
    syncBtn.disabled = true;
    const original = syncBtn.textContent;
    syncBtn.textContent = '… جارٍ الجلب';
    status.textContent = prefer ? 'جارٍ تحميل الجدول…' : 'جارٍ جلب المباريات…';
    const result = await window.QNA.syncMatchFixtures(meta.competitionFolder, meta.stadiumFolder, !prefer, prefer);
    syncBtn.disabled = false;
    syncBtn.textContent = original;
    if (!result.ok) {
      status.style.color = '#b00020';
      status.textContent = '⚠️ ' + result.error + ' — لم يتغيّر شيء.';
      return;
    }
    const prevMatchId = fixtures[Number(fixtureSelect.value)] ? fixtures[Number(fixtureSelect.value)].matchId : '';
    fixtures = result.fixtures;
    fixtureSelect.replaceChildren(new Option('— اختر المباراة —', ''));
    fixtures.forEach((f, i) => fixtureSelect.append(new Option(window.QNA.describeFixture(f), String(i))));
    if (prevMatchId) {
      const idx = fixtures.findIndex(f => f.matchId === prevMatchId);
      if (idx >= 0) fixtureSelect.value = String(idx);
    }
    // Where the list came from, always said plainly: live, the stored schedule on open, or the stored
    // schedule because the live pull failed (in which case the reason is shown).
    status.style.color = result.fromBundle && !prefer ? '#8a5a00' : '#1b6e2f';
    status.textContent = (result.fromBundle
        ? (prefer ? '📋 ' : '⚠️ تعذّر الجلب المباشر' + (result.liveError ? ' (' + result.liveError + ')' : '') + ' — عُرض بدلاً منه: ')
        : '✅ ')
      + fixtures.length + ' مباراة من: ' + (result.sourceName || '')
      + (result.fromBundle && prefer ? ' — جارٍ التحديث التلقائي…' : '')
      + (result.unmatchedVenues.length ? ' — ⚠️ ملاعب غير معروفة: ' + result.unmatchedVenues.join('، ') : '')
      + (result.notDrawnYet ? ' — ' + result.notDrawnYet + ' مباراة لم تُحدَّد أطرافها بعد' : '')
      + (result.timeNote ? ' — 🕒 ' + result.timeNote : '');

    if (prefer && meta.bundledSchedule) {
      // Auto-update: after instantly listing the stored schedule, check live official source in background
      setTimeout(() => {
        if (!syncBtn.disabled) syncBtn.click();
      }, 50);
    }
  });

  fixtureSelect.addEventListener('change', () => {
    const f = fixtures[Number(fixtureSelect.value)];
    if (!f) return;
    window.QNA.applyFixtureToValues(values, f);
    window.QNA.renderSportClubOptions(homeSelect, competition, values.homeClub);
    window.QNA.renderSportClubOptions(awaySelect, competition, values.awayClub);
    if (region) window.QNA.renderStadiumOptions(stadiumSelect, region, values.stadium);
    homeScore.value = values.homeScore;
    awayScore.value = values.awayScore;
    collect();
  });

  collect();

  // v3.09.52: a competition whose official schedule is stored with the code (meta.bundledSchedule) has
  // its match list the moment the panel opens. Nothing is applied to the card - the editor still picks.
  if (meta.bundledSchedule) {
    syncBtn.dataset.prefer = 'bundled';
    syncBtn.click();
  }
};
