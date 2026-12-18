(function () {
  window.QNA = window.QNA || {};
  function initCustomVideoStudio() {
    var root = document.getElementById('customVideoStudioWorkspace');
    var weatherRoot = document.getElementById('weatherClipsWorkspace');
    var tabWeather = document.getElementById('modeTabWeatherClips');
    var tabStudio = document.getElementById('modeTabCustomStudio');
    if (!root) { console.warn('[QNA] #customVideoStudioWorkspace missing'); return; }

    var state = {
      projects: [],
      project: null,
      clipLibrary: [],
      selectedLayerId: null,
      selectedClipId: null,
      selectedSoundId: null,
      activeTimelineKind: 'layer',
      currentTime: 1.5,
      playing: false,
      rafId: null,
      lastTickMs: 0,
      lastBgKey: '',
      lastSoundKey: '',
      dragging: null,
      pollTimer: null,
      vertexPollTimer: null,
      didAutoImportVertex: false
    };

    var el = function (id) { return document.getElementById(id); };
    var setStatus = function (msg, isError, detailLtr) {
      var node = el('customStudioStatusText');
      if (!node) return;
      node.textContent = '';
      node.appendChild(document.createTextNode(msg || ''));
      if (detailLtr) {
        node.appendChild(document.createTextNode(' '));
        var bdi = document.createElement('bdi');
        bdi.dir = 'ltr';
        bdi.textContent = String(detailLtr);
        node.appendChild(bdi);
      }
      node.style.color = isError ? '#FCA5A5' : '#A7F3D0';
    };

    var setVertexStatus = function (msg, isError, detailLtr) {
      var node = el('vertexStatusText');
      if (!node) return;
      node.textContent = '';
      node.appendChild(document.createTextNode(msg || ''));
      if (detailLtr) {
        node.appendChild(document.createTextNode(' '));
        var bdi = document.createElement('bdi');
        bdi.dir = 'ltr';
        bdi.textContent = String(detailLtr);
        node.appendChild(bdi);
      }
      node.style.color = isError ? '#FCA5A5' : '#A7F3D0';
    };

    var showExportResult = function (item) {
      var box = el('customExportResultBox');
      if (!box) return;
      if (!item || !item.savedUrl) {
        box.hidden = true;
        box.innerHTML = '';
        return;
      }
      box.hidden = false;
      box.innerHTML = '';
      var actions = document.createElement('div');
      actions.className = 'custom-export-result-actions';
      var dl = document.createElement('a');
      dl.className = 'btn-primary-studio';
      dl.href = item.savedUrl;
      dl.download = (item.headline || 'qna-custom-video') + '.mp4';
      dl.textContent = '⬇ تنزيل الفيديو MP4';
      var arch = document.createElement('a');
      arch.className = 'btn-secondary-studio';
      arch.href = '/video-archive';
      arch.textContent = '🎬 فتح أرشيف الفيديو';
      actions.appendChild(dl);
      actions.appendChild(arch);
      box.appendChild(actions);
    };

    var resizeStage = function () {
      var wrap = el('customStudioStage');
      var stage = el('customStudioCanvas');
      if (!wrap || !stage || !state.project) return;
      var sw = Number(state.project.width) || 1080;
      var sh = Number(state.project.height) || 1350;
      wrap.style.aspectRatio = sw + ' / ' + sh;
      stage.style.width = sw + 'px';
      stage.style.height = sh + 'px';
      var scale = Math.max(0.1, wrap.clientWidth / sw);
      stage.style.transform = 'scale(' + scale.toFixed(4) + ')';
    };

    var hexToRgba = function (hex, alpha) {
      var clean = String(hex || '#8A1538').trim().replace(/^#/, '');
      var isHex = /^[0-9a-fA-F]{3}$|^[0-9a-fA-F]{6}$/.test(clean);
      var full = isHex
        ? (clean.length === 3 ? clean.split('').map(function (c) { return c + c; }).join('') : clean)
        : '8A1538';
      var pr = parseInt(full.slice(0, 2), 16);
      var pg = parseInt(full.slice(2, 4), 16);
      var pb = parseInt(full.slice(4, 6), 16);
      var r = Number.isFinite(pr) ? pr : 138;
      var g = Number.isFinite(pg) ? pg : 21;
      var b = Number.isFinite(pb) ? pb : 56;
      var a = Math.max(0, Math.min(1, Number(alpha !== undefined ? alpha : 1)));
      return 'rgba(' + r + ',' + g + ',' + b + ',' + a.toFixed(3) + ')';
    };

    var ensureProjectArrays = function (proj) {
      if (!proj) return;
      var dur = Number(proj.duration) || 12.36;
      if (!Array.isArray(proj.clips) || !proj.clips.length) {
        proj.clips = [
          {
            id: 'clip_main_1',
            label: 'المقطع الأساسي 1',
            file: proj.background || '',
            start: 0,
            end: dur,
            trimStart: Number(proj.trim) || 0,
            fit: proj.bgFit || 'cover',
            volume: 0.8,
            muted: true,
            opacity: 1
          }
        ];
      }
      if (!Array.isArray(proj.sounds)) {
        proj.sounds = [];
      }
      if (!proj.sounds.length && proj.soundFile) {
        proj.sounds.push({
          id: 'sound_main_1',
          label: 'المسار الصوتي 1',
          file: proj.soundFile,
          start: 0,
          end: dur,
          trimStart: 0,
          volume: Number(proj.volume !== undefined ? proj.volume : 0.85),
          fadeIn: 0,
          fadeOut: 0,
          muted: !proj.soundEnabled
        });
      }
      if (!state.selectedClipId && proj.clips[0]) state.selectedClipId = proj.clips[0].id;
      if (!state.selectedSoundId && proj.sounds[0]) state.selectedSoundId = proj.sounds[0].id;
    };

    var getActiveClipAtTime = function (t) {
      if (!state.project) return null;
      var clips = state.project.clips || [];
      var active = null;
      for (var i = 0; i < clips.length; i++) {
        var c = clips[i];
        var st = Number(c.start) || 0;
        var en = Number(c.end !== undefined ? c.end : state.project.duration || 12.36);
        if (t >= st && t <= en + 0.05) {
          active = c;
        }
      }
      return active || clips[0] || null;
    };

    var getActiveSoundAtTime = function (t) {
      if (!state.project || !state.project.soundEnabled) return null;
      var sounds = state.project.sounds || [];
      for (var i = 0; i < sounds.length; i++) {
        var s = sounds[i];
        if (!s || s.muted || !s.file || !(Number(s.volume) > 0)) continue;
        var st = Number(s.start) || 0;
        var en = Number(s.end !== undefined ? s.end : state.project.duration || 12.36);
        if (t >= st && t <= en + 0.05) return s;
      }
      return null;
    };

    var buildOverlayDom = function () {
      var overlay = el('customStudioOverlayStage');
      if (!overlay || !state.project) return;
      overlay.innerHTML = '';
      var layers = state.project.layers || [];
      for (var idx = 0; idx < layers.length; idx++) {
        var l = layers[idx];
        var kind = String(l.kind || 'text');
        var x = Math.round(Number(l.x) || 0);
        var y = Math.round(Number(l.y) || 0);
        var lw = Math.max(10, Math.round(Number(l.width) || 400));
        var lh = Math.max(4, Math.round(Number(l.height) || 80));
        var radius = Math.max(0, Math.round(Number(l.borderRadius) || 0));
        var bWidth = Math.max(0, Math.round(Number(l.borderWidth) || 0));
        var bColor = String(l.borderColor || '#FFFFFF');
        var rawAlpha = Math.max(0, Math.min(1, Number(l.bgOpacity !== undefined ? l.bgOpacity : 0)));
        var bgAlpha = (kind === 'text' && l.textBgEnabled === false) ? 0 : rawAlpha;
        var bgCss = bgAlpha > 0 ? hexToRgba(l.bgColor || '#8A1538', bgAlpha) : 'transparent';
        var blurPx = Math.max(0, Math.round(Number(l.backdropBlur) || 0));

        var div = document.createElement('div');
        div.id = 'customLayer' + idx;
        div.setAttribute('data-layer-id', l.id);
        div.className = 'custom-stage-layer' + (l.id === state.selectedLayerId ? ' is-selected' : '');
        div.style.position = 'absolute';
        div.style.left = x + 'px';
        div.style.top = y + 'px';
        div.style.width = lw + 'px';
        div.style.height = lh + 'px';
        div.style.borderRadius = radius + 'px';
        div.style.background = bgCss;
        if (bWidth > 0) div.style.border = bWidth + 'px solid ' + bColor;
        if (blurPx > 0) {
          div.style.backdropFilter = 'blur(' + blurPx + 'px)';
          div.style.webkitBackdropFilter = 'blur(' + blurPx + 'px)';
        }
        div.style.transformOrigin = 'center center';
        div.style.cursor = 'grab';
        div.style.userSelect = 'none';

        if (kind === 'qna-logo') {
          div.style.display = 'flex';
          div.style.alignItems = 'center';
          div.style.justifyContent = 'center';
          var imgLogo = document.createElement('img');
          imgLogo.src = '/sos-qna-editor/public/qna-brand/' + (l.variant === 'anabi' ? 'qna-logo-anabi.png' : 'qna-logo-white.png');
          imgLogo.alt = 'QNA';
          imgLogo.style.cssText = 'width:100%;height:100%;object-fit:contain;display:block;pointer-events:none';
          div.appendChild(imgLogo);
        } else if (kind === 'qna-footer') {
          div.style.display = 'flex';
          div.style.alignItems = 'center';
          div.style.justifyContent = 'center';
          var imgFooter = document.createElement('img');
          imgFooter.src = '/sos-qna-editor/public/qna-brand/' + (l.variant === 'anabi' ? 'footer-nov-2026-anabi.png' : 'footer-nov-2026-white.png');
          imgFooter.alt = 'QNA Footer';
          imgFooter.style.cssText = 'width:100%;height:100%;object-fit:contain;display:block;pointer-events:none';
          div.appendChild(imgFooter);
        } else if (kind === 'line') {
          div.style.background = hexToRgba(l.bgColor || l.color || '#8A1538', Math.max(0.1, Number(l.bgOpacity !== undefined ? l.bgOpacity : 1)));
        } else {
          var align = ['right', 'center', 'left'].includes(String(l.align)) ? String(l.align) : 'center';
          var justify = align === 'right' ? 'flex-end' : align === 'left' ? 'flex-start' : 'center';
          var padX = Math.max(0, Math.round(Number(l.padX !== undefined ? l.padX : (bgAlpha > 0 || bWidth > 0 ? 22 : 6))));
          var padY = Math.max(0, Math.round(Number(l.padY !== undefined ? l.padY : (bgAlpha > 0 || bWidth > 0 ? 10 : 6))));
          div.dir = String(l.direction) === 'ltr' ? 'ltr' : 'rtl';
          div.style.display = 'flex';
          div.style.alignItems = 'center';
          div.style.justifyContent = justify;
          div.style.padding = padY + 'px ' + padX + 'px ' + (padY + 4) + 'px ' + padX + 'px';
          div.style.fontFamily = 'din,sans-serif';
          div.style.fontSize = Math.max(14, Math.round(Number(l.fontSize) || 48)) + 'px';
          div.style.fontWeight = String([400, 500, 700, 800].includes(Number(l.fontWeight)) ? Number(l.fontWeight) : 700);
          div.style.color = String(l.color || '#FFFFFF');
          div.style.textAlign = align;
          div.style.lineHeight = '1.18';
          div.style.wordBreak = 'break-word';
          var span = document.createElement('span');
          span.style.pointerEvents = 'none';
          span.textContent = String(l.text || '');
          div.appendChild(span);
        }
        overlay.appendChild(div);
      }
    };

    var syncMediaSources = function () {
      if (!state.project) return;
      var vid = el('customStudioBgVideo');
      var aud = el('customStudioAudio');
      var activeClip = getActiveClipAtTime(state.currentTime);
      var clipFile = activeClip && activeClip.file !== undefined ? activeClip.file : (state.project.background || '');
      var isSolid = clipFile === '__solid__' || state.project.background === '__solid__' && !clipFile;
      var bgKey = String(clipFile || '') + ':' + String(state.project.updatedAt || '');
      if (vid) {
        vid.style.display = isSolid ? 'none' : 'block';
        vid.style.opacity = activeClip && activeClip.opacity !== undefined ? String(activeClip.opacity) : '1';
        if (!isSolid && state.lastBgKey !== bgKey) {
          state.lastBgKey = bgKey;
          vid.src = '/api/admin/video-studio/background?file=' + encodeURIComponent(clipFile || '') + '&v=' + encodeURIComponent(bgKey);
          if (state.playing) {
            try { vid.play().catch(function () {}); } catch (_) {}
          }
        } else if (isSolid && state.lastBgKey !== '__solid__') {
          state.lastBgKey = '__solid__';
          try { vid.pause(); vid.removeAttribute('src'); vid.load(); } catch (_) {}
        }
      }
      if (vid) {
        var fitMode = (activeClip && activeClip.fit) ? activeClip.fit : state.project.bgFit;
        vid.style.objectFit = fitMode === 'contain' ? 'contain' : 'cover';
        var activeSound = getActiveSoundAtTime(state.currentTime);
        var soundOn = Boolean(state.project.soundEnabled) && Number(state.project.volume || 0) > 0;
        if (activeSound && activeSound.file) {
          vid.muted = true;
          var sKey = String(activeSound.file || '');
          if (aud && state.lastSoundKey !== sKey) {
            state.lastSoundKey = sKey;
            aud.src = '/api/admin/video-studio/sound?file=' + encodeURIComponent(sKey);
            if (state.playing) {
              try { aud.play().catch(function () {}); } catch (_) {}
            }
          }
          if (aud) {
            aud.muted = !soundOn || Boolean(activeSound.muted);
            var effVol = Math.max(0, Math.min(1, Number(activeSound.volume !== undefined ? activeSound.volume : 0.85) * Number(state.project.volume !== undefined ? state.project.volume : 0.8)));
            aud.volume = effVol;
          }
        } else {
          if (aud) { aud.pause(); aud.removeAttribute('src'); state.lastSoundKey = ''; }
          vid.muted = !soundOn;
          vid.volume = Math.max(0, Math.min(1, Number(state.project.volume) || 0));
        }
      }
    };

    var setStudioDockTab = function (tabName) {
      if (!root) return;
      var currentAll = root.querySelector('.studio-dock-tab.active[data-studio-dock-tab="all"]');
      if (currentAll && tabName !== 'all' && tabName !== 'ai' && tabName !== 'layers' && tabName !== 'media') return;
      var tabs = root.querySelectorAll('.studio-dock-tab[data-studio-dock-tab]');
      for (var i = 0; i < tabs.length; i++) {
        var t = tabs[i];
        t.classList.toggle('active', t.getAttribute('data-studio-dock-tab') === tabName);
      }
      var panes = root.querySelectorAll('.studio-dock-pane[data-studio-dock-pane]');
      for (var j = 0; j < panes.length; j++) {
        var p = panes[j];
        var paneKey = p.getAttribute('data-studio-dock-pane');
        p.hidden = tabName !== 'all' && paneKey !== tabName;
      }
    };

    var dockTabBtns = root.querySelectorAll('.studio-dock-tab[data-studio-dock-tab]');
    for (var dti = 0; dti < dockTabBtns.length; dti++) {
      (function (btn) {
        btn.addEventListener('click', function () {
          setStudioDockTab(btn.getAttribute('data-studio-dock-tab') || 'ai');
        });
      })(dockTabBtns[dti]);
    }

    var getActiveTimelineTarget = function (explicitKind, explicitItem) {
      if (!state.project) return null;
      var kind = explicitKind || state.activeTimelineKind || 'layer';
      var list = kind === 'clip'
        ? (state.project.clips || [])
        : kind === 'sound'
          ? (state.project.sounds || [])
          : (state.project.layers || []);
      var targetId = explicitItem && explicitItem.id
        ? explicitItem.id
        : kind === 'clip'
          ? state.selectedClipId
          : kind === 'sound'
            ? state.selectedSoundId
            : state.selectedLayerId;
      var idx = -1;
      for (var i = 0; i < list.length; i++) {
        if (list[i] && list[i].id === targetId) { idx = i; break; }
      }
      if (idx === -1 && list.length) idx = 0;
      if (idx === -1) return null;
      return { kind: kind, list: list, index: idx, item: list[idx] };
    };

    var syncNleQuickCutBar = function () {
      var target = getActiveTimelineTarget();
      var badge = el('nleActiveItemBadge');
      if (!target || !target.item || !state.project) {
        if (badge) badge.textContent = 'اختر طبقة من التايم لاين';
        return;
      }
      var it = target.item;
      var dur = Number(state.project.duration) || 12.36;
      var kindLabel = target.kind === 'clip' ? '🎬 فيديو: ' : target.kind === 'sound' ? '🎵 صوت: ' : '🔤 نص/شكل: ';
      if (badge) badge.textContent = kindLabel + (it.label || it.text || it.file || it.id);
      if (el('nleQuickInSec')) el('nleQuickInSec').value = Number(it.start || 0).toFixed(2);
      if (el('nleQuickOutSec')) el('nleQuickOutSec').value = Number(it.end !== undefined ? it.end : dur).toFixed(2);
      if (el('nleQuickTrimSec')) {
        el('nleQuickTrimSec').disabled = target.kind === 'layer';
        el('nleQuickTrimSec').value = Number(it.trimStart || 0).toFixed(2);
      }
      if (el('nleQuickInEffect')) {
        el('nleQuickInEffect').disabled = target.kind !== 'layer';
        if (target.kind === 'layer') el('nleQuickInEffect').value = it.inEffect || 'fade';
      }
      if (el('nleQuickOutEffect')) {
        el('nleQuickOutEffect').disabled = target.kind !== 'layer';
        if (target.kind === 'layer') el('nleQuickOutEffect').value = it.outEffect || 'none';
      }
    };

    var handleLayerTimeAction = function (actionName, explicitKind, explicitItem) {
      if (!state.project) return;
      var target = getActiveTimelineTarget(explicitKind, explicitItem);
      if (!target || !target.item) return;
      var kind = target.kind;
      var item = target.item;
      var list = target.list;
      var idx = target.index;
      state.activeTimelineKind = kind;
      if (kind === 'clip') state.selectedClipId = item.id;
      if (kind === 'layer') state.selectedLayerId = item.id;
      if (kind === 'sound') state.selectedSoundId = item.id;

      var dur = Number(state.project.duration) || 12.36;
      var cur = Number(state.currentTime.toFixed(2));
      var origStart = Number(item.start) || 0;
      var origEnd = Number(item.end !== undefined ? item.end : dur);

      if (actionName === 'trim-in') {
        if (cur >= origEnd - 0.2) {
          setStatus('مؤشر الوقت بعد نهاية هذه الطبقة — حرّك المؤشر قبل وقت النهاية (' + origEnd.toFixed(1) + 's) لقص البداية In.', true);
          return;
        }
        if ((kind === 'clip' || kind === 'sound') && cur > origStart) {
          item.trimStart = Number(((Number(item.trimStart) || 0) + (cur - origStart)).toFixed(2));
        }
        item.start = Math.max(0, cur);
        setStatus('⏮️ تم قص بداية الطبقة (In = ' + item.start.toFixed(2) + 's) ✓', false);
      } else if (actionName === 'trim-out') {
        if (cur <= origStart + 0.2) {
          setStatus('مؤشر الوقت قبل بداية هذه الطبقة — حرّك المؤشر بعد وقت البداية (' + origStart.toFixed(1) + 's) لقص النهاية Out.', true);
          return;
        }
        item.end = Math.min(dur, cur);
        setStatus('⏭️ تم قص نهاية الطبقة (Out = ' + item.end.toFixed(2) + 's) ✓', false);
      } else if (actionName === 'split') {
        if (origEnd - origStart < 0.6) {
          setStatus('الطبقة قصيرة جداً للتقسيم (أقل من 0.6 ثانية).', true);
          return;
        }
        var splitAt = (cur > origStart + 0.25 && cur < origEnd - 0.25)
          ? cur
          : Number(((origStart + origEnd) / 2).toFixed(2));
        var part2 = JSON.parse(JSON.stringify(item));
        part2.id = kind + '_' + Date.now().toString(36) + '_' + Math.floor(Math.random() * 999);
        part2.label = (item.label || item.text || item.file || 'طبقة') + ' (جزء 2)';
        item.end = splitAt;
        part2.start = splitAt;
        part2.end = origEnd;
        if (kind === 'clip' || kind === 'sound') {
          part2.trimStart = Number(((Number(item.trimStart) || 0) + (splitAt - origStart)).toFixed(2));
        }
        list.splice(idx + 1, 0, part2);
        if (kind === 'clip') state.selectedClipId = part2.id;
        if (kind === 'layer') state.selectedLayerId = part2.id;
        if (kind === 'sound') state.selectedSoundId = part2.id;
        state.currentTime = splitAt;
        setStatus('✂️ تم قص وتقسيم الطبقة عند ' + splitAt.toFixed(2) + 's إلى جزأين مستقلين (In / Out) ✓', false);
      } else if (actionName === 'duplicate') {
        var dup = JSON.parse(JSON.stringify(item));
        dup.id = kind + '_' + Date.now().toString(36) + '_' + Math.floor(Math.random() * 999);
        dup.label = (item.label || item.text || item.file || 'طبقة') + ' (نسخة)';
        if (kind === 'layer') {
          dup.x = Math.min(980, (Number(item.x) || 0) + 24);
          dup.y = Math.min(1800, (Number(item.y) || 0) + 24);
        }
        list.splice(idx + 1, 0, dup);
        if (kind === 'clip') state.selectedClipId = dup.id;
        if (kind === 'layer') state.selectedLayerId = dup.id;
        if (kind === 'sound') state.selectedSoundId = dup.id;
        setStatus('⧉ تم تكرار الطبقة المحددة ✓', false);
      } else if (actionName === 'delete') {
        if (kind === 'clip' && list.length <= 1) {
          item.file = '';
          state.project.background = '';
          state.lastBgKey = '';
        } else {
          list.splice(idx, 1);
          var nextSel = list[Math.max(0, idx - 1)] || list[0] || null;
          if (kind === 'clip') state.selectedClipId = nextSel ? nextSel.id : null;
          if (kind === 'layer') state.selectedLayerId = nextSel ? nextSel.id : null;
          if (kind === 'sound') state.selectedSoundId = nextSel ? nextSel.id : null;
        }
        setStatus('🗑️ تم حذف الطبقة المحددة ✓', false);
      }

      renderClipsTrackList();
      renderSoundsTrackList();
      renderLayersList();
      syncLayerInspector();
      syncNleQuickCutBar();
      renderStage(true);
    };

    var renderMultiTimeline = function () {
      var box = el('customMultiTimeline');
      if (!box || !state.project || typeof window.QNA.renderCustomStudioTimeline !== 'function') return;
      syncNleQuickCutBar();
      window.QNA.renderCustomStudioTimeline(box, state.project, state, {
        onSeek: function (newTime) {
          stopPlayback();
          state.currentTime = newTime;
          renderStage(false);
        },
        onSelectClip: function (clip) {
          state.activeTimelineKind = 'clip';
          state.selectedClipId = clip.id;
          state.currentTime = Math.max(0, Number(clip.start) || 0);
          var isAll = Boolean(root.querySelector('.studio-dock-tab.active[data-studio-dock-tab="all"]'));
          if (!isAll) setStudioDockTab('media');
          renderClipsTrackList();
          syncNleQuickCutBar();
          renderStage(false);
        },
        onSelectLayer: function (layer) {
          state.activeTimelineKind = 'layer';
          state.selectedLayerId = layer.id;
          var isAll = Boolean(root.querySelector('.studio-dock-tab.active[data-studio-dock-tab="all"]'));
          if (!isAll) setStudioDockTab('layers');
          renderLayersList();
          syncLayerInspector();
          syncNleQuickCutBar();
          renderStage(true);
        },
        onSelectSound: function (snd) {
          state.activeTimelineKind = 'sound';
          state.selectedSoundId = snd.id;
          var isAll = Boolean(root.querySelector('.studio-dock-tab.active[data-studio-dock-tab="all"]'));
          if (!isAll) setStudioDockTab('media');
          renderSoundsTrackList();
          syncNleQuickCutBar();
          renderMultiTimeline();
        },
        onTimeRangeChange: function (laneKind) {
          state.activeTimelineKind = laneKind;
          if (laneKind === 'clip') renderClipsTrackList();
          if (laneKind === 'layer') {
            renderLayersList();
            syncLayerInspector();
          }
          if (laneKind === 'sound') renderSoundsTrackList();
          syncNleQuickCutBar();
          renderStage(false);
        },
        onLayerAction: function (actionName, laneKind, item) {
          handleLayerTimeAction(actionName, laneKind, item);
        }
      });
    };

    var renderStage = function (rebuildDom) {
      if (!state.project) return;
      var wrap = el('customStudioStage');
      var vid = el('customStudioBgVideo');
      if (!wrap) return;
      wrap.style.background = state.project.bgColor || '#8A1538';
      resizeStage();
      syncMediaSources();
      if (rebuildDom !== false) buildOverlayDom();
      var activeClip = getActiveClipAtTime(state.currentTime);
      if (vid && !state.playing && vid.readyState >= 1) {
        var clipOffset = Math.max(0, state.currentTime - (Number(activeClip && activeClip.start) || 0));
        var targetTime = (Number(activeClip && activeClip.trimStart !== undefined ? activeClip.trimStart : state.project.trim) || 0) + clipOffset;
        if (Math.abs((vid.currentTime || 0) - targetTime) > 0.15) {
          try { vid.currentTime = targetTime; } catch (_) {}
        }
      }
      if (typeof window.QNA.paintCustomVideoFrame === 'function') {
        window.QNA.paintCustomVideoFrame(state.project, state.currentTime);
      }
      var rng = el('customTimelineRange');
      if (rng) {
        rng.max = String(state.project.duration || 12.36);
        rng.value = String(state.currentTime.toFixed(2));
      }
      var lbl = el('customTimelineLabel');
      if (lbl) lbl.textContent = state.currentTime.toFixed(2) + 's / ' + Number(state.project.duration || 12.36).toFixed(2) + 's';
      renderMultiTimeline();
    };

    var stopPlayback = function () {
      state.playing = false;
      if (state.rafId) { cancelAnimationFrame(state.rafId); state.rafId = null; }
      var vid = el('customStudioBgVideo');
      var aud = el('customStudioAudio');
      if (vid) { try { vid.pause(); } catch (_) {} }
      if (aud) { try { aud.pause(); } catch (_) {} }
      var btn = el('customPlayToggleBtn');
      if (btn) btn.textContent = '▶ تشغيل المعاينة';
    };

    var stepPlayback = function (nowMs) {
      if (!state.playing || !state.project) return;
      var dt = state.lastTickMs ? Math.min(0.1, (nowMs - state.lastTickMs) / 1000) : 0.016;
      state.lastTickMs = nowMs;
      var dur = Number(state.project.duration) || 12.36;
      state.currentTime += dt;
      if (state.currentTime >= dur) {
        state.currentTime = 0;
        var vid = el('customStudioBgVideo');
        var aud = el('customStudioAudio');
        if (vid && vid.readyState >= 1) {
          try { vid.currentTime = Number(state.project.trim) || 0; vid.play().catch(function () {}); } catch (_) {}
        }
        if (aud && state.project.soundEnabled) {
          try { aud.currentTime = 0; aud.play().catch(function () {}); } catch (_) {}
        }
      }
      renderStage(false);
      state.rafId = requestAnimationFrame(stepPlayback);
    };

    var togglePlayback = function () {
      if (!state.project) return;
      if (state.playing) { stopPlayback(); return; }
      state.playing = true;
      state.lastTickMs = 0;
      var btn = el('customPlayToggleBtn');
      if (btn) btn.textContent = '⏸ إيقاف مؤقت';
      syncMediaSources();
      var vid = el('customStudioBgVideo');
      var aud = el('customStudioAudio');
      var activeClip = getActiveClipAtTime(state.currentTime);
      if (vid) {
        try {
          var clipOffset = Math.max(0, state.currentTime - (Number(activeClip && activeClip.start) || 0));
          vid.currentTime = (Number(activeClip && activeClip.trimStart !== undefined ? activeClip.trimStart : state.project.trim) || 0) + clipOffset;
          vid.play().catch(function () {});
        } catch (_) {}
      }
      var activeSound = getActiveSoundAtTime(state.currentTime);
      if (aud && activeSound && state.project.soundEnabled) {
        try {
          aud.currentTime = Math.max(0, state.currentTime - (Number(activeSound.start) || 0)) + (Number(activeSound.trimStart) || 0);
          aud.play().catch(function () {});
        } catch (_) {}
      }
      state.rafId = requestAnimationFrame(stepPlayback);
    };

    var setWorkspaceMode = function (mode) {
      var isStudio = mode === 'studio';
      if (weatherRoot) weatherRoot.hidden = isStudio;
      root.hidden = !isStudio;
      if (tabWeather) tabWeather.classList.toggle('active', !isStudio);
      if (tabStudio) tabStudio.classList.toggle('active', isStudio);
      try { sessionStorage.setItem('qnaVideoEditorMode', isStudio ? 'studio' : 'weather'); } catch (_) {}
      if (isStudio) {
        setTimeout(function () { renderStage(true); }, 20);
      } else {
        stopPlayback();
      }
    };

    if (tabWeather) tabWeather.addEventListener('click', function () { setWorkspaceMode('weather'); });
    if (tabStudio) tabStudio.addEventListener('click', function () { setWorkspaceMode('studio'); });

    var makeDefaultClientProject = function () {
      var w = 1080;
      var h = 1350;
      var dur = 12.36;
      return {
        id: 'custom-qna-video-' + Date.now().toString(36),
        title: 'مقطع فيديو جديد — وكالة الأنباء القطرية',
        width: w,
        height: h,
        duration: dur,
        fps: 25,
        trim: 0,
        bgFit: 'cover',
        bgColor: '#8A1538',
        background: '',
        soundEnabled: false,
        soundFile: '',
        volume: 0.8,
        approvalMode: 'training',
        clips: [
          {
            id: 'clip_main_1',
            label: 'المقطع الأساسي 1 (خلفية قنا)',
            file: '',
            start: 0,
            end: dur,
            trimStart: 0,
            fit: 'cover',
            volume: 0.8,
            muted: true,
            opacity: 1
          }
        ],
        sounds: [],
        layers: [
          window.QNA.createCustomVideoLayer('qna-logo', w, h, dur, 1),
          window.QNA.createCustomVideoLayer('text', w, h, dur, 2),
          window.QNA.createCustomVideoLayer('pill', w, h, dur, 3),
          window.QNA.createCustomVideoLayer('qna-footer', w, h, dur, 4)
        ]
      };
    };

    var getSelectedLayer = function () {
      if (!state.project || !Array.isArray(state.project.layers)) return null;
      for (var i = 0; i < state.project.layers.length; i++) {
        if (state.project.layers[i].id === state.selectedLayerId) return state.project.layers[i];
      }
      return state.project.layers[0] || null;
    };

    var renderClipsTrackList = function () {
      var listEl = el('customClipsTrackList');
      if (!listEl || !state.project) return;
      ensureProjectArrays(state.project);
      listEl.innerHTML = '';
      var clips = state.project.clips || [];
      for (var i = 0; i < clips.length; i++) {
        (function (idx, clip) {
          var row = document.createElement('div');
          row.className = 'custom-track-edit-row' + (clip.id === state.selectedClipId ? ' active' : '');
          row.addEventListener('click', function () {
            state.selectedClipId = clip.id;
            renderClipsTrackList();
            renderMultiTimeline();
          });

          var top = document.createElement('div');
          top.className = 'custom-track-edit-head';
          var titleInput = document.createElement('input');
          titleInput.type = 'text';
          titleInput.className = 'custom-track-title-input';
          titleInput.value = clip.label || ('مقطع ' + (idx + 1));
          titleInput.addEventListener('input', function () {
            clip.label = titleInput.value;
            renderMultiTimeline();
          });
          top.appendChild(titleInput);

          var srcSelect = document.createElement('select');
          srcSelect.className = 'custom-track-src-select';
          var defaultOpts = [
            { value: '', label: '🎞️ خلفية قنا النظيفة الافتراضية' },
            { value: '__solid__', label: '🎨 لون أرضية الكانفس فقط' }
          ];
          defaultOpts.forEach(function (o) {
            var opt = document.createElement('option');
            opt.value = o.value;
            opt.textContent = o.label;
            srcSelect.appendChild(opt);
          });
          state.clipLibrary.forEach(function (libItem) {
            var opt = document.createElement('option');
            opt.value = libItem.file;
            opt.textContent = '🎬 ' + (libItem.title || libItem.file) + ' (' + (libItem.model || 'MP4') + ')';
            srcSelect.appendChild(opt);
          });
          if (clip.file && clip.file !== '__solid__' && !state.clipLibrary.some(function (x) { return x.file === clip.file; })) {
            var customOpt = document.createElement('option');
            customOpt.value = clip.file;
            customOpt.textContent = '📁 ' + clip.file;
            srcSelect.appendChild(customOpt);
          }
          srcSelect.value = clip.file || '';
          srcSelect.addEventListener('change', function () {
            clip.file = srcSelect.value;
            if (idx === 0) state.project.background = clip.file;
            state.project.updatedAt = new Date().toISOString();
            state.lastBgKey = '';
            syncProjectControls();
            renderStage(false);
          });
          top.appendChild(srcSelect);

          var mkClipCutBtn = function (lblTxt, titleTxt, actName) {
            var b = document.createElement('button');
            b.type = 'button';
            b.className = 'custom-layer-mini-btn';
            b.textContent = lblTxt;
            b.title = titleTxt;
            b.addEventListener('click', function (ev) {
              ev.stopPropagation();
              handleLayerTimeAction(actName, 'clip', clip);
            });
            return b;
          };
          top.appendChild(mkClipCutBtn('[ In', 'قص بداية المقطع عند المؤشر الأحمر', 'trim-in'));
          top.appendChild(mkClipCutBtn('✂️ قص', 'تقسيم / قص المقطع إلى جزأين عند المؤشر الأحمر', 'split'));
          top.appendChild(mkClipCutBtn('Out ]', 'قص نهاية المقطع عند المؤشر الأحمر', 'trim-out'));

          var delBtn = document.createElement('button');
          delBtn.type = 'button';
          delBtn.className = 'custom-layer-mini-btn';
          delBtn.textContent = '🗑';
          delBtn.title = 'حذف مسار المقطع';
          delBtn.addEventListener('click', function (ev) {
            ev.stopPropagation();
            if (clips.length <= 1) {
              clip.file = '';
              state.project.background = '';
              state.lastBgKey = '';
              renderClipsTrackList();
              renderStage(false);
              return;
            }
            clips.splice(idx, 1);
            state.selectedClipId = clips[0] ? clips[0].id : null;
            renderClipsTrackList();
            renderStage(false);
          });
          top.appendChild(delBtn);
          row.appendChild(top);

          var grid = document.createElement('div');
          grid.className = 'custom-track-edit-grid';

          var mkNum = function (lblTxt, val, step, min, max, onChange) {
            var wrap = document.createElement('label');
            wrap.className = 'studio-field';
            var sp = document.createElement('span');
            sp.textContent = lblTxt;
            var inp = document.createElement('input');
            inp.type = 'number';
            inp.step = String(step);
            inp.min = String(min);
            inp.max = String(max);
            inp.value = String(val);
            inp.addEventListener('change', function () { onChange(Number(inp.value) || 0); });
            wrap.appendChild(sp);
            wrap.appendChild(inp);
            return wrap;
          };

          grid.appendChild(mkNum('البداية (ث)', Number(clip.start || 0).toFixed(1), 0.2, 0, 60, function (v) {
            clip.start = Math.max(0, v);
            if (clip.end <= clip.start + 0.2) clip.end = Number((clip.start + 2).toFixed(2));
            renderStage(false);
          }));
          grid.appendChild(mkNum('النهاية (ث)', Number(clip.end !== undefined ? clip.end : state.project.duration).toFixed(1), 0.2, 0.2, 60, function (v) {
            clip.end = Math.max((Number(clip.start) || 0) + 0.2, v);
            if (clip.end > state.project.duration) {
              state.project.duration = clip.end;
              if (el('customProjectDuration')) el('customProjectDuration').value = clip.end;
            }
            renderStage(false);
          }));
          grid.appendChild(mkNum('قص بداية المقطع (ث)', Number(clip.trimStart || 0).toFixed(1), 0.2, 0, 120, function (v) {
            clip.trimStart = Math.max(0, v);
            renderStage(false);
          }));

          row.appendChild(grid);
          listEl.appendChild(row);
        })(i, clips[i]);
      }
    };

    var renderSoundsTrackList = function () {
      var listEl = el('customSoundsTrackList');
      if (!listEl || !state.project) return;
      ensureProjectArrays(state.project);
      listEl.innerHTML = '';
      var sounds = state.project.sounds || [];
      if (!sounds.length) {
        var empty = document.createElement('div');
        empty.className = 'studio-muted-note';
        empty.textContent = 'لا توجد مسارات صوتية مضافة بعد — ارفع ملف صوتي لإضافته إلى التايم لاين.';
        listEl.appendChild(empty);
        return;
      }
      for (var i = 0; i < sounds.length; i++) {
        (function (idx, snd) {
          var row = document.createElement('div');
          row.className = 'custom-track-edit-row' + (snd.id === state.selectedSoundId ? ' active' : '');
          row.addEventListener('click', function () {
            state.selectedSoundId = snd.id;
            renderSoundsTrackList();
            renderMultiTimeline();
          });

          var top = document.createElement('div');
          top.className = 'custom-track-edit-head';
          var titleInput = document.createElement('input');
          titleInput.type = 'text';
          titleInput.className = 'custom-track-title-input';
          titleInput.value = snd.label || snd.file || ('صوت ' + (idx + 1));
          titleInput.addEventListener('input', function () {
            snd.label = titleInput.value;
            renderMultiTimeline();
          });
          top.appendChild(titleInput);

          var fileBadge = document.createElement('bdi');
          fileBadge.dir = 'ltr';
          fileBadge.className = 'studio-badge-subtle';
          fileBadge.textContent = snd.file;
          top.appendChild(fileBadge);

          var mkSndCutBtn = function (lblTxt, titleTxt, actName) {
            var b = document.createElement('button');
            b.type = 'button';
            b.className = 'custom-layer-mini-btn';
            b.textContent = lblTxt;
            b.title = titleTxt;
            b.addEventListener('click', function (ev) {
              ev.stopPropagation();
              handleLayerTimeAction(actName, 'sound', snd);
            });
            return b;
          };
          top.appendChild(mkSndCutBtn('[ In', 'قص بداية الصوت عند المؤشر الأحمر', 'trim-in'));
          top.appendChild(mkSndCutBtn('✂️ قص', 'تقسيم / قص الصوت إلى جزأين عند المؤشر الأحمر', 'split'));
          top.appendChild(mkSndCutBtn('Out ]', 'قص نهاية الصوت عند المؤشر الأحمر', 'trim-out'));

          var muteBtn = document.createElement('button');
          muteBtn.type = 'button';
          muteBtn.className = 'custom-layer-mini-btn';
          muteBtn.textContent = snd.muted ? '🔇' : '🔊';
          muteBtn.title = 'كتم / تفعيل هذا المسار الصوتي';
          muteBtn.addEventListener('click', function (ev) {
            ev.stopPropagation();
            snd.muted = !snd.muted;
            renderSoundsTrackList();
            renderStage(false);
          });
          top.appendChild(muteBtn);

          var delBtn = document.createElement('button');
          delBtn.type = 'button';
          delBtn.className = 'custom-layer-mini-btn';
          delBtn.textContent = '🗑';
          delBtn.title = 'حذف المسار الصوتي';
          delBtn.addEventListener('click', function (ev) {
            ev.stopPropagation();
            sounds.splice(idx, 1);
            if (!sounds.length) {
              state.project.soundFile = '';
              state.project.soundEnabled = false;
            }
            syncProjectControls();
            renderSoundsTrackList();
            renderStage(false);
          });
          top.appendChild(delBtn);
          row.appendChild(top);

          var grid = document.createElement('div');
          grid.className = 'custom-track-edit-grid';
          var mkNum = function (lblTxt, val, step, min, max, onChange) {
            var wrap = document.createElement('label');
            wrap.className = 'studio-field';
            var sp = document.createElement('span');
            sp.textContent = lblTxt;
            var inp = document.createElement('input');
            inp.type = 'number';
            inp.step = String(step);
            inp.min = String(min);
            inp.max = String(max);
            inp.value = String(val);
            inp.addEventListener('change', function () { onChange(Number(inp.value) || 0); });
            wrap.appendChild(sp);
            wrap.appendChild(inp);
            return wrap;
          };
          grid.appendChild(mkNum('البداية (ث)', Number(snd.start || 0).toFixed(1), 0.2, 0, 60, function (v) {
            snd.start = Math.max(0, v);
            renderStage(false);
          }));
          grid.appendChild(mkNum('النهاية (ث)', Number(snd.end !== undefined ? snd.end : state.project.duration).toFixed(1), 0.2, 0.2, 60, function (v) {
            snd.end = Math.max((Number(snd.start) || 0) + 0.2, v);
            renderStage(false);
          }));
          grid.appendChild(mkNum('مستوى الصوت (%)', Math.round(Number(snd.volume !== undefined ? snd.volume : 0.85) * 100), 5, 0, 100, function (v) {
            snd.volume = Math.max(0, Math.min(1, v / 100));
            renderStage(false);
          }));
          row.appendChild(grid);
          listEl.appendChild(row);
        })(i, sounds[i]);
      }
    };

    var addClipToTimeline = function (libItem, replaceFirst) {
      if (!state.project || !libItem) return;
      ensureProjectArrays(state.project);
      var clips = state.project.clips;
      var clipDur = Math.max(2, Number(libItem.duration) || 8);
      if (replaceFirst || (clips.length === 1 && !clips[0].file)) {
        clips[0].file = libItem.file;
        clips[0].label = libItem.title || libItem.file;
        state.project.background = libItem.file;
        state.selectedClipId = clips[0].id;
      } else {
        var lastEnd = clips.reduce(function (m, c) { return Math.max(m, Number(c.end) || 0); }, 0);
        var newStart = Number(lastEnd.toFixed(2));
        var newEnd = Number((newStart + clipDur).toFixed(2));
        if (newEnd > state.project.duration) {
          state.project.duration = Math.min(60, newEnd);
        }
        var newClip = {
          id: 'clip_' + Date.now().toString(36) + '_' + (clips.length + 1),
          label: (libItem.title || ('مقطع ' + (clips.length + 1))).slice(0, 60),
          file: libItem.file,
          start: newStart,
          end: Math.min(60, newEnd),
          trimStart: 0,
          fit: state.project.bgFit || 'cover',
          volume: 0.8,
          muted: true,
          opacity: 1
        };
        clips.push(newClip);
        state.selectedClipId = newClip.id;
        state.currentTime = newStart;
      }
      state.project.updatedAt = new Date().toISOString();
      state.lastBgKey = '';
      syncProjectControls();
      renderClipsTrackList();
      renderStage(false);
      setStatus('تمت إضافة المقطع إلى التايم لاين بنجاح ✓', false, '(' + (libItem.title || libItem.file) + ')');
    };

    var renderClipLibrary = function () {
      var grid = el('customClipLibraryGrid');
      if (!grid) return;
      grid.innerHTML = '';
      if (!state.clipLibrary || !state.clipLibrary.length) {
        var empty = document.createElement('div');
        empty.className = 'studio-muted-note';
        empty.textContent = 'المكتبة فارغة حالياً — ولّد مقطعاً جديداً بالذكاء الاصطناعي أعلاه أو اضغط «📥 استيراد مقاطع VertexAgents» أو ارفع ملف MP4.';
        grid.appendChild(empty);
        return;
      }
      for (var i = 0; i < state.clipLibrary.length; i++) {
        (function (item) {
          var card = document.createElement('div');
          card.className = 'clip-lib-card';

          var vid = document.createElement('video');
          vid.className = 'clip-lib-video';
          vid.src = item.url || ('/api/admin/video-studio/background?file=' + encodeURIComponent(item.file));
          vid.muted = true;
          vid.loop = true;
          vid.playsInline = true;
          vid.preload = 'metadata';
          card.addEventListener('mouseenter', function () { try { vid.play().catch(function () {}); } catch (_) {} });
          card.addEventListener('mouseleave', function () { try { vid.pause(); vid.currentTime = 0; } catch (_) {} });
          card.appendChild(vid);

          var meta = document.createElement('div');
          meta.className = 'clip-lib-meta';
          var title = document.createElement('strong');
          title.className = 'clip-lib-title';
          title.textContent = item.title || item.file;
          meta.appendChild(title);

          var sub = document.createElement('span');
          sub.className = 'clip-lib-badge';
          sub.dir = 'ltr';
          sub.textContent = (item.model || 'MP4') + ' · ' + (item.duration || 8) + 's · ' + (item.aspectRatio || '9:16');
          meta.appendChild(sub);
          card.appendChild(meta);

          var actions = document.createElement('div');
          actions.className = 'clip-lib-actions';

          var addBtn = document.createElement('button');
          addBtn.type = 'button';
          addBtn.className = 'btn-primary-studio clip-lib-btn';
          addBtn.textContent = '➕ إضافة للتايم لاين';
          addBtn.addEventListener('click', function () { addClipToTimeline(item, false); });
          actions.appendChild(addBtn);

          var setBgBtn = document.createElement('button');
          setBgBtn.type = 'button';
          setBgBtn.className = 'btn-secondary-studio clip-lib-btn';
          setBgBtn.textContent = '🎯 كخلفية أساسية';
          setBgBtn.addEventListener('click', function () { addClipToTimeline(item, true); });
          actions.appendChild(setBgBtn);

          var delBtn = document.createElement('button');
          delBtn.type = 'button';
          delBtn.className = 'btn-ghost-studio clip-lib-btn';
          delBtn.textContent = '🗑';
          delBtn.title = 'حذف من المكتبة';
          delBtn.addEventListener('click', function () {
            fetch('/api/admin/video-studio/clip-library-delete', {
              method: 'POST',
              credentials: 'include',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ id: item.id })
            })
              .then(function (r) { return r.json(); })
              .then(function (data) {
                if (data && Array.isArray(data.clips)) {
                  state.clipLibrary = data.clips;
                  renderClipLibrary();
                  renderClipsTrackList();
                }
              })
              .catch(function () {});
          });
          actions.appendChild(delBtn);

          card.appendChild(actions);
          grid.appendChild(card);
        })(state.clipLibrary[i]);
      }
    };

    var syncProjectControls = function () {
      if (!state.project) return;
      var p = state.project;
      ensureProjectArrays(p);
      if (el('customProjectTitle')) el('customProjectTitle').value = p.title || '';
      if (el('customProjectResolution')) el('customProjectResolution').value = (p.width || 1080) + 'x' + (p.height || 1350);
      if (el('customProjectDuration')) el('customProjectDuration').value = p.duration || 12.36;
      if (el('customProjectFps')) el('customProjectFps').value = p.fps || 25;
      if (el('customProjectSs')) el('customProjectSs').value = p.trim || 0;
      if (el('customProjectFit')) el('customProjectFit').value = p.bgFit || 'cover';
      if (el('customProjectBgColor')) el('customProjectBgColor').value = p.bgColor || '#8A1538';
      if (el('customProjectApproval')) el('customProjectApproval').value = p.approvalMode === 'approved' ? 'approved' : 'training';
      if (el('customProjectSoundEnabled')) el('customProjectSoundEnabled').checked = Boolean(p.soundEnabled);
      var volPct = Math.round((Number(p.volume !== undefined ? p.volume : 0.8)) * 100);
      if (el('customProjectSoundVolume')) el('customProjectSoundVolume').value = volPct;
      if (el('customProjectSoundVolumeVal')) el('customProjectSoundVolumeVal').textContent = volPct + '%';
      if (el('customBgFileInfo')) {
        var clipCount = (p.clips || []).length;
        el('customBgFileInfo').textContent = clipCount > 1
          ? ('عدد مقاطع الفيديو في التايم لاين: ' + clipCount + ' مقاطع متتالية')
          : p.background === '__solid__'
            ? ('الخلفية الحالية: لون ثابت فقط (' + (p.bgColor || '#8A1538') + ') بدون فيديو')
            : p.background
              ? ('المقطع الأساسي الحالي: ' + p.background)
              : 'المقطع الأساسي الحالي: خلفية قنا النظيفة الافتراضية (أو اختر من المكتبة / ارفع MP4)';
      }
      if (el('customSoundFileInfo')) {
        var sndCount = (p.sounds || []).length;
        el('customSoundFileInfo').textContent = sndCount > 0
          ? ('عدد المسارات الصوتية في التايم لاين: ' + sndCount + ' مسارات')
          : p.soundFile
            ? ('ملف الصوت: ' + p.soundFile)
            : 'بدون ملف صوت خارجي (ارفع واحداً أو أكثر من ملفات الصوت للمزج)';
      }
    };

    var syncLayerInspector = function () {
      var layer = getSelectedLayer();
      var box = el('customLayerInspectorBody');
      if (!box) return;
      if (!layer) { box.hidden = true; return; }
      box.hidden = false;
      state.selectedLayerId = layer.id;
      var setVal = function (id, val) { var n = el(id); if (n) n.value = val; };
      setVal('customLayerLabel', layer.label || '');
      setVal('customLayerText', layer.text || '');
      setVal('customLayerX', Math.round(Number(layer.x) || 0));
      setVal('customLayerY', Math.round(Number(layer.y) || 0));
      setVal('customLayerW', Math.round(Number(layer.width) || 400));
      setVal('customLayerH', Math.round(Number(layer.height) || 80));
      setVal('customLayerOpacity', Math.round((layer.opacity !== undefined ? Number(layer.opacity) : 1) * 100));
      setVal('customLayerFontSize', Math.round(Number(layer.fontSize) || 48));
      setVal('customLayerFontWeight', String(layer.fontWeight || 700));
      setVal('customLayerColor', layer.color || '#FFFFFF');
      setVal('customLayerAlign', layer.align || 'center');
      setVal('customLayerDirection', layer.direction || 'rtl');

      var rawBgOpacity = layer.bgOpacity !== undefined ? Number(layer.bgOpacity) : 0;
      var isBgOn = layer.kind === 'text'
        ? (layer.textBgEnabled !== undefined ? Boolean(layer.textBgEnabled) : rawBgOpacity > 0)
        : rawBgOpacity > 0;
      if (el('customLayerTextBgEnabled')) el('customLayerTextBgEnabled').checked = isBgOn;
      setVal('customLayerBgColor', layer.bgColor || '#8A1538');
      var bgOpPct = Math.round((isBgOn ? (rawBgOpacity > 0 ? rawBgOpacity : 0.85) : 0) * 100);
      setVal('customLayerBgOpacity', bgOpPct);
      setVal('customLayerBgOpacityRange', bgOpPct);
      if (el('customLayerBgOpacityVal')) el('customLayerBgOpacityVal').textContent = bgOpPct + '%';
      setVal('customLayerPadX', Math.round(Number(layer.padX !== undefined ? layer.padX : 24)));
      setVal('customLayerPadY', Math.round(Number(layer.padY !== undefined ? layer.padY : 14)));
      setVal('customLayerBorderRadius', Math.round(Number(layer.borderRadius) || 0));
      setVal('customLayerBorderWidth', Math.round(Number(layer.borderWidth) || 0));
      setVal('customLayerBorderColor', layer.borderColor || '#FFFFFF');
      setVal('customLayerBlur', Math.round(Number(layer.backdropBlur) || 0));
      setVal('customLayerLogoVariant', layer.variant || 'white');
      setVal('customLayerStart', Number(layer.start || 0).toFixed(2));
      setVal('customLayerEnd', Number(layer.end !== undefined ? layer.end : (state.project.duration || 12.36)).toFixed(2));
      setVal('customLayerInEffect', layer.inEffect || 'fade');
      setVal('customLayerInDuration', Number(layer.inDuration !== undefined ? layer.inDuration : 0.6).toFixed(2));
      setVal('customLayerOutEffect', layer.outEffect || 'none');
      setVal('customLayerOutDuration', Number(layer.outDuration !== undefined ? layer.outDuration : 0.5).toFixed(2));
    };

    var renderLayersList = function () {
      var listEl = el('customLayersList');
      if (!listEl || !state.project) return;
      listEl.innerHTML = '';
      var layers = state.project.layers || [];
      var icons = { 'text': '🔤', 'pill': '💊', 'rect': '▭', 'circle': '⚪', 'line': '➖', 'qna-logo': '🏛️', 'qna-footer': '📌' };
      for (var i = 0; i < layers.length; i++) {
        (function (idx, item) {
          var row = document.createElement('div');
          row.className = 'custom-layer-row' + (item.id === state.selectedLayerId ? ' active' : '');
          row.addEventListener('click', function () {
            state.selectedLayerId = item.id;
            renderLayersList();
            syncLayerInspector();
            renderStage(true);
          });
          var titleSpan = document.createElement('span');
          titleSpan.className = 'custom-layer-row-title';
          var bgTag = (item.kind === 'text' && item.textBgEnabled && Number(item.bgOpacity) > 0) ? ' [خلفية ملونة]' : '';
          titleSpan.textContent = (icons[item.kind] || '🔹') + ' ' + (item.label || item.text || item.kind) + bgTag + ' (' + Number(item.start || 0).toFixed(1) + 's–' + Number(item.end || 12.36).toFixed(1) + 's)';
          row.appendChild(titleSpan);

          var actions = document.createElement('div');
          actions.className = 'custom-layer-row-actions';

          var mkBtn = function (txt, title, fn) {
            var b = document.createElement('button');
            b.type = 'button';
            b.className = 'custom-layer-mini-btn';
            b.textContent = txt;
            b.title = title;
            b.addEventListener('click', function (ev) { ev.stopPropagation(); fn(); });
            return b;
          };

          actions.appendChild(mkBtn('[ In', 'قص بداية هذه الطبقة عند المؤشر الأحمر', function () {
            handleLayerTimeAction('trim-in', 'layer', item);
          }));
          actions.appendChild(mkBtn('✂️ قص', 'تقسيم / قص هذه الطبقة إلى جزأين عند المؤشر الأحمر', function () {
            handleLayerTimeAction('split', 'layer', item);
          }));
          actions.appendChild(mkBtn('Out ]', 'قص نهاية هذه الطبقة عند المؤشر الأحمر', function () {
            handleLayerTimeAction('trim-out', 'layer', item);
          }));
          actions.appendChild(mkBtn(item.visible === false ? '🚫' : '👁', 'إظهار / إخفاء', function () {
            item.visible = item.visible === false ? true : false;
            renderLayersList();
            renderStage(false);
          }));
          actions.appendChild(mkBtn('▲', 'تحريك لأعلى', function () {
            if (idx <= 0) return;
            var tmp = layers[idx - 1];
            layers[idx - 1] = layers[idx];
            layers[idx] = tmp;
            renderLayersList();
            renderStage(true);
          }));
          actions.appendChild(mkBtn('▼', 'تحريك لأسفل', function () {
            if (idx >= layers.length - 1) return;
            var tmp = layers[idx + 1];
            layers[idx + 1] = layers[idx];
            layers[idx] = tmp;
            renderLayersList();
            renderStage(true);
          }));
          actions.appendChild(mkBtn('⧉', 'تكرار العنصر', function () {
            var clone = JSON.parse(JSON.stringify(item));
            clone.id = (item.kind || 'layer') + '_' + Date.now().toString(36) + '_' + Math.floor(Math.random() * 999);
            clone.label = (item.label || item.kind) + ' (نسخة)';
            clone.x = Math.min(980, (Number(item.x) || 0) + 28);
            clone.y = Math.min(1800, (Number(item.y) || 0) + 28);
            layers.splice(idx + 1, 0, clone);
            state.selectedLayerId = clone.id;
            renderLayersList();
            syncLayerInspector();
            renderStage(true);
          }));
          actions.appendChild(mkBtn('🗑', 'حذف العنصر', function () {
            layers.splice(idx, 1);
            state.selectedLayerId = layers[0] ? layers[0].id : null;
            renderLayersList();
            syncLayerInspector();
            renderStage(true);
          }));

          row.appendChild(actions);
          listEl.appendChild(row);
        })(i, layers[i]);
      }
    };

    var syncProjectSelect = function () {
      var sel = el('customProjectSelect');
      if (!sel) return;
      sel.innerHTML = '';
      for (var i = 0; i < state.projects.length; i++) {
        var opt = document.createElement('option');
        opt.value = state.projects[i].id;
        opt.textContent = (state.projects[i].title || state.projects[i].id) + ' (' + (state.projects[i].width || 1080) + '×' + (state.projects[i].height || 1350) + ' · ' + (state.projects[i].duration || 12.36) + 's)';
        if (state.project && state.project.id === state.projects[i].id) opt.selected = true;
        sel.appendChild(opt);
      }
    };

    var loadProjectIntoStudio = function (proj) {
      state.project = JSON.parse(JSON.stringify(proj || makeDefaultClientProject()));
      ensureProjectArrays(state.project);
      state.selectedLayerId = state.project.layers && state.project.layers[0] ? state.project.layers[0].id : null;
      state.selectedClipId = state.project.clips && state.project.clips[0] ? state.project.clips[0].id : null;
      state.selectedSoundId = state.project.sounds && state.project.sounds[0] ? state.project.sounds[0].id : null;
      state.currentTime = Math.min(1.5, Number(state.project.duration || 12.36) * 0.2);
      state.lastBgKey = '';
      state.lastSoundKey = '';
      syncProjectSelect();
      syncProjectControls();
      renderClipsTrackList();
      renderSoundsTrackList();
      renderLayersList();
      syncLayerInspector();
      renderStage(true);
    };

    var importVertexAgentsLibrary = function (silent) {
      return fetch('/api/admin/video-studio/clip-library-import', {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({})
      })
        .then(function (r) { return r.json(); })
        .then(function (data) {
          if (data && Array.isArray(data.clips)) {
            state.clipLibrary = data.clips;
            renderClipLibrary();
            renderClipsTrackList();
            if (!silent) {
              setStatus('تم استيراد ' + (data.importedCount || 0) + ' مقاطع فيديو من تطبيق VertexAgents إلى المكتبة ✓', false);
            }
          }
        })
        .catch(function () {});
    };

    var checkVertexConnection = function (withSync) {
      var badge = el('vertexAuthBadge');
      var url = '/api/admin/video-studio/vertex-auth' + (withSync ? '?sync=true&pull=true' : '');
      return fetch(url, { credentials: 'include' })
        .then(function (r) { return r.json(); })
        .then(function (data) {
          if (!badge) return data;
          if (data && data.ok) {
            badge.textContent = '🟢 Connected · ' + (data.account || 'h.hussein@qna.org.qa');
            badge.className = 'vertex-auth-badge is-ok';
            setVertexStatus(data.message || 'حساب Google Vertex AI متصل ومتزامن وجاهز للتوليد.', false);
          } else {
            badge.textContent = '🟠 Reauth Needed · ' + (data && data.account ? data.account : 'Vertex AI');
            badge.className = 'vertex-auth-badge is-warn';
            setVertexStatus((data && data.message) || 'يرجى تجديد تسجيل الدخول إلى Google Vertex.', true);
          }
          return data;
        })
        .catch(function () {
          if (badge) {
            badge.textContent = '🔴 Vertex Offline';
            badge.className = 'vertex-auth-badge is-warn';
          }
        });
    };

    var showPhoneRenewBox = function (loginUrl) {
      var box = el('vertexPhoneRenewBox');
      var link = el('vertexOpenGoogleUrlLink');
      if (box) box.hidden = false;
      if (link && loginUrl) link.href = loginUrl;
    };

    var pollVertexGenerationJob = function () {
      if (state.vertexPollTimer) clearInterval(state.vertexPollTimer);
      var btn = el('vertexGenerateBtn');
      var attempts = 0;
      state.vertexPollTimer = setInterval(function () {
        attempts += 1;
        fetch('/api/admin/video-studio/vertex-job', { credentials: 'include' })
          .then(function (r) { return r.json(); })
          .then(function (data) {
            var job = data && data.job;
            if (!job) return;
            if (job.status === 'done') {
              clearInterval(state.vertexPollTimer);
              state.vertexPollTimer = null;
              if (btn) btn.disabled = false;
              if (Array.isArray(data.clips)) state.clipLibrary = data.clips;
              renderClipLibrary();
              renderClipsTrackList();
              setVertexStatus('اكتمل توليد المقطع بالذكاء الاصطناعي وحُفظ في المكتبة بنجاح ✓', false, job.item && job.item.file ? '(' + job.item.file + ')' : '');
            } else if (job.status === 'failed' || job.status === 'waiting' || job.status === 'paused' || job.status === 'busy') {
              clearInterval(state.vertexPollTimer);
              state.vertexPollTimer = null;
              if (btn) btn.disabled = false;
              setVertexStatus('توقف توليد المقطع:', true, job.reason || 'يرجى التحقق من اتصال Google Vertex');
              if (job.reauth) checkVertexConnection();
            } else if (attempts > 150) {
              clearInterval(state.vertexPollTimer);
              state.vertexPollTimer = null;
              if (btn) btn.disabled = false;
              setVertexStatus('انتهت مهلة متابعة التوليد — تحقق من مكتبة المقاطع.', true);
            }
          })
          .catch(function () {});
      }, 2500);
    };

    if (el('vertexCheckAuthBtn')) {
      el('vertexCheckAuthBtn').addEventListener('click', function () {
        setVertexStatus('جارٍ فحص ومزامنة اتصال Google Vertex مع جميع الأنظمة…', false);
        checkVertexConnection(true);
      });
    }

    if (el('vertexTelegramRenewBtn')) {
      el('vertexTelegramRenewBtn').addEventListener('click', function () {
        setVertexStatus('جارٍ تجهيز رابط التجديد الموحّد وإرساله إلى تيليجرام @QNAeSYSbot…', false);
        fetch('/api/admin/video-studio/vertex-login', {
          method: 'POST',
          credentials: 'include',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ mode: 'telegram-only', forceRenew: true })
        })
          .then(function (r) { return r.json(); })
          .then(function (data) {
            showPhoneRenewBox(data && data.loginUrl);
            setVertexStatus((data && data.message) || 'تم تجهيز رابط التجديد الموحّد.', false);
          })
          .catch(function (err) {
            setVertexStatus('تعذر تجهيز رابط التجديد:', true, err.message);
          });
      });
    }

    if (el('vertexPhoneCompleteBtn')) {
      el('vertexPhoneCompleteBtn').addEventListener('click', function () {
        var inp = el('vertexPhoneRedirectInput');
        var rawUrl = inp ? String(inp.value || '').trim() : '';
        if (!rawUrl) {
          setVertexStatus('يرجى لصق عنوان http://localhost:8085/?... الكامل بعد الموافقة في Google.', true);
          return;
        }
        setVertexStatus('جارٍ تبديل الرمز مع Google ومزامنة جميع الأنظمة (المستقرة + التجريبية + المحلي + VertexAgents)…', false);
        fetch('/api/admin/video-studio/vertex-phone-complete', {
          method: 'POST',
          credentials: 'include',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ url: rawUrl })
        })
          .then(function (r) { return r.json(); })
          .then(function (data) {
            if (!data || !data.ok) throw new Error((data && data.error) || 'تعذر تفعيل رابط الدخول');
            if (inp) inp.value = '';
            if (el('vertexPhoneRenewBox')) el('vertexPhoneRenewBox').hidden = true;
            setVertexStatus(data.message || 'تم تحديث ومزامنة دخول Google Vertex بنجاح ✓', false);
            checkVertexConnection(false);
          })
          .catch(function (err) {
            setVertexStatus('تعذر تفعيل الرابط:', true, err.message);
          });
      });
    }

    if (el('vertexLoginBtn')) {
      el('vertexLoginBtn').addEventListener('click', function () {
        setVertexStatus('جارٍ فتح تسجيل الدخول لحساب Google Vertex (h.hussein@qna.org.qa) وإرسال رابط تيليجرام…', false);
        fetch('/api/admin/video-studio/vertex-login', {
          method: 'POST',
          credentials: 'include',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ forceRenew: true })
        })
          .then(function (r) { return r.json(); })
          .then(function (data) {
            if (data && data.loginUrl) showPhoneRenewBox(data.loginUrl);
            setVertexStatus((data && data.message) || 'تم فتح نافذة تسجيل الدخول في المتصفح.', false);
            var checks = 0;
            var authTimer = setInterval(function () {
              checks += 1;
              checkVertexConnection(true).then(function (st) {
                if ((st && st.ok) || checks >= 30) clearInterval(authTimer);
              });
            }, 3000);
          })
          .catch(function (err) {
            setVertexStatus('تعذر بدء تسجيل الدخول:', true, err.message);
          });
      });
    }

    if (el('vertexGenerateBtn')) {
      el('vertexGenerateBtn').addEventListener('click', function () {
        var promptEl = el('vertexPromptInput');
        var prompt = promptEl ? String(promptEl.value || '').trim() : '';
        if (!prompt) {
          setVertexStatus('يرجى كتابة وصف مشهد الفيديو (Prompt) أولاً قبل الضغط على التوليد.', true);
          return;
        }
        var btn = el('vertexGenerateBtn');
        if (btn) btn.disabled = true;
        var model = el('vertexModelSelect') ? el('vertexModelSelect').value : 'gemini-omni-1.2-flash';
        var title = el('vertexTitleInput') ? el('vertexTitleInput').value : '';
        var aspectRatio = el('vertexAspectRatio') ? el('vertexAspectRatio').value : '9:16';
        var resolution = el('vertexResolution') ? el('vertexResolution').value : '720p';
        var durationSeconds = el('vertexDuration') ? Number(el('vertexDuration').value) || 8 : 8;
        var generateAudio = el('vertexGenerateAudio') ? Boolean(el('vertexGenerateAudio').checked) : true;

        setVertexStatus('جارٍ توليد المقطع عبر Google Vertex AI (' + model + ')… قد يستغرق 30–60 ثانية.', false);
        fetch('/api/admin/video-studio/vertex-generate', {
          method: 'POST',
          credentials: 'include',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            prompt: prompt,
            title: title,
            model: model,
            aspectRatio: aspectRatio,
            resolution: resolution,
            durationSeconds: durationSeconds,
            generateAudio: generateAudio
          })
        })
          .then(function (r) { return r.json(); })
          .then(function (data) {
            if (!data || !data.ok) throw new Error((data && data.error) || 'تعذر بدء توليد الفيديو');
            pollVertexGenerationJob();
          })
          .catch(function (err) {
            if (btn) btn.disabled = false;
            setVertexStatus('فشل بدء التوليد:', true, err.message);
          });
      });
    }

    if (el('importVertexAgentsClipsBtn')) {
      el('importVertexAgentsClipsBtn').addEventListener('click', function () {
        importVertexAgentsLibrary(false);
      });
    }

    if (el('refreshClipLibraryBtn')) {
      el('refreshClipLibraryBtn').addEventListener('click', function () {
        fetch('/api/admin/video-studio/clip-library', { credentials: 'include' })
          .then(function (r) { return r.json(); })
          .then(function (data) {
            if (data && Array.isArray(data.clips)) {
              state.clipLibrary = data.clips;
              renderClipLibrary();
              renderClipsTrackList();
              setStatus('تم تحديث مكتبة المقاطع (' + state.clipLibrary.length + ' مقاطع).', false);
            }
          })
          .catch(function () {});
      });
    }

    if (el('customAddClipTrackBtn')) {
      el('customAddClipTrackBtn').addEventListener('click', function () {
        if (!state.project) return;
        ensureProjectArrays(state.project);
        var clips = state.project.clips;
        var lastEnd = clips.reduce(function (m, c) { return Math.max(m, Number(c.end) || 0); }, 0);
        var newStart = Number(lastEnd.toFixed(2));
        var newEnd = Number((newStart + 6).toFixed(2));
        if (newEnd > state.project.duration) {
          state.project.duration = Math.min(60, newEnd);
          if (el('customProjectDuration')) el('customProjectDuration').value = state.project.duration;
        }
        var defaultFile = state.clipLibrary[0] ? state.clipLibrary[0].file : '';
        var newClip = {
          id: 'clip_' + Date.now().toString(36) + '_' + (clips.length + 1),
          label: 'مقطع فيديو ' + (clips.length + 1),
          file: defaultFile,
          start: newStart,
          end: Math.min(60, newEnd),
          trimStart: 0,
          fit: state.project.bgFit || 'cover',
          volume: 0.8,
          muted: true,
          opacity: 1
        };
        clips.push(newClip);
        state.selectedClipId = newClip.id;
        syncProjectControls();
        renderClipsTrackList();
        renderStage(false);
        setStatus('تمت إضافة مسار مقطع فيديو جديد (' + newStart + 's–' + newClip.end + 's) ✓', false);
      });
    }

    var fetchProjects = function (preferredId) {
      return fetch('/api/admin/video-studio/projects', { credentials: 'include' })
        .then(function (r) { return r.json(); })
        .then(function (data) {
          if (!data || !data.ok) return;
          if (Array.isArray(data.clipLibrary)) {
            state.clipLibrary = data.clipLibrary;
            renderClipLibrary();
          }
          if (!state.clipLibrary.length && !state.didAutoImportVertex) {
            state.didAutoImportVertex = true;
            importVertexAgentsLibrary(true);
          }
          state.projects = Array.isArray(data.projects) && data.projects.length ? data.projects : [makeDefaultClientProject()];
          var chosen = state.projects[0];
          if (preferredId) {
            for (var i = 0; i < state.projects.length; i++) {
              if (state.projects[i].id === preferredId) { chosen = state.projects[i]; break; }
            }
          }
          loadProjectIntoStudio(chosen);
        })
        .catch(function () {
          if (!state.project) loadProjectIntoStudio(makeDefaultClientProject());
        });
    };

    var addLayerOfType = function (kind, withBoxedBg) {
      if (!state.project) return;
      state.project.layers = state.project.layers || [];
      var w = Number(state.project.width) || 1080;
      var h = Number(state.project.height) || 1350;
      var dur = Number(state.project.duration) || 12.36;
      var newLayer = window.QNA.createCustomVideoLayer(kind, w, h, dur, state.project.layers.length + 1);
      if (withBoxedBg) {
        newLayer.label = 'نص بخلفية ملونة ' + state.project.layers.length;
        newLayer.textBgEnabled = true;
        newLayer.bgColor = '#8A1538';
        newLayer.bgOpacity = 0.88;
        newLayer.padX = 28;
        newLayer.padY = 16;
        newLayer.borderRadius = 18;
      }
      state.project.layers.push(newLayer);
      state.selectedLayerId = newLayer.id;
      renderLayersList();
      syncLayerInspector();
      renderStage(true);
      setStatus('تمت إضافة عنصر جديد: ' + newLayer.label, false);
    };

    var bindAddBtn = function (id, kind, boxed) {
      var b = el(id);
      if (b) b.addEventListener('click', function () { addLayerOfType(kind, boxed); });
    };
    bindAddBtn('customAddTextBtn', 'text', false);
    bindAddBtn('customAddBoxedTextBtn', 'text', true);
    bindAddBtn('customAddPillBtn', 'pill', false);
    bindAddBtn('customAddRectBtn', 'rect', false);
    bindAddBtn('customAddCircleBtn', 'circle', false);
    bindAddBtn('customAddLineBtn', 'line', false);
    bindAddBtn('customAddLogoBtn', 'qna-logo', false);
    bindAddBtn('customAddFooterBtn', 'qna-footer', false);

    if (el('timelineQuickAddClipBtn')) {
      el('timelineQuickAddClipBtn').addEventListener('click', function () {
        setStudioDockTab('media');
        if (el('customAddClipTrackBtn')) el('customAddClipTrackBtn').click();
      });
    }
    if (el('timelineQuickAddBoxedTextBtn')) {
      el('timelineQuickAddBoxedTextBtn').addEventListener('click', function () {
        setStudioDockTab('layers');
        addLayerOfType('text', true);
      });
    }
    if (el('timelineQuickAddTextBtn')) {
      el('timelineQuickAddTextBtn').addEventListener('click', function () {
        setStudioDockTab('layers');
        addLayerOfType('text', false);
      });
    }
    if (el('timelineQuickOpenAudioBtn')) {
      el('timelineQuickOpenAudioBtn').addEventListener('click', function () {
        setStudioDockTab('media');
        var sndInput = el('customSoundUpload');
        if (sndInput && sndInput.scrollIntoView) sndInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
    }

    if (el('nleTrimInAtPlayheadBtn')) {
      el('nleTrimInAtPlayheadBtn').addEventListener('click', function () { handleLayerTimeAction('trim-in'); });
    }
    if (el('nleSplitAtPlayheadBtn')) {
      el('nleSplitAtPlayheadBtn').addEventListener('click', function () { handleLayerTimeAction('split'); });
    }
    if (el('nleTrimOutAtPlayheadBtn')) {
      el('nleTrimOutAtPlayheadBtn').addEventListener('click', function () { handleLayerTimeAction('trim-out'); });
    }
    if (el('nleDuplicateSelectedBtn')) {
      el('nleDuplicateSelectedBtn').addEventListener('click', function () { handleLayerTimeAction('duplicate'); });
    }
    if (el('nleDeleteSelectedBtn')) {
      el('nleDeleteSelectedBtn').addEventListener('click', function () { handleLayerTimeAction('delete'); });
    }
    if (el('inspectorSetInBtn')) {
      el('inspectorSetInBtn').addEventListener('click', function () { handleLayerTimeAction('trim-in', 'layer', getSelectedLayer()); });
    }
    if (el('inspectorSplitLayerBtn')) {
      el('inspectorSplitLayerBtn').addEventListener('click', function () { handleLayerTimeAction('split', 'layer', getSelectedLayer()); });
    }
    if (el('inspectorSetOutBtn')) {
      el('inspectorSetOutBtn').addEventListener('click', function () { handleLayerTimeAction('trim-out', 'layer', getSelectedLayer()); });
    }

    if (el('nleQuickInSec')) {
      el('nleQuickInSec').addEventListener('change', function () {
        var t = getActiveTimelineTarget();
        if (!t || !t.item) return;
        t.item.start = Math.max(0, Number(el('nleQuickInSec').value) || 0);
        if ((Number(t.item.end) || 0) <= t.item.start + 0.2) t.item.end = Number((t.item.start + 0.5).toFixed(2));
        renderClipsTrackList(); renderSoundsTrackList(); renderLayersList(); syncLayerInspector(); renderStage(false);
      });
    }
    if (el('nleQuickOutSec')) {
      el('nleQuickOutSec').addEventListener('change', function () {
        var t = getActiveTimelineTarget();
        if (!t || !t.item) return;
        t.item.end = Math.max((Number(t.item.start) || 0) + 0.2, Number(el('nleQuickOutSec').value) || 1);
        renderClipsTrackList(); renderSoundsTrackList(); renderLayersList(); syncLayerInspector(); renderStage(false);
      });
    }
    if (el('nleQuickTrimSec')) {
      el('nleQuickTrimSec').addEventListener('change', function () {
        var t = getActiveTimelineTarget();
        if (!t || !t.item || t.kind === 'layer') return;
        t.item.trimStart = Math.max(0, Number(el('nleQuickTrimSec').value) || 0);
        renderClipsTrackList(); renderSoundsTrackList(); renderStage(false);
      });
    }
    if (el('nleQuickInEffect')) {
      el('nleQuickInEffect').addEventListener('change', function () {
        var t = getActiveTimelineTarget();
        if (!t || !t.item || t.kind !== 'layer') return;
        t.item.inEffect = el('nleQuickInEffect').value;
        syncLayerInspector(); renderStage(false);
      });
    }
    if (el('nleQuickOutEffect')) {
      el('nleQuickOutEffect').addEventListener('change', function () {
        var t = getActiveTimelineTarget();
        if (!t || !t.item || t.kind !== 'layer') return;
        t.item.outEffect = el('nleQuickOutEffect').value;
        syncLayerInspector(); renderStage(false);
      });
    }

    var bindProjectInputs = function () {
      var onProjChange = function () {
        if (!state.project) return;
        var p = state.project;
        if (el('customProjectTitle')) p.title = el('customProjectTitle').value;
        if (el('customProjectResolution')) {
          var parts = String(el('customProjectResolution').value || '1080x1350').split('x');
          p.width = Number(parts[0]) || 1080;
          p.height = Number(parts[1]) || 1350;
        }
        if (el('customProjectDuration')) p.duration = Math.max(2, Math.min(60, Number(el('customProjectDuration').value) || 12.36));
        if (el('customProjectFps')) p.fps = [24, 25, 30].includes(Number(el('customProjectFps').value)) ? Number(el('customProjectFps').value) : 25;
        if (el('customProjectSs')) p.trim = Math.max(0, Number(el('customProjectSs').value) || 0);
        if (el('customProjectFit')) p.bgFit = el('customProjectFit').value === 'contain' ? 'contain' : 'cover';
        if (el('customProjectBgColor')) p.bgColor = el('customProjectBgColor').value || '#8A1538';
        if (el('customProjectApproval')) p.approvalMode = el('customProjectApproval').value === 'approved' ? 'approved' : 'training';
        if (el('customProjectSoundEnabled')) p.soundEnabled = Boolean(el('customProjectSoundEnabled').checked);
        if (el('customProjectSoundVolume')) {
          var vol = Math.max(0, Math.min(100, Number(el('customProjectSoundVolume').value) || 80));
          p.volume = Number((vol / 100).toFixed(2));
          if (el('customProjectSoundVolumeVal')) el('customProjectSoundVolumeVal').textContent = vol + '%';
        }
        renderStage(true);
      };
      ['customProjectTitle', 'customProjectResolution', 'customProjectDuration', 'customProjectFps', 'customProjectSs', 'customProjectFit', 'customProjectBgColor', 'customProjectApproval', 'customProjectSoundEnabled', 'customProjectSoundVolume'].forEach(function (id) {
        var node = el(id);
        if (node) {
          node.addEventListener('input', onProjChange);
          node.addEventListener('change', onProjChange);
        }
      });
    };
    bindProjectInputs();

    var bindLayerInputs = function () {
      var onLayerChange = function (ev) {
        var layer = getSelectedLayer();
        if (!layer) return;
        var srcId = ev && ev.target && ev.target.id ? ev.target.id : '';
        if (el('customLayerLabel')) layer.label = el('customLayerLabel').value;
        if (el('customLayerText')) layer.text = el('customLayerText').value;
        if (el('customLayerX')) layer.x = Number(el('customLayerX').value) || 0;
        if (el('customLayerY')) layer.y = Number(el('customLayerY').value) || 0;
        if (el('customLayerW')) layer.width = Math.max(20, Number(el('customLayerW').value) || 400);
        if (el('customLayerH')) layer.height = Math.max(4, Number(el('customLayerH').value) || 80);
        if (el('customLayerOpacity')) layer.opacity = Math.max(0.05, Math.min(1, (Number(el('customLayerOpacity').value) || 100) / 100));
        if (el('customLayerFontSize')) layer.fontSize = Math.max(14, Number(el('customLayerFontSize').value) || 48);
        if (el('customLayerFontWeight')) layer.fontWeight = Number(el('customLayerFontWeight').value) || 700;
        if (el('customLayerColor')) layer.color = el('customLayerColor').value || '#FFFFFF';
        if (el('customLayerAlign')) layer.align = el('customLayerAlign').value || 'center';
        if (el('customLayerDirection')) layer.direction = el('customLayerDirection').value || 'rtl';
        if (el('customLayerBgColor')) layer.bgColor = el('customLayerBgColor').value || '#8A1538';

        var opPct = Number(el('customLayerBgOpacity') ? el('customLayerBgOpacity').value : 0) || 0;
        if (srcId === 'customLayerBgOpacityRange' && el('customLayerBgOpacityRange')) {
          opPct = Number(el('customLayerBgOpacityRange').value) || 0;
          if (el('customLayerBgOpacity')) el('customLayerBgOpacity').value = String(opPct);
        } else if (srcId === 'customLayerBgOpacity' && el('customLayerBgOpacityRange')) {
          el('customLayerBgOpacityRange').value = String(opPct);
        }

        if (srcId === 'customLayerTextBgEnabled' && el('customLayerTextBgEnabled')) {
          layer.textBgEnabled = Boolean(el('customLayerTextBgEnabled').checked);
          if (layer.textBgEnabled && opPct <= 0) {
            opPct = 85;
            if (el('customLayerBgOpacity')) el('customLayerBgOpacity').value = '85';
            if (el('customLayerBgOpacityRange')) el('customLayerBgOpacityRange').value = '85';
          } else if (!layer.textBgEnabled) {
            opPct = 0;
            if (el('customLayerBgOpacity')) el('customLayerBgOpacity').value = '0';
            if (el('customLayerBgOpacityRange')) el('customLayerBgOpacityRange').value = '0';
          }
        } else if (srcId === 'customLayerBgOpacityRange' || srcId === 'customLayerBgOpacity') {
          layer.textBgEnabled = opPct > 0;
          if (el('customLayerTextBgEnabled')) el('customLayerTextBgEnabled').checked = opPct > 0;
        } else if (el('customLayerTextBgEnabled')) {
          layer.textBgEnabled = Boolean(el('customLayerTextBgEnabled').checked);
        }

        layer.bgOpacity = layer.textBgEnabled === false ? 0 : Math.max(0, Math.min(1, opPct / 100));
        if (el('customLayerBgOpacityVal')) el('customLayerBgOpacityVal').textContent = Math.round(layer.bgOpacity * 100) + '%';

        if (el('customLayerPadX')) layer.padX = Math.max(0, Number(el('customLayerPadX').value) || 0);
        if (el('customLayerPadY')) layer.padY = Math.max(0, Number(el('customLayerPadY').value) || 0);
        if (el('customLayerBorderRadius')) layer.borderRadius = Math.max(0, Number(el('customLayerBorderRadius').value) || 0);
        if (el('customLayerBorderWidth')) layer.borderWidth = Math.max(0, Number(el('customLayerBorderWidth').value) || 0);
        if (el('customLayerBorderColor')) layer.borderColor = el('customLayerBorderColor').value || '#FFFFFF';
        if (el('customLayerBlur')) layer.backdropBlur = Math.max(0, Number(el('customLayerBlur').value) || 0);
        if (el('customLayerLogoVariant')) layer.variant = el('customLayerLogoVariant').value === 'anabi' ? 'anabi' : 'white';
        if (el('customLayerStart')) layer.start = Math.max(0, Number(el('customLayerStart').value) || 0);
        if (el('customLayerEnd')) layer.end = Math.max(0.2, Number(el('customLayerEnd').value) || 12.36);
        if (el('customLayerInEffect')) layer.inEffect = el('customLayerInEffect').value || 'fade';
        if (el('customLayerInDuration')) layer.inDuration = Math.max(0.08, Number(el('customLayerInDuration').value) || 0.6);
        if (el('customLayerOutEffect')) layer.outEffect = el('customLayerOutEffect').value || 'none';
        if (el('customLayerOutDuration')) layer.outDuration = Math.max(0.08, Number(el('customLayerOutDuration').value) || 0.5);
        renderLayersList();
        renderStage(true);
      };
      [
        'customLayerLabel', 'customLayerText', 'customLayerX', 'customLayerY', 'customLayerW', 'customLayerH',
        'customLayerOpacity', 'customLayerFontSize', 'customLayerFontWeight', 'customLayerColor',
        'customLayerAlign', 'customLayerDirection', 'customLayerTextBgEnabled', 'customLayerBgColor',
        'customLayerBgOpacity', 'customLayerBgOpacityRange', 'customLayerPadX', 'customLayerPadY',
        'customLayerBorderRadius', 'customLayerBorderWidth', 'customLayerBorderColor', 'customLayerBlur',
        'customLayerLogoVariant', 'customLayerStart', 'customLayerEnd', 'customLayerInEffect',
        'customLayerInDuration', 'customLayerOutEffect', 'customLayerOutDuration'
      ].forEach(function (id) {
        var node = el(id);
        if (node) {
          node.addEventListener('input', onLayerChange);
          node.addEventListener('change', onLayerChange);
        }
      });

      document.querySelectorAll('[data-custom-swatch-target]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var targetId = btn.getAttribute('data-custom-swatch-target');
          var color = btn.getAttribute('data-custom-swatch-color');
          var input = el(targetId);
          if (input && color) {
            input.value = color;
            if (targetId === 'customLayerBgColor') {
              var layer = getSelectedLayer();
              if (layer && !layer.textBgEnabled) {
                layer.textBgEnabled = true;
                if (el('customLayerTextBgEnabled')) el('customLayerTextBgEnabled').checked = true;
                if ((Number(el('customLayerBgOpacity') && el('customLayerBgOpacity').value) || 0) <= 0) {
                  if (el('customLayerBgOpacity')) el('customLayerBgOpacity').value = '85';
                  if (el('customLayerBgOpacityRange')) el('customLayerBgOpacityRange').value = '85';
                }
              }
            }
            onLayerChange({ target: input });
          }
        });
      });
    };
    bindLayerInputs();

    var overlayStage = el('customStudioOverlayStage');
    if (overlayStage) {
      overlayStage.addEventListener('pointerdown', function (ev) {
        var target = ev.target && ev.target.closest ? ev.target.closest('[data-layer-id]') : null;
        if (!target || !state.project) return;
        var layerId = target.getAttribute('data-layer-id');
        state.selectedLayerId = layerId;
        var layer = getSelectedLayer();
        if (!layer) return;
        renderLayersList();
        syncLayerInspector();
        var wrap = el('customStudioStage');
        var rect = (wrap || overlayStage).getBoundingClientRect();
        state.dragging = {
          layerId: layerId,
          startClientX: ev.clientX,
          startClientY: ev.clientY,
          origX: Number(layer.x) || 0,
          origY: Number(layer.y) || 0,
          scaleX: (Number(state.project.width) || 1080) / Math.max(1, rect.width),
          scaleY: (Number(state.project.height) || 1350) / Math.max(1, rect.height)
        };
        try { overlayStage.setPointerCapture(ev.pointerId); } catch (_) {}
        ev.preventDefault();
      });
      overlayStage.addEventListener('pointermove', function (ev) {
        if (!state.dragging || !state.project) return;
        var layer = getSelectedLayer();
        if (!layer || layer.id !== state.dragging.layerId) return;
        var dx = (ev.clientX - state.dragging.startClientX) * state.dragging.scaleX;
        var dy = (ev.clientY - state.dragging.startClientY) * state.dragging.scaleY;
        layer.x = Math.round(state.dragging.origX + dx);
        layer.y = Math.round(state.dragging.origY + dy);
        if (el('customLayerX')) el('customLayerX').value = layer.x;
        if (el('customLayerY')) el('customLayerY').value = layer.y;
        renderStage(true);
      });
      var endDrag = function () { state.dragging = null; };
      overlayStage.addEventListener('pointerup', endDrag);
      overlayStage.addEventListener('pointercancel', endDrag);
    }

    if (typeof ResizeObserver !== 'undefined' && el('customStudioStage')) {
      new ResizeObserver(resizeStage).observe(el('customStudioStage'));
    }

    if (el('customPlayToggleBtn')) el('customPlayToggleBtn').addEventListener('click', togglePlayback);
    if (el('customTimelineRange')) {
      el('customTimelineRange').addEventListener('input', function (ev) {
        stopPlayback();
        state.currentTime = Math.max(0, Number(ev.target.value) || 0);
        renderStage(false);
      });
    }

    if (el('customProjectSelect')) {
      el('customProjectSelect').addEventListener('change', function (ev) {
        var id = ev.target.value;
        for (var i = 0; i < state.projects.length; i++) {
          if (state.projects[i].id === id) {
            loadProjectIntoStudio(state.projects[i]);
            setStatus('تم تحميل المشروع: ' + (state.projects[i].title || id), false);
            break;
          }
        }
      });
    }

    if (el('customNewProjectBtn')) {
      el('customNewProjectBtn').addEventListener('click', function () {
        var fresh = makeDefaultClientProject();
        state.projects.unshift(fresh);
        loadProjectIntoStudio(fresh);
        setStatus('تم إنشاء مشروع فيديو جديد من الصفر — يمكنك التعديل والحفظ الآن.', false);
      });
    }

    var saveCurrentProject = function () {
      if (!state.project) return Promise.resolve(null);
      setStatus('جارٍ حفظ مشروع الفيديو الجديد…', false);
      return fetch('/api/admin/video-studio/save', {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ project: state.project })
      })
        .then(function (r) { return r.json(); })
        .then(function (data) {
          if (!data || !data.ok) throw new Error((data && data.error) || 'تعذر حفظ المشروع');
          state.project = data.project;
          if (Array.isArray(data.projects)) state.projects = data.projects;
          syncProjectSelect();
          syncProjectControls();
          renderClipsTrackList();
          renderSoundsTrackList();
          renderMultiTimeline();
          setStatus('تم حفظ مشروع الفيديو بنجاح ✓', false);
          return data.project;
        })
        .catch(function (err) {
          setStatus('خطأ في الحفظ: ' + err.message, true);
          return null;
        });
    };

    if (el('customSaveProjectBtn')) {
      el('customSaveProjectBtn').addEventListener('click', function () { saveCurrentProject(); });
    }

    if (el('customDeleteProjectBtn')) {
      el('customDeleteProjectBtn').addEventListener('click', function () {
        if (!state.project || state.project.id === 'custom-qna-video-1') {
          setStatus('لا يمكن حذف المشروع الافتراضي الأساسي.', true);
          return;
        }
        fetch('/api/admin/video-studio/delete', {
          method: 'POST',
          credentials: 'include',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ id: state.project.id })
        })
          .then(function (r) { return r.json(); })
          .then(function (data) {
            if (!data || !data.ok) throw new Error((data && data.error) || 'تعذر حذف المشروع');
            state.projects = Array.isArray(data.projects) && data.projects.length ? data.projects : [makeDefaultClientProject()];
            loadProjectIntoStudio(state.projects[0]);
            setStatus('تم حذف المشروع بنجاح.', false);
          })
          .catch(function (err) { setStatus('تعذر الحذف: ' + err.message, true); });
      });
    }

    if (el('customBgUploadBtn')) {
      el('customBgUploadBtn').addEventListener('click', function () {
        var fileInput = el('customBgUpload');
        var file = fileInput && fileInput.files && fileInput.files[0];
        if (!file) { setStatus('اختر ملف خلفية MP4 أولاً.', true); return; }
        setStatus('جارٍ رفع وفحص فيديو MP4 وإضافته للمكتبة والتايم لاين…', false);
        var form = new FormData();
        form.append('background', file);
        fetch('/api/admin/video-studio-background', {
          method: 'POST',
          credentials: 'include',
          body: form
        })
          .then(function (r) { return r.json(); })
          .then(function (data) {
            if (!data || !data.ok) throw new Error((data && data.error) || 'فشل رفع الخلفية');
            if (Array.isArray(data.clips)) {
              state.clipLibrary = data.clips;
              renderClipLibrary();
            }
            if (state.project) {
              ensureProjectArrays(state.project);
              state.project.background = data.file;
              if (state.project.clips[0] && !state.project.clips[0].file) {
                state.project.clips[0].file = data.file;
                state.project.clips[0].label = (data.clip && data.clip.title) || data.file;
              } else {
                addClipToTimeline(data.clip || { file: data.file, title: data.file, duration: 8 }, false);
              }
              state.project.updatedAt = new Date().toISOString();
            }
            state.lastBgKey = '';
            syncProjectControls();
            renderClipsTrackList();
            renderStage(false);
            setStatus('تم رفع فيديو MP4 وإضافته للمكتبة والتايم لاين ✓', false, '(' + data.file + ')');
          })
          .catch(function (err) { setStatus('فشل رفع فيديو الخلفية:', true, err.message); });
      });
    }

    if (el('customBgSolidBtn')) {
      el('customBgSolidBtn').addEventListener('click', function () {
        if (!state.project) return;
        state.project.background = '__solid__';
        if (state.project.clips && state.project.clips[0]) {
          state.project.clips[0].file = '__solid__';
        }
        state.project.updatedAt = new Date().toISOString();
        state.lastBgKey = '';
        syncProjectControls();
        renderClipsTrackList();
        renderStage(false);
        setStatus('تم التبديل إلى خلفية لونية ثابتة فقط ✓', false, state.project.bgColor || '#8A1538');
      });
    }

    if (el('customBgDefaultBtn')) {
      el('customBgDefaultBtn').addEventListener('click', function () {
        if (!state.project) return;
        state.project.background = '';
        if (state.project.clips && state.project.clips[0]) {
          state.project.clips[0].file = '';
        }
        state.project.updatedAt = new Date().toISOString();
        state.lastBgKey = '';
        syncProjectControls();
        renderClipsTrackList();
        renderStage(false);
        setStatus('تمت استعادة خلفية قنا المتحركة الافتراضية ✓', false);
      });
    }

    if (el('customSoundUploadBtn')) {
      el('customSoundUploadBtn').addEventListener('click', function () {
        var fileInput = el('customSoundUpload');
        var file = fileInput && fileInput.files && fileInput.files[0];
        if (!file) { setStatus('اختر ملف صوت أولاً.', true); return; }
        setStatus('جارٍ رفع وفحص ملف الصوت وإضافته كمسار صوتي…', false);
        var form = new FormData();
        form.append('sound', file);
        fetch('/api/admin/video-studio-sound', {
          method: 'POST',
          credentials: 'include',
          body: form
        })
          .then(function (r) { return r.json(); })
          .then(function (data) {
            if (!data || !data.ok) throw new Error((data && data.error) || 'فشل رفع الصوت');
            if (state.project) {
              ensureProjectArrays(state.project);
              state.project.soundFile = data.file;
              state.project.soundEnabled = true;
              if (!(state.project.volume > 0)) state.project.volume = 0.85;
              var newSound = {
                id: 'sound_' + Date.now().toString(36) + '_' + (state.project.sounds.length + 1),
                label: (file.name ? file.name.replace(/\.[^.]+$/, '') : ('مسار صوتي ' + (state.project.sounds.length + 1))).slice(0, 60),
                file: data.file,
                start: 0,
                end: Number(state.project.duration) || 12.36,
                trimStart: 0,
                volume: 0.85,
                fadeIn: 0,
                fadeOut: 0,
                muted: false
              };
              state.project.sounds.push(newSound);
              state.selectedSoundId = newSound.id;
            }
            state.lastSoundKey = '';
            syncProjectControls();
            renderSoundsTrackList();
            renderStage(false);
            setStatus('تم رفع ملف الصوت وإضافته إلى مسارات التايم لاين بنجاح ✓', false, '(' + data.file + ')');
          })
          .catch(function (err) { setStatus('فشل رفع الصوت:', true, err.message); });
      });
    }

    if (el('customSoundClearBtn')) {
      el('customSoundClearBtn').addEventListener('click', function () {
        if (!state.project) return;
        state.project.soundFile = '';
        state.project.soundEnabled = false;
        state.project.sounds = [];
        state.lastSoundKey = '';
        syncProjectControls();
        renderSoundsTrackList();
        renderStage(false);
        setStatus('تم إيقاف ومسح جميع المسارات الصوتية من المشروع.', false);
      });
    }

    var pollCustomExportStatus = function () {
      if (state.pollTimer) clearInterval(state.pollTimer);
      var attempts = 0;
      var btn = el('customExportBtn');
      state.pollTimer = setInterval(function () {
        attempts += 1;
        fetch('/api/admin/video-studio/status', { credentials: 'include' })
          .then(function (r) { return r.json(); })
          .then(function (data) {
            var job = data && data.job;
            if (!job) return;
            if (job.status === 'done') {
              clearInterval(state.pollTimer);
              state.pollTimer = null;
              if (btn) btn.disabled = false;
              var savedUrl = job.item && job.item.savedUrl ? job.item.savedUrl : '';
              setStatus('اكتمل تصدير الفيديو الجديد MP4 وأُضيف إلى أرشيف الفيديو بنجاح ✓', false, savedUrl ? '(' + savedUrl + ')' : '');
              showExportResult(job.item);
            } else if (job.status === 'failed' || job.status === 'waiting' || job.status === 'paused' || job.status === 'busy') {
              clearInterval(state.pollTimer);
              state.pollTimer = null;
              if (btn) btn.disabled = false;
              setStatus('توقف التصدير (' + job.status + '):', true, job.reason || 'يرجى المحاولة مرة أخرى');
            } else if (attempts > 90) {
              clearInterval(state.pollTimer);
              state.pollTimer = null;
              if (btn) btn.disabled = false;
              setStatus('انتهت مهلة متابعة التصدير — يرجى التحقق من أرشيف الفيديو.', true);
            }
          })
          .catch(function () {});
      }, 2000);
    };

    if (el('customExportBtn')) {
      el('customExportBtn').addEventListener('click', function () {
        var btn = el('customExportBtn');
        showExportResult(null);
        saveCurrentProject().then(function (saved) {
          if (!saved) return;
          if (btn) btn.disabled = true;
          setStatus('جارٍ تصدير الفيديو الجديد MP4 وإرساله إلى أرشيف الفيديو…', false);
          fetch('/api/admin/video-studio/export', {
            method: 'POST',
            credentials: 'include',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ project: saved })
          })
            .then(function (r) { return r.json(); })
            .then(function (data) {
              if (!data || !data.ok) throw new Error((data && data.error) || 'تعذر بدء تصدير الفيديو');
              setStatus('بدأ تصدير الفيديو الجديد في الخلفية… سيتم إشعارك فور اكتماله وحفظه في أرشيف الفيديو.', false);
              pollCustomExportStatus();
            })
            .catch(function (err) {
              if (btn) btn.disabled = false;
              setStatus('فشل التصدير:', true, err.message);
            });
        });
      });
    }

    var savedMode = 'weather';
    try { savedMode = sessionStorage.getItem('qnaVideoEditorMode') || 'weather'; } catch (_) {}
    checkVertexConnection();
    fetchProjects().then(function () {
      setWorkspaceMode(savedMode === 'studio' ? 'studio' : 'weather');
    });
  }

  window.QNA.initCustomVideoStudio = initCustomVideoStudio;
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCustomVideoStudio);
  } else {
    initCustomVideoStudio();
  }
})();
