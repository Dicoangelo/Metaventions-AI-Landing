import React, { useState, useEffect } from 'react';
import { useModalA11y } from '../hooks/useModalA11y';

export type CanonicalProtocolId = 'S-01' | 'S-02' | 'S-03';
export type ProtocolId = CanonicalProtocolId | 'P-02' | 'L-03';

interface ProductModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialProtocol?: ProtocolId;
  onRequestAccess?: () => void;
  isDarkMode?: boolean;
}

interface ProtocolSpec {
  id: CanonicalProtocolId;
  kicker: string;
  title: string;
  shortTitle: string;
  tagline: string;
  accent: string;
  status: string;
  image: string;
  fallbackImage: string;
  liveUrl: string;
  liveLabel: string;
  overview: string;
  modules: { code: string; name: string; spec: string }[];
}

const normalizeProtocolId = (id?: ProtocolId | string): CanonicalProtocolId => {
  if (id === 'S-02' || id === 'P-02') return 'S-02';
  if (id === 'S-03' || id === 'L-03') return 'S-03';
  return 'S-01';
};

const PROTOCOLS: Record<CanonicalProtocolId, ProtocolSpec> = {
  'S-01': {
    id: 'S-01',
    kicker: 'CONTROL PLANE',
    title: 'Convergence Conductor & 8-Node Orchestrator',
    shortTitle: '8-Node Orchestrator',
    tagline: 'Deterministic multi-agent choreography with hot-swappable cartridges and chained SHA-256 receipts.',
    accent: '#A855F7',
    status: 'LIVE // 8 HOT-SWAPPABLE NODES',
    image: '/black-amethyst/orchestrator-hero.webp',
    fallbackImage: '/black-amethyst/eco-structura.webp',
    liveUrl: 'https://hq.metaventionsai.com/orchestrator',
    liveLabel: 'Launch 8-Node Orchestrator',
    overview:
      'Reorder, toggle, and run 8 deterministic specialist nodes (Frontier, Macro, Synthesis, Flow, Graph, Kernel, Ventures, and Conductor) across an inspectable optical signal bus. Every stage compiles behind scope-fenced contracts before advancing.',
    modules: [
      {
        code: 'MOD_01',
        name: '8-Node Swappable Rack',
        spec: 'Hot-swappable read-only cartridges spanning frontier signal discovery, macro regimes, causal topology, and dialectical synthesis.',
      },
      {
        code: 'MOD_02',
        name: '5-Stage DAG Compiler',
        spec: 'Whole-graph execution contracts with explicit blast-radius fences, rollback invariants, and human approval gates.',
      },
      {
        code: 'MOD_03',
        name: 'Chained SHA-256 Dossiers',
        spec: 'Every node verdict and reconciled brief seals into an offline-verifiable cryptographic receipt with zero vendor lock-in.',
      },
    ],
  },
  'S-02': {
    id: 'S-02',
    kicker: 'IMMUNE HARNESS',
    title: 'Darwin-Immune Verification & Telemetry',
    shortTitle: 'Darwin-Immune Verification',
    tagline: 'Privileged external verification, harness evolution, and continuous queue-stability gating.',
    accent: '#38BDF8',
    status: 'CERTIFIED // 5/5 RED-TEAM PASS',
    image: '/black-amethyst/hq-hero.webp',
    fallbackImage: '/black-amethyst/eco-weaver.webp',
    liveUrl: 'https://hq.metaventionsai.com/',
    liveLabel: 'Inspect HQ Control Plane',
    overview:
      'Unprivileged model self-review amplifies shared blind spots. Metaventions AI pairs multi-objective harness evolution with Mind-Virus quarantine, SHA-256 blinded judge auditing, and Hurst plus MAST circuit breakers running live at HQ.',
    modules: [
      {
        code: 'MOD_01',
        name: 'Darwin-Immune Evolution',
        spec: '25-generation multi-objective pruning that cuts always-on context bloat by 60.11% while preserving 127/127 grounded rules.',
      },
      {
        code: 'MOD_02',
        name: 'Mind-Virus & Blind Auditing',
        spec: 'Detects unprovenanced instruction drift (driving propagation R0 to 0.00) and prevents judge collusion via SHA-256 blinding.',
      },
      {
        code: 'MOD_03',
        name: 'Hurst & MAST Telemetry',
        spec: 'Continuous stream-stability monitoring and failure-taxonomy gating that halts cascading gray failures before commit.',
      },
    ],
  },
  'S-03': {
    id: 'S-03',
    kicker: 'FRONTIER DISPATCHES',
    title: 'Convergence Horizon & 13-Feed Radar',
    shortTitle: 'Convergence Horizon',
    tagline: 'Daily constraint-architecture dispatches grounded in a 13-feed SHA-256 signal radar.',
    accent: '#10B981',
    status: 'LIVE // 13-FEED SIGNAL RADAR',
    image: '/black-amethyst/horizon-issue3.webp',
    fallbackImage: '/black-amethyst/eco-labs.webp',
    liveUrl: 'https://horizon.metaventionsai.com/',
    liveLabel: 'Read Convergence Horizon',
    overview:
      'Tracks where frontier bottlenecks snap next across persistent agents, privileged verification, and multi-agent control planes. Backed by a 365-day local ResearchGravity lineage corpus and verifiable primary-source citations.',
    modules: [
      {
        code: 'MOD_01',
        name: '13-Feed Signal Radar',
        spec: 'Ingests live arXiv preprints, frontier engineering releases, and infrastructure telemetry into 72-hour convergence clusters.',
      },
      {
        code: 'MOD_02',
        name: 'Local Research Lineage',
        spec: '365 days of indexed session memory with BM25 archive recall and anti-echo novelty filtering owned strictly on local storage.',
      },
      {
        code: 'MOD_03',
        name: 'Verifiable Dispatches',
        spec: 'Issue-by-issue architectural briefs pairing primary arXiv citations with executable local working proofs and honest scope caveats.',
      },
    ],
  },
};

const PROTOCOL_ORDER: CanonicalProtocolId[] = ['S-01', 'S-02', 'S-03'];

const ProductModal: React.FC<ProductModalProps> = ({
  isOpen,
  onClose,
  initialProtocol = 'S-01',
  onRequestAccess,
}) => {
  const [selected, setSelected] = useState<CanonicalProtocolId>(() => normalizeProtocolId(initialProtocol));
  const modalRef = useModalA11y(isOpen, onClose);

  useEffect(() => {
    if (isOpen) {
      setSelected(normalizeProtocolId(initialProtocol));
    }
  }, [isOpen, initialProtocol]);

  if (!isOpen) return null;

  const active = PROTOCOLS[selected];

  return (
    <div
      ref={modalRef}
      role="dialog"
      aria-modal="true"
      aria-label="Metaventions AI Protocol Architecture"
      onClick={onClose}
      className="fixed inset-0 z-[110] flex items-center justify-center p-4 sm:p-6 bg-[#050508]/78 dark:bg-[#050508]/84 backdrop-blur-xl transition-opacity duration-200"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-5xl glass-modal rounded-xl p-6 sm:p-8 lg:p-11 relative overflow-y-auto max-h-[90vh] animate-in fade-in zoom-in-95 duration-200 ease-out"
      >
        {/* 1px Specular Hairline */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 right-0 h-[1px]"
          style={{
            background:
              'linear-gradient(90deg, transparent 4%, rgba(168,85,247,0.72) 34%, rgba(56,189,248,0.62) 68%, transparent 96%)',
          }}
        />

        {/* High-Contrast Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close protocol specification"
          className="absolute top-4 right-4 sm:top-6 sm:right-6 w-9 h-9 rounded-lg flex items-center justify-center bg-[#0B0D16]/[0.05] dark:bg-white/[0.06] border border-[#0B0D16]/12 dark:border-white/[0.12] text-[#0B0D16]/75 dark:text-[#CBD5E1] hover:text-[#0B0D16] dark:hover:text-white hover:border-[#7B2CFF]/50 dark:hover:border-[#A855F7]/60 hover:bg-[#7B2CFF]/10 dark:hover:bg-[#A855F7]/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7] transition-all click-feedback z-30 cursor-pointer"
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>

        {/* Protocol Selector Tabs */}
        <div className="mb-7 pr-12">
          <div className="mb-4">
            <span className="eyebrow-mono inline-flex items-center gap-2">
              <span className="status-dot-live" aria-hidden="true" />
              SOVEREIGN ARCHITECTURE // LIVE PROTOCOLS
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5" role="tablist" aria-label="Architecture Protocols">
            {PROTOCOL_ORDER.map((id) => {
              const proto = PROTOCOLS[id];
              const isSelected = id === selected;
              return (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelected(id)}
                  className={`p-3.5 rounded-lg border text-left transition-all cursor-pointer click-feedback focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7] ${
                    isSelected
                      ? 'bg-[#0B0D16] dark:bg-[#10111B] text-[#F5F7FA] border-[#7B2CFF]/70 dark:border-[#A855F7]/70 shadow-[0_8px_28px_rgba(168,85,247,0.18)]'
                      : 'bg-[#F8F9FC] dark:bg-white/[0.03] border-[#0B0D16]/10 dark:border-white/[0.09] text-[#0B0D16] dark:text-[#CBD5E1] hover:border-[#7B2CFF]/45 dark:hover:border-[#A855F7]/45'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span
                      className={`mono text-[10px] font-medium tracking-[0.18em] ${
                        isSelected ? 'text-[#D8B4FE]' : 'text-[#64748B] dark:text-[#94A3B8]'
                      }`}
                    >
                      {proto.id} // {proto.kicker}
                    </span>
                    <span
                      className="w-2 h-2 rounded-full shrink-0"
                      style={{
                        backgroundColor: proto.accent,
                        boxShadow: isSelected ? `0 0 10px ${proto.accent}` : 'none',
                      }}
                    />
                  </div>
                  <div className="text-sm font-semibold tracking-tight truncate">{proto.shortTitle}</div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Protocol Hero Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 mb-7 items-center">
          <div className="lg:col-span-5 rounded-xl overflow-hidden border border-[#0B0D16]/12 dark:border-white/[0.11] bg-[#050508] relative aspect-video shadow-lg">
            <img
              src={active.image}
              alt={active.title}
              onError={(e) => {
                const img = e.currentTarget;
                if (img.dataset.fallbackApplied) return;
                img.dataset.fallbackApplied = '1';
                img.src = active.fallbackImage;
              }}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#050508]/88 via-[#050508]/20 to-transparent pointer-events-none" />
            <div className="absolute bottom-3 left-3 inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-[#050508]/85 backdrop-blur-md border border-white/15">
              <span
                className="w-1.5 h-1.5 rounded-full"
                style={{ backgroundColor: active.accent, boxShadow: `0 0 8px ${active.accent}` }}
              />
              <span className="mono text-[10px] font-medium tracking-[0.16em] uppercase text-[#F5F7FA]">
                {active.status}
              </span>
            </div>
          </div>

          <div className="lg:col-span-7">
            <span
              className="mono text-[11px] font-medium tracking-[0.2em] uppercase block mb-2.5"
              style={{ color: active.accent }}
            >
              PROTOCOL {active.id} // {active.kicker}
            </span>
            <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[42px] font-normal text-[#0B0D16] dark:text-[#F5F7FA] tracking-[-0.02em] leading-[1.08] mb-3">
              {active.title}
            </h2>
            <p className="text-sm sm:text-[15px] text-[#334155] dark:text-[#E2E8F0] font-medium mb-3 leading-snug">
              {active.tagline}
            </p>
            <p className="text-sm text-[#475569] dark:text-[#94A3B8] leading-relaxed">
              {active.overview}
            </p>
          </div>
        </div>

        {/* 3 Architectural Modules */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {active.modules.map((mod) => (
            <div
              key={mod.name}
              className="surface-inset p-5 rounded-xl"
            >
              <span className="mono text-[10px] font-medium tracking-[0.18em] text-[#64748B] dark:text-[#94A3B8] block mb-2">
                {mod.code}
              </span>
              <h3 className="text-[15px] font-semibold text-[#0B0D16] dark:text-[#F5F7FA] mb-2 tracking-tight">
                {mod.name}
              </h3>
              <p className="text-xs sm:text-[13px] text-[#475569] dark:text-[#94A3B8] leading-relaxed">
                {mod.spec}
              </p>
            </div>
          ))}
        </div>

        {/* Live Proof & Action Bar */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pt-5 border-t border-[#0B0D16]/10 dark:border-white/[0.09]">
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={active.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost-obsidian px-4 py-2.5 rounded-lg mono text-[11px] uppercase tracking-[0.14em]"
            >
              <span>{active.liveLabel}</span>
              <span aria-hidden="true">-&gt;</span>
            </a>
            <a
              href="https://hq.metaventionsai.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#64748B] dark:text-[#94A3B8] hover:text-[#7B2CFF] dark:hover:text-[#D8B4FE] transition-colors px-1 py-1"
            >
              HQ Telemetry
            </a>
            <a
              href="https://horizon.metaventionsai.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#64748B] dark:text-[#94A3B8] hover:text-[#0284C7] dark:hover:text-[#38BDF8] transition-colors px-1 py-1"
            >
              Horizon Index
            </a>
          </div>

          <button
            type="button"
            onClick={() => {
              onClose();
              if (onRequestAccess) onRequestAccess();
            }}
            className="btn-primary-amethyst px-6 py-3 rounded-lg mono text-[11px] font-medium tracking-[0.18em] uppercase text-white cursor-pointer click-feedback focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7]"
          >
            Request Architecture Access
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductModal;
