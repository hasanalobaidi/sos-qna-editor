window.QNA = window.QNA || {};

// The editor panel for «ترتيب الفرق بعد نهاية الجولة»: sync controls, the round spinner, and the
// 12 editable rows. Mirrors renderPrayerSyncControls - fetch from the official source, then edit.
window.QNA.renderStandingsPanel = async function renderStandingsPanel(container, meta) {
  if (!container) return;
  container.replaceChildren();
  container.style.display = '';

  const competitions = await window.QNA.loadSportClubs();
  const competition = competitions.find(c => c.folder === meta.competitionFolder) || competitions[0];
  if (!competition) {
    container.textContent = 'تعذّر تحميل شعارات الأندية.';
    return;
  }

  const values = window.infographicValues || (window.infographicValues = {});

  const push = () => {
    values.standings = window.QNA.readStandingsPanel(rowsHost);
    values.round = roundInput.value;
    if (window.syncInfographicFrame) window.syncInfographicFrame();
  };

  const repaint = rows => {
    values.standings = rows;
    rowsHost.replaceChildren();
    for (let i = 0; i < 12; i++) {
      rowsHost.append(window.QNA.buildStandingsPanelRow(i, rows[i], competition, onEdit, onMove));
    }
    if (window.syncInfographicFrame) window.syncInfographicFrame();
  };

  const onEdit = () => { repaint(window.QNA.readStandingsPanel(rowsHost)); };
  const onMove = (index, dir) => {
    repaint(window.QNA.moveStandingsRow(window.QNA.readStandingsPanel(rowsHost), index, dir));
  };

  // ---- sync controls -------------------------------------------------------
  const box = document.createElement('div');
  box.style.cssText = 'border:1px solid #8A1538;border-radius:10px;padding:10px;margin-bottom:12px;background:#fff8fa';

  const title = document.createElement('div');
  title.textContent = 'المزامنة مع المصدر الرسمي';
  title.style.cssText = 'font-weight:bold;color:#8A1538;margin-bottom:8px';
  box.append(title);

  const syncBtn = document.createElement('button');
  syncBtn.type = 'button';
  syncBtn.textContent = '🔄 مزامنة الترتيب الآن';
  syncBtn.style.cssText = 'padding:9px 14px;border:0;border-radius:8px;background:#8A1538;color:#fff;cursor:pointer;font:inherit;font-weight:bold';
  box.append(syncBtn);

  const forceLabel = document.createElement('label');
  forceLabel.style.cssText = 'margin-inline-start:10px;font-size:13px;color:#555;cursor:pointer';
  const forceBox = document.createElement('input');
  forceBox.type = 'checkbox';
  forceLabel.append(forceBox, document.createTextNode(' تجاهل النسخة المخزنة (جلب جديد)'));
  box.append(forceLabel);

  const status = document.createElement('div');
  status.style.cssText = 'margin-top:8px;font-size:13px;color:#555;min-height:18px';
  status.textContent = 'اضغط «مزامنة» لجلب الجدول من الموقع الرسمي، ثم عدّل ما تشاء.';
  box.append(status);
  container.append(box);

  // ---- round ---------------------------------------------------------------
  const roundWrap = document.createElement('div');
  roundWrap.style.cssText = 'display:flex;align-items:center;gap:8px;margin-bottom:12px';
  const roundLabel = document.createElement('label');
  roundLabel.textContent = 'رقم الجولة';
  roundLabel.htmlFor = 'standingsRound';
  roundLabel.style.cssText = 'font-weight:bold;color:#8A1538';
  const roundInput = document.createElement('input');
  roundInput.type = 'number';
  roundInput.id = 'standingsRound';
  roundInput.min = '1';
  roundInput.value = values.round || meta.fields.round.default || '1';
  roundInput.style.cssText = 'width:70px;padding:6px;text-align:center;border:1px solid #8A1538;border-radius:6px;font:inherit';
  roundInput.addEventListener('input', push);
  roundWrap.append(roundLabel, roundInput);
  container.append(roundWrap);

  // ---- column key ----------------------------------------------------------
  const key = document.createElement('div');
  key.textContent = 'النادي · لعب · فاز · خسر · له · عليه   ←   تعادل · الفرق · النقاط (محسوبة)';
  key.style.cssText = 'font-size:12px;color:#777;margin-bottom:6px';
  container.append(key);

  const rowsHost = document.createElement('div');
  container.append(rowsHost);

  syncBtn.addEventListener('click', async () => {
    syncBtn.disabled = true;
    const original = syncBtn.textContent;
    syncBtn.textContent = '… جارٍ الجلب';
    status.textContent = 'جارٍ جلب الجدول من المصدر الرسمي…';
    const result = await window.QNA.syncStandingsFromSource(meta.competitionFolder, forceBox.checked);
    syncBtn.disabled = false;
    syncBtn.textContent = original;
    if (!result.ok) {
      // Keep whatever is on screen - never leave a half-filled table.
      status.style.color = '#b00020';
      status.textContent = '⚠️ ' + (result.error || 'تعذّرت المزامنة') + ' — الجدول الحالي لم يتغيّر.';
      return;
    }
    status.style.color = '#1b6e2f';
    const when = result.fetchedAt ? new Date(result.fetchedAt).toLocaleString('ar-QA') : '';
    status.textContent = '✅ تمت المزامنة من: ' + (result.sourceName || '') + (when ? ' — ' + when : '');
    if (result.round) roundInput.value = String(result.round);
    repaint(result.rows);
    values.round = roundInput.value;
  });

  // initial paint from whatever the editor already holds
  let existing = values.standings;
  if (typeof existing === 'string' && existing.trim()) { try { existing = JSON.parse(existing); } catch { existing = []; } }
  if (Array.isArray(existing) && existing.length > 0) {
    repaint(existing);
  } else {
    // If no existing rows, populate from cache/source so the editor table is not blank
    window.QNA.syncStandingsFromSource(meta.competitionFolder, false).then(result => {
      if (result && result.ok && Array.isArray(result.rows) && result.rows.length > 0) {
        if (result.round && !values.round) {
          roundInput.value = String(result.round);
          values.round = String(result.round);
        }
        repaint(result.rows);
      } else {
        repaint([]);
      }
    }).catch(() => {
      repaint([]);
    });
  }
};
