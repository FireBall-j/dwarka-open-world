import * as THREE from 'three';
import { WORLD, getWalkableHeight } from '../config.js';
import { createHumanCharacter } from './characterMesh.js';

// GTA-style Player controller:
// - Walk / Run / Sprint / Jump / Swim
// - Emotes: Namaste, Wave, Garba, Sit
// - 5 Camera Modes (V / CAM): Close OTS -> Normal 3rd -> Far -> First-Person -> Cinematic
// - Smooth blend, collision avoidance, FOV kick at speed
// - Mod menu flags: fly, speedMult, superJump, ghost, unlimitedEnergy
export const CAM_MODES = ['Normal', 'Close OTS', 'Far', 'First-Person', 'Cinematic'];

export function createPlayer(scene, config, colliders) {
  let rig = createHumanCharacter({
    gender: config.gender || 'male',
    outfit: config.outfit || (config.gender === 'female' ? 'saree' : 'kurta'),
    topColor: config.color || '#d89b42',
    bottomColor: config.outfit === 'saree' ? config.color : (config.outfit === 'shirt' ? '#364352' : '#e4dccd'),
    tilak: true,
  });
  scene.add(rig.root);

  const player = {
    rig,
    pos: new THREE.Vector3(WORLD.spawnPos.x, getWalkableHeight(WORLD.spawnPos.x, WORLD.spawnPos.z), WORLD.spawnPos.z),
    vel: new THREE.Vector3(),
    yaw: Math.PI, // Player faces north (-Z) straight toward Dwarkadhish Swarg Dwar!
    camYaw: 0,    // Camera behind player (+Z) looking north (-Z) at Jagat Mandir!
    camPitch: 0.12,
    camMode: 0,
    grounded: true,
    emote: null,
    emoteTimer: 0,
    speed: 0,
    energy: 100,
    vehicle: null,
    mods: {
      fly: false,
      speedMult: 1,
      superJump: false,
      ghost: false,
      unlimitedEnergy: false,
    },
    stepAccum: 0,
  };

  function rebuildAppearance(cfg) {
    scene.remove(player.rig.root);
    player.rig = createHumanCharacter({
      gender: cfg.gender || 'male',
      outfit: cfg.outfit || (cfg.gender === 'female' ? 'saree' : 'kurta'),
      topColor: cfg.color || '#d89b42',
      bottomColor: cfg.outfit === 'saree' ? cfg.color : (cfg.outfit === 'shirt' ? '#364352' : '#e4dccd'),
      tilak: true,
    });
    player.rig.root.position.copy(player.pos);
    player.rig.root.rotation.y = player.yaw;
    scene.add(player.rig.root);
  }

  function triggerEmote(name) {
    player.emote = name;
    player.emoteTimer = name === 'sit' ? 999 : (name === 'garba' ? 6 : 3.2);
  }

  function cycleCamera() {
    player.camMode = (player.camMode + 1) % CAM_MODES.length;
    return CAM_MODES[player.camMode];
  }

  function teleport(x, z, yOverride) {
    player.pos.set(x, yOverride ?? getWalkableHeight(x, z) + 0.15, z);
    player.vel.set(0, 0, 0);
    if (player.vehicle) {
      player.vehicle.group.position.set(x, getWalkableHeight(x, z), z);
    }
  }

  function resolveCollisions(nx, nz) {
    if (player.mods.ghost || player.mods.fly) return { x: nx, z: nz };
    let rx = nx, rz = nz;
    const rad = 0.42;
    for (let i = 0; i < colliders.length; i++) {
      const c = colliders[i];
      if (Math.abs(rx - c.x) < c.hw + rad && Math.abs(rz - c.z) < c.hd + rad) {
        const dx = (c.hw + rad) - Math.abs(rx - c.x);
        const dz = (c.hd + rad) - Math.abs(rz - c.z);
        if (dx < dz) rx += (rx < c.x ? -dx : dx);
        else rz += (rz < c.z ? -dz : dz);
      }
    }
    // Keep within playable island/sea bounds
    rx = Math.max(-440, Math.min(340, rx));
    rz = Math.max(-450, Math.min(260, rz));
    return { x: rx, z: rz };
  }

  const camTarget = new THREE.Vector3();
  const camDesired = new THREE.Vector3();

  function update(dt, elapsed, input, camera, audio) {
    if (player.vehicle) {
      // Player sits inside vehicle
      player.rig.root.visible = false;
      player.pos.copy(player.vehicle.group.position);
      player.yaw = player.vehicle.heading;
      player.speed = Math.abs(player.vehicle.speed);
      return;
    }

    player.rig.root.visible = player.camMode !== 3; // Hide in First-Person

    // Movement vector relative to camera yaw
    let ix = input.moveX;
    let iy = input.moveY;
    if (Math.hypot(ix, iy) > 1) {
      const l = Math.hypot(ix, iy);
      ix /= l; iy /= l;
    }

    const moving = Math.hypot(ix, iy) > 0.08;
    if (moving && player.emote === 'sit') {
      player.emote = null;
      player.emoteTimer = 0;
    }

    const sprinting = input.sprint && (player.energy > 5 || player.mods.unlimitedEnergy);
    const baseSpeed = sprinting ? 7.6 : 4.1;
    const targetSpeed = moving ? baseSpeed * player.mods.speedMult : 0;

    if (moving && sprinting && !player.mods.unlimitedEnergy) {
      player.energy = Math.max(0, player.energy - dt * 16);
    } else {
      player.energy = Math.min(100, player.energy + dt * 20);
    }

    // Camera-relative forward & right vectors
    const fwdX = -Math.sin(player.camYaw);
    const fwdZ = -Math.cos(player.camYaw);
    const rightX = Math.cos(player.camYaw);
    const rightZ = -Math.sin(player.camYaw);

    const wishX = fwdX * iy + rightX * ix;
    const wishZ = fwdZ * iy + rightZ * ix;

    const accel = 11;
    player.vel.x = THREE.MathUtils.lerp(player.vel.x, wishX * targetSpeed, Math.min(1, dt * accel));
    player.vel.z = THREE.MathUtils.lerp(player.vel.z, wishZ * targetSpeed, Math.min(1, dt * accel));

    if (moving) {
      const wishYaw = Math.atan2(wishX, wishZ);
      let diff = wishYaw - player.yaw;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      player.yaw += diff * Math.min(1, dt * 10);
      if (player.emote && player.emote !== 'garba') {
        player.emote = null;
      }
    }

    if (player.mods.fly) {
      const vy = (input.jump ? 1 : 0) * 14 - (input.descend ? 1 : 0) * 14;
      player.vel.y = vy;
      player.pos.y = Math.max(1.0, Math.min(160, player.pos.y + vy * dt));
      player.grounded = false;
    } else {
      // Jump & gravity
      if (input.jump && player.grounded) {
        player.vel.y = player.mods.superJump ? 18 : 7.8;
        player.grounded = false;
      }
      player.vel.y -= 20 * dt;
      player.pos.y += player.vel.y * dt;

      const groundY = getWalkableHeight(player.pos.x, player.pos.z);
      const minY = Math.max(groundY, WORLD.seaLevel - 0.55); // wade / float in sea!
      if (player.pos.y <= minY) {
        player.pos.y = minY;
        player.vel.y = 0;
        player.grounded = true;
      }
    }

    const res = resolveCollisions(player.pos.x + player.vel.x * dt, player.pos.z + player.vel.z * dt);
    player.pos.x = res.x;
    player.pos.z = res.z;
    player.speed = Math.hypot(player.vel.x, player.vel.z);

    if (player.emoteTimer > 0 && player.emote !== 'sit') {
      player.emoteTimer -= dt;
      if (player.emoteTimer <= 0) player.emote = null;
    }

    player.rig.root.position.copy(player.pos);
    player.rig.root.rotation.y = player.yaw;
    player.rig.animate(dt, player.speed, elapsed, player.emote, !player.grounded && !player.mods.fly);

    // Surface-aware footsteps
    if (player.grounded && player.speed > 0.6 && audio) {
      player.stepAccum += dt * (player.speed * 0.42);
      if (player.stepAccum >= 1) {
        player.stepAccum = 0;
        const surf = (Math.abs(player.pos.x) < 22 && Math.abs(player.pos.z) < 22) ? 'marble'
          : (player.pos.x < -98 ? 'sand' : 'asphalt');
        audio.playFootstep(surf);
      }
    }

    // === GTA CAMERA MODES ===
    let dist = 5.8, height = 2.4, sideOff = 0.0, fov = 56;
    if (player.camMode === 1) { // Close Over-Shoulder
      dist = 2.9; height = 1.72; sideOff = 0.62; fov = 54;
    } else if (player.camMode === 2) { // Far
      dist = 10.5; height = 4.2; fov = 58;
    } else if (player.camMode === 3) { // First-Person
      dist = 0.0; height = 1.62; fov = 66;
    } else if (player.camMode === 4) { // Cinematic gentle orbit
      dist = 7.8; height = 3.1; fov = 52;
      player.camYaw += dt * 0.22;
    }

    // Dynamic FOV kick at high speed
    camera.fov = THREE.MathUtils.lerp(camera.fov, fov + Math.min(14, player.speed * 0.9), dt * 6);
    camera.updateProjectionMatrix();

    if (player.camMode === 3) {
      camera.position.set(player.pos.x, player.pos.y + 1.6, player.pos.z);
      camTarget.set(
        player.pos.x - Math.sin(player.camYaw) * 10,
        player.pos.y + 1.6 - Math.sin(player.camPitch) * 6,
        player.pos.z - Math.cos(player.camYaw) * 10
      );
      camera.lookAt(camTarget);
    } else {
      const pitch = Math.max(-0.22, Math.min(0.95, player.camPitch));
      camDesired.set(
        player.pos.x + Math.sin(player.camYaw) * Math.cos(pitch) * dist + Math.cos(player.camYaw) * sideOff,
        Math.max(getWalkableHeight(player.pos.x, player.pos.z) + 0.6, player.pos.y + height + Math.sin(pitch) * dist * 0.65),
        player.pos.z + Math.cos(player.camYaw) * Math.cos(pitch) * dist - Math.sin(player.camYaw) * sideOff
      );
      camera.position.lerp(camDesired, Math.min(1, dt * 10));
      camTarget.set(
        player.pos.x + Math.cos(player.camYaw) * sideOff * 0.6,
        player.pos.y + 1.38,
        player.pos.z - Math.sin(player.camYaw) * sideOff * 0.6
      );
      camera.lookAt(camTarget);
    }
  }

  return { player, rebuildAppearance, triggerEmote, cycleCamera, teleport, update };
}
