import * as THREE from 'three';
import { WORLD, getWalkableHeight, distToRoad, VEHICLE_COLORS } from '../config.js';
import { textures } from '../world/textures.js';
import { mergeStaticMeshes } from '../world/batcher.js';

// Drivable vehicles + ambient AI traffic loops:
// - Authentic Indian Auto Rickshaw (black/yellow/green Bajaj-style, curved windshield, canopy frame,
//   headlight, mirrors, chrome bumper, GJ-37 number plate, spinning tyres!)
// - Sedan Car (glossy glass reflection, headlights, brake lights, chrome grille, GJ plate)
// - Scooter (Activa-style)
// - Bicycle
// - GSRTC Bus
// - Wooden Fishing Boat (on Gomti creek & Arabian Sea)
// Plus 5 vehicle cameras (Close / Far / Hood / Driver / Cinematic), boost, handbrake, fuel, horn!

export function createVehicles(scene) {
  const vehicles = [];
  const ambientTraffic = [];

  const spawns = [
    { type: 'rickshaw', name: 'Auto Rickshaw', x: -18, z: 30, heading: Math.PI / 2, color: '#2b5e3c' },
    { type: 'car', name: 'Sedan Car', x: 22, z: 30, heading: -Math.PI / 2, color: '#2e4a63' },
    { type: 'scooter', name: 'Scooter', x: -4, z: -38, heading: 0, color: '#c4c2bc' },
    { type: 'cycle', name: 'Bicycle', x: 10, z: -38, heading: Math.PI / 2, color: '#7a3b34' },
    { type: 'bus', name: 'GSRTC Bus', x: 42, z: -106, heading: Math.PI, color: '#c84b36' },
    { type: 'rickshaw', name: 'Auto Rickshaw', x: 184, z: -42, heading: -Math.PI / 2, color: '#2b5e3c' },
    { type: 'car', name: 'Sedan Car', x: -120, z: -140, heading: 0.6, color: '#807568' },
    { type: 'boat', name: 'Gomti Boat', x: -18, z: 66, heading: Math.PI / 2, color: '#6b4d32' },
    { type: 'boat', name: 'Sea Boat', x: -126, z: 12, heading: 0, color: '#5c422c' },
  ];

  spawns.forEach((s, i) => {
    const v = buildVehicle(s.type, s.name, s.color);
    const y = s.type === 'boat' ? WORLD.seaLevel + 0.08 : getWalkableHeight(s.x, s.z);
    v.group.position.set(s.x, y, s.z);
    v.group.rotation.y = s.heading;
    v.heading = s.heading;
    v.id = `${s.type}_${i}`;
    scene.add(v.group);
    vehicles.push(v);
  });

  // Ambient AI traffic cars & auto rickshaws looping smoothly on Bazaar & Teen Batti roads
  const trafficLoops = [
    { type: 'rickshaw', x1: -80, z1: -42, x2: 106, z2: -42, dir: 1, speed: 6.2 },
    { type: 'car', x1: -80, z1: -42, x2: 106, z2: -42, dir: -1, speed: 7.4 },
    { type: 'rickshaw', x1: -92, z1: -98, x2: 152, z2: -98, dir: 1, speed: 6.8 },
    { type: 'car', x1: -92, z1: -98, x2: 152, z2: -98, dir: -1, speed: 8.2 },
    { type: 'bus', x1: 42, z1: -102, x2: 42, z2: -206, dir: 1, speed: 6.4 },
  ];
  trafficLoops.forEach((tl, idx) => {
    const v = buildVehicle(tl.type, 'Traffic', VEHICLE_COLORS[(idx * 2) % VEHICLE_COLORS.length]);
    v.isTraffic = true;
    scene.add(v.group);
    ambientTraffic.push({ v, ...tl, t: idx * 0.21 });
  });

  function spawnVehicleAt(type, x, z, heading = 0) {
    const names = { rickshaw: 'Auto Rickshaw', car: 'Sedan Car', scooter: 'Scooter', cycle: 'Bicycle', bus: 'GSRTC Bus', boat: 'Wooden Boat' };
    const v = buildVehicle(type, names[type] || 'Vehicle', type === 'rickshaw' ? '#2b5e3c' : VEHICLE_COLORS[Math.floor(Math.random() * VEHICLE_COLORS.length)]);
    const y = type === 'boat' ? WORLD.seaLevel + 0.08 : getWalkableHeight(x, z);
    v.group.position.set(x, y, z);
    v.heading = heading;
    v.group.rotation.y = heading;
    v.id = `spawn_${Date.now()}`;
    scene.add(v.group);
    vehicles.push(v);
    return v;
  }

  function updateDriven(v, dt, input, camera, audio, player) {
    const isBoat = v.type === 'boat';
    const maxSpeed = v.type === 'bus' ? 18 : (v.type === 'cycle' ? 11 : (v.type === 'rickshaw' ? 20 : (isBoat ? 14 : 26)));
    const accel = (input.boost ? 24 : 13) * (v.turbo ? 1.55 : 1);

    const throttle = input.moveY;
    const steer = -input.moveX;

    if (throttle > 0.05 && (v.fuel > 0 || v.type === 'cycle' || player.mods.unlimitedEnergy)) {
      v.speed += throttle * accel * dt;
      if (v.type !== 'cycle' && !player.mods.unlimitedEnergy) v.fuel = Math.max(0, v.fuel - dt * 0.85);
    } else if (throttle < -0.05) {
      v.speed += throttle * 18 * dt;
    } else {
      v.speed *= Math.pow(0.28, dt);
    }

    if (input.brake) {
      v.speed *= Math.pow(0.06, dt);
    }

    v.speed = Math.max(-8, Math.min(maxSpeed * (input.boost ? 1.3 : 1), v.speed));
    const speedFactor = Math.min(1, Math.abs(v.speed) / 3.2);
    const turnDir = v.speed >= 0 ? 1 : -1;
    v.heading += steer * 1.95 * speedFactor * turnDir * dt;

    const nx = v.group.position.x + Math.sin(v.heading) * v.speed * dt;
    const nz = v.group.position.z + Math.cos(v.heading) * v.speed * dt;

    // Sudama Setu (x=34, z=42..94) is pedestrian only!
    const onSudama = Math.abs(nx - 34) < 3.0 && nz > 40 && nz < 96;
    const nh = getWalkableHeight(nx, nz);

    if (isBoat) {
      if (nh < 0.35) {
        v.group.position.set(nx, WORLD.seaLevel + 0.08, nz);
      } else {
        v.speed *= -0.3;
      }
    } else if (!onSudama && nh > 0.35) {
      v.group.position.set(Math.max(-430, Math.min(330, nx)), nh, Math.max(-440, Math.min(250, nz)));
    } else {
      v.speed *= -0.25;
    }

    v.group.rotation.y = v.heading;

    // Spin wheels!
    for (const w of v.wheels) w.rotation.x += v.speed * dt * 2.4;

    // Brake light glow
    if (v.brakeMat) {
      v.brakeMat.emissiveIntensity = (input.brake || throttle < -0.1) ? 2.8 : 0.45;
    }

    if (audio && Math.abs(v.speed) > 0.6 && v.type !== 'cycle') {
      audio.updateEngine(Math.abs(v.speed) / maxSpeed);
    }

    // 5 Vehicle camera views: 0 Close, 1 Far, 2 Hood, 3 Driver, 4 Cinematic
    const p = v.group.position;
    let d = 7.4, h = 3.1, lookAhead = 3.5;
    let camYaw = v.heading + Math.PI;
    if (player.camMode === 1) { d = 11.2; h = 4.6; }
    else if (player.camMode === 2) { d = -0.9; h = 1.65; lookAhead = 14; }
    else if (player.camMode === 3) { d = 0.2; h = 1.55; lookAhead = 12; }
    else if (player.camMode === 4) { d = 9.0; h = 3.8; camYaw = player.camYaw; }

    if (input.lookBack) camYaw += Math.PI;

    const targetCam = new THREE.Vector3(
      p.x - Math.sin(v.heading) * d,
      p.y + h,
      p.z - Math.cos(v.heading) * d
    );
    if (player.camMode === 4) {
      targetCam.set(p.x + Math.sin(camYaw) * d, p.y + h, p.z + Math.cos(camYaw) * d);
    }
    camera.position.lerp(targetCam, Math.min(1, dt * 8.5));
    camera.fov = THREE.MathUtils.lerp(camera.fov, 58 + Math.abs(v.speed) * 0.52, dt * 5);
    camera.updateProjectionMatrix();
    camera.lookAt(
      p.x + Math.sin(v.heading) * lookAhead,
      p.y + 1.35,
      p.z + Math.cos(v.heading) * lookAhead
    );
  }

  function updateAmbient(dt, elapsed, playerPos, nightFactor) {
    for (const a of ambientTraffic) {
      const len = Math.hypot(a.x2 - a.x1, a.z2 - a.z1);
      const dx = a.x2 - a.x1, dz = a.z2 - a.z1;
      const laneOff = a.dir * 1.9;
      const ang = Math.atan2(dx * a.dir, dz * a.dir);
      const nx = Math.cos(Math.atan2(dx, dz));
      const nz = -Math.sin(Math.atan2(dx, dz));

      // Pause politely if player is directly in front!
      const cx = a.x1 + dx * a.t + nx * laneOff;
      const cz = a.z1 + dz * a.t + nz * laneOff;
      const distP = Math.hypot(playerPos.x - cx, playerPos.z - cz);
      const stopped = distP < 6.5;

      if (!stopped) {
        a.t += (a.speed * a.dir / len) * dt;
        if (a.t > 1) a.t = 0;
        if (a.t < 0) a.t = 1;
      }

      const px = a.x1 + dx * a.t + nx * laneOff;
      const pz = a.z1 + dz * a.t + nz * laneOff;
      a.v.group.position.set(px, getWalkableHeight(px, pz) + 0.08, pz);
      a.v.group.rotation.y = ang;
      if (!stopped) {
        for (const w of a.v.wheels) w.rotation.x += a.speed * dt * 2.1;
      }
      if (a.v.brakeMat) a.v.brakeMat.emissiveIntensity = stopped ? 2.6 : 0.4;
      if (a.v.headMat) a.v.headMat.emissiveIntensity = 0.25 + nightFactor * 2.5;
    }

    // Gentle boat bobbing
    for (const v of vehicles) {
      if (v.type === 'boat') {
        v.group.position.y = WORLD.seaLevel + 0.06 + Math.sin(elapsed * 1.8 + v.heading) * 0.08;
        v.group.rotation.z = Math.sin(elapsed * 1.2 + v.heading) * 0.035;
      }
      if (v.headMat) v.headMat.emissiveIntensity = 0.2 + nightFactor * 2.4;
    }
    void distToRoad;
  }

  return { vehicles, ambientTraffic, spawnVehicleAt, updateDriven, updateAmbient };
}

function buildVehicle(type, name, bodyHex) {
  const group = new THREE.Group();
  const wheels = [];
  const tyreMat = new THREE.MeshStandardMaterial({ color: '#1b1b1d', roughness: 0.9 });
  const chromeMat = new THREE.MeshStandardMaterial({ color: '#d0d2d4', metalness: 0.85, roughness: 0.2 });
  const glassMat = new THREE.MeshStandardMaterial({ color: '#334857', metalness: 0.72, roughness: 0.14, transparent: true, opacity: 0.76 });
  const headMat = new THREE.MeshStandardMaterial({ color: '#fff4d4', emissive: '#ffdf9a', emissiveIntensity: 0.3 });
  const brakeMat = new THREE.MeshStandardMaterial({ color: '#8f251e', emissive: '#e03526', emissiveIntensity: 0.45 });
  const bodyMat = new THREE.MeshStandardMaterial({ color: bodyHex, roughness: 0.38, metalness: 0.28 });
  const plateMat = new THREE.MeshBasicMaterial({ map: textures.plateGJ });

  const makeWheel = (x, y, z, r = 0.34, w = 0.22) => {
    const wg = new THREE.Group();
    const tyre = new THREE.Mesh(new THREE.CylinderGeometry(r, r, w, 14), tyreMat);
    tyre.rotation.z = Math.PI / 2;
    const rim = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.56, r * 0.56, w + 0.02, 10), chromeMat);
    rim.rotation.z = Math.PI / 2;
    wg.add(tyre, rim);
    wg.position.set(x, y, z);
    group.add(wg);
    wheels.push(wg);
  };

  if (type === 'rickshaw') {
    // AUTHENTIC INDIAN AUTO RICKSHAW (Bajaj RE style: green body, yellow roof/front accent, GJ plate)
    const greenMat = new THREE.MeshStandardMaterial({ color: '#205936', roughness: 0.36, metalness: 0.28 });
    const yellowMat = new THREE.MeshStandardMaterial({ color: '#dfb034', roughness: 0.35, metalness: 0.2 });
    const canvasTop = new THREE.MeshStandardMaterial({ color: '#1f201e', roughness: 0.88 });
    const seatMat = new THREE.MeshStandardMaterial({ color: '#3b2e26', roughness: 0.85 });

    const chassis = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.34, 2.55), greenMat);
    chassis.position.y = 0.48;
    chassis.castShadow = true;
    // Lower yellow bumper skirt
    const skirt = new THREE.Mesh(new THREE.BoxGeometry(1.44, 0.18, 2.48), yellowMat);
    skirt.position.y = 0.36;
    // Curved front nose shield
    const nose = new THREE.Mesh(new THREE.BoxGeometry(1.32, 0.88, 0.56), yellowMat);
    nose.position.set(0, 0.8, 1.06);
    nose.rotation.x = -0.18;
    // Windshield glass + black frame
    const shield = new THREE.Mesh(new THREE.BoxGeometry(1.24, 0.58, 0.08), glassMat);
    shield.position.set(0, 1.48, 0.96);
    shield.rotation.x = -0.22;
    const shieldTop = new THREE.Mesh(new THREE.BoxGeometry(1.32, 0.08, 0.14), greenMat);
    shieldTop.position.set(0, 1.76, 0.88);
    // Curved rounded canopy top sitting flush on all 4 chrome posts (y = 1.80)
    const roofBase = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.12, 2.26), canvasTop);
    roofBase.position.set(0, 1.82, -0.14);
    const roofCrown = new THREE.Mesh(new THREE.BoxGeometry(1.26, 0.1, 2.16), canvasTop);
    roofCrown.position.set(0, 1.9, -0.14);
    group.add(roofBase, roofCrown);
    const roof = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.06, 2.26), yellowMat);
    roof.position.set(0, 1.77, -0.14);
    // Driver & rear passenger seats
    const drvSeat = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.14, 0.45), seatMat);
    drvSeat.position.set(0, 0.74, 0.38);
    const paxSeat = new THREE.Mesh(new THREE.BoxGeometry(1.26, 0.16, 0.55), seatMat);
    paxSeat.position.set(0, 0.78, -0.78);
    const paxBack = new THREE.Mesh(new THREE.BoxGeometry(1.26, 0.52, 0.14), seatMat);
    paxBack.position.set(0, 1.08, -1.04);
    // Rear cabin panels
    const backWall = new THREE.Mesh(new THREE.BoxGeometry(1.38, 0.78, 0.14), greenMat);
    backWall.position.set(0, 1.04, -1.18);
    // Tubular canopy bars + side mirrors
    for (const [bx, bz] of [[-0.65, 0.84], [0.65, 0.84], [-0.65, -1.08], [0.65, -1.08]]) {
      const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 1.15, 6), chromeMat);
      bar.position.set(bx, 1.24, bz);
      group.add(bar);
    }
    for (const s of [-0.74, 0.74]) {
      const mir = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.1, 0.04), chromeMat);
      mir.position.set(s, 1.38, 1.02);
      group.add(mir);
    }
    // Single central headlight + chrome bezel + front mudguard + bumper + GJ-37 plate
    const hlBezel = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.12, 12), chromeMat);
    hlBezel.rotation.x = Math.PI / 2;
    hlBezel.position.set(0, 0.78, 1.36);
    const hl = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.13, 12), headMat);
    hl.rotation.x = Math.PI / 2;
    hl.position.set(0, 0.78, 1.37);
    const guard = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.24, 10, 1, false, 0, Math.PI), yellowMat);
    guard.rotation.z = Math.PI / 2;
    guard.position.set(0, 0.34, 1.12);
    const bump = new THREE.Mesh(new THREE.BoxGeometry(1.36, 0.08, 0.12), chromeMat);
    bump.position.set(0, 0.36, 1.4);
    const plate = new THREE.Mesh(new THREE.PlaneGeometry(0.56, 0.14), plateMat);
    plate.position.set(0, 0.44, 1.42);
    const tailL = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.12, 0.08), brakeMat);
    tailL.position.set(-0.48, 0.65, -1.28);
    const tailR = tailL.clone(); tailR.position.x = 0.48;
    // 3 properly grounded tyres (radius 0.29, y = 0.29 so bottoms kiss road y = 0!)
    makeWheel(0, 0.29, 1.12, 0.29, 0.18);
    makeWheel(-0.69, 0.29, -0.82, 0.29, 0.18);
    makeWheel(0.69, 0.29, -0.82, 0.29, 0.18);
    group.add(chassis, skirt, nose, shield, shieldTop, roof, drvSeat, paxSeat, paxBack, backWall, hlBezel, hl, guard, bump, plate, tailL, tailR);
  } else if (type === 'car') {
    const low = new THREE.Mesh(new THREE.BoxGeometry(1.88, 0.62, 4.35), bodyMat);
    low.position.y = 0.64;
    low.castShadow = true;
    const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.66, 0.56, 2.25), bodyMat);
    cabin.position.set(0, 1.22, -0.22);
    cabin.castShadow = true;
    const windF = new THREE.Mesh(new THREE.BoxGeometry(1.56, 0.52, 0.08), glassMat);
    windF.position.set(0, 1.2, 0.92);
    windF.rotation.x = -0.35;
    const windB = new THREE.Mesh(new THREE.BoxGeometry(1.54, 0.5, 0.08), glassMat);
    windB.position.set(0, 1.2, -1.36);
    windB.rotation.x = 0.35;
    const sideGlass = new THREE.Mesh(new THREE.BoxGeometry(1.68, 0.42, 1.8), glassMat);
    sideGlass.position.set(0, 1.24, -0.22);
    const grille = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.22, 0.08), chromeMat);
    grille.position.set(0, 0.58, 2.18);
    for (const sx of [-0.66, 0.66]) {
      const h = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.16, 0.08), headMat);
      h.position.set(sx, 0.66, 2.18);
      const b = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.16, 0.08), brakeMat);
      b.position.set(sx, 0.68, -2.18);
      group.add(h, b);
    }
    const plate = new THREE.Mesh(new THREE.PlaneGeometry(0.56, 0.14), plateMat);
    plate.position.set(0, 0.4, 2.19);
    for (const [wx, wz] of [[-0.92, 1.32], [0.92, 1.32], [-0.92, -1.32], [0.92, -1.32]]) {
      makeWheel(wx, 0.35, wz, 0.35, 0.22);
    }
    group.add(low, cabin, windF, windB, sideGlass, grille, plate);
  } else if (type === 'bus') {
    // GSRTC regional bus
    const body = new THREE.Mesh(new THREE.BoxGeometry(2.55, 2.65, 8.8), bodyMat);
    body.position.y = 1.72;
    body.castShadow = true;
    const stripe = new THREE.Mesh(new THREE.BoxGeometry(2.59, 0.35, 8.84), new THREE.MeshStandardMaterial({ color: '#e6dcc5' }));
    stripe.position.y = 1.5;
    const win = new THREE.Mesh(new THREE.BoxGeometry(2.59, 0.85, 7.6), glassMat);
    win.position.y = 2.25;
    for (const [wx, wz] of [[-1.22, 2.75], [1.22, 2.75], [-1.22, -2.6], [1.22, -2.6]]) {
      makeWheel(wx, 0.48, wz, 0.48, 0.3);
    }
    group.add(body, stripe, win);
  } else if (type === 'scooter') {
    const deck = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.16, 1.55), bodyMat);
    deck.position.y = 0.32;
    const stem = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.85, 0.24), bodyMat);
    stem.position.set(0, 0.72, 0.56);
    stem.rotation.x = -0.18;
    const seat = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.26, 0.72), tyreMat);
    seat.position.set(0, 0.68, -0.22);
    const bar = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.06, 0.06), chromeMat);
    bar.position.set(0, 1.12, 0.48);
    makeWheel(0, 0.24, 0.66, 0.24, 0.12);
    makeWheel(0, 0.24, -0.62, 0.24, 0.12);
    group.add(deck, stem, seat, bar);
  } else if (type === 'cycle') {
    const frame = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.52, 1.2), bodyMat);
    frame.position.y = 0.62;
    const bar = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.05, 0.05), chromeMat);
    bar.position.set(0, 0.98, 0.46);
    makeWheel(0, 0.34, 0.58, 0.34, 0.06);
    makeWheel(0, 0.34, -0.58, 0.34, 0.06);
    group.add(frame, bar);
  } else if (type === 'boat') {
    const wood = new THREE.MeshStandardMaterial({ color: bodyHex, roughness: 0.88 });
    const hull = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.75, 5.4), wood);
    hull.position.y = 0.32;
    const prow = new THREE.Mesh(new THREE.ConeGeometry(1.18, 1.6, 4), wood);
    prow.rotation.x = Math.PI / 2;
    prow.rotation.y = Math.PI / 4;
    prow.scale.set(1.3, 1.0, 0.48);
    prow.position.set(0, 0.34, 3.35);
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 3.2, 6), wood);
    mast.position.set(0, 1.85, 0.3);
    const flag = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 0.5), new THREE.MeshStandardMaterial({ color: '#d4742a', side: THREE.DoubleSide }));
    flag.position.set(0.55, 3.1, 0.3);
    group.add(hull, prow, mast, flag);
  }

  // Subtle contact shadow underneath land vehicles
  if (type !== 'boat') {
    const cs = new THREE.Mesh(
      new THREE.PlaneGeometry(type === 'bus' ? 3.8 : (type === 'car' ? 2.6 : 1.9), type === 'bus' ? 9.6 : (type === 'car' ? 5.2 : 3.2)),
      new THREE.MeshBasicMaterial({ map: textures.contactShadow, transparent: true, depthWrite: false })
    );
    cs.rotation.x = -Math.PI / 2;
    cs.position.y = 0.04;
    group.add(cs);
  }

  // Merge static vehicle chassis/cabin/bars/mirrors by material (keeps spinning wheels & paint color live!)
  mergeStaticMeshes(null, group, { localSpace: true, skip: wheels });

  return { group, wheels, bodyMat, brakeMat, headMat, type, name, heading: 0, speed: 0, fuel: 100, turbo: false, isTraffic: false };
}
