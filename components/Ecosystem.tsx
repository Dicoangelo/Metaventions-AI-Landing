import React, { useRef, useState } from 'react';
import type { ProtocolId } from './ProductModal';

interface EcosystemProps {
  onOpenProduct?: (protocolId?: ProtocolId) => void;
}

interface PillarCard {
  id: ProtocolId;
  layer: string;
  title: string;
  text: string;
  specs: string[];
  accentDot: string;
  poster: string;
  motion: string;
  liveLabel: string;
  liveHref: string;
}

const PILLARS: PillarCard[] = [
  {
    id: 'S-01',
    layer: 'CONTROL PLANE',
    title: 'Convergence Conductor & 8-Node Orchestrator',
    text: 'Deterministic DAG contracts, hot-swappable cartridges, and blast-radius gating that turn autonomous agent workflows into auditable execution pipelines.',
    specs: ['8 Core Nodes', 'DAG Contracts', 'Blast-Radius Gates'],
    accentDot: '#A855F7',
    poster: '/black-amethyst/eco-structura.webp',
    motion: '/black-amethyst/eco-structura.mp4',
    liveLabel: 'Orchestrator',
    liveHref: 'https://hq.metaventionsai.com/orchestrator',
  },
  {
    id: 'S-02',
    layer: 'IMMUNE VERIFICATION',
    title: 'Darwin-Immune Verification & Telemetry',
    text: 'Multi-objective harness evolution, Mind-Virus quarantine, Colosseum blind-judge auditing, and Hurst + MAST circuit breakers that verify work before execution.',
    specs: ['5/5 Red-Team', 'Mind-Virus Gate', 'Hurst + MAST'],
    accentDot: '#38BDF8',
    poster: '/black-amethyst/eco-weaver.webp',
    motion: '/black-amethyst/eco-weaver.mp4',
    liveLabel: 'HQ Control Plane',
    liveHref: 'https://hq.metaventionsai.com/',
  },
  {
    id: 'S-03',
    layer: 'FRONTIER INTELLIGENCE',
    title: 'The Convergence Horizon & ResearchGravity',
    text: 'A 13-feed SHA-256 signal radar, 365-day local research lineage, and daily constraint-architecture dispatches tracking where intelligence bottlenecks snap next.',
    specs: ['13-Feed Radar', '365-Day Lineage', 'Daily Dispatches'],
    accentDot: '#10B981',
    poster: '/black-amethyst/eco-labs.webp',
    motion: '/black-amethyst/eco-labs.mp4',
    liveLabel: 'Horizon',
    liveHref: 'https://horizon.metaventionsai.com/',
  },
];

const Ecosystem: React.FC<EcosystemProps> = ({ onOpenProduct }) => {
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const handleCardEnter = (idx: number) => {
    setHoveredIdx(idx);
    const vid = videoRefs.current[idx];
    if (vid) {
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
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-14">
        <div className="max-w-2xl">
          <div className="eyebrow-mono mb-5">
            <span>04 // SOVEREIGN ARCHITECTURE</span>
          </div>
          <h2 className="font-editorial text-[clamp(36px,4.8vw,58px)] leading-[1.06] tracking-[-0.02em] text-[#0B0D16] dark:text-[#F5F7FA] mb-3">
            Three pillars. One{' '}
            <span className="italic text-[#7B2CFF] dark:text-[#D8B4FE]">sovereign stack.</span>
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-[#475569] dark:text-[#94A3B8]">
            Execution, immune verification, and live frontier intelligence run as modular layers
            joined by deterministic contracts and offline-verifiable SHA-256 receipts.
          </p>
        </div>

        <div className="surface-inset rounded-xl px-4 py-3 border border-[#0B0D16]/10 dark:border-white/[0.085] mono metric-tabular text-[10px] tracking-[0.15em] uppercase text-[#475569] dark:text-[#94A3B8] lg:text-right leading-relaxed shrink-0">
          <div>ARCHITECTURE: 03 INTERLOCKING LAYERS</div>
          <div className="text-[#059669] dark:text-[#10B981]">
            INTEGRITY: OFFLINE SHA-256 RECEIPTS
          </div>
        </div>
      </div>

      {/* 3-Pillar Architecture Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
        {PILLARS.map((card, idx) => (
          <article
            key={card.id}
            className="group"
            onMouseEnter={() => handleCardEnter(idx)}
            onMouseLeave={() => handleCardLeave(idx)}
          >
            <div className="specular-card h-full rounded-2xl flex flex-col hover:-translate-y-1">
              {/* Local 16:9 Architectural Preview (Poster + Hover Motion Loop) */}
              <div className="relative aspect-[16/9] w-full bg-[#050508] overflow-hidden border-b border-[#0B0D16]/10 dark:border-white/[0.085]">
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
                    hoveredIdx === idx ? 'opacity-100' : 'opacity-0'
                  }`}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#050508]/80 via-[#050508]/15 to-[#050508]/35 pointer-events-none"
                />

                {/* Top Badges */}
                <div className="absolute top-3.5 left-3.5 flex items-center gap-2 px-2.5 py-1 rounded-md bg-[#050508]/80 backdrop-blur-md border border-white/[0.14]">
                  <span
                    className="w-1.5 h-1.5 rounded-full shrink-0"
                    style={{
                      backgroundColor: card.accentDot,
                      boxShadow: `0 0 8px ${card.accentDot}`,
                    }}
                    aria-hidden="true"
                  />
                  <span className="mono metric-tabular text-[10px] font-semibold text-[#F5F7FA] tracking-[0.18em]">
                    {card.id}
                  </span>
                </div>

                <div className="absolute top-3.5 right-3.5 px-2.5 py-1 rounded-md bg-[#050508]/75 backdrop-blur-md border border-white/[0.1]">
                  <span className="mono text-[9px] font-medium text-[#CBD5E1] tracking-[0.16em] uppercase">
                    {card.layer}
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 sm:p-7 flex flex-col flex-grow">
                <h3 className="font-editorial text-[26px] sm:text-[28px] leading-[1.15] tracking-[-0.015em] text-[#0B0D16] dark:text-[#F5F7FA] mb-3 group-hover:text-[#7B2CFF] dark:group-hover:text-[#D8B4FE] transition-colors">
                  {card.title}
                </h3>

                <p className="text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8] mb-5">
                  {card.text}
                </p>

                {/* Tabular Spec Chips */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {card.specs.map((spec) => (
                    <span
                      key={spec}
                      className="surface-inset mono metric-tabular text-[10px] font-medium tracking-[0.06em] px-2.5 py-1 rounded-md text-[#334155] dark:text-[#CBD5E1]"
                    >
                      {spec}
                    </span>
                  ))}
                </div>

                {/* Dual Action Footer: Inspect Modal + Direct Live Surface */}
                <div className="mt-auto pt-4 border-t border-[#0B0D16]/10 dark:border-white/[0.085] flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => onOpenProduct?.(card.id)}
                    className="mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#7B2CFF] dark:text-[#D8B4FE] hover:text-[#0B0D16] dark:hover:text-[#F5F7FA] transition-colors cursor-pointer py-1 click-feedback"
                  >
                    Inspect Specs
                  </button>

                  <a
                    href={card.liveHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#334155] dark:text-[#94A3B8] hover:text-[#0284C7] dark:hover:text-[#38BDF8] transition-colors py-1"
                  >
                    <span>{card.liveLabel}</span>
                    <span aria-hidden="true">-&gt;</span>
                  </a>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Ecosystem;
