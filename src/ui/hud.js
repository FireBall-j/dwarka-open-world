import { POIS, VEHICLE_COLORS } from '../config.js';
import { STORY_CHAPTERS, MISSIONS, JOBS } from '../systems/state.js';
import { NAMED_FRIENDS } from '../entities/npcs.js';
import { openMiniGame } from '../systems/minigames.js';

// Smartphone UI ("DWARKA OS") with all 15 requested apps + Mod Menu (no weapon mods!)
// + Shop modal + Photo Mode + Gujarati Dialogue/HAAN-NA UI

export function createUIController(ctx) {
  const { state, playerApi, vehiclesApi, gps, audio, festivals, temple, toast, saveNow, updateHUD, openDialogue } = ctx;

  const phoneModal = document.getElementById('phone-modal');
  const phoneBody = document.getElementById('phone-body');
  const phoneClose = document.getElementById('phone-close');
  const shopModal = document.getElementById('shop-modal');
  const photoOverlay = document.getElementById('photo-overlay');

  function openPhone(app = 'home') {
    phoneModal.classList.add('active');
    renderApp(app);
  }
  function closePhone() {
    phoneModal.classList.remove('active');
  }
  phoneClose.onclick = closePhone;

  function renderApp(app) {
    document.getElementById('phone-time').textContent = formatTime(state.timeOfDay);
    if (app === 'home') {
      const apps = [
        ['mod', '⚡', 'Mod Menu'],
        ['map', '🗺', 'Map / GPS'],
        ['passport', '📕', 'Passport'],
        ['story', '📜', 'Yatra Story'],
        ['missions', '❗', 'Missions'],
        ['jobs', '💼', 'Kaam-Kaaj'],
        ['friends', '👥', 'Dosto'],
        ['call', '🛺', 'Call Ride'],
        ['messages', '💬', 'Messages'],
        ['weather', '🌤', 'Time/Sky'],
        ['festival', '🪔', 'Tyohar'],
        ['games', '🎯', 'Mini-Games'],
        ['music', '🎵', 'Audio'],
        ['photo', '📷', 'Photo Mode'],
        ['settings', '⚙', 'Settings'],
      ];
      phoneBody.innerHTML = `<div class="app-grid">${apps.map(([id, ic, nm]) =>
        `<button class="app-tile" data-app="${id}"><span class="app-icon">${ic}</span>${nm}</button>`
      ).join('')}</div>
      <div class="phone-row-col" style="margin-top:8px">
        <div class="phone-sub">Yatri: ${state.name} · ₹${state.coins} · ${state.punya} Punya</div>
        <button class="phone-btn alt" id="ph-daily">Claim Daily Blessing (+50₹)</button>
      </div>`;
      phoneBody.querySelectorAll('.app-tile').forEach(b => b.onclick = () => renderApp(b.dataset.app));
      phoneBody.querySelector('#ph-daily').onclick = () => {
        const today = new Date().toISOString().slice(0, 10);
        if (state.lastDaily === today) { toast('Already claimed today!'); return; }
        state.lastDaily = today;
        state.coins += 50; state.punya += 15;
        audio.playCoin(); saveNow(); updateHUD();
        toast('Daily blessing: +50₹ +15 Punya!');
      };
      return;
    }

    const back = `<button class="phone-btn alt" id="ph-back" style="align-self:flex-start;margin-bottom:4px">← Apps</button>`;
    const bindBack = () => { const b = phoneBody.querySelector('#ph-back'); if (b) b.onclick = () => renderApp('home'); };

    if (app === 'mod') {
      const p = playerApi.player;
      phoneBody.innerHTML = `${back}
        <div class="phone-row"><span>Fly Mode (Space/Shift)</span><button class="phone-btn ${p.mods.fly ? '' : 'alt'}" id="m-fly">${p.mods.fly ? 'ON' : 'OFF'}</button></div>
        <div class="phone-row"><span>Ghost / No-Clip</span><button class="phone-btn ${p.mods.ghost ? '' : 'alt'}" id="m-ghost">${p.mods.ghost ? 'ON' : 'OFF'}</button></div>
        <div class="phone-row"><span>Super Jump</span><button class="phone-btn ${p.mods.superJump ? '' : 'alt'}" id="m-jump">${p.mods.superJump ? 'ON' : 'OFF'}</button></div>
        <div class="phone-row"><span>Unlimited Energy/Fuel</span><button class="phone-btn ${p.mods.unlimitedEnergy ? '' : 'alt'}" id="m-en">${p.mods.unlimitedEnergy ? 'ON' : 'OFF'}</button></div>
        <div class="phone-row-col"><span>Speed Multiplier: <b>${p.mods.speedMult}x</b></span><input id="m-spd" type="range" min="1" max="5" step="1" value="${p.mods.speedMult}" class="phone-range" /></div>
        <div class="phone-row"><span>Currency &amp; Punya</span><div style="display:flex;gap:4px"><button class="phone-btn" id="m-coin">+500₹</button><button class="phone-btn" id="m-punya">+100 P</button></div></div>
        <div class="phone-row"><span>Unlock All POIs</span><button class="phone-btn" id="m-unlock">Unlock 18</button></div>
        <div class="phone-row-col"><span>Spawn Vehicle</span><div style="display:flex;flex-wrap:wrap;gap:4px">
          <button class="phone-btn alt" data-sp="rickshaw">Rickshaw</button>
          <button class="phone-btn alt" data-sp="car">Car</button>
          <button class="phone-btn alt" data-sp="scooter">Scooter</button>
          <button class="phone-btn alt" data-sp="bus">Bus</button>
          <button class="phone-btn alt" data-sp="boat">Boat</button>
        </div></div>
        <div class="phone-row"><span>Paint / Turbo Active Veh</span><div style="display:flex;gap:4px"><button class="phone-btn alt" id="m-col">Color</button><button class="phone-btn alt" id="m-turbo">Turbo</button></div></div>
        <div class="phone-row"><span>Celebration FX</span><div style="display:flex;gap:4px"><button class="phone-btn" id="m-fw">Fireworks</button><button class="phone-btn" id="m-conf">Marigold</button></div></div>
        <div class="phone-row"><span>Quick Teleport</span><div style="display:flex;gap:4px"><button class="phone-btn alt" id="tp-t">Temple</button><button class="phone-btn alt" id="tp-l">Lighthouse</button><button class="phone-btn alt" id="tp-b">Bet</button></div></div>
        <button class="phone-btn danger" id="m-reset">Reset Mods</button>`;
      bindBack();
      const markMod = () => { state.modUsed = true; updateHUD(); };
      phoneBody.querySelector('#m-fly').onclick = () => { p.mods.fly = !p.mods.fly; markMod(); renderApp('mod'); };
      phoneBody.querySelector('#m-ghost').onclick = () => { p.mods.ghost = !p.mods.ghost; markMod(); renderApp('mod'); };
      phoneBody.querySelector('#m-jump').onclick = () => { p.mods.superJump = !p.mods.superJump; markMod(); renderApp('mod'); };
      phoneBody.querySelector('#m-en').onclick = () => { p.mods.unlimitedEnergy = !p.mods.unlimitedEnergy; markMod(); renderApp('mod'); };
      phoneBody.querySelector('#m-spd').oninput = (e) => { p.mods.speedMult = Number(e.target.value); markMod(); renderApp('mod'); };
      phoneBody.querySelector('#m-coin').onclick = () => { state.coins += 500; markMod(); audio.playCoin(); saveNow(); toast('+500₹ added'); };
      phoneBody.querySelector('#m-punya').onclick = () => { state.punya += 100; markMod(); audio.playQuest(); saveNow(); toast('+100 Punya added'); };
      phoneBody.querySelector('#m-unlock').onclick = () => { state.discoveredPois = POIS.map(x => x.id); markMod(); saveNow(); toast('All 18 POIs unlocked!'); };
      phoneBody.querySelectorAll('[data-sp]').forEach(b => b.onclick = () => {
        const px = p.pos.x + Math.sin(p.yaw) * 4.5, pz = p.pos.z + Math.cos(p.yaw) * 4.5;
        vehiclesApi.spawnVehicleAt(b.dataset.sp, px, pz, p.yaw);
        markMod(); closePhone(); toast(`Spawned ${b.dataset.sp}!`);
      });
      phoneBody.querySelector('#m-col').onclick = () => {
        if (p.vehicle && p.vehicle.bodyMat) p.vehicle.bodyMat.color.set(VEHICLE_COLORS[Math.floor(Math.random() * VEHICLE_COLORS.length)]);
        else toast('Enter a vehicle first');
      };
      phoneBody.querySelector('#m-turbo').onclick = () => {
        if (p.vehicle) { p.vehicle.turbo = !p.vehicle.turbo; markMod(); toast(`Turbo ${p.vehicle.turbo ? 'ON' : 'OFF'}`); }
        else toast('Enter a vehicle first');
      };
      phoneBody.querySelector('#m-fw').onclick = () => { festivals.launchFirework(p.pos); markMod(); closePhone(); };
      phoneBody.querySelector('#m-conf').onclick = () => { temple.triggerPetals(p.pos); markMod(); closePhone(); };
      phoneBody.querySelector('#tp-t').onclick = () => { playerApi.teleport(0, 14); markMod(); closePhone(); };
      phoneBody.querySelector('#tp-l').onclick = () => { playerApi.teleport(-126, -142); markMod(); closePhone(); };
      phoneBody.querySelector('#tp-b').onclick = () => { playerApi.teleport(-342, -338); markMod(); closePhone(); };
      phoneBody.querySelector('#m-reset').onclick = () => {
        if (!confirm('Reset all active mods?')) return;
        p.mods = { fly: false, speedMult: 1, superJump: false, ghost: false, unlimitedEnergy: false };
        state.modUsed = false; updateHUD(); renderApp('mod');
      };
    } else if (app === 'map') {
      phoneBody.innerHTML = `${back}` + POIS.map(poi => {
        const found = state.discoveredPois.includes(poi.id);
        return `<div class="phone-row">
          <div><b>${poi.name}</b><div class="phone-sub">${poi.gu} · ${found ? 'Discovered' : 'Undiscovered'}</div></div>
          <div style="display:flex;gap:4px">
            <button class="phone-btn alt" data-gps="${poi.id}">GPS</button>
            ${found ? `<button class="phone-btn" data-tp="${poi.id}">Go</button>` : ''}
          </div>
        </div>`;
      }).join('');
      bindBack();
      phoneBody.querySelectorAll('[data-gps]').forEach(b => b.onclick = () => {
        const poi = gps.setTarget(b.dataset.gps);
        toast(`GPS route set to ${poi.name}`); closePhone();
      });
      phoneBody.querySelectorAll('[data-tp]').forEach(b => b.onclick = () => {
        const poi = POIS.find(x => x.id === b.dataset.tp);
        if (poi) { playerApi.teleport(poi.x + 6, poi.z + 10); closePhone(); toast(`Fast-traveled to ${poi.name}`); }
      });
    } else if (app === 'passport') {
      phoneBody.innerHTML = `${back}
        <div class="phone-row-col"><b>Yatra Passport · ${state.name}</b>
        <div class="phone-sub">POIs: ${state.discoveredPois.length}/18 · Shankhs: ${state.collectedShankhs.length}/24 · Achievements: ${state.achievements.length}</div></div>` +
        POIS.map(p => `<div class="phone-row"><span>${p.name}</span><span style="color:${state.discoveredPois.includes(p.id) ? '#f0ca82' : '#666'}">${state.discoveredPois.includes(p.id) ? 'STAMPED' : '—'}</span></div>`).join('');
      bindBack();
    } else if (app === 'story') {
      phoneBody.innerHTML = `${back}` + STORY_CHAPTERS.map((c, i) => `
        <div class="phone-row">
          <div><b>${c.title}</b><div class="phone-sub">${c.desc}</div></div>
          <span style="color:${i < state.storyIndex ? '#6a9a76' : (i === state.storyIndex ? '#f0ca82' : '#666')}">${i < state.storyIndex ? 'DONE' : (i === state.storyIndex ? 'ACTIVE' : 'LOCK')}</span>
        </div>`).join('');
      bindBack();
    } else if (app === 'missions') {
      phoneBody.innerHTML = `${back}` + MISSIONS.map(m => {
        const done = state.completedMissions.includes(m.id);
        return `<div class="phone-row">
          <div><b>${m.title}</b><div class="phone-sub">${m.desc} (+${m.coins}₹, +${m.punya}P)</div></div>
          ${done ? '<span style="color:#6a9a76">DONE</span>' : `<button class="phone-btn" data-mgps="${m.targetPoi}">Track</button>`}
        </div>`;
      }).join('');
      bindBack();
      phoneBody.querySelectorAll('[data-mgps]').forEach(b => b.onclick = () => {
        gps.setTarget(b.dataset.mgps); closePhone(); toast('Mission waypoint set on GPS!');
      });
    } else if (app === 'jobs') {
      phoneBody.innerHTML = `${back}` + JOBS.map(j => `
        <div class="phone-row">
          <div><b>${j.title}</b><div class="phone-sub">${j.desc}</div></div>
          <button class="phone-btn" data-job="${j.id}">Start</button>
        </div>`).join('');
      bindBack();
      phoneBody.querySelectorAll('[data-job]').forEach(b => b.onclick = () => {
        const j = JOBS.find(x => x.id === b.dataset.job);
        state.coins += j.coins; state.punya += j.punya;
        audio.playCoin(); saveNow(); updateHUD(); closePhone();
        toast(`${j.title} complete! +${j.coins}₹ +${j.punya} Punya`);
      });
    } else if (app === 'friends') {
      phoneBody.innerHTML = `${back}` + NAMED_FRIENDS.map(f => {
        const lvl = state.friendships[f.id] || 0;
        return `<div class="phone-row">
          <div><b>${f.name}</b> (${f.role})<div class="phone-sub">Family: ${f.family} · Bond: ${lvl}/100</div></div>
          <button class="phone-btn" data-gift="${f.id}">Gift 20₹</button>
        </div>`;
      }).join('');
      bindBack();
      phoneBody.querySelectorAll('[data-gift]').forEach(b => b.onclick = () => {
        if (state.coins < 20) { toast('Need 20₹ for gift'); return; }
        state.coins -= 20; state.punya += 8;
        state.friendships[b.dataset.gift] = Math.min(100, (state.friendships[b.dataset.gift] || 0) + 15);
        audio.playCoin(); saveNow(); renderApp('friends'); toast('Jay Dwarkadhish! Gift shared (+15 Bond)');
      });
    } else if (app === 'call') {
      phoneBody.innerHTML = `${back}
        <div class="phone-row"><span>Summon Auto Rickshaw</span><button class="phone-btn" data-call="rickshaw">Call</button></div>
        <div class="phone-row"><span>Summon Sedan Car</span><button class="phone-btn" data-call="car">Call</button></div>
        <div class="phone-row"><span>Summon Scooter</span><button class="phone-btn" data-call="scooter">Call</button></div>
        <div class="phone-row"><span>Summon GSRTC Bus</span><button class="phone-btn" data-call="bus">Call</button></div>
        <div class="phone-row"><span>Gomti Boat Pick-up</span><button class="phone-btn" id="call-boat">Go to Boat</button></div>`;
      bindBack();
      phoneBody.querySelectorAll('[data-call]').forEach(b => b.onclick = () => {
        const p = playerApi.player;
        vehiclesApi.spawnVehicleAt(b.dataset.call, p.pos.x + 3.8, p.pos.z + 2.5, p.yaw);
        closePhone(); toast(`Your ${b.dataset.call} arrived nearby!`);
      });
      phoneBody.querySelector('#call-boat').onclick = () => { playerApi.teleport(-18, 52); closePhone(); toast('At Gomti Ghat boats!'); };
    } else if (app === 'messages') {
      phoneBody.innerHTML = `${back}
        <div class="phone-row-col"><b>Pandit Rameshji</b><div class="phone-sub">Jay Dwarkadhish! Sanje 7 vage aarti ma jarur aavjo.</div></div>
        <div class="phone-row-col"><b>Maheshbhai Boatman</b><div class="phone-sub">Jay Dwarkadhish! Samudra shant che, boat safar mate aavjo.</div></div>
        <div class="phone-row-col"><b>Sureshbhai Driver</b><div class="phone-sub">Jay Dwarkadhish! Sudarshan Setu par thi Bet Dwarka bahu sundar lage che!</div></div>`;
      bindBack();
    } else if (app === 'weather') {
      phoneBody.innerHTML = `${back}
        <div class="phone-row-col"><span>Time of Day: <b>${formatTime(state.timeOfDay)}</b></span><input id="w-time" type="range" min="0" max="24" step="0.25" value="${state.timeOfDay}" class="phone-range" /></div>
        <div class="phone-row"><span>Presets</span><div style="display:flex;gap:4px">
          <button class="phone-btn alt" data-t="6.5">Dawn</button>
          <button class="phone-btn alt" data-t="12.5">Noon</button>
          <button class="phone-btn alt" data-t="17.8">Sunset</button>
          <button class="phone-btn alt" data-t="21.5">Night</button>
        </div></div>
        <div class="phone-row"><span>Weather</span><div style="display:flex;gap:4px">
          <button class="phone-btn ${state.weather === 'clear' ? '' : 'alt'}" data-w="clear">Clear</button>
          <button class="phone-btn ${state.weather === 'rain' ? '' : 'alt'}" data-w="rain">Rain</button>
          <button class="phone-btn ${state.weather === 'fog' ? '' : 'alt'}" data-w="fog">Fog</button>
        </div></div>`;
      bindBack();
      phoneBody.querySelector('#w-time').oninput = (e) => { state.timeOfDay = Number(e.target.value); updateHUD(); };
      phoneBody.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { state.timeOfDay = Number(b.dataset.t); renderApp('weather'); });
      phoneBody.querySelectorAll('[data-w]').forEach(b => b.onclick = () => { state.weather = b.dataset.w; renderApp('weather'); });
    } else if (app === 'festival') {
      phoneBody.innerHTML = `${back}
        <div class="phone-row"><span>Normal Day</span><button class="phone-btn ${state.festival === 'none' ? '' : 'alt'}" data-f="none">Select</button></div>
        <div class="phone-row"><span>Janmashtami (Matki Phod)</span><button class="phone-btn ${state.festival === 'janmashtami' ? '' : 'alt'}" data-f="janmashtami">Celebrate</button></div>
        <div class="phone-row"><span>Diwali (Rangoli + Fireworks)</span><button class="phone-btn ${state.festival === 'diwali' ? '' : 'alt'}" data-f="diwali">Celebrate</button></div>`;
      bindBack();
      phoneBody.querySelectorAll('[data-f]').forEach(b => b.onclick = () => {
        state.festival = b.dataset.f;
        if (state.festival === 'diwali') festivals.launchFirework(playerApi.player.pos);
        if (state.festival === 'janmashtami') temple.triggerPetals(playerApi.player.pos);
        saveNow(); renderApp('festival'); toast(`Festival mode: ${state.festival}`);
      });
    } else if (app === 'games') {
      phoneBody.innerHTML = `${back}
        <div class="phone-row"><span>Garba Rhythm</span><button class="phone-btn" data-g="garba">Play</button></div>
        <div class="phone-row"><span>Patang Kite Battle</span><button class="phone-btn" data-g="kite">Play</button></div>
        <div class="phone-row"><span>Beach Cricket</span><button class="phone-btn" data-g="cricket">Play</button></div>
        <div class="phone-row"><span>Gomti Fishing</span><button class="phone-btn" data-g="fishing">Play</button></div>
        <div class="phone-row"><span>Shankh Race</span><button class="phone-btn" data-g="shankh_race">Play</button></div>
        <div class="phone-row"><span>Underwater Dwarka Dive</span><button class="phone-btn" data-g="dive">Play</button></div>`;
      bindBack();
      phoneBody.querySelectorAll('[data-g]').forEach(b => b.onclick = () => {
        closePhone();
        openMiniGame(b.dataset.g, (coins, punya, msg) => {
          state.coins += coins; state.punya += punya;
          audio.playQuest(); saveNow(); updateHUD(); toast(msg);
        });
      });
    } else if (app === 'music') {
      const pr = audio.prefs;
      phoneBody.innerHTML = `${back}
        <div class="phone-row-col"><span>Master</span><input data-a="master" type="range" min="0" max="1" step="0.05" value="${pr.master}" class="phone-range" /></div>
        <div class="phone-row-col"><span>Music (Bansuri + Tabla)</span><input data-a="music" type="range" min="0" max="1" step="0.05" value="${pr.music}" class="phone-range" /></div>
        <div class="phone-row-col"><span>Ambience (Sea/Wind)</span><input data-a="ambience" type="range" min="0" max="1" step="0.05" value="${pr.ambience}" class="phone-range" /></div>
        <div class="phone-row-col"><span>Gujarati Voice</span><input data-a="voice" type="range" min="0" max="1" step="0.05" value="${pr.voice}" class="phone-range" /></div>
        <div class="phone-row-col"><span>SFX (Bells/Horn/Steps)</span><input data-a="sfx" type="range" min="0" max="1" step="0.05" value="${pr.sfx}" class="phone-range" /></div>
        <button class="phone-btn alt" id="a-mute">${pr.muted ? 'Unmute All' : 'Mute All'}</button>`;
      bindBack();
      phoneBody.querySelectorAll('[data-a]').forEach(inp => inp.oninput = (e) => {
        pr[inp.dataset.a] = Number(e.target.value); audio.savePrefs();
      });
      phoneBody.querySelector('#a-mute').onclick = () => { pr.muted = !pr.muted; audio.savePrefs(); renderApp('music'); };
    } else if (app === 'photo') {
      closePhone(); openPhotoMode();
    } else if (app === 'settings') {
      phoneBody.innerHTML = `${back}
        <div class="phone-row"><span>Graphics Tier</span><select id="s-q" class="photo-sel"><option value="high">High</option><option value="med">Medium</option><option value="low">Low</option></select></div>
        <div class="phone-row"><span>Save Game Now</span><button class="phone-btn" id="s-save">Save</button></div>
        <div class="phone-row-col"><b>Credits &amp; Licences</b><div class="phone-sub">All 12 PBR texture sets (Diffuse/Normal/Roughness) from Poly Haven under CC0 1.0 Public Domain. Three.js (MIT). Zero paid/copyrighted assets.</div></div>`;
      bindBack();
      const sq = phoneBody.querySelector('#s-q'); sq.value = state.quality;
      sq.onchange = () => { state.quality = sq.value; saveNow(); toast(`Quality: ${state.quality} (applies immediately)`); };
      phoneBody.querySelector('#s-save').onclick = () => { saveNow(); toast('Game saved!'); };
    }
    void openDialogue;
  }

  // Shop Modal
  function openShop(shop) {
    document.getElementById('shop-title').textContent = shop.name;
    const list = document.getElementById('shop-items');
    list.innerHTML = shop.items.map(it => `
      <div class="phone-row">
        <div><b>${it.name}</b><div class="phone-sub">+${it.punya} Punya</div></div>
        <button class="phone-btn" data-buy="${it.id}">Buy ₹${it.price}</button>
      </div>`).join('');
    shopModal.classList.add('active');
    document.getElementById('shop-close').onclick = () => shopModal.classList.remove('active');
    list.querySelectorAll('[data-buy]').forEach(b => b.onclick = () => {
      const it = shop.items.find(x => x.id === b.dataset.buy);
      if (state.coins < it.price) { toast('Not enough coins!'); return; }
      state.coins -= it.price; state.punya += it.punya;
      state.inventory.push(it.name);
      audio.playCoin(); saveNow(); updateHUD();
      toast(`Bought ${it.name}! +${it.punya} Punya`);
    });
  }

  // Photo Mode
  function openPhotoMode() {
    photoOverlay.style.display = 'flex';
    const canvas = document.getElementById('game-canvas');
    const filter = document.getElementById('photo-filter');
    const border = document.getElementById('photo-border');
    const frame = document.getElementById('photo-frame');
    const cap = document.getElementById('photo-caption');
    filter.onchange = () => { canvas.style.filter = filter.value; };
    border.onchange = () => {
      frame.className = border.value;
      cap.textContent = border.value === 'pf-none' ? '' : 'JAY DWARKADHISH · DWARKA, GUJARAT';
    };
    document.getElementById('photo-snap').onclick = () => {
      audio.playShutter();
      toast('Postcard saved! +15 Punya');
      state.punya += 15; saveNow(); updateHUD();
    };
    document.getElementById('photo-exit').onclick = () => {
      photoOverlay.style.display = 'none';
      canvas.style.filter = 'none';
    };
  }

  return { openPhone, closePhone, openShop, openPhotoMode, isPhoneOpen: () => phoneModal.classList.contains('active') };
}

export function formatTime(h) {
  const hr = Math.floor(((h % 24) + 24) % 24);
  const mn = Math.floor((h - Math.floor(h)) * 60);
  return `${String(hr).padStart(2, '0')}:${String(mn).padStart(2, '0')}`;
}
