import * as THREE from 'three';
import { MarbleTextureSet } from './proceduralTextures';

export interface CelestialPortalHandle {
  group: THREE.Group;
  update: (time: number) => void;
  dispose: () => void;
}

/**
 * 1:1 Foreshortened Concentric Celestial Portal + Razor-Sharp Champagne Plumb Lines:
 * - Tilted strongly in perspective (yaw ≈ -54°) right behind the twin Roman arches
 *   (x_screen: 46..68%, y_screen: 20..70%).
 * - Thick dark obsidian chamfered rings + glowing warm champagne inner rim filament.
 * - 3 crisp blazing champagne vertical construction lines + radial flare sprite at x=37%, y=54%.
 */
export function createCelestialPortal(ruinsMarble: MarbleTextureSet): CelestialPortalHandle {
  const group = new THREE.Group();
  group.name = 'CelestialPortal';

  const disposables: (THREE.BufferGeometry | THREE.Material | THREE.Texture)[] = [];
  const track = <T extends THREE.BufferGeometry | THREE.Material | THREE.Texture>(item: T): T => {
    disposables.push(item);
    return item;
  };

  // Strongly foreshortened portal rising right behind the twin Roman arches
  const portalCore = new THREE.Group();
  portalCore.position.set(1.55, 4.45, -6.9);
  portalCore.rotation.set(0.04, -0.88, 0.02);
  group.add(portalCore);

  const darkStoneMat = track(
    new THREE.MeshStandardMaterial({
      color: new THREE.Color('#424752'),
      map: ruinsMarble.map,
      bumpMap: ruinsMarble.bumpMap,
      bumpScale: 0.06,
      roughness: 0.86,
      metalness: 0.14,
    })
  );

  const gunmetalMat = track(
    new THREE.MeshStandardMaterial({
      color: new THREE.Color('#20242c'),
      roughness: 0.34,
      metalness: 0.86,
    })
  );

  const silverMat = track(
    new THREE.MeshStandardMaterial({
      color: new THREE.Color('#b6bbc4'),
      roughness: 0.28,
      metalness: 0.90,
    })
  );

  const champagneFilamentMat = track(
    new THREE.MeshBasicMaterial({
      color: new THREE.Color('#fae2b0'),
      transparent: true,
      opacity: 0.92,
    })
  );

  const haloMat = track(
    new THREE.MeshBasicMaterial({
      color: new THREE.Color('#f0cfa0'),
      transparent: true,
      opacity: 0.20,
      side: THREE.DoubleSide,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    })
  );

  // Outer monumental chamfered dark stone collar
  const outerRing = new THREE.Mesh(track(new THREE.TorusGeometry(3.45, 0.34, 20, 96)), darkStoneMat);
  outerRing.scale.set(1, 1, 0.72);
  portalCore.add(outerRing);

  // Brushed metallic step ring
  const midRing = new THREE.Mesh(track(new THREE.TorusGeometry(3.12, 0.12, 16, 96)), gunmetalMat);
  midRing.position.z = 0.08;
  portalCore.add(midRing);

  // Crisp silver inner collar
  const innerRim = new THREE.Mesh(track(new THREE.TorusGeometry(2.96, 0.036, 12, 96)), silverMat);
  innerRim.position.z = 0.14;
  portalCore.add(innerRim);

  // Blazing warm champagne backlit inner rim filament
  const glowRing = new THREE.Mesh(track(new THREE.TorusGeometry(2.90, 0.025, 10, 96)), champagneFilamentMat);
  glowRing.position.z = -0.02;
  portalCore.add(glowRing);

  // Soft warm rim halo ring
  const haloMesh = new THREE.Mesh(track(new THREE.RingGeometry(2.85, 3.85, 72)), haloMat);
  haloMesh.position.z = -0.18;
  portalCore.add(haloMesh);

  // Slowly rotating subtle inner astronomical ticks
  const tickCount = 36;
  const tickGeo = track(new THREE.BoxGeometry(0.025, 0.16, 0.06));
  const ticks = new THREE.InstancedMesh(tickGeo, silverMat, tickCount);
  const dummy = new THREE.Object3D();
  for (let i = 0; i < tickCount; i++) {
    const a = (i / tickCount) * Math.PI * 2;
    const isMajor = i % 3 === 0;
    const r = isMajor ? 3.04 : 3.08;
    dummy.position.set(Math.cos(a) * r, Math.sin(a) * r, 0.16);
    dummy.rotation.set(0, 0, a - Math.PI / 2);
    dummy.scale.set(isMajor ? 1.4 : 0.75, isMajor ? 1.4 : 0.7, 1);
    dummy.updateMatrix();
    ticks.setMatrixAt(i, dummy.matrix);
  }
  ticks.instanceMatrix.needsUpdate = true;

  const gimbal = new THREE.Group();
  gimbal.add(ticks);
  portalCore.add(gimbal);

  // ── 3 RAZOR-SHARP BLAZING CHAMPAGNE VERTICAL PLUMB LINES ──
  const wireMat = track(
    new THREE.MeshBasicMaterial({
      color: new THREE.Color('#f7dfb0'),
      transparent: true,
      opacity: 0.88,
    })
  );
  const thinWireMat = track(
    new THREE.MeshBasicMaterial({
      color: new THREE.Color('#d8c49e'),
      transparent: true,
      opacity: 0.42,
    })
  );

  // Left vertical hairline (crossing near Z/E in wordmark)
  const wLeft = new THREE.Mesh(track(new THREE.CylinderGeometry(0.008, 0.008, 22, 6)), thinWireMat);
  wLeft.position.set(-5.7, 6.2, -1.8);
  group.add(wLeft);

  // Signature blazing center-left champagne plumb line descending into the tall tower!
  const wCenter = new THREE.Mesh(track(new THREE.CylinderGeometry(0.014, 0.014, 24, 6)), wireMat);
  wCenter.position.set(-1.95, 6.4, -4.6);
  group.add(wCenter);

  // Subtle vertical line inside the tilted circular portal
  const wPortal = new THREE.Mesh(track(new THREE.CylinderGeometry(0.009, 0.009, 22, 6)), thinWireMat);
  wPortal.position.set(-0.22, 6.2, -6.2);
  group.add(wPortal);

  // Subtle radial golden light flare sprite sitting directly on center-left plumb line (x≈37%, y≈54%)
  const flareCanvas = document.createElement('canvas');
  flareCanvas.width = flareCanvas.height = 128;
  const fCtx = flareCanvas.getContext('2d')!;
  const fGrad = fCtx.createRadialGradient(64, 64, 0, 64, 64, 64);
  fGrad.addColorStop(0.0, 'rgba(255, 246, 220, 0.95)');
  fGrad.addColorStop(0.22, 'rgba(245, 212, 152, 0.42)');
  fGrad.addColorStop(1.0, 'rgba(0, 0, 0, 0.0)');
  fCtx.fillStyle = fGrad;
  fCtx.fillRect(0, 0, 128, 128);
  const flareTex = track(new THREE.CanvasTexture(flareCanvas));
  flareTex.colorSpace = THREE.SRGBColorSpace;
  const flareMat = track(
    new THREE.SpriteMaterial({
      map: flareTex,
      transparent: true,
      opacity: 0.72,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  );
  const flare = new THREE.Sprite(flareMat);
  flare.position.set(-1.95, 3.65, -4.5);
  flare.scale.set(1.4, 2.2, 1);
  group.add(flare);

  // Faint diagonal rigging cables near extreme upper-left pylon edge
  const diagCable = new THREE.Mesh(track(new THREE.CylinderGeometry(0.007, 0.007, 11, 6)), thinWireMat);
  diagCable.position.set(-6.9, 8.2, 1.2);
  diagCable.rotation.z = 0.72;
  group.add(diagCable);

  return {
    group,
    update: (time) => {
      gimbal.rotation.z = time * 0.015;
      champagneFilamentMat.opacity = 0.86 + Math.sin(time * 0.45) * 0.06;
      flareMat.opacity = 0.66 + Math.sin(time * 0.6) * 0.1;
    },
    dispose: () => {
      for (const d of disposables) d.dispose();
    },
  };
}
