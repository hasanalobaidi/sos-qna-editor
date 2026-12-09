window.QNA = window.QNA || {};

// The Amir X watch settings, drawn into whatever container is passed in.
//
// Everything the admin can decide is here: whether the watch runs, which account, how often it
// looks, who is told, and whether Telegram and the chime are used. It also shows what the watch
// currently knows - the last count and when it last looked - because a settings page that
// cannot show its own state gives an admin no way to tell "working" from "silently broken".
window.QNA.renderAmirWatchPanel = function renderAmirWatchPanel(container) {
  if (!container) return;
  container.innerHTML = '<div class="amir-loading">جارٍ التحميل…</div>';

  const esc = (value) => String(value == null ? '' : value)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

  // Western digits, per the standing rule - never the Arabic-Indic forms.
  const when = (iso) => {
    if (!iso) return 'لم يتم بعد';
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return 'غير معروف';
    return d.toLocaleString('ar-QA-u-nu-latn', {
      year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit'
    });
  };

  window.QNA.fetchAmirWatchConfig().then(data => {
    const c = data.config || {};
    const s = data.state || {};
    const health = data.health || { healthy: true, consecutiveFailures: 0, lastError: null };
    const isLocal = (data.mode || 'local') !== 'cloud';
    const envEnabled = Boolean(data.envEnabled);

    container.innerHTML = `
      <div class="amir-watch-panel" dir="rtl">
        <h3>🔔 مراقبة حساب الأمير على منصة إكس</h3>

        ${!c.enabled && !envEnabled ? `<div class="amir-note">
          ℹ️ المراقبة متوقفة. لتشغيلها بشكل دائم على هذا الخادم اضبط متغير البيئة
          <code>QNA_AMIR_WATCH=on</code> ثم أعد تشغيل الخدمة — بدون ذلك تعود متوقفة بعد كل نشر.
        </div>` : ''}

        ${isLocal && c.enabled ? `<div class="amir-note">
          ℹ️ هذا الجهاز المحلي. يُفضّل تشغيل المراقبة على النسخة السحابية لأنها تعمل دائماً،
          وإبقاؤها هنا أيضاً يعني وصول تنبيهين لكل منشور.
        </div>` : ''}

        ${c.enabled && c.telegram && health.telegram && health.telegram.ready === false ? `<div class="amir-warn">
          ⚠️ تنبيهات تيليجرام مفعّلة لكنها لن تصل: ${esc(health.telegram.reason)}
          <!-- Only while the watch is actually RUNNING. With it switched off nothing is being
               sent anyway, and a red warning about a channel nobody is using is noise that
               teaches the admin to ignore red warnings. -->
        </div>` : ''}

        <!-- THREE states, not two. A watch switched off on purpose is not a fault, and showing it
             in the same red as a broken one trains the admin to ignore the red. -->
        <div class="amir-health ${!c.enabled ? 'is-off' : (health.healthy ? 'is-healthy' : 'is-broken')}">
          ${!c.enabled ? '⏸️ المراقبة غير مفعّلة' : (health.healthy ? '✅ المراقبة تعمل' : '⚠️ المراقبة متعثرة')}
          ${health.consecutiveFailures ? ` · محاولات فاشلة متتالية: <b>${esc(health.consecutiveFailures)}</b>` : ''}
          ${health.lastError ? `<div class="amir-health-error">${esc(health.lastError)}</div>` : ''}
        </div>

        <div class="amir-status">
          <span>آخر فحص: <b>${esc(when(s.checkedAt))}</b></span>
          <span>إجمالي المنشورات: <b>${s.count == null ? '—' : esc(s.count)}</b></span>
          <span>آخر تنبيه: <b>${esc(when(s.lastAlertAt))}</b></span>
        </div>

        <label class="amir-row amir-toggle">
          <input type="checkbox" id="amirEnabled" ${c.enabled ? 'checked' : ''}>
          <span>تشغيل المراقبة</span>
        </label>

        <label class="amir-row">
          <span class="amir-label">الحساب</span>
          <input type="text" id="amirHandle" dir="ltr" value="${esc(c.handle || '')}" placeholder="TamimBinHamad">
        </label>

        <label class="amir-row">
          <span class="amir-label">فترة الفحص (بالثواني)</span>
          <input type="number" id="amirSeconds" min="30" max="3600" step="10" value="${esc(c.checkSeconds || 30)}">
          <span class="amir-hint">من 30 ثانية إلى ساعة</span>
        </label>

        <label class="amir-row">
          <span class="amir-label">التنبيه بعد عدد محاولات فاشلة</span>
          <input type="number" id="amirFailAfter" min="1" max="10" value="${esc(c.failureAlertAfter || 2)}">
          <span class="amir-hint">تنبيه المدير عند تعذر الفحص، وتكراره كل ${esc(c.repeatAfterMinutes || 15)} دقيقة</span>
        </label>

        <div class="amir-row amir-block">
          <span class="amir-label">من يستقبل التنبيه</span>
          <label><input type="radio" name="amirAudience" value="admin" ${c.audience === 'admin' ? 'checked' : ''}>
            المدير فقط</label>
          <label><input type="radio" name="amirAudience" value="all" ${c.audience === 'all' ? 'checked' : ''}>
            كل مستخدم لديه صفحة المحرر مفتوحة</label>
          <label><input type="radio" name="amirAudience" value="chosen" ${c.audience === 'chosen' ? 'checked' : ''}>
            مستخدمون محددون</label>
          <textarea id="amirRecipients" rows="3" dir="ltr"
            placeholder="editor@qna.org.qa&#10;editor2@qna.org.qa">${esc((c.recipients || []).join('\n'))}</textarea>
          <span class="amir-hint">بريد واحد في كل سطر. المدير يستقبل التنبيه دائماً. تنبيهات انقطاع المراقبة وعودتها تصل إلى المدير فقط.</span>
        </div>

        <label class="amir-row amir-toggle">
          <input type="checkbox" id="amirTelegram" ${c.telegram ? 'checked' : ''}>
          <span>إرسال التنبيه إلى تيليجرام</span>
        </label>

        <label class="amir-row amir-toggle">
          <input type="checkbox" id="amirRepeat" ${c.repeatAlert ? 'checked' : ''}>
          <span>تكرار التنبيه في تيليجرام حتى التأكيد</span>
        </label>

        <label class="amir-row">
          <span class="amir-label">تكرار التنبيه كل (بالثواني)</span>
          <input type="number" id="amirRepeatEvery" min="30" max="3600" step="30" value="${esc(c.repeatEverySeconds || 120)}">
          <span class="amir-hint">يتوقف فوراً عند الضغط على "تم الاطلاع"، وبعد ${esc(c.maxRepeats || 10)} تذكيرات على الأكثر</span>
        </label>

        <label class="amir-row">
          <span class="amir-label">أقصى عدد للتذكيرات</span>
          <input type="number" id="amirMaxRepeats" min="1" max="60" value="${esc(c.maxRepeats || 10)}">
        </label>

        <label class="amir-row amir-toggle">
          <input type="checkbox" id="amirSound" ${c.sound ? 'checked' : ''}>
          <span>تشغيل صوت التنبيه</span>
        </label>

        <div class="amir-actions">
          <button type="button" id="amirSave" class="amir-btn amir-btn-primary">حفظ الإعدادات</button>
          <button type="button" id="amirTest" class="amir-btn">إرسال تنبيه تجريبي</button>
          <button type="button" id="amirCheck" class="amir-btn">فحص الآن</button>
          <button type="button" id="amirRestart" class="amir-btn">إعادة تشغيل المراقبة</button>
        </div>
        <div id="amirResult" class="amir-result"></div>
      </div>`;

    const result = container.querySelector('#amirResult');
    const say = (message, isError) => {
      result.textContent = message;
      result.className = 'amir-result ' + (isError ? 'is-error' : 'is-ok');
    };

    const collect = () => ({
      enabled: container.querySelector('#amirEnabled').checked,
      handle: container.querySelector('#amirHandle').value.trim(),
      checkSeconds: Number(container.querySelector('#amirSeconds').value),
      audience: (container.querySelector('input[name="amirAudience"]:checked') || {}).value || 'admin',
      failureAlertAfter: Number(container.querySelector('#amirFailAfter').value),
      recipients: container.querySelector('#amirRecipients').value
        .split('\n').map(line => line.trim()).filter(Boolean),
      telegram: container.querySelector('#amirTelegram').checked,
      repeatAlert: container.querySelector('#amirRepeat').checked,
      repeatEverySeconds: Number(container.querySelector('#amirRepeatEvery').value),
      maxRepeats: Number(container.querySelector('#amirMaxRepeats').value),
      sound: container.querySelector('#amirSound').checked
    });

    container.querySelector('#amirSave').addEventListener('click', () => {
      say('جارٍ الحفظ…');
      window.QNA.saveAmirWatchConfig(collect())
        // Redrawn from the SAVED config, so the admin sees what was actually stored rather than
        // what they typed - a period of 5 shows as 30, which is the truth.
        .then(() => { window.QNA.renderAmirWatchPanel(container); })
        .catch(err => say('تعذر الحفظ: ' + err.message, true));
    });

    container.querySelector('#amirTest').addEventListener('click', () => {
      say('جارٍ الإرسال…');
      fetch('/api/amir-watch/test', { method: 'POST', credentials: 'same-origin' })
        .then(res => res.json())
        .then(d => say(d.ok
          ? `تم إرسال تنبيه تجريبي إلى ${d.delivered} صفحة مفتوحة · تيليجرام: ${d.telegram}`
          : 'فشل الإرسال', !d.ok))
        .catch(err => say('فشل الإرسال: ' + err.message, true));
    });

    container.querySelector('#amirRestart').addEventListener('click', () => {
      say('جارٍ إعادة التشغيل…');
      fetch('/api/amir-watch/restart', { method: 'POST', credentials: 'same-origin' })
        .then(res => res.json())
        .then(d => {
          if (!d.ok) return say('تعذرت إعادة التشغيل: ' + (d.error || ''), true);
          // NOT redrawn. Redrawing replaces the panel, which takes this confirmation with it -
          // the button then appears to do nothing at all. Nothing on the panel changes on a
          // restart anyway; the next check updates the timestamps by itself.
          say('تمت إعادة تشغيل المراقبة');
        })
        .catch(err => say('تعذرت إعادة التشغيل: ' + err.message, true));
    });

    container.querySelector('#amirCheck').addEventListener('click', () => {
      say('جارٍ الفحص…');
      fetch('/api/amir-watch/check-now', { method: 'POST', credentials: 'same-origin' })
        .then(res => res.json())
        .then(d => {
          if (!d.ok) return say('فشل الفحص: ' + (d.error || ''), true);
          // 'busy' means the timed check was already running - it carries no count or source,
          // and printing them anyway is how this said "undefined" the first time.
          if (d.kind === 'busy') return say('الفحص جارٍ بالفعل، انتظر لحظة…');
          say(d.alerted
            ? `منشور جديد! إجمالي المنشورات ${d.count} · تم التنبيه`
            : `لا جديد · إجمالي المنشورات ${d.count} · المصدر ${d.source}`);
          window.QNA.renderAmirWatchPanel(container);
        })
        .catch(err => say('فشل الفحص: ' + err.message, true));
    });
  }).catch(err => {
    container.innerHTML = `<div class="amir-error">تعذر تحميل إعدادات مراقبة حساب الأمير: ${esc(err.message)}</div>`;
  });
};
