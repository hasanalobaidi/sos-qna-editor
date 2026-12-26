window.QNA = window.QNA || {};

// Workflow 2: Executes in-editor phone call post processing (`معالجة منشور الاتصال` button below `نص الاتصال`).
// Locks all editor buttons/inputs with `جاري التنفيذ...`, shows each step notification one by one at the middle of the template
// in sync with its current process (1. جاري بدء التنفيذ -> 2. سحب البيانات وتعبئة النص -> 3. استيراد وضبط الصورة -> 4. ضبط القالب -> 5. اكتمل),
// keeps the user-provided `نص الاتصال` 100% identical word-for-word (only coloring the 2nd call party in Anabi `**...**`),
// auto-switches `#templateSelect` between `amir-call-post` and `excellency-call-post` if needed, and unlocks all editor controls only after completion.
window.QNA.runManualPhoneCallCompletion = async function runManualPhoneCallCompletion(options) {
  const opts = options || {};
  const headlineInput = document.getElementById('headlineInput');
  const templateSelect = document.getElementById('templateSelect');
  const statusEl = document.getElementById('phoneCallCompleteStatus');

  if (!headlineInput) {
    console.warn('[QNA] #headlineInput missing for runManualPhoneCallCompletion');
    return;
  }

  const currentTemplate = String((templateSelect && templateSelect.value) || 'amir-call-post').trim();
  const rawText = String(headlineInput.value || '').trim();
  if (!rawText) {
    if (typeof window.QNA.showPhoneCallStepToast === 'function') {
      window.QNA.showPhoneCallStepToast({
        step: 'warning',
        workflow: 'manual',
        message: 'Please paste the phone call text in "نص الاتصال" first.',
        messageAr: 'يرجى لصق نص الاتصال في خانة "نص الاتصال" أولاً ثم الضغط على معالجة منشور الاتصال.'
      });
    }
    headlineInput.focus();
    return;
  }

  const waitStepPaint = (ms) => new Promise((resolve) => {
    if (typeof window.requestAnimationFrame === 'function') {
      window.requestAnimationFrame(() => setTimeout(resolve, ms));
    } else {
      setTimeout(resolve, ms);
    }
  });

  const setStatus = (text) => {
    if (statusEl) {
      statusEl.textContent = text || '';
      statusEl.style.display = text ? 'block' : 'none';
    }
    if (typeof window.QNA.setPhoneCallProcessingLock === 'function' && text) {
      window.QNA.setPhoneCallProcessingLock(true, text);
    }
  };

  const setFieldAndTrigger = (id, val) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.value = String(val || '');
    el.dispatchEvent(new Event('input', { bubbles: true }));
  };

  // Step 1: Immediately lock all buttons/inputs and show `جاري بدء التنفيذ...` at the middle of the template before processing
  setStatus('جاري بدء التنفيذ... قراءة وتحليل نص الاتصال عبر Gemini Helium');
  if (typeof window.QNA.showPhoneCallStepToast === 'function') {
    window.QNA.showPhoneCallStepToast({
      step: 'started',
      workflow: 'manual',
      message: 'Starting execution — analyzing phone call text with Gemini Helium...',
      messageAr: '⏳ جاري بدء التنفيذ... قراءة وتحليل نص الاتصال عبر Gemini Helium'
    });
  }
  await waitStepPaint(550);

  try {
    const resp = await fetch('/api/phone-calls/process-manual', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        text: rawText,
        template: currentTemplate,
        forcePortraitFit: Boolean(opts.forcePortraitFit)
      })
    });
    const data = await resp.json();
    if (!resp.ok || !data || !data.ok) {
      throw new Error((data && data.error) || 'تعذر معالجة نص الاتصال');
    }

    const counterpartLabel = `${data.t1 || ''} ${data.t2 || ''}`.trim() || data.t2 || '';
    const missingFields = Array.isArray(data.missingFields) ? data.missingFields : [];
    const hasMissingData = Boolean(
      missingFields.length > 0 ||
      String(data.warningMessage || '').trim().length > 0 ||
      !String(data.t2 || '').trim()
    );
    const warnText = String(data.warningMessage || '').trim()
      || 'تعذر استخراج اسم أو صفة الطرف الثاني من النص — يرجى استكمال الحقول الفارغة يدوياً.';

    // If the text clearly belongs to HH the Amir (`amir-call-post`) or His Excellency (`excellency-call-post`),
    // automatically switch `#templateSelect` so the right template is loaded!
    if (templateSelect && data.template && (data.template === 'amir-call-post' || data.template === 'excellency-call-post') && templateSelect.value !== data.template) {
      templateSelect.value = data.template;
      templateSelect.dispatchEvent(new Event('change', { bubbles: true }));
      await waitStepPaint(450);
    }

    if (hasMissingData) {
      // v3.14.234: never the previous person's face beside a new text
      const photoNote = window.QNA.getPhoneCallPhotoWarning(window.QNA.dropPreviousPhoneCallPhoto(data.t2), counterpartLabel);
      window.QNA._phoneCallPhotoOfLastRun = { url: (window.state && window.state.imageUrl) || '', name: String(data.t2 || '').trim() };
      setFieldAndTrigger('callT1Input', data.t1 || '');
      setFieldAndTrigger('callT2Input', data.t2 || '');
      setFieldAndTrigger('callT3Input', data.t3 || '');
      setFieldAndTrigger('exT1Input', data.t1 || '');
      setFieldAndTrigger('exT2Input', data.t2 || '');
      setFieldAndTrigger('exT3Input', data.t3 || '');
      setFieldAndTrigger('headlineInput', data.headline || rawText);

      if (statusEl) {
        statusEl.textContent = `⚠️ ${warnText}${photoNote ? ` ${photoNote.ar}` : ''}`;
        statusEl.style.display = 'block';
      }
      if (typeof window.QNA.showPhoneCallStepToast === 'function') {
        window.QNA.showPhoneCallStepToast({
          step: 'warning',
          workflow: 'manual',
          message: `${warnText}${photoNote ? ` ${photoNote.en}` : ''}`,
          messageAr: `⚠️ ${warnText}${photoNote ? ` ${photoNote.ar}` : ''}`
        });
      }
      return;
    }

    // Step 2: Pull phone call data done + populate caller fields & Anabi headline on the template
    setStatus(`تم سحب بيانات الاتصال: ${counterpartLabel} — جاري تعبئة الحقول والنص العنابي`);
    if (typeof window.QNA.showPhoneCallStepToast === 'function') {
      window.QNA.showPhoneCallStepToast({
        step: 'data-pulled',
        workflow: 'manual',
        message: 'Pull phone call data done.',
        messageAr: `✓ تم سحب بيانات الاتصال (${counterpartLabel}) وتعبئة اللقب والاسم والصفة الرسمية`
      });
    }

    setFieldAndTrigger('callT1Input', data.t1 || '');
    setFieldAndTrigger('callT2Input', data.t2 || '');
    setFieldAndTrigger('callT3Input', data.t3 || '');
    setFieldAndTrigger('exT1Input', data.t1 || '');
    setFieldAndTrigger('exT2Input', data.t2 || '');
    setFieldAndTrigger('exT3Input', data.t3 || '');
    setFieldAndTrigger('headlineInput', data.headline || rawText);
    await waitStepPaint(650);

    // Step 3: Show portrait notification and import/select/fit the counterpart portrait on the template
    setStatus(`جاري استيراد ومعالجة الصورة الشخصية لـ "${counterpartLabel}"...`);
    if (typeof window.QNA.showPhoneCallStepToast === 'function') {
      window.QNA.showPhoneCallStepToast({
        step: 'portrait-processed',
        workflow: 'manual',
        message: `Portrait image for "${counterpartLabel}" is imported and processed`,
        messageAr: `🖼️ جاري استيراد ومعالجة الصورة الشخصية لـ "${counterpartLabel}" بنفس مقاس الوجه المعتمد...`
      });
    }
    await waitStepPaint(250);

    let finalPortraitUrl = '';
    let photoWarning = null;
    const portrait = data.portrait || {};
    const countrySelect = document.getElementById('portraitCountrySelect');
    const personSelect = document.getElementById('portraitPersonSelect');

    if (portrait.rejectedOversized) {
      finalPortraitUrl = '';
      window.QNA._lastManualPhoneCallPortraitUrl = '';
    } else if (portrait.rawUrl) {
      if (portrait.source === 'qna-portraits-library' || portrait.alreadyFittedInLibrary) {
        finalPortraitUrl = portrait.rawUrl;

        // Synchronize the top-right `🧑 مسؤولون وقادة` dropdowns & thumbnails
        if (countrySelect && portrait.country) {
          if (!window.QNA.portraitLibrary && typeof window.QNA.loadPortraits === 'function') {
            await window.QNA.loadPortraits();
          }
          countrySelect.value = portrait.country;
          if (typeof window.QNA.populatePortraitsForCountry === 'function') {
            window.QNA.populatePortraitsForCountry(portrait.country, portrait.rawUrl);
          }
          if (personSelect) {
            personSelect.value = portrait.rawUrl;
          }
          if (typeof window.QNA.renderPortraitThumbnails === 'function') {
            window.QNA.renderPortraitThumbnails(portrait.country, portrait.rawUrl);
          }
        }
      } else {
        // Clear any stale country/person selection in `🧑 مسؤولون وقادة` when importing from external official sources / Wikipedia
        if (countrySelect) countrySelect.value = '';
        if (personSelect) {
          personSelect.innerHTML = '<option value="">اختر المسؤول...</option>';
          personSelect.value = '';
        }
        const thumbs = document.getElementById('portraitThumbnails');
        if (thumbs) thumbs.innerHTML = '';

        if (typeof window.QNA.fitPortraitOnBrowserCanvas === 'function') {
          const fitRes = await window.QNA.fitPortraitOnBrowserCanvas({
            portraitUrl: portrait.rawUrl,
            fallbackUrl: portrait.serverFittedUrl || '',
            cropSpec: portrait.cropSpec
          });
          if (fitRes && (fitRes.skippedOversizedDecode || fitRes.rejectedOversized)) {
            finalPortraitUrl = '';
          } else {
            finalPortraitUrl = (fitRes && fitRes.ok && fitRes.fittedPortraitUrl) || portrait.serverFittedUrl || '';
          }
        } else {
          finalPortraitUrl = portrait.serverFittedUrl || '';
        }
      }
    }

    if (finalPortraitUrl) {
      window.QNA._lastManualPhoneCallPortraitUrl = finalPortraitUrl;
      const imageUnavailableMsg = document.getElementById('imageUnavailableMsg');
      if (imageUnavailableMsg) imageUnavailableMsg.hidden = true;
      if (typeof window.QNA.applyImageUrl === 'function') {
        await window.QNA.applyImageUrl(finalPortraitUrl, { autoHeight: false, skipLogoCheck: true });
      }
      setFieldAndTrigger('picScale', '100');
      setFieldAndTrigger('imageX', '50');
      setFieldAndTrigger('imageY', '50');
    } else {
      window.QNA._lastManualPhoneCallPortraitUrl = '';
      photoWarning = window.QNA.getPhoneCallPhotoWarning(window.QNA.dropPreviousPhoneCallPhoto(data.t2), counterpartLabel); // v3.14.234
    }
    await waitStepPaint(600);
    window.QNA._phoneCallPhotoOfLastRun = { url: (window.state && window.state.imageUrl) || '', name: String(data.t2 || '').trim() };

    // Step 4: Finalizing layout and syncing preview
    setStatus('جاري معالجة منشور الاتصال على القالب، يرجى الانتظار لثوانٍ...');
    if (typeof window.QNA.showPhoneCallStepToast === 'function') {
      window.QNA.showPhoneCallStepToast({
        step: 'rendering',
        workflow: 'manual',
        message: 'Processing, please wait a few seconds...',
        messageAr: '⏳ جاري معالجة منشور الاتصال على القالب، يرجى الانتظار لثوانٍ...'
      });
    }

    // Re-trigger headline and caller inputs after image load so `syncPreview()` pushes the final state into `#previewFrame`
    setFieldAndTrigger('callT1Input', data.t1 || '');
    setFieldAndTrigger('callT2Input', data.t2 || '');
    setFieldAndTrigger('callT3Input', data.t3 || '');
    setFieldAndTrigger('exT1Input', data.t1 || '');
    setFieldAndTrigger('exT2Input', data.t2 || '');
    setFieldAndTrigger('exT3Input', data.t3 || '');
    setFieldAndTrigger('headlineInput', data.headline || rawText);
    await waitStepPaint(550);

    // v3.13.76 — In all cases, also save the completed phone-call post in Posts Archive (`/archive`)
    // with the yellow badge `غير معتمد ، يرجى المراجعة` and send it to VIP Bot with Approve / Decline / Make Edits options.
    if (opts.saveToReviewArchive !== false) {
      try {
        const placeholderDates = ['السبت 11 يوليو 2026', 'الجمعة 10 يوليو 2026'];
        const dateInputEl = document.getElementById('dateInput');
        const dateLiveEl = document.getElementById('dateLive');
        const selectedPickedDate = String(
          opts.pickedDate
          || (window.state && window.state.pickedDate)
          || (dateInputEl && dateInputEl.value)
          || ''
        ).trim();
        let resolvedEditorDate = String(
          opts.date
          || (window.state && window.state.date)
          || (dateLiveEl && dateLiveEl.textContent)
          || ''
        ).trim();
        if (placeholderDates.includes(resolvedEditorDate)) {
          resolvedEditorDate = '';
        }
        if (!resolvedEditorDate && selectedPickedDate && typeof window.QNA.formatPostDate === 'function') {
          const ymd = selectedPickedDate.split('-').map(Number);
          if (ymd.length === 3 && ymd[0] && ymd[1] && ymd[2]) {
            resolvedEditorDate = window.QNA.formatPostDate(new Date(ymd[0], ymd[1] - 1, ymd[2], 12, 0, 0), 'ar');
          }
        }
        if (!resolvedEditorDate && typeof window.QNA.formatPostDate === 'function') {
          resolvedEditorDate = window.QNA.formatPostDate(new Date(), 'ar');
        }

        let renderedBase64 = '';
        if (typeof window.QNA.renderPhoneCallPostInHiddenIframe === 'function') {
          const r = await window.QNA.renderPhoneCallPostInHiddenIframe({
            template: data.template || 'excellency-call-post',
            t1: data.t1 || '',
            t2: data.t2 || '',
            t3: data.t3 || '',
            headline: data.headline || rawText,
            date: resolvedEditorDate,
            pickedDate: selectedPickedDate,
            imageUrl: finalPortraitUrl || '',
            picScale: 100,
            imageX: 50,
            imageY: 50
          });
          if (r && r.imageBase64) renderedBase64 = r.imageBase64;
        }
        await fetch('/api/phone-calls/save-review-post', {
          method: 'POST',
          credentials: 'same-origin',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            template: data.template || 'excellency-call-post',
            t1: data.t1 || '',
            t2: data.t2 || '',
            t3: data.t3 || '',
            headline: data.headline || rawText,
            date: resolvedEditorDate,
            pickedDate: selectedPickedDate,
            rawText,
            imageUrl: finalPortraitUrl || '',
            imageBase64: renderedBase64,
            sourceName: 'محرر قنا — معالجة منشور الاتصال'
          })
        });
      } catch (archiveErr) {
        console.warn('[QNA] Phone call review archive save warning:', archiveErr);
      }
    }

    // Step 5: Completed notification
    if (typeof window.QNA.showPhoneCallStepToast === 'function') {
      window.QNA.showPhoneCallStepToast({
        step: photoWarning ? 'warning' : 'completed-manual',
        workflow: 'manual',
        message: photoWarning ? photoWarning.en : 'Phone call post processed and saved to Posts Archive (Not Approved, Needs Revision).',
        messageAr: photoWarning ? `⚠️ ${photoWarning.ar}` : '✅ تم معالجة منشور الاتصال وحفظه في أرشيف البوستات بشارة (غير معتمد ، يرجى المراجعة)'
      });
    }

    if (statusEl && photoWarning) { // stays until the next run
      statusEl.textContent = `⚠️ ${photoWarning.ar}`;
      statusEl.style.display = 'block';
    } else if (statusEl) {
      statusEl.textContent = '✓ تم معالجة منشور الاتصال في المعاينة بنجاح.';
      statusEl.style.display = 'block';
      setTimeout(() => {
        if (statusEl && statusEl.textContent.startsWith('✓')) { // not the message of a newer run
          statusEl.textContent = '';
          statusEl.style.display = 'none';
        }
      }, 5000);
    }
  } catch (err) {
    console.error('[QNA] Manual phone call completion failed:', err);
    if (statusEl) {
      statusEl.textContent = `⚠️ ${err.message || 'تعذر معالجة منشور الاتصال'}`;
      statusEl.style.display = 'block';
    }
    if (typeof window.QNA.showPhoneCallStepToast === 'function') {
      window.QNA.showPhoneCallStepToast({
        step: 'error',
        workflow: 'manual',
        message: `Error: ${err.message || 'Failed to process phone call post'}`,
        messageAr: `⚠️ تعذر معالجة منشور الاتصال: ${err.message || ''}`
      });
    }
  } finally {
    if (typeof window.QNA.setPhoneCallProcessingLock === 'function') {
      window.QNA.setPhoneCallProcessingLock(false);
    }
  }
};
