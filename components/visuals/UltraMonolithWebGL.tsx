'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useTheme } from '@/context/ThemeContext';

interface UltraMonolithWebGLProps {
  className?: string;
}

const VERT_SRC = `
attribute vec2 a_pos;
void main() {
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`;

// Real-time GLSL raymarched brutalist architectural sculpture for ZENVITRA.
// Concept: Three interlocking cantilevered brushed-silver & deep-navy monolith
// beams forming a sculptural Z-axis monument suspended above a dark datum plane,
// lit by ivory zenith key light and a surgical cobalt (#4169E1) architectural rim.
const FRAG_SRC = `
precision highp float;

uniform vec2 u_res;
uniform float u_time;
uniform vec2 u_mouse;
uniform float u_scroll;
uniform float u_light;

mat2 rot(float a) {
  float c = cos(a), s = sin(a);
  return mat2(c, -s, s, c);
}

float sdRoundBox(vec3 p, vec3 b, float r) {
  vec3 q = abs(p) - b;
  return length(max(q, 0.0)) + min(max(q.x, max(q.y, q.z)), 0.0) - r;
}

// Returns vec2(distance, materialId)
// matId: 0 = obsidian floor, 1 = brushed silver slab, 2 = deep navy monolith, 3 = cobalt edge accent
vec2 opU(vec2 a, vec2 b) { return a.x < b.x ? a : b; }

vec2 map(vec3 p) {
  vec3 q = p;
  float slowRot = u_time * 0.08 + u_mouse.x * 0.45;
  q.xz *= rot(slowRot);
  q.yz *= rot(u_mouse.y * 0.22 - u_scroll * 0.35 + 0.08);

  // Subtle architectural breathing elevation
  q.y -= sin(u_time * 0.38) * 0.06;

  // Lower cantilevered navy plinth beam
  vec3 p1 = q - vec3(0.05, -0.78, 0.12);
  p1.xz *= rot(0.18);
  vec2 res = vec2(sdRoundBox(p1, vec3(1.18, 0.14, 0.42), 0.025), 2.0);

  // Upper cantilevered brushed-silver slab
  vec3 p2 = q - vec3(-0.08, 0.78, -0.10);
  p2.xz *= rot(-0.14);
  res = opU(res, vec2(sdRoundBox(p2, vec3(1.22, 0.13, 0.44), 0.025), 1.0));

  // Diagonal sculptural spine (spatial Z-axis interpretation)
  vec3 p3 = q;
  p3.xy *= rot(-0.62);
  p3.z -= 0.02;
  res = opU(res, vec2(sdRoundBox(p3, vec3(0.18, 1.18, 0.36), 0.022), 1.0));

  // Counter-balancing tall architectural pylon (deep navy)
  vec3 p4 = q - vec3(-0.98, -0.05, -0.45);
  res = opU(res, vec2(sdRoundBox(p4, vec3(0.14, 0.96, 0.56), 0.02), 2.0));

  // Secondary counterweight framing rib
  vec3 p5 = q - vec3(0.96, 0.04, 0.38);
  res = opU(res, vec2(sdRoundBox(p5, vec3(0.09, 0.88, 0.48), 0.015), 2.0));

  // Razor-thin cobalt light inlay channel inside the diagonal spine
  vec3 p6 = q - vec3(0.0, 0.0, 0.34);
  p6.xy *= rot(-0.62);
  res = opU(res, vec2(sdRoundBox(p6, vec3(0.018, 0.96, 0.012), 0.004), 3.0));

  // Horizontal architectural datum plinth floor
  float floorD = p.y + 1.65;
  res = opU(res, vec2(floorD, 0.0));

  return res;
}

vec3 calcNormal(vec3 p) {
  vec2 e = vec2(0.0018, -0.0018);
  return normalize(
    e.xyy * map(p + e.xyy).x +
    e.yyx * map(p + e.yyx).x +
    e.yxy * map(p + e.yxy).x +
    e.xxx * map(p + e.xxx).x
  );
}

float calcAO(vec3 p, vec3 n) {
  float occ = 0.0;
  float sca = 1.0;
  for (int i = 0; i < 5; i++) {
    float h = 0.04 + 0.14 * float(i);
    float d = map(p + n * h).x;
    occ += (h - d) * sca;
    sca *= 0.72;
  }
  return clamp(1.0 - 2.2 * occ, 0.0, 1.0);
}

float softShadow(vec3 ro, vec3 rd, float mint, float maxt) {
  float res = 1.0;
  float t = mint;
  for (int i = 0; i < 20; i++) {
    float h = map(ro + rd * t).x;
    res = min(res, 9.0 * h / t);
    t += clamp(h, 0.04, 0.28);
    if (h < 0.001 || t > maxt) break;
  }
  return clamp(res, 0.0, 1.0);
}

// Filmic hash grain to eliminate banding in midnight atmosphere
float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * u_res) / min(u_res.x, u_res.y);

  // Offset sculpture rightward on wide desktop screens for clean headline clearance
  float xBias = u_res.x > u_res.y ? -0.44 : 0.0;
  vec2 puv = uv + vec2(xBias, -0.02 + u_scroll * 0.12);

  vec3 ro = vec3(0.0, 0.28 + u_scroll * 0.45, 5.75);
  vec3 rd = normalize(vec3(puv, -1.68));

  // Theme-adaptive studio cyclorama:
  // Dark Mode -> Midnight (#080D19) to restrained deep navy horizon
  // Light Mode -> Editorial Ivory (#F4F2ED) to warm gallery limestone horizon
  vec3 midnight = vec3(0.018, 0.030, 0.068);
  vec3 deepNavy = vec3(0.042, 0.068, 0.125);
  vec3 ivoryStudio = vec3(0.955, 0.946, 0.922);
  vec3 warmStone = vec3(0.885, 0.875, 0.848);
  vec3 ivoryKey = vec3(0.957, 0.949, 0.929);
  vec3 cobalt = mix(vec3(0.255, 0.412, 0.882), vec3(0.192, 0.353, 0.796), u_light);

  vec3 bgDark = mix(midnight, deepNavy, clamp(exp(-abs(uv.y + 0.18) * 4.4) * 0.85, 0.0, 1.0));
  vec3 bgLight = mix(ivoryStudio, warmStone, clamp(exp(-abs(uv.y + 0.18) * 3.8) * 0.92, 0.0, 1.0));
  float horizonGlow = exp(-abs(uv.y + 0.18) * 4.4);
  vec3 col = mix(bgDark, bgLight, u_light);

  float t = 0.0;
  float matId = -1.0;
  bool hit = false;

  for (int i = 0; i < 68; i++) {
    vec3 p = ro + rd * t;
    vec2 d = map(p);
    if (d.x < 0.0022) {
      hit = true;
      matId = d.y;
      break;
    }
    t += d.x;
    if (t > 18.0) break;
  }

  if (hit) {
    vec3 p = ro + rd * t;
    vec3 n = calcNormal(p);
    vec3 v = -rd;
    float ao = calcAO(p, n);

    vec3 keyDir = normalize(vec3(0.55 + u_mouse.x * 0.35, 0.82, 0.62));
    vec3 rimDir = normalize(vec3(-0.78, 0.25, -0.58));

    float diff = max(dot(n, keyDir), 0.0);
    float shad = matId > 0.5 ? 1.0 : softShadow(p + n * 0.02, keyDir, 0.04, 6.0);
    vec3 hKey = normalize(keyDir + v);
    float spec = pow(max(dot(n, hKey), 0.0), 48.0);
    float fresnel = pow(1.0 - max(dot(n, v), 0.0), 4.0);
    float rim = max(dot(n, rimDir), 0.0) * fresnel;

    if (matId < 0.5) {
      // Architectural floor with subtle engraved coordinate grid
      vec2 gp = abs(fract(p.xz * 0.95 - 0.5) - 0.5) / fwidth(p.xz * 0.95);
      float line = 1.0 - min(min(gp.x, gp.y), 1.0);
      vec3 floorDark = midnight * 1.15 * (0.55 + 0.45 * shad) * ao;
      floorDark += cobalt * line * 0.14 * exp(-t * 0.16);
      floorDark += ivoryKey * fresnel * 0.06;

      vec3 floorLight = warmStone * (0.76 + 0.24 * shad) * (0.62 + 0.38 * ao);
      floorLight = mix(floorLight, vec3(0.68, 0.72, 0.78), line * 0.28 * exp(-t * 0.15));
      col = mix(floorDark, floorLight, u_light);
    } else if (matId < 1.5) {
      // Brushed silver sculptural slab with crisp architectural specular
      float brush = sin(p.x * 110.0 + p.y * 14.0) * 0.032;
      vec3 darkSlab = (vec3(0.62, 0.66, 0.72) + brush) * (0.12 + 0.76 * diff * shad) * ao;
      darkSlab += ivoryKey * spec * 1.15 * ao;
      darkSlab += cobalt * rim * 2.1;
      darkSlab += mix(deepNavy, ivoryKey, 0.30) * fresnel * 0.28;

      vec3 lightSlab = (vec3(0.56, 0.60, 0.66) + brush) * (0.42 + 0.58 * diff * shad) * (0.65 + 0.35 * ao);
      lightSlab += vec3(1.0) * spec * 0.95 * ao;
      lightSlab += cobalt * rim * 1.15;
      col = mix(darkSlab, lightSlab, u_light);
    } else if (matId < 2.5) {
      // Deep architectural navy / matte slate monolith
      vec3 darkMono = vec3(0.062, 0.095, 0.175) * (0.24 + 0.82 * diff * shad) * ao;
      darkMono += ivoryKey * spec * 0.42 * ao;
      darkMono += cobalt * rim * 2.4;
      darkMono += vec3(0.75, 0.78, 0.82) * fresnel * 0.22;

      vec3 lightMono = vec3(0.11, 0.145, 0.215) * (0.45 + 0.55 * diff * shad) * (0.7 + 0.3 * ao);
      lightMono += ivoryKey * spec * 0.38 * ao;
      lightMono += cobalt * rim * 1.2;
      col = mix(darkMono, lightMono, u_light);
    } else {
      // Controlled cobalt architectural light channel
      col = mix(cobalt * 2.4 + ivoryKey * 0.45, cobalt * 1.35, u_light);
    }

    // Distance fog seamlessly dissolving into active backdrop
    float fog = 1.0 - exp(-t * t * 0.0115);
    col = mix(col, mix(bgDark, bgLight, u_light), fog);
  } else {
    // Subtle atmospheric cobalt beam halo directly behind monolith
    float halo = exp(-length(puv * vec2(0.95, 1.15)) * 2.2);
    col += cobalt * halo * mix(0.10, 0.045, u_light);
  }

  // Filmic ACES-like tone mapping (bypass harsh dark compression slightly for light gallery mode)
  vec3 mappedDark = (col * (2.51 * col + 0.03)) / (col * (2.43 * col + 0.59) + 0.14);
  mappedDark = pow(max(mappedDark, 0.0), vec3(0.4545));
  vec3 mappedLight = clamp(col, 0.0, 1.0);
  col = mix(mappedDark, mappedLight, u_light);

  // Fine anti-banding film grain
  col += (hash(gl_FragCoord.xy + fract(u_time) * 100.0) - 0.5) * mix(0.018, 0.010, u_light);

  gl_FragColor = vec4(col, 1.0);
}
`;

export function UltraMonolithWebGL({ className = '' }: UltraMonolithWebGLProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { resolvedTheme } = useTheme();
  const themeTargetRef = useRef(0);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    themeTargetRef.current = resolvedTheme === 'light' ? 1 : 0;
  }, [resolvedTheme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const gl = canvas.getContext('webgl', {
      antialias: false,
      alpha: false,
      powerPreference: 'high-performance',
    });

    if (!gl) {
      setFallback(true);
      return;
    }

    // Enable fwidth derivative extension for crisp floor grid lines when supported
    gl.getExtension('OES_standard_derivatives');

    const compileShader = (type: number, source: string) => {
      const s = gl.createShader(type);
      if (!s) return null;
      // Inject derivative extension directive only when compiling fragment shader
      const finalSource =
        type === gl.FRAGMENT_SHADER && gl.getExtension('OES_standard_derivatives')
          ? '#extension GL_OES_standard_derivatives : enable\n' + source
          : source.replace(
              'fwidth(p.xz * 0.95)',
              'vec2(0.035)'
            );
      gl.shaderSource(s, finalSource);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
        gl.deleteShader(s);
        return null;
      }
      return s;
    };

    const vs = compileShader(gl.VERTEX_SHADER, VERT_SRC);
    const fs = compileShader(gl.FRAGMENT_SHADER, FRAG_SRC);
    if (!vs || !fs) {
      setFallback(true);
      return;
    }

    const prog = gl.createProgram();
    if (!prog) {
      setFallback(true);
      return;
    }
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      setFallback(true);
      return;
    }
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW
    );

    const posLoc = gl.getAttribLocation(prog, 'a_pos');
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(prog, 'u_res');
    const uTime = gl.getUniformLocation(prog, 'u_time');
    const uMouse = gl.getUniformLocation(prog, 'u_mouse');
    const uScroll = gl.getUniformLocation(prog, 'u_scroll');
    const uLight = gl.getUniformLocation(prog, 'u_light');

    let lightCurr = themeTargetRef.current;

    let width = 1;
    let height = 1;
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      // Cap DPR to 1.35 for crisp performance on mobile & 4K displays
      const dpr = Math.min(window.devicePixelRatio || 1, 1.35);
      width = Math.max(1, Math.floor(rect.width * dpr));
      height = Math.max(1, Math.floor(rect.height * dpr));
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
        gl.viewport(0, 0, width, height);
      }
    };

    const mouseTarget = { x: 0, y: 0 };
    const mouseCurr = { x: 0, y: 0 };
    let scrollVal = 0;

    const onPointerMove = (e: PointerEvent) => {
      mouseTarget.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseTarget.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const onScroll = () => {
      scrollVal = Math.min(window.scrollY / Math.max(window.innerHeight, 1), 1.2);
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });

    let rafId = 0;
    const start = performance.now();

    const renderFrame = (now: number) => {
      const t = prefersReduced ? 0.4 : (now - start) * 0.001;
      mouseCurr.x += (mouseTarget.x - mouseCurr.x) * 0.045;
      mouseCurr.y += (mouseTarget.y - mouseCurr.y) * 0.045;
      lightCurr += (themeTargetRef.current - lightCurr) * (prefersReduced ? 1.0 : 0.09);

      gl.uniform2f(uRes, width, height);
      gl.uniform1f(uTime, t);
      gl.uniform2f(uMouse, mouseCurr.x, mouseCurr.y);
      gl.uniform1f(uScroll, scrollVal);
      gl.uniform1f(uLight, lightCurr);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

      if (!prefersReduced) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    rafId = requestAnimationFrame(renderFrame);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, []);

  if (fallback) {
    return (
      <div
        className={`relative w-full h-full bg-[var(--color-bg)] overflow-hidden ${className}`}
        aria-hidden="true"
      >
        <img
          src="/assets/new-hero-monolith.png"
          alt=""
          className="w-full h-full object-cover opacity-45 mix-blend-luminosity"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, var(--color-bg) 0%, transparent 100%)',
          }}
        />
      </div>
    );
  }

  return (
    <canvas
      ref={canvasRef}
      className={`block w-full h-full ${className}`}
      aria-hidden="true"
    />
  );
}
