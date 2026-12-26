window.QNA = window.QNA || {};

// «✂️ إزالة الخلفية» dialog for one infographic image slot: original vs. cut-out on a checkerboard,
// edge softness, leftover-spot cleanup, erase/restore brush, then «اعتماد» (upload transparent PNG) or «الأصل».
window.QNA.openPortraitCutoutDialog = async function openPortraitCutoutDialog(key) {
  const id = window.state.template;
  const current = window.infographicValues?.[key] || '';
  window.QNA.portraitCutoutOriginals ||= {};
  const record = window.QNA.portraitCutoutOriginals[id + ':' + key];
  const sourceUrl = record && record.cutout === current ? record.original : current;
  if (!sourceUrl) return;
  document.getElementById('portraitCutoutOverlay')?.remove();

  const overlay = document.createElement('div');
  overlay.id = 'portraitCutoutOverlay'; overlay.className = 'pc-overlay'; overlay.dir = 'rtl';
  overlay.innerHTML = `
    <div class="pc-dialog" role="dialog" aria-modal="true" aria-labelledby="pcTitle">
      <div class="pc-head"><h3 id="pcTitle">✂️ إزالة خلفية الصورة</h3><button type="button" class="pc-close" aria-label="إغلاق">×</button></div>
      <p class="pc-status" role="status">جارٍ تجهيز أداة إزالة الخلفية… (أول مرة فقط: تحميل النموذج ~25MB)</p>
      <div class="pc-stage">
        <figure><figcaption>الأصل</figcaption><div class="pc-frame"><img class="pc-original" alt="الصورة الأصلية"></div></figure>
        <figure><figcaption>بعد إزالة الخلفية</figcaption><div class="pc-frame pc-checker"><canvas class="pc-result"></canvas></div></figure>
      </div>
      <div class="pc-controls">
        <label class="pc-field">نعومة الحواف <input type="range" class="pc-soft" min="0" max="100" value="70"></label>
        <label class="pc-check"><input type="checkbox" class="pc-clean" checked> تنظيف البقع المنفصلة</label>
        <div class="pc-brush" role="group" aria-label="الفرشاة">
          <button type="button" data-mode="0" class="is-active">بدون فرشاة</button>
          <button type="button" data-mode="-1">🧽 ممحاة</button>
          <button type="button" data-mode="1">🖌️ استعادة</button>
          <label class="pc-field">حجم الفرشاة <input type="range" class="pc-size" min="4" max="80" value="24"></label>
          <button type="button" class="pc-clear-brush">مسح تعديلات الفرشاة</button>
        </div>
      </div>
      <div class="pc-foot">
        <button type="button" class="pc-apply" disabled>✓ اعتماد</button>
        <button type="button" class="pc-restore" ${record && record.cutout === current ? '' : 'disabled'}>↺ الأصل</button>
        <button type="button" class="pc-cancel">إلغاء</button>
      </div>
    </div>`;
  document.body.append(overlay);
  const $ = sel => overlay.querySelector(sel);
  const status = $('.pc-status'), result = $('.pc-result'), soft = $('.pc-soft'), clean = $('.pc-clean');
  $('.pc-original').src = sourceUrl;
  const close = () => { overlay.remove(); document.removeEventListener('keydown', onKey); };
  const onKey = event => { if (event.key === 'Escape') close(); };
  document.addEventListener('keydown', onKey);
  $('.pc-close').onclick = close; $('.pc-cancel').onclick = close;
  overlay.addEventListener('mousedown', event => { if (event.target === overlay) close(); });
  $('.pc-restore').onclick = () => { window.QNA.setInfographicImageUrl(key, record.original); delete window.QNA.portraitCutoutOriginals[id + ':' + key]; close(); };

  let job;
  try {
    const t0 = performance.now();
    job = await window.QNA.computePortraitAlphaMask(sourceUrl);
    job.cleaned = window.QNA.keepLargestMaskRegion(job.mask, job.width, job.height);
    job.brush = new Int8Array(job.width * job.height);
    status.textContent = 'تمت إزالة الخلفية (' + Math.round(performance.now() - t0) + ' ms) — راجع الحواف واستخدم الممحاة لإزالة علم أو جسم ملاصق.';
  } catch (error) {
    status.textContent = '⚠️ تعذر تشغيل إزالة الخلفية في هذا المتصفح: ' + (error && error.message ? error.message : error);
    return;
  }
  let pending = false;
  const redraw = () => {
    if (pending) return; pending = true;
    requestAnimationFrame(() => {
      pending = false;
      const alpha = window.QNA.buildCutoutAlpha(clean.checked ? job.cleaned : job.mask, job.brush, soft.value);
      window.QNA.renderCutoutCanvas(job.canvas, alpha, result);
    });
  };
  redraw();
  soft.oninput = redraw; clean.onchange = redraw;
  $('.pc-apply').disabled = false;

  let mode = 0, painting = false;
  overlay.querySelectorAll('.pc-brush [data-mode]').forEach(button => {
    button.onclick = () => {
      mode = Number(button.dataset.mode);
      overlay.querySelectorAll('.pc-brush [data-mode]').forEach(b => b.classList.toggle('is-active', b === button));
      result.style.cursor = mode ? 'crosshair' : 'default';
    };
  });
  $('.pc-clear-brush').onclick = () => { job.brush.fill(0); redraw(); };
  const dab = event => {
    const rect = result.getBoundingClientRect();
    const scale = result.width / rect.width;
    window.QNA.paintCutoutBrush(job.brush, job.width, job.height, (event.clientX - rect.left) * scale, (event.clientY - rect.top) * scale, Number($('.pc-size').value) * scale, mode);
    redraw();
  };
  result.onpointerdown = event => { if (!mode) return; painting = true; result.setPointerCapture(event.pointerId); dab(event); };
  result.onpointermove = event => { if (painting) dab(event); };
  result.onpointerup = result.onpointercancel = () => { painting = false; };

  $('.pc-apply').onclick = async () => {
    $('.pc-apply').disabled = true; status.textContent = 'جارٍ حفظ الصورة الشفافة…';
    try {
      const alpha = window.QNA.buildCutoutAlpha(clean.checked ? job.cleaned : job.mask, job.brush, soft.value);
      const url = await window.QNA.uploadCutoutPng(window.QNA.renderCutoutCanvas(job.canvas, alpha));
      window.QNA.portraitCutoutOriginals[id + ':' + key] = { original: sourceUrl, cutout: url };
      if (window.state.template === id) window.QNA.setInfographicImageUrl(key, url);
      const slotStatus = document.getElementById('info_image_status_' + key);
      if (slotStatus) slotStatus.textContent = 'تمت إزالة الخلفية (PNG شفاف) — يمكن الرجوع للأصل من نفس الزر';
      close();
    } catch (error) {
      status.textContent = '⚠️ ' + error.message; $('.pc-apply').disabled = false;
    }
  };
};
