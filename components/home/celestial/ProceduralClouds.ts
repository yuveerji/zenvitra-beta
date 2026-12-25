import * as THREE from 'three';

export interface ProceduralCloudsHandle {
  group: THREE.Group;
  update: (time: number, parallaxX: number) => void;
  dispose: () => void;
}

/**
 * Empty atmospheric placeholder — all clouds & mist are now synthesized
 * seamlessly inside the aspect-safe Simplex GLSL CelestialSky shader,
 * eliminating every rectangular plane edge and horizontal horizon seam.
 */
export function createProceduralClouds(_isMobile = false): ProceduralCloudsHandle {
  const group = new THREE.Group();
  group.name = 'ProceduralClouds';
  return {
    group,
    update: () => {},
    dispose: () => {},
  };
}
