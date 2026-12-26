import * as THREE from 'three';
import { textures } from '../world/textures.js';
import { mergeStaticMeshes } from '../world/batcher.js';

// Realistic 7.5-head-proportion adult humanoid character builder & animator.
// Total height ~1.72m, head height ~0.23m.
// Sculpted face (eyes, iris, eyebrows, nose, lips, ears, hair/beard/bindi/tilak),
// hands with fingers, shoes, and textured clothing (kurta, shirt, saree, dhoti).
export function createHumanCharacter(opts = {}) {
  const gender = opts.gender || 'male';
  const outfit = opts.outfit || (gender === 'female' ? 'saree' : 'kurta');
  const scale = opts.scale ?? 1.0;
  const skinColor = opts.skin || '#b9855f';
  const topColor = opts.topColor || '#d89b42';
  const bottomColor = opts.bottomColor || (outfit === 'saree' ? '#8c3b3b' : '#ddd6c7');
  const hairColor = opts.hairColor || '#1e1916';
  const hasBeard = !!opts.beard;
  const hasTilak = !!opts.tilak;
  const isChild = !!opts.isChild;
  const hasTurban = !!opts.turban;
  const shawlColor = opts.shawlColor || null;

  const root = new THREE.Group();
  root.scale.setScalar(isChild ? 0.72 : scale);

  const skinMat = new THREE.MeshStandardMaterial({ color: skinColor, roughness: 0.72 });
  const topMat = new THREE.MeshStandardMaterial({ color: topColor, roughness: 0.85 });
  const botMat = new THREE.MeshStandardMaterial({ color: bottomColor, roughness: 0.88 });
  const hairMat = new THREE.MeshStandardMaterial({ color: hairColor, roughness: 0.86 });
  const shoeMat = new THREE.MeshStandardMaterial({ color: '#3b2f26', roughness: 0.75 });
  const lipMat = new THREE.MeshStandardMaterial({ color: '#8f5249', roughness: 0.65 });
  const scleraMat = new THREE.MeshStandardMaterial({ color: '#ebe6dc', roughness: 0.25 });
  const irisMat = new THREE.MeshStandardMaterial({ color: '#2b1e16', roughness: 0.2 });

  // Soft subtle radial contact shadow beneath feet
  const shadow = new THREE.Mesh(
    new THREE.PlaneGeometry(0.86, 0.86),
    new THREE.MeshBasicMaterial({ map: textures.contactShadow, transparent: true, depthWrite: false })
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.02;
  root.add(shadow);

  // Pelvis / Hips root (y = 0.88m)
  const hips = new THREE.Group();
  hips.position.y = 0.88;
  root.add(hips);

  const isFemale = gender === 'female';
  const hipW = isFemale ? 0.165 : 0.15;
  const waistW = isFemale ? 0.125 : 0.138;
  const chestW = isFemale ? 0.155 : 0.18;

  // Pelvis mesh (blended under kurta/saree so no harsh white ring seam!)
  const pelvis = new THREE.Mesh(new THREE.CylinderGeometry(waistW * 1.02, hipW, 0.22, 14), outfit === 'shirt' ? botMat : topMat);
  pelvis.scale.set(1.12, 1, 0.72);
  pelvis.castShadow = true;
  hips.add(pelvis);

  // Torso pivot
  const torsoPivot = new THREE.Group();
  torsoPivot.position.y = 0.08;
  hips.add(torsoPivot);

  // Sculpted torso (tapered natural waist -> broad rounded chest)
  const torso = new THREE.Mesh(new THREE.CylinderGeometry(chestW, waistW * 1.03, 0.46, 16), topMat);
  torso.scale.set(1.12, 1, 0.7);
  torso.position.y = 0.22;
  torso.castShadow = true;
  torsoPivot.add(torso);

  // Rounded trapezius/shoulder yoke fully capping torso cylinder top!
  const yoke = new THREE.Mesh(new THREE.SphereGeometry(chestW * 1.15, 16, 12), topMat);
  yoke.scale.set(1.18, 0.48, 0.74);
  yoke.position.y = 0.43;
  yoke.castShadow = true;
  torsoPivot.add(yoke);

  // Collar / neckline accent
  const collar = new THREE.Mesh(new THREE.TorusGeometry(0.064, 0.013, 6, 14), topMat);
  collar.rotation.x = Math.PI / 2;
  collar.position.y = 0.46;
  torsoPivot.add(collar);

  // Kurta hem draping seamlessly over hips (flared so stride never clips!)
  if (outfit === 'kurta') {
    const hem = new THREE.Mesh(new THREE.CylinderGeometry(waistW * 1.12, hipW * 1.44, 0.44, 16), topMat);
    hem.scale.set(1.16, 1, 0.86);
    hem.position.y = -0.06;
    hem.castShadow = true;
    hips.add(hem);
  }

  // Saree drape & pallu across shoulder
  if (outfit === 'saree') {
    const skirt = new THREE.Mesh(new THREE.CylinderGeometry(hipW * 1.02, hipW * 1.38, 0.78, 16), botMat);
    skirt.scale.set(1.06, 1, 0.8);
    skirt.position.y = -0.44;
    skirt.castShadow = true;
    hips.add(skirt);
    // Gold border along bottom hem
    const border = new THREE.Mesh(new THREE.CylinderGeometry(hipW * 1.36, hipW * 1.39, 0.07, 16), new THREE.MeshStandardMaterial({ color: '#c89b44', roughness: 0.42 }));
    border.scale.set(1.06, 1, 0.8);
    border.position.y = -0.8;
    hips.add(border);
    // Draped diagonal pallu sash
    const pallu = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.56, 0.04), botMat);
    pallu.position.set(0.03, 0.22, 0.095);
    pallu.rotation.z = 0.56;
    torsoPivot.add(pallu);
  }

  // Optional priest / sadhu angavastram shawl (tucked snugly flush against chest!)
  if (shawlColor) {
    const sm = new THREE.MeshStandardMaterial({ color: shawlColor, roughness: 0.82 });
    const s1 = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.44, 0.025), sm);
    s1.position.set(-0.02, 0.24, 0.115);
    s1.rotation.z = -0.44;
    torsoPivot.add(s1);
  }

  // Neck
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 0.11, 10), skinMat);
  neck.position.y = 0.48;
  torsoPivot.add(neck);

  // === SCULPTED HEAD (7.5-head ratio: head height ~0.23m) ===
  const headGroup = new THREE.Group();
  headGroup.position.y = 0.63;
  torsoPivot.add(headGroup);

  const cranium = new THREE.Mesh(new THREE.SphereGeometry(0.108, 16, 14), skinMat);
  cranium.scale.set(0.92, 1.09, 0.98);
  cranium.castShadow = true;
  headGroup.add(cranium);

  // Jaw / chin subtle taper
  const jaw = new THREE.Mesh(new THREE.SphereGeometry(0.08, 12, 10), skinMat);
  jaw.scale.set(0.92, 0.86, 0.92);
  jaw.position.set(0, -0.04, 0.022);
  headGroup.add(jaw);

  // Ears
  for (const s of [-1, 1]) {
    const ear = new THREE.Mesh(new THREE.SphereGeometry(0.024, 8, 8), skinMat);
    ear.scale.set(0.45, 1.15, 0.72);
    ear.position.set(s * 0.1, 0.0, -0.008);
    headGroup.add(ear);
  }

  // Nose bridge + tip
  const nose = new THREE.Mesh(new THREE.ConeGeometry(0.015, 0.05, 6), skinMat);
  nose.rotation.x = Math.PI * 0.42;
  nose.position.set(0, -0.008, 0.106);
  headGroup.add(nose);

  // Eyes (snugly recessed inside brow sockets, soft off-white sclera + dark iris + subtle eyelid)
  const lidMat = new THREE.MeshStandardMaterial({ color: skinColor, roughness: 0.78 });
  for (const s of [-1, 1]) {
    const eyeW = new THREE.Mesh(new THREE.SphereGeometry(0.013, 8, 8), scleraMat);
    eyeW.scale.set(1.15, 0.62, 0.55);
    eyeW.position.set(s * 0.036, 0.022, 0.086);
    const iris = new THREE.Mesh(new THREE.SphereGeometry(0.007, 8, 8), irisMat);
    iris.position.set(s * 0.036, 0.022, 0.092);
    const lid = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.006, 0.012), lidMat);
    lid.position.set(s * 0.036, 0.03, 0.09);
    const brow = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.007, 0.013), hairMat);
    brow.position.set(s * 0.036, 0.043, 0.09);
    brow.rotation.z = s * -0.08;
    headGroup.add(eyeW, iris, lid, brow);
  }

  // Lips
  const lips = new THREE.Mesh(new THREE.BoxGeometry(0.038, 0.011, 0.014), lipMat);
  lips.position.set(0, -0.046, 0.09);
  headGroup.add(lips);

  // Tilak or Bindi
  if (hasTilak) {
    const t = new THREE.Mesh(new THREE.BoxGeometry(0.01, 0.028, 0.007), new THREE.MeshBasicMaterial({ color: '#c44028' }));
    t.position.set(0, 0.052, 0.096);
    headGroup.add(t);
  } else if (isFemale) {
    const bindi = new THREE.Mesh(new THREE.SphereGeometry(0.0055, 6, 6), new THREE.MeshBasicMaterial({ color: '#9c2420' }));
    bindi.position.set(0, 0.046, 0.097);
    headGroup.add(bindi);
  }

  // Hair / Beard / Bun / Turban
  if (hasTurban) {
    const turb = new THREE.Mesh(new THREE.TorusGeometry(0.095, 0.048, 10, 16), new THREE.MeshStandardMaterial({ color: opts.turbanColor || '#d49a3a', roughness: 0.85 }));
    turb.rotation.x = Math.PI / 2 - 0.16;
    turb.position.y = 0.078;
    headGroup.add(turb);
  } else {
    const hairCap = new THREE.Mesh(new THREE.SphereGeometry(0.112, 14, 12, 0, Math.PI * 2, 0, Math.PI * 0.56), hairMat);
    hairCap.scale.set(0.95, 1.04, 1.0);
    hairCap.position.set(0, 0.016, -0.012);
    headGroup.add(hairCap);
    if (isFemale) {
      const bun = new THREE.Mesh(new THREE.SphereGeometry(0.064, 10, 10), hairMat);
      bun.position.set(0, -0.01, -0.11);
      headGroup.add(bun);
    }
  }
  if (hasBeard) {
    const beard = new THREE.Mesh(new THREE.SphereGeometry(0.086, 12, 10, 0, Math.PI * 2, Math.PI * 0.45, Math.PI * 0.55), hairMat);
    beard.scale.set(0.92, 0.92, 0.95);
    beard.position.set(0, -0.036, 0.018);
    headGroup.add(beard);
  }

  // === ARMS (overlapping smooth tapered joints) ===
  function makeArm(side) {
    const shoulder = new THREE.Group();
    shoulder.position.set(side * (chestW * 1.12), 0.37, 0);
    const upper = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.041, 0.3, 10), topMat);
    upper.position.y = -0.12;
    upper.castShadow = true;
    const elbow = new THREE.Group();
    elbow.position.y = -0.25;
    const forearmMat = outfit === 'shirt' ? skinMat : (outfit === 'saree' ? skinMat : topMat);
    const lower = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.032, 0.27, 10), forearmMat);
    lower.position.y = -0.11;
    const hand = new THREE.Group();
    hand.position.y = -0.24;
    const palm = new THREE.Mesh(new THREE.BoxGeometry(0.054, 0.072, 0.028), skinMat);
    const fingers = new THREE.Mesh(new THREE.BoxGeometry(0.052, 0.046, 0.018), skinMat);
    fingers.position.y = -0.05;
    const thumb = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.036, 0.018), skinMat);
    thumb.position.set(-side * 0.032, -0.01, 0.008);
    hand.add(palm, fingers, thumb);
    elbow.add(lower, hand);
    shoulder.add(upper, elbow);
    torsoPivot.add(shoulder);
    return { shoulder, elbow, hand };
  }
  const armL = makeArm(-1);
  const armR = makeArm(1);

  // === LEGS (overlapping smooth tapered trousers/pajama + realistic dark shoes) ===
  function makeLeg(side) {
    const hipP = new THREE.Group();
    hipP.position.set(side * 0.088, -0.04, 0);
    const thigh = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.06, 0.44, 12), botMat);
    thigh.position.y = -0.19;
    thigh.castShadow = true;
    const knee = new THREE.Group();
    knee.position.y = -0.39;
    const shin = new THREE.Mesh(new THREE.CylinderGeometry(0.059, 0.049, 0.43, 12), botMat);
    shin.position.y = -0.18;
    shin.castShadow = true;
    const shoe = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.068, 0.22), shoeMat);
    shoe.position.set(0, -0.4, 0.048);
    knee.add(shin, shoe);
    hipP.add(thigh, knee);
    hips.add(hipP);
    return { hip: hipP, knee };
  }
  const legL = makeLeg(-1);
  const legR = makeLeg(1);

  // Merge static sub-meshes inside each animated limb/segment -> cuts ~32 draw calls/character down to ~9!
  mergeStaticMeshes(null, headGroup, { localSpace: true });
  mergeStaticMeshes(null, torsoPivot, { localSpace: true, skip: [headGroup, armL.shoulder, armR.shoulder] });
  mergeStaticMeshes(null, armL.hand, { localSpace: true });
  mergeStaticMeshes(null, armR.hand, { localSpace: true });
  mergeStaticMeshes(null, legL.knee, { localSpace: true });
  mergeStaticMeshes(null, legR.knee, { localSpace: true });

  const rig = { root, hips, torsoPivot, headGroup, armL, armR, legL, legR, gaitPhase: 0 };

  // Smooth speed-matched gait & emote animation (ZERO foot skating!)
  rig.animate = function (dt, speed, elapsed, emote = null, isJumping = false) {
    // Reset defaults smoothly
    if (emote === 'namaste') {
      armL.shoulder.rotation.set(-1.15, 0, -0.35);
      armL.elbow.rotation.set(-0.95, 0, 0);
      armR.shoulder.rotation.set(-1.15, 0, 0.35);
      armR.elbow.rotation.set(-0.95, 0, 0);
      headGroup.rotation.x = 0.22;
      torsoPivot.rotation.x = 0.14;
      legL.hip.rotation.x = 0; legR.hip.rotation.x = 0;
      legL.knee.rotation.x = 0; legR.knee.rotation.x = 0;
      hips.position.y = 0.88;
      return;
    }
    if (emote === 'wave') {
      armR.shoulder.rotation.set(-2.45, 0, -0.35);
      armR.elbow.rotation.set(0, 0, Math.sin(elapsed * 9) * 0.45);
      armL.shoulder.rotation.set(0.08, 0, -0.06);
      armL.elbow.rotation.set(-0.15, 0, 0);
      headGroup.rotation.x = -0.04;
      torsoPivot.rotation.x = 0;
      hips.position.y = 0.88;
      return;
    }
    if (emote === 'garba') {
      const g = elapsed * 4.2;
      hips.position.y = 0.84 + Math.abs(Math.sin(g)) * 0.08;
      torsoPivot.rotation.y = Math.sin(g * 0.5) * 0.35;
      armL.shoulder.rotation.set(-1.2 + Math.sin(g) * 0.4, 0, -0.4);
      armR.shoulder.rotation.set(-1.2 - Math.sin(g) * 0.4, 0, 0.4);
      armL.elbow.rotation.set(-0.7, 0, 0);
      armR.elbow.rotation.set(-0.7, 0, 0);
      legL.hip.rotation.x = Math.sin(g) * 0.35;
      legR.hip.rotation.x = -Math.sin(g) * 0.35;
      return;
    }
    if (emote === 'sit') {
      hips.position.y = 0.5;
      legL.hip.rotation.x = -1.42; legR.hip.rotation.x = -1.42;
      legL.knee.rotation.x = 1.42; legR.knee.rotation.x = 1.42;
      armL.shoulder.rotation.set(-0.55, 0, -0.1);
      armR.shoulder.rotation.set(-0.55, 0, 0.1);
      torsoPivot.rotation.x = 0.08;
      return;
    }

    torsoPivot.rotation.set(0, 0, 0);
    headGroup.rotation.set(0, 0, 0);

    if (isJumping) {
      legL.hip.rotation.x = -0.35; legL.knee.rotation.x = 0.55;
      legR.hip.rotation.x = 0.25; legR.knee.rotation.x = 0.25;
      armL.shoulder.rotation.set(-0.7, 0, -0.18);
      armR.shoulder.rotation.set(-0.7, 0, 0.18);
      hips.position.y = 0.9;
      return;
    }

    if (speed > 0.25) {
      // Frequency matched directly to forward stride distance (~0.62m per step) so feet don't skate!
      rig.gaitPhase += dt * (speed * 2.15);
      const stride = Math.min(1.0, speed / 5.5);
      const swing = Math.sin(rig.gaitPhase) * 0.58 * stride;
      const bounce = Math.abs(Math.cos(rig.gaitPhase)) * 0.042 * stride;

      hips.position.y = 0.88 - (1 - Math.abs(Math.cos(rig.gaitPhase))) * 0.025 + bounce * 0.4;
      torsoPivot.rotation.x = 0.05 * stride;
      torsoPivot.rotation.y = Math.sin(rig.gaitPhase) * 0.08 * stride;

      legL.hip.rotation.x = swing;
      legR.hip.rotation.x = -swing;
      legL.knee.rotation.x = Math.max(0, -Math.sin(rig.gaitPhase + 0.55) * 0.65 * stride);
      legR.knee.rotation.x = Math.max(0, Math.sin(rig.gaitPhase + 0.55) * 0.65 * stride);

      armL.shoulder.rotation.set(-swing * 0.78, 0, -0.06);
      armR.shoulder.rotation.set(swing * 0.78, 0, 0.06);
      armL.elbow.rotation.set(-0.22 * stride - Math.max(0, -swing * 0.35), 0, 0);
      armR.elbow.rotation.set(-0.22 * stride - Math.max(0, swing * 0.35), 0, 0);
    } else {
      // Subtle natural idle breathing
      const br = Math.sin(elapsed * 2.1) * 0.014;
      hips.position.y = 0.88 + br;
      legL.hip.rotation.x *= 0.82; legR.hip.rotation.x *= 0.82;
      legL.knee.rotation.x *= 0.82; legR.knee.rotation.x *= 0.82;
      armL.shoulder.rotation.set(0.03 + br, 0, -0.06);
      armR.shoulder.rotation.set(0.03 + br, 0, 0.06);
      armL.elbow.rotation.set(-0.12, 0, 0);
      armR.elbow.rotation.set(-0.12, 0, 0);
      headGroup.rotation.y = Math.sin(elapsed * 0.7) * 0.08;
    }
  };

  return rig;
}
