window.QNA = window.QNA || {};

// v3.13.14 — Admin «🤖 الثوابت الآلية» (Hasan 1 Nov 2026). Replaces the v3.12.48 general-mode box and the v3.12.49 rows.
// Three states everywhere — «✅ يعمل — معتمد» (with the usual notification) · «🧪 يعمل — للتدريب» (no notification) · «⛔ متوقف»
// (no data pull, no save, no notification):
//   • general box: one click sets EVERY automatic template;
//   • one row per template, its own state; rows grouped «🎬 مقاطع فيديو» / «📊 إنفوجرافيك», plus a weather line that says
//     plainly which weather output runs now (clip vs infographic). No date schedule any more.
window.QNA.renderAdminAutoSwitchesPanel = async function renderAdminAutoSwitchesPanel(container) {
  if (!container) { console.warn('[QNA] auto switches panel container missing'); return; }
  const api = window.QNA.callAdminAutoTemplatesApi;
  const apiAll = window.QNA.callAdminAutoTemplatesAllApi;
  if (typeof api !== 'function' || typeof apiAll !== 'function') { console.warn('[QNA] auto switches API helpers missing'); return; }
  const el = (tag, text, style) => {
    const node = document.createElement(tag);
    if (text !== undefined) node.textContent = text;
    if (style) node.style.cssText = style;
    return node;
  };
  const STATES = [
    { key: 'approved', label: '✅ يعمل — معتمد', sub: 'مع التنبيه المعتاد', on: 'background:#0e703c;color:#fff;border-color:#0a5a30;' },
    { key: 'training', label: '🧪 يعمل — للتدريب', sub: 'بدون تنبيه', on: 'background:#FFD60A;color:#3a2e00;border-color:#b38f00;' },
    { key: 'off', label: '⛔ متوقف', sub: 'لا يُنفَّذ', on: 'background:#555;color:#fff;border-color:#333;' }
  ];
  const stateOf = (t) => (t.enabled ? (t.mode === 'approved' ? 'approved' : 'training') : 'off');
  const isVideo = (t) => /^video-/.test(t.template);
  const isWeather = (t) => /weather/.test(t.template);
  const segment = (current, onPick, extraClass) => {
    const wrap = el('div', undefined, 'display:inline-flex;flex-wrap:wrap;gap:6px;');
    STATES.forEach((s) => {
      const b = el('button', undefined, 'font:inherit;font-size:13px;line-height:1.3;padding:6px 12px;border-radius:8px;cursor:pointer;border:1px solid #ccc;text-align:center;'
        + (current === s.key ? s.on + 'font-weight:800;box-shadow:0 0 0 2px rgba(138,21,56,.25);' : 'background:#fff;color:#333;'));
      b.type = 'button';
      b.className = extraClass;
      b.dataset.state = s.key;
      b.setAttribute('aria-pressed', current === s.key ? 'true' : 'false');
      b.append(el('div', s.label), el('div', s.sub, 'font-size:11px;font-weight:500;opacity:.85;'));
      b.addEventListener('click', () => { if (current !== s.key) onPick(s.key); });
      wrap.appendChild(b);
    });
    return wrap;
  };

  container.innerHTML = '';
  const panel = el('div');
  panel.className = 'amir-watch-panel auto-switches-admin';
  panel.dir = 'rtl';
  panel.appendChild(el('h3', '🤖 الثوابت الآلية — التشغيل ووضع الحفظ'));
  panel.appendChild(el('div',
    '«معتمد» يُحفظ بشارة ✅ معتمد ويُرسل التنبيه المعتاد؛ «للتدريب» يُحفظ بشارة ⚠️ غير معتمد / للتدريب بدون تنبيه؛ '
    + '«متوقف» لا يسحب بيانات ولا يحفظ ولا ينبّه حتى تشغيله مجدداً. التغيير يسري على النسخ الآلية القادمة فقط. '
    + 'أي قالب آلي جديد يبدأ «للتدريب» حتى تحوّله إلى «معتمد».',
    'font-size:13px;color:#555;line-height:1.7;margin-bottom:12px;'));
  const weatherLine = el('div', undefined, 'margin-bottom:14px;');
  panel.appendChild(weatherLine);
  const general = el('div', undefined, 'padding:12px;border:2px solid #8A1538;border-radius:10px;margin-bottom:14px;background:#fff7fa;');
  panel.appendChild(general);
  const groups = el('div', undefined, 'display:flex;flex-direction:column;gap:14px;');
  panel.appendChild(groups);
  const status = el('div', 'جارٍ التحميل…', 'font-size:13px;color:#555;margin-top:10px;');
  status.setAttribute('role', 'status');
  panel.appendChild(status);
  container.appendChild(panel);

  let draw = null;
  const run = async (call, confirmText) => {
    if (confirmText && !window.confirm(confirmText)) return;
    status.style.color = '#555';
    status.textContent = 'جارٍ الحفظ…';
    const result = await call();
    if (!result.ok) { status.style.color = '#b42318'; status.textContent = '⚠️ ' + result.error; return; }
    draw(result);
    status.style.color = '#157f3b';
    status.textContent = '✅ تم الحفظ';
  };
  draw = (data) => {
    const list = data.templates || [];
    // Weather: which output runs now — clip and / or infographic.
    weatherLine.innerHTML = '';
    const weather = list.filter(isWeather);
    if (weather.length) {
      const part = (items, icon, name) => {
        const running = items.filter((t) => t.enabled);
        const text = running.length
          ? `${icon} ${name}: 🟢 يعمل الآن (${running.map((t) => (t.mode === 'approved' ? 'معتمد' : 'للتدريب')).filter((v, i, a) => a.indexOf(v) === i).join(' / ')})`
          : `${icon} ${name}: ⛔ متوقف حالياً`;
        return el('div', text, 'font-size:15px;font-weight:800;padding:8px 12px;border-radius:8px;'
          + (running.length ? 'background:#e8f6ee;color:#0a5a30;border:1px solid #0e703c;' : 'background:#f1f1f1;color:#555;border:1px solid #bbb;'));
      };
      const box = el('div', undefined, 'display:flex;flex-wrap:wrap;gap:8px;align-items:center;');
      box.append(el('span', '🌤️ الطقس الآن:', 'font-weight:800;color:#8A1538;'),
        part(weather.filter(isVideo), '🎬', 'مقطع فيديو الطقس'),
        part(weather.filter((t) => !isVideo(t)), '📊', 'إنفوجرافيك الطقس'));
      weatherLine.appendChild(box);
    }
    // General box.
    general.innerHTML = '';
    const states = list.map(stateOf);
    const same = states.length && states.every((s) => s === states[0]) ? states[0] : '';
    general.append(el('div', '⚙️ كل القوالب الآلية معاً', 'font-weight:800;color:#8A1538;margin-bottom:4px;'),
      el('div', same ? 'كل القوالب الآن على نفس الحالة.' : 'القوالب الآن على حالات مختلفة (انظر كل قالب أدناه). اختيار حالة هنا يطبّقها على الجميع.',
        'font-size:12px;color:#555;margin-bottom:8px;'),
      segment(same, (state) => run(() => apiAll(state),
        'تطبيق «' + STATES.find((s) => s.key === state).label + '» على كل القوالب الآلية (' + list.length + ')؟'), 'auto-all-state'));
    // Rows, grouped.
    groups.innerHTML = '';
    [['🎬 مقاطع فيديو', list.filter(isVideo)], ['📊 إنفوجرافيك', list.filter((t) => !isVideo(t))]].forEach(([title, items]) => {
      if (!items.length) return;
      const g = el('div');
      g.appendChild(el('div', title, 'font-weight:800;color:#8A1538;margin-bottom:6px;'));
      items.forEach((t) => {
        const state = stateOf(t);
        const row = el('div', undefined, 'display:flex;flex-wrap:wrap;align-items:center;gap:10px;padding:8px 12px;margin-bottom:6px;border:1px solid #f0e6ea;border-radius:8px;background:' + (t.enabled ? '#fff' : '#f3f3f3') + ';');
        row.dataset.template = t.template;
        row.dataset.state = state;
        const name = el('div', undefined, 'min-width:240px;');
        name.append(el('b', t.nameAr, 'color:' + (t.enabled ? '#8A1538' : '#777') + ';font-size:15px;'),
          el('span', isVideo(t) ? ' 🎬 مقطع فيديو' : ' 📊 إنفوجرافيك', 'font-size:12px;color:#666;'));
        const now = el('div', t.enabled ? (t.mode === 'approved' ? 'اليوم: ✅ معتمد' : 'اليوم: ⚠️ للتدريب') : 'اليوم: ⛔ لن يُنفَّذ', 'font-size:12px;color:#555;');
        name.appendChild(now);
        row.append(name, segment(state, (next) => run(() => api(next === 'off' ? { template: t.template, enabled: false } : { template: t.template, enabled: true, mode: next })), 'auto-template-state'));
        g.appendChild(row);
      });
      groups.appendChild(g);
    });
    status.style.color = '#555';
    status.textContent = 'اليوم ' + (data.today || '');
  };

  const first = await api();
  if (!first.ok) { status.style.color = '#b42318'; status.textContent = '⚠️ ' + first.error; return; }
  draw(first);
};
