import * as THREE from 'three';
import { distToRoad, getTerrainHeight, POIS } from '../config.js';
import { textures, makePBRMaterial } from './textures.js';

// Builds realistic Dwarka vegetation & wildlife:
// - Layered alpha-card Coconut Palm trees (ringed curved trunk + arched leaflet fronds)
// - Layered alpha-card Neem / Banyan shade trees (branching trunk + intersecting alpha cards — ZERO green blobs!)
// - Coastal basalt boulders, marigold torans, feedable Cows, Peacocks, soaring Seagulls
// - Submerged ancient Dwarka temple ruins offshore for underwater treasure diving!
export function buildNatureAndWildlife(scene) {
  const cows = [];
  const peacocks = [];
  const seagulls = [];
  const shankhs = [];
  const underwaterTreasures = [];

  const trunkMat = new THREE.MeshStandardMaterial({ color: '#6b5844', roughness: 0.94 });
  const palmFrondMat = new THREE.MeshStandardMaterial({
    map: textures.palmFrond,
    alphaTest: 0.35,
    side: THREE.DoubleSide,
    roughness: 0.78,
  });
  const neemCardMat = new THREE.MeshStandardMaterial({
    map: textures.neemCluster,
    alphaTest: 0.32,
    side: THREE.DoubleSide,
    roughness: 0.85,
  });
  const rockMat = makePBRMaterial('rock', { color: '#6c665d', roughness: 0.92, repX: 2, repY: 2 });

  function addPalmTree(x, z, scale = 1) {
    const y = getTerrainHeight(x, z);
    if (y < 0.7) return;
    const g = new THREE.Group();
    g.position.set(x, y, z);

    // Slight natural coastal lean
    const lean = 0.08 + Math.sin(x * 0.3 + z * 0.2) * 0.09;
    const h = 8.5 * scale;
    const segs = 5;
    let cx = 0, cy = 0;
    for (let i = 0; i < segs; i++) {
      const sh = h / segs;
      const rBot = (0.34 - i * 0.04) * scale;
      const rTop = (0.30 - i * 0.04) * scale;
      const s = new THREE.Mesh(new THREE.CylinderGeometry(rTop, rBot, sh + 0.15, 7), trunkMat);
      s.position.set(cx + Math.sin(lean) * sh * 0.5, cy + sh * 0.5, 0);
      s.rotation.z = -lean * (0.6 + i * 0.15);
      s.castShadow = true;
      g.add(s);
      cx += Math.sin(lean * (0.6 + i * 0.15)) * sh;
      cy += sh * 0.98;
    }

    // Radiating curved alpha-card palm fronds (9 arched fronds 360° around crown!)
    const crown = new THREE.Group();
    crown.position.set(cx, cy, 0);
    for (let i = 0; i < 9; i++) {
      const ang = (i / 9) * Math.PI * 2 + (x % 3) * 0.4;
      const pivot = new THREE.Group();
      pivot.rotation.y = ang;
      const fGeo = new THREE.PlaneGeometry(2.2 * scale, 5.0 * scale, 1, 5);
      fGeo.translate(0, 2.35 * scale, 0);
      const fp = fGeo.attributes.position;
      for (let v = 0; v < fp.count; v++) {
        const fy = fp.getY(v);
        const t = fy / (5.0 * scale);
        fp.setZ(v, t * t * 2.35 * scale); // natural downward droop along +Z once tilted outward!
      }
      fGeo.computeVertexNormals();
      const frond = new THREE.Mesh(fGeo, palmFrondMat);
      frond.rotation.x = 1.05 + (i % 3) * 0.24;
      pivot.add(frond);
      crown.add(pivot);
    }
    g.add(crown);
    scene.add(g);
  }

  function addNeemTree(x, z, scale = 1) {
    const y = getTerrainHeight(x, z);
    if (y < 1.3) return;
    const g = new THREE.Group();
    g.position.set(x, y, z);

    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.28 * scale, 0.44 * scale, 3.8 * scale, 7), trunkMat);
    trunk.position.y = 1.9 * scale;
    trunk.castShadow = true;
    g.add(trunk);

    // Branching limbs + layered intersecting alpha-card leaf clusters (never green blobs!)
    const canopyCenterY = 4.6 * scale;
    for (let b = 0; b < 4; b++) {
      const a = (b / 4) * Math.PI * 2 + 0.5;
      const limb = new THREE.Mesh(new THREE.CylinderGeometry(0.1 * scale, 0.18 * scale, 2.6 * scale, 5), trunkMat);
      limb.position.set(Math.cos(a) * 0.9 * scale, 3.6 * scale, Math.sin(a) * 0.9 * scale);
      limb.rotation.z = -Math.cos(a) * 0.65;
      limb.rotation.x = Math.sin(a) * 0.65;
      g.add(limb);
    }

    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const r = (i < 3 ? 0.5 : 1.55) * scale;
      const card = new THREE.Mesh(new THREE.PlaneGeometry(4.4 * scale, 4.0 * scale), neemCardMat);
      card.position.set(Math.cos(a) * r, canopyCenterY + (i % 3 - 1) * 0.7 * scale, Math.sin(a) * r);
      card.rotation.y = a + i * 0.7;
      card.rotation.x = (i % 2 === 0 ? 0.25 : -0.35);
      card.castShadow = false;
      g.add(card);
    }
    scene.add(g);
  }

  // Scatter palm trees along Arabian Sea coast, Dwarka Beach, Shivrajpur, Gomti bank, Bet Dwarka
  let seed = 8821;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };

  for (let i = 0; i < 65; i++) {
    const x = -112 + (rnd() - 0.5) * 44;
    const z = -280 + rnd() * 410;
    if (distToRoad(x, z).edgeDist < 4.5) continue;
    addPalmTree(x, z, 0.85 + rnd() * 0.45);
  }
  // Bet Dwarka palms
  for (let i = 0; i < 18; i++) {
    const x = -340 + (rnd() - 0.5) * 110;
    const z = -360 + (rnd() - 0.5) * 100;
    if (distToRoad(x, z).edgeDist < 4.5) continue;
    addPalmTree(x, z, 0.9 + rnd() * 0.35);
  }
  // Neem & banyan shade trees around town outskirts, temple edges, Rukmini, Nageshwar, Gopi Talav
  for (let i = 0; i < 42; i++) {
    const x = -40 + rnd() * 290;
    const z = -270 + rnd() * 400;
    if (distToRoad(x, z).edgeDist < 5.5) continue;
    if (Math.abs(x) < 30 && Math.abs(z) < 36) continue;
    if (x > -80 && x < 105 && z > -108 && z < -34) continue;
    addNeemTree(x, z, 0.9 + rnd() * 0.5);
  }
  // Coastal rocks near Bhadkeshwar & shoreline
  for (let i = 0; i < 36; i++) {
    const rx = i < 16 ? (-162 + (rnd() - 0.5) * 42) : (-128 + (rnd() - 0.5) * 32);
    const rz = i < 16 ? (-206 + (rnd() - 0.5) * 42) : (-220 + rnd() * 280);
    const ry = getTerrainHeight(rx, rz);
    if (ry < -1.0 || ry > 2.2) continue;
    const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(1.2 + rnd() * 2.2, 1), rockMat);
    rock.scale.set(1.3, 0.65, 1.1);
    rock.position.set(rx, ry + 0.1, rz);
    rock.rotation.set(rnd(), rnd(), rnd());
    rock.castShadow = true;
    rock.receiveShadow = true;
    scene.add(rock);
  }

  // === FEEDABLE COWS (respectful sacred cattle resting near ghat/bazaar/beach) ===
  const cowSpots = [
    [-22, 34], [24, 34], [-42, -34], [-108, -14], [148, -142], [110, 118]
  ];
  for (const [cx, cz] of cowSpots) {
    const cow = buildCow(cx, cz);
    scene.add(cow.group);
    cows.push(cow);
  }

  // === PEACOCKS ===
  for (const [px, pz] of [[-105, -30], [166, -158], [192, -234], [-335, -340]]) {
    const pc = buildPeacock(px, pz);
    scene.add(pc.group);
    peacocks.push(pc);
  }

  // === SOARING SEAGULLS ===
  const gullMat = new THREE.MeshBasicMaterial({ color: '#e6e2da', side: THREE.DoubleSide });
  for (let i = 0; i < 16; i++) {
    const g = new THREE.Group();
    const lw = new THREE.Mesh(new THREE.PlaneGeometry(0.95, 0.25), gullMat);
    lw.position.x = -0.45;
    const rw = new THREE.Mesh(new THREE.PlaneGeometry(0.95, 0.25), gullMat);
    rw.position.x = 0.45;
    g.add(lw, rw);
    const orbitR = 25 + rnd() * 90;
    const center = i % 2 === 0 ? { x: -115, z: -20 } : { x: 0, z: 55 };
    seagulls.push({ group: g, lw, rw, center, r: orbitR, y: 18 + rnd() * 20, speed: 0.22 + rnd() * 0.25, phase: rnd() * 6.28 });
    scene.add(g);
  }

  // === 24 COLLECTIBLE GLOWING SHANKHS across real Dwarka POIs ===
  const shankhMat = new THREE.MeshStandardMaterial({
    color: '#fff6e0',
    emissive: '#e6b85a',
    emissiveIntensity: 0.85,
    roughness: 0.22,
  });
  const shankhCoords = [
    ...POIS.map(p => ({ x: p.x + 6, z: p.z + 6, poi: p.name })),
    { x: 42, z: -90, poi: 'Teen Batti Chowk' },
    { x: 10, z: -64, poi: 'Main Bazaar' },
    { x: 188, z: -30, poi: 'Railway Station' },
    { x: -12, z: 48, poi: 'Gomti Steps' },
    { x: -130, z: -132, poi: 'Lighthouse Road' },
    { x: 96, z: -56, poi: 'Auto Garage' },
  ].slice(0, 24);

  shankhCoords.forEach((sc, idx) => {
    const sy = Math.max(1.2, getTerrainHeight(sc.x, sc.z)) + 1.05;
    const m = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.72, 10), shankhMat);
    m.rotation.z = Math.PI * 0.35;
    m.position.set(sc.x, sy, sc.z);
    scene.add(m);
    shankhs.push({ id: idx, mesh: m, x: sc.x, y: sy, z: sc.z, collected: false, poi: sc.poi });
  });

  // === SUBMERGED ANCIENT DWARKA RUINS (west offshore for diving mini-game) ===
  const ruinMat = makePBRMaterial('sandstone', { color: '#6b7268', roughness: 0.9 });
  for (let i = 0; i < 12; i++) {
    const rx = -195 - (i % 4) * 14;
    const rz = -40 + Math.floor(i / 4) * 16;
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 1.1, 3.2 + (i % 3), 8), ruinMat);
    col.position.set(rx, -1.9, rz);
    scene.add(col);
    if (i < 5) {
      const box = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.65, 0.65), new THREE.MeshStandardMaterial({ color: '#c89e48', metalness: 0.6, roughness: 0.3 }));
      box.position.set(rx + 2, -2.5, rz);
      scene.add(box);
      underwaterTreasures.push({ x: rx + 2, z: rz, mesh: box, found: false });
    }
  }

  function update(elapsed) {
    // Animate seagulls
    for (const s of seagulls) {
      const a = elapsed * s.speed + s.phase;
      s.group.position.set(s.center.x + Math.cos(a) * s.r, s.y + Math.sin(elapsed * 1.1 + s.phase) * 1.4, s.center.z + Math.sin(a) * s.r);
      s.group.rotation.y = -a;
      const flap = Math.sin(elapsed * 7.5 + s.phase) * 0.45;
      s.lw.rotation.z = flap;
      s.rw.rotation.z = -flap;
    }
    // Gentle cow head bob
    for (const c of cows) {
      c.head.rotation.x = Math.sin(elapsed * 0.9 + c.phase) * 0.14;
    }
    // Peacock tail shimmer
    for (const p of peacocks) {
      p.tail.rotation.y = Math.sin(elapsed * 1.2 + p.phase) * 0.18;
    }
    // Bobbing shankhs
    for (const sk of shankhs) {
      if (!sk.collected) {
        sk.mesh.visible = true;
        sk.mesh.rotation.y = elapsed * 1.6 + sk.id;
        sk.mesh.position.y = sk.y + Math.sin(elapsed * 2.2 + sk.id) * 0.22;
      } else {
        sk.mesh.visible = false;
      }
    }
  }

  return { cows, peacocks, shankhs, underwaterTreasures, update };
}

function buildCow(x, z) {
  const y = getTerrainHeight(x, z);
  const g = new THREE.Group();
  g.position.set(x, y, z);
  g.rotation.y = Math.sin(x) * 2.4;
  const fur = new THREE.MeshStandardMaterial({ color: '#ddd5c5', roughness: 0.92 });
  const spot = new THREE.MeshStandardMaterial({ color: '#8f7d6a', roughness: 0.92 });
  const body = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.78, 1.55), fur);
  body.position.y = 1.05;
  body.castShadow = true;
  const hump = new THREE.Mesh(new THREE.SphereGeometry(0.28, 8, 8), spot);
  hump.position.set(0, 1.48, 0.35);
  const head = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.42, 0.56), fur);
  head.position.set(0, 1.24, 0.95);
  for (const [lx, lz] of [[-0.25, 0.55], [0.25, 0.55], [-0.25, -0.55], [0.25, -0.55]]) {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.06, 0.85, 6), fur);
    leg.position.set(lx, 0.42, lz);
    g.add(leg);
  }
  const hornMat = new THREE.MeshStandardMaterial({ color: '#453b31', roughness: 0.6 });
  for (const s of [-0.14, 0.14]) {
    const h = new THREE.Mesh(new THREE.ConeGeometry(0.04, 0.22, 6), hornMat);
    h.position.set(s, 0.26, -0.05);
    h.rotation.z = s * -2;
    head.add(h);
  }
  g.add(body, hump, head);
  return { group: g, head, x, z, fed: false, phase: x * 0.5 };
}

function buildPeacock(x, z) {
  const y = getTerrainHeight(x, z);
  const g = new THREE.Group();
  g.position.set(x, y, z);
  const blue = new THREE.MeshStandardMaterial({ color: '#1b4f6e', roughness: 0.42, metalness: 0.25 });
  const green = new THREE.MeshStandardMaterial({ color: '#2b6a4f', roughness: 0.55 });
  const body = new THREE.Mesh(new THREE.SphereGeometry(0.26, 8, 8), blue);
  body.scale.set(0.85, 0.8, 1.4);
  body.position.y = 0.58;
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.09, 0.55, 6), blue);
  neck.position.set(0, 0.9, 0.28);
  const tail = new THREE.Mesh(new THREE.PlaneGeometry(0.95, 1.45), green);
  tail.position.set(0, 0.55, -0.82);
  tail.rotation.x = -1.25;
  g.add(body, neck, tail);
  return { group: g, tail, phase: z * 0.3 };
}
