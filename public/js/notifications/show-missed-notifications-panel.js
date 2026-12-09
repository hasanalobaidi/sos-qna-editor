window.QNA = window.QNA || {};

// v3.13.03 / v3.14.32 — Missed notifications panel (last 3 hours, newest first).
// Built with textContent only (never innerHTML). Groups multi-clip weather runs into ONE detailed card
// showing all finished clips and both archive page names & links («أرشيف الفيديو (العربي والإنجليزي)» + «ارشيف فيديوهات اللغات»).
// One function per file (Rule A1).
window.QNA.showMissedNotificationsPanel = function showMissedNotificationsPanel(items) {
  const rawList = (Array.isArray(items) ? items : []).filter((item) => item && item.id);
  if (!rawList.length) return null;
  const Q = window.QNA;
  let panel = document.getElementById('qnaMissedNotificationsPanel');
  if (!panel) {
    panel = document.createElement('section');
    panel.id = 'qnaMissedNotificationsPanel';
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-label', 'إشعارات فاتتك');
    panel.dir = 'rtl';
    panel.style.cssText = 'position:fixed;left:20px;bottom:20px;z-index:10050;width:410px;max-width:calc(100vw - 40px);max-height:72vh;overflow:auto;background:#ffffff;border:1px solid #8A1538;border-radius:12px;box-shadow:0 10px 30px rgba(0,0,0,.18);font-family:inherit;color:#222';
    const head = document.createElement('div');
    head.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:8px;padding:12px 14px;background:#8A1538;color:#fff;border-radius:11px 11px 0 0;position:sticky;top:0';
    const title = document.createElement('strong');
    title.id = 'qnaMissedNotificationsTitle';
    const close = document.createElement('button');
    close.type = 'button';
    close.setAttribute('aria-label', 'إغلاق');
    close.textContent = '×';
    close.style.cssText = 'background:transparent;border:0;color:#fff;font-size:22px;line-height:1;cursor:pointer';
    close.addEventListener('click', () => panel.remove());
    head.append(title, close);
    const body = document.createElement('div');
    body.id = 'qnaMissedNotificationsList';
    panel.append(head, body);
    document.body.appendChild(panel);
  }

  const vLabels = {
    'insta-ar': { order: 1, lang: 'ar', label: 'العربية (إنستا و X)', short: 'العربية' },
    'story-ar': { order: 2, lang: 'ar', label: 'العربية (ستوري)', short: 'العربية' },
    'insta-en': { order: 3, lang: 'en', label: 'الإنجليزية (English)', short: 'الإنجليزية' },
    'story-en': { order: 4, lang: 'en', label: 'الإنجليزية — ستوري (English Story)', short: 'الإنجليزية' },
    'insta-fr': { order: 5, lang: 'fr', label: 'الفرنسية (Français)', short: 'الفرنسية' },
    'insta-de': { order: 6, lang: 'de', label: 'الألمانية (Deutsch)', short: 'الألمانية' },
    'insta-es': { order: 7, lang: 'es', label: 'الإسبانية (Español)', short: 'الإسبانية' }
  };

  const resolveClipPresentation = (it) => {
    if (typeof Q.describeVideoNotificationMeta === 'function') return Q.describeVideoNotificationMeta(it);
    const probe = String(it.id || '') + ' ' + String(it.savedUrl || '').split('/').pop();
    const rawVar = String(it.clipVariant || '').trim().toLowerCase();
    let vKey = Object.prototype.hasOwnProperty.call(vLabels, rawVar) ? rawVar : '';
    if (!vKey) {
      const m = /-(insta-ar|story-ar|insta-en|story-en|insta-fr|insta-de|insta-es)(?=-re-\d+|\.mp4|\b)/i.exec(probe);
      if (m) vKey = m[1].toLowerCase();
      else if (/video-weather-(?:morning|evening)-\d{4}-\d{2}-\d{2}(?:-re-\d+|\.mp4|$)/i.test(probe)) vKey = 'insta-ar';
    }
    const vInfo = vKey ? vLabels[vKey] : null;
    const lang = vInfo ? vInfo.lang : String(it.lang || '').trim().toLowerCase();
    const clipLanguageLabel = String(it.clipLanguageLabel || (vInfo && vInfo.label) || '').trim();
    const isLanguagesArchive = lang === 'fr' || lang === 'de' || lang === 'es' || String(it.desk || '').includes('ارشيف فيديوهات اللغات') || String(it.archiveUrl || '').includes('page=languages');
    const baseVideoName = /\bvideo-weather-evening\b/i.test(probe) || it.period === 'evening'
      ? 'حالة الطقس مسائي'
      : (/\bvideo-weather-morning\b/i.test(probe) || it.period === 'morning'
        ? 'حالة الطقس صباحي'
        : String(it.videoName || it.headline || it.template || '').trim());
    const rawHead = String(it.headline || '').trim();
    const displayTitle = clipLanguageLabel
      ? (!rawHead || rawHead === baseVideoName ? baseVideoName + ' — ' + clipLanguageLabel : (rawHead.includes((vInfo && vInfo.short) || clipLanguageLabel) ? rawHead : rawHead + ' — ' + clipLanguageLabel))
      : (rawHead || baseVideoName);
    return {
      clipVariant: vKey,
      lang,
      clipLanguageLabel,
      isLanguagesArchive,
      baseVideoName,
      missedHeader: isLanguagesArchive ? '🌐 فيديو جديد في ارشيف فيديوهات اللغات' : '🎬 فيديو جديد في أرشيف الفيديو (العربي والإنجليزي)',
      missedOpenLabel: isLanguagesArchive ? '🌐 فتح ارشيف فيديوهات اللغات' : '🎬 فتح أرشيف الفيديو (العربي والإنجليزي)',
      archiveUrl: isLanguagesArchive ? '/video-archive?page=languages' : '/video-archive',
      displayTitle
    };
  };

  const getWeatherBatchGroupKey = (it) => {
    if (!it || it.kind !== 'clip' || it.sentByAdmin || it.customMessage) return '';
    const probe = [it.template, it.id, it.savedUrl].filter(Boolean).join(' ');
    let period = String(it.period || '').trim().toLowerCase();
    if (period !== 'morning' && period !== 'evening') {
      const pm = /video-weather-(morning|evening)/i.exec(probe);
      if (pm) period = pm[1].toLowerCase();
    }
    if (period !== 'morning' && period !== 'evening') return '';
    let day = String(it.date || '').trim();
    if (!/^\d{4}-\d{2}-\d{2}$/.test(day)) {
      const dm = /(\d{4}-\d{2}-\d{2})/.exec(probe);
      if (dm) day = dm[1];
    }
    const dayOrLabel = day || String(it.dateLabel || '').trim();
    return dayOrLabel ? (period + '|' + dayOrLabel) : '';
  };

  // Retroactively collapse multiple auto weather clip items of the same (period, date) into 1 detailed summary card
  const groupedBuckets = new Map();
  for (const it of rawList) {
    const gKey = getWeatherBatchGroupKey(it);
    if (!gKey) continue;
    if (!groupedBuckets.has(gKey)) groupedBuckets.set(gKey, []);
    groupedBuckets.get(gKey).push(it);
  }

  const emittedGroupKeys = new Set();
  const list = [];
  for (const it of rawList) {
    const gKey = getWeatherBatchGroupKey(it);
    const bucket = gKey ? groupedBuckets.get(gKey) : null;
    if (!bucket || (bucket.length === 1 && !it.isBatchSummary)) {
      list.push(it);
      continue;
    }
    if (emittedGroupKeys.has(gKey)) continue;
    emittedGroupKeys.add(gKey);
    const existingSummary = bucket.find((x) => x.isBatchSummary);
    if (existingSummary && bucket.length === 1) {
      list.push(existingSummary);
      continue;
    }
    const newest = bucket.slice().sort((a, b) => Date.parse(b.ts || 0) - Date.parse(a.ts || 0))[0];
    const mainEntries = [];
    const langEntries = [];
    if (existingSummary) {
      if (existingSummary.mainClipsText) {
        for (const lbl of String(existingSummary.mainClipsText).split(' · ').map((s) => s.trim()).filter(Boolean)) {
          mainEntries.push({ order: 50, label: lbl });
        }
      }
      if (existingSummary.languagesClipsText) {
        for (const lbl of String(existingSummary.languagesClipsText).split(' · ').map((s) => s.trim()).filter(Boolean)) {
          langEntries.push({ order: 50, label: lbl });
        }
      }
    }
    for (const member of bucket) {
      if (member.isBatchSummary) continue;
      const mMeta = resolveClipPresentation(member);
      const ord = (mMeta.clipVariant && vLabels[mMeta.clipVariant] && vLabels[mMeta.clipVariant].order) || 99;
      const lbl = mMeta.clipLanguageLabel || (mMeta.isLanguagesArchive ? 'لغات أخرى' : 'العربية / الإنجليزية');
      const targetArr = mMeta.isLanguagesArchive ? langEntries : mainEntries;
      if (!targetArr.some((e) => e.label === lbl)) targetArr.push({ order: ord, label: lbl });
    }
    mainEntries.sort((a, b) => a.order - b.order);
    langEntries.sort((a, b) => a.order - b.order);
    const firstMeta = resolveClipPresentation(newest);
    const nonBatchCount = bucket.filter((x) => !x.isBatchSummary).length;
    const totalCount = existingSummary && existingSummary.totalClipsCount
      ? Math.max(Number(existingSummary.totalClipsCount) || 0, nonBatchCount)
      : (nonBatchCount || mainEntries.length + langEntries.length);
    list.push({
      ...newest,
      id: (existingSummary && existingSummary.id) || newest.id,
      kind: 'clip',
      isBatchSummary: true,
      videoName: (existingSummary && existingSummary.videoName) || firstMeta.baseVideoName || newest.videoName || 'حالة الطقس',
      headline: (existingSummary && existingSummary.videoName) || firstMeta.baseVideoName || newest.headline || 'حالة الطقس',
      dateLabel: (existingSummary && existingSummary.dateLabel) || newest.dateLabel || '',
      hasMainArchive: mainEntries.length > 0,
      hasLanguagesArchive: langEntries.length > 0,
      mainArchiveName: 'أرشيف الفيديو (العربي والإنجليزي)',
      mainArchiveUrl: '/video-archive',
      languagesArchiveName: 'ارشيف فيديوهات اللغات',
      languagesArchiveUrl: '/video-archive?page=languages',
      mainClipsText: mainEntries.map((e) => e.label).join(' · '),
      languagesClipsText: langEntries.map((e) => e.label).join(' · '),
      totalClipsCount: totalCount
    });
  }

  const body = panel.querySelector('#qnaMissedNotificationsList');
  const digits = typeof Q.toArabicIndicDigits === 'function' ? Q.toArabicIndicDigits : String;
  const sorted = list.slice().sort((a, b) => Date.parse(b.ts || 0) - Date.parse(a.ts || 0));
  for (const item of sorted.reverse()) {
    if (body.querySelector('[data-notification-id="' + CSS.escape(String(item.id)) + '"]')) continue;
    const kind = item.kind === 'clip' ? 'clip' : (item.sentByAdmin ? 'admin' : 'info');
    const isBatchClip = Boolean(kind === 'clip' && item.isBatchSummary);
    const clipMeta = kind === 'clip' ? resolveClipPresentation(item) : null;
    const row = document.createElement('div');
    row.dataset.notificationId = String(item.id);
    row.style.cssText = 'padding:10px 14px;border-bottom:1px solid #eee';

    const what = document.createElement('div');
    what.style.cssText = 'font-size:12px;color:#8A1538;font-weight:700';
    if (isBatchClip) {
      const cntTxt = item.totalClipsCount ? ' (' + digits(String(item.totalClipsCount)) + ' مقاطع)' : '';
      what.textContent = (item.hasMainArchive && item.hasLanguagesArchive)
        ? '🎬🌐 مقاطع الطقس جاهزة — جميع اللغات' + cntTxt
        : (item.hasLanguagesArchive
          ? '🌐 مقاطع الطقس جاهزة في ارشيف فيديوهات اللغات' + cntTxt
          : '🎬 مقاطع الطقس جاهزة في أرشيف الفيديو (العربي والإنجليزي)' + cntTxt);
    } else {
      what.textContent = kind === 'clip'
        ? clipMeta.missedHeader
        : (kind === 'admin' ? '📣 تنبيه من الأدمن' : '📊 إنفوجرافيك جديد في الأرشيف');
    }

    const name = document.createElement('div');
    name.style.cssText = 'font-weight:700;margin-top:3px';
    const headlineText = isBatchClip
      ? String(item.videoName || item.headline || clipMeta.baseVideoName || 'حالة الطقس').trim()
      : (kind === 'clip' ? clipMeta.displayTitle : String(item.headline || item.videoName || item.template || '').trim());
    name.textContent = headlineText + (item.dateLabel ? ' — ' + item.dateLabel : '');
    row.append(what, name);

    if (isBatchClip && (item.hasMainArchive || item.hasLanguagesArchive)) {
      const detailsBox = document.createElement('div');
      detailsBox.className = 'qna-missed-batch-details';
      detailsBox.style.cssText = 'margin-top:6px;padding:7px 9px;background:#faf6f7;border:1px solid rgba(138,21,56,.2);border-radius:8px;font-size:12.5px;line-height:1.55';
      if (item.hasMainArchive && item.mainClipsText) {
        const mainLine = document.createElement('div');
        const mainStrong = document.createElement('strong');
        mainStrong.style.color = '#8A1538';
        mainStrong.textContent = '🎬 ' + (item.mainArchiveName || 'أرشيف الفيديو (العربي والإنجليزي)') + ': ';
        const mainSpan = document.createElement('span');
        mainSpan.textContent = String(item.mainClipsText);
        mainLine.append(mainStrong, mainSpan);
        detailsBox.appendChild(mainLine);
      }
      if (item.hasLanguagesArchive && item.languagesClipsText) {
        const langLine = document.createElement('div');
        if (item.hasMainArchive && item.mainClipsText) langLine.style.marginTop = '4px';
        const langStrong = document.createElement('strong');
        langStrong.style.color = '#1b4f72';
        langStrong.textContent = '🌐 ' + (item.languagesArchiveName || 'ارشيف فيديوهات اللغات') + ': ';
        const langSpan = document.createElement('span');
        langSpan.textContent = String(item.languagesClipsText);
        langLine.append(langStrong, langSpan);
        detailsBox.appendChild(langLine);
      }
      row.appendChild(detailsBox);
    }

    if (item.customMessage) {
      const msg = document.createElement('div');
      msg.style.cssText = 'margin-top:3px;font-size:13px';
      msg.textContent = '💬 ' + item.customMessage;
      row.append(msg);
    }

    const age = document.createElement('div');
    age.className = 'qna-missed-age';
    age.style.cssText = 'margin-top:4px;font-size:12px;color:#555';
    let clock = '';
    try { clock = new Date(item.ts).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'Asia/Qatar' }); } catch (_) { clock = ''; }
    const issued = clock ? 'صدر الساعة ' + digits(clock) : 'صدر';
    row.append(age);

    const url = String(item.savedUrl || '');
    const defaultClipHref = kind === 'clip' ? '/video-archive' : (url.startsWith('/') ? url : '/infographics-archive');
    if (isBatchClip && (item.hasMainArchive || item.hasLanguagesArchive)) {
      const linksWrap = document.createElement('div');
      linksWrap.style.cssText = 'display:flex;flex-wrap:wrap;gap:12px;margin-top:6px';
      if (item.hasMainArchive) {
        const mainLink = document.createElement('a');
        mainLink.href = item.mainArchiveUrl || defaultClipHref;
        mainLink.target = '_blank';
        mainLink.rel = 'noopener noreferrer';
        mainLink.textContent = '🎬 فتح ' + (item.mainArchiveName || 'أرشيف الفيديو (العربي والإنجليزي)');
        mainLink.style.cssText = 'display:inline-block;font-size:12.5px;color:#8A1538;font-weight:700';
        linksWrap.appendChild(mainLink);
      }
      if (item.hasLanguagesArchive) {
        const langLink = document.createElement('a');
        langLink.href = item.languagesArchiveUrl || '/video-archive?page=languages';
        langLink.target = '_blank';
        langLink.rel = 'noopener noreferrer';
        langLink.textContent = '🌐 فتح ' + (item.languagesArchiveName || 'ارشيف فيديوهات اللغات');
        langLink.style.cssText = 'display:inline-block;font-size:12.5px;color:#1b4f72;font-weight:700';
        linksWrap.appendChild(langLink);
      }
      row.appendChild(linksWrap);
    } else {
      const link = document.createElement('a');
      link.href = kind === 'clip' ? (clipMeta.archiveUrl || defaultClipHref) : defaultClipHref;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.textContent = kind === 'clip' ? clipMeta.missedOpenLabel : '👁️ عرض';
      link.style.cssText = 'display:inline-block;margin-top:6px;font-size:13px;color:#8A1538;font-weight:700';
      row.append(link);
    }

    body.prepend(row);
    if (typeof Q.startNotificationAgeTimer === 'function') Q.startNotificationAgeTimer(age, item.ts, issued + ' —', issued + ' — الآن');
    else age.textContent = issued;
  }
  const count = body.children.length;
  const countText = count === 1 ? 'إشعار واحد' : (count === 2 ? 'إشعاران' : digits(String(count)) + (count <= 10 ? ' إشعارات' : ' إشعاراً'));
  panel.querySelector('#qnaMissedNotificationsTitle').textContent = 'فاتك ' + countText + ' خلال آخر ٣ ساعات';
  return panel;
};
