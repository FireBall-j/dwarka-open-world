import * as THREE from 'three';
import { BUILDING_PALETTES, LANDMARKS, POIS, distToRoad, getTerrainHeight } from '../config.js';
import { makePBRMaterial, textures } from './textures.js';

// Builds:
// - Dense continuous 2–4 floor street-wall pilgrim town (flat roofs, parapets, water tanks,
//   solar panels, AC units, clotheslines, Gujarati signboards, NO red pitched roofs,
//   STRICTLY setback behind footpaths & junctions!)
// - Enterable Prasad / Food / Souvenir shops with counter, shelves & goods
// - Teen Batti Chowk heritage monument, Railway Station, Auto Garage
// - All other Dwarka POIs: Rukmini, Nageshwar + monumental seated Shiva, Bhadkeshwar sea rock,
//   Lighthouse with rotating beam, Gayatri Shaktipeeth, ISKCON, Gopi Talav pavilion,
//   Panchkui Tirth wells, Sharada Peeth, Samudra Narayan, Bet Dwarka, Hanuman Dandi.
export function buildTownAndLandmarks(scene) {
  const colliders = []; // { x, z, hw, hd } AABB colliders
  const nightWindows = [];
  const shops = [];
  let lighthouseBeam = null;

  const wallMats = BUILDING_PALETTES.map((p, i) =>
    makePBRMaterial(i % 2 === 0 ? 'plaster_cream' : 'plaster_damaged', {
      color: p.wall,
      roughness: 0.9,
      normalScale: 0.65,
      repX: 2,
      repY: 2,
    })
  );
  const trimMats = BUILDING_PALETTES.map((p) =>
    new THREE.MeshStandardMaterial({ color: p.trim, roughness: 0.85 })
  );
  const accentMats = BUILDING_PALETTES.map((p) =>
    new THREE.MeshStandardMaterial({ color: p.accent, roughness: 0.72 })
  );
  const winMatDark = new THREE.MeshStandardMaterial({
    color: '#252b33',
    roughness: 0.18,
    metalness: 0.45,
    emissive: '#ffbc6b',
    emissiveIntensity: 0.0,
  });
  nightWindows.push(winMatDark);

  const tankMat = new THREE.MeshStandardMaterial({ color: '#262729', roughness: 0.55 });
  const tankWhiteMat = new THREE.MeshStandardMaterial({ color: '#dcd8cf', roughness: 0.65 });
  const solarMat = new THREE.MeshStandardMaterial({ color: '#1f2e42', roughness: 0.22, metalness: 0.65 });
  const acMat = new THREE.MeshStandardMaterial({ color: '#c8c4bc', roughness: 0.6 });
  const concRoofMat = makePBRMaterial('concrete', { color: '#9c9589', roughness: 0.92, repX: 2, repY: 2 });

  const sandstone = makePBRMaterial('sandstone', { color: '#d8c2a2', roughness: 0.82, normalScale: 0.85, repX: 2, repY: 2 });
  const sandstoneDark = makePBRMaterial('sandstone', { color: '#a89070', roughness: 0.86, repX: 2, repY: 2 });
  const marbleWhite = makePBRMaterial('marble', { color: '#ece7dd', roughness: 0.26, repX: 3, repY: 3 });
  const goldMat = new THREE.MeshStandardMaterial({ color: '#d4a348', roughness: 0.3, metalness: 0.75 });

  let seed = 4201;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };

  // Helper: place one realistic 2–4 floor Gujarati flat-roof town building
  function placeBuilding(cx, cz, w, d, floors, rotY, hasShopSign = true, addCollider = true) {
    // Safety check: NEVER overlap any road or footpath!
    const rd = distToRoad(cx, cz);
    const minClear = Math.min(w, d) * 0.5 + 2.3;
    if (rd.edgeDist < minClear) return false;
    // Also keep clear of Dwarkadhish Temple plaza and Swarg Dwar steps
    if (Math.abs(cx) < 28 && cz > -36 && cz < 58) return false;
    // Keep clear of Teen Batti roundabout center
    if (Math.hypot(cx - LANDMARKS.teenBatti.x, cz - LANDMARKS.teenBatti.z) < 16) return false;

    const gy = getTerrainHeight(cx, cz);
    if (gy < 1.35) return false;

    const floorH = 3.15;
    const h = floors * floorH;
    const pIdx = Math.floor(rnd() * wallMats.length);

    const g = new THREE.Group();
    g.position.set(cx, gy, cz);
    g.rotation.y = rotY;

    // Main plastered mass
    const body = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), wallMats[pIdx]);
    body.position.y = h * 0.5;
    body.castShadow = true;
    body.receiveShadow = true;
    g.add(body);

    // Concrete flat roof slab + parapet wall (NO red pitched roofs!)
    const roof = new THREE.Mesh(new THREE.BoxGeometry(w + 0.3, 0.25, d + 0.3), concRoofMat);
    roof.position.y = h + 0.08;
    g.add(roof);

    const paraH = 0.85;
    const paraThick = 0.22;
    for (const sz of [-1, 1]) {
      const p = new THREE.Mesh(new THREE.BoxGeometry(w + 0.25, paraH, paraThick), trimMats[pIdx]);
      p.position.set(0, h + paraH * 0.5, sz * (d * 0.5 - 0.05));
      g.add(p);
    }
    for (const sx of [-1, 1]) {
      const p = new THREE.Mesh(new THREE.BoxGeometry(paraThick, paraH, d + 0.25), trimMats[pIdx]);
      p.position.set(sx * (w * 0.5 - 0.05), h + paraH * 0.5, 0);
      g.add(p);
    }

    // Horizontal concrete chhajja/slab ledges between floors
    for (let fl = 1; fl < floors; fl++) {
      const band = new THREE.Mesh(new THREE.BoxGeometry(w + 0.5, 0.2, d + 0.5), trimMats[pIdx]);
      band.position.y = fl * floorH;
      g.add(band);
    }

    // Front (+Z) facade windows, balconies, AC units & ground-floor shopfront
    const winCols = Math.max(2, Math.floor(w / 2.6));
    for (let fl = 0; fl < floors; fl++) {
      if (fl === 0 && hasShopSign) {
        // Ground-floor recessed shop shutter + awning + Gujarati signboard
        const shutter = new THREE.Mesh(
          new THREE.BoxGeometry(w * 0.72, 2.3, 0.14),
          accentMats[pIdx]
        );
        shutter.position.set(0, 1.15, d * 0.5 + 0.02);
        g.add(shutter);

        // Awning overhang
        const awn = new THREE.Mesh(new THREE.BoxGeometry(w * 0.88, 0.1, 1.1), accentMats[(pIdx + 2) % accentMats.length]);
        awn.position.set(0, 2.55, d * 0.5 + 0.52);
        awn.rotation.x = 0.22;
        g.add(awn);

        // Crisp Gujarati shop signboard
        if (textures.signboards.length > 0) {
          const sTex = textures.signboards[Math.floor(rnd() * textures.signboards.length)];
          const sign = new THREE.Mesh(
            new THREE.PlaneGeometry(Math.min(w * 0.82, 4.8), 1.05),
            new THREE.MeshStandardMaterial({ map: sTex, roughness: 0.72 })
          );
          sign.position.set(0, 3.12, d * 0.5 + 0.18);
          g.add(sign);
        }
      } else {
        for (let c = 0; c < winCols; c++) {
          const wx = -w * 0.34 + (winCols === 1 ? 0 : (c / (winCols - 1)) * w * 0.68);
          const wy = fl * floorH + 1.65;
          const win = new THREE.Mesh(new THREE.BoxGeometry(0.95, 1.25, 0.1), winMatDark);
          win.position.set(wx, wy, d * 0.5 + 0.04);
          g.add(win);
          // Window lintel chhajja
          const ch = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.12, 0.32), trimMats[pIdx]);
          ch.position.set(wx, wy + 0.68, d * 0.5 + 0.12);
          g.add(ch);
          // AC outdoor unit on occasional windows
          if (rnd() > 0.62) {
            const ac = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.42, 0.28), acMat);
            ac.position.set(wx + 0.78, wy - 0.35, d * 0.5 + 0.16);
            g.add(ac);
          }
        }
        // Subtle balcony railing on upper floor
        if (fl === 1 && rnd() > 0.45) {
          const bal = new THREE.Mesh(new THREE.BoxGeometry(w * 0.55, 0.14, 0.95), trimMats[pIdx]);
          bal.position.set(0, fl * floorH + 0.12, d * 0.5 + 0.46);
          const rail = new THREE.Mesh(new THREE.BoxGeometry(w * 0.55, 0.78, 0.07), accentMats[pIdx]);
          rail.position.set(0, fl * floorH + 0.55, d * 0.5 + 0.9);
          g.add(bal, rail);
        }
      }
    }

    // Back (-Z) side subtle windows so aerial/back view is never blank boxes
    for (let fl = 1; fl < floors; fl++) {
      for (let c = 0; c < Math.min(winCols, 3); c++) {
        const wx = -w * 0.3 + c * (w * 0.3);
        const win = new THREE.Mesh(new THREE.BoxGeometry(0.85, 1.1, 0.1), winMatDark);
        win.position.set(wx, fl * floorH + 1.65, -d * 0.5 - 0.04);
        g.add(win);
      }
    }

    // === ROOFTOP DETAILS: Sintex water tanks, stair mumty, solar panels, clotheslines ===
    const mumty = new THREE.Mesh(new THREE.BoxGeometry(2.3, 2.1, 2.3), wallMats[pIdx]);
    mumty.position.set(-w * 0.26, h + 1.1, -d * 0.22);
    g.add(mumty);

    const tMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 1.15, 10), rnd() > 0.4 ? tankMat : tankWhiteMat);
    tMesh.position.set(w * 0.24, h + 0.72, -d * 0.2);
    g.add(tMesh);

    if (rnd() > 0.42) {
      const solar = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.08, 1.35), solarMat);
      solar.position.set(w * 0.18, h + 0.62, d * 0.2);
      solar.rotation.x = 0.38;
      g.add(solar);
    }

    // Subtle rooftop clothesline with cloth sheets
    if (rnd() > 0.55) {
      const cLineMat = new THREE.MeshBasicMaterial({ color: '#c8b8a4', side: THREE.DoubleSide });
      const cloth = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 0.7), new THREE.MeshBasicMaterial({ color: rnd() > 0.5 ? '#b35c47' : '#5e7e8f', side: THREE.DoubleSide }));
      cloth.position.set(-w * 0.08, h + 1.25, d * 0.18);
      g.add(cloth);
      const pole1 = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.4, 4), acMat);
      pole1.position.set(-w * 0.08 - 0.7, h + 0.85, d * 0.18);
      const pole2 = pole1.clone();
      pole2.position.x = -w * 0.08 + 0.7;
      g.add(pole1, pole2);
      void cLineMat;
    }

    // Soft contact shadow decal underneath
    const cs = new THREE.Mesh(
      new THREE.PlaneGeometry(w * 1.18, d * 1.18),
      new THREE.MeshBasicMaterial({ map: textures.contactShadow, transparent: true, depthWrite: false })
    );
    cs.rotation.x = -Math.PI / 2;
    cs.position.y = 0.05;
    g.add(cs);

    scene.add(g);
    if (addCollider) {
      const hw = Math.abs(Math.cos(rotY)) * (w * 0.5) + Math.abs(Math.sin(rotY)) * (d * 0.5);
      const hd = Math.abs(Math.sin(rotY)) * (w * 0.5) + Math.abs(Math.cos(rotY)) * (d * 0.5);
      colliders.push({ x: cx, z: cz, hw, hd });
    }
    return true;
  }

  // === DENSE PILGRIM TOWN STREET-WALL BLOCKS (strictly setback behind roads!) ===
  // North of Bazaar EW (z: -56 to -86), between road corridors
  const townRows = [
    // Row between Bazaar EW (-42) and Teen Batti EW (-98)
    { xs: [-76, -68, -42, -32, -22, -13, 13, 22, 32, 42, 52, 82, 92], z: -55, rot: 0, w: 8.6, d: 10.5 },
    { xs: [-76, -68, -42, -32, -22, -13, 13, 22, 32, 42, 52, 82, 92], z: -85, rot: Math.PI, w: 8.6, d: 10.0 },
    // Along Temple Road (x: -14 & +14 facing center? Facing inward toward street!)
    { xs: [-30, -21, 21, 30], z: -70, rot: 0, w: 8.2, d: 11.0 },
    // East of East Town Rd toward Railway Station
    { xs: [126, 136, 146, 156, 166], z: -56, rot: 0, w: 8.6, d: 10.5 },
    { xs: [126, 136, 146, 156], z: -84, rot: Math.PI, w: 8.6, d: 10.0 },
    // South of Bazaar EW on far flanks (away from Dwarkadhish Temple!)
    { xs: [-72, -62, -52, -42, 52, 62, 72], z: -27, rot: Math.PI, w: 8.5, d: 10.5 },
    { xs: [-70, -58, -46, 52, 64, 76], z: 14, rot: 0, w: 9.0, d: 9.5 },
    // North of Teen Batti EW (low-rise hotels & dharamshalas)
    { xs: [-74, -62, -48, -34, -20, -6, 8, 22, 60, 74, 88], z: -115, rot: 0, w: 10.2, d: 11.5 },
    // Scattered coastal guest houses
    { xs: [-74, -60, 128, 142], z: -130, rot: 0, w: 9.5, d: 10.0 },
  ];

  for (const row of townRows) {
    for (const x of row.xs) {
      const floors = 2 + Math.floor(rnd() * 3); // 2 to 4 floors
      placeBuilding(x, row.z, row.w + (rnd() - 0.5) * 1.1, row.d, floors, row.rot, true);
    }
  }

  // === ENTERABLE BAZAAR SHOPS (Prasad, Food/Chai, Souvenir) ===
  shops.push(buildEnterableShop(scene, -16, -31, Math.PI, 'Prasad Shop', '#7c3a29', [
    { id: 'prasad_box', name: 'Dwarkadhish Prasad', price: 25, punya: 15 },
    { id: 'tulsi_mala', name: 'Tulsi Mala', price: 40, punya: 20 },
    { id: 'peacock_feather', name: 'Morpankh', price: 30, punya: 10 },
  ], textures.signboards[0]));

  shops.push(buildEnterableShop(scene, 18, -31, Math.PI, 'Chai & Nashta Stall', '#485b3a', [
    { id: 'masala_chai', name: 'Masala Chai', price: 15, punya: 2 },
    { id: 'fafda_gathiya', name: 'Fafda Gathiya', price: 30, punya: 5 },
    { id: 'kathiyawadi_thali', name: 'Kathiyawadi Thali', price: 80, punya: 12 },
  ], textures.signboards[2]));

  shops.push(buildEnterableShop(scene, -34, -54, 0, 'Dwarka Souvenirs', '#3e334a', [
    { id: 'mini_shankh', name: 'Brass Shankh', price: 110, punya: 35 },
    { id: 'bandhani', name: 'Bandhani Dupatta', price: 160, punya: 20 },
    { id: 'diya_set', name: 'Brass Diya Set', price: 75, punya: 25 },
  ], textures.signboards[4]));

  // === TEEN BATTI CHOWK (Roundabout with iconic 3-lamp heritage pillar) ===
  const tb = LANDMARKS.teenBatti;
  const tbY = getTerrainHeight(tb.x, tb.z);
  const tbGroup = new THREE.Group();
  tbGroup.position.set(tb.x, tbY, tb.z);
  const island = new THREE.Mesh(new THREE.CylinderGeometry(5.6, 5.8, 0.35, 24), sandstone);
  island.position.y = 0.17;
  const pedestal = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.5, 2.2, 8), sandstoneDark);
  pedestal.position.y = 1.4;
  const mainPost = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.28, 6.2, 8), new THREE.MeshStandardMaterial({ color: '#33322e', metalness: 0.6 }));
  mainPost.position.y = 5.2;
  tbGroup.add(island, pedestal, mainPost);
  const bulbGlow = new THREE.MeshStandardMaterial({ color: '#fff0c4', emissive: '#ffbe61', emissiveIntensity: 1.0 });
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2;
    const arm = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.12, 0.12), mainPost.material);
    arm.position.set(Math.cos(a) * 0.75, 8.0, Math.sin(a) * 0.75);
    arm.rotation.y = -a;
    const globe = new THREE.Mesh(new THREE.SphereGeometry(0.32, 10, 10), bulbGlow);
    globe.position.set(Math.cos(a) * 1.45, 8.15, Math.sin(a) * 1.45);
    tbGroup.add(arm, globe);
  }
  scene.add(tbGroup);
  colliders.push({ x: tb.x, z: tb.z, hw: 5.5, hd: 5.5 });

  // === DWARKA RAILWAY STATION (East) ===
  const rs = LANDMARKS.railwayStation;
  const rsY = getTerrainHeight(rs.x, rs.z);
  const stGroup = new THREE.Group();
  stGroup.position.set(rs.x, rsY, rs.z);
  const stBody = new THREE.Mesh(new THREE.BoxGeometry(11, 6.2, 34), makePBRMaterial('plaster_cream', { color: '#d8be8e', roughness: 0.85 }));
  stBody.position.set(0, 3.1, 0);
  stBody.castShadow = true;
  const stPlat = new THREE.Mesh(new THREE.BoxGeometry(6.5, 0.85, 62), makePBRMaterial('concrete', { color: '#a8a296' }));
  stPlat.position.set(7.5, 0.42, 0);
  const stCanopy = new THREE.Mesh(new THREE.BoxGeometry(6.5, 0.25, 42), new THREE.MeshStandardMaterial({ color: '#5c3b2f', roughness: 0.75 }));
  stCanopy.position.set(7.5, 4.4, 0);
  const board = new THREE.Mesh(
    new THREE.BoxGeometry(0.25, 1.8, 7.5),
    new THREE.MeshStandardMaterial({ color: '#e6b83e', roughness: 0.6 })
  );
  board.position.set(5.6, 5.2, 0);
  stGroup.add(stBody, stPlat, stCanopy, board);
  scene.add(stGroup);

  // === AUTO GARAGE / PAINT SHOP ===
  const gar = LANDMARKS.garage;
  const garY = getTerrainHeight(gar.x, gar.z);
  const garG = new THREE.Group();
  garG.position.set(gar.x, garY, gar.z);
  const garBack = new THREE.Mesh(new THREE.BoxGeometry(10, 4.2, 7.5), makePBRMaterial('concrete', { color: '#8f897e' }));
  garBack.position.y = 2.1;
  garBack.castShadow = true;
  const garSign = new THREE.Mesh(new THREE.BoxGeometry(8, 0.9, 0.2), new THREE.MeshStandardMaterial({ color: '#33526e', roughness: 0.6 }));
  garSign.position.set(0, 4.6, 3.8);
  garG.add(garBack, garSign);
  scene.add(garG);

  // === ALL OTHER 18 POI LANDMARKS ===
  // 1) Rukmini Devi Temple (NE — carved sandstone Nagara shrine, enterable)
  buildMiniTemple(scene, POIS.find(p => p.id === 'rukmini'), sandstone, sandstoneDark, goldMat, 1.25, true);
  // 2) Sharada Peeth (East of Jagat Mandir)
  buildMiniTemple(scene, POIS.find(p => p.id === 'sharada_peeth'), sandstone, sandstoneDark, goldMat, 0.92, false);
  // 3) Samudra Narayan (West at Sangam)
  buildMiniTemple(scene, POIS.find(p => p.id === 'samudra_narayan'), sandstone, sandstoneDark, goldMat, 0.85, false);
  // 4) Gayatri Shaktipeeth (NW coast)
  buildMiniTemple(scene, POIS.find(p => p.id === 'gayatri'), makePBRMaterial('plaster_cream', { color: '#e6d8be' }), sandstoneDark, goldMat, 0.9, false);
  // 5) Bhadkeshwar Mahadev (on sea rock promontory NW, enterable)
  buildMiniTemple(scene, POIS.find(p => p.id === 'bhadkeshwar'), sandstone, sandstoneDark, goldMat, 1.0, true);
  // 6) Bet Dwarka Main Temple (across Sudarshan Setu, enterable)
  buildMiniTemple(scene, POIS.find(p => p.id === 'bet_dwarka'), makePBRMaterial('sandstone', { color: '#e2d2b5' }), sandstoneDark, goldMat, 1.35, true);
  // 7) Hanuman Dandi (eastern Bet Dwarka)
  buildMiniTemple(scene, POIS.find(p => p.id === 'hanuman_dandi'), makePBRMaterial('plaster_cream', { color: '#d9b58e' }), sandstoneDark, goldMat, 0.88, false);

  // 8) ISKCON Temple (SE — serene white marble domes!)
  {
    const p = POIS.find(x => x.id === 'iskcon');
    const y = getTerrainHeight(p.x, p.z);
    const ig = new THREE.Group();
    ig.position.set(p.x, y, p.z);
    const base = new THREE.Mesh(new THREE.BoxGeometry(20, 1.2, 16), marbleWhite);
    base.position.y = 0.6;
    const hall = new THREE.Mesh(new THREE.BoxGeometry(15, 6.2, 12), marbleWhite);
    hall.position.y = 4.2;
    hall.castShadow = true;
    ig.add(base, hall);
    for (const [dx, r] of [[0, 3.8], [-5.2, 2.2], [5.2, 2.2]]) {
      const dome = new THREE.Mesh(new THREE.SphereGeometry(r, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.56), marbleWhite);
      dome.position.set(dx, 7.2, 0);
      const kal = new THREE.Mesh(new THREE.ConeGeometry(r * 0.14, r * 0.55, 8), goldMat);
      kal.position.set(dx, 7.2 + r + r * 0.2, 0);
      ig.add(dome, kal);
    }
    scene.add(ig);
  }

  // 9) Nageshwar Jyotirlinga (Far NE — monumental seated Lord Shiva statue + temple!)
  {
    const p = POIS.find(x => x.id === 'nageshwar');
    buildMiniTemple(scene, { ...p, x: p.x + 12, z: p.z }, sandstone, sandstoneDark, goldMat, 1.15, true);
    const y = getTerrainHeight(p.x - 10, p.z);
    const shivaMat = new THREE.MeshStandardMaterial({ color: '#c9a68b', roughness: 0.78 });
    const stat = new THREE.Group();
    stat.position.set(p.x - 10, y, p.z);
    const ped = new THREE.Mesh(new THREE.CylinderGeometry(7.2, 8.2, 3.2, 16), sandstoneDark);
    ped.position.y = 1.6;
    // Seated meditative posture (respectful monumental silhouette)
    const knees = new THREE.Mesh(new THREE.BoxGeometry(9.6, 3.0, 6.2), shivaMat);
    knees.position.y = 4.7;
    const torso = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 2.2, 7.2, 12), shivaMat);
    torso.position.y = 9.4;
    torso.castShadow = true;
    const sh = new THREE.Mesh(new THREE.SphereGeometry(3.2, 14, 10), shivaMat);
    sh.scale.set(1.3, 0.58, 0.72);
    sh.position.y = 12.2;
    const head = new THREE.Mesh(new THREE.SphereGeometry(1.75, 14, 12), shivaMat);
    head.position.y = 15.0;
    const bun = new THREE.Mesh(new THREE.SphereGeometry(0.9, 10, 8), shivaMat);
    bun.position.set(0, 16.9, -0.35);
    const trishul = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 16, 6), goldMat);
    trishul.position.set(4.6, 11.2, 0.8);
    stat.add(ped, knees, torso, sh, head, bun, trishul);
    scene.add(stat);
  }

  // 10) Dwarka Lighthouse (tall black-and-white striped tower with rotating beam!)
  {
    const p = POIS.find(x => x.id === 'lighthouse');
    const y = getTerrainHeight(p.x, p.z);
    const lh = new THREE.Group();
    lh.position.set(p.x, y, p.z);
    const whiteBand = new THREE.MeshStandardMaterial({ color: '#e6e2d8', roughness: 0.72 });
    const blackBand = new THREE.MeshStandardMaterial({ color: '#26282c', roughness: 0.74 });
    const bandCount = 7;
    for (let i = 0; i < bandCount; i++) {
      const rBot = 3.2 - i * 0.22;
      const rTop = 3.2 - (i + 1) * 0.22;
      const seg = new THREE.Mesh(new THREE.CylinderGeometry(rTop, rBot, 4.2, 14), i % 2 === 0 ? whiteBand : blackBand);
      seg.position.y = 2.1 + i * 4.2;
      seg.castShadow = true;
      lh.add(seg);
    }
    const topY = bandCount * 4.2;
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(2.3, 2.1, 2.4, 12), new THREE.MeshStandardMaterial({ color: '#fff3c4', emissive: '#ffcf72', emissiveIntensity: 1.8 }));
    cap.position.y = topY + 1.2;
    const roof = new THREE.Mesh(new THREE.ConeGeometry(2.4, 2.0, 12), blackBand);
    roof.position.y = topY + 3.2;
    lh.add(cap, roof);

    // Rotating light beam cone
    lighthouseBeam = new THREE.Group();
    lighthouseBeam.position.set(p.x, y + topY + 1.2, p.z);
    const beamMat = new THREE.MeshBasicMaterial({ color: '#ffe5a8', transparent: true, opacity: 0.055, depthWrite: false, side: THREE.DoubleSide });
    const beam = new THREE.Mesh(new THREE.ConeGeometry(12, 85, 16, 1, true), beamMat);
    beam.rotation.z = Math.PI / 2;
    beam.position.x = 42.5;
    lighthouseBeam.add(beam);
    scene.add(lh, lighthouseBeam);
  }

  // 11) Panchkui Tirth (5 stone coastal wells)
  {
    const p = POIS.find(x => x.id === 'panchkui');
    const y = getTerrainHeight(p.x, p.z);
    for (let i = 0; i < 5; i++) {
      const wx = p.x + (i - 2) * 5.2;
      const wz = p.z + Math.sin(i) * 2.4;
      const rim = new THREE.Mesh(new THREE.TorusGeometry(1.3, 0.35, 8, 16), sandstone);
      rim.rotation.x = Math.PI / 2;
      rim.position.set(wx, y + 0.55, wz);
      const water = new THREE.Mesh(new THREE.CircleGeometry(1.15, 12), new THREE.MeshStandardMaterial({ color: '#2b4f52', roughness: 0.2 }));
      water.rotation.x = -Math.PI / 2;
      water.position.set(wx, y + 0.42, wz);
      scene.add(rim, water);
    }
  }

  // 12) Gopi Talav pavilion
  {
    const p = POIS.find(x => x.id === 'gopi_talav');
    const y = getTerrainHeight(p.x + 20, p.z);
    const pav = new THREE.Mesh(new THREE.BoxGeometry(6.5, 4.2, 6.5), sandstone);
    pav.position.set(p.x + 20, y + 2.1, p.z);
    const dom = new THREE.Mesh(new THREE.SphereGeometry(2.6, 12, 10, 0, Math.PI * 2, 0, Math.PI * 0.5), goldMat);
    dom.position.set(p.x + 20, y + 4.2, p.z);
    scene.add(pav, dom);
  }

  // 13) Dwarka & Shivrajpur beach wooden shacks / umbrellas
  for (const bp of [POIS.find(x => x.id === 'dwarka_beach'), POIS.find(x => x.id === 'shivrajpur')]) {
    for (let i = 0; i < 3; i++) {
      const ux = bp.x + 8 + i * 7;
      const uz = bp.z - 8 + i * 6;
      const uy = getTerrainHeight(ux, uz);
      if (uy < 0.4) continue;
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 2.8, 6), makePBRMaterial('wood'));
      pole.position.set(ux, uy + 1.4, uz);
      const top = new THREE.Mesh(new THREE.ConeGeometry(2.1, 0.9, 8), new THREE.MeshStandardMaterial({ color: i % 2 === 0 ? '#a89270' : '#4a6675', roughness: 0.92 }));
      top.position.set(ux, uy + 2.75, uz);
      scene.add(pole, top);
    }
  }

  function update(elapsed, nightFactor) {
    winMatDark.emissiveIntensity = nightFactor * 1.4;
    if (lighthouseBeam) {
      lighthouseBeam.rotation.y = elapsed * 0.55;
      lighthouseBeam.visible = nightFactor > 0.12;
    }
  }

  return { colliders, shops, update };
}

function buildEnterableShop(scene, x, z, rotY, name, awningColor, items, signTex) {
  const y = getTerrainHeight(x, z);
  const g = new THREE.Group();
  g.position.set(x, y, z);
  g.rotation.y = rotY;
  const wallMat = makePBRMaterial('plaster_cream', { color: '#dfd3be', roughness: 0.88 });
  // Open front room (back + 2 side walls + roof)
  const back = new THREE.Mesh(new THREE.BoxGeometry(7.2, 3.6, 0.4), wallMat);
  back.position.set(0, 1.8, -3.0);
  const left = new THREE.Mesh(new THREE.BoxGeometry(0.4, 3.6, 6.0), wallMat);
  left.position.set(-3.4, 1.8, 0);
  const right = new THREE.Mesh(new THREE.BoxGeometry(0.4, 3.6, 6.0), wallMat);
  right.position.set(3.4, 1.8, 0);
  const roof = new THREE.Mesh(new THREE.BoxGeometry(7.8, 0.4, 6.6), makePBRMaterial('concrete', { color: '#a89f90' }));
  roof.position.set(0, 3.7, 0);
  // Counter + stocked shelves + warm interior light strip
  const woodDark = makePBRMaterial('wood', { color: '#6b4c32' });
  const counter = new THREE.Mesh(new THREE.BoxGeometry(5.6, 1.0, 0.9), woodDark);
  counter.position.set(0, 0.5, 1.4);
  const shelf = new THREE.Mesh(new THREE.BoxGeometry(5.6, 2.2, 0.5), makePBRMaterial('wood', { color: '#5c3f28' }));
  shelf.position.set(0, 1.4, -2.5);
  // Front wooden verandah posts
  for (const sx of [-3.1, 3.1]) {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 3.5, 8), woodDark);
    post.position.set(sx, 1.75, 2.95);
    g.add(post);
  }
  // Stocked merchandise boxes & brass jars on counter & shelves
  const itemColors = ['#d98a2b', '#b84b36', '#c8a648', '#4c7356', '#e6dfd2'];
  for (let i = 0; i < 8; i++) {
    const box = new THREE.Mesh(
      new THREE.BoxGeometry(0.45, 0.36 + (i % 2) * 0.12, 0.34),
      new THREE.MeshStandardMaterial({ color: itemColors[i % itemColors.length], roughness: 0.72 })
    );
    box.position.set(-2.2 + i * 0.62, 1.7 + Math.floor(i / 4) * 0.55 - (i < 4 ? 0 : 0.4), -2.42);
    g.add(box);
  }
  const brassMat = new THREE.MeshStandardMaterial({ color: '#c49644', metalness: 0.72, roughness: 0.28 });
  for (const bx of [-1.8, 0.4, 1.9]) {
    const jar = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.18, 0.32, 10), brassMat);
    jar.position.set(bx, 1.16, 1.38);
    g.add(jar);
  }
  // Colorful awning + Gujarati signboard
  const awning = new THREE.Mesh(new THREE.BoxGeometry(7.4, 0.14, 1.6), new THREE.MeshStandardMaterial({ color: awningColor, roughness: 0.8 }));
  awning.position.set(0, 3.25, 3.6);
  awning.rotation.x = 0.25;
  if (signTex) {
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(5.2, 1.1), new THREE.MeshStandardMaterial({ map: signTex }));
    sign.position.set(0, 4.15, 3.25);
    g.add(sign);
  }
  const lamp = new THREE.Mesh(
    new THREE.BoxGeometry(2.6, 0.08, 0.18),
    new THREE.MeshBasicMaterial({ color: '#ffe5a8' })
  );
  lamp.position.set(0, 3.38, 0.5);
  g.add(back, left, right, roof, counter, shelf, awning, lamp);
  scene.add(g);
  return { name, x, z: z + 2.8, items };
}

function buildMiniTemple(scene, poi, wallMat, darkMat, goldMat, scale = 1, enterable = false) {
  const y = getTerrainHeight(poi.x, poi.z);
  const g = new THREE.Group();
  g.position.set(poi.x, y, poi.z);
  g.scale.setScalar(scale);

  const plinth = new THREE.Mesh(new THREE.BoxGeometry(11, 1.2, 13), darkMat);
  plinth.position.y = 0.6;
  plinth.receiveShadow = true;
  g.add(plinth);

  if (enterable) {
    // Open front sanctum with inner deity silhouette & diya glow
    const back = new THREE.Mesh(new THREE.BoxGeometry(8, 5.2, 0.9), wallMat);
    back.position.set(0, 3.8, -3.5);
    const l = new THREE.Mesh(new THREE.BoxGeometry(0.9, 5.2, 7), wallMat);
    l.position.set(-3.6, 3.8, -0.2);
    const r = l.clone(); r.position.x = 3.6;
    const roof = new THREE.Mesh(new THREE.BoxGeometry(9.2, 0.8, 8.2), darkMat);
    roof.position.set(0, 6.4, -0.2);
    const deity = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.7, 2.2, 10), new THREE.MeshStandardMaterial({ color: '#2b2d30', roughness: 0.35 }));
    deity.position.set(0, 2.3, -2.4);
    const glow = new THREE.Mesh(
      new THREE.SphereGeometry(0.28, 8, 8),
      new THREE.MeshBasicMaterial({ color: '#ffcf72' })
    );
    glow.position.set(0, 3.6, -1.6);
    g.add(back, l, r, roof, deity, glow);
  } else {
    const body = new THREE.Mesh(new THREE.BoxGeometry(7.8, 5.2, 7.8), wallMat);
    body.position.y = 3.8;
    body.castShadow = true;
    g.add(body);
  }

  // Carved Nagara Shikhara tiers
  for (let i = 0; i < 6; i++) {
    const s = 6.2 - i * 0.88;
    const t = new THREE.Mesh(new THREE.BoxGeometry(s, 1.35, s), i % 2 === 0 ? wallMat : darkMat);
    t.position.set(0, 7.1 + i * 1.25, -0.6);
    t.castShadow = true;
    g.add(t);
  }
  const kalash = new THREE.Mesh(new THREE.SphereGeometry(0.55, 10, 8), goldMat);
  kalash.position.set(0, 14.8, -0.6);
  const spire = new THREE.Mesh(new THREE.ConeGeometry(0.24, 1.2, 8), goldMat);
  spire.position.set(0, 15.6, -0.6);
  const flagPole = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.07, 4.2, 5), goldMat);
  flagPole.position.set(0.25, 17.2, -0.6);
  const flag = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 1.1), new THREE.MeshStandardMaterial({ color: '#d6742b', side: THREE.DoubleSide }));
  flag.position.set(1.55, 18.6, -0.6);
  g.add(kalash, spire, flagPole, flag);

  scene.add(g);
}
