function applyInfographicsControlsAvailability(templateId) {
  const currentId = templateId || (typeof window !== 'undefined' && window.state && window.state.template) || '';
  const isInfographic = typeof window !== 'undefined' && window.QNA && typeof window.QNA.isInfographicTemplate === 'function'
    ? window.QNA.isInfographicTemplate(currentId)
    : (typeof currentId === 'string' && currentId.startsWith('infographic-'));
  window.restoreMainDateAfterPrayer?.(currentId);

  // 1. Hide/Show X post input section
  const xInput = document.getElementById('xPostInput');
  const xSection = xInput ? xInput.closest('section.field') : null;
  if (xSection) {
    if (isInfographic) {
      xSection.style.display = 'none';
      xSection.dataset.infographicHidden = '1';
    } else if (xSection.dataset.infographicHidden) {
      xSection.style.display = '';
      delete xSection.dataset.infographicHidden;
    }
  }

  // 2. Hide/Show Government logos section
  const govSection = document.getElementById('governmentLogosSection') || document.querySelector('.government-logos-section');
  if (govSection) {
    if (isInfographic) {
      govSection.style.display = 'none';
      govSection.dataset.infographicHidden = '1';
    } else if (govSection.dataset.infographicHidden) {
      govSection.style.display = '';
      delete govSection.dataset.infographicHidden;
    }
  }

  // 3. Hide/Show QNA logo visibility toggle ("إظهار / إخفاء شعار قنا")
  const logoVisRow = document.querySelector('.logo-visibility-row');
  // Restore only what this function hid (data-infographic-hidden), never another template's own choice.
  if (logoVisRow) {
    if (isInfographic) { logoVisRow.style.display = 'none'; logoVisRow.dataset.infographicHidden = '1'; }
    else if (logoVisRow.dataset.infographicHidden) { logoVisRow.style.display = ''; delete logoVisRow.dataset.infographicHidden; }
  }

  // 4. Show/Hide Infographics specific sections in sidebars
  const generalSection = document.getElementById('generalInfographicsSection');
  if (generalSection) {
    generalSection.style.display = isInfographic ? '' : 'none';
  }

  const weeklyInputs = document.getElementById('weeklyBriefingInputsSection');
  if (weeklyInputs) {
    weeklyInputs.style.display = isInfographic ? '' : 'none';
  }

  // 4.5 Move Date Section and Auto Sync Section to the right side, below submenus in infographics («الثوابت» and all infographics)
  const dateSec = document.getElementById('mainDateSection') || document.getElementById('dateInput')?.closest('section.field');
  let autoSyncSec = document.getElementById('infographicsAutoSyncSection');
  if (!autoSyncSec && typeof document !== 'undefined') {
    autoSyncSec = document.createElement('div');
    autoSyncSec.id = 'infographicsAutoSyncSection';
  }

  if (isInfographic) {
    if (generalSection && generalSection.parentNode && dateSec) {
      if (generalSection.nextElementSibling !== dateSec) {
        generalSection.after(dateSec);
      }
      if (autoSyncSec && dateSec.nextElementSibling !== autoSyncSec) {
        dateSec.after(autoSyncSec);
      }
      if (autoSyncSec) {
        autoSyncSec.style.display = '';
        if (window.QNA && typeof window.QNA.renderInfographicsAutoSyncPanel === 'function') {
          window.QNA.renderInfographicsAutoSyncPanel(autoSyncSec, currentId);
        } else if (typeof window.renderInfographicsAutoSyncPanel === 'function') {
          window.renderInfographicsAutoSyncPanel(autoSyncSec, currentId);
        }
      }
    }
  } else {
    // Restore Date Section to original location at the bottom of the left panel
    const leftPanel = document.querySelector('.panel-text-settings');
    if (leftPanel && dateSec && leftPanel.lastElementChild !== dateSec) {
      leftPanel.appendChild(dateSec);
    }
    if (autoSyncSec) {
      autoSyncSec.style.display = 'none';
      autoSyncSec.replaceChildren();
    }
  }

  // 5. Hide standard headline and subtitle sections when in infographic template
  const headlineSection = document.getElementById('headlineSection');
  if (headlineSection) {
    if (isInfographic) {
      headlineSection.classList.add('is-hidden');
      headlineSection.dataset.infographicHidden = '1';
    } else if (headlineSection.dataset.infographicHidden) {
      headlineSection.classList.remove('is-hidden');
      delete headlineSection.dataset.infographicHidden;
    }
  }

  // 6. Enforce single photo upload on file input and hide post photo & extraneous sections
  const fileInput = document.getElementById('fileInput');
  const photoSection = document.getElementById('dropZone')?.closest('section.field');
  if (photoSection) {
    if (isInfographic) { photoSection.style.display = 'none'; photoSection.dataset.infographicHidden = '1'; }
    else if (photoSection.dataset.infographicHidden) { photoSection.style.display = ''; delete photoSection.dataset.infographicHidden; }
  }
  if (fileInput && isInfographic) {
    fileInput.removeAttribute('multiple');
  }

  const rightSectionsToToggle = [
    document.getElementById('unAmeerOfficialPhotoSection'),
    document.querySelector('.image-display-options-section'),
    document.querySelector('.logo-editor-section'),
    document.querySelector('.magic-qna-section'),
    document.getElementById('qnaGameSection'),
    ...document.querySelectorAll('.panel-image-settings .photo-height-row')
  ];
  rightSectionsToToggle.forEach(el => {
    if (!el) return;
    if (isInfographic) {
      el.style.display = 'none';
      el.dataset.infographicHidden = '1';
    } else if (el.dataset.infographicHidden) {
      if (el.id === 'qnaGameSection') {
        if (window.QNA && typeof window.QNA.applyGameAccessVisibility === 'function') {
          window.QNA.applyGameAccessVisibility();
        } else {
          el.style.display = 'none';
        }
      } else {
        el.style.display = '';
      }
      delete el.dataset.infographicHidden;
    }
  });

  // 7. Leaving infographic mode restores the image sliders and «إظهار الصورة كاملة».
  // Hiding them is driven by the template's own meta (apply-infographic-image-controls.js), which
  // only runs on infographic selection - so the restore has to happen here, or a normal post
  // template opened after an image-less infographic would come up with no image controls at all.
  if (!isInfographic && window.QNA && typeof window.QNA.applyInfographicImageControls === 'function') {
    window.QNA.applyInfographicImageControls(null);
  }
  if (!isInfographic && window.QNA && typeof window.QNA.applyTemplateCanvasSize === 'function') {
    window.QNA.applyTemplateCanvasSize(null);
  }
  if (window.QNA && typeof window.QNA.applySportStandingsPanelWidth === 'function') {
    window.QNA.applySportStandingsPanelWidth(isInfographic ? currentId : null);
  }
}

if (typeof window !== 'undefined') {
  window.applyInfographicsControlsAvailability = applyInfographicsControlsAvailability;
  if (!window.QNA) window.QNA = {};
  window.QNA.applyInfographicsControlsAvailability = applyInfographicsControlsAvailability;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { applyInfographicsControlsAvailability };
}
