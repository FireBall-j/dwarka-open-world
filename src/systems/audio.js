// Procedural Web Audio soundscape for Dwarka Open World
// Starts strictly after user tap. Sliders persisted in localStorage.
// Includes: tanpura drone + bansuri flute + tabla pulse, sea surf, temple bell,
// footsteps by surface, vehicle engine, horns, coin/quest chimes, shutter, crickets.

const AUDIO_KEY = 'dwarka_audio_prefs_v1';

export function createAudioSystem() {
  let ctx = null;
  let started = false;
  let musicTimer = null;
  let surfGain = null;
  let engineOsc = null;
  let engineGain = null;
  let masterGain = null;

  const prefs = Object.assign({
    master: 0.75,
    music: 0.45,
    ambience: 0.55,
    voice: 0.85,
    sfx: 0.75,
    muted: false,
  }, (() => {
    try { return JSON.parse(localStorage.getItem(AUDIO_KEY) || '{}'); } catch { return {}; }
  })());

  function savePrefs() {
    try { localStorage.setItem(AUDIO_KEY, JSON.stringify(prefs)); } catch {}
    if (masterGain && ctx) {
      masterGain.gain.setTargetAtTime(prefs.muted ? 0 : prefs.master, ctx.currentTime, 0.08);
    }
    if (surfGain && ctx) {
      surfGain.gain.setTargetAtTime(prefs.ambience * 0.14, ctx.currentTime, 0.1);
    }
  }

  function start() {
    if (started) {
      if (ctx && ctx.state === 'suspended') ctx.resume();
      return;
    }
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      ctx = new AC();
      masterGain = ctx.createGain();
      masterGain.gain.value = prefs.muted ? 0 : prefs.master;
      masterGain.connect(ctx.destination);

      // Gentle Arabian Sea surf (filtered pink-ish noise)
      const buf = ctx.createBuffer(1, ctx.sampleRate * 3, ctx.sampleRate);
      const data = buf.getChannelData(0);
      let b0 = 0, b1 = 0;
      for (let i = 0; i < data.length; i++) {
        const w = Math.random() * 2 - 1;
        b0 = 0.99 * b0 + w * 0.04;
        b1 = 0.96 * b1 + w * 0.08;
        data[i] = (b0 + b1) * 1.4;
      }
      const surf = ctx.createBufferSource();
      surf.buffer = buf;
      surf.loop = true;
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 340;
      surfGain = ctx.createGain();
      surfGain.gain.value = prefs.ambience * 0.12;
      surf.connect(lp); lp.connect(surfGain); surfGain.connect(masterGain);
      surf.start();

      // Subtle Tanpura drone (Sa-Pa: C3 + G3)
      for (const freq of [130.81, 196.0]) {
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        o.type = 'triangle';
        o.frequency.value = freq;
        g.gain.value = 0.014 * prefs.music;
        o.connect(g); g.connect(masterGain);
        o.start();
      }

      // Vehicle engine synth (silent until driving)
      engineOsc = ctx.createOscillator();
      engineOsc.type = 'sawtooth';
      engineOsc.frequency.value = 55;
      const elp = ctx.createBiquadFilter();
      elp.type = 'lowpass';
      elp.frequency.value = 260;
      engineGain = ctx.createGain();
      engineGain.gain.value = 0;
      engineOsc.connect(elp); elp.connect(engineGain); engineGain.connect(masterGain);
      engineOsc.start();

      // Gentle Bansuri flute + soft tabla pulse in Raag Yaman/Bhairavi style
      const scale = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 493.88, 392.0];
      let step = 0;
      musicTimer = setInterval(() => {
        if (!ctx || prefs.muted || prefs.music < 0.05) return;
        const now = ctx.currentTime;
        // Soft bansuri note every other beat
        if (Math.random() > 0.3) {
          const note = scale[Math.floor(Math.random() * scale.length)];
          const o = ctx.createOscillator();
          const g = ctx.createGain();
          o.type = 'sine';
          o.frequency.setValueAtTime(note, now);
          g.gain.setValueAtTime(0.0001, now);
          g.gain.linearRampToValueAtTime(0.032 * prefs.music, now + 0.18);
          g.gain.exponentialRampToValueAtTime(0.0001, now + 1.05);
          o.connect(g); g.connect(masterGain);
          o.start(now); o.stop(now + 1.1);
        }
        // Subtle tabla pulse
        if (step % 2 === 0) {
          const t = ctx.createOscillator();
          const tg = ctx.createGain();
          t.type = 'sine';
          t.frequency.setValueAtTime(step % 4 === 0 ? 105 : 155, now);
          t.frequency.exponentialRampToValueAtTime(58, now + 0.14);
          tg.gain.setValueAtTime(0.03 * prefs.music, now);
          tg.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);
          t.connect(tg); tg.connect(masterGain);
          t.start(now); t.stop(now + 0.2);
        }
        step++;
      }, 650);

      started = true;
    } catch {
      // Audio unavailable in headless environments
    }
  }

  function playTone(freq, dur, type = 'sine', vol = 0.12) {
    if (!ctx || prefs.muted) return;
    const now = ctx.currentTime;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(freq, now);
    g.gain.setValueAtTime(vol * prefs.sfx, now);
    g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    o.connect(g); g.connect(masterGain);
    o.start(now); o.stop(now + dur + 0.02);
  }

  function playTempleBell() {
    playTone(587.3, 1.8, 'sine', 0.18);
    playTone(1174.6, 1.1, 'sine', 0.09);
    playTone(1762, 0.7, 'triangle', 0.05);
  }

  function playCoin() {
    playTone(880, 0.16, 'triangle', 0.12);
    setTimeout(() => playTone(1318, 0.26, 'sine', 0.1), 70);
  }

  function playQuest() {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
      setTimeout(() => playTone(f, 0.35, 'triangle', 0.1), i * 85);
    });
  }

  function playHorn(isCycle = false) {
    if (isCycle) {
      playTone(1480, 0.2, 'sine', 0.12);
      setTimeout(() => playTone(1480, 0.25, 'sine', 0.1), 120);
    } else {
      playTone(410, 0.28, 'sawtooth', 0.08);
      playTone(515, 0.28, 'sawtooth', 0.07);
    }
  }

  function playShutter() {
    playTone(900, 0.06, 'square', 0.06);
  }

  function playFootstep(surface = 'asphalt') {
    const f = surface === 'marble' ? 280 : (surface === 'sand' ? 120 : 190);
    playTone(f + Math.random() * 40, 0.05, 'triangle', 0.032);
  }

  function updateEngine(ratio) {
    if (!engineOsc || !engineGain || !ctx) return;
    engineOsc.frequency.setTargetAtTime(58 + ratio * 115, ctx.currentTime, 0.08);
    engineGain.gain.setTargetAtTime(Math.min(0.06, ratio * 0.06) * prefs.sfx, ctx.currentTime, 0.08);
  }

  function stopEngine() {
    if (engineGain && ctx) engineGain.gain.setTargetAtTime(0, ctx.currentTime, 0.1);
  }

  return {
    prefs, savePrefs, start, playTempleBell, playCoin, playQuest,
    playHorn, playShutter, playFootstep, updateEngine, stopEngine,
  };
}
