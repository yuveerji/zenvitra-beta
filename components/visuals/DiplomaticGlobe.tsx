'use client';

import React, { useState } from 'react';
import { Globe, Radio } from 'lucide-react';
import { WorldMapPaths } from '@/components/visuals/WorldMapPaths';
import { useTheme } from '@/context/ThemeContext';

export interface DiplomaticNode {
  name: string;
  code: string;
  lat: number;
  lng: number;
  mapX: number;
  mapY: number;
  status: 'PRIMARY' | 'ACTIVE' | 'SYNCHRONIZED' | 'COLD STANDBY';
  ping: string;
  region: string;
  role: string;
}

const NODES: DiplomaticNode[] = [
  {
    name: 'UDAIPUR [HQ]',
    code: 'IN-UDR',
    lat: 24.5854,
    lng: 73.7125,
    mapX: 582,
    mapY: 458,
    status: 'PRIMARY',
    ping: '4ms',
    region: 'Rajasthan, India',
    role: 'Root Sovereign Anchor & Genesis Core'
  },
  {
    name: 'GENEVA',
    code: 'CH-GVA',
    lat: 46.2044,
    lng: 6.1432,
    mapX: 423,
    mapY: 405,
    status: 'SYNCHRONIZED',
    ping: '28ms',
    region: 'Switzerland, Europe',
    role: 'UN Diplomatic Consensus Dais'
  },
  {
    name: 'LONDON',
    code: 'GB-LON',
    lat: 51.5074,
    lng: -0.1278,
    mapX: 405,
    mapY: 388,
    status: 'ACTIVE',
    ping: '34ms',
    region: 'United Kingdom, Europe',
    role: 'Westminster Procedure Invariant'
  },
  {
    name: 'SINGAPORE',
    code: 'SG-SIN',
    lat: 1.3521,
    lng: 103.8198,
    mapX: 659,
    mapY: 527,
    status: 'ACTIVE',
    ping: '18ms',
    region: 'Southeast Asia Hub',
    role: 'Pan-Pacific High-Speed Gateway'
  },
  {
    name: 'NEW YORK',
    code: 'US-NYC',
    lat: 40.7128,
    lng: -74.0060,
    mapX: 248,
    mapY: 415,
    status: 'COLD STANDBY',
    ping: '45ms',
    region: 'United States, North America',
    role: 'Assembly Redundancy Mirror'
  },
  {
    name: 'TOKYO',
    code: 'JP-TYO',
    lat: 35.6762,
    lng: 139.6503,
    mapX: 722,
    mapY: 416,
    status: 'ACTIVE',
    ping: '32ms',
    region: 'East Asia Nexus',
    role: 'Cryptographic Ledger Quorum'
  }
];

export function DiplomaticGlobe() {
  const [selectedNode, setSelectedNode] = useState<DiplomaticNode>(NODES[0]);
  const { resolvedTheme } = useTheme();
  const isLight = resolvedTheme === 'light';
  const hq = NODES[0];

  const accentHex = isLight ? '#315ACB' : '#4169E1';
  const gridStroke = isLight ? 'rgba(16, 24, 39, 0.08)' : 'rgba(191, 198, 208, 0.06)';
  const labelBg = isLight ? 'rgba(255, 255, 255, 0.94)' : 'rgba(8, 13, 25, 0.90)';
  const labelStroke = isLight ? 'rgba(16, 24, 39, 0.22)' : 'rgba(191, 198, 208, 0.24)';
  const labelText = isLight ? '#101827' : '#F4F2ED';

  return (
    <div className="relative w-full max-w-[1440px] mx-auto border border-[var(--color-border-strong)] bg-[var(--color-surface)] p-6 sm:p-8 overflow-hidden ultra-ui">
      {/* Top Header */}
      <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[var(--color-border)] pb-5">
        <div className="flex items-center gap-3.5">
          <div className="p-2.5 bg-[var(--color-accent-soft)] border border-[var(--color-border)] text-[var(--color-accent)]">
            <Globe className="h-5 w-5" />
          </div>
          <div className="space-y-0.5">
            <h3 className="text-lg font-bold text-[var(--color-text-primary)] tracking-tight ultra-display">
              Global Relay Architecture
            </h3>
            <p className="text-[11px] text-[var(--color-text-secondary)] ultra-meta tracking-[0.14em] uppercase">
              Geographic Reference Coordinates &bull; Interactive Map
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 ultra-meta text-[10px] uppercase tracking-[0.18em]">
          <span className="flex items-center gap-2 px-3 py-1.5 border border-[var(--color-border)] bg-[var(--color-bg-secondary)] text-[var(--color-text-primary)]">
            <span className="h-1.5 w-1.5 bg-[var(--color-accent)]" />
            <span>6 Reference Regions</span>
          </span>
        </div>
      </div>

      {/* Main Interactive Stage: Real World Map + Node Selector List */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start mt-6">
        {/* Left: Genuine Real World Map Vector */}
        <div className="lg:col-span-7 flex flex-col space-y-3">
          <div className="relative border border-[var(--color-border)] bg-[var(--color-bg-secondary)] p-3 sm:p-4 overflow-hidden">
            {/* Coordinate Grid / Graticule Lines */}
            <div className="absolute inset-0 pointer-events-none">
              <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <pattern id="world-grid" width="40" height="40" patternUnits="userSpaceOnUse">
                    <path d="M 40 0 L 0 0 0 40" fill="none" stroke={gridStroke} strokeWidth="0.6" />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#world-grid)" />
              </svg>
            </div>

            {/* The SVG Real World Map */}
            <svg
              viewBox="30.767 241.591 784.077 458.627"
              className="w-full h-auto select-none relative z-10"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Actual Continents & Country Outlines */}
              <g style={{ opacity: isLight ? 0.58 : 0.92, filter: isLight ? 'invert(0.82) hue-rotate(180deg)' : 'none' }}>
                <WorldMapPaths selectedId={selectedNode.name} />
              </g>

              {/* Equator & Meridians */}
              <line x1="30" y1="470" x2="814" y2="470" stroke={gridStroke} strokeDasharray="3 4" strokeWidth="0.9" />
              <line x1="422" y1="241" x2="422" y2="700" stroke={gridStroke} strokeDasharray="3 4" strokeWidth="0.9" />

              {/* Bezier Arcs from UDAIPUR [HQ] */}
              <g className="transmission-arcs">
                {NODES.filter((n) => n.name !== hq.name).map((node) => {
                  const isSelected = selectedNode.name === node.name;
                  const dx = node.mapX - hq.mapX;
                  const midX = (hq.mapX + node.mapX) / 2;
                  const lift = Math.min(60, Math.max(25, Math.abs(dx) * 0.15));
                  const midY = (hq.mapY + node.mapY) / 2 - lift;
                  const pathD = `M ${hq.mapX} ${hq.mapY} Q ${midX} ${midY} ${node.mapX} ${node.mapY}`;

                  return (
                    <g key={node.name}>
                      <path
                        d={pathD}
                        fill="none"
                        stroke={accentHex}
                        strokeOpacity={isSelected ? 0.85 : 0.28}
                        strokeWidth={isSelected ? 2 : 1}
                        strokeDasharray={isSelected ? undefined : '4 5'}
                      />
                      {isSelected && (
                        <circle r={3} fill={accentHex}>
                          <animateMotion dur="2.2s" repeatCount="indefinite" path={pathD} />
                        </circle>
                      )}
                    </g>
                  );
                })}
              </g>

              {/* Geographic Nodes */}
              {NODES.map((node) => {
                const isHQ = node.status === 'PRIMARY';
                const isSelected = selectedNode.name === node.name;

                return (
                  <g
                    key={node.name}
                    className="cursor-pointer group"
                    onClick={() => setSelectedNode(node)}
                  >
                    {(isHQ || isSelected) && (
                      <circle
                        cx={node.mapX}
                        cy={node.mapY}
                        r="14"
                        fill="none"
                        stroke={accentHex}
                        strokeOpacity="0.45"
                        strokeWidth="1"
                      />
                    )}

                    <circle
                      cx={node.mapX}
                      cy={node.mapY}
                      r={isHQ ? 5.5 : isSelected ? 4.5 : 3.2}
                      fill={isHQ || isSelected ? accentHex : isLight ? '#4E5968' : '#BFC6D0'}
                      stroke={isLight ? '#FFFFFF' : '#080D19'}
                      strokeWidth="1.2"
                    />

                    {/* On-Map City Label */}
                    <g transform={`translate(${node.mapX + (node.name === 'TOKYO' ? -42 : 8)}, ${node.mapY + (node.name === 'SINGAPORE' ? 12 : node.name === 'LONDON' ? -8 : -5)})`}>
                      <rect
                        x="-3"
                        y="-8"
                        width={node.name.length * 5.8 + 6}
                        height="12"
                        rx="1"
                        fill={labelBg}
                        stroke={isSelected ? accentHex : labelStroke}
                        strokeWidth="0.6"
                      />
                      <text
                        x="0"
                        y="1"
                        fontSize="7.5"
                        fontFamily="var(--font-ibm-mono), monospace"
                        fontWeight={isSelected ? 'bold' : 'normal'}
                        fill={isSelected ? accentHex : labelText}
                        letterSpacing="0.05em"
                      >
                        {node.name}
                      </text>
                    </g>
                  </g>
                );
              })}
            </svg>

            {/* Bottom Map Status Bar */}
            <div className="mt-2 pt-2.5 border-t border-[var(--color-border)] flex flex-wrap items-center justify-between gap-2 text-[10px] ultra-meta text-[var(--color-text-secondary)]">
              <div className="flex items-center gap-2">
                <span className="text-[var(--color-accent)] font-bold">&bull; FOCUSED:</span>
                <span className="text-[var(--color-text-primary)] font-semibold">{selectedNode.name}</span>
                <span className="text-[var(--color-text-muted)]">[{selectedNode.region}]</span>
              </div>
              <div className="text-[var(--color-text-muted)]">
                <span>COORD: {selectedNode.lat.toFixed(2)}°N, {selectedNode.lng.toFixed(2)}°E</span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 px-1 text-[10px] ultra-meta text-[var(--color-text-muted)] uppercase tracking-[0.14em]">
            <span>Projection: Equirectangular</span>
            <span>HQ Anchor: Udaipur, India</span>
          </div>
        </div>

        {/* Right: Node Reference List */}
        <div className="lg:col-span-5 space-y-2">
          <div className="text-[10px] ultra-meta uppercase tracking-[0.2em] text-[var(--color-accent)] font-semibold mb-2 flex items-center justify-between">
            <span className="flex items-center gap-1.5">
              <Radio className="h-3.5 w-3.5" />
              <span>Geographic Regions</span>
            </span>
            <span className="text-[var(--color-text-muted)]">Click to inspect</span>
          </div>

          {NODES.map((n) => {
            const isSelected = selectedNode.name === n.name;
            const isHQ = n.status === 'PRIMARY';

            return (
              <button
                key={n.name}
                type="button"
                onClick={() => setSelectedNode(n)}
                className={`w-full text-left p-3.5 border transition-colors duration-200 cursor-pointer ${
                  isSelected
                    ? 'bg-[var(--color-accent-soft)] border-[var(--color-accent)]'
                    : 'bg-[var(--color-bg-secondary)] border-[var(--color-border)] hover:border-[var(--color-border-strong)]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span
                      className={`w-1.5 h-1.5 ${
                        isSelected || isHQ ? 'bg-[var(--color-accent)]' : 'bg-[var(--color-text-muted)]'
                      }`}
                    />
                    <span className="ultra-meta text-xs font-bold tracking-wide text-[var(--color-text-primary)]">
                      {n.name}
                    </span>
                  </div>

                  <span className="text-[9px] ultra-meta px-2 py-0.5 border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text-secondary)] uppercase tracking-[0.14em]">
                    {n.code}
                  </span>
                </div>

                <div className="flex items-center justify-between mt-1.5 text-[10px] ultra-meta text-[var(--color-text-secondary)]">
                  <span>{n.region}</span>
                  <span className="text-[var(--color-accent)] font-semibold">
                    {n.lat.toFixed(1)}°, {n.lng.toFixed(1)}°
                  </span>
                </div>

                <div className="mt-1.5 pt-1.5 border-t border-[var(--color-border)] flex items-center justify-between text-[10px] text-[var(--color-text-muted)]">
                  <span className="truncate">{n.role}</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
