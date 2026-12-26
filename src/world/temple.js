import * as THREE from 'three';
import { WORLD } from '../config.js';
import { makePBRMaterial, textures } from './textures.js';
import { mergeStaticMeshes } from './batcher.js';

// HERO LANDMARK: Dwarkadhish Temple (Jagat Mandir) — Exterior + Walkable Enterable Interior!
// Authentic Chaulukya/Nagara limestone architecture on raised plinth:
// - 5-storey pillared Sabha Mandapa overlooking courtyard
// - Carved multi-tiered Shikhara with urushringa miniature spires, amalaka, kalasha & animated saffron Dhwaja flag
// - Moksha Dwar (north) & Swarg Dwar (south) with 56 stone steps descending to Gomti Ghat
// - Enterable courtyard -> Sabha Mandapa -> Silver Doors -> Garbhagriha with respectful Dwarkadhish Murti
// - Ringable hanging brass bells, animated Aarti priest with glowing thali, floating Gomti diyas at night
export function buildDwarkadhishTemple(scene) {
  const group = new THREE.Group();
  const baseY = WORLD.templePlinthY;
  group.position.set(0, baseY, 0);

  const stoneWarm = makePBRMaterial('sandstone', { color: '#dccab0', roughness: 0.82, normalScale: 0.9, repX: 3, repY: 2 });
  const stoneTrim = makePBRMaterial('sandstone', { color: '#c4ab8a', roughness: 0.78, normalScale: 1.0, repX: 4, repY: 1 });
  const stoneDark = makePBRMaterial('sandstone', { color: '#9e8669', roughness: 0.86, normalScale: 0.95, repX: 2, repY: 2 });
  const marbleFloor = makePBRMaterial('marble', { color: '#eae3d6', roughness: 0.24, metalness: 0.05, repX: 6, repY: 6 });
  const goldMat = new THREE.MeshStandardMaterial({ color: '#d4a348', roughness: 0.28, metalness: 0.78 });
  const silverMat = new THREE.MeshStandardMaterial({ color: '#cfd3d6', roughness: 0.22, metalness: 0.85 });
  const brassMat = new THREE.MeshStandardMaterial({ color: '#c2923d', roughness: 0.32, metalness: 0.72 });
  const darkStone = new THREE.MeshStandardMaterial({ color: '#27292e', roughness: 0.34, metalness: 0.12 });
  const diyaGlowMat = new THREE.MeshStandardMaterial({ color: '#ffcc55', emissive: '#ff8a18', emissiveIntensity: 3.2, roughness: 0.15 });

  // === INNER COURTYARD MARBLE FLOOR ===
  const innerFloor = new THREE.Mesh(new THREE.BoxGeometry(28, 0.22, 26), marbleFloor);
  innerFloor.position.set(0, 0.1, 0);
  innerFloor.receiveShadow = true;
  group.add(innerFloor);

  // Subtle decorative rangoli near entrance
  const rangoli = new THREE.Mesh(
    new THREE.PlaneGeometry(3.4, 3.4),
    new THREE.MeshBasicMaterial({ map: textures.rangoli, transparent: true, depthWrite: false })
  );
  rangoli.rotation.x = -Math.PI / 2;
  rangoli.position.set(0, 0.23, 12.2);
  group.add(rangoli);

  // === PERIMETER COURTYARD WALLS (low ornate parapets with open gateways) ===
  const wallH = 3.2;
  // South wall split around Swarg Dwar entrance
  for (const sx of [-12.5, 12.5]) {
    const w = new THREE.Mesh(new THREE.BoxGeometry(11, wallH, 1.1), stoneWarm);
    w.position.set(sx, wallH * 0.5, 18.5);
    w.castShadow = true;
    w.receiveShadow = true;
    group.add(w);
    const cap = new THREE.Mesh(new THREE.BoxGeometry(11.4, 0.35, 1.45), stoneTrim);
    cap.position.set(sx, wallH + 0.16, 18.5);
    group.add(cap);
  }
  // North wall split around Moksha Dwar entrance
  for (const sx of [-12.5, 12.5]) {
    const w = new THREE.Mesh(new THREE.BoxGeometry(11, wallH, 1.1), stoneWarm);
    w.position.set(sx, wallH * 0.5, -18.5);
    w.castShadow = true;
    w.receiveShadow = true;
    group.add(w);
    const cap = new THREE.Mesh(new THREE.BoxGeometry(11.4, 0.35, 1.45), stoneTrim);
    cap.position.set(sx, wallH + 0.16, -18.5);
    group.add(cap);
  }
  // West & East perimeter walls
  for (const ex of [-18.5, 18.5]) {
    const w = new THREE.Mesh(new THREE.BoxGeometry(1.1, wallH, 38), stoneWarm);
    w.position.set(ex, wallH * 0.5, 0);
    w.castShadow = true;
    group.add(w);
    const cap = new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.35, 38.4), stoneTrim);
    cap.position.set(ex, wallH + 0.16, 0);
    group.add(cap);
  }

  // Carved Torana Gateways: Swarg Dwar (South) & Moksha Dwar (North)
  buildGateway(group, 0, 18.5, stoneWarm, stoneTrim, goldMat);
  buildGateway(group, 0, -18.5, stoneWarm, stoneTrim, goldMat);

  // === MAIN SABHA MANDAPA (Open, walkable pillared hall — z: -1 to +10) ===
  const mandapaY = 0.2;
  // Walkable raised platform
  const mandapaBase = new THREE.Mesh(new THREE.BoxGeometry(15.5, 0.32, 18), stoneTrim);
  mandapaBase.position.set(0, 0.16, 1.0);
  mandapaBase.receiveShadow = true;
  group.add(mandapaBase);

  // Outer carved pillars (leaves wide 4.8m central aisle completely OPEN to walk inside!)
  const pillarPositions = [];
  for (const px of [-6.2, -3.1, 3.1, 6.2]) {
    for (const pz of [8.2, 4.2, 0.2, -3.6]) {
      // Leave interior spacious around garbhagriha
      if (Math.abs(px) < 4 && pz < 1) continue;
      pillarPositions.push([px, pz]);
      const p = createCarvedPillar(5.8, stoneWarm, stoneDark);
      p.position.set(px, mandapaY, pz);
      group.add(p);
    }
  }

  // Decorative stepped Sabha Mandapa ceiling + exterior 5-tier Chaulukya gallery stories
  const gallery = new THREE.Mesh(new THREE.BoxGeometry(15.8, 0.9, 12.2), stoneTrim);
  gallery.position.set(0, 6.2, 3.6);
  gallery.castShadow = true;
  group.add(gallery);

  // Multi-tiered Lad-mala stepped pyramidal roof over Sabha Mandapa (Samvarana style!)
  for (let tier = 0; tier < 5; tier++) {
    const s = 14.5 - tier * 2.1;
    const h = 1.25;
    const ty = 7.0 + tier * 1.18;
    const tBox = new THREE.Mesh(new THREE.BoxGeometry(s, h, s * 0.84), tier % 2 === 0 ? stoneWarm : stoneTrim);
    tBox.position.set(0, ty, 3.6);
    tBox.castShadow = true;
    tBox.receiveShadow = true;
    group.add(tBox);
    // Miniature bell-shaped rooflets along cornice
    if (tier < 4) {
      for (const sx of [-1, 1]) {
        const cap = new THREE.Mesh(new THREE.ConeGeometry(0.65, 1.0, 8), stoneDark);
        cap.position.set(sx * (s * 0.45), ty + h * 0.65, 3.6 + s * 0.34);
        group.add(cap);
      }
    }
  }
  const mandapaKalash = new THREE.Mesh(new THREE.SphereGeometry(0.58, 12, 10), goldMat);
  mandapaKalash.position.set(0, 13.4, 3.6);
  group.add(mandapaKalash);

  // === GARBHAGRIHA (Inner Sanctum — z: -10.5 to -1.5, OPEN south side facing player!) ===
  const garbhaFloor = new THREE.Mesh(new THREE.BoxGeometry(11, 0.42, 9.2), marbleFloor);
  garbhaFloor.position.set(0, 0.21, -6.0);
  garbhaFloor.receiveShadow = true;
  group.add(garbhaFloor);

  // Thick carved stone walls on North, West, East (South is wide open with silver doors flung open!)
  const gWallH = 7.8;
  const northWall = new THREE.Mesh(new THREE.BoxGeometry(11.4, gWallH, 1.1), stoneWarm);
  northWall.position.set(0, gWallH * 0.5, -10.6);
  northWall.castShadow = true;
  group.add(northWall);
  for (const wx of [-5.4, 5.4]) {
    const sw = new THREE.Mesh(new THREE.BoxGeometry(1.1, gWallH, 9.4), stoneWarm);
    sw.position.set(wx, gWallH * 0.5, -6.0);
    sw.castShadow = true;
    group.add(sw);
  }
  // Upper lintel above open silver doors
  const frontLintel = new THREE.Mesh(new THREE.BoxGeometry(11.6, 2.2, 1.2), stoneTrim);
  frontLintel.position.set(0, 6.7, -1.6);
  group.add(frontLintel);
  for (const sx of [-3.9, 3.9]) {
    const jamb = new THREE.Mesh(new THREE.BoxGeometry(3.4, 5.6, 1.15), stoneWarm);
    jamb.position.set(sx, 2.8, -1.6);
    group.add(jamb);
  }

  // Ornate open SILVER DOORS framing the darshan view
  for (const side of [-1, 1]) {
    const door = new THREE.Mesh(new THREE.BoxGeometry(1.45, 4.7, 0.16), silverMat);
    door.position.set(side * 2.15, 2.55, -1.1);
    door.rotation.y = side * -1.08;
    group.add(door);
  }

  // === HERO SHIKHARA (Towering 5-storey Nagara/Chaulukya spire over Garbhagriha) ===
  const shikharaGroup = new THREE.Group();
  shikharaGroup.position.set(0, 7.6, -6.0);
  const sTiers = 12;
  for (let i = 0; i < sTiers; i++) {
    const t = i / (sTiers - 1);
    // Graceful curvilinear Rekha-prasada curve
    const rad = 6.2 * Math.pow(1 - t * 0.72, 0.82);
    const tierH = 2.05;
    const ty = i * 1.9;
    const mat = i % 3 === 0 ? stoneTrim : (i % 2 === 0 ? stoneWarm : stoneDark);
    const core = new THREE.Mesh(new THREE.BoxGeometry(rad * 1.85, tierH, rad * 1.85), mat);
    core.position.y = ty;
    core.castShadow = true;
    core.receiveShadow = true;
    shikharaGroup.add(core);

    // Projecting Ratha offsets giving real carved temple depth
    for (const rot of [0, Math.PI / 2, Math.PI, -Math.PI / 2]) {
      const ratha = new THREE.Mesh(new THREE.BoxGeometry(rad * 0.85, tierH * 0.94, rad * 2.08), mat);
      ratha.position.y = ty;
      ratha.rotation.y = rot;
      shikharaGroup.add(ratha);
    }

    // Urushringa miniature spires clustered around lower/mid tiers
    if (i > 0 && i < 8 && i % 2 === 1) {
      for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
          const mini = new THREE.Mesh(new THREE.ConeGeometry(rad * 0.24, 3.2 - t * 1.2, 8), stoneTrim);
          mini.position.set(sx * rad * 0.76, ty + 1.2, sz * rad * 0.76);
          shikharaGroup.add(mini);
        }
      }
    }
  }
  // Ribbed Amalaka stone disc + Golden Kalasha finial
  const topY = sTiers * 1.9;
  const amalaka = new THREE.Mesh(new THREE.CylinderGeometry(2.15, 2.15, 1.05, 16), stoneTrim);
  amalaka.position.y = topY + 0.5;
  const kalasha1 = new THREE.Mesh(new THREE.SphereGeometry(0.95, 14, 10), goldMat);
  kalasha1.position.y = topY + 1.85;
  const kalasha2 = new THREE.Mesh(new THREE.ConeGeometry(0.48, 2.2, 10), goldMat);
  kalasha2.position.y = topY + 3.4;
  shikharaGroup.add(amalaka, kalasha1, kalasha2);

  // Flagstaff + Animated billowing 52-gaj saffron & red Dhwaja flag!
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.12, 9.5, 6), goldMat);
  pole.position.set(0.6, topY + 6.5, 0);
  shikharaGroup.add(pole);

  const flagGeo = new THREE.PlaneGeometry(7.8, 2.8, 12, 4);
  flagGeo.translate(3.9, 0, 0);
  const flagMat = new THREE.MeshStandardMaterial({
    color: '#d97228',
    emissive: '#6e2806',
    emissiveIntensity: 0.22,
    roughness: 0.75,
    side: THREE.DoubleSide,
  });
  const flagMesh = new THREE.Mesh(flagGeo, flagMat);
  flagMesh.position.set(0.6, topY + 9.4, 0);
  shikharaGroup.add(flagMesh);
  group.add(shikharaGroup);

  // === RESPECTFUL DWARKADHISH MURTI ON GOLDEN THRONE ===
  const shrine = buildDwarkadhishMurti(darkStone, goldMat, diyaGlowMat, brassMat);
  shrine.position.set(0, 0.42, -7.6);
  group.add(shrine);

  // Warm sacred sanctum illumination so murti & golden arch gleam inside!
  const sanctumLight = new THREE.PointLight('#ffbd68', 22, 18, 1.5);
  sanctumLight.position.set(0, 3.8, -5.2);
  group.add(sanctumLight);
  const mandapaLight = new THREE.PointLight('#ffcf86', 10, 20, 1.6);
  mandapaLight.position.set(0, 4.4, 3.4);
  group.add(mandapaLight);

  // === RINGABLE HANGING BRASS BELLS ===
  const bells = [];
  for (const bx of [-1.75, 1.75]) {
    const chain = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 2.3, 6), brassMat);
    chain.position.set(bx, 4.65, 5.2);
    const bellPivot = new THREE.Group();
    bellPivot.position.set(bx, 3.55, 5.2);
    const bellBody = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.34, 0.56, 12), brassMat);
    bellBody.position.y = -0.28;
    const clapper = new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 8), goldMat);
    clapper.position.y = -0.52;
    bellPivot.add(bellBody, clapper);
    group.add(chain, bellPivot);
    bells.push({ pivot: bellPivot, amp: 0, phase: 0, worldPos: new THREE.Vector3(bx, baseY + 2.8, 5.2) });
  }

  // === ANIMATED AARTI THALI (held by priest in sanctum) ===
  const aartiThali = new THREE.Group();
  const plate = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.22, 0.04, 14), brassMat);
  const flame = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.19, 8), diyaGlowMat);
  flame.position.y = 0.12;
  const aartiPt = new THREE.PointLight('#ffaa38', 5, 6, 1.6);
  aartiPt.position.y = 0.2;
  aartiThali.add(plate, flame, aartiPt);
  aartiThali.position.set(1.4, 2.1, -5.0);
  group.add(aartiThali);

  // === 56 STONE STEPS (SWARG DWAR south down to Gomti Ghat) ===
  const ghatGroup = new THREE.Group();
  const numSteps = 28; // paired visually as 56 steps
  for (let i = 0; i < numSteps; i++) {
    const t = i / (numSteps - 1);
    const sy = (baseY + 0.12) * (1 - t) + 0.62 * t;
    const sz = 19.2 + t * 23.0;
    const step = new THREE.Mesh(new THREE.BoxGeometry(12.6, sy + 0.8, 1.15), i % 2 === 0 ? stoneWarm : stoneTrim);
    step.position.set(0, (sy - 0.8) * 0.5 + 0.36, sz);
    step.receiveShadow = true;
    ghatGroup.add(step);
  }
  // Ghat side stone balustrades
  for (const sx of [-6.5, 6.5]) {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(0.82, 1.45, 24.4), stoneTrim);
    rail.position.set(sx, baseY * 0.52 + 0.72, 30.7);
    rail.rotation.x = Math.atan2(baseY - 0.62, 23);
    ghatGroup.add(rail);
  }
  // Moksha Dwar North steps (down to Temple Road)
  for (let i = 0; i < 10; i++) {
    const t = i / 9;
    const sy = baseY * (1 - t) + 2.1 * t;
    const sz = -19.2 - t * 10.5;
    const step = new THREE.Mesh(new THREE.BoxGeometry(10.5, sy, 1.25), stoneWarm);
    step.position.set(0, sy * 0.5, sz);
    step.receiveShadow = true;
    ghatGroup.add(step);
  }
  // Gomti Ghat waterside stone platform
  const ghatDeck = new THREE.Mesh(new THREE.BoxGeometry(64, 1.2, 16), stoneTrim);
  ghatDeck.position.set(-10, 0.25, 48);
  ghatDeck.receiveShadow = true;
  ghatGroup.add(ghatDeck);

  // Small ornate ghat pavilions (chhatris) with carved chhajja eaves & stepped dome cornice
  for (const cx of [-26, -14, 10]) {
    const ch = new THREE.Group();
    ch.position.set(cx, 0.85, 51);
    const cBase = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.32, 3.8), stoneDark);
    cBase.position.y = 0.16;
    ch.add(cBase);
    for (const px of [-1.4, 1.4]) {
      for (const pz of [-1.4, 1.4]) {
        const p = createCarvedPillar(3.1, stoneWarm, stoneDark, 0.16);
        p.position.set(px, 0.22, pz);
        ch.add(p);
      }
    }
    const eave = new THREE.Mesh(new THREE.BoxGeometry(4.35, 0.22, 4.35), stoneDark);
    eave.position.y = 3.25;
    const drum = new THREE.Mesh(new THREE.CylinderGeometry(1.75, 1.9, 0.55, 12), stoneWarm);
    drum.position.y = 3.55;
    const dome = new THREE.Mesh(new THREE.SphereGeometry(1.95, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.56), stoneTrim);
    dome.position.y = 3.72;
    const finBase = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.48, 0.22, 10), goldMat);
    finBase.position.y = 5.65;
    const fin = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.95, 8), goldMat);
    fin.position.y = 6.18;
    ch.add(eave, drum, dome, finBase, fin);
    ghatGroup.add(ch);
  }

  // Floating glowing diyas on Gomti creek at night / evening
  const diyaPositions = [];
  const diyaMeshes = [];
  for (let i = 0; i < 28; i++) {
    const dx = -42 + (i * 2.9) + Math.sin(i * 1.7) * 2.5;
    const dz = 59 + Math.cos(i * 2.1) * 7.5;
    const dGroup = new THREE.Group();
    const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.11, 0.08, 8), stoneDark);
    const f = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.16, 6), diyaGlowMat);
    f.position.y = 0.1;
    dGroup.add(bowl, f);
    dGroup.position.set(dx, 0.08, dz);
    ghatGroup.add(dGroup);
    diyaMeshes.push(dGroup);
    diyaPositions.push({ x: dx, z: dz, phase: i * 0.9 });
  }

  // Falling marigold petal shower pool (triggered by temple blessing / mod confetti!)
  const petalCount = 120;
  const petalGeo = new THREE.PlaneGeometry(0.14, 0.14);
  const petalMat = new THREE.MeshBasicMaterial({ color: '#e88a24', side: THREE.DoubleSide });
  const petalMesh = new THREE.InstancedMesh(petalGeo, petalMat, petalCount);
  petalMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  const petals = [];
  const dummy = new THREE.Object3D();
  for (let i = 0; i < petalCount; i++) {
    petals.push({ x: 0, y: -50, z: 0, vx: 0, vy: 0, vz: 0, life: 0 });
    dummy.position.set(0, -50, 0);
    dummy.updateMatrix();
    petalMesh.setMatrixAt(i, dummy.matrix);
  }
  scene.add(petalMesh);

  // Merge ~280 static carved temple stones/pillars/shikhara tiers into ~8 draw calls!
  mergeStaticMeshes(null, group, {
    localSpace: true,
    skip: [flagMesh, aartiThali, ...bells.map(b => b.pivot)],
  });
  mergeStaticMeshes(null, ghatGroup, {
    localSpace: true,
    skip: [...diyaMeshes],
  });

  scene.add(group);
  scene.add(ghatGroup);

  function triggerPetals(origin) {
    for (let i = 0; i < petalCount; i++) {
      petals[i] = {
        x: origin.x + (Math.random() - 0.5) * 6,
        y: origin.y + 3.5 + Math.random() * 2.5,
        z: origin.z + (Math.random() - 0.5) * 6,
        vx: (Math.random() - 0.5) * 1.4,
        vy: -0.9 - Math.random() * 1.2,
        vz: (Math.random() - 0.5) * 1.4,
        life: 3.5 + Math.random() * 2.0,
      };
    }
  }

  function ringNearestBell() {
    for (const b of bells) b.amp = 0.45;
  }

  const flagBasePos = flagGeo.attributes.position.array.slice();

  function update(elapsed, dt, nightFactor, isFestival) {
    // Animate saffron Dhwaja flag billowing in Arabian Sea breeze
    const fp = flagGeo.attributes.position;
    for (let i = 0; i < fp.count; i++) {
      const bx = flagBasePos[i * 3];
      const by = flagBasePos[i * 3 + 1];
      const flex = bx / 7.8;
      const wave = Math.sin(elapsed * 3.8 - bx * 0.9) * 0.58 * flex;
      const droop = -flex * flex * 0.45;
      fp.setZ(i, wave);
      fp.setY(i, by + droop + Math.sin(elapsed * 2.3 + bx) * 0.1 * flex);
    }
    fp.needsUpdate = true;

    // Circular Aarti motion in front of Dwarkadhish murti
    aartiThali.position.set(
      1.3 + Math.sin(elapsed * 1.6) * 0.42,
      2.15 + Math.cos(elapsed * 1.6) * 0.46,
      -5.0
    );

    // Ringing brass bells pendulum decay
    for (const b of bells) {
      if (b.amp > 0.005) {
        b.phase += dt * 7.5;
        b.amp *= Math.pow(0.28, dt);
        b.pivot.rotation.z = Math.sin(b.phase) * b.amp;
      } else {
        b.pivot.rotation.z = 0;
      }
    }

    // Sanctum & diya glow intensify at dusk/night
    sanctumLight.intensity = 18 + nightFactor * 18;
    mandapaLight.intensity = 8 + nightFactor * 14;
    diyaGlowMat.emissiveIntensity = 1.4 + nightFactor * 2.0 + Math.sin(elapsed * 8.0) * 0.25;

    // Floating Gomti diyas gently bob on water
    const showDiyas = nightFactor > 0.15 || isFestival;
    for (let i = 0; i < diyaMeshes.length; i++) {
      const d = diyaMeshes[i];
      d.visible = showDiyas;
      if (showDiyas) {
        const dp = diyaPositions[i];
        d.position.y = 0.08 + Math.sin(elapsed * 1.5 + dp.phase) * 0.06;
        d.position.x = dp.x + Math.sin(elapsed * 0.3 + dp.phase) * 0.4;
      }
    }

    // Update falling marigold petals
    let anyActive = false;
    for (let i = 0; i < petalCount; i++) {
      const p = petals[i];
      if (p.life > 0) {
        anyActive = true;
        p.life -= dt;
        p.x += (p.vx + Math.sin(elapsed * 3 + i) * 0.5) * dt;
        p.y += p.vy * dt;
        p.z += (p.vz + Math.cos(elapsed * 2.5 + i) * 0.4) * dt;
        dummy.position.set(p.x, p.y, p.z);
        dummy.rotation.set(elapsed * 2 + i, elapsed * 1.5, i);
        dummy.scale.setScalar(1);
        dummy.updateMatrix();
        petalMesh.setMatrixAt(i, dummy.matrix);
      }
    }
    if (anyActive) petalMesh.instanceMatrix.needsUpdate = true;
  }

  return { group, bells, update, triggerPetals, ringNearestBell };
}

function createCarvedPillar(height, mainMat, darkMat, r = 0.28) {
  const g = new THREE.Group();
  const base = new THREE.Mesh(new THREE.BoxGeometry(r * 2.9, 0.55, r * 2.9), darkMat);
  base.position.y = 0.275;
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.85, r, height - 1.25, 8), mainMat);
  shaft.position.y = 0.55 + (height - 1.25) * 0.5;
  shaft.castShadow = true;
  const band = new THREE.Mesh(new THREE.CylinderGeometry(r * 1.12, r * 1.12, 0.32, 8), darkMat);
  band.position.y = height * 0.56;
  const cap = new THREE.Mesh(new THREE.BoxGeometry(r * 3.1, 0.7, r * 3.1), darkMat);
  cap.position.y = height - 0.35;
  g.add(base, shaft, band, cap);
  return g;
}

function buildGateway(parent, x, z, warm, trim, gold) {
  const gw = new THREE.Group();
  gw.position.set(x, 0, z);
  for (const s of [-1, 1]) {
    const pier = new THREE.Mesh(new THREE.BoxGeometry(2.2, 6.2, 2.4), warm);
    pier.position.set(s * 5.2, 3.1, 0);
    pier.castShadow = true;
    gw.add(pier);
  }
  const lintel = new THREE.Mesh(new THREE.BoxGeometry(13.6, 1.8, 2.8), trim);
  lintel.position.y = 6.8;
  lintel.castShadow = true;
  gw.add(lintel);
  const crown = new THREE.Mesh(new THREE.BoxGeometry(9.6, 1.4, 2.2), warm);
  crown.position.y = 8.4;
  const dome = new THREE.Mesh(new THREE.SphereGeometry(1.7, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.5), trim);
  dome.position.y = 9.1;
  const kalash = new THREE.Mesh(new THREE.ConeGeometry(0.32, 1.2, 8), gold);
  kalash.position.y = 11.2;
  gw.add(crown, dome, kalash);
  parent.add(gw);
}

// Respectful, ornate Dwarkadhish (Lord Krishna) murti on golden Simhasana throne
function buildDwarkadhishMurti(darkStone, goldMat, diyaGlowMat, brassMat) {
  const s = new THREE.Group();

  // Raised marble & gold throne pedestal (Simhasana)
  const plinth = new THREE.Mesh(new THREE.BoxGeometry(4.2, 1.15, 2.3), new THREE.MeshStandardMaterial({ color: '#c4b8a6', roughness: 0.35 }));
  plinth.position.y = 0.575;
  const throneSeat = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.32, 1.8), goldMat);
  throneSeat.position.y = 1.28;
  s.add(plinth, throneSeat);

  // Golden Prabhavali ornamental arch behind murti
  const arch = new THREE.Mesh(new THREE.TorusGeometry(1.85, 0.16, 10, 28, Math.PI), goldMat);
  arch.position.set(0, 2.85, -0.45);
  s.add(arch);
  for (const sx of [-1.85, 1.85]) {
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.14, 1.65, 8), goldMat);
    col.position.set(sx, 2.05, -0.45);
    s.add(col);
  }
  const archTop = new THREE.Mesh(new THREE.SphereGeometry(0.24, 10, 10), goldMat);
  archTop.position.set(0, 4.78, -0.45);
  s.add(archTop);

  // Dark carved stone figure (4 arms, dignified standing posture)
  const murti = new THREE.Group();
  murti.position.y = 1.44;

  // Lotus base
  const lotus = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.62, 0.18, 12), goldMat);
  lotus.position.y = 0.09;
  murti.add(lotus);

  // Draped yellow pitambar dhoti
  const pitambar = new THREE.MeshStandardMaterial({ color: '#e2aa32', roughness: 0.45, metalness: 0.15 });
  const legs = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.38, 1.05, 12), pitambar);
  legs.position.y = 0.68;
  murti.add(legs);

  // Torso (black Shaligram stone)
  const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.25, 0.85, 12), darkStone);
  torso.position.y = 1.52;
  murti.add(torso);

  // Marigold garland (vaijayanti mala)
  const malaMat = new THREE.MeshStandardMaterial({ color: '#e87f1e', roughness: 0.72 });
  const mala = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.085, 8, 18), malaMat);
  mala.position.set(0, 1.52, 0.2);
  mala.rotation.x = 0.22;
  mala.scale.set(0.95, 1.5, 0.6);
  murti.add(mala);

  // Head
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.27, 14, 12), darkStone);
  head.position.y = 2.18;
  murti.add(head);

  // Subtle golden tilak on forehead
  const tilak = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.11, 0.02), goldMat);
  tilak.position.set(0, 2.24, 0.255);
  murti.add(tilak);

  // Tall Mukut golden crown with peacock feather (Morpankh)
  const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.26, 0.56, 12), goldMat);
  crown.position.y = 2.58;
  murti.add(crown);
  const featherStem = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.52, 6), goldMat);
  featherStem.position.set(0.16, 2.88, 0.04);
  featherStem.rotation.z = -0.3;
  const featherEye = new THREE.Mesh(
    new THREE.SphereGeometry(0.11, 10, 8),
    new THREE.MeshStandardMaterial({ color: '#1b6d6e', emissive: '#0c3b3d', emissiveIntensity: 0.5, roughness: 0.3 })
  );
  featherEye.position.set(0.26, 3.12, 0.06);
  featherEye.scale.set(0.85, 1.2, 0.35);
  murti.add(featherStem, featherEye);

  // 4 Arms: upper-left Shankh (conch), upper-right Sudarshan Chakra, lower arms holding Flute (bansuri)
  const makeArm = (sx, sy, rotZ, rotX = 0) => {
    const a = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.085, 0.72, 8), darkStone);
    a.position.set(sx, sy, 0.05);
    a.rotation.z = rotZ;
    a.rotation.x = rotX;
    return a;
  };
  murti.add(makeArm(-0.46, 1.88, 0.55));
  murti.add(makeArm(0.46, 1.88, -0.55));
  murti.add(makeArm(-0.36, 1.48, 0.32, 0.7));
  murti.add(makeArm(0.36, 1.48, -0.32, 0.7));

  // White Shankh conch
  const shankh = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.28, 10), new THREE.MeshStandardMaterial({ color: '#f2eee4', roughness: 0.3 }));
  shankh.position.set(-0.74, 2.18, 0.14);
  shankh.rotation.z = 0.5;
  murti.add(shankh);

  // Golden Sudarshan Chakra
  const chakra = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.035, 8, 16), goldMat);
  chakra.position.set(0.76, 2.22, 0.14);
  murti.add(chakra);

  // Golden Flute (Bansuri) across lower hands
  const flute = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.92, 8), goldMat);
  flute.rotation.z = Math.PI / 2 - 0.12;
  flute.position.set(0.05, 1.62, 0.38);
  murti.add(flute);

  s.add(murti);

  // Brass standing Samai oil lamps (diyas) flanking the throne
  for (const dx of [-1.65, -1.0, 1.0, 1.65]) {
    const lamp = new THREE.Group();
    const stand = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.18, 0.9, 8), brassMat);
    stand.position.y = 0.45;
    const dish = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.12, 0.08, 10), brassMat);
    dish.position.y = 0.92;
    const fl = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.18, 8), diyaGlowMat);
    fl.position.y = 1.05;
    lamp.add(stand, dish, fl);
    lamp.position.set(dx, 0, 1.15);
    s.add(lamp);
  }

  return s;
}
