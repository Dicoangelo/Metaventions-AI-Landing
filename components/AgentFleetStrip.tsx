import React, { useState } from 'react';

interface FleetNode {
  id: string;
  assetSlug: string;
  name: string;
  domain: string;
  accent: string;
  role: string;
}

const FLEET_NODES: FleetNode[] = [
  {
    id: 'conductor',
    assetSlug: 'grok-chief',
    name: 'Conductor',
    domain: 'ORCHESTRATION',
    accent: '#7B2CFF',
    role: 'Primary sovereign orchestrator handling intent routing, cross-node dispatch, and human approval gates.',
  },
  {
    id: 'flow',
    assetSlug: 'meta-logistics',
    name: 'Flow',
    domain: 'CONSTRAINTS',
    accent: '#18E6FF',
    role: 'Diagnoses system bottlenecks, queue dynamics, and throughput constraints across multi-agent pipelines.',
  },
  {
    id: 'kernel',
    assetSlug: 'algorithm',
    name: 'Kernel',
    domain: 'SYSTEMS',
    accent: '#FF3DF2',
    role: 'First-principles simplification, workflow compression, and deterministic execution contracts.',
  },
  {
    id: 'synthesis',
    assetSlug: 'research-papers',
    name: 'Synthesis',
    domain: 'RESEARCH',
    accent: '#5AA7FF',
    role: 'Translates frontier papers, formal verifiers, and empirical ablations into production architecture.',
  },
  {
    id: 'frontier',
    assetSlug: 'neurips',
    name: 'Frontier',
    domain: 'BENCHMARKS',
    accent: '#18E6FF',
    role: 'Tracks frontier ML evaluations, multi-agent failure taxonomies, and verification standards.',
  },
  {
    id: 'ventures',
    assetSlug: 'metaventions-ventures',
    name: 'Ventures',
    domain: 'STUDIO',
    accent: '#FF3DF2',
    role: 'Incubates Metaventions AI product lines, enterprise convergence audits, and partner deployments.',
  },
  {
    id: 'macro',
    assetSlug: 'markets',
    name: 'Macro',
    domain: 'INFRASTRUCTURE',
    accent: '#00FFC6',
    role: 'Monitors AI compute supply chains across silicon, memory, power, optics, and capital regimes.',
  },
  {
    id: 'graph',
    assetSlug: 'network-intel',
    name: 'Graph',
    domain: 'PARTNERSHIPS',
    accent: '#D7B26D',
    role: 'Maps founder, researcher, and enterprise partner relationships with live context briefings.',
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
            METAVENTIONS AUTONOMOUS FLEET // 8 CORE NODES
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
            href="https://metaventions-hq.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="mono text-[9px] font-black uppercase tracking-[0.22em] text-[#7B2CFF] dark:text-[#18E6FF] hover:underline"
          >
            Open Conductor HQ -&gt;
          </a>
        </div>
      </div>

      {/* 8-Node Obsidian Emblem Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2.5 p-4 sm:p-5">
        {FLEET_NODES.map((node, idx) => {
          const isSelected = idx === selectedIdx;
          return (
            <button
              key={node.id}
              type="button"
              onClick={() => setSelectedIdx(idx)}
              onMouseEnter={() => setSelectedIdx(idx)}
              className={`group flex flex-col items-center p-2.5 rounded-sm border transition-all cursor-pointer click-feedback ${
                isSelected
                  ? 'bg-[#05070D] border-[#7B2CFF] shadow-[0_0_24px_rgba(123,44,255,0.28)]'
                  : 'bg-black/[0.03] dark:bg-[#05070D]/60 border-black/10 dark:border-white/10 hover:border-[#7B2CFF]/50'
              }`}
            >
              <img
                src={`/black-amethyst/agents/av-${node.assetSlug}.webp`}
                alt={node.name}
                loading="lazy"
                className="w-11 h-11 rounded-sm object-cover border border-white/15 bg-[#05070D] mb-2 group-hover:scale-105 transition-transform"
              />
              <span
                className={`mono text-[8px] font-black uppercase tracking-[0.14em] truncate w-full text-center ${
                  isSelected
                    ? 'text-white'
                    : 'text-black/75 dark:text-white/75'
                }`}
              >
                {node.name}
              </span>
            </button>
          );
        })}
      </div>

      {/* Active Node Detail Readout */}
      <div className="px-4 sm:px-6 py-3.5 border-t border-black/10 dark:border-white/10 bg-[#05070D] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3.5 min-w-0">
          <img
            src={`/black-amethyst/agents/av-${active.assetSlug}.webp`}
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
