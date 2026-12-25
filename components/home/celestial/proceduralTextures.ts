import * as THREE from 'three';

/**
 * Deterministic PRNG so procedural textures are reproducible across reloads
 * with zero flicker or external image dependencies.
 */
function mulberry32(seed: number) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function makeHash2D(seed: number) {
  return (x: number, y: number) => {
    const h = Math.sin(x * 127.1 + y * 311.7 + seed * 74.7) * 43758.5453123;
    return h - Math.floor(h);
  };
}

function valueNoise(x: number, y: number, hash: (x: number, y: number) => number) {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;
  const ux = fx * fx * (3 - 2 * fx);
  const uy = fy * fy * (3 - 2 * fy);
  const a = hash(ix, iy);
  const b = hash(ix + 1, iy);
  const c = hash(ix, iy + 1);
  const d = hash(ix + 1, iy + 1);
  return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
}

function fbm(
  x: number,
  y: number,
  hash: (x: number, y: number) => number,
  octaves = 5
) {
  let sum = 0;
  let amp = 0.5;
  let freq = 1;
  for (let i = 0; i < octaves; i++) {
    sum += amp * valueNoise(x * freq, y * freq, hash);
    freq *= 2.02;
    amp *= 0.5;
  }
  return sum;
}

export interface MarbleTextureSet {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
  dispose: () => void;
}

/**
 * Synthesizes weathered classical marble albedo, bump, and roughness maps
 * with multi-octave veining, subtle fracture lines, and mineral grain.
 */
export function createWeatheredMarbleTextures(
  variant: 'statue' | 'ruins' = 'statue',
  size = 512
): MarbleTextureSet {
  const albedoCanvas = document.createElement('canvas');
  const bumpCanvas = document.createElement('canvas');
  const roughCanvas = document.createElement('canvas');
  albedoCanvas.width = bumpCanvas.width = roughCanvas.width = size;
  albedoCanvas.height = bumpCanvas.height = roughCanvas.height = size;

  const aCtx = albedoCanvas.getContext('2d')!;
  const bCtx = bumpCanvas.getContext('2d')!;
  const rCtx = roughCanvas.getContext('2d')!;

  const aImg = aCtx.createImageData(size, size);
  const bImg = bCtx.createImageData(size, size);
  const rImg = rCtx.createImageData(size, size);

  const hash = makeHash2D(variant === 'statue' ? 19 : 73);
  const rng = mulberry32(variant === 'statue' ? 4021 : 9913);

  const baseLight = variant === 'statue' ? 202 : 176;
  const baseRange = variant === 'statue' ? 42 : 48;

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = (x / size) * 5.0;
      const v = (y / size) * 5.0;

      const warp = fbm(u + 1.3, v - 0.7, hash, 5);
      const fine = fbm(u * 3.1, v * 3.1, hash, 4);

      // Subtle mineral veins + restrained hairline fractures (authentic Carrara stone)
      const veinField = Math.sin((u * 1.9 + v * 0.8 + warp * 4.6) * Math.PI);
      const darkVein = Math.pow(Math.max(0, 1 - Math.abs(veinField) * 4.8), 3.0);

      const crackField = Math.sin((u * 0.9 - v * 2.2 + warp * 6.5) * Math.PI);
      const crack = Math.pow(Math.max(0, 1 - Math.abs(crackField) * 16.0), 4.0);

      const pit = rng() > 0.996 ? -0.28 : 0;
      const weathering = fbm(u * 0.75 + 4.1, v * 0.75 + 9.2, hash, 4);

      const tone =
        baseLight +
        (warp - 0.5) * baseRange +
        (fine - 0.5) * 20 -
        darkVein * 40 -
        crack * 60 -
        Math.max(0, weathering - 0.58) * 38 +
        pit * 36;

      const lum = Math.max(58, Math.min(240, tone));
      // Cool desaturated silver-ivory Greco-Roman marble tint
      const r = Math.min(255, lum * 0.985);
      const g = Math.min(255, lum * 0.995);
      const b = Math.min(255, lum * 1.015);

      const idx = (y * size + x) * 4;
      aImg.data[idx] = r;
      aImg.data[idx + 1] = g;
      aImg.data[idx + 2] = b;
      aImg.data[idx + 3] = 255;

      const bump = Math.max(
        0,
        Math.min(255, 136 + (fine - 0.5) * 60 - darkVein * 45 - crack * 110 + pit * 85)
      );
      bImg.data[idx] = bImg.data[idx + 1] = bImg.data[idx + 2] = bump;
      bImg.data[idx + 3] = 255;

      // High matte roughness (0.78 - 0.96) so marble never shines like black plastic/obsidian
      const rough = Math.max(
        196,
        Math.min(
          250,
          (variant === 'statue' ? 214 : 224) +
            darkVein * 24 +
            crack * 30 +
            (weathering - 0.5) * 26 -
            (fine - 0.5) * 14
        )
      );
      rImg.data[idx] = rImg.data[idx + 1] = rImg.data[idx + 2] = rough;
      rImg.data[idx + 3] = 255;
    }
  }

  aCtx.putImageData(aImg, 0, 0);
  bCtx.putImageData(bImg, 0, 0);
  rCtx.putImageData(rImg, 0, 0);

  // Add delicate restrained hairline cracks (graceful antiquity, never heavy scars across face!)
  const crackCount = variant === 'statue' ? 6 : 18;
  for (let i = 0; i < crackCount; i++) {
    let cx = rng() * size;
    let cy = rng() * size;
    let ang = rng() * Math.PI * 2;
    const steps = variant === 'statue' ? 10 + Math.floor(rng() * 14) : 18 + Math.floor(rng() * 34);
    aCtx.beginPath();
    bCtx.beginPath();
    aCtx.moveTo(cx, cy);
    bCtx.moveTo(cx, cy);
    for (let s = 0; s < steps; s++) {
      ang += (rng() - 0.5) * 0.72;
      cx += Math.cos(ang) * (4 + rng() * 7);
      cy += Math.sin(ang) * (4 + rng() * 7);
      aCtx.lineTo(cx, cy);
      bCtx.lineTo(cx, cy);
    }
    aCtx.strokeStyle = variant === 'statue'
      ? `rgba(48, 52, 60, ${0.14 + rng() * 0.16})`
      : `rgba(22, 26, 32, ${0.28 + rng() * 0.30})`;
    aCtx.lineWidth = variant === 'statue' ? 0.55 + rng() * 0.55 : 0.65 + rng() * 1.1;
    aCtx.stroke();

    bCtx.strokeStyle = variant === 'statue' ? 'rgba(65, 65, 65, 0.45)' : 'rgba(20, 20, 20, 0.75)';
    bCtx.lineWidth = variant === 'statue' ? 0.7 + rng() * 0.7 : 1.0 + rng() * 1.2;
    bCtx.stroke();
  }

  const wrap = (c: HTMLCanvasElement, isColor: boolean) => {
    const t = new THREE.CanvasTexture(c);
    t.wrapS = THREE.RepeatWrapping;
    t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(variant === 'statue' ? 1.5 : 2.0, variant === 'statue' ? 1.5 : 2.0);
    if (isColor) {
      t.colorSpace = THREE.SRGBColorSpace;
    }
    t.needsUpdate = true;
    return t;
  };

  const map = wrap(albedoCanvas, true);
  const bumpMap = wrap(bumpCanvas, false);
  const roughnessMap = wrap(roughCanvas, false);

  return {
    map,
    bumpMap,
    roughnessMap,
    dispose: () => {
      map.dispose();
      bumpMap.dispose();
      roughnessMap.dispose();
    },
  };
}

/**
 * Generates an irregular, painterly volumetric cloud puff sprite texture
 * (strictly organic fBM turbulence — zero circular blobs).
 */
export function createCloudSpriteTexture(seed = 31, size = 256): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const img = ctx.createImageData(size, size);
  const hash = makeHash2D(seed);

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const nx = (x / size) * 2 - 1;
      const ny = (y / size) * 2 - 1;

      // Ultra-soft billowing cumulus puff with seamless feathered edges (zero plane seam!)
      const dist = Math.sqrt(nx * nx * 0.95 + ny * ny * 1.42);
      const warp = fbm(nx * 1.85 + 3.2, ny * 1.85 - 1.7, hash, 5);
      const detail = fbm(nx * 3.6 + warp * 0.85, ny * 3.6 - warp * 0.65, hash, 4);

      const puff = warp * 0.68 + detail * 0.32;
      const radialFade = Math.max(0, 1.0 - dist * 1.04);
      const density = Math.max(0, puff - 0.26) * Math.pow(radialFade, 2.2) * 3.8;
      const alpha = Math.pow(Math.min(1, density), 1.08);

      // Luminous silver-ivory sunlit tops grading smoothly to cool slate bellies
      const topShade = Math.max(0, Math.min(1, 0.58 - ny * 0.72 + (detail - 0.45) * 0.42));
      const base = 76 + topShade * 168;

      const idx = (y * size + x) * 4;
      img.data[idx] = Math.min(255, base * 0.99);
      img.data[idx + 1] = Math.min(255, base * 0.995);
      img.data[idx + 2] = Math.min(255, base * 1.015);
      img.data[idx + 3] = Math.floor(alpha * 220);
    }
  }

  ctx.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}
