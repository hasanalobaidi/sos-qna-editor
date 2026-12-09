import { state } from '../image-editor/state.js';
import { loadDesignIntoConverter } from './load-design-into-converter.js';
import { renderConverterLayerRows } from './render-converter-layer-rows.js';
import { runTemplateConversion } from './run-template-conversion.js';
import { renderConverterLanguageRows } from './render-converter-language-rows.js';
import { describeDesignCanvasFit } from './describe-design-canvas-fit.js';
import { normalizeTemplateId } from './normalize-template-id.js';
import { fetchGeneratedTemplates } from './fetch-generated-templates.js';
import { renderGeneratedTemplatesList } from './render-generated-templates-list.js';

// Wires the converter page: pick a design, set roles, preview, convert.
//
// Bound ONCE at start-up, reading the current design from module state at click time. Binding
// per selection accumulates duplicate listeners and makes one click fire several times — the
// same rule the Design Studio panels follow.
//
// Preview and Convert run the identical path (`dryRun` only skips the write), so what the admin
// approves is what gets saved rather than a separate rehearsal that could differ.
export function installTemplateConverter() {
  const el = id => document.getElementById(id);
  const designList = el('designList');
  const layerRows = el('layerRows');
  const problems = el('problems');
  const status = el('status');
  const preview = el('backgroundPreview');
  const metaPreview = el('metaPreview');
  const generatedList = el('generatedList');

  let design = null;
  let previewUrl = '';

  const settings = () => ({
    // Normalised here as well as while typing: a value pasted in, or restored by the browser,
    // never passes through the input handler.
    id: normalizeTemplateId(el('templateId').value),
    displayName: el('displayName').value.trim(),
    displayNameAr: el('displayNameAr').value.trim(),
    replace: el('replaceExisting').checked,
    // Arabic is the base and is never listed: it is what the design already is.
    languages: [...document.querySelectorAll('.language-row[data-enabled="yes"]')].map(row => ({
      code: row.dataset.lang,
      mirror: row.querySelector('.lang-mirror').checked,
      // '' means "use the Arabic background", which is the common case once the logo and footer
      // are elements that can move on their own.
      backgroundPage: row.querySelector('.lang-background').value
        ? Number(row.querySelector('.lang-background').value) : null
    })),
    canvasWidth: 1080,
    canvasHeight: 1350
  });

  const showProblems = list => {
    problems.textContent = '';
    for (const message of list) {
      const li = document.createElement('li');
      li.textContent = message;
      problems.appendChild(li);
    }
    problems.hidden = !list.length;
  };

  const showBackground = blob => {
    // Object URLs are revoked before the next one is made: a converter session previews many
    // times, and each unrevoked 1080x1350 PNG would stay in memory until the page closed.
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    previewUrl = URL.createObjectURL(blob);
    preview.src = previewUrl;
    preview.hidden = false;
  };

  // The made-templates panel, re-read from the server after anything that could change it.
  // Reading it back rather than assuming keeps this page honest when the same template was
  // published from the other machine a minute ago.
  const refreshGenerated = async () => {
    if (!generatedList) return;
    try {
      renderGeneratedTemplatesList(generatedList, await fetchGeneratedTemplates(), refreshGenerated);
    } catch (err) {
      generatedList.textContent = `تعذر جلب القوالب المحوّلة: ${err.message}`;
    }
  };

  const run = async (dryRun) => {
    if (!design) { status.textContent = 'اختر تصميماً أولاً.'; return; }
    status.textContent = dryRun ? 'جارٍ التحضير…' : 'جارٍ التحويل…';
    try {
      const result = await runTemplateConversion(design, settings(), { dryRun });
      showProblems(result.errors);
      if (!result.ok) { status.textContent = 'لم يتم التحويل — راجع الملاحظات أعلاه.'; return; }
      showBackground(result.background);
      metaPreview.textContent = JSON.stringify(result.meta, null, 2);
      if (dryRun) {
        status.textContent = 'معاينة فقط — لم يُكتب شيء بعد.';
      } else {
        // Saved is not published. The admin opens it at its real size, checks it, and presses
        // «نشر للمحررين» in the panel below — which is the entire remaining distance between a
        // converted design and a template the newsroom can use.
        status.textContent = `تم حفظ القالب "${result.saved.id}" كمسودة — افتحه للاختبار ثم انشره `
                           + 'من قائمة القوالب المحوّلة بالأسفل.';
        await refreshGenerated();
      }
    } catch (err) {
      showProblems([err.message]);
      status.textContent = 'فشل التحويل.';
    }
  };

  const selectDesign = async (file) => {
    status.textContent = 'جارٍ تحميل التصميم…';
    try {
      design = await loadDesignIntoConverter(file.name);
      el('designPreview').src = file.url;
      el('designPreview').hidden = false;
      // The size verdict, not just the size: a design that is not already the template canvas
      // cannot be converted at all, and saying so here saves assigning roles to work that has
      // to be redrawn.
      const fit = describeDesignCanvasFit(
        { exportWidth: state.exportWidth, exportHeight: state.exportHeight },
        state.layers.length,
        { width: 1080, height: 1350 });
      el('designSize').textContent = fit.text;
      el('designSize').dataset.fit = fit.ok ? 'ok' : 'wrong';
      renderConverterLayerRows(layerRows, state.layers, () => showProblems([]));
      renderConverterLanguageRows(el('languageChoices'), state.pages, () => showProblems([]));
      // A design with an id already reads as a sensible default template id.
      if (!el('templateId').value) {
        el('templateId').value = normalizeTemplateId(file.name.replace(/\.png$/i, ''));
      }
      status.textContent = '';
    } catch (err) {
      showProblems([err.message]);
      status.textContent = 'تعذر تحميل التصميم.';
    }
  };

  fetch('/api/template-converter/designs', { credentials: 'same-origin' })
    .then(r => r.json())
    .then(data => {
      designList.textContent = '';
      for (const file of data.files || []) {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'design-tile';
        const img = document.createElement('img');
        img.src = file.url;
        img.alt = '';
        const label = document.createElement('span');
        label.textContent = `${file.name} · ${file.layerCount} عنصر`;
        button.append(img, label);
        button.addEventListener('click', () => {
          [...designList.children].forEach(c => c.classList.remove('is-selected'));
          button.classList.add('is-selected');
          selectDesign(file);
        });
        designList.appendChild(button);
      }
      if (!(data.files || []).length) designList.textContent = 'لا توجد تصاميم محفوظة قابلة للتحرير.';
    })
    .catch(err => { designList.textContent = `تعذر جلب التصاميم: ${err.message}`; });

  // The rule becomes visible instead of explained: `Test 1` turns into `test-1` as it is typed,
  // and Arabic simply does not appear, next to a hint saying where the Arabic name goes.
  el('templateId').addEventListener('input', () => {
    const cleaned = normalizeTemplateId(el('templateId').value);
    if (cleaned !== el('templateId').value) el('templateId').value = cleaned;
  });

  refreshGenerated();

  el('btnPreview').addEventListener('click', () => run(true));
  el('btnConvert').addEventListener('click', () => run(false));
}
