import * as THREE from 'three';

export interface HeroCameraHandle {
  camera: THREE.PerspectiveCamera;
  resize: (width: number, height: number) => void;
  update: (
    pointerX: number,
    pointerY: number,
    scrollRatio: number,
    dt: number,
    reducedMotion: boolean
  ) => void;
}

interface CameraPreset {
  fov: number;
  pos: [number, number, number];
  lookAt: [number, number, number];
}

function selectPreset(aspect: number): CameraPreset {
  if (aspect < 0.8) {
    // Portrait mobile: clear headroom below Navbar + bust + arches + reflective floor
    return {
      fov: 48,
      pos: [0.45, 1.35, 25.0],
      lookAt: [0.95, 3.65, 0.0],
    };
  }
  if (aspect < 1.25) {
    // Tablet framing preserving monumental perspective & full bust crown headroom
    return {
      fov: 42,
      pos: [0.15, 1.32, 20.5],
      lookAt: [0.55, 3.72, 0.0],
    };
  }
  // Exact 16:9 reference camera blueprint:
  // Full classical bust crown fits cleanly below Navbar, BOTH twin arches visible,
  // wide sweeping wet obsidian floor fills bottom y≈83-100%.
  return {
    fov: 36,
    pos: [0.0, 1.38, 17.8],
    lookAt: [0.0, 3.82, 0.0],
  };
}

export function createHeroCamera(width: number, height: number): HeroCameraHandle {
  const aspect = Math.max(width, 1) / Math.max(height, 1);
  const preset = selectPreset(aspect);

  const camera = new THREE.PerspectiveCamera(preset.fov, aspect, 0.2, 180);
  camera.position.set(...preset.pos);

  const targetPos = new THREE.Vector3(...preset.pos);
  const baseLook = new THREE.Vector3(...preset.lookAt);
  const currentLook = new THREE.Vector3(...preset.lookAt);
  const currParallax = { x: 0, y: 0 };

  return {
    camera,
    resize: (w, h) => {
      const nextAspect = Math.max(w, 1) / Math.max(h, 1);
      const next = selectPreset(nextAspect);
      camera.fov = next.fov;
      camera.aspect = nextAspect;
      targetPos.set(...next.pos);
      baseLook.set(...next.lookAt);
      camera.updateProjectionMatrix();
    },
    update: (px, py, scrollRatio, dt, reducedMotion) => {
      const damp = reducedMotion ? 1.0 : Math.min(1, dt * 3.0);
      currParallax.x += ((reducedMotion ? 0 : px) - currParallax.x) * damp;
      currParallax.y += ((reducedMotion ? 0 : py) - currParallax.y) * damp;

      // Ultra-subtle parallax so the 1:1 reference framing is never distorted
      camera.position.x = targetPos.x + currParallax.x * 0.14;
      camera.position.y = targetPos.y + currParallax.y * 0.07 - scrollRatio * 0.35;
      camera.position.z = targetPos.z + scrollRatio * 0.85;

      currentLook.x = baseLook.x + currParallax.x * 0.06;
      currentLook.y = baseLook.y + currParallax.y * 0.04 + scrollRatio * 0.22;
      currentLook.z = baseLook.z;
      camera.lookAt(currentLook);
    },
  };
}
