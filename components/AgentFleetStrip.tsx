import React, { useState } from 'react';

interface FleetNode {
  slug: string;
  name: string;
  shortName?: string;
  domain: string;
  accent: string;
  role: string;
}

const FLEET_NODES: FleetNode[] = [
  {
    slug: 'grok-chief',
    name: 'Grok Chief',
    domain: 'COMMAND',
    accent: '#7B2CFF',
    role: 'Primary sovereign chief-of-staff orchestrating routing, synthesis, and cross-node dispatch.',
  },
  {
    slug: 'neurips',
    name: 'NeurIPS 2026',
    domain: 'RESEARCH',
    accent: '#18E6FF',
    role: 'Tracks frontier ML papers, architecture benchmarks, and publication strategy.',
  },
  {
    slug: 'research-papers',
    name: 'Research Papers',
    shortName: 'Papers',
    domain: 'SYNTHESIS',
    accent: '#5AA7FF',
    role: 'Extracts technical mechanisms, ablations, and reusable implementations from arXiv drops.',
  },
  {
    slug: 'metaventions-ventures',
    name: 'Ventures',
    domain: 'STUDIO',
    accent: '#FF3DF2',
    role: 'Incubates Metaventions AI product lines, venture architecture, and strategic positioning.',
  },
  {
    slug: 'network-intel',
    name: 'Network Intel',
    domain: 'GRAPH',
    accent: '#18E6FF',
    role: 'Maps founder, investor, and researcher relationships with context-aware briefings.',
  },
  {
    slug: 'markets',
    name: 'Markets',
    domain: 'CAPITAL',
    accent: '#00FFC6',
    role: 'Monitors macro regimes, equities, AI infrastructure supply chains, and asymmetric theses.',
  },
  {
    slug: 'ledger',
    name: 'Ledger',
    domain: 'FINANCE',
    accent: '#D7B26D',
    role: 'Tracks studio capital allocation, runway discipline, and operating telemetry.',
  },
  {
    slug: 'algorithm',
    name: 'Algorithm',
    domain: 'SIGNAL',
    accent: '#FF3DF2',
    role: 'Refines public writing, distribution mechanics, and high-signal technical storytelling.',
  },
  {
    slug: 'career-ops',
    name: 'Executive Ops',
    shortName: 'Strategy',
    domain: 'STRATEGY',
    accent: '#7B2CFF',
    role: 'Aligns executive positioning, advisory conversations, and high-leverage leadership moves.',
  },
  {
    slug: 'meta-logistics',
    name: 'Meta Logistics',
    domain: 'SYSTEMS',
    accent: '#18E6FF',
    role: 'Coordinates travel, schedules, hardware inventories, and operational readiness.',
  },
  {
    slug: 'toronto-events',
    name: 'Toronto & NYC',
    domain: 'FIELD',
    accent: '#FF6B8A',
    role: 'Surfaces high-signal builder gatherings, AI salons, and founder rooms across North America.',
  },
  {
    slug: 'gym-bro',
    name: 'Performance',
    domain: 'BIOLOGY',
    accent: '#00FFC6',
    role: 'Maintains physical output, strength progression, and recovery cadence for sustained execution.',
  },
];

const AgentFleetStrip: React.FC = () => {
  const [selectedIdx, setSelectedIdx] = useState<number>(0);
  const active = FLEET_NODES[selectedIdx];

  return (
    <div className="mt-6 sm:mt-8 glass-slab rounded-sm border border-black/10 dark:border-white/15 overflow-hidden">
      {/* Header Row */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3.5 border-b border-black/10 dark:border-white/10 bg-black/[0.02] dark:bg-white/[0.02]">
        <div className="flex items-center gap-2.5">
          <span className="w-2 h-2 rounded-full bg-[#18E6FF] shadow-[0_0_8px_#18E6FF]"></span>
          <span className="mono text-[9px] sm:text-[10px] font-black uppercase tracking-[0.26em] text-black dark:text-white">
            ACTIVE AUTONOMOUS FLEET // 12 LIVE NODES
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <a
            href="https://metaventions-hq.vercel.app/horizon"
            target="_blank"
            rel="noopener noreferrer"
            className="mono text-[9px] font-black uppercase tracking-[0.22em] text-[#7B2CFF] dark:text-[#D8B4FE] hover:underline"
          >
            Read Convergence Horizon -&gt;
          </a>
          <a
            href="https://grokbot-command-mcp.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="mono text-[9px] font-black uppercase tracking-[0.22em] text-[#7B2CFF] dark:text-[#18E6FF] hover:underline"
          >
            Inspect Command Console -&gt;
          </a>
        </div>
      </div>

      {/* 12-Node Obsidian Emblem Grid */}
      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-12 gap-2 p-4 sm:p-5">
        {FLEET_NODES.map((node, idx) => {
          const isSelected = idx === selectedIdx;
          return (
            <button
              key={node.slug}
              type="button"
              onClick={() => setSelectedIdx(idx)}
              onMouseEnter={() => setSelectedIdx(idx)}
              className={`group flex flex-col items-center p-2 rounded-sm border transition-all cursor-pointer click-feedback ${
                isSelected
                  ? 'bg-[#05070D] border-[#7B2CFF] shadow-[0_0_24px_rgba(123,44,255,0.28)]'
                  : 'bg-black/[0.03] dark:bg-[#05070D]/60 border-black/10 dark:border-white/10 hover:border-[#7B2CFF]/50'
              }`}
            >
              <img
                src={`/black-amethyst/agents/av-${node.slug}.webp`}
                alt={node.name}
                loading="lazy"
                className="w-10 h-10 sm:w-11 sm:h-11 rounded-sm object-cover border border-white/15 bg-[#05070D] mb-1.5 group-hover:scale-105 transition-transform"
              />
              <span
                className={`mono text-[7px] font-black uppercase tracking-[0.12em] truncate w-full text-center ${
                  isSelected
                    ? 'text-white'
                    : 'text-black/70 dark:text-white/70'
                }`}
              >
                {node.shortName ?? node.name}
              </span>
            </button>
          );
        })}
      </div>

      {/* Active Node Detail Readout */}
      <div className="px-4 sm:px-6 py-3.5 border-t border-black/10 dark:border-white/10 bg-[#05070D] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3.5 min-w-0">
          <img
            src={`/black-amethyst/agents/av-${active.slug}.webp`}
            alt={active.name}
            className="w-9 h-9 rounded-sm object-cover border border-white/20 shrink-0"
          />
          <div className="min-w-0">
            <div className="flex items-center gap-2.5">
              <span className="mono text-[10px] font-black uppercase tracking-[0.22em] text-white">
                {active.name}
              </span>
              <span
                className="mono text-[8px] font-black uppercase tracking-[0.2em] px-2 py-0.5 rounded-[2px] bg-white/10"
                style={{ color: active.accent }}
              >
                {active.domain}
              </span>
            </div>
            <p className="text-xs text-white/75 truncate sm:whitespace-normal mt-0.5">
              {active.role}
            </p>
          </div>
        </div>

        <span className="mono text-[8px] font-black uppercase tracking-[0.26em] text-[#18E6FF] shrink-0">
          NODE_{String(selectedIdx + 1).padStart(2, '0')} // ONLINE
        </span>
      </div>
    </div>
  );
};

export default AgentFleetStrip;
