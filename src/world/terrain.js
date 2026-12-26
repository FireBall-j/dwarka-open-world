import * as THREE from 'three';
import { WORLD, getTerrainHeight, distToRoad } from '../config.js';
import { textures } from './textures.js';

// Builds realistic Dwarka terrain mesh with vertex-color blended natural coastal tones
// modulated by Poly Haven CC0 sand/earth/rock micro-detail.
// Zero artificial grids, zero orange dot patterns, zero navy ground at night.
export function buildTerrain(scene) {
  const segs = 170;
  const size = WORLD.size;
  const geo = new THREE.PlaneGeometry(size, size, segs, segs);
  geo.rotateX(-Math.PI / 2);

  const pos = geo.attributes.position;
  const colors = new Float32Array(pos.count * 3);

  const cSandWet = new THREE.Color('#aa987d');
  const cSandDry = new THREE.Color('#dfd0b3');
  const cEarth = new THREE.Color('#c2b294');
  const cGrass = new THREE.Color('#979b76');
  const cRock = new THREE.Color('#8c8578');
  const cTown = new THREE.Color('#c9beab');
  const cGopi = new THREE.Color('#d4b97e');
  const cUnder = new THREE.Color('#5a6b65');
  const tmp = new THREE.Color();

  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const z = pos.getZ(i);
    const h = getTerrainHeight(x, z);
    pos.setY(i, h);

    // Subtle organic variation (low frequency noise, never dotty!)
    const n = (Math.sin(x * 0.031 + z * 0.017) * 0.5 + 0.5) * 0.14
            + (Math.cos(x * 0.07 - z * 0.05) * 0.5 + 0.5) * 0.06;

    if (h < -0.25) {
      tmp.copy(cUnder);
    } else if (h < 0.85) {
      const t = Math.max(0, (h + 0.25) / 1.1);
      tmp.copy(cSandWet).lerp(cSandDry, t);
    } else if (Math.hypot(x + 162, z + 206) < 28) {
      // Bhadkeshwar basalt sea rock
      tmp.copy(cRock).offsetHSL(0, 0, n * 0.35 - 0.04);
    } else if (Math.hypot(x - 186, z + 242) < 34) {
      // Gopi Talav ochre sacred earth
      tmp.copy(cGopi).offsetHSL(0, 0, n * 0.25 - 0.02);
    } else {
      const inTown = x > -78 && x < 126 && z > -115 && z < 36;
      const rd = distToRoad(x, z);
      if (inTown) {
        tmp.copy(cTown).lerp(cEarth, rd.centerDist < 12 ? 0.15 : 0.45);
      } else if (h < 1.95) {
        tmp.copy(cSandDry).lerp(cEarth, Math.min(1, (h - 0.85) / 1.1));
      } else {
        // Coastal Gujarat dry dusty scrub & grass
        const gt = Math.max(0, Math.min(1, Math.sin(x * 0.019) * Math.cos(z * 0.022) * 0.5 + 0.5));
        tmp.copy(cEarth).lerp(cGrass, gt * 0.62);
      }
      tmp.offsetHSL(0, 0, n * 0.22 - 0.04);
    }

    colors[i * 3] = tmp.r;
    colors[i * 3 + 1] = tmp.g;
    colors[i * 3 + 2] = tmp.b;
  }

  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geo.computeVertexNormals();

  // Tile the Poly Haven coastal sand texture naturally (warm sunlit Gujarat limestone/sand, never dark mud!)
  const diff = textures.pbr.sand?.diff ? textures.pbr.sand.diff.clone() : null;
  const nor = textures.pbr.sand?.nor ? textures.pbr.sand.nor.clone() : null;
  const rough = textures.pbr.sand?.rough ? textures.pbr.sand.rough.clone() : null;
  for (const t of [diff, nor, rough]) {
    if (!t) continue;
    t.needsUpdate = true;
    t.wrapS = THREE.RepeatWrapping;
    t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(68, 68);
  }
  if (diff) diff.colorSpace = THREE.SRGBColorSpace;

  const mat = new THREE.MeshStandardMaterial({
    color: '#e8e0cf',
    vertexColors: true,
    map: diff,
    normalMap: nor,
    normalScale: new THREE.Vector2(0.32, 0.32),
    roughnessMap: rough,
    roughness: 0.94,
    metalness: 0.0,
  });

  const mesh = new THREE.Mesh(geo, mat);
  mesh.receiveShadow = true;
  mesh.name = 'dwarka_terrain';
  scene.add(mesh);

  // Extended distant coastal horizon apron so camera never sees void edges
  const outerGeo = new THREE.RingGeometry(size * 0.49, size * 1.9, 64);
  outerGeo.rotateX(-Math.PI / 2);
  const outerMat = new THREE.MeshStandardMaterial({
    color: '#9b917c',
    roughness: 0.95,
    metalness: 0.0,
  });
  const outer = new THREE.Mesh(outerGeo, outerMat);
  outer.position.y = -0.35;
  scene.add(outer);

  // Sacred Gopi Talav water basin (north-east, ochre calm pond)
  const gopiWater = new THREE.Mesh(
    new THREE.CircleGeometry(18, 36),
    new THREE.MeshStandardMaterial({
      color: '#5a6e59',
      roughness: 0.16,
      metalness: 0.25,
      transparent: true,
      opacity: 0.88,
    })
  );
  gopiWater.rotation.x = -Math.PI / 2;
  gopiWater.position.set(186, 1.55, -242);
  scene.add(gopiWater);

  // Elevated paved temple plaza apron around Dwarkadhish Temple
  const plinthDiff = textures.pbr.paving?.diff ? textures.pbr.paving.diff.clone() : null;
  const plinthNor = textures.pbr.paving?.nor ? textures.pbr.paving.nor.clone() : null;
  for (const t of [plinthDiff, plinthNor]) {
    if (!t) continue;
    t.needsUpdate = true;
    t.wrapS = THREE.RepeatWrapping;
    t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(14, 14);
  }
  if (plinthDiff) plinthDiff.colorSpace = THREE.SRGBColorSpace;
  const plaza = new THREE.Mesh(
    new THREE.BoxGeometry(44, 0.35, 42),
    new THREE.MeshStandardMaterial({
      color: '#dcd2c0',
      map: plinthDiff,
      normalMap: plinthNor,
      normalScale: new THREE.Vector2(0.55, 0.55),
      roughness: 0.82,
    })
  );
  plaza.position.set(0, WORLD.templePlinthY - 0.14, 0);
  plaza.receiveShadow = true;
  scene.add(plaza);

  return { mesh, gopiWater, mat };
}
