import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

// Merges all static Mesh children inside a group by material UUID.
// Works both for world static groups (town/temple/roads/trees) AND inside dynamic
// character/vehicle sub-groups (e.g., head, torso, chassis) to slash draw calls < 400!
export function mergeStaticMeshes(parentContainer, targetRoot, opts = {}) {
  const skip = new Set(opts.skip || []);
  targetRoot.updateMatrixWorld(true);
  const invRoot = opts.localSpace ? targetRoot.matrixWorld.clone().invert() : null;

  const buckets = new Map();
  const toRemove = [];

  targetRoot.traverse((obj) => {
    if (!obj.isMesh || obj.isInstancedMesh) return;
    if (opts.onlyVisible && !obj.visible) return;
    let anc = obj;
    while (anc) {
      if (skip.has(anc)) return;
      if (opts.onlyVisible && !anc.visible) return;
      anc = anc.parent;
    }
    const mat = obj.material;
    if (!mat || Array.isArray(mat) || (mat.transparent && !opts.includeTransparent)) return;
    if (!obj.geometry || !obj.geometry.attributes?.position) return;

    let geo = obj.geometry.clone();
    if (geo.index) geo = geo.toNonIndexed();
    for (const key of Object.keys(geo.attributes)) {
      if (key !== 'position' && key !== 'normal' && key !== 'uv') {
        geo.deleteAttribute(key);
      }
    }
    if (!geo.attributes.normal) geo.computeVertexNormals();
    if (!geo.attributes.uv) {
      const n = geo.attributes.position.count;
      geo.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(n * 2), 2));
    }

    if (invRoot) {
      const m = new THREE.Matrix4().multiplyMatrices(invRoot, obj.matrixWorld);
      geo.applyMatrix4(m);
    } else {
      geo.applyMatrix4(obj.matrixWorld);
    }

    const key = mat.uuid + (obj.castShadow ? '_cs' : '') + (obj.receiveShadow ? '_rs' : '');
    if (!buckets.has(key)) {
      buckets.set(key, { mat, geos: [], castShadow: !!obj.castShadow, receiveShadow: !!obj.receiveShadow });
    }
    buckets.get(key).geos.push(geo);
    toRemove.push(obj);
  });

  if (toRemove.length < 2) return 0;

  const mergedGroup = opts.localSpace ? targetRoot : new THREE.Group();
  if (!opts.localSpace) mergedGroup.name = (targetRoot.name || 'static') + '_merged';

  for (const obj of toRemove) {
    if (obj.parent) obj.parent.remove(obj);
  }

  for (const b of buckets.values()) {
    const merged = mergeGeometries(b.geos, false);
    if (!merged) continue;
    for (const g of b.geos) g.dispose();
    const m = new THREE.Mesh(merged, b.mat);
    m.castShadow = b.castShadow;
    m.receiveShadow = b.receiveShadow;
    mergedGroup.add(m);
  }

  if (!opts.localSpace) parentContainer.add(mergedGroup);
  return toRemove.length;
}
