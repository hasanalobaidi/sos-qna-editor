import { calculateUnBadgeDimensions } from './calculate-un-badge-dimensions.js?v=20261204_v314101b';
import { calculateUnPhotoLayout } from './calculate-un-photo-layout.js?v=20261207_v314123';
import { getUnPreviewDefaults } from './get-un-preview-defaults.js';
import { createUnDottedLineLayer } from './create-un-dotted-line-layer.js';
import { filterUnText } from './filter-un-text.js';
import { removeUnPhotoTopBars } from './remove-un-photo-top-bars.js';
import { resolveUnContentIsLtr } from './resolve-un-content-is-ltr.js';
import { computeUnStatementBadgeLayout } from './compute-un-statement-badge-layout.js';
import { calculateUnHeadlineInkShift } from './calculate-un-headline-ink-shift.js'; // v3.14.95
import { resolveUnHeadlineGapRule } from './resolve-un-headline-gap-rule.js?v=20261204_v31499'; // v3.14.95 Doha Forum gap rule
import { resolveDohaForumStatementPhoto } from '../doha-forum/resolve-doha-forum-statement-photo.js?v=20261207_v314124'; // v3.14.96
import { calculateUnHeadlineMetrics } from './calculate-un-headline-metrics.js';
import { resolveUnWholePictureHeadlineSize } from './resolve-un-whole-picture-headline-size.js'; // v3.14.106 Doha whole picture
import { isUnT2Hidden } from './is-un-t2-hidden.js'; // v3.14.103 Doha Forum Amir «إخفاء التمهيدي»
import { isUnNewsBlueBased } from '../new-post-template/is-un-news-blue-based.js'; // v3.13.45 New Post Template
import { isNewPostTemplate } from '../new-post-template/is-new-post-template.js'; // v3.13.47 New Post Template 20px upward shift
import { resolveNewPostTemplatePhoto } from '../new-post-template/resolve-new-post-template-photo.js?v=20261207_v314124'; // v3.13.45
import { resolveUnContentArea } from './resolve-un-content-area.js'; // v3.14.120 QND 2026 content area
import { resolveUnPhotoTop } from './resolve-un-photo-top.js?v=20261209_v314146'; // v3.14.146 QND big logo header
import { shiftUnBadgeDims } from './shift-un-badge-dims.js'; // v3.14.120
import { removeNewPostTemplateBadgeDiamond } from '../new-post-template/remove-new-post-template-badge-diamond.js'; // v3.13.46

// Adjusts UN 2026 template layers dynamically:
// 1. Handles secondary (no-text) post centering
// 2. Handles logo mode (hiding top accent bar, auto-width badge, positioning headline)
// 3. Handles dynamic photo height, T2 centering on lower edge, auto-width badge, and protection boundaries
export function adjustUnTemplateLayers(meta, layers, values = {}, scale = 1) {
  if (!meta || !meta.name || !meta.name.startsWith('un-')) {
    return layers;
  }

  const isSecondary = values.secondary === true
    || values.secondary === '1'
    || values.secondary === 'true'
    || values.isSecondary === true
    || values.logoMode === 'secondary';

  const isLogoMode = !meta.name.startsWith('un-statement-') && !isSecondary && (
    values.logoMode === true
    || values.logoMode === '1'
    || values.logoMode === 'true'
    || values.logoMode === 'logo'
  );

  const mergedValues = getUnPreviewDefaults(values, !isSecondary);
  mergedValues.image = resolveNewPostTemplatePhoto(meta && meta.name, mergedValues.image); // v3.13.45 grey sample photo
  mergedValues.image = resolveDohaForumStatementPhoto(meta, mergedValues.image); // v3.14.96 no UN picture in Doha تصريح / حوار
  layers = removeUnPhotoTopBars(meta, layers);
  layers = removeNewPostTemplateBadgeDiamond(meta, layers); // v3.13.46 — no diamond on New Post Template T2
  // v3.14.103 — T2 hidden (Doha Forum Amir option): no T2 box / text; the main-text gap runs from the photo's lower
  // edge (logo mode: from the logo area) with the same rule as from the T2.
  const t2Hidden = isUnT2Hidden(meta, values);
  // v3.14.120 — content area (default: centred on 540, frame 1010, text 960; QND 2026: right of the gold border).
  const area = resolveUnContentArea(meta);
  const areaShift = area.centerX - 540;
  if (t2Hidden) layers = layers.filter(l => l.fieldName !== 'badge' && !/badge-(bg|top-line|diamond)$/.test(String(l.id || '')));

  // -------------------------------------------------------------
  // Scenario 1: Secondary Post (الشريحة الثانية بدون نصوص)
  // -------------------------------------------------------------
  if (isSecondary) {
    const maxSecWidth = area.frameWidth;
    const maxSecHeight = 960;
    let aspectRatio = values.imageAspectRatio ? parseFloat(values.imageAspectRatio) : 0;
    if (!aspectRatio && values.imageWidth && values.imageHeight) {
      aspectRatio = parseFloat(values.imageHeight) / parseFloat(values.imageWidth);
    }

    let secWidth = area.frameWidth;
    let secHeight = 780;

    if (aspectRatio > (maxSecHeight / maxSecWidth)) {
      // Tall / portrait image: scale height to maxSecHeight, width proportionally
      secHeight = maxSecHeight;
      secWidth = Math.max(200, Math.round(maxSecHeight / aspectRatio));
    } else if (aspectRatio > 0) {
      // Wide / landscape image: scale width to maxSecWidth, height proportionally
      secWidth = maxSecWidth;
      secHeight = Math.max(200, Math.floor(secWidth * aspectRatio));
    }

    const secLeft = Math.round(area.centerX - secWidth / 2);
    const secTop = Math.round((1350 - secHeight) / 2);
    const zoom = Math.max(100, Math.min(250, parseFloat(mergedValues.picScale) || 100));
    const isLtr = resolveUnContentIsLtr(values);

    return layers
      .filter(l => {
        // Exclude ALL text, headline, badge, line, and diamond layers
        if (l.fieldName === 'headline' || l.fieldName === 'badge') return false;
        if (l.id && (l.id.includes('badge') || l.id.includes('diamond') || l.id.includes('headline'))) return false;
        if (l.name && (l.name.includes('شارة') || l.name.includes('عنوان') || l.name.includes('تمهيدي') || l.name.includes('ماس'))) return false;
        return true;
      })
      .map(layer => {
        if (layer.templateRole === 'image-slot') {
          return {
            ...layer,
            x: secLeft,
            y: secTop,
            width: secWidth,
            height: secHeight,
            boxWidth: secWidth,
            fitMode: 'contain',
            bgColor: 'transparent',
            src: mergedValues.image || layer.src || (isUnNewsBlueBased(meta.name) ? '/sos-qna-editor/templates/un-news-blue/assets/UNimage.png' : '/sos-qna-editor/templates/un-ameer-post/assets/UNimage.png'),
            imgZoom: zoom,
            imgOffsetY: 0,
            // v3.14.98 — the post is in logo mode: the logo shows like the main slide's logo, without the photo frame.
            ...(values.secondaryLogo === true || values.secondaryLogo === 'true' ? { borderWidth: 0, isUnLogoSlot: true, frameRadius: 0 } : {})
          };
        }
        if (layer.id && layer.id.includes('top-bar')) {
          return {
            ...layer,
            x: secLeft,
            y: secTop - 20,
            width: secWidth,
            height: 20
          };
        }
        if (layer.id === 'un-npt-footer') {
          const fw = Number(layer.width) || 550;
          return {
            ...layer,
            x: isLtr ? (1080 - 44 - fw) : 40,
            y: 1272
          };
        }
        return layer;
      });
  }

  // -------------------------------------------------------------
  // Scenario 2: Logo Mode in UN Templates (تنسيق الشعارات - InDesign Page 5)
  // -------------------------------------------------------------
  if (isLogoMode && (meta.name === 'un-news-blue' || meta.name === 'un-ameer-post' || meta.name.startsWith('un-'))) {
    const logoWidth = 880;
    const logoShift = resolveUnPhotoTop(meta, 190) - 190; // v3.14.146 QND big logo header: the logo area starts lower
    const logoHeight = 480 - logoShift;
    const logoLeft = Math.round(area.centerX - logoWidth / 2); // 100 (v3.14.120 content area)
    const logoTop = 195 + logoShift;

    // v3.14.103 T2 hidden: no T2 box, the main-text gap starts under the logo area.
    // v3.14.128 QND 2026 (meta.t2Tab): the design's T2 tab height (apply-qnd-t2-tab.js draws it).
    const t2Height = t2Hidden ? 0 : (meta.t2Tab ? Number(meta.textOnly ? meta.t2Tab.textOnly.height : meta.t2Tab.logo.height) : 72);
    const t2Offset = parseFloat(values.t2YOffset) || 0;
    // QND 2026 text-only post: T2 where the design puts it; v3.14.144 LTR: lower, under the translated slogan (t2TopLtr).
    const textOnlyT2Top = meta.textOnly && Number(resolveUnContentIsLtr(values) && Number(meta.textOnly.t2TopLtr) > 0 ? meta.textOnly.t2TopLtr : meta.textOnly.t2Top);
    const tabLogoTop = meta.t2Tab && meta.t2Tab.logo && Number(meta.t2Tab.logo.top); // v3.14.128 QND logo mode: T2 where the design puts it
    const badgeTop = t2Hidden ? logoTop + logoHeight : (textOnlyT2Top > 0 ? textOnlyT2Top : (tabLogoTop > 0 ? tabLogoTop : 752));
    const logoTextBox = meta.logoModeTextBox && Number(meta.logoModeTextBox.width) > 0 ? meta.logoModeTextBox : null;
    const headlineTop = 870;

    // Logo mode follows the same direction rule as a standard post: in LTR the diamond sits on the LEFT of the badge.
    const isLtr = resolveUnContentIsLtr(values);
    const badgeText = filterUnText(mergedValues.badge || (isLtr ? 'Preliminary' : 'التمهيدي'));
    const rawT2Size = parseFloat(values.t2Size) || 34;
    const clampedT2Size = Math.min(44, Math.max(24, rawT2Size));
    const badgeDims = shiftUnBadgeDims(calculateUnBadgeDimensions(badgeText, clampedT2Size, isLtr, isLtr && meta.t2Limit ? { maxChars: meta.t2Limit.ltrMaxChars, minFontSize: meta.t2Limit.ltrMinFontSize, noCut: true } : {}), areaShift); // v3.14.101 Doha LTR T2 limit // v3.14.120 content area
    const dottedLineLayer = createUnDottedLineLayer(badgeDims, 741);

    const filteredLayers = layers.filter(layer => {
      // Hide the upper accent line and white top line in logo mode ("no anabi or blue line in logo mode, and no white line locked to t2")
      if (layer.id && layer.id.includes('top-bar')) return false;
      if (layer.id && layer.id.includes('badge-top-line')) return false;
      return true;
    });

    const result = [];
    filteredLayers.forEach(layer => {
      if (layer.id && layer.id.includes('badge-bg')) {
        // Insert dotted line right above the badge background
        result.push(dottedLineLayer);
      }

      if (layer.templateRole === 'image-slot') {
        result.push({
          ...layer,
          x: logoLeft,
          y: logoTop,
          width: logoWidth,
          height: logoHeight,
          boxWidth: logoWidth,
          fitMode: 'contain',
          isUnLogoSlot: true,
          bgColor: 'transparent',
          borderWidth: 0,
          imgZoom: 100,
          imgOffsetY: 0 // Logo has auto settings; no vertical slider adjustment
        });
      } else if (layer.id && layer.id.includes('badge-bg')) {
        const badgeColor = meta.name === 'un-ameer-post'
          ? '#8a1538'
          : (isNewPostTemplate(meta.name) && layer.fillColor ? layer.fillColor : '#4189DD');
        result.push({
          ...layer,
          fillColor: badgeColor, // UN Blue #4189DD for UN logo mode; Amir stays Anabi #8a1538
          x: badgeDims.left,
          y: badgeTop,
          width: badgeDims.width,
          height: t2Height
        });
      } else if (layer.id && layer.id.includes('badge-diamond')) {
        result.push({
          ...layer,
          x: badgeDims.diamondX,
          y: badgeTop + Math.round((t2Height - 18) / 2) + 2,
          width: 18,
          height: 18,
          fillColor: '#ffffff'
        });
      } else if (layer.fieldName === 'badge') {
        result.push({
          ...layer,
          x: badgeDims.textBoxLeft,
          y: badgeTop + Math.round((t2Height - badgeDims.fontSize) / 2) - (meta.t2CenterBySize ? Math.round(6 * badgeDims.fontSize / 44) : 6) + t2Offset + (Number(meta.t2TextShift) || 0), // v3.14.101 meta.t2CenterBySize: the lift follows the letter size, so any size / length stays centred // v3.14.96 meta.t2TextShift (Doha Forum: letters centred in the T2 box)
          width: badgeDims.textBoxWidth,
          boxWidth: badgeDims.textBoxWidth,
          height: Math.round(badgeDims.fontSize * 1.3),
          maxHeight: Math.round(badgeDims.fontSize * 1.3),
          fontSize: badgeDims.fontSize,
          fontFamily: 'DINNextArabic-Regular',
          text: badgeDims.text || badgeText,
          align: 'center'
        });
      } else if (layer.fieldName === 'headline') {
        const defaultHeadline = 'العنوان الرئيسي العنوان الرئيسي\nالعنوان الرئيسي العنوان الرئيسي\nالعنوان الرئيسي العنوان الرئيسي';
        const headlineRaw = filterUnText(mergedValues.headline || defaultHeadline);
        const rawVal = values.textSize != null ? parseFloat(values.textSize) : 12;
        const targetPx = (rawVal <= 20) ? Math.round(64 * (rawVal / 13)) : rawVal;
        let clampedSize = Math.min(80, Math.max(24, targetPx));
        let headlineMetrics = calculateUnHeadlineMetrics(headlineRaw, clampedSize, logoTextBox ? logoTextBox.width : 960);
        const headlineOffset = parseFloat(values.headlineYOffset) || 0;
        const badgeBottom = badgeTop + t2Height;
        const minHeadlineTop = badgeBottom + 15;
        const lowerProtectionLimit = 1235;
        // v3.14.95 — fixed T2 → headline space (Hasan, 2026-12-04): the top never climbs toward the T2; a long
        // headline shrinks instead. The editor's own offset still moves it.
        const logoTopForSize = size => {
          const rule = resolveUnHeadlineGapRule(meta, badgeBottom, size);
          return rule ? rule.autoTop : Math.max(minHeadlineTop, headlineTop + calculateUnHeadlineInkShift(size));
        };
        let autoLogoTop = logoTopForSize(clampedSize);
        while (headlineMetrics.inkHeight > (lowerProtectionLimit - autoLogoTop) && clampedSize > 20) {
          clampedSize -= 1;
          headlineMetrics = calculateUnHeadlineMetrics(headlineRaw, clampedSize, logoTextBox ? logoTextBox.width : 960);
          autoLogoTop = logoTopForSize(clampedSize);
        }
        const maxLogoTop = Math.max(autoLogoTop, lowerProtectionLimit - headlineMetrics.inkHeight);
        const logoGapRule = resolveUnHeadlineGapRule(meta, badgeBottom, clampedSize);
        const effectiveHeadlineTop = logoGapRule
          ? Math.max(logoGapRule.minTop, Math.min(maxLogoTop, logoGapRule.maxTop, autoLogoTop + headlineOffset))
          : Math.max(minHeadlineTop, Math.min(maxLogoTop, autoLogoTop + headlineOffset));
        result.push({
          ...layer,
          x: logoTextBox ? logoTextBox.x : 60, // QND 2026: meta.logoModeTextBox keeps the text clear of the gold border
          y: effectiveHeadlineTop,
          width: logoTextBox ? logoTextBox.width : 960,
          boxWidth: logoTextBox ? logoTextBox.width : 960,
          fontFamily: 'DINNextArabic-Regular',
          height: Math.max(80, lowerProtectionLimit - effectiveHeadlineTop),
          fontSize: clampedSize,
          text: headlineRaw
        });
      } else if (layer.fieldName === 'date') {
        result.push({
          ...layer,
          x: isLtr ? 50 : (layer.x != null ? layer.x : 740),
          direction: isLtr ? 'ltr' : (layer.direction || 'rtl'),
          y: 1266
        });
      } else if (layer.id === 'un-npt-footer') {
        const fw = Number(layer.width) || 550;
        result.push({
          ...layer,
          x: isLtr ? (1080 - 44 - fw) : 40,
          y: 1272
        });
      } else {
        result.push(layer);
      }
    });

    return result;
  }

  // -------------------------------------------------------------
  // Scenario 3: Standard Main Post (منشور رئيسي للأمير أو الأخبار)
  // -------------------------------------------------------------
  if (meta.name === 'un-ameer-post' || isUnNewsBlueBased(meta.name)) { // v3.13.45 + New Post Template
    const isLtr = resolveUnContentIsLtr(values);

    const defaultHeadline = isLtr
      ? 'Main text Main text\nMain text Main text\nMain text Main text'
      : 'العنوان الرئيسي العنوان الرئيسي\nالعنوان الرئيسي العنوان الرئيسي\nالعنوان الرئيسي العنوان الرئيسي';
    const headlineRaw = filterUnText(mergedValues.headline || defaultHeadline);
    const rawVal = values.textSize != null ? parseFloat(values.textSize) : 12;
    const targetPx = (rawVal <= 20) ? Math.round(64 * (rawVal / 13)) : rawVal;
    let clampedHeadlineSize = Math.min(80, Math.max(24, targetPx));
    let headlineMetrics = calculateUnHeadlineMetrics(headlineRaw, clampedHeadlineSize, area.textWidth);

    const rawPhotoFrame = layers.find((l) => l && l.id && String(l.id).includes('photo-frame'));
    const isShiftedNpt = isNewPostTemplate(meta.name) && Boolean(
      (rawPhotoFrame && Number(rawPhotoFrame.y) === 190) ||
      (meta.newPostTemplate && Number(meta.newPostTemplate.frameTop) === 190)
    );
    const basePhotoTop = isShiftedNpt ? 190 : 210;
    const photoTop = resolveUnPhotoTop(meta, basePhotoTop); // v3.14.146 meta.photoTop (QND big logo header)
    const defaultPhotoHeight = (isShiftedNpt ? 588 : 568) - (photoTop - basePhotoTop); // same lower edge as before
    const lowerProtectionLimit = 1235;
    // v3.14.103 T2 hidden (Doha Forum Amir option, Hasan 2026-12-05): height 0, so the T2's «lower edge» is the
    // photo's lower edge and the fixed main-text gap is measured from the photo frame.
    const t2Height = t2Hidden ? 0 : 70;
    const textGap = values.textGap !== undefined && values.textGap !== '' ? parseFloat(values.textGap) : 40;

    const headlineOffset = parseFloat(values.headlineYOffset) || 0;
    // v3.14.95 — the T2 → headline space is FIXED in auto (Hasan, 2026-12-04): textGap is never squeezed. When the
    // headline would reach the footer protection line, the photo's lower edge moves up first (upper edge stays
    // fixed), and only then does the headline shrink. The editor may still move the headline by hand (offset);
    // that moves only the headline, never the photo, and stops at the protection line.
    // A template with its own gap rule (meta.headlineGap, Doha Forum) uses it; the box gap is its visible gap minus the
    // ~17 px between the box top and the letters at the default size (v3.14.97 PC font values).
    const fixedGap = meta.headlineGap ? Math.max(0, Number(meta.headlineGap.visible) - 17) : Math.max(15, textGap); // v3.14.97: letters ≈17 px under the box top at 59 px
    // Max photo height that keeps headline inside 1235px boundary
    // v3.14.128 QND 2026 (meta.t2Tab): the design's T2 tab shows meta.t2Tab.visible px under the photo (UN: half the box).
    const t2Below = t2Hidden ? 0 : (meta.t2Tab ? Number(meta.t2Tab.visible) : t2Height / 2);
    const maxPhotoHeightFor = metrics => Math.max(300, lowerProtectionLimit - photoTop - t2Below - fixedGap - metrics.inkHeight - 20);
    const layoutOptions = { photoTop, defaultPhotoHeight, fullImageFrame: Boolean(meta.fullImageFrame), frameFullWidth: area.frameWidth, centerX: area.centerX }; // v3.14.120 content area
    // v3.14.106 (Hasan, 2026-12-05: «the text can be smaller … the image can show more details or show fully», «the text
    // should take the minimum size allowed») — picture first: with meta.fullImageFrame and a picture, in auto (and after
    // «إظهار الصورة كاملة») a main text that keeps the picture from showing whole at full width (1010) shrinks — as far
    // as the 10 pt (49 px) minimum — so the picture gets as big as possible (whole, narrower frame only if still needed).
    const pictureRatio = parseFloat(mergedValues.imageAspectRatio)
      || ((mergedValues.imageWidth && mergedValues.imageHeight) ? parseFloat(mergedValues.imageHeight) / parseFloat(mergedValues.imageWidth) : 0);
    const isManualPhotoHeight = Boolean(mergedValues.photoHeightManual || mergedValues.photoHeightIsManual);
    // Manual «ارتفاع الإطار»: the text shrinks (same minimum) so the height the editor chose is kept.
    const requestedPhotoHeight = parseFloat(mergedValues.photoHeight) || 0;
    if (meta.fullImageFrame && pictureRatio > 0 && mergedValues.image) {
      const wholeSize = resolveUnWholePictureHeadlineSize({
        startSize: clampedHeadlineSize,
        // v3.14.114 bug fix (Hasan 2026-12-06: «font size bigger than the minimum with image width less than the default
        // width») — English / LTR posts go down to the template's LTR minimum (8 pt) before the frame narrows; the 10 pt
        // minimum was hard-coded here, so LTR text stopped at 10 pt and the picture got narrower instead.
        minSize: Math.round(64 * (isLtr && Number(meta.mainTextLtrMin) > 0 ? Number(meta.mainTextLtrMin) : 10) / 13),
        fitsWhole: size => {
          const layout = calculateUnPhotoLayout(mergedValues, maxPhotoHeightFor(calculateUnHeadlineMetrics(headlineRaw, size, area.textWidth)), layoutOptions);
          if (isManualPhotoHeight) return layout.photoHeight >= requestedPhotoHeight - 1; // v3.14.121: a taller frame (side crop) is kept too
          return layout.frameWidth >= area.frameWidth && layout.photoHeight >= Math.round(layout.frameWidth * pictureRatio) - 1;
        }
      });
      if (wholeSize !== clampedHeadlineSize) {
        clampedHeadlineSize = wholeSize;
        headlineMetrics = calculateUnHeadlineMetrics(headlineRaw, clampedHeadlineSize, area.textWidth);
      }
    }
    const maxPhotoHeight = maxPhotoHeightFor(headlineMetrics);
    const photoLayout = calculateUnPhotoLayout(mergedValues, maxPhotoHeight, layoutOptions);
    const photoHeight = photoLayout.photoHeight;
    const frameWidth = photoLayout.frameWidth;
    const frameLeft = photoLayout.frameLeft;

    const rawT2Size = parseFloat(values.t2Size) || 34;
    const clampedT2Size = Math.min(44, Math.max(24, rawT2Size));
    const t2Offset = parseFloat(values.t2YOffset) || 0;

    // Badge background is locked to lower edge of photo frame
    const badgeTop = photoTop + photoHeight - (t2Height / 2);
    const badgeBottom = photoTop + photoHeight + t2Below; // UN: badgeTop + t2Height (t2Below = half of it)
    const defaultBadge = isLtr ? 'Preliminary' : 'التمهيدي';
    const badgeText = filterUnText(mergedValues.badge || defaultBadge);
    const badgeDims = shiftUnBadgeDims(calculateUnBadgeDimensions(badgeText, clampedT2Size, isLtr, isLtr && meta.t2Limit ? { maxChars: meta.t2Limit.ltrMaxChars, minFontSize: meta.t2Limit.ltrMinFontSize, noCut: true } : {}), areaShift); // v3.14.101 Doha LTR T2 limit // v3.14.120 content area
    const badgeLeft = badgeDims.left;
    const badgeWidth = badgeDims.width;
    const diamondX = badgeDims.diamondX;

    // Strict upper protection: headline can never touch or enter T2 box (must maintain at least 15px safe gap)
    const minHeadlineTop = badgeBottom + 15;
    // Fixed space under the T2 (v3.14.95): the first line's ink always sits fixedGap (+ the size correction) below the T2.
    const topForSize = size => {
      const rule = resolveUnHeadlineGapRule(meta, badgeBottom, size);
      return rule ? rule.autoTop : Math.max(minHeadlineTop, badgeBottom + fixedGap + calculateUnHeadlineInkShift(size));
    };
    let autoHeadlineTop = topForSize(clampedHeadlineSize);

    // Auto-fit headline if text at current size exceeds the space between its fixed top and the protection line
    while (headlineMetrics.inkHeight > (lowerProtectionLimit - autoHeadlineTop) && clampedHeadlineSize > 20) {
      clampedHeadlineSize -= 1;
      headlineMetrics = calculateUnHeadlineMetrics(headlineRaw, clampedHeadlineSize, area.textWidth);
      autoHeadlineTop = topForSize(clampedHeadlineSize);
    }
    // Manual move (headline offset): down until the protection line, up until 15 px under the T2.
    const maxHeadlineTop = Math.max(autoHeadlineTop, lowerProtectionLimit - headlineMetrics.inkHeight);
    const gapRule = resolveUnHeadlineGapRule(meta, badgeBottom, clampedHeadlineSize);
    const headlineTop = gapRule
      // Doha Forum: never under `min` (40 px); a manual move down stops at the footer protection line (v3.14.99).
      ? Math.max(gapRule.minTop, Math.min(maxHeadlineTop, gapRule.maxTop, autoHeadlineTop + headlineOffset))
      : Math.max(minHeadlineTop, Math.min(maxHeadlineTop, autoHeadlineTop + headlineOffset));
    const headlineBoxHeight = Math.max(80, lowerProtectionLimit - headlineTop);

    return layers.map(layer => {
      if (layer.templateRole === 'image-slot') {
        return {
          ...layer,
          x: frameLeft,
          y: photoTop,
          width: frameWidth,
          height: photoHeight,
          boxWidth: frameWidth,
          fitMode: values.imageFit || 'cover',
          src: mergedValues.image || layer.src || (isUnNewsBlueBased(meta.name) ? '/sos-qna-editor/templates/un-news-blue/assets/UNimage.png' : '/sos-qna-editor/templates/un-ameer-post/assets/UNimage.png'),
          imgZoom: photoLayout.imgZoom,
          panX: photoLayout.panX,
          panY: photoLayout.panY
        };
      }
      if (layer.id && layer.id.includes('top-bar')) {
        return {
          ...layer,
          x: frameLeft,
          y: photoTop - 20,
          width: frameWidth,
          height: 20
        };
      }
      if (layer.id && layer.id.includes('badge-bg')) {
        return {
          ...layer,
          x: badgeLeft,
          y: badgeTop,
          width: badgeWidth,
          height: t2Height
        };
      }
      if (layer.id && layer.id.includes('badge-top-line')) {
        return {
          ...layer,
          x: badgeLeft,
          y: badgeTop,
          width: badgeWidth,
          height: 8
        };
      }
      if (layer.id && layer.id.includes('badge-diamond')) {
        return {
          ...layer,
          x: diamondX,
          y: badgeTop + Math.round((t2Height - 18) / 2) + 2
        };
      }
      if (layer.fieldName === 'badge') {
        return {
          ...layer,
          x: badgeDims.textBoxLeft,
          y: badgeTop + Math.round((t2Height - badgeDims.fontSize) / 2) - (meta.t2CenterBySize ? Math.round(6 * badgeDims.fontSize / 44) : 6) + t2Offset + (Number(meta.t2TextShift) || 0), // v3.14.101 meta.t2CenterBySize: the lift follows the letter size, so any size / length stays centred // v3.14.96 meta.t2TextShift (Doha Forum: letters centred in the T2 box)
          width: badgeDims.textBoxWidth,
          boxWidth: badgeDims.textBoxWidth,
          height: Math.round(badgeDims.fontSize * 1.3),
          maxHeight: Math.round(badgeDims.fontSize * 1.3),
          fontSize: badgeDims.fontSize,
          fontFamily: 'DINNextArabic-Regular',
          text: badgeDims.text || badgeText,
          align: 'center'
        };
      }
      if (layer.fieldName === 'headline') {
        return {
          ...layer,
          fontFamily: 'DINNextArabic-Regular',
          direction: isLtr ? 'ltr' : (layer.direction || 'rtl'),
          y: headlineTop,
          height: headlineBoxHeight,
          fontSize: clampedHeadlineSize,
          text: headlineRaw
        };
      }
      if (layer.fieldName === 'date') {
        let dateText = values.date || layer.text || '';
        if (isLtr && (!dateText || !/[a-zA-Z\u00C0-\u024F\u0400-\u04FF]/.test(dateText)) /* v3.14.127: Russian / accented dates are LTR dates too */) {
          dateText = (typeof window !== 'undefined' && window.QNA && typeof window.QNA.formatPostDate === 'function')
            ? window.QNA.formatPostDate(new Date(), values.lang || values.contentLang || 'en')
            : 'Thursday, 17 September 2026';
        }
        return {
          ...layer,
          x: isLtr ? 50 : (layer.x != null ? layer.x : 740),
          direction: isLtr ? 'ltr' : (layer.direction || 'rtl'),
          text: dateText,
          y: 1266
        };
      }
      if (layer.id === 'un-npt-footer') {
        const fw = Number(layer.width) || 550;
        return {
          ...layer,
          x: isLtr ? (1080 - 44 - fw) : 40,
          y: 1272
        };
      }
      return layer;
    });
  }

  // Statements templates: apply font limits (default ± 10px) and vertical image movement
  if (meta.name === 'un-statement-portrait' || meta.name === 'un-statement-landscape') {
    const isLtr = resolveUnContentIsLtr(values);
    return layers.map(layer => {
      // The photo is driven by the shared controls now (apply-generated-photo-controls.js, opt-in
      // `fields.image.photoControls`): «مساحة الصورة» zooms, and both move sliders pan inside the
      // frame, bounded by the overflow the zoom creates — the same behaviour as «في حوار/تصريح لـ
      // قنا 51». The old line here moved the photo by ±300px regardless of the zoom, which is why
      // «تحريك الصورة أفقياً» did nothing on these two templates while the vertical one could
      // drag the picture off its own frame (v3.08.52).
      if (layer.templateRole === 'image-slot') return layer;
      if (layer.fieldName === 'quote') {
        const defaultSize = meta.name === 'un-statement-portrait' ? 64 : 58;
        const clampedSize = Math.min(defaultSize + 10, Math.max(defaultSize - 10, layer.fontSize || defaultSize));
        return {
          ...layer,
          fontSize: clampedSize,
          text: filterUnText(layer.text || ''),
          direction: isLtr ? 'ltr' : (layer.direction || 'rtl'),
          align: isLtr ? 'center' : (layer.align || 'center')
        };
      }
      if (layer.fieldName === 'badge') {
        const defaultSize = meta.name === 'un-statement-portrait' ? 29 : 26;
        const clampedSize = Math.min(defaultSize + 10, Math.max(defaultSize - 10, layer.fontSize || defaultSize));
        let badgeText = filterUnText(values.badge != null ? values.badge : (layer.text || ''));
        if (isLtr && (!badgeText || /[\u0600-\u06FF]/.test(badgeText))) {
          badgeText = badgeText.includes('حوار') ? 'Exclusive Interview with QNA' : 'Speaking to QNA';
        } else if (!isLtr && (!badgeText || /^[a-zA-Z]/.test(badgeText))) {
          badgeText = badgeText.toLowerCase().includes('interview') ? 'في حوار خاص مع "قنا":' : 'في تصريح خاص لـ "قنا"';
        }
        const badgeLayout = computeUnStatementBadgeLayout(meta.name, badgeText, isLtr, layer);
        return {
          ...layer,
          x: badgeLayout.x,
          width: badgeLayout.width,
          height: badgeLayout.height,
          originalWidth: badgeLayout.originalWidth,
          originalHeight: badgeLayout.originalHeight,
          fontSize: clampedSize,
          text: badgeText,
          direction: isLtr ? 'ltr' : (layer.direction || 'rtl'),
          align: isLtr ? (meta.name === 'un-statement-portrait' ? 'start' : 'center') : (layer.align || 'center'),
          referenceBadgeImage: true
        };
      }
      if (layer.fieldName === 'date') {
        let dateText = values.date || layer.text || '';
        if (isLtr && (!dateText || !/[a-zA-Z\u00C0-\u024F\u0400-\u04FF]/.test(dateText)) /* v3.14.127: Russian / accented dates are LTR dates too */) {
          dateText = (typeof window !== 'undefined' && window.QNA && typeof window.QNA.formatPostDate === 'function')
            ? window.QNA.formatPostDate(new Date(), values.lang || values.contentLang || 'en')
            : 'Wednesday, 2 September 2026';
        } else if (!isLtr && (!dateText || /[a-zA-Z\u00C0-\u024F\u0400-\u04FF]/.test(dateText))) {
          dateText = (typeof window !== 'undefined' && window.QNA && typeof window.QNA.formatPostDate === 'function')
            ? window.QNA.formatPostDate(new Date(), 'ar')
            : 'الأربعاء 2 سبتمبر 2026';
        }
        return {
          ...layer,
          x: isLtr ? 50 : (layer.x != null ? layer.x : 740),
          direction: isLtr ? 'ltr' : (layer.direction || 'rtl'),
          align: isLtr ? 'start' : (layer.align || 'start'),
          text: dateText,
          y: 1266
        };
      }
      if (meta.name === 'un-statement-portrait') {
        if (isLtr) {
          if (layer.fieldName === 'image') {
            return { ...layer, x: 596.147987, direction: 'ltr' };
          }
          if (layer.id === 'un-sp-photo-accent-shadow') {
            return { ...layer, x: 614.000000 };
          }
          if (layer.fieldName === 'title' || layer.fieldName === 'name' || layer.fieldName === 'position' || layer.fieldName === 'badge') {
            return {
              ...layer,
              x: 53.367013,
              direction: 'ltr',
              align: 'start'
            };
          }
        } else {
          if (layer.fieldName === 'image') {
            return { ...layer, x: 106.173228, direction: 'rtl' };
          }
          if (layer.id === 'un-sp-photo-accent-shadow') {
            return { ...layer, x: 91.980315 };
          }
          if (layer.fieldName === 'title' || layer.fieldName === 'name' || layer.fieldName === 'position' || layer.fieldName === 'badge') {
            return {
              ...layer,
              x: 513.852013,
              direction: 'rtl',
              align: 'start'
            };
          }
        }
      }
      if (isLtr) {
        if (layer.id === 'un-sp-quote-open-mark' || layer.id === 'un-sl-quote-open-mark') {
          return { ...layer, src: `/sos-qna-editor/templates/${meta.templateDir || meta.name}/assets/q1.png`, flipX: true };
        }
        if (layer.id === 'un-sp-quote-close-mark' || layer.id === 'un-sl-quote-close-mark') {
          return { ...layer, src: `/sos-qna-editor/templates/${meta.templateDir || meta.name}/assets/q1.png`, flipX: false };
        }
      } else {
        if (layer.id === 'un-sp-quote-open-mark' || layer.id === 'un-sl-quote-open-mark') {
          return { ...layer, src: `/sos-qna-editor/templates/${meta.templateDir || meta.name}/assets/q1.png`, flipX: false };
        }
        if (layer.id === 'un-sp-quote-close-mark' || layer.id === 'un-sl-quote-close-mark') {
          return { ...layer, src: `/sos-qna-editor/templates/${meta.templateDir || meta.name}/assets/q2.png`, flipX: false };
        }
      }
      return layer;
    });
  }

  return layers;
}

