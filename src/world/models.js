import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { WORLD, getTerrainHeight } from '../config.js';

// Loads verified Poly Haven CC0 1.0 photo-scanned 3D GLTF models and places them
// respectfully in Dwarkadhish Temple, Gomti Ghat, Main Bazaar shops, and Dwarka Beach.
// Fails gracefully if offline path missing — zero crashes ever.

const MODEL_DEFS = [
  { key: 'diya', url: './models/brass_diya_lantern/brass_diya_lantern_1k.gltf' },
  { key: 'pot', url: './models/brass_pot_01/brass_pot_01_1k.gltf' },
  { key: 'elephant', url: './models/carved_wooden_elephant/carved_wooden_elephant_1k.gltf' },
  { key: 'bench', url: './models/painted_wooden_bench/painted_wooden_bench_1k.gltf' },
];

export async function loadAndPlaceCC0Models(scene) {
  const loader = new GLTFLoader();
  const loaded = {};
  const group = new THREE.Group();
  group.name = 'cc0_models';

  await Promise.all(MODEL_DEFS.map((d) => new Promise((resolve) => {
    loader.load(
      d.url,
      (gltf) => {
        loaded[d.key] = gltf.scene;
        resolve();
      },
      undefined,
      () => resolve() // graceful silent skip
    );
  })));

  const placeNormalized = (key, x, y, z, targetHeight, rotY = 0) => {
    const src = loaded[key];
    if (!src) return null;
    const inst = src.clone(true);
    const box = new THREE.Box3().setFromObject(src);
    const size = new THREE.Vector3();
    box.getSize(size);
    const scale = targetHeight / Math.max(0.01, size.y);
    inst.scale.setScalar(scale);
    inst.updateMatrixWorld(true);
    const b2 = new THREE.Box3().setFromObject(inst);
    inst.position.set(x, y - b2.min.y, z);
    inst.rotation.y = rotY;
    inst.traverse((o) => {
      if (o.isMesh) {
        o.castShadow = true;
        o.receiveShadow = true;
      }
    });
    group.add(inst);
    return inst;
  };

  const baseY = WORLD.templePlinthY;

  // 1) Brass Diya Lanterns inside Dwarkadhish Sabha Mandapa & Garbhagriha doorway
  placeNormalized('diya', -2.6, baseY + 0.34, -0.4, 0.72, 0.25);
  placeNormalized('diya', 2.6, baseY + 0.34, -0.4, 0.72, -0.25);
  placeNormalized('diya', -2.8, baseY + 0.32, 6.2, 0.68, 0.4);
  placeNormalized('diya', 2.8, baseY + 0.32, 6.2, 0.68, -0.4);

  // 2) Brass Temple Pots (Kalash/Lota) flanking sanctum throne & ghat
  placeNormalized('pot', -2.35, baseY + 0.42, -6.2, 0.52, 0);
  placeNormalized('pot', 2.35, baseY + 0.42, -6.2, 0.52, 0.8);
  placeNormalized('pot', -4.2, baseY + 0.22, 11.4, 0.48, 0.5);
  placeNormalized('pot', 4.2, baseY + 0.22, 11.4, 0.48, -0.5);

  // 3) Carved Wooden Elephants welcoming pilgrims at Swarg Dwar courtyard & Souvenir Shop
  placeNormalized('elephant', -4.2, baseY + 0.16, 15.8, 1.35, Math.PI * 0.12);
  placeNormalized('elephant', 4.2, baseY + 0.16, 15.8, 1.35, -Math.PI * 0.12);
  placeNormalized('elephant', -32.2, getTerrainHeight(-32.2, -50.2), -50.2, 0.75, Math.PI);

  // 4) Painted Wooden Benches along Gomti Ghat & Dwarka Beach sunset promenade
  placeNormalized('bench', -18, 0.85, 48.2, 0.82, Math.PI);
  placeNormalized('bench', -8, 0.85, 48.2, 0.82, Math.PI);
  placeNormalized('bench', 14, 0.85, 48.2, 0.82, Math.PI);
  placeNormalized('bench', -102, Math.max(1.2, getTerrainHeight(-102, -8)), -8, 0.82, -Math.PI / 2);
  placeNormalized('bench', -102, Math.max(1.2, getTerrainHeight(-102, -26)), -26, 0.82, -Math.PI / 2);

  scene.add(group);
  return { count: group.children.length, group };
}
