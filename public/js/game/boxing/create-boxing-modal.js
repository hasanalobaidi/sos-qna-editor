window.QNA = window.QNA || {};

// Single-function module: Constructs Street Fighter arcade championship modal with health bars, EX Super meters, and combo counters.
window.QNA.createBoxingModal = function createBoxingModal() {
  let modal = document.getElementById('qnaBoxingModal');
  if (modal) return modal;

  modal = document.createElement('div');
  modal.id = 'qnaBoxingModal';
  modal.style.cssText = 'position:fixed;inset:0;z-index:999999;display:none;align-items:center;justify-content:center;background:rgba(5,8,18,0.96);backdrop-filter:blur(12px);font-family:system-ui,-apple-system,sans-serif;user-select:none;';

  modal.innerHTML = `
    <div style="width:980px;max-width:96vw;height:630px;max-height:94vh;display:flex;flex-direction:column;background:#070b16;border-radius:20px;border:3px solid #f59e0b;box-shadow:0 25px 90px rgba(0,0,0,0.95),0 0 50px rgba(245,158,11,0.35);overflow:hidden;position:relative;">
      
      <!-- Top Street Fighter HUD -->
      <div style="display:flex;align-items:center;justify-content:space-between;padding:12px 24px;background:linear-gradient(180deg, #182245 0%, #0c1226 100%);border-bottom:2px solid #C5A059;color:#fff;">
        
        <!-- P1 Fighter Status & Super EX Gauge -->
        <div style="flex:1;max-width:330px;">
          <div style="display:flex;justify-content:space-between;font-size:14px;font-weight:900;margin-bottom:4px;letter-spacing:1px;">
            <span id="boxingP1Name" style="color:#60a5fa;text-shadow:0 0 8px #2563eb;">RYU (BLUE)</span>
            <span id="boxingP1HpText" style="color:#fde047;">100%</span>
          </div>
          <!-- Health Bar (Yellow-to-Red damage drain) -->
          <div style="height:15px;background:#1e293b;border-radius:4px;overflow:hidden;border:2px solid #C5A059;box-shadow:inset 0 2px 4px rgba(0,0,0,0.8);">
            <div id="boxingP1HpBar" style="height:100%;width:100%;background:linear-gradient(90deg, #eab308 0%, #ef4444 100%);transition:width 0.1s cubic-bezier(0.4, 0, 0.2, 1);"></div>
          </div>
          <!-- EX Super Meter -->
          <div style="display:flex;align-items:center;gap:6px;margin-top:5px;font-size:11px;font-weight:900;">
            <span style="color:#38bdf8;">SUPER EX</span>
            <div style="flex:1;height:8px;background:#0f172a;border-radius:3px;overflow:hidden;border:1px solid #38bdf8;">
              <div id="boxingP1ExBar" style="height:100%;width:30%;background:linear-gradient(90deg, #0284c7, #38bdf8);"></div>
            </div>
          </div>
        </div>

        <!-- Center Round Timer & KO / QNA Logo -->
        <div style="text-align:center;padding:0 16px;">
          <div style="font-size:13px;font-weight:900;color:#f59e0b;letter-spacing:3px;">ROUND 1</div>
          <div id="boxingTimer" style="font-size:28px;font-weight:900;color:#fff;font-family:monospace;text-shadow:0 0 10px #f59e0b;">99</div>
        </div>

        <!-- P2 Fighter Status & Super EX Gauge -->
        <div style="flex:1;max-width:330px;">
          <div style="display:flex;justify-content:space-between;font-size:14px;font-weight:900;margin-bottom:4px;letter-spacing:1px;">
            <span id="boxingP2HpText" style="color:#fde047;">100%</span>
            <span id="boxingP2Name" style="color:#f87171;text-shadow:0 0 8px #dc2626;">KEN (MAROON)</span>
          </div>
          <div style="height:15px;background:#1e293b;border-radius:4px;overflow:hidden;border:2px solid #C5A059;box-shadow:inset 0 2px 4px rgba(0,0,0,0.8);">
            <div id="boxingP2HpBar" style="height:100%;width:100%;background:linear-gradient(90deg, #ef4444 0%, #eab308 100%);transition:width 0.1s cubic-bezier(0.4, 0, 0.2, 1);"></div>
          </div>
          <div style="display:flex;align-items:center;gap:6px;margin-top:5px;font-size:11px;font-weight:900;justify-content:flex-end;">
            <div style="flex:1;height:8px;background:#0f172a;border-radius:3px;overflow:hidden;border:1px solid #ef4444;">
              <div id="boxingP2ExBar" style="height:100%;width:30%;background:linear-gradient(90deg, #dc2626, #f87171);margin-left:auto;"></div>
            </div>
            <span style="color:#f87171;">SUPER EX</span>
          </div>
        </div>

        <button id="btnBoxingClose" type="button" title="Close Match (ESC)" style="margin-left:18px;background:#7A1F3D;border:1px solid #C5A059;color:#fff;border-radius:8px;padding:6px 14px;font-weight:800;font-size:13px;cursor:pointer;">✕ CLOSE</button>
      </div>

      <!-- Fighting Arena Viewport -->
      <div style="flex:1;position:relative;background:#000;display:flex;align-items:center;justify-content:center;overflow:hidden;">
        <canvas id="qnaBoxingCanvas" style="display:block;width:100%;height:100%;"></canvas>
        
        <!-- Street Fighter Style Dynamic Combo Counter Pop -->
        <div id="sfComboText" style="position:absolute;left:40px;top:20px;font-size:32px;font-weight:900;font-style:italic;color:#facc15;text-shadow:0 0 16px #dc2626;display:none;pointer-events:none;">
          3 HITS COMBO!
        </div>

        <!-- Knockout Banner -->
        <div id="boxingStatusBanner" style="position:absolute;inset:0;display:none;flex-direction:column;align-items:center;justify-content:center;background:rgba(8,12,24,0.92);color:#fff;z-index:30;">
          <h2 id="boxingStatusTitle" style="font-size:52px;font-weight:900;font-style:italic;margin:0 0 12px;letter-spacing:4px;color:#ef4444;text-shadow:0 0 25px #dc2626;">K.O.!</h2>
          <p id="boxingStatusSub" style="font-size:22px;color:#facc15;margin:0 0 26px;font-weight:800;letter-spacing:1px;"></p>
          <button id="btnBoxingRematch" type="button" style="font-size:16px;font-weight:800;padding:12px 36px;border-radius:26px;background:linear-gradient(135deg, #dc2626 0%, #7A1F3D 100%);color:#fff;border:2px solid #C5A059;cursor:pointer;box-shadow:0 4px 20px rgba(220,38,38,0.5);">🔄 REMATCH (Play Again)</button>
        </div>
      </div>

      <!-- Street Fighter Arcade Action Bar -->
      <div style="padding:10px 24px;background:#0d1428;border-top:2px solid rgba(197,160,89,0.3);display:flex;justify-content:space-between;align-items:center;font-size:12px;color:rgba(255,255,255,0.85);">
        <div><strong>Moves:</strong> Move: A/D/◀/▶ · Punch: <strong>J/Z</strong> · Kick: <strong>K/X</strong> · <strong>HADOUKEN Fireball:</strong> (Down+Right+Punch or <strong>U</strong>) · <strong>SHORYUKEN:</strong> (<strong>I</strong>) · Guard: <strong>S/▼</strong></div>
        <div style="display:flex;gap:6px;">
          <button id="btnTouchBoxLeft" type="button" style="padding:6px 10px;background:rgba(255,255,255,0.12);color:#fff;border:none;border-radius:6px;">◀</button>
          <button id="btnTouchBoxRight" type="button" style="padding:6px 10px;background:rgba(255,255,255,0.12);color:#fff;border:none;border-radius:6px;">▶</button>
          <button id="btnTouchBoxGuard" type="button" style="padding:6px 12px;background:#3b82f6;color:#fff;border:none;border-radius:6px;font-weight:800;">BLOCK</button>
          <button id="btnTouchBoxJab" type="button" style="padding:6px 12px;background:#eab308;color:#000;border:none;border-radius:6px;font-weight:800;">PUNCH (J)</button>
          <button id="btnTouchBoxHook" type="button" style="padding:6px 12px;background:#ef4444;color:#fff;border:none;border-radius:6px;font-weight:800;">KICK (K)</button>
          <button id="btnTouchBoxHadouken" type="button" style="padding:6px 14px;background:#0284c7;color:#fff;border:1px solid #38bdf8;border-radius:6px;font-weight:900;">波動拳 (U)</button>
        </div>
      </div>

    </div>
  `;

  document.body.appendChild(modal);
  return modal;
};
