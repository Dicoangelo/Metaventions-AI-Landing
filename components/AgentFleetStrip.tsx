import React, { useState } from 'react';

export type CoreNodeId =
  | 'frontier'
  | 'macro'
  | 'synthesis'
  | 'flow'
  | 'graph'
  | 'kernel'
  | 'ventures'
  | 'conductor';

interface CoreNodeSpec {
  id: CoreNodeId;
  slot: string;
  name: string;
  codename: string;
  lane: string;
  tagline: string;
  capabilities: string[];
  blastRadius: string;
  accentHex: string;
}

const CORE_NODES: CoreNodeSpec[] = [
  {
    id: 'frontier',
    slot: '01',
    name: 'Frontier',
    codename: 'LIVE_SIGNAL_RADAR',
    lane: 'Frontier Signal Discovery & Anomaly Detection',
    tagline:
      'Scans live multi-feed frontier signals, 72h convergence clusters, and unassigned bottleneck velocity.',
    capabilities: [
      '13-feed-radar-scan',
      'convergence-cluster-rank',
      'unassigned-signal-detection',
      'parallel-mode-filtering',
    ],
    blastRadius: 'READ_ONLY',
    accentHex: '#38BDF8',
  },
  {
    id: 'macro',
    slot: '02',
    name: 'Macro',
    codename: 'COMPUTE_REGIME_TELEMETRY',
    lane: 'Compute, Silicon & Multi-Cloud Regime Analysis',
    tagline:
      'Maps macro shifts across silicon, cloud sovereignty, model economics, and dual-cloud estate posture.',
    capabilities: [
      'compute-vs-governance-index',
      'feed-category-regime-map',
      'dual-cloud-estate-audit',
      'macro-thesis-synthesis',
    ],
    blastRadius: 'READ_ONLY',
    accentHex: '#10B981',
  },
  {
    id: 'synthesis',
    slot: '03',
    name: 'Synthesis',
    codename: 'RESEARCH_LINEAGE_ENGINE',
    lane: 'Research Lineage, arXiv Citations & Anti-Echo Synthesis',
    tagline:
      'Cross-references arXiv lineage, BM25 archive recall, and anti-echo novelty to compose next-issue blueprints.',
    capabilities: [
      'bm25-archive-synthesis',
      'arxiv-citation-extractor',
      'anti-echo-novelty-check',
      'next-issue-blueprint',
    ],
    blastRadius: 'READ_ONLY',
    accentHex: '#A855F7',
  },
  {
    id: 'flow',
    slot: '04',
    name: 'Flow',
    codename: 'TOC_CONSTRAINT_ENGINE',
    lane: 'Theory of Constraints & Hurst/MAST Queue Dynamics',
    tagline:
      'Diagnoses where system bottlenecks snap next and evaluates stream stability via Hurst exponent and MAST gates.',
    capabilities: [
      'toc-bottleneck-chain',
      'hurst-mast-telemetry-gate',
      'pressure-shift-forecast',
      'queue-saturation-audit',
    ],
    blastRadius: 'READ_ONLY',
    accentHex: '#38BDF8',
  },
  {
    id: 'graph',
    slot: '05',
    name: 'Graph',
    codename: 'CAUSAL_TOPOLOGY_ENGINE',
    lane: 'Entity, Constraint & Cross-Issue Knowledge Topology',
    tagline:
      'Builds live entity-constraint adjacency graphs, computes bridge centrality, and discovers under-explored whitespace.',
    capabilities: [
      'entity-cooccurrence-graph',
      'bridge-centrality-scoring',
      'cross-issue-similarity-matrix',
      'whitespace-pair-discovery',
    ],
    blastRadius: 'READ_ONLY',
    accentHex: '#D7B26D',
  },
  {
    id: 'kernel',
    slot: '06',
    name: 'Kernel',
    codename: 'IMMUNE_CONTRACT_GATE',
    lane: 'Deterministic Contracts, Immune Hazard Gates & Blast-Radius Proofs',
    tagline:
      'Compiles scope-fenced DAG contracts, audits Mind-Virus and Colosseum hazards, and verifies pinned SHA-256 proofs.',
    capabilities: [
      '5-stage-dag-contract',
      'darwin-immune-hazard-scan',
      'mind-virus-r0-detector',
      'scope-fence-enforcement',
    ],
    blastRadius: 'READ_ONLY',
    accentHex: '#A855F7',
  },
  {
    id: 'ventures',
    slot: '07',
    name: 'Ventures',
    codename: 'CONVERGENCE_AUDIT_PACKAGER',
    lane: 'Advisory Pipeline, Client-Owned Proof Bundles & Deliverable Packaging',
    tagline:
      'Verifies pinned proof bundles offline and packages executive Convergence Audit readouts with zero vendor lock-in.',
    capabilities: [
      'proof-bundle-sha256-audit',
      'benchmark-integrity-check',
      'advisory-readout-packager',
      'sovereign-handoff-checklist',
    ],
    blastRadius: 'READ_ONLY',
    accentHex: '#D7B26D',
  },
  {
    id: 'conductor',
    slot: '08',
    name: 'Conductor',
    codename: 'SOVEREIGN_META_ORCHESTRATOR',
    lane: 'Dialectical Reconciliation, Multi-Node Synthesis & Approval Gating',
    tagline:
      'Reconciles upstream node verdicts, resolves tension across signals and gates, and seals chained SHA-256 dossiers.',
    capabilities: [
      'multi-node-reconciliation',
      'verdict-gating',
      'chained-sha256-dossier',
      'markdown-export',
    ],
    blastRadius: 'READ_ONLY',
    accentHex: '#A855F7',
  },
];

interface NodeEmblemProps {
  id: CoreNodeId;
  size?: number;
  className?: string;
}

const NodeEmblem: React.FC<NodeEmblemProps> = ({ id, size = 26, className = '' }) => {
  const cyanStroke = 'stroke-[#0284C7] dark:stroke-[#38BDF8]';
  const cyanFill = 'fill-[#0284C7] dark:fill-[#38BDF8]';
  const wellFill = 'fill-[#F8F9FC] dark:fill-[#080912]';

  return (
    <svg
      viewBox="0 0 28 28"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {id === 'frontier' && (
        <>
          <circle cx="14" cy="14" r="10.2" strokeOpacity={0.28} />
          <path d="M14 3.8A10.2 10.2 0 0 1 24.2 14" />
          <path d="M14 7.6A6.4 6.4 0 0 1 20.4 14" strokeOpacity={0.72} />
          <line x1="14" y1="14" x2="21" y2="7" />
          <line x1="14" y1="14" x2="14" y2="24.2" strokeOpacity={0.28} />
          <line x1="3.8" y1="14" x2="14" y2="14" strokeOpacity={0.28} />
          <circle cx="14" cy="14" r="2" fill="currentColor" stroke="none" />
          <circle cx="19.6" cy="8.4" r="1.5" className={cyanFill} stroke="none" />
        </>
      )}

      {id === 'macro' && (
        <>
          <circle cx="14" cy="14" r="7.4" />
          <ellipse cx="14" cy="14" rx="3.3" ry="7.4" strokeOpacity={0.52} />
          <line x1="6.8" y1="14" x2="21.2" y2="14" strokeOpacity={0.32} />
          <ellipse
            cx="14"
            cy="14"
            rx="11.4"
            ry="4"
            transform="rotate(-24 14 14)"
            className={cyanStroke}
            strokeOpacity={0.9}
          />
          <circle cx="23.3" cy="9.9" r="1.5" className={cyanFill} stroke="none" />
          <circle cx="14" cy="6.6" r="1.2" fill="currentColor" stroke="none" />
        </>
      )}

      {id === 'synthesis' && (
        <>
          <polygon points="14,4 23.6,21.5 4.4,21.5" />
          <polygon
            points="14,10.2 18.6,18.5 9.4,18.5"
            className={cyanStroke}
            strokeOpacity={0.82}
          />
          <line x1="2.8" y1="11.4" x2="10.1" y2="14" strokeOpacity={0.65} />
          <line x1="25.2" y1="11.4" x2="17.9" y2="14" strokeOpacity={0.65} />
          <line x1="14" y1="21.5" x2="14" y2="25" strokeOpacity={0.5} />
          <circle cx="14" cy="15.3" r="1.5" fill="currentColor" stroke="none" />
        </>
      )}

      {id === 'flow' && (
        <>
          <line x1="6" y1="4.5" x2="6" y2="23.5" strokeOpacity={0.45} />
          <line x1="22" y1="4.5" x2="22" y2="23.5" strokeOpacity={0.45} />
          <path d="M3 10.4C7 10.4 9.2 6.8 14 6.8C18.8 6.8 21 10.4 25 10.4" />
          <path
            d="M3 17.6C7 17.6 9.2 21.2 14 21.2C18.8 21.2 21 17.6 25 17.6"
            className={cyanStroke}
          />
          <line x1="8.5" y1="14" x2="19.5" y2="14" strokeOpacity={0.72} />
          <circle cx="14" cy="14" r="1.9" fill="currentColor" stroke="none" />
        </>
      )}

      {id === 'graph' && (
        <>
          <line x1="14" y1="5.4" x2="5.8" y2="20.6" strokeOpacity={0.52} />
          <line x1="14" y1="5.4" x2="22.2" y2="20.6" strokeOpacity={0.52} />
          <line x1="5.8" y1="20.6" x2="22.2" y2="20.6" strokeOpacity={0.44} />
          <line x1="14" y1="5.4" x2="14" y2="15" className={cyanStroke} />
          <line x1="5.8" y1="20.6" x2="14" y2="15" className={cyanStroke} />
          <line x1="22.2" y1="20.6" x2="14" y2="15" className={cyanStroke} />
          <circle cx="14" cy="5.4" r="2.1" className={wellFill} />
          <circle cx="5.8" cy="20.6" r="2.1" className={wellFill} />
          <circle cx="22.2" cy="20.6" r="2.1" className={wellFill} />
          <circle cx="14" cy="15" r="2.3" fill="currentColor" stroke="none" />
        </>
      )}

      {id === 'kernel' && (
        <>
          <polygon points="14,3.2 23.2,8.4 23.2,19.2 14,24.8 4.8,19.2 4.8,8.4" />
          <polygon
            points="14,7.2 19.6,10.4 19.6,17.2 14,20.6 8.4,17.2 8.4,10.4"
            className={cyanStroke}
            strokeOpacity={0.78}
          />
          <circle cx="14" cy="12.5" r="2" fill="currentColor" stroke="none" />
          <line x1="14" y1="14.5" x2="14" y2="17.8" />
        </>
      )}

      {id === 'ventures' && (
        <>
          <polygon points="14,3.2 24.8,14 14,24.8 3.2,14" />
          <polygon points="14,7.8 20.2,14 14,20.2 7.8,14" className={cyanStroke} />
          <line x1="14" y1="3.2" x2="14" y2="7.8" strokeOpacity={0.55} />
          <line x1="24.8" y1="14" x2="20.2" y2="14" strokeOpacity={0.55} />
          <line x1="14" y1="24.8" x2="14" y2="20.2" strokeOpacity={0.55} />
          <line x1="3.2" y1="14" x2="7.8" y2="14" strokeOpacity={0.55} />
          <rect
            x="12.2"
            y="12.2"
            width="3.6"
            height="3.6"
            transform="rotate(45 14 14)"
            fill="currentColor"
            stroke="none"
          />
        </>
      )}

      {id === 'conductor' && (
        <>
          <line x1="14" y1="3" x2="14" y2="25" strokeOpacity={0.55} />
          <line x1="3" y1="14" x2="25" y2="14" strokeOpacity={0.55} />
          <line
            x1="6.3"
            y1="6.3"
            x2="21.7"
            y2="21.7"
            className={cyanStroke}
            strokeOpacity={0.78}
          />
          <line
            x1="21.7"
            y1="6.3"
            x2="6.3"
            y2="21.7"
            className={cyanStroke}
            strokeOpacity={0.78}
          />
          <polygon
            points="14,7.6 16.2,11.8 20.4,14 16.2,16.2 14,20.4 11.8,16.2 7.6,14 11.8,11.8"
            className={wellFill}
          />
          <circle cx="14" cy="14" r="2.2" fill="currentColor" stroke="none" />
        </>
      )}
    </svg>
  );
};

const AgentFleetStrip: React.FC = () => {
  const [selectedIdx, setSelectedIdx] = useState<number>(0);
  const active = CORE_NODES[selectedIdx];

  return (
    <div
      className="specular-card rounded-2xl"
      aria-label="Metaventions AI 8-Node Swappable Hardware Rack"
    >
      {/* Hardware Rack Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-5 sm:px-6 py-4 border-b border-[#0B0D16]/[0.08] dark:border-white/[0.08] bg-[#F8F9FC]/80 dark:bg-[#080912]/70">
        <div className="flex flex-wrap items-center gap-3">
          <span className="status-dot-live" aria-hidden="true" />
          <span className="mono metric-tabular text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0B0D16] dark:text-[#F5F7FA]">
            8-NODE SWAPPABLE CORE RACK
          </span>
          <span className="hidden sm:inline-flex items-center px-2.5 py-0.5 rounded-full border border-[#7B2CFF]/25 dark:border-[#A855F7]/30 bg-[#7B2CFF]/[0.06] dark:bg-[#A855F7]/10 mono text-[9px] font-medium uppercase tracking-[0.16em] text-[#7B2CFF] dark:text-[#D8B4FE]">
            HOT-SWAPPABLE CARTRIDGES
          </span>
        </div>

        <div className="flex items-center gap-4">
          <span className="hidden md:inline mono metric-tabular text-[10px] tracking-[0.14em] uppercase text-[#64748B] dark:text-[#94A3B8]">
            SELECT A CARTRIDGE TO INSPECT
          </span>
          <a
            href="https://hq.metaventionsai.com/orchestrator"
            target="_blank"
            rel="noopener noreferrer"
            className="mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#0284C7] dark:text-[#38BDF8] hover:text-[#7B2CFF] dark:hover:text-[#D8B4FE] transition-colors"
          >
            Open Full Studio -&gt;
          </a>
        </div>
      </div>

      {/* 8-Slot Optical Cartridge Rack */}
      <div className="relative p-4 sm:p-5 bg-white/60 dark:bg-[#0B0D16]/60">
        {/* Subtle horizontal optical bus trace on desktop */}
        <div
          aria-hidden="true"
          className="hidden lg:block pointer-events-none absolute left-10 right-10 top-1/2 -translate-y-1/2 h-px bg-gradient-to-r from-[#7B2CFF]/25 via-[#0284C7]/30 to-[#7B2CFF]/25 dark:from-[#A855F7]/30 dark:via-[#38BDF8]/35 dark:to-[#A855F7]/30"
        />

        <div className="relative z-10 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2.5">
          {CORE_NODES.map((node, idx) => {
            const isSelected = idx === selectedIdx;
            return (
              <button
                key={node.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelectedIdx(idx)}
                onMouseEnter={() => setSelectedIdx(idx)}
                onFocus={() => setSelectedIdx(idx)}
                className={`group relative flex flex-col items-center text-center px-2.5 py-3.5 rounded-xl border transition-all duration-200 cursor-pointer click-feedback focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7] ${
                  isSelected
                    ? 'bg-white dark:bg-[#111322] border-[#7B2CFF] dark:border-[#A855F7]/80 shadow-[0_8px_24px_rgba(123,44,255,0.14)] dark:shadow-[0_10px_28px_rgba(168,85,247,0.22)] -translate-y-0.5'
                    : 'bg-[#F8F9FC]/90 dark:bg-[#080912]/90 border-[#0B0D16]/[0.09] dark:border-white/[0.08] hover:border-[#7B2CFF]/45 dark:hover:border-[#A855F7]/45 hover:bg-white dark:hover:bg-[#101220]'
                }`}
              >
                {/* Top active optical filament */}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-3 top-0 h-[2px] rounded-full bg-gradient-to-r from-[#A855F7] to-[#38BDF8] transition-opacity duration-200 ${
                    isSelected ? 'opacity-100' : 'opacity-0 group-hover:opacity-45'
                  }`}
                />

                {/* Slot index + status LED */}
                <div className="w-full flex items-center justify-between mb-2.5 px-0.5">
                  <span
                    className={`mono metric-tabular text-[9px] font-semibold tracking-[0.12em] ${
                      isSelected
                        ? 'text-[#7B2CFF] dark:text-[#D8B4FE]'
                        : 'text-[#64748B] dark:text-[#94A3B8]'
                    }`}
                  >
                    {node.slot}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`w-1.5 h-1.5 rounded-full transition-all ${
                      isSelected
                        ? 'bg-[#10B981] shadow-[0_0_8px_rgba(16,185,129,0.9)]'
                        : 'bg-[#CBD5E1] dark:bg-white/20 group-hover:bg-[#A855F7]/70'
                    }`}
                  />
                </div>

                {/* Sculpted Geometric SVG Emblem Well */}
                <div
                  className={`w-11 h-11 rounded-lg flex items-center justify-center mb-2.5 border transition-all duration-200 ${
                    isSelected
                      ? 'bg-[#7B2CFF]/[0.08] dark:bg-[#A855F7]/[0.14] border-[#7B2CFF]/35 dark:border-[#A855F7]/45 text-[#7B2CFF] dark:text-[#D8B4FE] shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]'
                      : 'bg-white dark:bg-[#05060C] border-[#0B0D16]/[0.08] dark:border-white/[0.08] text-[#334155] dark:text-[#CBD5E1] group-hover:text-[#7B2CFF] dark:group-hover:text-[#D8B4FE]'
                  }`}
                >
                  <NodeEmblem id={node.id} size={24} />
                </div>

                {/* Node Name */}
                <span
                  className={`text-[12px] font-semibold tracking-tight truncate w-full ${
                    isSelected
                      ? 'text-[#0B0D16] dark:text-[#F5F7FA]'
                      : 'text-[#334155] dark:text-[#CBD5E1]'
                  }`}
                >
                  {node.name}
                </span>

                {/* Micro lane domain */}
                <span className="mono text-[8px] uppercase tracking-[0.12em] text-[#64748B] dark:text-[#94A3B8] truncate w-full mt-0.5">
                  {node.codename.split('_')[0]}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Recessed Active Cartridge Specification Strip */}
      <div className="px-5 sm:px-6 py-5 border-t border-[#0B0D16]/[0.08] dark:border-white/[0.08] bg-[#F1F3F9]/90 dark:bg-[#05060C]/92 shadow-[inset_0_1px_3px_rgba(0,0,0,0.06)] dark:shadow-[inset_0_1px_6px_rgba(0,0,0,0.55)]">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          {/* Identity, Lane & Deterministic Capabilities */}
          <div className="flex items-start gap-4 min-w-0 flex-1">
            <div className="w-12 h-12 rounded-xl shrink-0 flex items-center justify-center border border-[#7B2CFF]/30 dark:border-[#A855F7]/40 bg-white dark:bg-[#0B0D16] text-[#7B2CFF] dark:text-[#D8B4FE] shadow-sm">
              <NodeEmblem id={active.id} size={28} />
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <span className="font-editorial text-2xl leading-none font-normal text-[#0B0D16] dark:text-[#F5F7FA]">
                  {active.name}
                </span>
                <span className="mono metric-tabular text-[10px] font-semibold uppercase tracking-[0.16em] px-2 py-0.5 rounded-md border border-[#7B2CFF]/25 dark:border-[#A855F7]/30 bg-[#7B2CFF]/[0.07] dark:bg-[#A855F7]/12 text-[#7B2CFF] dark:text-[#D8B4FE]">
                  SLOT {active.slot} // {active.codename}
                </span>
                <span className="mono text-[9px] font-medium uppercase tracking-[0.14em] px-2 py-0.5 rounded-md border border-[#059669]/25 dark:border-[#10B981]/30 bg-[#059669]/[0.07] dark:bg-[#10B981]/10 text-[#059669] dark:text-[#10B981]">
                  {active.blastRadius}
                </span>
              </div>

              <div className="text-[13px] font-medium text-[#0284C7] dark:text-[#38BDF8] mb-1">
                {active.lane}
              </div>

              <p className="text-[13px] sm:text-[14px] text-[#334155] dark:text-[#CBD5E1] leading-relaxed max-w-3xl">
                {active.tagline}
              </p>

              {/* Deterministic Capability Chips */}
              <div className="flex flex-wrap items-center gap-1.5 mt-3">
                {active.capabilities.map((cap) => (
                  <span
                    key={cap}
                    className="mono text-[10px] tracking-[0.04em] px-2.5 py-1 rounded-md border border-[#0B0D16]/[0.09] dark:border-white/[0.09] bg-white/80 dark:bg-white/[0.03] text-[#334155] dark:text-[#CBD5E1]"
                  >
                    {cap}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Direct Execution Launchpad */}
          <div className="flex flex-row lg:flex-col items-center lg:items-end justify-between gap-3 pt-4 lg:pt-0 lg:pl-6 border-t lg:border-t-0 lg:border-l border-[#0B0D16]/[0.08] dark:border-white/[0.08] shrink-0">
            <div className="text-left lg:text-right">
              <div className="mono metric-tabular text-[10px] font-semibold uppercase tracking-[0.16em] text-[#059669] dark:text-[#10B981]">
                CHAINED SHA-256 READY
              </div>
              <div className="mono text-[10px] text-[#64748B] dark:text-[#94A3B8] mt-0.5">
                CARTRIDGE {active.slot} OF 08
              </div>
            </div>

            <a
              href="https://hq.metaventionsai.com/orchestrator"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary-amethyst inline-flex items-center gap-2 px-4 py-2.5 rounded-xl mono text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.14em] whitespace-nowrap click-feedback"
            >
              <span>Execute in Orchestrator</span>
              <span aria-hidden="true">-&gt;</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AgentFleetStrip;
