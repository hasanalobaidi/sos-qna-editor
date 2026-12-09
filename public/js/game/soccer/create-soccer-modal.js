window.QNA = window.QNA || {};

// Single-function module: Constructs the DOM overlay modal for QNA FIFA Champions League (EA Sports FC broadcast HUD, pitch, scoreboard, touch bar).
window.QNA.createSoccerModal = function createSoccerModal() {
  let modal = document.getElementById('qnaSoccerModal');
  if (modal) return modal;

  modal = document.createElement('div');
  modal.id = 'qnaSoccerModal';
  modal.style.cssText = 'position:fixed;inset:0;z-index:999999;display:none;align-items:center;justify-content:center;background:rgba(5,9,18,0.96);backdrop-filter:blur(12px);font-family:system-ui,-apple-system,sans-serif;user-select:none;';

  modal.innerHTML = `
    <div style="width:980px;max-width:98vw;height:640px;max-height:95vh;display:flex;flex-direction:column;background:#061810;border-radius:20px;border:3px solid #C5A059;box-shadow:0 30px 90px rgba(0,0,0,0.95),0 0 50px rgba(37,99,235,0.25);overflow:hidden;position:relative;">
      
      <!-- Top FIFA EA SPORTS Broadcast Scorebug HUD -->
      <div style="display:flex;align-items:center;justify-content:space-between;padding:10px 24px;background:linear-gradient(180deg,#0a1526 0%,#040812 100%);border-bottom:2px solid #C5A059;color:#fff;box-shadow:0 4px 20px rgba(0,0,0,0.6);">
        
        <!-- P1 Team Badge & Stamina Bar -->
        <div style="display:flex;align-items:center;gap:12px;">
          <div style="display:flex;align-items:center;justify-content:center;width:34px;height:34px;border-radius:8px;background:linear-gradient(135deg,#2563eb,#1d4ed8);border:2px solid #60a5fa;box-shadow:0 0 10px rgba(37,99,235,0.5);font-weight:900;font-size:12px;color:#fff;">
            QNA
          </div>
          <div>
            <div id="soccerP1Name" style="font-size:15px;font-weight:900;color:#93c5fd;letter-spacing:0.5px;">P1: QNA Blue FC</div>
            <div style="display:flex;align-items:center;gap:6px;margin-top:2px;">
              <span style="font-size:9px;font-weight:800;color:#94a3b8;">STAMINA</span>
              <div style="width:80px;height:6px;background:rgba(255,255,255,0.15);border-radius:3px;overflow:hidden;">
                <div id="soccerP1Stamina" style="width:100%;height:100%;background:#38bdf8;transition:width 0.1s linear;"></div>
              </div>
            </div>
          </div>
        </div>

        <!-- Center Official Match Clock & Score -->
        <div style="display:flex;align-items:center;gap:16px;">
          <div style="display:flex;align-items:center;background:rgba(15,23,42,0.9);border:1.5px solid #C5A059;border-radius:12px;padding:4px 16px;box-shadow:0 0 15px rgba(197,160,89,0.3);">
            <span style="font-size:10px;font-weight:900;color:#C5A059;margin-right:12px;letter-spacing:1px;">EA SPORTS™</span>
            <div id="soccerScore" style="font-size:28px;font-weight:900;color:#facc15;letter-spacing:3px;font-family:monospace;">
              <span id="soccerP1Goals">0</span> : <span id="soccerP2Goals">0</span>
            </div>
          </div>
          <div style="text-align:center;background:rgba(0,0,0,0.5);padding:4px 12px;border-radius:8px;border:1px solid rgba(255,255,255,0.1);">
            <div style="font-size:9px;opacity:0.75;font-weight:800;color:#38bdf8;letter-spacing:1px;">MATCH CLOCK</div>
            <div id="soccerTimer" style="font-size:18px;font-weight:900;color:#fff;font-family:monospace;">90:00</div>
          </div>
        </div>

        <!-- P2 Team Badge & Stamina Bar -->
        <div style="display:flex;align-items:center;gap:12px;">
          <div style="text-align:right;">
            <div id="soccerP2Name" style="font-size:15px;font-weight:900;color:#fca5a5;letter-spacing:0.5px;">P2: QNA Maroon FC</div>
            <div style="display:flex;align-items:center;gap:6px;justify-content:flex-end;margin-top:2px;">
              <div style="width:80px;height:6px;background:rgba(255,255,255,0.15);border-radius:3px;overflow:hidden;">
                <div id="soccerP2Stamina" style="width:100%;height:100%;background:#f87171;transition:width 0.1s linear;"></div>
              </div>
              <span style="font-size:9px;font-weight:800;color:#94a3b8;">STAMINA</span>
            </div>
          </div>
          <div style="display:flex;align-items:center;justify-content:center;width:34px;height:34px;border-radius:8px;background:linear-gradient(135deg,#8A1538,#5a0e24);border:2px solid #f87171;box-shadow:0 0 10px rgba(138,21,56,0.5);font-weight:900;font-size:12px;color:#fff;">
            QAT
          </div>
          <button id="btnSoccerClose" type="button" title="Close Match (ESC)" style="margin-left:12px;background:#7A1F3D;border:1.5px solid #C5A059;color:#fff;border-radius:8px;padding:6px 14px;font-weight:900;font-size:12px;cursor:pointer;transition:transform 0.15s ease;">✕ EXIT (ESC)</button>
        </div>

      </div>

      <!-- FIFA Stadium Pitch Viewport -->
      <div style="flex:1;position:relative;background:#03140a;display:flex;align-items:center;justify-content:center;overflow:hidden;">
        <canvas id="qnaSoccerCanvas" style="display:block;width:100%;height:100%;"></canvas>
        
        <!-- HyperMotion Power Shot Charge Meter (On Screen Indicator) -->
        <div id="soccerPowerShotGauge" style="position:absolute;bottom:45px;left:50%;transform:translateX(-50%);display:none;align-items:center;gap:10px;background:rgba(0,0,0,0.85);padding:6px 16px;border-radius:20px;border:2px solid #ef4444;box-shadow:0 0 20px rgba(239,68,68,0.7);z-index:20;">
          <span style="font-size:11px;font-weight:900;color:#f87171;letter-spacing:1.5px;">⚡ POWER SHOT CHARGING</span>
          <div style="width:120px;height:10px;background:rgba(255,255,255,0.2);border-radius:5px;overflow:hidden;">
            <div id="soccerPowerShotFill" style="width:0%;height:100%;background:linear-gradient(90deg,#f59e0b,#ef4444);box-shadow:0 0 10px #ef4444;"></div>
          </div>
        </div>

        <!-- Broadcast GOAL Replay Banner -->
        <div id="soccerGoalBanner" style="position:absolute;top:26%;display:none;background:linear-gradient(90deg, transparent, #8A1538, #1e3a8a, transparent);padding:16px 80px;color:#fff;font-size:42px;font-weight:900;letter-spacing:6px;text-shadow:0 0 25px #facc15;border-top:2px solid #C5A059;border-bottom:2px solid #C5A059;pointer-events:none;z-index:25;text-align:center;">
          ⚽ GOOOOOAL! ⚽
        </div>

        <!-- Full Time Match Result Banner -->
        <div id="soccerStatusBanner" style="position:absolute;inset:0;display:none;flex-direction:column;align-items:center;justify-content:center;background:rgba(5,10,20,0.94);color:#fff;z-index:30;">
          <div style="font-size:14px;font-weight:900;letter-spacing:4px;color:#C5A059;margin-bottom:6px;">FIFA CHAMPIONS CUP</div>
          <h2 id="soccerStatusTitle" style="font-size:46px;font-weight:900;margin:0 0 10px;letter-spacing:2px;color:#facc15;text-shadow:0 0 25px rgba(250,204,21,0.5);">FULL TIME!</h2>
          <p id="soccerStatusSub" style="font-size:22px;color:#fff;margin:0 0 24px;font-weight:800;"></p>
          <button id="btnSoccerRematch" type="button" style="font-size:16px;font-weight:900;padding:12px 36px;border-radius:28px;background:linear-gradient(135deg,#0d7a46,#16a34a);color:#fff;border:2px solid #C5A059;cursor:pointer;box-shadow:0 10px 30px rgba(0,0,0,0.6);letter-spacing:1px;">🔄 PLAY REMATCH</button>
        </div>
      </div>

      <!-- FIFA Controls Bar -->
      <div style="padding:10px 24px;background:#081424;border-top:1.5px solid rgba(255,255,255,0.1);display:flex;justify-content:space-between;align-items:center;font-size:12px;color:rgba(255,255,255,0.85);">
        <div><strong>FIFA Controls:</strong> Move: <strong>A/D</strong> · Sprint: <strong>Shift</strong> · Jump: <strong>W/Space</strong> · Low Strike: <strong>J</strong> · Lob/Cross: <strong>K</strong> · Slide Tackle: <strong>S/▼</strong> · Power Shot: <strong>L/C</strong></div>
        <div style="display:flex;gap:6px;">
          <button id="btnTouchSocLeft" type="button" style="padding:6px 12px;background:rgba(255,255,255,0.15);color:#fff;border:none;border-radius:6px;font-weight:700;">◀</button>
          <button id="btnTouchSocRight" type="button" style="padding:6px 12px;background:rgba(255,255,255,0.15);color:#fff;border:none;border-radius:6px;font-weight:700;">▶</button>
          <button id="btnTouchSocSprint" type="button" style="padding:6px 12px;background:#0284c7;color:#fff;border:none;border-radius:6px;font-weight:900;">SPRINT 🏃</button>
          <button id="btnTouchSocJump" type="button" style="padding:6px 12px;background:#16a34a;color:#fff;border:none;border-radius:6px;font-weight:900;">HEADER ▲</button>
          <button id="btnTouchSocKick" type="button" style="padding:6px 14px;background:#eab308;color:#000;border:none;border-radius:6px;font-weight:900;">SHOOT (J)</button>
          <button id="btnTouchSocLob" type="button" style="padding:6px 14px;background:#ec4899;color:#fff;border:none;border-radius:6px;font-weight:900;">LOB (K)</button>
          <button id="btnTouchSocPower" type="button" style="padding:6px 14px;background:#ef4444;color:#fff;border:none;border-radius:6px;font-weight:900;">POWER ⚡ (L)</button>
        </div>
      </div>

    </div>
  `;

  document.body.appendChild(modal);
  return modal;
};
