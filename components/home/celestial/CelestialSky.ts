import * as THREE from 'three';

export interface CelestialSkyHandle {
  mesh: THREE.Mesh;
  material: THREE.ShaderMaterial;
  update: (time: number, parallaxX: number, parallaxY: number) => void;
  dispose: () => void;
}

// Fullscreen NDC clip-space quad avoids ANY sphere-vertex interpolation faceting!
const SKY_VERT = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.9999, 1.0);
}
`;

// Smooth 2D Simplex gradient noise (zero grid squares, zero diamond abs creases,
// zero vertical stretching across mobile or ultrawide aspect ratios!)
const SKY_FRAG = /* glsl */ `
precision highp float;

varying vec2 vUv;
uniform float uTime;
uniform vec2 uParallax;
uniform float uAspect;

// Classic Ashima 2D Simplex noise
vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec2 mod289(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec3 permute(vec3 x) { return mod289(((x * 34.0) + 1.0) * x); }

float snoise(vec2 v) {
  const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
  vec2 i  = floor(v + dot(v, C.yy));
  vec2 x0 = v -   i + dot(i, C.xx);
  vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod289(i);
  vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
  vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
  m = m * m;
  m = m * m;
  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
  vec3 g;
  g.x  = a0.x  * x0.x  + h.x  * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  mat2 m = mat2(0.80, 0.60, -0.60, 0.80);
  for (int i = 0; i < 6; i++) {
    v += a * (snoise(p) * 0.5 + 0.5);
    p = m * p * 2.02 + vec2(3.7, 1.9);
    a *= 0.5;
  }
  return v;
}

float hash21(vec2 p) {
  p = fract(p * vec2(127.1, 311.7));
  p += dot(p, p + 34.5);
  return fract(p.x * p.y);
}

void main() {
  // Screen coords: x in [0,1] left->right, y in [0,1] top->bottom
  vec2 uv = vec2(vUv.x, 1.0 - vUv.y);
  uv += uParallax * vec2(-0.003, 0.002);

  // Aspect-safe coords so clouds & planetary orb never stretch vertically on mobile!
  float aspX = clamp(uAspect, 0.5, 2.2);
  vec2 p = vec2((uv.x - 0.5) * aspX, uv.y - 0.5);

  // Cool obsidian midnight zenith -> slate horizon (matches reference p5≈7, R-B≈-7)
  vec3 obsidian = vec3(0.012, 0.015, 0.024);
  vec3 slateDark = vec3(0.036, 0.044, 0.062);
  vec3 cloudShadow = vec3(0.046, 0.056, 0.078);
  vec3 cloudMid = vec3(0.24, 0.255, 0.285);
  vec3 silver = vec3(0.80, 0.81, 0.82);
  vec3 ivoryHot = vec3(0.99, 0.93, 0.83); // Warm champagne sunlit cloud rims (R-B ≈ +20!)
  vec3 champagne = vec3(0.88, 0.72, 0.48);

  vec3 col = mix(obsidian, slateDark, smoothstep(0.16, 0.92, uv.y));

  // Crisp subtle pinpoint stars in pure-black upper sky (x: 10..56%, y: 0..34%)
  vec2 sg = vec2(uv.x * 210.0 * (aspX / 1.777), uv.y * 118.0);
  float sh = hash21(floor(sg));
  if (sh > 0.992 && uv.y < 0.36 && uv.x > 0.08 && uv.x < 0.58) {
    vec2 cell = fract(sg) - 0.5;
    float d = length(cell);
    float tw = 0.70 + 0.30 * sin(uTime * 1.15 + sh * 800.0);
    float sp = exp(-d * 18.0) * tw;
    float mask = (1.0 - smoothstep(0.20, 0.36, uv.y)) * (1.0 - smoothstep(0.46, 0.58, uv.x));
    col += mix(silver, ivoryHot, 0.32) * sp * mask * 1.25;
  }

  // Enormous shadowy planetary sphere rising behind upper-center portal
  // Blazing crescent rim hits x≈54..61%, y≈0..24%
  vec2 orbC = vec2(-0.22 * (aspX / 1.777), -0.35);
  vec2 op = p - orbC;
  float orbR = 0.44;
  float orbD = length(op);
  float orbMask = (1.0 - smoothstep(orbR - 0.008, orbR + 0.006, orbD)) * (1.0 - smoothstep(0.32, 0.52, uv.y));
  float limbSharp = exp(-abs(orbD - orbR) * 145.0);
  float limbBloom = exp(-abs(orbD - orbR) * 18.0);
  float limbRight = smoothstep(0.18, 0.41, op.x) * (1.0 - smoothstep(0.15, 0.36, op.y));
  col = mix(col, obsidian * 0.65, orbMask * 0.78);
  col += ivoryHot * limbSharp * limbRight * 1.45;
  col += mix(champagne, silver, 0.45) * limbBloom * limbRight * 0.56;

  // Soft backlighting blooms (top-right orb flare & portal sun)
  float topFlare = exp(-length((uv - vec2(0.56, 0.11)) * vec2(3.6, 2.8)) * 2.5);
  float portalSun = exp(-length((uv - vec2(0.55, 0.52)) * vec2(3.0, 2.6)) * 2.4);
  col += ivoryHot * topFlare * 0.65;
  col += mix(champagne, ivoryHot, 0.50) * portalSun * 0.46;

  // Smooth multi-octave Simplex cumulus clouds (aspect-safe — zero stretching, zero creases!)
  float drift = uTime * 0.0024;
  vec2 cp = p * 3.1 + vec2(drift, 0.0);
  float warpX = fbm(cp * 0.7 + vec2(1.4, 2.8)) - 0.5;
  float warpY = fbm(cp * 0.7 + vec2(-2.1, 0.7)) - 0.5;
  float cBase = fbm(cp * 1.15 + vec2(warpX, warpY) * 0.85);
  float cDetail = fbm(cp * 2.65 - vec2(drift * 1.3, 0.0) + vec2(cBase * 0.55));
  float cloudShape = cBase * 0.68 + cDetail * 0.32;

  // Exact spatial cloud banks matching the reference image:
  // 1) Left diagonal storm bank dipping beneath ZENVITRA
  float leftDiag = exp(-length((uv - vec2(0.24, 0.40)) * vec2(3.2, 4.4)) * 1.65);
  // 2) Blazing sunlit left-horizon cloud massif behind ruins & portico
  float leftHorizon = exp(-length((uv - vec2(0.28, 0.72)) * vec2(2.4, 3.8)) * 1.48);
  // 3) Warm golden backlit cloud layer shining through the tilted portal
  float portalCloud = exp(-length((uv - vec2(0.55, 0.50)) * vec2(3.8, 3.4)) * 1.55);
  // 4) Blazing white-ivory cloud eruption behind statue's right shattered side!
  float rightMassif = exp(-length((uv - vec2(0.92, 0.36)) * vec2(2.3, 2.5)) * 1.25);

  float bankMask = clamp(
    leftDiag * 0.88 + leftHorizon * 1.38 + portalCloud * 1.28 + rightMassif * 1.62,
    0.0, 1.85
  );

  // Carve out pure obsidian upper-left negative space behind Z & starry sky
  float keepDarkUL = (1.0 - smoothstep(0.06, 0.42, uv.x)) * (1.0 - smoothstep(0.18, 0.38, uv.y));
  // Subtle dark lane directly behind ZENVITRA wordmark so serif text stays razor crisp
  float wordmarkLane = exp(-length((uv - vec2(0.24, 0.47)) * vec2(3.4, 7.8)) * 1.75);

  float density = smoothstep(0.30, 0.78, cloudShape * 0.85 + bankMask * 0.52) * (1.0 - keepDarkUL * 0.90);
  density *= 1.0 - smoothstep(0.84, 0.94, uv.y);

  // Smooth directional silver/champagne rim lighting (NO sharp abs creases!)
  float cShift = fbm((cp + vec2(0.08, -0.09)) * 1.15 + vec2(warpX, warpY) * 0.85);
  float rimLit = clamp((cBase - cShift) * 4.2 + 0.50, 0.0, 1.0);
  float puffCrest = smoothstep(0.40, 0.82, cDetail * 0.55 + rimLit * 0.55);

  vec3 cCol = mix(cloudShadow, cloudMid, smoothstep(0.18, 0.78, rimLit) * 0.92);
  cCol += ivoryHot * puffCrest * (leftHorizon * 0.96 + rightMassif * 1.22 + portalCloud * 0.82 + leftDiag * 0.34);
  cCol += champagne * portalCloud * smoothstep(0.32, 0.76, cloudShape) * 0.54;
  cCol *= 1.0 - wordmarkLane * 0.44;

  col = mix(col, cCol, clamp(density * 0.94, 0.0, 0.98));

  // Luminous atmospheric glow behind the open twin arches onto the horizon
  float archGlow = exp(-length((uv - vec2(0.47, 0.78)) * vec2(4.5, 6.2)) * 1.85);
  float leftGlow = exp(-length((uv - vec2(0.29, 0.78)) * vec2(4.0, 5.8)) * 1.95);
  col += ivoryHot * (archGlow * 0.54 + leftGlow * 0.62);

  // Moody obsidian upper-right corner framing IDEAS / DIALOGUE / IMPACT cleanly
  float topRightCalm = smoothstep(0.70, 0.94, uv.x) * (1.0 - smoothstep(0.06, 0.22, uv.y));
  col = mix(col, obsidian, topRightCalm * 0.68);

  // Clean dark horizon floor edge
  col = mix(col, obsidian, smoothstep(0.84, 0.95, uv.y) * 0.86);

  gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`;

export function createCelestialSky(): CelestialSkyHandle {
  // Clip-space fullscreen quad renders behind everything with zero sphere distortion
  const geo = new THREE.PlaneGeometry(2, 2);
  const material = new THREE.ShaderMaterial({
    vertexShader: SKY_VERT,
    fragmentShader: SKY_FRAG,
    depthTest: false,
    depthWrite: false,
    uniforms: {
      uTime: { value: 0 },
      uParallax: { value: new THREE.Vector2(0, 0) },
      uAspect: { value: typeof window !== 'undefined' ? window.innerWidth / Math.max(window.innerHeight, 1) : 1.777 },
    },
  });

  const mesh = new THREE.Mesh(geo, material);
  mesh.name = 'CelestialSky';
  mesh.frustumCulled = false;
  mesh.renderOrder = -20;

  return {
    mesh,
    material,
    update: (time, px, py) => {
      material.uniforms.uTime.value = time;
      material.uniforms.uParallax.value.set(px, py);
      if (typeof window !== 'undefined') {
        material.uniforms.uAspect.value = window.innerWidth / Math.max(window.innerHeight, 1);
      }
    },
    dispose: () => {
      geo.dispose();
      material.dispose();
    },
  };
}
