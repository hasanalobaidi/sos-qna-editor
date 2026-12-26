(function (root) {
  function renderCustomStudioTimeline(container, project, state, callbacks) {
    if (!container || !project) return;
    var dur = Math.max(2, Number(project.duration) || 12.36);
    var cur = Math.max(0, Math.min(dur, Number(state && state.currentTime) || 0));
    var cbs = callbacks || {};

    container.innerHTML = '';
    container.dir = 'ltr';

    var headerRow = document.createElement('div');
    headerRow.className = 'nle-timeline-header-row';

    var corner = document.createElement('div');
    corner.className = 'nle-ruler-corner';
    corner.dir = 'rtl';
    corner.textContent = '🎛️ الطبقة · توقيت الدخول In / الخروج Out / القص Cut';
    headerRow.appendChild(corner);

    var ruler = document.createElement('div');
    ruler.className = 'nle-timeline-ruler';
    var step = dur <= 16 ? 1 : dur <= 30 ? 2 : 5;
    for (var s = 0; s <= dur + 0.01; s += step) {
      if (s > dur) break;
      var tick = document.createElement('span');
      tick.className = 'nle-ruler-tick';
      tick.style.left = ((s / dur) * 100).toFixed(2) + '%';
      tick.textContent = s + 's';
      ruler.appendChild(tick);
    }

    var playheadMarker = document.createElement('div');
    playheadMarker.className = 'nle-playhead-cap';
    playheadMarker.style.left = ((cur / dur) * 100).toFixed(2) + '%';
    playheadMarker.textContent = cur.toFixed(2) + 's';
    ruler.appendChild(playheadMarker);

    var seekFromMouse = function (ev, refEl) {
      var rect = refEl.getBoundingClientRect();
      if (!rect.width) return;
      var ratio = Math.max(0, Math.min(1, (ev.clientX - rect.left) / rect.width));
      if (typeof cbs.onSeek === 'function') cbs.onSeek(Number((ratio * dur).toFixed(2)));
    };

    ruler.addEventListener('mousedown', function (ev) {
      ev.preventDefault();
      seekFromMouse(ev, ruler);
      var onMove = function (moveEv) { seekFromMouse(moveEv, ruler); };
      var onUp = function () {
        window.removeEventListener('mousemove', onMove);
        window.removeEventListener('mouseup', onUp);
      };
      window.addEventListener('mousemove', onMove);
      window.addEventListener('mouseup', onUp);
    });

    headerRow.appendChild(ruler);
    container.appendChild(headerRow);

    var tracksWrap = document.createElement('div');
    tracksWrap.className = 'nle-tracks-wrap';

    var addSection = function (laneKind, laneLabel, items, selectedId, onSelect) {
      var sectionGroup = document.createElement('div');
      sectionGroup.className = 'nle-section-group nle-section-' + laneKind;

      var banner = document.createElement('div');
      banner.className = 'nle-section-banner';
      banner.dir = 'rtl';
      var bannerTitle = document.createElement('span');
      bannerTitle.textContent = laneLabel;
      banner.appendChild(bannerTitle);
      var bannerCount = document.createElement('span');
      bannerCount.className = 'nle-lane-count-badge';
      bannerCount.textContent = String((items && items.length) || 0);
      banner.appendChild(bannerCount);
      sectionGroup.appendChild(banner);

      if (!items || !items.length) {
        var emptyRow = document.createElement('div');
        emptyRow.className = 'nle-lane-empty';
        emptyRow.dir = 'rtl';
        emptyRow.textContent = 'لا توجد طبقات في هذا المسار بعد — استخدم أزرار الإضافة أعلاه';
        sectionGroup.appendChild(emptyRow);
        tracksWrap.appendChild(sectionGroup);
        return;
      }

      for (var i = 0; i < items.length; i++) {
        (function (item, idx) {
          var st = Math.max(0, Math.min(dur, Number(item.start) || 0));
          var en = Math.max(st + 0.2, Math.min(dur, Number(item.end !== undefined ? item.end : dur)));
          var leftPct = (st / dur) * 100;
          var widthPct = Math.max(2.5, ((en - st) / dur) * 100);
          var isSelected = item.id === selectedId;

          var itemRow = document.createElement('div');
          itemRow.className = 'nle-item-track-row' + (isSelected ? ' is-selected' : '');

          var ctrlCell = document.createElement('div');
          ctrlCell.className = 'nle-item-controls-cell';
          ctrlCell.dir = 'rtl';

          var topCtrl = document.createElement('div');
          topCtrl.className = 'nle-item-ctrl-top';

          var nameBtn = document.createElement('button');
          nameBtn.type = 'button';
          nameBtn.className = 'nle-item-name-btn';
          nameBtn.textContent = item.label || item.text || item.file || ('طبقة ' + (idx + 1));
          nameBtn.addEventListener('click', function () {
            if (typeof onSelect === 'function') onSelect(item);
          });
          topCtrl.appendChild(nameBtn);

          var timeTools = document.createElement('div');
          timeTools.className = 'nle-item-time-tools';
          timeTools.dir = 'ltr';

          var inWrap = document.createElement('label');
          inWrap.className = 'nle-mini-time-field';
          inWrap.title = 'وقت دخول الطبقة In (ثانية)';
          var inSpan = document.createElement('span');
          inSpan.textContent = 'In';
          var inInp = document.createElement('input');
          inInp.type = 'number';
          inInp.step = '0.1';
          inInp.min = '0';
          inInp.max = String(dur);
          inInp.className = 'nle-mini-time-input';
          inInp.value = st.toFixed(1);
          inInp.addEventListener('change', function (ev) {
            ev.stopPropagation();
            var nextIn = Math.max(0, Math.min((Number(item.end) || dur) - 0.2, Number(inInp.value) || 0));
            item.start = Number(nextIn.toFixed(2));
            if (typeof cbs.onTimeRangeChange === 'function') cbs.onTimeRangeChange(laneKind, item);
          });
          inWrap.appendChild(inSpan);
          inWrap.appendChild(inInp);
          timeTools.appendChild(inWrap);

          var outWrap = document.createElement('label');
          outWrap.className = 'nle-mini-time-field';
          outWrap.title = 'وقت خروج الطبقة Out (ثانية)';
          var outSpan = document.createElement('span');
          outSpan.textContent = 'Out';
          var outInp = document.createElement('input');
          outInp.type = 'number';
          outInp.step = '0.1';
          outInp.min = '0.2';
          outInp.max = '60';
          outInp.className = 'nle-mini-time-input';
          outInp.value = en.toFixed(1);
          outInp.addEventListener('change', function (ev) {
            ev.stopPropagation();
            var nextOut = Math.max((Number(item.start) || 0) + 0.2, Number(outInp.value) || dur);
            item.end = Number(nextOut.toFixed(2));
            if (typeof cbs.onTimeRangeChange === 'function') cbs.onTimeRangeChange(laneKind, item);
          });
          outWrap.appendChild(outSpan);
          outWrap.appendChild(outInp);
          timeTools.appendChild(outWrap);

          var mkCutBtn = function (lbl, titleText, actionName, extraCls) {
            var b = document.createElement('button');
            b.type = 'button';
            b.className = 'nle-mini-cut-btn' + (extraCls ? ' ' + extraCls : '');
            b.textContent = lbl;
            b.title = titleText;
            b.addEventListener('click', function (ev) {
              ev.stopPropagation();
              if (typeof cbs.onLayerAction === 'function') {
                cbs.onLayerAction(actionName, laneKind, item, idx);
              }
            });
            return b;
          };

          timeTools.appendChild(mkCutBtn('[ In', 'قص بداية هذه الطبقة عند المؤشر الأحمر (Set In at Playhead)', 'trim-in'));
          timeTools.appendChild(mkCutBtn('✂️ Cut', 'تقسيم / قص هذه الطبقة إلى جزأين عند المؤشر الأحمر (Split at Playhead)', 'split', 'nle-mini-split-btn'));
          timeTools.appendChild(mkCutBtn('Out ]', 'قص نهاية هذه الطبقة عند المؤشر الأحمر (Set Out at Playhead)', 'trim-out'));

          ctrlCell.appendChild(topCtrl);
          ctrlCell.appendChild(timeTools);
          itemRow.appendChild(ctrlCell);

          var barArea = document.createElement('div');
          barArea.className = 'nle-lane-bars';

          var playhead = document.createElement('div');
          playhead.className = 'nle-playhead-line';
          playhead.style.left = ((cur / dur) * 100).toFixed(2) + '%';
          barArea.appendChild(playhead);

          barArea.addEventListener('click', function (ev) {
            if (ev.target !== barArea && !ev.target.classList.contains('nle-subtrack-row')) return;
            seekFromMouse(ev, barArea);
          });

          var rowTrack = document.createElement('div');
          rowTrack.className = 'nle-subtrack-row';

          var bar = document.createElement('button');
          bar.type = 'button';
          bar.dir = 'rtl';
          bar.className =
            'nle-bar nle-bar-' +
            laneKind +
            (isSelected ? ' is-selected' : '') +
            (item.visible === false || (item.muted === true && laneKind === 'sound') ? ' is-muted' : '');
          bar.style.left = leftPct.toFixed(2) + '%';
          bar.style.width = widthPct.toFixed(2) + '%';

          if (laneKind === 'layer' && item.bgColor && (item.textBgEnabled || Number(item.bgOpacity) > 0)) {
            bar.style.borderLeft = '5px solid ' + item.bgColor;
          }

          var handleL = document.createElement('span');
          handleL.className = 'nle-bar-handle nle-bar-handle-left';
          handleL.title = 'اسحب لتعديل وقت الدخول In';
          bar.appendChild(handleL);

          var txt = document.createElement('span');
          txt.className = 'nle-bar-title';
          txt.textContent = item.label || item.text || item.file || ('طبقة ' + (idx + 1));
          var tm = document.createElement('bdi');
          tm.dir = 'ltr';
          tm.className = 'nle-bar-time';
          tm.textContent = 'In ' + st.toFixed(1) + 's · Out ' + en.toFixed(1) + 's';
          bar.appendChild(txt);
          bar.appendChild(tm);

          var handleR = document.createElement('span');
          handleR.className = 'nle-bar-handle nle-bar-handle-right';
          handleR.title = 'اسحب لتعديل وقت الخروج Out';
          bar.appendChild(handleR);

          bar.addEventListener('click', function (ev) {
            ev.stopPropagation();
            if (typeof onSelect === 'function') onSelect(item);
          });

          bar.addEventListener('mousedown', function (ev) {
            if (ev.button !== 0) return;
            var isLeftHandle = ev.target === handleL;
            var isRightHandle = ev.target === handleR;
            var rect = barArea.getBoundingClientRect();
            if (!rect.width) return;
            var startMouseX = ev.clientX;
            var origStart = Number(item.start) || 0;
            var origEnd = Number(item.end !== undefined ? item.end : dur);
            var spanDur = Math.max(0.2, origEnd - origStart);
            var moved = false;

            var onMove = function (moveEv) {
              var dx = moveEv.clientX - startMouseX;
              if (Math.abs(dx) < 4 && !moved) return;
              moved = true;
              var dtSec = (dx / rect.width) * dur;
              if (isLeftHandle) {
                item.start = Number(Math.max(0, Math.min(origEnd - 0.3, origStart + dtSec)).toFixed(2));
              } else if (isRightHandle) {
                item.end = Number(Math.max(origStart + 0.3, Math.min(dur, origEnd + dtSec)).toFixed(2));
              } else {
                var nextStart = Math.max(0, Math.min(dur - spanDur, origStart + dtSec));
                item.start = Number(nextStart.toFixed(2));
                item.end = Number(Math.min(dur, nextStart + spanDur).toFixed(2));
              }
              var curLeft = ((Number(item.start) || 0) / dur) * 100;
              var curWidth = Math.max(2.5, (((Number(item.end) || dur) - (Number(item.start) || 0)) / dur) * 100);
              bar.style.left = curLeft.toFixed(2) + '%';
              bar.style.width = curWidth.toFixed(2) + '%';
              tm.textContent = 'In ' + Number(item.start || 0).toFixed(1) + 's · Out ' + Number(item.end || dur).toFixed(1) + 's';
              inInp.value = Number(item.start || 0).toFixed(1);
              outInp.value = Number(item.end || dur).toFixed(1);
            };

            var onUp = function () {
              window.removeEventListener('mousemove', onMove);
              window.removeEventListener('mouseup', onUp);
              if (moved && typeof cbs.onTimeRangeChange === 'function') {
                cbs.onTimeRangeChange(laneKind, item);
              }
            };

            window.addEventListener('mousemove', onMove);
            window.addEventListener('mouseup', onUp);
          });

          rowTrack.appendChild(bar);
          barArea.appendChild(rowTrack);
          itemRow.appendChild(barArea);
          sectionGroup.appendChild(itemRow);
        })(items[i], i);
      }

      tracksWrap.appendChild(sectionGroup);
    };

    addSection(
      'clip',
      '🎞️ مسارات الفيديو (Video Clips)',
      project.clips || [],
      state && state.selectedClipId,
      cbs.onSelectClip
    );
    addSection(
      'layer',
      '🔤 مسارات النصوص والأشكال (Text & Shapes)',
      project.layers || [],
      state && state.selectedLayerId,
      cbs.onSelectLayer
    );
    addSection(
      'sound',
      '🎵 مسارات الصوت (Audio Tracks)',
      project.sounds || [],
      state && state.selectedSoundId,
      cbs.onSelectSound
    );

    container.appendChild(tracksWrap);
  }

  root.QNA = root.QNA || {};
  root.QNA.renderCustomStudioTimeline = renderCustomStudioTimeline;
  if (typeof window !== 'undefined') {
    window.QNA = window.QNA || {};
    window.QNA.renderCustomStudioTimeline = renderCustomStudioTimeline;
  }
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = renderCustomStudioTimeline;
  }
})(typeof window !== 'undefined' ? window : globalThis);
