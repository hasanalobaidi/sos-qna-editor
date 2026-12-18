// v3.09.76 — Client fetcher for official QNA stock opening & closing articles.
// Fetches news text, populates paste box, parses data, and applies it to infographic fields.
// One function per file (QNA rule).

function fetchQnaStockArticleClient(type, triggerBtn, pasteInput, statusDiv, container, targetDate) {
  var normType = type === 'closing' ? 'closing' : 'opening';
  var typeLabel = normType === 'opening' ? 'افتتاحية البورصة' : 'ختام البورصة';

  var dateParam = targetDate;
  if (!dateParam && window.QNA && typeof window.QNA.getSelectedInfographicIsoDate === 'function') {
    dateParam = window.QNA.getSelectedInfographicIsoDate();
  }

  if (triggerBtn) {
    triggerBtn.disabled = true;
    triggerBtn.dataset.origText = triggerBtn.innerHTML;
    triggerBtn.innerHTML = '⏳ جلب خبر ' + typeLabel + ' من وكالة قنا...';
  }

  if (statusDiv) {
    statusDiv.style.display = 'block';
    statusDiv.style.background = '#e8f4fd';
    statusDiv.style.color = '#004085';
    var dateHint = dateParam ? ' لتاريخ (' + dateParam + ')' : '';
    statusDiv.textContent = 'جارٍ الاتصال بوكالة الأنباء القطرية وجلب خبر ' + typeLabel + dateHint + '...';
  }

  var url = '/api/infographics/qna-stock-article?type=' + encodeURIComponent(normType) + (dateParam ? '&date=' + encodeURIComponent(dateParam) : '');
  fetch(url)
    .then(function(res) {
      if (!res.ok) {
        if (res.status === 404) {
          throw new Error('لم تصدر نشرة رسمية لـ ' + typeLabel + ' لهذا التاريخ (عطلة نهاية الأسبوع أو إجازة رسمية)');
        }
        throw new Error('فشل الاتصال بخادم قنا (HTTP ' + res.status + ')');
      }
      return res.json();
    })
    .then(function(data) {
      if (!data || !data.ok || !data.text) {
        throw new Error(data && data.error ? data.error : 'لم تصدر نشرة رسمية لـ ' + typeLabel + ' لهذا التاريخ');
      }

      const expectedTemplate = normType === 'opening' ? 'infographic-stock-opening' : 'infographic-stock-closing';
      if (!window.QNA?.isCurrentAutoFillTarget?.([expectedTemplate].concat(window.QNA?.getStockArticleExtraTemplates?.(normType) || []), dateParam)) { // v3.12.08: + «افتتاح البورصة»
        throw new Error('تغيّر القالب أو التاريخ أثناء جلب الخبر؛ لم تُطبّق بيانات الخبر القديم.');
      }

      // 1. Populate textarea with full article text
      if (pasteInput) {
        pasteInput.value = data.text;
        pasteInput.dispatchEvent(new Event('input', { bubbles: true }));
      }

      // 2. Parse article content
      var parsed = null;
      if (normType === 'opening') {
        if (window.QNA && typeof window.QNA.parseStockOpeningArticle === 'function') {
          parsed = window.QNA.parseStockOpeningArticle(data.text);
          // v3.14.138: fill what the article gives, mark what it lacks, warn when the QNA article is wrong / incomplete
          if (parsed && parsed.ok && typeof window.QNA.applyStockOpeningArticleWithNotice === 'function') {
            var openingHead = '✓ تم جلب خبر ' + typeLabel + ' من وكالة قنا (QNA)' + (data.title ? ' «' + data.title + '»' : '') + '. '
              + (window.QNA?.formatQnaArticlePublication?.(data.publishDateTime) || 'وقت نشر الخبر غير متاح');
            var openingResult = window.QNA.applyStockOpeningArticleWithNotice(parsed, container, statusDiv, openingHead);
            if (!openingResult || !openingResult.count) throw new Error('تعذر تعبئة حقول افتتاحية البورصة؛ يرجى إعادة فتح القالب والمحاولة مجددًا.');
            return; // status already written by the notice
          }
        }
      } else {
        if (window.QNA && typeof window.QNA.parseStockClosingArticle === 'function') {
          parsed = window.QNA.parseStockClosingArticle(data.text);
          if (parsed && parsed.ok && typeof window.QNA.applyStockClosingData === 'function') {
            const required = ['index', 'change_points', 'change_percent', 'volume', 'value', 'trades', 'gainers_count', 'losers_count', 'unchanged_count'];
            if (required.some(key => parsed[key] === undefined || parsed[key] === null || parsed[key] === '')) {
              throw new Error('خبر الختام لا يتضمن جميع مؤشرات التداول المطلوبة؛ لم تُعبّأ حقول ناقصة.');
            }
            var closingResult = window.QNA.applyStockClosingData(parsed, container);
            if (!closingResult || closingResult.count < required.length) throw new Error('تعذر تعبئة جميع مؤشرات ختام البورصة؛ يرجى إعادة فتح القالب والمحاولة مجددًا.');
          }
        }
      }
      if (!parsed || !parsed.ok) throw new Error('تعذر استخراج بيانات البورصة من خبر قنا.');

      // 3. Update status div
      if (statusDiv) {
        statusDiv.style.display = 'block';
        var titleSnippet = data.title ? ' «' + data.title + '»' : '';
        var published = window.QNA?.formatQnaArticlePublication?.(data.publishDateTime) || 'وقت نشر الخبر غير متاح';
        var missingRows = normType === 'closing' && (!parsed.gainers?.length || !parsed.losers?.length);
        statusDiv.style.background = missingRows ? '#fff3cd' : '#e6f7ec';
        statusDiv.style.color = missingRows ? '#664d03' : '#0e703c';
        var fillNote = missingRows
          ? 'تم تعبئة المؤشرات الواردة في الخبر. الخبر لا يتضمن أسماء ونسب أكبر الرابحين والخاسرين؛ تحقق من هذه الصفوف يدوياً قبل التصدير. '
          : 'تمت تعبئة الحقول الواردة في الخبر آلياً. ';
        statusDiv.textContent = '✓ تم جلب خبر ' + typeLabel + ' من وكالة قنا (QNA)' + titleSnippet + '. ' + fillNote + published;
      }
    })
    .catch(function(err) {
      if (statusDiv) {
        statusDiv.style.display = 'block';
        statusDiv.style.background = '#fde8e8';
        statusDiv.style.color = '#c5192d';
        statusDiv.textContent = 'خطأ أثناء جلب خبر قنا: ' + (err.message || err);
      }
    })
    .finally(function() {
      if (triggerBtn) {
        triggerBtn.disabled = false;
        triggerBtn.innerHTML = triggerBtn.dataset.origText || '📰 جلب الخبر الرسمي (وكالة قنا)';
      }
    });
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.fetchQnaStockArticleClient = fetchQnaStockArticleClient;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = fetchQnaStockArticleClient;
}
