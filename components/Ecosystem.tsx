import React, { useEffect, useRef, useState } from 'react';
import type { ProtocolId } from './ProductModal';
import Reveal from './Reveal';

interface EcosystemProps {
  onOpenProduct?: (protocolId?: ProtocolId) => void;
}

type PillarIconId = 'orchestrator' | 'immune' | 'horizon';

interface PillarCard {
  id: ProtocolId;
  icon: PillarIconId;
  layer: string;
  title: string;
  text: string;
  specs: string[];
  accentVar: string;
  poster: string;
  motion: string;
  liveLabel: string;
  liveHref: string;
}

const PILLARS: PillarCard[] = [
  {
    id: 'S-01',
    icon: 'orchestrator',
    layer: 'CONTROL PLANE',
    title: 'Convergence Conductor & 8-Node Orchestrator',
    text: 'Deterministic DAG contracts, hot-swappable cartridges, and blast-radius gating that turn autonomous agent workflows into auditable execution pipelines.',
    specs: ['8 Core Nodes', 'DAG Contracts', 'Blast-Radius Gates'],
    accentVar: 'var(--accent-amethyst)',
    poster: '/black-amethyst/eco-structura.webp',
    motion: '/black-amethyst/eco-structura.mp4',
    liveLabel: 'Orchestrator',
    liveHref: 'https://hq.metaventionsai.com/orchestrator',
  },
  {
    id: 'S-02',
    icon: 'immune',
    layer: 'IMMUNE VERIFICATION',
    title: 'Metaventions BoundaryCore & Telemetry',
    text: 'Multi-objective harness evolution, BoundaryCore v0.8.1 spectral & interface-drift gates, mlock-lease v0.3.1 offset-0 memory locking, SIGTHRASH v2 loop gating, Mind-Virus quarantine, Colosseum blind-judge auditing, and Hurst + MAST circuit breakers.',
    specs: ['BoundaryCore v0.8.1', 'mlock-lease v0.3.1', 'SIGTHRASH v2'],
    accentVar: 'var(--accent-cyan)',
    poster: '/black-amethyst/eco-weaver.webp',
    motion: '/black-amethyst/eco-weaver.mp4',
    liveLabel: 'HQ Control Plane',
    liveHref: 'https://hq.metaventionsai.com/',
  },
  {
    id: 'S-03',
    icon: 'horizon',
    layer: 'FRONTIER INTELLIGENCE',
    title: 'The Convergence Horizon & ResearchGravity',
    text: 'A 13-feed SHA-256 signal radar, 365-day local research lineage, and daily constraint-architecture dispatches tracking where intelligence bottlenecks snap next.',
    specs: ['13-Feed Radar', '365-Day Lineage', 'Daily Dispatches'],
    accentVar: 'var(--accent-teal)',
    poster: '/black-amethyst/eco-labs.webp',
    motion: '/black-amethyst/eco-labs.mp4',
    liveLabel: 'Horizon',
    liveHref: 'https://horizon.metaventionsai.com/',
  },
];

interface OpenSurfaceCard {
  id: string;
  kicker: string;
  title: string;
  description: string;
  specs: string[];
  accentVar: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLinks?: { label: string; href: string }[];
}

const OPEN_SURFACES: OpenSurfaceCard[] = [
  {
    id: 'harness-index',
    kicker: 'OPEN INDEX // v0.3.1 · ED25519',
    title: 'Harness Index',
    description:
      'Model-7 Frontier Agent Harness Index and Ed25519-Signed Lite-Graph spanning 78 primary-source specs, 414 typed edges, and 89/89 live-verified citations, served with 14 Remote /mcp tools and Scalar /docs/.',
    specs: ['78 Primary Specs', '414 Typed Edges', '14 MCP Tools', 'Zenodo DOI'],
    accentVar: 'var(--accent-cyan)',
    primaryLabel: 'Open Index',
    primaryHref: 'https://index.metaventionsai.com/',
    secondaryLinks: [
      { label: '/mcp', href: 'https://index.metaventionsai.com/mcp' },
      { label: '/docs/', href: 'https://index.metaventionsai.com/docs/' },
      { label: 'DOI', href: 'https://doi.org/10.5281/zenodo.25546563' },
    ],
  },
  {
    id: 'browser-auditor',
    kicker: 'CLIENT-SIDE // ZERO UPLOAD',
    title: 'Zero-Upload Browser Auditor',
    description:
      '100% client-side SIGTHRASH v2 and KEEL trace auditor enforced under CSP: connect-src \'none\', verifying agent traces locally with zero network egress.',
    specs: ['SIGTHRASH v2', 'KEEL Auditor', "CSP: connect-src 'none'"],
    accentVar: 'var(--accent-amethyst)',
    primaryLabel: 'Launch Auditor',
    primaryHref: 'https://hq.metaventionsai.com/audit',
  },
  {
    id: 'frontier-alpha',
    kicker: 'BOUNDARYCORE // v2.1.0',
    title: 'Frontier Alpha',
    description:
      'Institutional-grade cognitive factor intelligence v2.1.0 (76 factors, IRMV allocator, Martingale-CEGAR SupFDR) paired with BoundaryCore v0.8.1 Spectral Contagion Radar and Ed25519 forensic seals.',
    specs: ['v2.1.0', '76 Factors', 'BoundaryCore v0.8.1', 'Ed25519 Seals'],
    accentVar: 'var(--accent-teal)',
    primaryLabel: 'Open Boundary',
    primaryHref: 'https://frontier-alpha.metaventionsai.com/boundary',
  },
];

const Ecosystem: React.FC<EcosystemProps> = ({ onOpenProduct }) => {
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [failedAnimatedIcons, setFailedAnimatedIcons] = useState<Record<string, boolean>>({});
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (event: MediaQueryListEvent) => setPrefersReducedMotion(event.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  const handleCardEnter = (idx: number) => {
    setHoveredIdx(idx);
    const vid = videoRefs.current[idx];
    if (vid && !prefersReducedMotion) {
      vid.play().catch(() => {});
    }
  };

  const handleCardLeave = (idx: number) => {
    setHoveredIdx((prev) => (prev === idx ? null : prev));
    const vid = videoRefs.current[idx];
    if (vid) {
      vid.pause();
    }
  };

  return (
    <section id="ecosystem" className="section-shell relative">
      {/* Section Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-14 pb-8 border-b border-[var(--border-hairline)]">
        <div className="max-w-2xl">
          <div className="arch-kicker mb-4">
            <span className="arch-dash" aria-hidden="true" />
            <span>04 // SOVEREIGN ARCHITECTURE</span>
          </div>
          <h2 className="text-3xl sm:text-5xl lg:text-[54px] font-black leading-[1.02] tracking-[-0.035em] text-[var(--ink-primary)] mb-3">
            Three pillars. One{' '}
            <span className="font-editorial italic font-normal sovereign-spectrum text-[1.08em]">
              sovereign stack.
            </span>
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-[var(--ink-secondary)]">
            Execution, immune verification, and live frontier intelligence run as modular layers
            joined by deterministic contracts and offline-verifiable SHA-256 receipts.
          </p>
        </div>

        <div className="plane-inset rounded-sm px-4 py-3 border-l-2 border-l-[var(--accent-teal)] mono metric-tabular text-[10px] tracking-[0.15em] uppercase text-[var(--ink-muted)] lg:text-right leading-relaxed shrink-0">
          <div className="text-[var(--ink-primary)] font-bold">
            ARCHITECTURE: 03 INTERLOCKING LAYERS
          </div>
          <div className="text-[var(--accent-teal)] font-semibold">
            INTEGRITY: OFFLINE SHA-256 RECEIPTS
          </div>
        </div>
      </div>

      {/* 3-Pillar Architecture Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
        {PILLARS.map((card, idx) => {
          const isHovered = hoveredIdx === idx;
          const useAnimatedIcon =
            isHovered && !prefersReducedMotion && !failedAnimatedIcons[card.icon];
          const iconSrc = useAnimatedIcon
            ? `/black-amethyst/icons/animated/${card.icon}.webp`
            : `/black-amethyst/icons/${card.icon}.webp`;

          return (
            <Reveal key={card.id} delayMs={idx * 75} className="h-full">
              <article
                className="group h-full"
                onMouseEnter={() => handleCardEnter(idx)}
                onMouseLeave={() => handleCardLeave(idx)}
                onFocus={() => setHoveredIdx(idx)}
                onBlur={() => setHoveredIdx((prev) => (prev === idx ? null : prev))}
              >
                <div className="plane-card glass-slab-floating h-full rounded-sm flex flex-col transition-all duration-300 hover:-translate-y-1">
                {/* Local 16:9 Architectural Preview (Poster + Hover Motion Loop) */}
                <div className="relative aspect-[16/9] w-full bg-[#05070D] overflow-hidden border-b border-[var(--border-hairline)]">
                  <img
                    src={card.poster}
                    alt={card.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                  <video
                    ref={(el) => {
                      videoRefs.current[idx] = el;
                    }}
                    src={card.motion}
                    muted
                    loop
                    playsInline
                    preload="none"
                    className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
                      isHovered && !prefersReducedMotion ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#05070D]/82 via-[#05070D]/15 to-[#05070D]/35 pointer-events-none"
                  />

                  {/* Top Badges (Sharp 2px Plates + Machined Hairline Beam, Zero Dots) */}
                  <div className="absolute top-3.5 left-3.5 flex items-center gap-2 px-2.5 py-1 rounded-sm bg-[#05070D]/85 backdrop-blur-md border border-white/[0.15]">
                    <span
                      className="w-2.5 h-[2px] shrink-0"
                      style={{ backgroundColor: card.accentVar }}
                      aria-hidden="true"
                    />
                    <span className="mono metric-tabular text-[10px] font-bold text-[#F5F7FA] tracking-[0.18em]">
                      {card.id}
                    </span>
                  </div>

                  <div className="absolute top-3.5 right-3.5 px-2.5 py-1 rounded-sm bg-[#05070D]/80 backdrop-blur-md border border-white/[0.12]">
                    <span className="mono text-[9px] font-semibold text-[#CBD5E1] tracking-[0.16em] uppercase">
                      {card.layer}
                    </span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="relative p-6 sm:p-7 flex flex-col flex-grow">
                  {/* Left Prismatic Light-Catch Edge on Hover */}
                  <div
                    aria-hidden="true"
                    className="absolute left-0 top-6 bottom-6 w-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{
                      background:
                        'linear-gradient(180deg, var(--accent-cyan) 0%, var(--accent-amethyst) 100%)',
                    }}
                  />

                  {/* Sculpted Black Amethyst Icon Tile + Crisp Inter Heading */}
                  <div className="flex items-start gap-3.5 mb-3">
                    <div
                      className="amethyst-icon-tile rounded-sm overflow-hidden shrink-0 flex items-center justify-center mt-0.5"
                      style={{ width: 34, height: 34 }}
                    >
                      <img
                        src={iconSrc}
                        alt={`${card.title} architectural emblem`}
                        width={34}
                        height={34}
                        loading="lazy"
                        decoding="async"
                        onError={() => {
                          if (useAnimatedIcon) {
                            setFailedAnimatedIcons((prev) =>
                              prev[card.icon] ? prev : { ...prev, [card.icon]: true }
                            );
                          }
                        }}
                        className="amethyst-icon-img w-full h-full object-cover select-none"
                      />
                    </div>
                    <h3 className="text-[21px] sm:text-[23px] font-extrabold leading-[1.15] tracking-[-0.025em] text-[var(--ink-primary)] group-hover:text-[var(--accent-amethyst)] transition-colors">
                      {card.title}
                    </h3>
                  </div>

                  <p className="text-sm leading-relaxed text-[var(--ink-secondary)] mb-5">
                    {card.text}
                  </p>

                  {/* Tabular Spec Chips */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {card.specs.map((spec) => (
                      <span
                        key={spec}
                        className="plane-inset mono metric-tabular text-[10px] font-semibold tracking-[0.06em] px-2.5 py-1 rounded-sm text-[var(--ink-secondary)]"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>

                  {/* Dual Action Footer: Inspect Modal + Direct Live Surface */}
                  <div className="mt-auto pt-4 border-t border-[var(--border-hairline)] flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => onOpenProduct?.(card.id)}
                      className="mono text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--accent-amethyst)] hover:text-[var(--ink-primary)] transition-colors cursor-pointer py-1 click-feedback"
                    >
                      Inspect Specs
                    </button>

                    <a
                      href={card.liveHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 mono text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--ink-muted)] hover:text-[var(--accent-cyan)] transition-colors py-1"
                    >
                      <span>{card.liveLabel}</span>
                      <span aria-hidden="true">-&gt;</span>
                    </a>
                  </div>
                </div>
              </div>
              </article>
            </Reveal>
          );
        })}
      </div>

      {/* Open Index & Live Verifiers Strip */}
      <div className="mt-8 sm:mt-10 pt-8 border-t border-[var(--border-hairline)]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
          <div className="arch-kicker">
            <span className="arch-dash" aria-hidden="true" />
            <span>LIVE VERIFIERS &amp; OPEN INDEX</span>
          </div>
          <span className="mono text-[10px] font-semibold tracking-[0.14em] uppercase text-[var(--ink-muted)]">
            Zero-Dependency Verification · Canonical Domains
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
          {OPEN_SURFACES.map((surface, idx) => (
            <Reveal key={surface.id} delayMs={idx * 75} className="h-full">
              <article
                className="plane-card glass-slab-floating h-full relative rounded-sm p-5 sm:p-6 flex flex-col transition-all duration-300 hover:-translate-y-0.5"
              >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-0 right-0 h-[1.5px] opacity-85"
                style={{ backgroundColor: surface.accentVar }}
              />
              <div className="mono text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--ink-muted)] mb-2">
                {surface.kicker}
              </div>
              <h3 className="text-[19px] font-extrabold leading-[1.18] tracking-[-0.02em] text-[var(--ink-primary)] mb-2.5">
                {surface.title}
              </h3>
              <p className="text-[13px] leading-relaxed text-[var(--ink-secondary)] mb-4">
                {surface.description}
              </p>

              <div className="flex flex-wrap gap-1.5 mb-5">
                {surface.specs.map((spec) => (
                  <span
                    key={spec}
                    className="plane-inset mono metric-tabular text-[10px] font-semibold tracking-[0.05em] px-2 py-1 rounded-sm text-[var(--ink-secondary)]"
                  >
                    {spec}
                  </span>
                ))}
              </div>

              <div className="mt-auto pt-3.5 border-t border-[var(--border-hairline)] flex flex-wrap items-center justify-between gap-2.5">
                <a
                  href={surface.primaryHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 mono text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--ink-primary)] hover:text-[var(--accent-cyan)] transition-colors py-1"
                >
                  <span>{surface.primaryLabel}</span>
                  <span aria-hidden="true">-&gt;</span>
                </a>

                {surface.secondaryLinks && (
                  <div className="flex items-center gap-3">
                    {surface.secondaryLinks.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mono text-[10px] font-semibold tracking-[0.1em] text-[var(--ink-muted)] hover:text-[var(--accent-amethyst)] transition-colors py-1"
                      >
                        {link.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Ecosystem;
