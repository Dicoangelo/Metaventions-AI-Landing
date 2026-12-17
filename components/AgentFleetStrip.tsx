import React, { useEffect, useState } from 'react';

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
  accentVar: string;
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
    accentVar: 'var(--accent-cyan)',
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
    accentVar: 'var(--accent-teal)',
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
    accentVar: 'var(--accent-amethyst)',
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
    accentVar: 'var(--accent-cyan)',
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
    accentVar: 'var(--accent-gold)',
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
    accentVar: 'var(--accent-amethyst)',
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
    accentVar: 'var(--accent-gold)',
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
    accentVar: 'var(--accent-magenta)',
  },
];

interface SculptedNodeIconProps {
  id: CoreNodeId;
  alt: string;
  size: number;
  animated: boolean;
  tileClassName?: string;
}

const SculptedNodeIcon: React.FC<SculptedNodeIconProps> = ({
  id,
  alt,
  size,
  animated,
  tileClassName = '',
}) => {
  const [fallbackIds, setFallbackIds] = useState<Record<string, boolean>>({});
  const useAnimated = animated && !fallbackIds[id];
  const src = useAnimated
    ? `/black-amethyst/icons/animated/${id}.webp`
    : `/black-amethyst/icons/${id}.webp`;

  return (
    <div
      className={`amethyst-icon-tile rounded-sm overflow-hidden shrink-0 flex items-center justify-center ${tileClassName}`}
      style={{ width: size, height: size }}
    >
      <img
        src={src}
        alt={alt}
        width={size}
        height={size}
        loading="lazy"
        decoding="async"
        onError={() => {
          if (useAnimated) {
            setFallbackIds((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
          }
        }}
        className="amethyst-icon-img w-full h-full object-cover select-none"
      />
    </div>
  );
};

const AgentFleetStrip: React.FC = () => {
  const [selectedIdx, setSelectedIdx] = useState<number>(0);
  const [iconMotionMode, setIconMotionMode] = useState<'live' | 'still'>(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    ) {
      return 'still';
    }
    return 'live';
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = (event: MediaQueryListEvent) => {
      if (event.matches) setIconMotionMode('still');
    };
    mq.addEventListener?.('change', handleChange);
    return () => mq.removeEventListener?.('change', handleChange);
  }, []);

  const active = CORE_NODES[selectedIdx];
  const isLiveIcons = iconMotionMode === 'live';

  return (
    <div
      className="plane-card glass-slab-floating rounded-sm"
      aria-label="Metaventions AI 8-Node Swappable Hardware Rack"
    >
      {/* Hardware Rack Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-5 sm:px-6 py-4 border-b border-[var(--border-hairline)] bg-[var(--plane-inset)]">
        <div className="flex flex-wrap items-center gap-3">
          <span className="arch-dash" aria-hidden="true" />
          <span className="mono metric-tabular text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--ink-primary)]">
            8-NODE SWAPPABLE CORE RACK
          </span>
          <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-sm border border-[var(--border-accent)] bg-[var(--plane)] mono text-[9px] font-semibold uppercase tracking-[0.16em] text-[var(--accent-amethyst)]">
            HOT-SWAPPABLE CARTRIDGES
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-3 sm:gap-4">
          {/* Sleek Sharp ICONS: LIVE / STILL Switch */}
          <div
            className="inline-flex items-center rounded-sm border border-[var(--border-hairline)] bg-[var(--plane)] p-0.5"
            role="group"
            aria-label="Core icon motion mode"
          >
            <span className="mono text-[9px] font-semibold uppercase tracking-[0.16em] text-[var(--ink-muted)] px-2 select-none">
              ICONS
            </span>
            <button
              type="button"
              aria-pressed={isLiveIcons}
              onClick={() => setIconMotionMode('live')}
              className={`mono text-[9px] font-bold uppercase tracking-[0.16em] px-2.5 py-1 rounded-sm transition-colors cursor-pointer ${
                isLiveIcons
                  ? 'bg-[var(--cta-bg)] text-[var(--cta-ink)]'
                  : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
              }`}
            >
              LIVE
            </button>
            <button
              type="button"
              aria-pressed={!isLiveIcons}
              onClick={() => setIconMotionMode('still')}
              className={`mono text-[9px] font-bold uppercase tracking-[0.16em] px-2.5 py-1 rounded-sm transition-colors cursor-pointer ${
                !isLiveIcons
                  ? 'bg-[var(--cta-bg)] text-[var(--cta-ink)]'
                  : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
              }`}
            >
              STILL
            </button>
          </div>

          <a
            href="https://hq.metaventionsai.com/orchestrator"
            target="_blank"
            rel="noopener noreferrer"
            className="mono text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--accent-cyan)] hover:text-[var(--accent-amethyst)] transition-colors"
          >
            Open Full Studio -&gt;
          </a>
        </div>
      </div>

      {/* 8-Slot Optical Cartridge Rack */}
      <div className="relative p-4 sm:p-5 bg-[var(--plane)]">
        {/* Crisp Horizontal Prismatic Optical Bus Trace on Desktop */}
        <div
          aria-hidden="true"
          className="hidden lg:block pointer-events-none absolute left-10 right-10 top-1/2 -translate-y-1/2 h-[1px]"
          style={{
            background:
              'linear-gradient(90deg, transparent 0%, var(--accent-cyan) 22%, var(--accent-amethyst) 50%, var(--accent-magenta) 78%, transparent 100%)',
            opacity: 0.32,
          }}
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
                className={`group relative flex flex-col items-center text-center px-2.5 py-3.5 rounded-sm border transition-all duration-200 cursor-pointer click-feedback focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-amethyst)] ${
                  isSelected
                    ? 'bg-[var(--plane-elevated)] border-[var(--border-accent)] -translate-y-0.5 shadow-sm'
                    : 'bg-[var(--plane-inset)] border-[var(--border-hairline)] hover:border-[var(--border-strong)] hover:bg-[var(--plane-elevated)]'
                }`}
              >
                {/* Top Prismatic Edge Beam */}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 top-0 h-[2px] transition-opacity duration-200 ${
                    isSelected ? 'opacity-100' : 'opacity-0 group-hover:opacity-55'
                  }`}
                  style={{
                    background:
                      'linear-gradient(90deg, var(--accent-cyan) 0%, var(--accent-amethyst) 65%, var(--accent-magenta) 100%)',
                  }}
                />

                {/* Tabular Slot Index + Sharp Machined Indicator Bar (Zero Dots) */}
                <div className="w-full flex items-center justify-between mb-2.5 px-0.5">
                  <span
                    className={`mono metric-tabular text-[9px] font-bold tracking-[0.14em] ${
                      isSelected ? 'text-[var(--accent-amethyst)]' : 'text-[var(--ink-muted)]'
                    }`}
                  >
                    {node.slot}
                  </span>
                  <span
                    aria-hidden="true"
                    className="h-[2px] transition-all duration-200"
                    style={{
                      width: isSelected ? '14px' : '8px',
                      backgroundColor: isSelected ? node.accentVar : 'var(--border-strong)',
                    }}
                  />
                </div>

                {/* 44x44 Sculpted Black Amethyst Icon Tile (Auto-Inverts in Light Mode) */}
                <SculptedNodeIcon
                  id={node.id}
                  alt={`${node.name} sculpted Black Amethyst node icon`}
                  size={44}
                  animated={isLiveIcons}
                  tileClassName={`mb-2.5 transition-transform duration-200 ${
                    isSelected
                      ? 'ring-1 ring-[var(--border-accent)] scale-[1.03]'
                      : 'group-hover:scale-[1.02]'
                  }`}
                />

                {/* Node Name */}
                <span
                  className={`text-[12px] font-bold tracking-tight truncate w-full ${
                    isSelected ? 'text-[var(--ink-primary)]' : 'text-[var(--ink-secondary)]'
                  }`}
                >
                  {node.name}
                </span>

                {/* Micro Lane Domain */}
                <span className="mono text-[8px] font-semibold uppercase tracking-[0.14em] text-[var(--ink-muted)] truncate w-full mt-0.5">
                  {node.codename.split('_')[0]}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Recessed Active Cartridge Specification Drawer */}
      <div className="relative px-5 sm:px-6 py-5 border-t border-[var(--border-hairline)] bg-[var(--plane-inset)]">
        {/* Crisp Left Prismatic Architectural Edge */}
        <div
          aria-hidden="true"
          className="absolute left-0 top-0 bottom-0 w-[2px]"
          style={{
            background:
              'linear-gradient(180deg, var(--accent-cyan) 0%, var(--accent-amethyst) 100%)',
          }}
        />

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 pl-1">
          {/* Identity, Lane & Deterministic Capabilities */}
          <div className="flex items-start gap-4 min-w-0 flex-1">
            <SculptedNodeIcon
              id={active.id}
              alt={`${active.name} active cartridge specification icon`}
              size={52}
              animated={isLiveIcons}
              tileClassName="ring-1 ring-[var(--border-accent)]"
            />

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2 mb-1.5">
                <span className="text-xl sm:text-2xl leading-none font-black tracking-[-0.03em] text-[var(--ink-primary)]">
                  {active.name}
                </span>
                <span className="mono metric-tabular text-[10px] font-bold uppercase tracking-[0.16em] px-2 py-0.5 rounded-sm border border-[var(--border-accent)] bg-[var(--plane)] text-[var(--accent-amethyst)]">
                  SLOT {active.slot} // {active.codename}
                </span>
                <span className="mono text-[9px] font-bold uppercase tracking-[0.14em] px-2 py-0.5 rounded-sm border border-[var(--border-hairline)] bg-[var(--plane)] text-[var(--accent-teal)]">
                  {active.blastRadius}
                </span>
              </div>

              <div className="text-[13px] font-semibold text-[var(--accent-cyan)] mb-1">
                {active.lane}
              </div>

              <p className="text-[13px] sm:text-[14px] text-[var(--ink-secondary)] leading-relaxed max-w-3xl">
                {active.tagline}
              </p>

              {/* Deterministic Capability Chips */}
              <div className="flex flex-wrap items-center gap-1.5 mt-3">
                {active.capabilities.map((cap) => (
                  <span
                    key={cap}
                    className="mono text-[10px] font-medium tracking-[0.04em] px-2.5 py-1 rounded-sm border border-[var(--border-hairline)] bg-[var(--plane)] text-[var(--ink-secondary)]"
                  >
                    {cap}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Direct Execution Launchpad */}
          <div className="flex flex-row lg:flex-col items-center lg:items-end justify-between gap-3 pt-4 lg:pt-0 lg:pl-6 border-t lg:border-t-0 lg:border-l border-[var(--border-hairline)] shrink-0">
            <div className="text-left lg:text-right">
              <div className="mono metric-tabular text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--accent-teal)]">
                CHAINED SHA-256 READY
              </div>
              <div className="mono metric-tabular text-[10px] text-[var(--ink-muted)] mt-0.5">
                CARTRIDGE {active.slot} OF 08
              </div>
            </div>

            <a
              href="https://hq.metaventionsai.com/orchestrator"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-inverse-primary inline-flex items-center gap-2 px-4 py-2.5 rounded-sm mono text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.14em] whitespace-nowrap click-feedback"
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
