import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MarbleTextureSet } from './proceduralTextures';

export interface MonumentalStatueHandle {
  group: THREE.Group;
  update: (time: number) => void;
  dispose: () => void;
}

/**
 * Colossal Classical Marble Monument (1:1 reference placement on RIGHT third):
 * - Loads self-hosted CC0 museum-grade classical sculpture (/assets/models/classical-bust.glb,
 *   19,098 tris, real carved eyelids, straight Greek nose, Cupid's-bow lips, jaw, neck,
 *   and wavy classical hair).
 * - Graded into moody weathered slate-silver marble matching the reference chiaroscuro.
 * - Delicate thin fractured marble shard plates hug the outer right temple break
 *   (no bulky black origami pyramids).
 */
export function createMonumentalStatue(statueMarble: MarbleTextureSet): MonumentalStatueHandle {
  const group = new THREE.Group();
  group.name = 'MonumentalStatue';

  const disposables: (THREE.BufferGeometry | THREE.Material)[] = [];
  const track = <T extends THREE.BufferGeometry | THREE.Material>(item: T): T => {
    disposables.push(item);
    return item;
  };

  // Moody weathered classical slate-marble (matte roughness via map)
  const marbleMat = track(
    new THREE.MeshStandardMaterial({
      color: new THREE.Color('#8e949e'),
      map: statueMarble.map,
      bumpMap: statueMarble.bumpMap,
      bumpScale: 0.024,
      roughnessMap: statueMarble.roughnessMap,
      roughness: 1.0,
      metalness: 0.03,
    })
  );

  // Cohesive weathered grey-slate fracture shards matching bust marble tone
  const fractureMat = track(
    new THREE.MeshStandardMaterial({
      color: new THREE.Color('#6e7480'),
      map: statueMarble.map,
      bumpMap: statueMarble.bumpMap,
      bumpScale: 0.045,
      roughness: 0.94,
      metalness: 0.03,
      flatShading: true,
    })
  );

  // Positioned cleanly on RIGHT third so entire crown fits below Navbar & both arches breathe!
  const statueAnchor = new THREE.Group();
  statueAnchor.position.set(4.15, 0.0, 1.95);
  statueAnchor.rotation.set(0.05, -0.46, 0.01);
  group.add(statueAnchor);

  // ── SUBTLE ANGULAR SHATTERED MARBLE SLIVERS ON OUTER RIGHT TEMPLE / CHEEK ──
  const buildSlab = (w: number, h: number, d: number, seed: number) => {
    const geo = new THREE.IcosahedronGeometry(Math.max(w, h) * 0.52, 0);
    const pos = geo.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < pos.count; i++) {
      const vx = pos.getX(i);
      const vy = pos.getY(i);
      const vz = pos.getZ(i);
      const j = 0.85 + Math.sin(vx * 6.2 + seed) * Math.cos(vy * 5.4 - seed) * 0.25;
      pos.setXYZ(i, vx * j * (w / Math.max(w, h)), vy * j * (h / Math.max(w, h)), vz * (d / Math.max(w, h)));
    }
    const nonIdx = geo.toNonIndexed();
    geo.dispose();
    nonIdx.computeVertexNormals();
    return track(nonIdx);
  };

  const fractureCluster = new THREE.Group();
  fractureCluster.position.set(1.22, 4.75, -0.15);
  const shardSpecs: { pos: [number, number, number]; size: [number, number, number]; rot: [number, number, number]; seed: number }[] = [
    { pos: [0.10, 0.38, 0.06], size: [0.76, 0.58, 0.32], rot: [0.18, 0.45, -0.35], seed: 11 },
    { pos: [0.48, -0.12, 0.14], size: [0.64, 0.48, 0.28], rot: [-0.22, 0.65, 0.28], seed: 23 },
    { pos: [0.22, -0.78, 0.02], size: [0.72, 0.52, 0.34], rot: [0.15, 0.25, -0.62], seed: 37 },
    { pos: [0.84, 0.68, -0.22], size: [0.52, 0.40, 0.26], rot: [0.25, -0.35, 0.42], seed: 51 },
  ];
  for (const s of shardSpecs) {
    const m = new THREE.Mesh(buildSlab(...s.size, s.seed), fractureMat);
    m.position.set(...s.pos);
    m.rotation.set(...s.rot);
    fractureCluster.add(m);
  }
  statueAnchor.add(fractureCluster);

  // ── LOAD REAL CC0 CLASSICAL MARBLE BUST (.glb) ──
  const loader = new GLTFLoader();
  let disposed = false;

  loader.load(
    '/assets/models/classical-bust.glb',
    (gltf) => {
      if (disposed) {
        gltf.scene.traverse((obj) => {
          if (obj instanceof THREE.Mesh) {
            obj.geometry?.dispose();
            const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
            mats.forEach((mt) => mt?.dispose());
          }
        });
        return;
      }

      const model = gltf.scene;
      model.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          const srcMat = obj.material as THREE.MeshStandardMaterial;
          const mat = track(
            new THREE.MeshStandardMaterial({
              color: new THREE.Color('#8e949e'),
              map: statueMarble.map,
              normalMap: srcMat?.normalMap || null,
              normalScale: new THREE.Vector2(1.25, 1.25),
              bumpMap: srcMat?.normalMap ? null : statueMarble.bumpMap,
              bumpScale: 0.024,
              roughnessMap: statueMarble.roughnessMap,
              roughness: 1.0,
              metalness: 0.03,
            })
          );
          obj.material = mat;
          obj.castShadow = false;
          obj.receiveShadow = false;
          if (obj.geometry) {
            obj.geometry.computeVertexNormals();
          }
        }
      });

      // Normalize height so full crown sits comfortably inside viewport below Navbar
      // while burying the museum foot cleanly inside our sleek dark stepped plinth
      const box = new THREE.Box3().setFromObject(model);
      const size = new THREE.Vector3();
      const center = new THREE.Vector3();
      box.getSize(size);
      box.getCenter(center);

      const targetHeight = 8.9;
      const scale = targetHeight / Math.max(size.y, 0.001);
      model.scale.setScalar(scale);
      model.position.set(-center.x * scale, -box.min.y * scale - 1.55, -center.z * scale);
      statueAnchor.add(model);
    },
    undefined,
    () => {
      if (disposed) return;
      const fb = new THREE.Mesh(track(new THREE.CylinderGeometry(1.0, 1.6, 5.5, 18)), marbleMat);
      fb.position.set(0, 3.2, 0);
      statueAnchor.add(fb);
    }
  );

  return {
    group,
    update: (time) => {
      fractureCluster.position.y = 4.75 + Math.sin(time * 0.35) * 0.02;
    },
    dispose: () => {
      disposed = true;
      for (const d of disposables) d.dispose();
    },
  };
}
