import * as THREE from 'three';
import { MarbleTextureSet } from './proceduralTextures';

export interface MarbleFragmentsHandle {
  group: THREE.Group;
  update: (time: number) => void;
  dispose: () => void;
}

function makeRng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function createFracturedRockGeo(radius: number, seed: number): THREE.BufferGeometry {
  const rng = makeRng(seed);
  const raw = new THREE.IcosahedronGeometry(radius, 1);
  const pos = raw.attributes.position as THREE.BufferAttribute;

  const planes = Array.from({ length: 4 }, () => ({
    n: new THREE.Vector3(rng() - 0.5, rng() - 0.5, rng() - 0.5).normalize(),
    d: radius * (0.42 + rng() * 0.34),
  }));

  const v = new THREE.Vector3();
  const stretch = new THREE.Vector3(0.75 + rng() * 0.6, 0.58 + rng() * 0.55, 0.65 + rng() * 0.55);

  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    const j = 0.8 + (Math.sin(v.x * 8.1 + seed) * Math.cos(v.y * 6.3 - seed) * 0.5 + 0.5) * 0.36;
    v.multiplyScalar(j);
    for (const p of planes) {
      const proj = v.dot(p.n);
      if (proj > p.d) v.addScaledVector(p.n, p.d - proj);
    }
    v.multiply(stretch);
    pos.setXYZ(i, v.x, v.y, v.z);
  }

  const nonIdx = raw.toNonIndexed();
  raw.dispose();
  nonIdx.computeVertexNormals();
  return nonIdx;
}

interface FragmentSpec {
  pos: [number, number, number];
  radius: number;
  rot: [number, number, number];
  amp: number;
  speed: number;
  rotSpeed: number;
  seed: number;
  dark?: boolean;
}

/**
 * 1:1 Reference Floating Fractured Marble Debris:
 * Positioned directly at the reference image coordinates around the statue's
 * shattered right temple, beside the tilted portal, and across the left sky.
 */
export function createMarbleFragments(
  statueMarble: MarbleTextureSet,
  isMobile = false
): MarbleFragmentsHandle {
  const group = new THREE.Group();
  group.name = 'MarbleFragments';

  const lightMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#9ea4ae'),
    map: statueMarble.map,
    bumpMap: statueMarble.bumpMap,
    bumpScale: 0.055,
    roughness: 0.90,
    metalness: 0.04,
    flatShading: true,
  });

  const darkMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#343942'),
    map: statueMarble.map,
    bumpMap: statueMarble.bumpMap,
    bumpScale: 0.075,
    roughness: 0.94,
    metalness: 0.04,
    flatShading: true,
  });

  const allSpecs: FragmentSpec[] = [
    // Prominent floating stone upper-left of tilted portal (x≈47%, y≈30%)
    { pos: [-0.45, 5.75, -1.6], radius: 0.42, rot: [0.5, 0.8, 0.3], amp: 0.08, speed: 0.32, rotSpeed: 0.04, seed: 101 },
    // Mid-left stone hovering between ZENVITRA & tall tower (x≈37%, y≈55%)
    { pos: [-2.15, 3.65, -2.0], radius: 0.30, rot: [1.1, 0.2, 0.6], amp: 0.09, speed: 0.38, rotSpeed: 0.05, seed: 102 },
    // Left sky counterweight boulder below wordmark (x≈19%, y≈58%)
    { pos: [-4.65, 3.35, -0.8], radius: 0.42, rot: [0.3, 1.2, -0.4], amp: 0.08, speed: 0.29, rotSpeed: 0.04, seed: 103, dark: true },
    // Tiny shard inside portal clouds (x≈55%, y≈48%)
    { pos: [1.15, 4.35, -5.0], radius: 0.16, rot: [0.8, 0.4, 1.0], amp: 0.06, speed: 0.42, rotSpeed: 0.06, seed: 104 },
    // Dramatic dark marble wedges exploding off statue's shattered right temple (x≈78..95%, y≈20..52%)
    { pos: [5.95, 5.15, 2.3], radius: 0.62, rot: [0.7, 0.5, -0.4], amp: 0.07, speed: 0.30, rotSpeed: 0.03, seed: 201, dark: true },
    { pos: [6.85, 6.25, 1.8], radius: 0.36, rot: [1.3, 0.3, 0.7], amp: 0.06, speed: 0.36, rotSpeed: 0.04, seed: 202, dark: true },
    { pos: [6.55, 4.05, 2.1], radius: 0.54, rot: [0.4, 1.1, -0.6], amp: 0.07, speed: 0.28, rotSpeed: 0.03, seed: 203, dark: true },
    { pos: [5.65, 3.45, 2.6], radius: 0.24, rot: [0.9, 0.7, 0.2], amp: 0.06, speed: 0.44, rotSpeed: 0.05, seed: 204 },
    { pos: [7.25, 5.45, 1.2], radius: 0.20, rot: [1.4, 0.2, 0.9], amp: 0.05, speed: 0.48, rotSpeed: 0.06, seed: 205 },
    { pos: [5.15, 2.85, 2.4], radius: 0.26, rot: [0.2, 0.9, 0.5], amp: 0.05, speed: 0.40, rotSpeed: 0.05, seed: 206, dark: true },
    // Far tiny flake near top right cloud peak
    { pos: [6.15, 6.85, 1.5], radius: 0.14, rot: [0.6, 0.3, 0.8], amp: 0.05, speed: 0.46, rotSpeed: 0.06, seed: 207 },
  ];

  const specs = isMobile ? allSpecs.slice(0, 8) : allSpecs;
  const items: { mesh: THREE.Mesh; geo: THREE.BufferGeometry; spec: FragmentSpec }[] = [];

  for (const spec of specs) {
    const geo = createFracturedRockGeo(spec.radius, spec.seed);
    const mesh = new THREE.Mesh(geo, spec.dark ? darkMat : lightMat);
    mesh.position.set(...spec.pos);
    mesh.rotation.set(...spec.rot);
    group.add(mesh);
    items.push({ mesh, geo, spec });
  }

  return {
    group,
    update: (time) => {
      for (const item of items) {
        const { spec, mesh } = item;
        mesh.position.y = spec.pos[1] + Math.sin(time * spec.speed + spec.seed) * spec.amp;
        mesh.rotation.x = spec.rot[0] + Math.sin(time * spec.rotSpeed + spec.seed) * 0.05;
        mesh.rotation.y = spec.rot[1] + time * spec.rotSpeed * 0.35;
      }
    },
    dispose: () => {
      for (const item of items) item.geo.dispose();
      lightMat.dispose();
      darkMat.dispose();
    },
  };
}
