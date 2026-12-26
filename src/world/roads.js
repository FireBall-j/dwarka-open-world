import * as THREE from 'three';
import { ROAD_SEGMENTS, WORLD, getTerrainHeight } from '../config.js';
import { textures, makePBRMaterial } from './textures.js';

// Builds Dwarka's continuous asphalt road network, curbs, footpaths, zebra crossings,
// streetlights (warm glow at night), electric poles with sagging catenary wires,
// Sudarshan Setu (cable-stayed sea bridge), Sudama Setu (pedestrian bridge),
// south Gomti bridge, and Dwarka Railway Station track + animated train.
export function buildRoadsAndBridges(scene) {
  const lampBulbs = [];
  const lampLights = [];
  const asphaltMats = [];

  const curbMat = makePBRMaterial('concrete', { color: '#bab2a4', roughness: 0.9, repX: 4, repY: 1 });
  const pathMat = makePBRMaterial('paving', { color: '#c8bfb0', roughness: 0.88, repX: 6, repY: 1 });
  const poleMat = new THREE.MeshStandardMaterial({ color: '#474540', roughness: 0.72, metalness: 0.45 });
  const wireMat = new THREE.LineBasicMaterial({ color: '#24221f', transparent: true, opacity: 0.7 });
  const bulbMat = new THREE.MeshStandardMaterial({
    color: '#ffe8b5',
    emissive: '#ffbc5e',
    emissiveIntensity: 0.1,
    roughness: 0.25,
  });

  // Helper: place asphalt ribbon for a non-bridge segment
  for (const seg of ROAD_SEGMENTS) {
    const dx = seg.x2 - seg.x1;
    const dz = seg.z2 - seg.z1;
    const len = Math.hypot(dx, dz);
    const angle = Math.atan2(dx, dz);
    const mx = (seg.x1 + seg.x2) * 0.5;
    const mz = (seg.z1 + seg.z2) * 0.5;

    if (seg.cableStayed) {
      buildSudarshanSetu(scene, seg, lampBulbs, bulbMat);
      continue;
    }
    if (seg.id === 'south_bridge') {
      buildSouthGomtiBridge(scene, seg, lampBulbs, bulbMat);
      continue;
    }

    const rMat = makePBRMaterial('asphalt', {
      color: '#66635e',
      roughness: 0.88,
      normalScale: 0.7,
      repX: Math.max(1, seg.width / 4),
      repY: Math.max(2, len / 4.2),
    });
    asphaltMats.push(rMat);

    // Subdivided road strip following terrain smoothly
    const steps = Math.max(6, Math.ceil(len / 8));
    const roadGeo = new THREE.PlaneGeometry(seg.width, len + 2.2, 2, steps);
    roadGeo.rotateX(-Math.PI / 2);
    roadGeo.rotateY(angle);
    const pos = roadGeo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const wx = pos.getX(i) + mx;
      const wz = pos.getZ(i) + mz;
      const h = getTerrainHeight(wx, wz);
      pos.setY(i, Math.max(h, 1.88) + 0.08);
    }
    roadGeo.computeVertexNormals();
    const roadMesh = new THREE.Mesh(roadGeo, rMat);
    roadMesh.position.set(mx, 0, mz);
    roadMesh.receiveShadow = true;
    scene.add(roadMesh);

    // Center dashed lane markings
    const dashTex = textures.roadDash.clone();
    dashTex.needsUpdate = true;
    dashTex.wrapS = THREE.RepeatWrapping;
    dashTex.wrapT = THREE.ClampToEdgeWrapping;
    dashTex.repeat.set(Math.max(2, Math.floor(len / 5.5)), 1);
    const dashMat = new THREE.MeshBasicMaterial({
      map: dashTex,
      transparent: true,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -1,
    });
    const dashGeo = new THREE.PlaneGeometry(len - 4, 0.32, Math.max(4, steps), 1);
    dashGeo.rotateX(-Math.PI / 2);
    dashGeo.rotateY(angle - Math.PI / 2);
    const dPos = dashGeo.attributes.position;
    for (let i = 0; i < dPos.count; i++) {
      const wx = dPos.getX(i) + mx;
      const wz = dPos.getZ(i) + mz;
      dPos.setY(i, Math.max(getTerrainHeight(wx, wz), 1.88) + 0.11);
    }
    const dashMesh = new THREE.Mesh(dashGeo, dashMat);
    dashMesh.position.set(mx, 0, mz);
    scene.add(dashMesh);

    // Curbs & footpaths along town/bazaar segments
    const isTown = seg.id.includes('temple') || seg.id.includes('bazaar') || seg.id.includes('teenbatti')
      || seg.id.includes('town') || seg.id.includes('station') || seg.id.includes('plaza');

    if (isTown) {
      const nx = Math.cos(angle);
      const nz = -Math.sin(angle);
      for (const side of [-1, 1]) {
        const off = side * (seg.width * 0.5 + WORLD.footpathWidth * 0.5);
        const fpGeo = new THREE.BoxGeometry(WORLD.footpathWidth, 0.22, len);
        const fp = new THREE.Mesh(fpGeo, pathMat);
        const fh = Math.max(getTerrainHeight(mx + nx * off, mz + nz * off), 1.9);
        fp.position.set(mx + nx * off, fh + 0.08, mz + nz * off);
        fp.rotation.y = angle;
        fp.receiveShadow = true;
        scene.add(fp);

        // Curbs
        const cOff = side * (seg.width * 0.5 + 0.1);
        const curb = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.24, len), curbMat);
        curb.position.set(mx + nx * cOff, fh + 0.09, mz + nz * cOff);
        curb.rotation.y = angle;
        scene.add(curb);
      }

      // Normal-sized zebra crossings near endpoints
      for (const t of [0.12, 0.88]) {
        const zx = seg.x1 + dx * t;
        const zz = seg.z1 + dz * t;
        const zh = Math.max(getTerrainHeight(zx, zz), 1.9) + 0.12;
        const zMesh = new THREE.Mesh(
          new THREE.PlaneGeometry(seg.width - 0.6, 2.4),
          new THREE.MeshBasicMaterial({ map: textures.zebra, transparent: true, depthWrite: false })
        );
        zMesh.rotation.x = -Math.PI / 2;
        zMesh.rotation.z = angle;
        zMesh.position.set(zx, zh, zz);
        scene.add(zMesh);
      }
    }

    // Streetlights + electric poles with sagging wires
    const poleCount = Math.max(2, Math.floor(len / 28));
    const nx = Math.cos(angle);
    const nz = -Math.sin(angle);
    const prevPoleTops = [];

    for (let i = 0; i <= poleCount; i++) {
      const t = i / poleCount;
      const px = seg.x1 + dx * t + nx * (seg.width * 0.5 + 1.45);
      const pz = seg.z1 + dz * t + nz * (seg.width * 0.5 + 1.45);
      const py = Math.max(getTerrainHeight(px, pz), 1.9);

      // Avoid placing poles right in front of Dwarkadhish steps
      if (Math.abs(px) < 12 && Math.abs(pz) < 34) {
        prevPoleTops.length = 0;
        continue;
      }

      const poleH = isTown ? 6.6 : 7.4;
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.13, poleH, 6), poleMat);
      pole.position.set(px, py + poleH * 0.5, pz);
      pole.castShadow = isTown;
      scene.add(pole);

      // Streetlamp arm pointing toward road
      const arm = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.09, 0.09), poleMat);
      arm.position.set(px - nx * 0.72, py + poleH - 0.15, pz - nz * 0.72);
      arm.rotation.y = angle;
      scene.add(arm);

      const bulb = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.12, 0.24), bulbMat);
      bulb.position.set(px - nx * 1.32, py + poleH - 0.24, pz - nz * 1.32);
      bulb.rotation.y = angle;
      scene.add(bulb);
      lampBulbs.push(bulb);

      // Keep real point lights lean (2 hero town pools) so mobile PBR fragment shaders stay silky 60 FPS
      if (isTown && i % 2 === 1 && lampLights.length < 2) {
        const pt = new THREE.PointLight('#ffbd6b', 0, 32, 1.5);
        pt.position.set(px - nx * 1.32, py + poleH - 0.6, pz - nz * 1.32);
        scene.add(pt);
        lampLights.push(pt);
      }

      // Crossbar + sagging catenary electric wires along poles
      const topPos = new THREE.Vector3(px, py + poleH - 0.9, pz);
      const xBar = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.08, 0.08), poleMat);
      xBar.position.copy(topPos);
      xBar.rotation.y = angle;
      scene.add(xBar);

      if (prevPoleTops.length === 1 && topPos.distanceTo(prevPoleTops[0]) < 36) {
        const a = prevPoleTops[0];
        for (const wOff of [-0.42, 0.42]) {
          const p0 = a.clone().add(new THREE.Vector3(nx * wOff, 0, nz * wOff));
          const p2 = topPos.clone().add(new THREE.Vector3(nx * wOff, 0, nz * wOff));
          const p1 = p0.clone().lerp(p2, 0.5);
          p1.y -= 1.05; // authentic natural wire sag!
          const curve = new THREE.QuadraticBezierCurve3(p0, p1, p2);
          const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints(curve.getPoints(8)), wireMat);
          scene.add(line);
        }
      }
      prevPoleTops[0] = topPos;
    }
  }

  // Rounded junction aprons (fillets) eliminating sharp box corners at major intersections
  const apronMat = makePBRMaterial('asphalt', { color: '#8d8980', roughness: 0.88, repX: 2, repY: 2 });
  asphaltMats.push(apronMat);
  const junctions = [
    [0, -42, 6.2], [42, -98, 11.2], [-56, -42, 5.8], [68, -42, 5.8],
    [112, -42, 6.2], [112, -98, 6.2], [-88, -42, 6.0], [-98, -98, 6.2],
  ];
  for (const [jx, jz, jr] of junctions) {
    const pad = new THREE.Mesh(new THREE.CylinderGeometry(jr, jr, 0.14, 18), apronMat);
    pad.position.set(jx, Math.max(getTerrainHeight(jx, jz), 1.88) + 0.04, jz);
    pad.receiveShadow = true;
    scene.add(pad);
  }

  // Sudama Setu — pedestrian cable suspension bridge over Gomti Creek (x = 34, z = 42..94)
  buildSudamaSetu(scene, lampBulbs, bulbMat);

  // Railway tracks + animated Dwarka Express train running along east edge (x = 204)
  const train = buildRailwayAndTrain(scene);

  function update(elapsed, nightFactor, weather) {
    // Warm glowing streetlamps at night
    bulbMat.emissiveIntensity = 0.08 + nightFactor * 2.2;
    for (const pt of lampLights) {
      pt.intensity = nightFactor * 16.0;
    }
    // Wet glossy asphalt reflections in rain!
    const wet = weather === 'rain' ? 0.34 : 0.88;
    for (const m of asphaltMats) {
      m.roughness = wet;
      m.metalness = weather === 'rain' ? 0.25 : 0.02;
    }
    // Animate train gliding gently past Dwarka station
    if (train) {
      const cycle = ((elapsed * 6.5) % 420) - 210;
      train.position.z = cycle;
    }
  }

  return { update, lampLights, lampBulbs };
}

function buildSudarshanSetu(scene, seg, lampBulbs, bulbMat) {
  const dx = seg.x2 - seg.x1;
  const dz = seg.z2 - seg.z1;
  const len = Math.hypot(dx, dz);
  const angle = Math.atan2(dx, dz);
  const steps = 28;
  const deckMat = makePBRMaterial('asphalt', { color: '#787670', roughness: 0.85, repX: 2, repY: 2 });
  const concMat = makePBRMaterial('concrete', { color: '#e6e1d7', roughness: 0.65, emissive: '#22201d', emissiveIntensity: 0.12, repX: 2, repY: 2 });
  const cableMat = new THREE.LineBasicMaterial({ color: '#e6e2da' });
  const goldAccent = new THREE.MeshStandardMaterial({ color: '#d4a652', roughness: 0.35, metalness: 0.45 });

  // Arched deck segments
  for (let i = 0; i < steps; i++) {
    const t0 = i / steps;
    const t1 = (i + 1) / steps;
    const tm = (t0 + t1) * 0.5;
    const y0 = 2.4 + Math.sin(t0 * Math.PI) * 9.5;
    const y1 = 2.4 + Math.sin(t1 * Math.PI) * 9.5;
    const ym = (y0 + y1) * 0.5;
    const segLen = len / steps + 0.55;
    const cx = seg.x1 + dx * tm;
    const cz = seg.z1 + dz * tm;
    const slope = Math.atan2(y1 - y0, len / steps);

    const g = new THREE.Group();
    g.position.set(cx, ym, cz);
    g.rotation.order = 'YXZ';
    g.rotation.y = angle;
    g.rotation.x = -slope;

    const slab = new THREE.Mesh(new THREE.BoxGeometry(seg.width, 0.9, segLen), concMat);
    slab.castShadow = true;
    slab.receiveShadow = true;
    g.add(slab);

    const road = new THREE.Mesh(new THREE.BoxGeometry(seg.width - 1.2, 0.14, segLen), deckMat);
    road.position.y = 0.46;
    g.add(road);

    for (const s of [-1, 1]) {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(0.28, 1.1, segLen), concMat);
      rail.position.set(s * (seg.width * 0.5 - 0.16), 0.95, 0);
      g.add(rail);
    }

    if (i % 4 === 0) {
      const lamp = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.16, 0.25), bulbMat);
      lamp.position.set(seg.width * 0.42, 4.2, 0);
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 3.6, 5), concMat);
      pole.position.set(seg.width * 0.46, 2.3, 0);
      g.add(pole, lamp);
      lampBulbs.push(lamp);
    }
    scene.add(g);

    // Concrete piers under deck
    if (i % 7 === 0 && i > 0) {
      const pier = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.45, ym + 4, 8), concMat);
      pier.position.set(cx, (ym - 4) * 0.5, cz);
      scene.add(pier);
    }
  }

  // Twin signature cable-stayed Y-pylons with peacock-feather gold crest accents
  const nx = Math.cos(angle);
  const nz = -Math.sin(angle);
  for (const tp of [0.28, 0.72]) {
    const px = seg.x1 + dx * tp;
    const pz = seg.z1 + dz * tp;
    const deckY = 2.4 + Math.sin(tp * Math.PI) * 9.5;
    const pylonH = 38;

    const pGroup = new THREE.Group();
    pGroup.position.set(px, deckY - 6, pz);
    pGroup.rotation.y = angle;

    for (const s of [-1, 1]) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(1.8, pylonH, 2.4), concMat);
      leg.position.set(s * 3.8, pylonH * 0.48, 0);
      leg.rotation.z = s * 0.075;
      leg.castShadow = true;
      pGroup.add(leg);
    }
    const cross1 = new THREE.Mesh(new THREE.BoxGeometry(10.5, 1.8, 2.2), concMat);
    cross1.position.y = 19;
    const cross2 = new THREE.Mesh(new THREE.BoxGeometry(6.8, 2.1, 2.5), goldAccent);
    cross2.position.y = 33;
    const spire = new THREE.Mesh(new THREE.ConeGeometry(1.4, 8, 6), goldAccent);
    spire.position.y = pylonH + 2;
    pGroup.add(cross1, cross2, spire);
    scene.add(pGroup);

    // Stay cables radiating to deck
    const anchorY = deckY + 26;
    for (let k = -5; k <= 5; k++) {
      if (k === 0) continue;
      const dt = Math.max(0.03, Math.min(0.97, tp + k * 0.038));
      const tx = seg.x1 + dx * dt;
      const tz = seg.z1 + dz * dt;
      const ty = 2.4 + Math.sin(dt * Math.PI) * 9.5 + 0.8;
      for (const s of [-1, 1]) {
        const p0 = new THREE.Vector3(px + nx * s * 2.2, anchorY - Math.abs(k) * 1.4, pz + nz * s * 2.2);
        const p1 = new THREE.Vector3(tx + nx * s * (seg.width * 0.48), ty, tz + nz * s * (seg.width * 0.48));
        scene.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([p0, p1]), cableMat));
      }
    }
  }
}

function buildSouthGomtiBridge(scene, seg, lampBulbs, bulbMat) {
  const concMat = makePBRMaterial('concrete', { color: '#ccc4b5', roughness: 0.78 });
  const deckMat = makePBRMaterial('asphalt', { color: '#615e59', roughness: 0.88 });
  const len = seg.z2 - seg.z1;
  const steps = 12;
  for (let i = 0; i < steps; i++) {
    const t0 = i / steps, t1 = (i + 1) / steps, tm = (t0 + t1) * 0.5;
    const y0 = 2.2 + Math.sin(t0 * Math.PI) * 2.8;
    const y1 = 2.2 + Math.sin(t1 * Math.PI) * 2.8;
    const ym = (y0 + y1) * 0.5;
    const z = seg.z1 + len * tm;
    const slab = new THREE.Mesh(new THREE.BoxGeometry(seg.width, 0.7, len / steps + 0.3), concMat);
    slab.position.set(seg.x1, ym - 0.35, z);
    slab.rotation.x = -Math.atan2(y1 - y0, len / steps);
    slab.receiveShadow = true;
    scene.add(slab);

    const rd = new THREE.Mesh(new THREE.BoxGeometry(seg.width - 1, 0.1, len / steps + 0.3), deckMat);
    rd.position.set(seg.x1, ym + 0.04, z);
    rd.rotation.x = slab.rotation.x;
    scene.add(rd);

    for (const s of [-1, 1]) {
      const r = new THREE.Mesh(new THREE.BoxGeometry(0.25, 1.0, len / steps + 0.2), concMat);
      r.position.set(seg.x1 + s * (seg.width * 0.5 - 0.15), ym + 0.5, z);
      scene.add(r);
    }
    if (i % 4 === 2) {
      const pier = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.9, ym + 3.5, 8), concMat);
      pier.position.set(seg.x1, (ym - 3.5) * 0.5, z);
      scene.add(pier);
      const lamp = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.14, 0.2), bulbMat);
      lamp.position.set(seg.x1 + seg.width * 0.45, ym + 3.2, z);
      lampBulbs.push(lamp);
      scene.add(lamp);
    }
  }
}

// Sudama Setu — iconic white pedestrian cable suspension bridge over Gomti Creek
function buildSudamaSetu(scene, lampBulbs, bulbMat) {
  const x = 34;
  const z1 = 42, z2 = 94;
  const len = z2 - z1;
  const steelMat = new THREE.MeshStandardMaterial({ color: '#dcd9d2', roughness: 0.45, metalness: 0.45 });
  const deckMat = makePBRMaterial('wood', { color: '#9c8364', roughness: 0.85, repX: 1, repY: 8 });
  const cableMat = new THREE.LineBasicMaterial({ color: '#b5b2ac' });

  // Twin white pylon towers
  for (const tz of [47, 89]) {
    const py = 2.0;
    for (const s of [-1, 1]) {
      const col = new THREE.Mesh(new THREE.BoxGeometry(0.65, 14, 0.65), steelMat);
      col.position.set(x + s * 2.1, py + 7, tz);
      col.castShadow = true;
      scene.add(col);
    }
    const bar1 = new THREE.Mesh(new THREE.BoxGeometry(5.0, 0.7, 0.6), steelMat);
    bar1.position.set(x, py + 13.5, tz);
    const bar2 = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.45, 0.5), steelMat);
    bar2.position.set(x, py + 10.5, tz);
    scene.add(bar1, bar2);
  }

  // Arched wooden pedestrian deck
  const steps = 16;
  for (let i = 0; i < steps; i++) {
    const tm = (i + 0.5) / steps;
    const z = z1 + len * tm;
    const y = 2.2 + Math.sin(tm * Math.PI) * 4.4;
    const deck = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.28, len / steps + 0.2), deckMat);
    deck.position.set(x, y, z);
    deck.receiveShadow = true;
    scene.add(deck);
    for (const s of [-1, 1]) {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.05, len / steps + 0.1), steelMat);
      rail.position.set(x + s * 1.85, y + 0.62, z);
      scene.add(rail);
    }
    if (i % 4 === 1) {
      const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.14, 6, 6), bulbMat);
      lamp.position.set(x + 1.85, y + 1.4, z);
      lampBulbs.push(lamp);
      scene.add(lamp);
    }
  }

  // Suspension catenary cables
  for (const s of [-1, 1]) {
    const pts = [];
    for (let i = 0; i <= 20; i++) {
      const t = i / 20;
      const z = 47 + t * 42;
      const sag = Math.pow(t - 0.5, 2) * 4; // 0 at middle, 1 at ends
      const cy = 6.9 + sag * 8.4;
      pts.push(new THREE.Vector3(x + s * 2.0, cy, z));
    }
    scene.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), cableMat));
    // Vertical hangers
    for (let i = 2; i < 19; i += 2) {
      const pTop = pts[i];
      const tm = (pTop.z - z1) / len;
      const yDeck = 2.2 + Math.sin(tm * Math.PI) * 4.4 + 0.2;
      scene.add(new THREE.Line(
        new THREE.BufferGeometry().setFromPoints([pTop, new THREE.Vector3(pTop.x, yDeck, pTop.z)]),
        cableMat
      ));
    }
  }
}

// Railway track + moving Indian Railways style passenger train along Dwarka Station
function buildRailwayAndTrain(scene) {
  const rx = 205;
  const railMat = new THREE.MeshStandardMaterial({ color: '#585450', metalness: 0.65, roughness: 0.4 });
  const ballastMat = makePBRMaterial('rock', { color: '#78726a', roughness: 0.95, repX: 1, repY: 40 });

  const ballast = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.24, 440), ballastMat);
  ballast.position.set(rx, 2.02, 0);
  ballast.receiveShadow = true;
  scene.add(ballast);

  for (const s of [-0.82, 0.82]) {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.16, 440), railMat);
    rail.position.set(rx + s, 2.18, 0);
    scene.add(rail);
  }

  // Animated train (Blue/Cream Indian Railways Express coaches + Locomotive)
  const train = new THREE.Group();
  train.position.set(rx, 2.28, -40);
  const locoMat = new THREE.MeshStandardMaterial({ color: '#3b5878', roughness: 0.45, metalness: 0.25 });
  const stripeMat = new THREE.MeshStandardMaterial({ color: '#e2d7be', roughness: 0.5 });
  const coachMat = new THREE.MeshStandardMaterial({ color: '#456078', roughness: 0.48, metalness: 0.2 });
  const winMat = new THREE.MeshStandardMaterial({ color: '#242b33', roughness: 0.15, metalness: 0.6 });

  const loco = new THREE.Mesh(new THREE.BoxGeometry(2.9, 3.6, 13), locoMat);
  loco.position.set(0, 2.1, 0);
  loco.castShadow = true;
  train.add(loco);
  const noseStripe = new THREE.Mesh(new THREE.BoxGeometry(2.96, 0.55, 13.06), stripeMat);
  noseStripe.position.set(0, 1.85, 0);
  train.add(noseStripe);

  for (let c = 1; c <= 4; c++) {
    const cz = -c * 14.5;
    const body = new THREE.Mesh(new THREE.BoxGeometry(2.8, 3.2, 13.2), coachMat);
    body.position.set(0, 1.9, cz);
    body.castShadow = true;
    train.add(body);
    const band = new THREE.Mesh(new THREE.BoxGeometry(2.85, 0.4, 13.24), stripeMat);
    band.position.set(0, 2.0, cz);
    train.add(band);
    for (let w = -4; w <= 4; w += 2) {
      const win = new THREE.Mesh(new THREE.BoxGeometry(2.88, 0.72, 1.1), winMat);
      win.position.set(0, 2.45, cz + w);
      train.add(win);
    }
  }
  scene.add(train);
  return train;
}
