'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowDown } from 'lucide-react';
import type { WebGLRenderer } from 'three';
import { createWeatheredMarbleTextures } from './proceduralTextures';
import { createCelestialSky } from './CelestialSky';
import { createProceduralClouds } from './ProceduralClouds';
import { createCelestialPortal } from './CelestialPortal';
import { createArchitecturalRuins } from './ArchitecturalRuins';
import { createMonumentalStatue } from './MonumentalStatue';
import { createMarbleFragments } from './MarbleFragments';
import { createReflectiveGround } from './ReflectiveGround';
import { createAtmosphericLighting } from './AtmosphericLighting';
import { createHeroCamera } from './HeroCamera';

interface CelestialRealmHeroProps {
  scrollTargetId?: string;
}

/**
 * 1:1 Three.js Reconstruction — Monumental Celestial Ruins.
 * Zero reference images embedded as backgrounds or textures.
 * Loads self-hosted CC0 museum-grade classical sculpture (/assets/models/classical-bust.glb)
 * into a fully coded procedural GLSL/Three.js architectural environment.
 */
export function CelestialRealmHero({ scrollTargetId = 'manifesto-intro' }: CelestialRealmHeroProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isTouch =
      typeof window !== 'undefined' &&
      (window.matchMedia('(pointer: coarse)').matches || navigator.maxTouchPoints > 0);
    const isMobile = window.innerWidth < 768;

    let renderer: WebGLRenderer | null = null;
    let cancelled = false;
    const cleanupFns: (() => void)[] = [];

    const init = async () => {
      const THREE_MOD = await import('three');
      if (cancelled) return;

      try {
        renderer = new THREE_MOD.WebGLRenderer({
          canvas,
          antialias: !isMobile,
          alpha: false,
          powerPreference: 'high-performance',
        });
      } catch {
        setWebglFailed(true);
        return;
      }

      const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 1.75);
      renderer.setPixelRatio(dpr);
      renderer.setSize(
        container.clientWidth || window.innerWidth,
        container.clientHeight || window.innerHeight,
        false
      );
      renderer.toneMapping = THREE_MOD.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.12;
      renderer.outputColorSpace = THREE_MOD.SRGBColorSpace;
      renderer.setClearColor('#030508', 1);

      const handleContextLost = (e: Event) => {
        e.preventDefault();
        setWebglFailed(true);
      };
      canvas.addEventListener('webglcontextlost', handleContextLost);
      cleanupFns.push(() => canvas.removeEventListener('webglcontextlost', handleContextLost));

      const scene = new THREE_MOD.Scene();
      scene.fog = new THREE_MOD.FogExp2('#07090e', 0.015);

      const width = container.clientWidth || window.innerWidth;
      const height = container.clientHeight || window.innerHeight;
      const heroCam = createHeroCamera(width, height);

      const texSize = isMobile ? 256 : 512;
      const statueMarble = createWeatheredMarbleTextures('statue', texSize);
      const ruinsMarble = createWeatheredMarbleTextures('ruins', texSize);

      const sky = createCelestialSky();
      const clouds = createProceduralClouds(isMobile);
      const lighting = createAtmosphericLighting();
      const portal = createCelestialPortal(ruinsMarble);
      const ruins = createArchitecturalRuins(ruinsMarble);
      const statue = createMonumentalStatue(statueMarble);
      const fragments = createMarbleFragments(statueMarble, isMobile);
      const ground = createReflectiveGround(isMobile);

      scene.add(sky.mesh);
      scene.add(clouds.group);
      scene.add(lighting.group);
      scene.add(portal.group);
      scene.add(ruins.group);
      scene.add(statue.group);
      scene.add(fragments.group);
      scene.add(ground.mesh);

      const pointer = { x: 0, y: 0 };
      let scrollRatio = 0;

      const onPointerMove = (e: PointerEvent) => {
        if (isTouch || prefersReduced) return;
        pointer.x = (e.clientX / Math.max(window.innerWidth, 1) - 0.5) * 2;
        pointer.y = -(e.clientY / Math.max(window.innerHeight, 1) - 0.5) * 2;
      };

      const onScroll = () => {
        scrollRatio = Math.min(1, Math.max(0, window.scrollY / Math.max(window.innerHeight, 1)));
      };

      const onResize = () => {
        if (!renderer || !container) return;
        const w = container.clientWidth || window.innerWidth;
        const h = container.clientHeight || window.innerHeight;
        const nextIsMobile = w < 768;
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, nextIsMobile ? 1.25 : 1.75));
        renderer.setSize(w, h, false);
        heroCam.resize(w, h);
      };

      window.addEventListener('pointermove', onPointerMove, { passive: true });
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onResize);

      let rafId = 0;
      let last = performance.now();
      const start = last;

      const animate = (now: number) => {
        if (cancelled || !renderer) return;
        const dt = Math.min(0.05, (now - last) * 0.001);
        last = now;
        const elapsed = prefersReduced ? 0.5 : (now - start) * 0.001;

        heroCam.update(pointer.x, pointer.y, scrollRatio, dt, prefersReduced);
        sky.update(elapsed, pointer.x, pointer.y);
        clouds.update(elapsed, pointer.x);
        lighting.update(elapsed);
        portal.update(elapsed);
        statue.update(elapsed);
        fragments.update(elapsed);

        ground.updateReflection(renderer, scene, heroCam.camera, elapsed);
        renderer.render(scene, heroCam.camera);

        if (!prefersReduced) {
          rafId = requestAnimationFrame(animate);
        }
      };

      rafId = requestAnimationFrame(animate);

      cleanupFns.push(() => {
        cancelAnimationFrame(rafId);
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('resize', onResize);
        sky.dispose();
        clouds.dispose();
        lighting.dispose();
        portal.dispose();
        ruins.dispose();
        statue.dispose();
        fragments.dispose();
        ground.dispose();
        statueMarble.dispose();
        ruinsMarble.dispose();
        renderer?.dispose();
      });
    };

    init();

    return () => {
      cancelled = true;
      for (const fn of cleanupFns) fn();
    };
  }, []);

  const handleScrollDown = () => {
    const el = document.getElementById(scrollTargetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: window.innerHeight, behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={containerRef}
      aria-label="ZENVITRA — Monumental Celestial Ruins"
      className="relative w-full min-h-[100svh] h-[100svh] overflow-hidden bg-[#030508] text-[#EDEBE6] force-dark select-none"
    >
      {/* ── THREE.JS 1:1 RECONSTRUCTED SCENE ── */}
      {!webglFailed ? (
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full block z-0"
          aria-hidden="true"
        />
      ) : (
        <div
          className="absolute inset-0 z-0"
          style={{
            background:
              'radial-gradient(ellipse at 64% 48%, #22262e 0%, #090c12 46%, #030508 100%)',
          }}
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 1200 800"
            className="w-full h-full opacity-45"
            preserveAspectRatio="xMidYMid slice"
          >
            <ellipse cx="670" cy="360" rx="140" ry="220" fill="none" stroke="#e8cfa0" strokeWidth="1.2" strokeOpacity="0.65" />
            <line x1="205" y1="0" x2="205" y2="800" stroke="#e8cfa0" strokeOpacity="0.22" strokeWidth="0.8" />
            <line x1="445" y1="0" x2="445" y2="800" stroke="#e8cfa0" strokeOpacity="0.45" strokeWidth="1.1" />
          </svg>
        </div>
      )}

      {/* Subtle directional readability feather strictly behind left wordmark */}
      <div
        className="absolute inset-0 z-[1] pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 18% 46%, rgba(3,5,8,0.48) 0%, rgba(3,5,8,0) 44%)',
        }}
      />

      {/* ── 1:1 EDITORIAL TYPOGRAPHY OVERLAY (Preserves official untouched Z emblem in Navbar) ── */}
      <div className="relative z-10 w-full h-full flex flex-col justify-between px-6 sm:px-10 lg:px-14 pt-20 sm:pt-[84px] pb-7 sm:pb-9 pointer-events-none">
        {/* TOP RIGHT: Pure airy micro-navigation (no heavy pill box — matches reference) */}
        <div className="flex items-center justify-end shrink-0">
          <nav
            aria-label="Hero editorial anchors"
            className="flex items-center gap-2 sm:gap-3 ultra-meta text-[9px] sm:text-[10px] tracking-[0.28em] uppercase text-[#EDEBE6]/90 pointer-events-auto"
            style={{ textShadow: '0 2px 12px rgba(3, 5, 8, 0.95)' }}
          >
            <Link href="/discussions" className="hover:text-[#e8cfa0] transition-colors">
              Ideas
            </Link>
            <span className="text-[#8a8f99]" aria-hidden="true">/</span>
            <Link href="/manifesto" className="hover:text-[#e8cfa0] transition-colors">
              Dialogue
            </Link>
            <span className="text-[#8a8f99]" aria-hidden="true">/</span>
            <Link href="/impact" className="hover:text-[#e8cfa0] transition-colors">
              Impact
            </Link>
          </nav>
        </div>

        {/* LEFT THIRD VERTICAL CENTER: Monumental Roman-Serif ZENVITRA + Tagline */}
        <div className="my-auto sm:ml-[3%] max-w-2xl">
          <h1
            className="text-[#F1EFEA] uppercase font-normal leading-[1.02] tracking-[0.20em] sm:tracking-[0.25em] whitespace-nowrap"
            style={{
              fontFamily: "'Prata', var(--font-playfair), Georgia, serif",
              fontSize: 'clamp(1.9rem, 4.75vw, 4.45rem)',
              textShadow: '0 6px 32px rgba(2, 4, 8, 0.95), 0 0 22px rgba(2, 4, 8, 0.72)',
            }}
          >
            ZENVITRA
          </h1>
          <p
            className="mt-3 sm:mt-4 sm:ml-[10%] ultra-meta text-[9px] sm:text-[11px] uppercase tracking-[0.34em] sm:tracking-[0.42em] text-[#D8D6D0]"
            style={{ textShadow: '0 2px 14px rgba(2, 4, 8, 0.95)' }}
          >
            By Youth. For Youth.
          </p>
        </div>

        {/* BOTTOM ROW: Secondary Statement (bottom-left) + Vertical Scroll Line & Circle Arrow (right) */}
        <div className="flex items-end justify-between gap-6">
          <div
            className="space-y-1 ultra-meta text-[9px] sm:text-[10px] uppercase tracking-[0.26em] text-[#D4D2CC] leading-relaxed"
            style={{ textShadow: '0 2px 12px rgba(2, 4, 8, 0.95)' }}
          >
            <p>The next generation</p>
            <p className="text-[#F1EFEA]">builds here.</p>
          </div>

          <button
            type="button"
            onClick={handleScrollDown}
            aria-label="Scroll to next section"
            className="group flex flex-col items-center gap-3 text-[#C8C6C0] hover:text-[#F1EFEA] transition-colors cursor-pointer pointer-events-auto mr-0 sm:mr-1 mb-6 sm:mb-16"
          >
            <span className="w-px h-20 sm:h-28 bg-[#D8D6D0]/55 group-hover:bg-[#f0d39a] transition-colors" />
            <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-[#D8D6D0]/65 group-hover:border-[#f0d39a] flex items-center justify-center transition-colors">
              <ArrowDown className="w-3.5 h-3.5 text-[#F1EFEA]" />
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
