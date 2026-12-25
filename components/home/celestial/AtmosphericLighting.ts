import * as THREE from 'three';

export interface AtmosphericLightingHandle {
  group: THREE.Group;
  update: (time: number) => void;
  dispose: () => void;
}

/**
 * 1:1 reference-calibrated chiaroscuro lighting rig (zero pedestal glare hotspot!):
 * - Very low cool obsidian-indigo hemisphere fill (shadows drop straight to moody slate)
 * - Crisp cool-silver grazing left key raking strictly across nose bridge, brow & left cheek
 * - Blazing warm-champagne celestial backlight behind portal, arches, pylon & bust crown
 */
export function createAtmosphericLighting(): AtmosphericLightingHandle {
  const group = new THREE.Group();
  group.name = 'AtmosphericLighting';

  // Balanced cool-indigo ambient fill matching reference p5≈7 / p25≈18 / p50≈38
  const hemi = new THREE.HemisphereLight('#6c7a94', '#0e121a', 0.44);
  group.add(hemi);

  // Subtle cool-slate fill revealing crisp vertical fluting ribs on the left brutalist pylon
  const pylonFrontFill = new THREE.PointLight('#b8c4d8', 22, 16, 1.6);
  pylonFrontFill.position.set(-5.8, 3.8, 6.2);
  group.add(pylonFrontFill);

  // Strong cool-silver grazing side key sculpting statue's left profile while right cheek stays moody
  const keyLight = new THREE.DirectionalLight('#d8e4f4', 2.55);
  keyLight.position.set(-9.5, 4.8, 4.4);
  group.add(keyLight);

  // Blazing warm-ivory/champagne celestial backlight behind statue crown & portal
  const backLight = new THREE.DirectionalLight('#fae0b2', 3.6);
  backLight.position.set(5.2, 8.8, -9.8);
  group.add(backLight);

  // Restrained cool bounce defining jawline & under-lip silhouette
  const rimUnder = new THREE.DirectionalLight('#4f5e76', 0.34);
  rimUnder.position.set(-2.5, -0.5, 8.5);
  group.add(rimUnder);

  // Warm champagne bevel glow behind left brutalist pylon edge
  const pylonGold = new THREE.PointLight('#f5cb86', 54, 24, 1.5);
  pylonGold.position.set(-6.6, 4.8, 2.2);
  group.add(pylonGold);

  // Warm backlit flare pouring through the twin Roman archways onto the wet obsidian floor
  const archBacklight = new THREE.PointLight('#f7e0b6', 72, 30, 1.4);
  archBacklight.position.set(0.2, 2.4, -7.8);
  group.add(archBacklight);

  // Bright champagne rim hugging circular portal interior
  const portalRim = new THREE.PointLight('#f2d49e', 58, 30, 1.5);
  portalRim.position.set(1.4, 5.2, -5.0);
  group.add(portalRim);

  // Crisp bright backlighting behind statue's right shattered hair edge & floating shards
  const statueHalo = new THREE.PointLight('#f8ecd8', 84, 26, 1.4);
  statueHalo.position.set(7.8, 6.2, -1.6);
  group.add(statueHalo);

  return {
    group,
    update: (time) => {
      archBacklight.intensity = 72 + Math.sin(time * 0.25) * 3.0;
      portalRim.intensity = 58 + Math.cos(time * 0.22) * 2.5;
      backLight.intensity = 3.6 + Math.sin(time * 0.18) * 0.12;
    },
    dispose: () => {},
  };
}
