window.QNA = window.QNA || {};

// v3.11.88 — Admin box «🏢 عنوان المكتب (مؤشر الموقع في البوتات)».
// Shows the address the server sees for THIS page (open it from an office PC to check the office
// address), and the editable list of office public addresses. The bots label every IP with
// «🏢 عنوان المكتب» or «🔸 عنوان مختلف (provider)» — a first hint only, never a confirmation.
window.QNA.renderAdminOfficeIpsPanel = async function renderAdminOfficeIpsPanel(container) {
  if (!container) { console.warn('[QNA] office ips admin container missing'); return; }
  const api = window.QNA.callAdminOfficeIpsApi;
  if (typeof api !== 'function') { console.warn('[QNA] office ips admin helper missing'); return; }
  const el = (tag, text, style) => {
    const node = document.createElement(tag);
    if (text !== undefined) node.textContent = text;
    if (style) node.style.cssText = style;
    return node;
  };
  const kindText = { office: '🏢 عنوان المكتب', other: '🔸 عنوان مختلف', local: '🔒 شبكة داخلية', none: '—' };

  container.innerHTML = '';
  const panel = el('div');
  panel.className = 'amir-watch-panel office-ips-admin';
  panel.dir = 'rtl';
  panel.appendChild(el('h3', '🏢 عنوان المكتب (مؤشر الموقع في البوتات)'));
  panel.appendChild(el('div',
    'كل عنوان IP في رسائل البوتات يظهر معه «🏢 عنوان المكتب» إذا كان من القائمة أدناه، أو «🔸 عنوان مختلف» مع اسم مزوّد الخدمة. '
    + 'هذا مؤشر أولي فقط وليس تأكيداً للموقع: نقطة اتصال الجوال داخل المبنى تظهر «عنوان مختلف»، وشبكة VPN من المنزل قد تظهر «عنوان المكتب».',
    'font-size:13px;color:#555;line-height:1.7;margin-bottom:12px;'));
  const you = el('div', 'جارٍ التحميل…', 'background:#faf7f8;border:1px solid #f0e6ea;border-radius:8px;padding:10px 14px;margin-bottom:12px;font-size:14px;');
  you.id = 'officeIpsYou';
  panel.appendChild(you);
  panel.appendChild(el('label', 'عناوين المكتب (عنوان في كل سطر):', 'display:block;font-weight:600;margin-bottom:6px;'));
  const input = el('textarea', undefined, 'width:100%;max-width:340px;min-height:70px;font:inherit;padding:7px 10px;border:1px solid #ccc;border-radius:6px;box-sizing:border-box;direction:ltr;text-align:left;');
  input.id = 'officeIpsInput';
  panel.appendChild(input);
  const row = el('div', undefined, 'display:flex;flex-wrap:wrap;align-items:center;gap:10px;margin-top:8px;');
  const save = el('button', 'حفظ', 'font:inherit;font-size:13px;padding:6px 14px;border-radius:6px;border:1px solid #8a1538;background:#8a1538;color:#fff;cursor:pointer;');
  save.type = 'button';
  save.id = 'officeIpsSave';
  const addMine = el('button', '➕ إضافة عنواني الحالي', 'font:inherit;font-size:13px;padding:6px 12px;border-radius:6px;border:1px solid #8a1538;background:#fff;color:#8a1538;cursor:pointer;');
  addMine.type = 'button';
  addMine.id = 'officeIpsAddMine';
  const status = el('span', '', 'font-size:13px;color:#555;');
  status.id = 'officeIpsStatus';
  status.setAttribute('role', 'status');
  row.append(save, addMine, status);
  panel.appendChild(row);
  const meta = el('div', '', 'font-size:12px;color:#6b6b76;margin-top:8px;');
  panel.appendChild(meta);
  container.appendChild(panel);

  let yourIp = '';
  const draw = (data) => {
    yourIp = data.yourIp || '';
    you.textContent = '';
    you.append('عنوانك كما يراه الخادم الآن: ');
    const ip = el('b', yourIp || 'غير معروف');
    ip.dir = 'ltr';
    you.append(ip, ` · ${kindText[data.yourKind] || '—'}${data.yourProvider ? ` (${data.yourProvider})` : ''}`);
    input.value = (data.ips || []).join('\n');
    meta.textContent = data.isDefault
      ? 'القائمة الافتراضية (لم تُحفظ قائمة بعد).'
      : `آخر حفظ: ${new Date(data.updatedAt).toLocaleString('ar-QA', { timeZone: 'Asia/Qatar' })}${data.updatedBy ? ` — ${data.updatedBy}` : ''}`;
    addMine.disabled = data.yourKind !== 'other'; // only a public address that is not already listed
  };

  save.addEventListener('click', async () => {
    const ips = input.value.split(/[\s,،]+/).map((v) => v.trim()).filter(Boolean);
    status.textContent = 'جارٍ الحفظ…';
    const result = await api(ips);
    if (!result.ok) { status.textContent = '⚠️ ' + result.error; status.style.color = '#b42318'; return; }
    status.style.color = '#157f3b';
    status.textContent = '✅ تم الحفظ — يظهر في رسائل البوتات خلال 30 ثانية';
    draw(result);
  });
  addMine.addEventListener('click', () => {
    if (!yourIp) return;
    const list = input.value.split(/[\s,،]+/).map((v) => v.trim()).filter(Boolean);
    if (!list.includes(yourIp)) list.push(yourIp);
    input.value = list.join('\n');
    status.style.color = '#555';
    status.textContent = 'اضغط «حفظ» لتثبيت التغيير.';
  });

  const first = await api();
  if (!first.ok) { you.textContent = '⚠️ ' + first.error; return; }
  draw(first);
};
