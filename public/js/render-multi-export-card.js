function renderMultiExportCard(file, index, total, uiLang) {
  const isAr = uiLang === 'ar';
  const isInfographic = typeof window !== 'undefined' && typeof window.QNA?.isInfographicTemplate === 'function'
    ? window.QNA.isInfographicTemplate(file && file.template)
    : String((file && file.template) || '').startsWith('infographic-');
  const isStory = !!(file && (file.isStory || String(file.name || '').includes('_story') || String(file.name || '').includes('-story') || String(file.template || '').endsWith('-story')));
  const isSecondary = !isInfographic && !isStory && !!(file && (file.isSecondary || String(file.name || '').includes('_image_') || String(file.name || '').includes('-secondary')));
  // v3.10.27 — exact markers only (was: '_en' anywhere in the name, so '…_energy…' was labelled English 1080×1080).
  const isEnglish = !isStory && !isSecondary && typeof window.QNA?.isEnglishEditionFile === 'function' && window.QNA.isEnglishEditionFile(file);

  const card = document.createElement('div');
  card.className = 'qna-multi-export-card';
  card.style.cssText = [
    'border:1px solid #d7dbe4',
    'border-radius:8px',
    'padding:14px',
    'background:#ffffff',
    'text-align:center',
    'box-shadow:0 2px 10px rgba(0,0,0,0.04)',
    'display:flex',
    'flex-direction:column',
    'align-items:center',
    'gap:8px',
    'transition:transform 0.15s ease, box-shadow 0.15s ease'
  ].join(';');

  const badge = document.createElement('span');
  badge.className = 'qna-export-type-badge';
  if (isStory) {
    badge.textContent = isAr ? 'مقاس ستوري · Story (1080×1920)' : 'Story Size · 1080×1920';
    badge.style.cssText = 'background:#8A1538;color:#ffffff;font-size:12px;font-weight:700;padding:3px 12px;border-radius:12px;display:inline-block;letter-spacing:0.3px';
  } else if (isSecondary) {
    badge.textContent = isAr ? 'منشور إضافي · Secondary Post (1080×1350)' : 'Secondary Post · 1080×1350';
    badge.style.cssText = 'background:#475569;color:#ffffff;font-size:12px;font-weight:700;padding:3px 12px;border-radius:12px;display:inline-block;letter-spacing:0.3px';
  } else if (isEnglish) {
    badge.textContent = isAr ? 'النسخة الإنجليزية · English (1080×1080)' : 'English Edition · 1080×1080';
    badge.style.cssText = 'background:#1e5470;color:#ffffff;font-size:12px;font-weight:700;padding:3px 12px;border-radius:12px;display:inline-block;letter-spacing:0.3px';
  } else {
    badge.textContent = isAr ? 'المنشور الأساسي · Main Post (1080×1350)' : 'Main Post · 1080×1350';
    badge.style.cssText = 'background:#0f172a;color:#ffffff;font-size:12px;font-weight:700;padding:3px 12px;border-radius:12px;display:inline-block;letter-spacing:0.3px';
  }

  const label = document.createElement('div');
  label.className = 'qna-export-filename';
  label.textContent = `${index + 1}. ${file && file.name ? file.name : 'image.png'}`;
  label.style.cssText = 'color:#5f6472;font-size:12px;line-height:1.35;word-break:break-word;max-width:320px';

  const img = document.createElement('img');
  img.src = (file && (file.url || file.savedUrl)) || '';
  img.alt = (file && file.name) || 'preview';
  img.loading = 'lazy';
  img.style.cssText = [
    'display:block',
    'width:auto',
    'max-width:100%',
    isStory ? 'max-height:360px' : 'max-height:300px',
    'margin:4px auto',
    'border:1px solid #e2e8f0',
    'border-radius:6px',
    'background:#ffffff',
    'box-shadow:0 3px 12px rgba(0,0,0,0.08)'
  ].join(';');

  const downloadBtn = document.createElement('button');
  downloadBtn.type = 'button';
  downloadBtn.className = 'btn btn-secondary qna-single-download-btn';
  downloadBtn.dataset.exportAction = 'download-index';
  downloadBtn.dataset.exportIndex = String(index);
  const dimLabel = isStory ? '1080×1920' : (isEnglish ? '1080×1080' : '1080×1350');
  downloadBtn.textContent = isAr
    ? `تحميل هذا المقاس PNG (${dimLabel})`
    : `Download this PNG (${dimLabel})`;
  downloadBtn.style.cssText = [
    'cursor:pointer',
    'font-size:12px',
    'font-weight:600',
    'padding:6px 14px',
    'border-radius:6px',
    'border:1.5px solid #8A1538',
    'background:#ffffff',
    'color:#8A1538',
    'margin-top:4px',
    'transition:all 0.15s ease'
  ].join(';');

  card.append(badge, label, img, downloadBtn);
  return card;
}

if (typeof window !== 'undefined') {
  window.renderMultiExportCard = renderMultiExportCard;
  window.QNA = window.QNA || {};
  window.QNA.renderMultiExportCard = renderMultiExportCard;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { renderMultiExportCard };
}
