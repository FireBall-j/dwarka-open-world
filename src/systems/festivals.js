import * as THREE from 'three';
import { WORLD } from '../config.js';
import { textures } from '../world/textures.js';

// Festivals & Weather FX:
// - Rain particles following player
// - Janmashtami (Matki Phod clay pot suspended above bazaar street!)
// - Diwali (festive rangolis & fireworks burst system!)
export function createFestivalsAndWeather(scene) {
  // === RAIN PARTICLES ===
  const rainCount = 600;
  const rainGeo = new THREE.BufferGeometry();
  const rainPos = new Float32Array(rainCount * 3);
  for (let i = 0; i < rainCount; i++) {
    rainPos[i * 3] = (Math.random() - 0.5) * 60;
    rainPos[i * 3 + 1] = Math.random() * 28;
    rainPos[i * 3 + 2] = (Math.random() - 0.5) * 60;
  }
  rainGeo.setAttribute('position', new THREE.BufferAttribute(rainPos, 3));
  const rain = new THREE.Points(
    rainGeo,
    new THREE.PointsMaterial({ color: '#c8d6df', size: 0.16, transparent: true, opacity: 0.55 })
  );
  rain.visible = false;
  scene.add(rain);

  // === JANMASHTAMI MATKI PHOD ===
  const matkiGroup = new THREE.Group();
  const pot = new THREE.Mesh(
    new THREE.SphereGeometry(0.65, 12, 10),
    new THREE.MeshStandardMaterial({ color: '#a8522f', roughness: 0.75 })
  );
  pot.position.set(0, 8.2, -38);
  const ropeMat = new THREE.LineBasicMaterial({ color: '#d8a648' });
  const r1 = new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(-12, 9.8, -38), new THREE.Vector3(0, 8.5, -38), new THREE.Vector3(12, 9.8, -38)]), ropeMat);
  matkiGroup.add(pot, r1);
  matkiGroup.visible = false;
  scene.add(matkiGroup);

  // === DIWALI RANGOLI DECORATIONS ===
  const diwaliGroup = new THREE.Group();
  for (const [rx, rz] of [[0, 26], [10, -40], [-10, -40], [42, -92]]) {
    const rg = new THREE.Mesh(
      new THREE.PlaneGeometry(3.8, 3.8),
      new THREE.MeshBasicMaterial({ map: textures.rangoli, transparent: true, depthWrite: false })
    );
    rg.rotation.x = -Math.PI / 2;
    rg.position.set(rx, rx === 0 ? WORLD.templePlinthY - 0.8 : 2.3, rz);
    diwaliGroup.add(rg);
  }
  diwaliGroup.visible = false;
  scene.add(diwaliGroup);

  // === FIREWORKS PARTICLE POOL ===
  const fwCount = 180;
  const fwGeo = new THREE.BufferGeometry();
  const fwPos = new Float32Array(fwCount * 3);
  const fwCol = new Float32Array(fwCount * 3);
  const fwVel = [];
  for (let i = 0; i < fwCount; i++) {
    fwPos[i * 3 + 1] = -99;
    fwVel.push({ x: 0, y: 0, z: 0, life: 0 });
  }
  fwGeo.setAttribute('position', new THREE.BufferAttribute(fwPos, 3));
  fwGeo.setAttribute('color', new THREE.BufferAttribute(fwCol, 3));
  const fwPoints = new THREE.Points(
    fwGeo,
    new THREE.PointsMaterial({ size: 0.72, vertexColors: true, transparent: true, opacity: 0.92, depthWrite: false })
  );
  scene.add(fwPoints);

  function launchFirework(origin) {
    const palette = [
      new THREE.Color('#ffcf5e'),
      new THREE.Color('#ff7945'),
      new THREE.Color('#7ec8e3'),
      new THREE.Color('#e899dc'),
    ];
    const col = palette[Math.floor(Math.random() * palette.length)];
    for (let i = 0; i < fwCount; i++) {
      const a = Math.random() * Math.PI * 2;
      const e = (Math.random() - 0.35) * Math.PI;
      const spd = 6 + Math.random() * 14;
      fwPos[i * 3] = origin.x;
      fwPos[i * 3 + 1] = origin.y + 18;
      fwPos[i * 3 + 2] = origin.z;
      fwCol[i * 3] = col.r;
      fwCol[i * 3 + 1] = col.g;
      fwCol[i * 3 + 2] = col.b;
      fwVel[i] = {
        x: Math.cos(a) * Math.cos(e) * spd,
        y: Math.sin(e) * spd + 4,
        z: Math.sin(a) * Math.cos(e) * spd,
        life: 1.6 + Math.random() * 1.1,
      };
    }
    fwGeo.attributes.position.needsUpdate = true;
    fwGeo.attributes.color.needsUpdate = true;
  }

  let fwTimer = 0;

  function update(dt, elapsed, playerPos, weather, festival) {
    rain.visible = weather === 'rain';
    if (rain.visible) {
      rain.position.set(playerPos.x, playerPos.y - 4, playerPos.z);
      const rp = rainGeo.attributes.position;
      for (let i = 0; i < rainCount; i++) {
        let y = rp.getY(i) - dt * 26;
        if (y < -2) y = 26;
        rp.setY(i, y);
      }
      rp.needsUpdate = true;
    }

    matkiGroup.visible = festival === 'janmashtami';
    diwaliGroup.visible = festival === 'diwali';
    if (festival === 'diwali') {
      fwTimer -= dt;
      if (fwTimer <= 0) {
        fwTimer = 2.8;
        launchFirework({ x: playerPos.x + (Math.random() - 0.5) * 40, y: playerPos.y + 12, z: playerPos.z - 25 });
      }
    }

    let anyFw = false;
    for (let i = 0; i < fwCount; i++) {
      const v = fwVel[i];
      if (v.life > 0) {
        anyFw = true;
        v.life -= dt;
        v.y -= 9.5 * dt;
        fwPos[i * 3] += v.x * dt;
        fwPos[i * 3 + 1] += v.y * dt;
        fwPos[i * 3 + 2] += v.z * dt;
      }
    }
    if (anyFw) fwGeo.attributes.position.needsUpdate = true;
    void elapsed;
  }

  return { update, launchFirework };
}
