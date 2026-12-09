window.QNA = window.QNA || {};

// Renders the editor panel in the sidebar for Gulf Cup 27 Standings: round selector, subtitle, sync button, and both group tables.
window.QNA.renderGulfStandingsPanel = async function renderGulfStandingsPanel(container, meta) {
  if (!container) return;
  container.replaceChildren();

  const teamsG1 = [
    { id: 'ksa', nameAr: 'السعودية' },
    { id: 'kuw', nameAr: 'الكويت' },
    { id: 'irq', nameAr: 'العراق' },
    { id: 'oma', nameAr: 'عمان' }
  ];
  const teamsG2 = [
    { id: 'qat', nameAr: 'قطر' },
    { id: 'uae', nameAr: 'الإمارات' },
    { id: 'bhr', nameAr: 'البحرين' },
    { id: 'yem', nameAr: 'اليمن' }
  ];

  window.infographicValues = window.infographicValues || {};
  let currentRound = window.infographicValues.round || '1';
  let currentSubtitle = window.infographicValues.subtitle || `بعد انتهاء الجولة (${currentRound})`;

  let initialStandings = window.infographicValues.standings;
  if (typeof initialStandings === 'string' && initialStandings.trim()) {
    try { initialStandings = JSON.parse(initialStandings); } catch (_) { initialStandings = null; }
  }

  let group1Rows = (initialStandings && initialStandings.group1) || [
    { id: 'ksa', nameAr: 'السعودية', played: 1, won: 1, lost: 0, drawn: 0, forGoals: 1, against: 0, goalDiff: 1, points: 3 },
    { id: 'irq', nameAr: 'العراق',   played: 1, won: 0, lost: 0, drawn: 1, forGoals: 1, against: 1, goalDiff: 0, points: 1 },
    { id: 'oma', nameAr: 'عمان',    played: 1, won: 0, lost: 0, drawn: 1, forGoals: 1, against: 1, goalDiff: 0, points: 1 },
    { id: 'kuw', nameAr: 'الكويت',   played: 1, won: 0, lost: 1, drawn: 0, forGoals: 0, against: 1, goalDiff: -1, points: 0 }
  ];

  let group2Rows = (initialStandings && initialStandings.group2) || [
    { id: 'uae', nameAr: 'الإمارات', played: 1, won: 1, lost: 0, drawn: 0, forGoals: 4, against: 0, goalDiff: 4, points: 3 },
    { id: 'qat', nameAr: 'قطر',     played: 1, won: 1, lost: 0, drawn: 0, forGoals: 2, against: 0, goalDiff: 2, points: 3 },
    { id: 'bhr', nameAr: 'البحرين',  played: 1, won: 0, lost: 1, drawn: 0, forGoals: 0, against: 2, goalDiff: -2, points: 0 },
    { id: 'yem', nameAr: 'اليمن',    played: 1, won: 0, lost: 1, drawn: 0, forGoals: 0, against: 4, goalDiff: -4, points: 0 }
  ];

  // Header & Controls box
  const headerBox = document.createElement('div');
  headerBox.style.cssText = 'margin-bottom:12px;padding:10px;background:#f9f9fb;border:1px solid #e2e2ea;border-radius:8px';

  // Round & Subtitle row
  const roundRow = document.createElement('div');
  roundRow.style.cssText = 'display:flex;gap:8px;margin-bottom:8px;align-items:center';

  const roundWrap = document.createElement('div');
  roundWrap.style.cssText = 'flex:0 0 85px';
  roundWrap.innerHTML = '<label style="display:block;font-size:11px;color:#555;margin-bottom:2px">الجولة:</label>';
  const roundInput = document.createElement('input');
  roundInput.type = 'number';
  roundInput.min = '1';
  roundInput.max = '3';
  roundInput.value = currentRound;
  roundInput.style.cssText = 'width:100%;padding:4px 6px;border:1px solid #8A1538;border-radius:6px;text-align:center;font-weight:bold';
  roundWrap.appendChild(roundInput);

  const subWrap = document.createElement('div');
  subWrap.style.cssText = 'flex:1';
  subWrap.innerHTML = '<label style="display:block;font-size:11px;color:#555;margin-bottom:2px">النص الفرعي:</label>';
  const subInput = document.createElement('input');
  subInput.type = 'text';
  subInput.value = currentSubtitle;
  subInput.style.cssText = 'width:100%;padding:4px 6px;border:1px solid #ccc;border-radius:6px;font-size:12px';
  subWrap.appendChild(subInput);

  roundRow.appendChild(roundWrap);
  roundRow.appendChild(subWrap);
  headerBox.appendChild(roundRow);

  // Sync button & status
  const syncBtn = document.createElement('button');
  syncBtn.type = 'button';
  syncBtn.textContent = '🔄 تحديث مباشر من المصدر الرسمي';
  syncBtn.style.cssText = 'width:100%;padding:7px;background:#8A1538;color:#fff;border:none;border-radius:6px;font-weight:bold;font-size:12px;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:6px';
  
  const statusMsg = document.createElement('div');
  statusMsg.style.cssText = 'font-size:11px;color:#1b7e28;margin-top:5px;text-align:center;line-height:1.4';
  statusMsg.textContent = '⏳ جاري المزامنة التلقائية مع أحدث النتائج...';

  headerBox.appendChild(syncBtn);
  headerBox.appendChild(statusMsg);
  container.appendChild(headerBox);

  // Tables container
  const tablesContainer = document.createElement('div');
  container.appendChild(tablesContainer);

  const syncToCanvas = () => {
    const data = window.QNA.readGulfStandingsPanel(tablesContainer);
    window.infographicValues.round = roundInput.value;
    window.infographicValues.subtitle = subInput.value;
    window.infographicValues.standings = JSON.stringify(data);
    window.infographicValues.group1 = data.group1;
    window.infographicValues.group2 = data.group2;
    if (typeof window.syncInfographicFrame === 'function') {
      window.syncInfographicFrame();
    }
  };

  const handleMove = (groupNum, index, dir) => {
    const current = window.QNA.readGulfStandingsPanel(tablesContainer);
    const targetGroup = groupNum === 1 ? current.group1 : current.group2;
    const newIdx = index + dir;
    if (newIdx < 0 || newIdx >= targetGroup.length) return;
    const [moved] = targetGroup.splice(index, 1);
    targetGroup.splice(newIdx, 0, moved);
    group1Rows = current.group1;
    group2Rows = current.group2;
    renderTables();
    syncToCanvas();
  };

  const renderTables = () => {
    tablesContainer.replaceChildren();
    tablesContainer.appendChild(
      window.QNA.buildGulfStandingsPanelGroup(1, 'المجموعة الأولى (Group A)', group1Rows, teamsG1, syncToCanvas, handleMove)
    );
    tablesContainer.appendChild(
      window.QNA.buildGulfStandingsPanelGroup(2, 'المجموعة الثانية (Group B)', group2Rows, teamsG2, syncToCanvas, handleMove)
    );
  };

  const performSync = async (force, silent) => {
    if (!silent) {
      syncBtn.disabled = true;
      syncBtn.textContent = '⏳ جاري المزامنة...';
      statusMsg.style.color = '#666';
      statusMsg.textContent = 'جلب نتائج المباريات الرسمية وحساب النقاط...';
    }

    const rNum = roundInput.value.trim() || '';
    const result = await window.QNA.syncGulfStandingsFromSchedule(rNum, force);
    syncBtn.disabled = false;
    syncBtn.textContent = '🔄 تحديث مباشر من المصدر الرسمي';

    if (result && result.ok) {
      if (result.round && !roundInput.value) {
        roundInput.value = result.round;
        subInput.value = `بعد انتهاء الجولة (${result.round})`;
      }
      group1Rows = result.group1;
      group2Rows = result.group2;
      renderTables();
      syncToCanvas();

      const timeStr = new Date().toLocaleTimeString('ar-QA', { hour: '2-digit', minute: '2-digit' });
      statusMsg.style.color = '#1b7e28';
      statusMsg.textContent = `✓ تم التحديث التلقائي بنجاح (${result.sourceName} — ${timeStr})`;
    } else if (!silent) {
      statusMsg.style.color = '#c00';
      statusMsg.textContent = (result && result.error) || 'تعذّرت المزامنة';
    }
  };

  roundInput.addEventListener('input', () => {
    const r = roundInput.value.trim();
    if (r) {
      subInput.value = `بعد انتهاء الجولة (${r})`;
    }
    syncToCanvas();
  });

  roundInput.addEventListener('change', () => {
    performSync(false, false);
  });

  subInput.addEventListener('input', syncToCanvas);

  syncBtn.addEventListener('click', () => {
    performSync(true, false);
  });

  renderTables();
  syncToCanvas();

  // Auto-sync on initial panel load
  performSync(false, true);

  // Background auto-refresh polling every 60 seconds while panel remains in DOM
  const pollTimer = setInterval(() => {
    if (!document.body.contains(container)) {
      clearInterval(pollTimer);
      return;
    }
    performSync(false, true);
  }, 60000);
};
