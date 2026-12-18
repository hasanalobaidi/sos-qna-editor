// Guided Al Majmoua paste for five winners and five losers; totals remain from QNA.
function installStockClosingGroupSource(bar, container, status) {
  if (!bar || !container || !status) {
    console.warn('[QNA] Al Majmoua ranking controls missing');
    return;
  }
  const section = document.createElement('details');
  section.id = 'qna-stock-closing-group-source';
  section.style.cssText = 'margin-top:8px;padding:8px;border:1px solid #c8e6c9;border-radius:6px;background:#f8fbf8;font-size:12px;';
  const heading = document.createElement('summary');
  heading.style.cssText = 'cursor:pointer;font-weight:600;color:#1b5e20;';
  heading.textContent = '📋 المجموعة: ترتيب الشركات أو جميع البيانات (لصق موجّه)';
  section.appendChild(heading);
  const guide = document.createElement('p');
  guide.textContent = 'افتح صفحة المجموعة وتحقق من تاريخ الجلسة. الصق خمسة أسطر في كل قائمة، بالشكل: اسم الشركة | 1.23%. عند اختيار جميع البيانات، أدخل مؤشرات الإغلاق التسعة من صفحة المجموعة أيضاً.';
  section.appendChild(guide);
  const link = document.createElement('a');
  link.href = 'https://webd.thegroup.com.qa/ar/markets/qatar';
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.textContent = 'فتح أسعار بورصة قطر في المجموعة ↗';
  section.appendChild(link);
  const dateLabel = document.createElement('label');
  dateLabel.style.cssText = 'display:block;margin-top:8px;';
  dateLabel.textContent = 'تاريخ الجلسة الظاهر في المجموعة:';
  const sourceDate = document.createElement('input');
  sourceDate.type = 'date';
  sourceDate.id = 'qna-stock-closing-group-date';
  sourceDate.style.cssText = 'display:block;width:100%;box-sizing:border-box;margin:4px 0;padding:5px;';
  dateLabel.appendChild(sourceDate);
  section.appendChild(dateLabel);
  const mode = document.createElement('select');
  mode.id = 'qna-stock-closing-group-mode';
  mode.style.cssText = 'display:block;width:100%;margin:6px 0;padding:6px;';
  mode.innerHTML = '<option value="rankings">المجموعة: ترتيب الشركات فقط</option><option value="all">المجموعة: جميع البيانات</option>';
  section.appendChild(mode);
  const metricsBox = document.createElement('div');
  metricsBox.id = 'qna-stock-closing-group-metrics';
  metricsBox.style.display = 'none';
  const metricLabels = [
    ['index', 'المؤشر العام'], ['change_points', 'التغير بالنقاط'], ['change_percent', 'التغير بالنسبة %'],
    ['volume', 'حجم التداول'], ['value', 'قيمة التداول'], ['trades', 'عدد الصفقات'],
    ['gainers_count', 'عدد الشركات الرابحة'], ['losers_count', 'عدد الشركات الخاسرة'], ['unchanged_count', 'عدد الشركات المستقرة']
  ];
  for (const [key, label] of metricLabels) {
    const fieldLabel = document.createElement('label');
    fieldLabel.style.cssText = 'display:block;margin:5px 0;';
    fieldLabel.textContent = label;
    const input = document.createElement('input');
    input.type = 'text';
    input.dataset.stockMetric = key;
    input.style.cssText = 'width:100%;box-sizing:border-box;padding:5px;';
    fieldLabel.appendChild(input);
    metricsBox.appendChild(fieldLabel);
  }
  section.appendChild(metricsBox);
  mode.addEventListener('change', function() {
    metricsBox.style.display = mode.value === 'all' ? 'block' : 'none';
    apply.textContent = mode.value === 'all' ? 'تعبئة جميع بيانات المجموعة' : 'تعبئة ترتيب المجموعة فقط';
  });
  const gainers = document.createElement('textarea');
  gainers.id = 'qna-stock-closing-group-gainers';
  gainers.rows = 5;
  gainers.placeholder = 'الرابحون: شركة | +1.23%، سطر لكل شركة';
  gainers.style.cssText = 'width:100%;box-sizing:border-box;margin:4px 0;';
  section.appendChild(gainers);
  const losers = document.createElement('textarea');
  losers.id = 'qna-stock-closing-group-losers';
  losers.rows = 5;
  losers.placeholder = 'الخاسرون: شركة | -1.23%، سطر لكل شركة';
  losers.style.cssText = 'width:100%;box-sizing:border-box;margin:4px 0;';
  section.appendChild(losers);
  const apply = document.createElement('button');
  apply.type = 'button';
  apply.textContent = 'تعبئة ترتيب المجموعة فقط';
  apply.style.cssText = 'width:100%;padding:7px;border:0;border-radius:5px;background:#8A1538;color:white;cursor:pointer;';
  apply.addEventListener('click', function() {
    const selectedDate = window.QNA?.getSelectedInfographicIsoDate?.();
    const parsedGainers = window.QNA?.parseStockClosingRankingLines?.(gainers.value, 'gainer');
    const parsedLosers = window.QNA?.parseStockClosingRankingLines?.(losers.value, 'loser');
    let error = '';
    if (!selectedDate || !sourceDate.value || sourceDate.value !== selectedDate) error = 'يجب إدخال تاريخ جلسة المجموعة نفسه المحدد في التصميم.';
    else if (!window.QNA?.isCurrentAutoFillTarget?.(['infographic-stock-closing'], selectedDate)) error = 'قالب ختام البورصة غير نشط.';
    else if (!parsedGainers?.ok) error = parsedGainers?.error || 'قائمة الرابحين غير صالحة.';
    else if (!parsedLosers?.ok) error = parsedLosers?.error || 'قائمة الخاسرين غير صالحة.';
    else if (new Set([...parsedGainers.rows, ...parsedLosers.rows].map(row => row.name)).size !== 10) error = 'الشركة نفسها موجودة في القائمتين.';
    const metrics = {};
    if (!error && mode.value === 'all') {
      for (const input of metricsBox.querySelectorAll('input[data-stock-metric]')) {
        const value = input.value.trim();
        const numeric = Number(value.replace(/[,%\s]/g, '').replace('−', '-'));
        if (!value || !Number.isFinite(numeric)) {
          error = 'أكمل جميع مؤشرات الإغلاق التسعة بأرقام صحيحة من صفحة المجموعة.';
          break;
        }
        metrics[input.dataset.stockMetric] = value;
      }
    }
    if (!error) {
      const applied = window.QNA?.applyStockClosingData?.({ ...metrics, gainers: parsedGainers.rows, losers: parsedLosers.rows }, container);
      if (!applied || applied.count !== (mode.value === 'all' ? 29 : 20)) error = 'تعذر تعبئة جميع الحقول المطلوبة.';
    }
    status.style.display = 'block';
    status.style.background = error ? '#fde8e8' : '#e6f7ec';
    status.style.color = error ? '#c5192d' : '#0e703c';
    status.textContent = error ? '⚠ ' + error : '✓ تم تعبئة ' + (mode.value === 'all' ? 'جميع بيانات ختام البورصة' : 'ترتيب الشركات فقط') + ' من المجموعة لجلسة ' + selectedDate + '.';
  });
  section.appendChild(apply);
  bar.appendChild(section);
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installStockClosingGroupSource = installStockClosingGroupSource;
}
if (typeof module !== 'undefined' && module.exports) module.exports = installStockClosingGroupSource;
