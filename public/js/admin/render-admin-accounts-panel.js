window.QNA = window.QNA || {};

// The admin panel's account control: one row per registered account, with a switch that enables
// or disables it.
//
// DISABLING IS NOT A SOFT SETTING - it signs the person out of every device and refuses their
// next login - so the row states it plainly and asks for confirmation naming the person. The
// count of open sessions is shown BEFORE the click, because "disable" reads very differently
// when it is about to end three live sessions than when the account has not been touched in
// months.
//
// The admin's own account is drawn without a switch. Disabling it would revoke the only account
// that can reach this panel, and the switch to undo it would be behind the door it just locked.
window.QNA.renderAdminAccountsPanel = async function renderAdminAccountsPanel(container) {
  if (!container) return;
  container.innerHTML = '<h2 style="margin:0 0 10px;font-size:16px;">👥 الحسابات</h2>'
    + '<div class="accounts-status" style="opacity:.7;font-size:13px;">جارٍ التحميل…</div>';
  const status = container.querySelector('.accounts-status');

  let accounts;
  try {
    accounts = await window.QNA.fetchAdminAccounts();
  } catch (error) {
    status.textContent = error.message;
    status.style.color = '#b42318';
    return;
  }

  const say = (text, colour) => {
    status.textContent = text;
    status.style.color = colour || '';
  };

  const table = document.createElement('div');
  table.style.cssText = 'display:flex;flex-direction:column;gap:6px;margin-top:8px;';

  const draw = () => {
    table.textContent = '';
    for (const account of accounts) {
      const row = document.createElement('div');
      row.style.cssText = 'display:flex;align-items:center;gap:10px;padding:8px 10px;'
        + 'border:1px solid rgba(135,25,67,.15);border-radius:8px;'
        + `background:${account.disabled ? 'rgba(180,35,24,.06)' : 'transparent'};`;

      const who = document.createElement('div');
      who.style.cssText = 'flex:1;min-width:0;';
      const line = [account.name || '(بلا اسم)', account.email].join(' · ');
      const marks = [];
      if (account.disabled) marks.push('⛔ موقوف');
      if (account.protected) marks.push('🔒 حساب المدير');
      if (account.sessions > 0) marks.push(`🟢 ${account.sessions} جلسة مفتوحة`);
      if (account.status && account.status !== 'approved') marks.push(`⏳ ${account.status}`);
      if (account.gameAccess) marks.push('🎮 Super QNA');
      who.innerHTML = `<div style="font-weight:600;">${line}</div>`
        + `<div style="font-size:12px;opacity:.75;">${marks.join(' · ') || 'نشط'}</div>`;
      row.appendChild(who);

      // Super QNA Game Access Control Button
      const gameBtn = document.createElement('button');
      const hasGame = !!account.gameAccess;
      gameBtn.type = 'button';
      gameBtn.title = hasGame ? 'Super QNA: مفعّلة (انقر للتعطيل)' : 'Super QNA: معطّلة (انقر للتفعيل)';
      gameBtn.textContent = hasGame ? '🎮 Super QNA: مفعّلة' : '🎮 Super QNA: معطّلة';
      gameBtn.style.cssText = 'padding:6px 12px;border-radius:6px;cursor:pointer;font-size:12px;font-weight:600;border:1px solid;'
        + (hasGame
          ? 'background:rgba(15,122,52,0.12);border-color:#0f7a34;color:#0f7a34;'
          : 'background:#f9fafb;border-color:#d0d5dd;color:#667085;');

      gameBtn.addEventListener('click', async () => {
        const newAccess = !account.gameAccess;
        gameBtn.disabled = true;
        say('جارٍ تحديث إذن Super QNA…');
        try {
          const res = await window.QNA.saveAdminAccountGameAccess(account.email, newAccess);
          account.gameAccess = !!res.gameAccess;
          say(`تم ${account.gameAccess ? 'تفعيل' : 'تعطيل'} Super QNA لـ ${account.name || account.email}.`, '#0f7a34');
          draw();
        } catch (err) {
          say(err.message, '#b42318');
          gameBtn.disabled = false;
        }
      });
      row.appendChild(gameBtn);

      if (account.protected) {
        const note = document.createElement('span');
        note.textContent = 'لا يمكن إيقافه';
        note.style.cssText = 'font-size:12px;opacity:.6;';
        row.appendChild(note);
      } else {
        const button = document.createElement('button');
        button.textContent = account.disabled ? 'تفعيل' : 'إيقاف';
        button.style.cssText = 'padding:6px 14px;border-radius:6px;cursor:pointer;border:1px solid;'
          + (account.disabled
            ? 'background:#0f7a34;border-color:#0f7a34;color:#fff;'
            : 'background:#fff;border-color:#b42318;color:#b42318;');
        button.addEventListener('click', async () => {
          const enabling = account.disabled;
          if (!enabling) {
            const extra = account.sessions > 0
              ? `\n\nسيتم تسجيل خروجه فوراً من ${account.sessions} جلسة مفتوحة.`
              : '';
            if (!confirm(`إيقاف حساب ${account.name || account.email}؟${extra}`)) return;
          }
          button.disabled = true;
          say('جارٍ الحفظ…');
          try {
            const result = await window.QNA.saveAdminAccountEnabled(account.email, enabling);
            account.disabled = !result.enabled;
            account.sessions = result.enabled ? account.sessions : 0;
            say(enabling
              ? `تم تفعيل ${result.name || result.email}.`
              : `تم إيقاف ${result.name || result.email}`
                + `${result.revokedSessions ? ` وإنهاء ${result.revokedSessions} جلسة.` : '.'}`,
              '#0f7a34');
            draw();
          } catch (error) {
            say(error.message, '#b42318');
            button.disabled = false;
          }
        });
        row.appendChild(button);
      }
      table.appendChild(row);
    }
  };

  draw();
  container.appendChild(table);
  say(`${accounts.length} حساب.`);
};
