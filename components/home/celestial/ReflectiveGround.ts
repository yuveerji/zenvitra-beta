import * as THREE from 'three';

export interface ReflectiveGroundHandle {
  mesh: THREE.Mesh;
  renderTarget: THREE.WebGLRenderTarget | null;
  updateReflection: (
    renderer: THREE.WebGLRenderer,
    scene: THREE.Scene,
    camera: THREE.PerspectiveCamera,
    time: number
  ) => void;
  dispose: () => void;
}

const FLOOR_VERT = /* glsl */ `
uniform mat4 uTextureMatrix;
varying vec4 vProjUv;
varying vec3 vWorldPos;

void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  vProjUv = uTextureMatrix * wp;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`;

// 1:1 high-gloss dark obsidian marble reflective floor at y = 0.0:
// Stretches cleanly across bottom 14-15% of viewport showing bright crisp
// inverted reflections of the blazing arches, portal champagne rim, left pylon gold,
// and stepped marble plinth, divided by subtle perspective stone slab seams.
const FLOOR_FRAG = /* glsl */ `
precision highp float;

uniform sampler2D uReflectTex;
uniform float uHasReflection;
uniform float uTime;
uniform vec3 uCamPos;

varying vec4 vProjUv;
varying vec3 vWorldPos;

float hash21(vec2 p) {
  p = fract(p * vec2(127.1, 311.7));
  p += dot(p, p + 34.5);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x),
    mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x),
    f.y
  );
}

float fbm(vec2 p) {
  float s = 0.0;
  float a = 0.5;
  for (int i = 0; i < 4; i++) {
    s += a * noise(p);
    p *= 2.07;
    a *= 0.5;
  }
  return s;
}

void main() {
  vec2 wp = vWorldPos.xz;

  // Fine dark obsidian stone veining
  float warp = fbm(wp * 0.25 + vec2(0.9, -1.1));
  float vein = pow(max(0.0, 1.0 - abs(sin((wp.x * 0.35 + wp.y * 0.20 + warp * 3.4) * 3.14159)) * 8.5), 2.8);

  // Subtle architectural stone slab seam lines matching reference floor divisions
  vec2 tile = abs(fract(vec2(wp.x * 0.22, wp.y * 0.26) - 0.5) - 0.5);
  float seam = 1.0 - smoothstep(0.0, 0.011, min(tile.x, tile.y));

  vec3 baseStone = vec3(0.018, 0.022, 0.032); // deep cool obsidian
  vec3 silverVein = vec3(0.20, 0.22, 0.26);
  vec3 col = mix(baseStone, silverVein, vein * 0.20);
  col = mix(col, vec3(0.006, 0.008, 0.012), seam * 0.85);

  vec3 viewDir = normalize(uCamPos - vWorldPos);
  float fresnel = pow(1.0 - clamp(viewDir.y, 0.0, 1.0), 1.75);
  float roughBreakup = 0.78 + 0.22 * fbm(wp * 0.42);

  if (uHasReflection > 0.5 && vProjUv.w > 0.001) {
    vec2 rUv = vProjUv.xy / vProjUv.w;
    // Slight anisotropic vertical wet-stone elongation blur
    float jAmt = 0.0022;
    vec2 jitter = vec2(
      (noise(wp * 0.9 + uTime * 0.02) - 0.5) * jAmt,
      (noise(wp * 0.9 - uTime * 0.015 + 4.3) - 0.5) * jAmt * 2.4
    );

    vec2 cUv = clamp(rUv + jitter, 0.002, 0.998);
    vec3 refl = texture2D(uReflectTex, cUv).rgb * 0.36;
    refl += texture2D(uReflectTex, clamp(cUv + vec2(0.0, 0.006), 0.002, 0.998)).rgb * 0.16;
    refl += texture2D(uReflectTex, clamp(cUv - vec2(0.0, 0.006), 0.002, 0.998)).rgb * 0.16;
    refl += texture2D(uReflectTex, clamp(cUv + vec2(0.0028, 0.012), 0.002, 0.998)).rgb * 0.16;
    refl += texture2D(uReflectTex, clamp(cUv + vec2(-0.0028, -0.012), 0.002, 0.998)).rgb * 0.16;

    // Preserve blazing champagne reflections of arches, portal & pylon on dark obsidian
    vec3 reflBoost = pow(max(refl * 1.15, vec3(0.0)), vec3(0.86));
    // Warm sunlit reflection sheen under left-center horizon & archways
    float warmLane = exp(-abs(vWorldPos.x + 1.8) * 0.22);
    float goldLedge = exp(-abs(vWorldPos.x - 2.6) * 0.65);
    reflBoost += vec3(0.32, 0.26, 0.18) * (warmLane * 0.18 + goldLedge * 0.14);

    float reflStrength = (0.52 + fresnel * 0.40) * roughBreakup * (1.0 - seam * 0.60);
    col = mix(col, reflBoost, clamp(reflStrength, 0.0, 0.90));
  }

  // Subtle dark obsidian foreground vignette on bottom corners (matches reference p5!)
  float cornerDark = smoothstep(5.5, 11.5, abs(vWorldPos.x));
  col *= 1.0 - cornerDark * 0.42;

  gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`;

export function createReflectiveGround(isMobile = false): ReflectiveGroundHandle {
  const floorY = 0.0;
  const geo = new THREE.PlaneGeometry(160, 160, 1, 1);

  const rtSize = isMobile ? 256 : 768;
  let renderTarget: THREE.WebGLRenderTarget | null = null;
  try {
    renderTarget = new THREE.WebGLRenderTarget(rtSize, rtSize, {
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      format: THREE.RGBAFormat,
      depthBuffer: true,
    });
  } catch {
    renderTarget = null;
  }

  const textureMatrix = new THREE.Matrix4();
  const material = new THREE.ShaderMaterial({
    vertexShader: FLOOR_VERT,
    fragmentShader: FLOOR_FRAG,
    uniforms: {
      uReflectTex: { value: renderTarget ? renderTarget.texture : null },
      uHasReflection: { value: renderTarget ? 1.0 : 0.0 },
      uTextureMatrix: { value: textureMatrix },
      uTime: { value: 0 },
      uCamPos: { value: new THREE.Vector3() },
    },
  });

  const mesh = new THREE.Mesh(geo, material);
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.y = floorY;
  mesh.name = 'ReflectiveGround';

  const reflCamera = new THREE.PerspectiveCamera();
  const biasMatrix = new THREE.Matrix4().set(
    0.5, 0.0, 0.0, 0.5,
    0.0, 0.5, 0.0, 0.5,
    0.0, 0.0, 0.5, 0.5,
    0.0, 0.0, 0.0, 1.0
  );
  const lookDir = new THREE.Vector3();
  const targetPos = new THREE.Vector3();
  const upVec = new THREE.Vector3();

  return {
    mesh,
    renderTarget,
    updateReflection: (renderer, scene, camera, time) => {
      material.uniforms.uTime.value = time;
      material.uniforms.uCamPos.value.copy(camera.position);

      if (!renderTarget) return;

      reflCamera.fov = camera.fov;
      reflCamera.aspect = camera.aspect;
      reflCamera.near = camera.near;
      reflCamera.far = camera.far;
      reflCamera.position.set(
        camera.position.x,
        2 * floorY - camera.position.y,
        camera.position.z
      );

      camera.getWorldDirection(lookDir);
      targetPos.copy(camera.position).add(lookDir);
      targetPos.y = 2 * floorY - targetPos.y;

      upVec.set(0, 1, 0).applyQuaternion(camera.quaternion);
      upVec.y = -upVec.y;
      reflCamera.up.copy(upVec);
      reflCamera.lookAt(targetPos);
      reflCamera.updateMatrixWorld();
      reflCamera.updateProjectionMatrix();

      textureMatrix.copy(biasMatrix);
      textureMatrix.multiply(reflCamera.projectionMatrix);
      textureMatrix.multiply(reflCamera.matrixWorldInverse);

      mesh.visible = false;
      const prevTarget = renderer.getRenderTarget();
      renderer.setRenderTarget(renderTarget);
      renderer.clear();
      renderer.render(scene, reflCamera);
      renderer.setRenderTarget(prevTarget);
      mesh.visible = true;
    },
    dispose: () => {
      geo.dispose();
      material.dispose();
      if (renderTarget) renderTarget.dispose();
    },
  };
}
