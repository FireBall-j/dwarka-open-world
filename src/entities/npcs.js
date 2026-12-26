import * as THREE from 'three';
import { WORLD, getWalkableHeight } from '../config.js';
import { createHumanCharacter } from './characterMesh.js';

// 12+ authentic Dwarka NPC archetypes + named friends with families & friendship levels.
// Speech rules strictly enforced:
// - Trigger ONLY when player is within ~3.5m of the NEAREST NPC (never all together!)
// - Global cooldown 6s, same NPC cooldown 30s, ONE voice at a time.
// - Every spoken line begins with "Jay Dwarkadhish", rest in Roman Gujarati.
// - 3 spoken reply choices + big HAAN / NA buttons when NPC asks a question!

export const NPC_ARCHETYPES = [
  {
    id: 'priest', role: 'Temple Priest', gender: 'male', outfit: 'kurta', topColor: '#d98a2b', bottomColor: '#efe6d6', shawlColor: '#c95c26', tilak: true, beard: false,
    lines: [
      'Jay Dwarkadhish! Aajni aarti ma bhaag levo che?',
      'Jay Dwarkadhish! Bhagwan Dwarkadhish tamne sukhi rakhe.',
    ],
    question: true, yesAction: 'bless', yesRewardText: 'Jay Dwarkadhish! Aashirvad malyo — +20 Punya!', noText: 'Jay Dwarkadhish! Koi vandho nathi, shubh yatra.'
  },
  {
    id: 'sadhu', role: 'Sadhu Maharaj', gender: 'male', outfit: 'kurta', topColor: '#b85a2a', bottomColor: '#b85a2a', beard: true, tilak: true,
    lines: ['Jay Dwarkadhish! Gomti kinare shanti anubhav thai che?'],
    question: true, yesAction: 'punya', yesRewardText: 'Jay Dwarkadhish! Tamaro man shant rahe — +15 Punya.', noText: 'Jay Dwarkadhish! Hari bol beta.'
  },
  {
    id: 'shopkeeper', role: 'Prasad Shopkeeper', gender: 'male', outfit: 'kurta', topColor: '#dfd6c2', bottomColor: '#c9beaa', beard: false,
    lines: ['Jay Dwarkadhish! Tajo prasad ane tulsi mala joiae che?'],
    question: true, yesAction: 'shop', yesRewardText: 'Jay Dwarkadhish! Dukaan ma svagat che!', noText: 'Jay Dwarkadhish! Pachi aavjo.'
  },
  {
    id: 'boatman', role: 'Gomti Boatman', gender: 'male', outfit: 'shirt', topColor: '#4c6d82', bottomColor: '#3a4248', turban: true, turbanColor: '#c9a66b',
    lines: ['Jay Dwarkadhish! Gomti ane samudra ni naav safar karvi che?'],
    question: true, yesAction: 'boat_tour', yesRewardText: 'Jay Dwarkadhish! Chalo, naav taiyar che! +30 Coins job!', noText: 'Jay Dwarkadhish! Pachi naav ma besjo.'
  },
  {
    id: 'rickshaw_driver', role: 'Auto Rickshaw Driver', gender: 'male', outfit: 'shirt', topColor: '#7a8a92', bottomColor: '#2d343a',
    lines: ['Jay Dwarkadhish! Bet Dwarka ke Rukmini Mandire javu che?'],
    question: true, yesAction: 'gps_rukmini', yesRewardText: 'Jay Dwarkadhish! GPS ma Rukmini Mandir muki didhu!', noText: 'Jay Dwarkadhish! Savari joiye to bolavjo.'
  },
  {
    id: 'saree_woman', role: 'Devotee', gender: 'female', outfit: 'saree', topColor: '#8c3b3b', bottomColor: '#9e4742',
    lines: ['Jay Dwarkadhish! Dhwaja chadhti joi ke? Bahu sundar lage che!'],
    question: false
  },
  {
    id: 'elder', role: 'Elder Dada', gender: 'male', outfit: 'kurta', topColor: '#e6dfd0', bottomColor: '#e6dfd0', beard: true, hairColor: '#b5b2ab', turban: true, turbanColor: '#e6dfd0',
    lines: ['Jay Dwarkadhish! Pehla pan Dwarka aavya hata ke?'],
    question: true, yesAction: 'gps_nageshwar', yesRewardText: 'Jay Dwarkadhish! Nageshwar Jyotirlinga no rasto GPS ma aapyo!', noText: 'Jay Dwarkadhish! Dwarka ma tamaru svagat che.'
  },
  {
    id: 'child', role: 'Local Child', gender: 'male', outfit: 'shirt', topColor: '#5c8266', bottomColor: '#3a4248', isChild: true,
    lines: ['Jay Dwarkadhish! Hu beach par patang chagavu chu!'],
    question: false
  },
  {
    id: 'tourist', role: 'Yatri Tourist', gender: 'female', outfit: 'saree', topColor: '#486c7a', bottomColor: '#385c6b',
    lines: ['Jay Dwarkadhish! Aa bazaar no photo khinchi aapso?'],
    question: true, yesAction: 'photo_job', yesRewardText: 'Jay Dwarkadhish! Aabhar! +40 Coins ane +10 Punya!', noText: 'Jay Dwarkadhish! Koi baat nathi.'
  },
  {
    id: 'fisherman', role: 'Fisherman', gender: 'male', outfit: 'shirt', topColor: '#6d5e4c', bottomColor: '#3b3c3e',
    lines: ['Jay Dwarkadhish! Samudra ma aaj pawan saaro che.'],
    question: false
  },
  {
    id: 'police', role: 'Temple Guide', gender: 'male', outfit: 'shirt', topColor: '#9c8b68', bottomColor: '#6b5f46',
    lines: ['Jay Dwarkadhish! Sudarshan Setu thi seedhu Bet Dwarka jai shakay che.'],
    question: true, yesAction: 'gps_bet', yesRewardText: 'Jay Dwarkadhish! Bet Dwarka GPS chalu karyu!', noText: 'Jay Dwarkadhish! Savdhani thi farjo.'
  },
  {
    id: 'flower_seller', role: 'Flower Seller', gender: 'female', outfit: 'saree', topColor: '#b87638', bottomColor: '#9e5c2c',
    lines: ['Jay Dwarkadhish! Galgota ni maala laai jao, taza che!'],
    question: true, yesAction: 'prasad_gift', yesRewardText: 'Jay Dwarkadhish! Aa lo ek maala gift — +12 Punya!', noText: 'Jay Dwarkadhish! Khush raho!'
  },
];

// Named Friends (Dosto) shown in Smartphone Dosto app with friendship levels
export const NAMED_FRIENDS = [
  { id: 'ramesh', name: 'Pandit Rameshji', role: 'Dwarkadhish Priest', family: 'Wife Geeta, Son Dev', x: 3.5, z: 2.5, y: WORLD.templePlinthY + 0.15 },
  { id: 'kiran', name: 'Kiranben Patel', role: 'Bandhani Artisan', family: 'Husband Harish, Daughter Diya', x: -12, z: -48 },
  { id: 'mahesh', name: 'Maheshbhai Koli', role: 'Gomti Boatman', family: 'Wife Radha, 2 Sons', x: -16, z: 48 },
  { id: 'suresh', name: 'Sureshbhai Joshi', role: 'Auto Driver', family: 'Mother Shanta, Wife Meena', x: 26, z: -38 },
];

export function createNPCs(scene) {
  const npcs = [];
  const spawnList = [
    // Temple interior & courtyard (priest, devotees, flower seller)
    { arch: 'priest', name: 'Pandit Rameshji', x: 2.2, z: -3.2, y: WORLD.templePlinthY + 0.25, schedule: 'temple', mission: true },
    { arch: 'saree_woman', name: 'Meenaben', x: -2.8, z: 3.5, y: WORLD.templePlinthY + 0.2, schedule: 'temple' },
    { arch: 'elder', name: 'Bapubhai Dada', x: 3.2, z: 6.2, y: WORLD.templePlinthY + 0.2, schedule: 'temple' },
    { arch: 'saree_woman', name: 'Kavita', x: -1.6, z: 12.0, y: WORLD.templePlinthY + 0.12, schedule: 'temple' },
    // Gomti Ghat & Swarg Dwar steps
    { arch: 'sadhu', name: 'Swami Haridas', x: -12, z: 47, schedule: 'ghat' },
    { arch: 'boatman', name: 'Maheshbhai Koli', x: -22, z: 50, schedule: 'ghat', mission: true },
    { arch: 'elder', name: 'Karsan Dada', x: 6, z: 48, schedule: 'ghat' },
    { arch: 'fisherman', name: 'Jitu Bhai', x: -34, z: 49, schedule: 'ghat' },
    // Bazaar & Temple Road
    { arch: 'shopkeeper', name: 'Prakashbhai', x: -16, z: -30, schedule: 'shop' },
    { arch: 'flower_seller', name: 'Laxmiben', x: 10, z: -32, schedule: 'shop', mission: true },
    { arch: 'rickshaw_driver', name: 'Sureshbhai Joshi', x: 18, z: -36, schedule: 'bazaar', mission: true },
    { arch: 'tourist', name: 'Ananya', x: -4, z: -50, schedule: 'bazaar', mission: true },
    { arch: 'saree_woman', name: 'Kiranben Patel', x: -26, z: -50, schedule: 'bazaar' },
    { arch: 'child', name: 'Chintu', x: 8, z: -48, schedule: 'bazaar' },
    { arch: 'police', name: 'Guide Jayesh', x: 36, z: -90, schedule: 'bazaar' },
    // Beach / Rukmini / Bet Dwarka / Nageshwar / Station
    { arch: 'child', name: 'Raju', x: -108, z: -12, schedule: 'beach' },
    { arch: 'fisherman', name: 'Dinesh', x: -116, z: -26, schedule: 'beach' },
    { arch: 'tourist', name: 'Priya', x: 150, z: -146, schedule: 'poi' },
    { arch: 'priest', name: 'Acharya Mohanji', x: -342, z: -342, schedule: 'poi' },
    { arch: 'sadhu', name: 'Mahant Shivram', x: 248, z: -258, schedule: 'poi' },
    { arch: 'shopkeeper', name: 'Station Master Rao', x: 192, z: -32, schedule: 'poi' },
    { arch: 'rickshaw_driver', name: 'Bhavesh', x: 88, z: -60, schedule: 'bazaar' },
  ];

  // Golden "!" mission beacon material
  const beaconMat = new THREE.MeshBasicMaterial({ color: '#f0b842' });

  spawnList.forEach((s, idx) => {
    const a = NPC_ARCHETYPES.find(x => x.id === s.arch) || NPC_ARCHETYPES[0];
    const rig = createHumanCharacter({
      gender: a.gender,
      outfit: a.outfit,
      topColor: a.topColor,
      bottomColor: a.bottomColor,
      shawlColor: a.shawlColor,
      beard: a.beard,
      tilak: a.tilak,
      hairColor: a.hairColor || (idx % 5 === 0 ? '#3a3430' : '#1b1613'),
      turban: a.turban,
      turbanColor: a.turbanColor,
      isChild: a.isChild,
      skin: idx % 3 === 0 ? '#b17b54' : (idx % 3 === 1 ? '#c2906a' : '#9e6a46'),
    });
    const gy = s.y ?? getWalkableHeight(s.x, s.z);
    rig.root.position.set(s.x, gy, s.z);
    rig.root.rotation.y = (idx * 1.1) % (Math.PI * 2);
    scene.add(rig.root);

    // Golden "!" floating diamond above mission NPCs
    let beacon = null;
    if (s.mission) {
      beacon = new THREE.Mesh(new THREE.OctahedronGeometry(0.24, 0), beaconMat);
      beacon.position.y = 2.35;
      rig.root.add(beacon);
    }

    npcs.push({
      id: `${s.arch}_${idx}`,
      name: s.name,
      arch: a,
      rig,
      homeX: s.x,
      homeZ: s.z,
      homeY: gy,
      x: s.x,
      z: s.z,
      yaw: rig.root.rotation.y,
      schedule: s.schedule,
      lastSpoken: -999,
      wanderPhase: idx * 1.37,
      beacon,
    });
  });

  let globalLastSpoke = -999;

  function update(dt, elapsed, playerPos, playerMoving, timeOfDay) {
    let nearest = null;
    let nearestDist = Infinity;

    for (const n of npcs) {
      // Subtle gentle local stroll for bazaar/beach NPCs (keeps temple & shopkeepers respectful/anchored)
      if (n.schedule === 'bazaar' || n.schedule === 'beach') {
        const dx = Math.sin(elapsed * 0.22 + n.wanderPhase) * 2.2;
        const dz = Math.cos(elapsed * 0.18 + n.wanderPhase) * 1.6;
        const tx = n.homeX + dx;
        const tz = n.homeZ + dz;
        const distPlayer = Math.hypot(playerPos.x - n.x, playerPos.z - n.z);

        // Step aside politely & face player when close
        if (distPlayer < 4.2) {
          const ang = Math.atan2(playerPos.x - n.x, playerPos.z - n.z);
          n.yaw = ang;
          n.rig.root.rotation.y = n.yaw;
          n.rig.animate(dt, 0, elapsed, distPlayer < 3.4 ? 'namaste' : null);
        } else {
          const vx = tx - n.x, vz = tz - n.z;
          const spd = Math.hypot(vx, vz) * 0.9;
          if (spd > 0.15) {
            n.x += vx * dt * 0.8;
            n.z += vz * dt * 0.8;
            n.yaw = Math.atan2(vx, vz);
            n.rig.root.rotation.y = n.yaw;
            n.rig.root.position.set(n.x, getWalkableHeight(n.x, n.z), n.z);
          }
          n.rig.animate(dt, spd, elapsed);
        }
      } else {
        // Face player respectfully if near
        const distPlayer = Math.hypot(playerPos.x - n.x, playerPos.z - n.z);
        if (distPlayer < 4.5) {
          n.rig.root.rotation.y = Math.atan2(playerPos.x - n.x, playerPos.z - n.z);
        }
        const emote = (n.arch.id === 'priest' && timeOfDay >= 18 && timeOfDay <= 20) ? 'wave' : null;
        n.rig.animate(dt, 0, elapsed, emote);
      }

      if (n.beacon) {
        n.beacon.rotation.y = elapsed * 2.2;
        n.beacon.position.y = 2.28 + Math.sin(elapsed * 3.0) * 0.14;
      }

      const d = Math.hypot(playerPos.x - n.x, playerPos.z - n.z);
      // Distance cull NPCs far from camera/player to keep draw calls well under 400 on mid Android phones!
      n.rig.root.visible = d < 85;
      if (d < nearestDist) {
        nearestDist = d;
        nearest = n;
      }
    }

    // Speech trigger: ONLY nearest NPC within 3.5m, global cooldown 6s, per-NPC 30s
    let speakTrigger = null;
    if (nearest && nearestDist <= 3.5) {
      if (elapsed - globalLastSpoke >= 6.0 && elapsed - nearest.lastSpoken >= 30.0) {
        globalLastSpoke = elapsed;
        nearest.lastSpoken = elapsed;
        speakTrigger = nearest;
      }
    }
    void playerMoving;
    return { nearest, nearestDist, speakTrigger };
  }

  return { npcs, update };
}

// Offline-capable Gujarati TTS helper:
// 1) Inside Android APK: calls native offline Android TextToSpeech bridge (gu-IN -> hi-IN -> en-IN)
// 2) On Web: calls browser Web Speech API (gu-IN -> hi-IN -> en-IN)
export function speakGujaratiLine(text, gender = 'male', isElder = false, volume = 0.85) {
  try {
    if (typeof window !== 'undefined' && window.DwarkaNativeTTS && typeof window.DwarkaNativeTTS.speak === 'function') {
      window.DwarkaNativeTTS.speak(String(text), String(gender), !!isElder, Number(volume));
      return;
    }
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel(); // Never overlap voices!
    const u = new SpeechSynthesisUtterance(text);
    const voices = window.speechSynthesis.getVoices();
    const gu = voices.find(v => v.lang.toLowerCase().startsWith('gu'))
      || voices.find(v => v.lang.toLowerCase().startsWith('hi'))
      || voices.find(v => v.lang.toLowerCase().includes('in'));
    if (gu) u.voice = gu;
    u.lang = gu ? gu.lang : 'gu-IN';
    u.volume = Math.max(0, Math.min(1, volume));
    u.rate = isElder ? 0.86 : 0.96;
    u.pitch = gender === 'female' ? 1.18 : (isElder ? 0.82 : 0.96);
    window.speechSynthesis.speak(u);
  } catch {
    // Silent fallback when speech synthesis unavailable
  }
}
