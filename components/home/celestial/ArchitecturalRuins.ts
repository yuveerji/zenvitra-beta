import * as THREE from 'three';
import { MarbleTextureSet } from './proceduralTextures';

export interface ArchitecturalRuinsHandle {
  group: THREE.Group;
  dispose: () => void;
}

/**
 * 1:1 Reference Architectural Complex Reconstruction (floor anchored at y = 0.0):
 * 1. Towering fluted brutalist LEFT pylon hugging extreme left edge (x: 0..10%, y: 0..76%)
 *    with blazing warm-champagne vertical bevel edge.
 * 2. Left foreground stepped broken marble blocks (x: 0..24%, y: 66..86%).
 * 3. Distant weathered monoliths receding into blazing left horizon mist (x: 24..35%).
 * 4. Tall narrow ruined square tower rising behind left portico (x: 39..45%, y: 45..86%).
 * 5. Classical colonnade portico (4 slender fluted columns + capitals + entablature).
 * 6. Twin tall open semicircular Roman arches (blazing backlight shining through to floor!).
 * 7. Massive right stepped veined marble pedestal plinth anchoring statue (x: 50..100%).
 * 8. Upper-right angled architectural lintel beam framing IDEAS / DIALOGUE / IMPACT &
 *    right-rear weathered monolith pier behind the shattered temple.
 */
export function createArchitecturalRuins(ruinsMarble: MarbleTextureSet): ArchitecturalRuinsHandle {
  const group = new THREE.Group();
  group.name = 'ArchitecturalRuins';

  const disposables: (THREE.BufferGeometry | THREE.Material)[] = [];
  const track = <T extends THREE.BufferGeometry | THREE.Material>(item: T): T => {
    disposables.push(item);
    return item;
  };

  // Moody weathered charcoal-silver stone matching reference luminance p25=18..p75=74
  const stoneMat = track(
    new THREE.MeshStandardMaterial({
      color: new THREE.Color('#787e88'),
      map: ruinsMarble.map,
      bumpMap: ruinsMarble.bumpMap,
      bumpScale: 0.09,
      roughnessMap: ruinsMarble.roughnessMap,
      roughness: 1.0,
      metalness: 0.04,
    })
  );

  const darkStoneMat = track(
    new THREE.MeshStandardMaterial({
      color: new THREE.Color('#3c414a'),
      map: ruinsMarble.map,
      bumpMap: ruinsMarble.bumpMap,
      bumpScale: 0.11,
      roughnessMap: ruinsMarble.roughnessMap,
      roughness: 1.0,
      metalness: 0.05,
    })
  );

  const plinthTopMat = track(
    new THREE.MeshStandardMaterial({
      color: new THREE.Color('#4c525c'),
      map: ruinsMarble.map,
      bumpMap: ruinsMarble.bumpMap,
      bumpScale: 0.08,
      roughnessMap: ruinsMarble.roughnessMap,
      roughness: 1.0,
      metalness: 0.03,
    })
  );

  // Blazing warm-champagne backlit bevel edge (left brutalist pylon signature!)
  const blazingGoldMat = track(
    new THREE.MeshBasicMaterial({
      color: new THREE.Color('#f7dca8'),
      transparent: true,
      opacity: 0.95,
    })
  );

  const warmEdgeMat = track(
    new THREE.MeshStandardMaterial({
      color: new THREE.Color('#d8be8e'),
      emissive: new THREE.Color('#c89c52'),
      emissiveIntensity: 0.85,
      roughness: 0.32,
      metalness: 0.72,
    })
  );

  // Helper for classic column with base plinth, shaft & Doric capital
  const addColumn = (
    parent: THREE.Group,
    x: number,
    yBase: number,
    z: number,
    height: number,
    radius = 0.14,
    mat: THREE.Material = stoneMat
  ) => {
    const base = new THREE.Mesh(track(new THREE.BoxGeometry(radius * 2.9, 0.22, radius * 2.9)), darkStoneMat);
    base.position.set(x, yBase + 0.11, z);
    parent.add(base);

    const shaft = new THREE.Mesh(track(new THREE.CylinderGeometry(radius * 0.88, radius, height - 0.44, 14)), mat);
    shaft.position.set(x, yBase + height * 0.5, z);
    parent.add(shaft);

    const cap = new THREE.Mesh(track(new THREE.BoxGeometry(radius * 3.0, 0.22, radius * 3.0)), stoneMat);
    cap.position.set(x, yBase + height - 0.11, z);
    parent.add(cap);
  };

  // ── 1. LEFT EXTREME MONUMENTAL FLUTED BRUTALIST PYLON (x_screen: 0..10%, y: 0..76%) ──
  const pylon = new THREE.Group();
  pylon.position.set(-7.65, 3.9, 2.2);
  pylon.rotation.y = 0.34;

  const pylonCore = new THREE.Mesh(track(new THREE.BoxGeometry(2.6, 8.8, 3.2)), darkStoneMat);
  pylon.add(pylonCore);

  // Fine vertical architectural fluting ribs catching warm edge light
  const ribGeo = track(new THREE.BoxGeometry(0.14, 8.5, 0.22));
  for (let i = -3; i <= 3; i++) {
    const rib = new THREE.Mesh(ribGeo, i === 3 ? warmEdgeMat : stoneMat);
    rib.position.set(1.33, -0.05, i * 0.42);
    pylon.add(rib);
  }

  // Razor-thin blazing champagne bevel catching the celestial backlight!
  const goldStrip = new THREE.Mesh(track(new THREE.BoxGeometry(0.06, 8.95, 0.10)), blazingGoldMat);
  goldStrip.position.set(1.36, 0.05, 1.56);
  pylon.add(goldStrip);

  // Dramatic angled top cornice sloping up toward the top-left corner (flush gold bevel, no floating stick!)
  const pylonCap = new THREE.Mesh(track(new THREE.BoxGeometry(3.0, 0.48, 3.5)), darkStoneMat);
  pylonCap.position.set(-0.08, 4.35, 0.0);
  pylonCap.rotation.z = 0.14;
  pylon.add(pylonCap);
  group.add(pylon);

  // ── 2. LEFT FOREGROUND BROKEN MARBLE BLOCKS (x_screen: 0..24%, y: 66..86%) ──
  const leftBlocks: { pos: [number, number, number]; size: [number, number, number]; rot: [number, number, number]; mat: THREE.Material }[] = [
    { pos: [-7.0, 0.72, 2.3], size: [2.6, 1.5, 2.2], rot: [0.02, 0.16, 0.0], mat: darkStoneMat },
    { pos: [-5.3, 0.56, 2.1], size: [1.85, 1.15, 1.65], rot: [-0.02, -0.18, 0.03], mat: stoneMat },
    { pos: [-8.2, 1.45, 0.6], size: [2.5, 2.9, 2.0], rot: [0.0, 0.12, -0.02], mat: darkStoneMat },
    { pos: [-4.1, 0.24, 1.2], size: [1.3, 0.48, 1.1], rot: [0.03, 0.35, 0.01], mat: darkStoneMat },
    // Broken diagonal stepped plinth receding behind left blocks
    { pos: [-5.9, 0.85, -1.2], size: [2.1, 1.75, 1.4], rot: [0.0, 0.08, -0.08], mat: darkStoneMat },
  ];
  for (const b of leftBlocks) {
    const m = new THREE.Mesh(track(new THREE.BoxGeometry(...b.size)), b.mat);
    m.position.set(...b.pos);
    m.rotation.set(...b.rot);
    group.add(m);
  }

  // ── 3. DISTANT LEFT HORIZON MONOLITHS (x_screen: 24..35%, y: 71..86%) ──
  const leaningShard = new THREE.Mesh(track(new THREE.BoxGeometry(1.1, 1.9, 0.85)), darkStoneMat);
  leaningShard.position.set(-5.0, 0.85, -6.4);
  leaningShard.rotation.set(0.0, 0.38, 0.18);
  group.add(leaningShard);

  const farPillar = new THREE.Mesh(track(new THREE.BoxGeometry(0.68, 2.15, 0.68)), stoneMat);
  farPillar.position.set(-3.4, 1.07, -8.5);
  group.add(farPillar);
  const farPillarCap = new THREE.Mesh(track(new THREE.BoxGeometry(0.84, 0.16, 0.84)), darkStoneMat);
  farPillarCap.position.set(-3.4, 2.18, -8.5);
  group.add(farPillarCap);

  // ── 4. MID-GROUND CLASSICAL PORTICO, TALL TOWER & TWIN OPEN ROMAN ARCHES ──
  // Positioned cleanly LEFT of the statue plinth so BOTH open arches shine through to the floor!
  const bridge = new THREE.Group();
  bridge.position.set(-0.65, 0.0, -5.2);
  bridge.rotation.y = 0.05;

  // Slender Roman archway wall with LARGE tall arch openings so blazing light pours through!
  const wallShape = new THREE.Shape();
  wallShape.moveTo(-1.85, 0);
  wallShape.lineTo(2.45, 0);
  wallShape.lineTo(2.45, 3.35);
  wallShape.lineTo(-1.85, 3.35);
  wallShape.closePath();

  const makeTallArch = (cx: number, r: number, springY: number) => {
    const hole = new THREE.Path();
    hole.moveTo(cx - r, 0);
    hole.lineTo(cx - r, springY);
    hole.absarc(cx, springY, r, Math.PI, 0, true);
    hole.lineTo(cx + r, 0);
    hole.closePath();
    return hole;
  };
  wallShape.holes.push(makeTallArch(-0.62, 0.68, 1.85));
  wallShape.holes.push(makeTallArch(1.18, 0.68, 1.85));

  const archGeo = track(
    new THREE.ExtrudeGeometry(wallShape, {
      depth: 0.72,
      bevelEnabled: true,
      bevelThickness: 0.05,
      bevelSize: 0.04,
      bevelSegments: 2,
      curveSegments: 28,
    })
  );
  const archWall = new THREE.Mesh(archGeo, stoneMat);
  bridge.add(archWall);

  // Layered classical entablature beam, frieze & cornice over arches
  const architrave = new THREE.Mesh(track(new THREE.BoxGeometry(4.65, 0.22, 1.02)), darkStoneMat);
  architrave.position.set(0.3, 3.42, 0.36);
  bridge.add(architrave);

  const cornice = new THREE.Mesh(track(new THREE.BoxGeometry(4.92, 0.26, 1.24)), stoneMat);
  cornice.position.set(0.3, 3.66, 0.36);
  bridge.add(cornice);

  // Broken parapet stones crowning the arch bridge
  const parapetA = new THREE.Mesh(track(new THREE.BoxGeometry(1.1, 0.36, 0.68)), darkStoneMat);
  parapetA.position.set(-1.1, 3.96, 0.36);
  bridge.add(parapetA);

  // Double slender classical pilasters framing both twin arches
  addColumn(bridge, -1.62, 0, 0.80, 3.3, 0.11);
  addColumn(bridge, 0.28, 0, 0.80, 3.3, 0.11);
  addColumn(bridge, 2.18, 0, 0.80, 3.3, 0.11);
  addColumn(bridge, -1.62, 0, -0.08, 3.3, 0.11, darkStoneMat);
  addColumn(bridge, 0.28, 0, -0.08, 3.3, 0.11, darkStoneMat);
  addColumn(bridge, 2.18, 0, -0.08, 3.3, 0.11, darkStoneMat);

  // Left flanking classical portico (4 fluted columns + stepped base + pediment entablature)
  const porticoBase = new THREE.Mesh(track(new THREE.BoxGeometry(2.35, 0.28, 1.35)), darkStoneMat);
  porticoBase.position.set(-2.95, 0.14, 0.36);
  bridge.add(porticoBase);

  const porticoRoof = new THREE.Mesh(track(new THREE.BoxGeometry(2.45, 0.32, 1.48)), stoneMat);
  porticoRoof.position.set(-2.95, 2.52, 0.36);
  bridge.add(porticoRoof);

  const porticoTop = new THREE.Mesh(track(new THREE.BoxGeometry(2.62, 0.18, 1.62)), darkStoneMat);
  porticoTop.position.set(-2.95, 2.74, 0.36);
  bridge.add(porticoTop);

  for (let i = 0; i < 4; i++) {
    addColumn(bridge, -3.9 + i * 0.62, 0.28, 0.82, 2.12, 0.11);
  }

  // Tall narrow square ruined tower / obelisk rising behind the left arch pier
  const tower = new THREE.Mesh(track(new THREE.BoxGeometry(0.95, 5.25, 0.95)), stoneMat);
  tower.position.set(-1.95, 2.62, -0.45);
  bridge.add(tower);

  const towerCap = new THREE.Mesh(track(new THREE.BoxGeometry(1.18, 0.26, 1.18)), darkStoneMat);
  towerCap.position.set(-1.95, 5.32, -0.45);
  bridge.add(towerCap);

  const towerGoldEdge = new THREE.Mesh(track(new THREE.BoxGeometry(0.035, 5.2, 0.04)), blazingGoldMat);
  towerGoldEdge.position.set(-1.46, 2.62, 0.03);
  bridge.add(towerGoldEdge);

  group.add(bridge);

  // ── 5. SLEEK STEPPED VEINED MARBLE STATUE PEDESTAL (x_screen: 56..100%, never hides twin arches!) ──
  const pedUpper = new THREE.Mesh(track(new THREE.BoxGeometry(8.2, 0.86, 5.0)), plinthTopMat);
  pedUpper.position.set(5.35, 0.82, 1.85);
  pedUpper.rotation.y = -0.22;
  group.add(pedUpper);

  const pedLedge = new THREE.Mesh(track(new THREE.BoxGeometry(8.9, 0.28, 5.6)), darkStoneMat);
  pedLedge.position.set(5.35, 0.36, 1.85);
  pedLedge.rotation.y = -0.22;
  group.add(pedLedge);

  const pedBase = new THREE.Mesh(track(new THREE.BoxGeometry(9.6, 0.26, 6.2)), darkStoneMat);
  pedBase.position.set(5.35, 0.13, 1.85);
  pedBase.rotation.y = -0.22;
  group.add(pedBase);

  // Small stepped rubble block on lower far-right of plinth
  const plinthStep = new THREE.Mesh(track(new THREE.BoxGeometry(1.4, 0.32, 1.1)), stoneMat);
  plinthStep.position.set(6.75, 1.40, 3.35);
  plinthStep.rotation.y = -0.18;
  group.add(plinthStep);

  // ── 6. DISTANT RIGHT-REAR WEATHERED MONOLITH PIER (no floating lightsaber lintel behind crown!) ──
  const rightRearPier = new THREE.Mesh(track(new THREE.BoxGeometry(2.6, 5.2, 2.2)), darkStoneMat);
  rightRearPier.position.set(7.8, 2.6, -4.4);
  rightRearPier.rotation.y = -0.28;
  group.add(rightRearPier);

  return {
    group,
    dispose: () => {
      for (const d of disposables) d.dispose();
    },
  };
}
