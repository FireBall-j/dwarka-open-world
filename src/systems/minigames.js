// 6 playable Dwarka mini-games hosted in a clean modal overlay:
// Garba Rhythm, Kite Battle (Uttarayan), Beach Cricket Batting, Shankh Race, Fishing, Ancient Dwarka Dive.

export function openMiniGame(type, onReward) {
  const modal = document.getElementById('minigame-modal');
  const title = document.getElementById('mg-title');
  const body = document.getElementById('mg-content');
  if (!modal || !body) return;
  modal.classList.add('active');

  let cleanup = () => {};
  const closeBtn = document.getElementById('mg-close');
  const close = () => {
    cleanup();
    modal.classList.remove('active');
  };
  closeBtn.onclick = close;

  if (type === 'garba') {
    title.textContent = 'Garba Rhythm';
    let score = 0, beat = 0, active = true;
    body.innerHTML = `
      <div class="phone-row-col" style="text-align:center">
        <div>Tap CLAP right when the golden beat ring hits the center!</div>
        <div style="font-size:28px;font-weight:800;color:#f0ca82;margin:10px 0" id="gb-ring">○</div>
        <div>Score: <b id="gb-score">0</b> / 8</div>
        <button id="gb-tap" class="btn-primary" style="margin-top:8px">CLAP!</button>
      </div>`;
    const ring = body.querySelector('#gb-ring');
    const scEl = body.querySelector('#gb-score');
    const timer = setInterval(() => {
      beat = (beat + 1) % 4;
      ring.textContent = beat === 0 ? '◉' : (beat === 2 ? '◎' : '○');
      ring.style.color = beat === 0 ? '#f0ca82' : '#8a8275';
    }, 480);
    body.querySelector('#gb-tap').onclick = () => {
      if (!active) return;
      if (beat === 0 || beat === 3) {
        score++;
        scEl.textContent = score;
        if (score >= 8) {
          active = false;
          clearInterval(timer);
          onReward(60, 25, 'Garba champion! +60₹ +25 Punya');
          close();
        }
      }
    };
    cleanup = () => { active = false; clearInterval(timer); };
  } else if (type === 'kite') {
    title.textContent = 'Patang Kite Battle';
    let tension = 50, foe = 100, active = true;
    body.innerHTML = `
      <div class="phone-row-col" style="text-align:center">
        <div>Keep thread tension balanced and tug to cut the rival kite!</div>
        <div>Rival Kite: <b id="kt-foe">100%</b> · Tension: <b id="kt-ten">50%</b></div>
        <div style="display:flex;gap:8px;justify-content:center;margin-top:10px">
          <button id="kt-pull" class="btn-primary btn-sm">Kheench! (Pull)</button>
          <button id="kt-loose" class="btn-secondary btn-sm">Dheel (Ease)</button>
        </div>
      </div>`;
    const fEl = body.querySelector('#kt-foe'), tEl = body.querySelector('#kt-ten');
    const update = () => { fEl.textContent = `${foe}%`; tEl.textContent = `${tension}%`; };
    body.querySelector('#kt-pull').onclick = () => {
      if (!active) return;
      foe = Math.max(0, foe - 16);
      tension = Math.min(100, tension + 12);
      if (foe <= 0) { active = false; onReward(55, 15, 'Kaypo Chhe! +55₹ +15 Punya'); close(); }
      else if (tension >= 100) { active = false; onReward(10, 5, 'Your string snapped! +10₹ consolation'); close(); }
      update();
    };
    body.querySelector('#kt-loose').onclick = () => { tension = Math.max(20, tension - 18); update(); };
    cleanup = () => { active = false; };
  } else if (type === 'cricket') {
    title.textContent = 'Dwarka Beach Cricket';
    let runs = 0, balls = 6;
    body.innerHTML = `
      <div class="phone-row-col" style="text-align:center">
        <div>6-ball over on Dwarka Beach! Swing for a Six!</div>
        <div style="font-size:20px;color:#f0ca82" id="ck-msg">Ready...</div>
        <div>Runs: <b id="ck-runs">0</b> · Balls left: <b id="ck-balls">6</b></div>
        <button id="ck-hit" class="btn-primary" style="margin-top:8px">SWING BAT</button>
      </div>`;
    body.querySelector('#ck-hit').onclick = () => {
      if (balls <= 0) return;
      balls--;
      const outcomes = [0, 1, 2, 4, 6, 4];
      const r = outcomes[Math.floor(Math.random() * outcomes.length)];
      runs += r;
      body.querySelector('#ck-msg').textContent = r === 6 ? 'MASSIVE SIX!' : (r === 4 ? 'FOUR!' : `${r} run(s)`);
      body.querySelector('#ck-runs').textContent = runs;
      body.querySelector('#ck-balls').textContent = balls;
      if (balls === 0) {
        onReward(runs * 4, 10, `Beach Cricket: ${runs} runs! +${runs * 4}₹`);
        setTimeout(close, 900);
      }
    };
  } else if (type === 'fishing') {
    title.textContent = 'Gomti & Sea Fishing';
    let biting = false, active = true;
    body.innerHTML = `
      <div class="phone-row-col" style="text-align:center">
        <div id="fs-status" style="font-size:16px;margin:8px 0">Waiting for a bite in the Arabian Sea...</div>
        <button id="fs-reel" class="btn-primary">REEL IN</button>
      </div>`;
    const st = body.querySelector('#fs-status');
    const t = setTimeout(() => {
      if (!active) return;
      biting = true;
      st.textContent = 'BITE! PULL NOW!';
      st.style.color = '#f0ca82';
    }, 1500 + Math.random() * 1800);
    body.querySelector('#fs-reel').onclick = () => {
      if (!active) return;
      active = false;
      clearTimeout(t);
      if (biting) onReward(48, 12, 'Fresh Pomfret catch! +48₹ +12 Punya');
      else onReward(5, 0, 'Pulled too early!');
      close();
    };
    cleanup = () => { active = false; clearTimeout(t); };
  } else if (type === 'shankh_race') {
    title.textContent = 'Shankh Coastal Race';
    let prog = 0;
    body.innerHTML = `
      <div class="phone-row-col" style="text-align:center">
        <div>Tap FAST to sprint to the conch finish line!</div>
        <div style="height:12px;background:#333;border-radius:6px;overflow:hidden;margin:8px 0"><div id="sr-bar" style="height:100%;width:0%;background:#d8ae6a"></div></div>
        <button id="sr-go" class="btn-primary">SPRINT!</button>
      </div>`;
    body.querySelector('#sr-go').onclick = () => {
      prog = Math.min(100, prog + 10);
      body.querySelector('#sr-bar').style.width = prog + '%';
      if (prog >= 100) { onReward(70, 20, 'Won Shankh Race! +70₹ +20 Punya'); close(); }
    };
  } else if (type === 'dive') {
    title.textContent = 'Ancient Dwarka Treasure Dive';
    let found = 0;
    body.innerHTML = `
      <div class="phone-row-col" style="text-align:center">
        <div>Tap the golden relics glowing among submerged Dwarka stone pillars!</div>
        <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin:10px 0" id="dv-grid">
          <button class="phone-btn alt">Ruins</button>
          <button class="phone-btn">Coin</button>
          <button class="phone-btn alt">Coral</button>
          <button class="phone-btn">Relic</button>
          <button class="phone-btn">Mudra</button>
        </div>
        <div>Found: <b id="dv-f">0</b> / 3</div>
      </div>`;
    body.querySelectorAll('#dv-grid button').forEach((btn) => {
      btn.onclick = () => {
        if (btn.disabled) return;
        btn.disabled = true;
        if (btn.textContent === 'Coin' || btn.textContent === 'Relic' || btn.textContent === 'Mudra') {
          found++;
          btn.textContent = '✓ ' + btn.textContent;
          body.querySelector('#dv-f').textContent = found;
          if (found >= 3) { onReward(110, 45, 'Ancient Dwarka treasures recovered! +110₹ +45 Punya'); close(); }
        } else {
          btn.textContent = 'Sand';
        }
      };
    });
  }
}
