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
  iconKey: 'orchestrator' | 'immune' | 'horizon';
  kicker: string;
  title: string;
  shortTitle: string;
  tagline: string;
  accentVar: string;
  overlayAccent: string;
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
    iconKey: 'orchestrator',
    kicker: 'CONTROL PLANE',
    title: 'Convergence Conductor & 8-Node Orchestrator',
    shortTitle: '8-Node Orchestrator',
    tagline: 'Deterministic multi-agent choreography with hot-swappable cartridges and chained SHA-256 receipts.',
    accentVar: 'var(--accent-amethyst)',
    overlayAccent: '#9D5CFF',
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
    iconKey: 'immune',
    kicker: 'IMMUNE HARNESS',
    title: 'Metaventions BoundaryCore Verification & Telemetry',
    shortTitle: 'BoundaryCore Verification',
    tagline: 'Privileged external verification, runtime memory locking, and continuous queue-stability gating.',
    accentVar: 'var(--accent-cyan)',
    overlayAccent: '#18E6FF',
    status: 'CERTIFIED // 5/5 RED-TEAM PASS',
    image: '/black-amethyst/hq-hero.webp',
    fallbackImage: '/black-amethyst/eco-weaver.webp',
    liveUrl: 'https://hq.metaventionsai.com/',
    liveLabel: 'Inspect HQ Control Plane',
    overview:
      'Unprivileged model self-review amplifies shared blind spots. Metaventions BoundaryCore pairs multi-objective harness evolution with mlock-lease v0.1.0 memory locking, SIGTHRASH v2 loop guards, Mind-Virus quarantine, SHA-256 blinded judge auditing, and Hurst plus MAST circuit breakers running live at HQ.',
    modules: [
      {
        code: 'MOD_01',
        name: 'BoundaryCore Evolution & mlock-lease',
        spec: '25-generation multi-objective pruning (-60.11% context bloat, 127/127 grounded rules) paired with mlock-lease v0.1.0 offset-0 pinning and SIGTHRASH v2 loop gating (0/50 silent loops, 0/200 false halts across 290 deterministic tasks).',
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
    iconKey: 'horizon',
    kicker: 'FRONTIER DISPATCHES',
    title: 'Convergence Horizon & 13-Feed Radar',
    shortTitle: 'Convergence Horizon',
    tagline: 'Daily constraint-architecture dispatches grounded in a 13-feed SHA-256 signal radar.',
    accentVar: 'var(--accent-teal)',
    overlayAccent: '#00FFC6',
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
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(false);
  const [animatedFallback, setAnimatedFallback] = useState<Record<string, boolean>>({});
  const modalRef = useModalA11y(isOpen, onClose);

  useEffect(() => {
    if (isOpen) {
      setSelected(normalizeProtocolId(initialProtocol));
    }
  }, [isOpen, initialProtocol]);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);
    const onChange = (event: MediaQueryListEvent) => setPrefersReducedMotion(event.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  if (!isOpen) return null;

  const active = PROTOCOLS[selected];
  const useAnimatedEmblem = !prefersReducedMotion && !animatedFallback[active.iconKey];
  const activeEmblemSrc = useAnimatedEmblem
    ? `/black-amethyst/icons/animated/${active.iconKey}.webp`
    : `/black-amethyst/icons/${active.iconKey}.webp`;

  return (
    <div
      ref={modalRef}
      role="dialog"
      aria-modal="true"
      aria-label="Metaventions AI Protocol Architecture"
      onClick={onClose}
      className="fixed inset-0 z-[110] flex items-center justify-center p-4 sm:p-6 bg-[#05070D]/58 dark:bg-[#05070D]/84 backdrop-blur-xl transition-opacity duration-200"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-5xl glass-modal rounded-sm p-6 sm:p-8 lg:p-11 relative overflow-y-auto max-h-[90vh] animate-in fade-in zoom-in-95 duration-200 ease-out"
      >
        {/* 1px Prismatic Top Edge Beam */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 right-0 h-[1px]"
          style={{ background: 'var(--edge-beam)' }}
        />

        {/* High-Contrast Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close protocol specification"
          className="absolute top-4 right-4 sm:top-6 sm:right-6 w-9 h-9 rounded-sm flex items-center justify-center bg-[var(--plane-inset)] border border-[var(--border-hairline)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:border-[var(--border-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-amethyst)] transition-all click-feedback z-30 cursor-pointer"
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>

        {/* Protocol Selector Tabs */}
        <div className="mb-7 pr-12">
          <div className="mb-4">
            <span className="arch-kicker rounded-sm inline-flex items-center gap-2.5">
              <span className="arch-dash" aria-hidden="true" />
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
                  className={`group relative p-3.5 rounded-sm border text-left transition-all cursor-pointer click-feedback focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-amethyst)] ${
                    isSelected
                      ? 'bg-[var(--plane-elevated)] text-[var(--ink-primary)] border-[var(--border-strong)] shadow-sm'
                      : 'bg-[var(--plane-inset)] border-[var(--border-hairline)] text-[var(--ink-secondary)] hover:border-[var(--border-accent)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  {isSelected && (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-0 left-0 right-0 h-[2px]"
                      style={{ backgroundColor: proto.accentVar }}
                    />
                  )}
                  <div className="flex items-center gap-3">
                    <span className="amethyst-icon-tile w-8 h-8 rounded-sm shrink-0">
                      <img
                        src={`/black-amethyst/icons/${proto.iconKey}.webp`}
                        alt=""
                        aria-hidden="true"
                        className="amethyst-icon-img"
                      />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5 mb-0.5">
                        <span
                          className="mono text-[10px] font-semibold tracking-[0.16em] uppercase truncate"
                          style={{ color: isSelected ? proto.accentVar : 'var(--ink-muted)' }}
                        >
                          {proto.id} // {proto.kicker}
                        </span>
                      </div>
                      <div className="text-sm font-bold tracking-tight text-[var(--ink-primary)] truncate">
                        {proto.shortTitle}
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Protocol Hero Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 mb-7 items-center">
          <div className="lg:col-span-5 rounded-sm overflow-hidden border border-[var(--border-hairline)] bg-[#050508] relative aspect-video shadow-lg">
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
            <div className="absolute inset-0 bg-gradient-to-t from-[#05070D]/90 via-[#05070D]/20 to-transparent pointer-events-none" />
            <div className="absolute bottom-3 left-3 inline-flex items-center gap-2 px-2.5 py-1 rounded-sm bg-[#05070D]/90 backdrop-blur-md border border-white/15">
              <span
                className="w-3 h-[1px] shrink-0"
                style={{ backgroundColor: active.overlayAccent }}
                aria-hidden="true"
              />
              <span className="mono text-[10px] font-semibold tracking-[0.16em] uppercase text-[#F5F7FA]">
                {active.status}
              </span>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="flex items-start gap-4 mb-3">
              <div className="amethyst-icon-tile w-12 h-12 sm:w-14 sm:h-14 rounded-sm shrink-0">
                <img
                  key={`${active.iconKey}-${useAnimatedEmblem ? 'anim' : 'static'}`}
                  src={activeEmblemSrc}
                  alt={`${active.shortTitle} emblem`}
                  onError={() => {
                    if (useAnimatedEmblem) {
                      setAnimatedFallback((prev) => ({ ...prev, [active.iconKey]: true }));
                    }
                  }}
                  className="amethyst-icon-img"
                />
              </div>
              <div className="min-w-0">
                <span
                  className="mono text-[11px] font-semibold tracking-[0.2em] uppercase inline-flex items-center gap-2 mb-1.5"
                  style={{ color: active.accentVar }}
                >
                  <span
                    className="w-4 h-[1px] shrink-0"
                    style={{ backgroundColor: active.accentVar }}
                    aria-hidden="true"
                  />
                  PROTOCOL {active.id} // {active.kicker}
                </span>
                <h2 className="font-black tracking-tighter text-2xl sm:text-3xl lg:text-[36px] text-[var(--ink-primary)] leading-[1.04]">
                  {active.title}
                </h2>
              </div>
            </div>
            <p className="text-sm sm:text-[15px] text-[var(--ink-primary)] font-semibold mb-2.5 leading-snug">
              {active.tagline}
            </p>
            <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
              {active.overview}
            </p>
          </div>
        </div>

        {/* 3 Architectural Modules */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {active.modules.map((mod) => (
            <div
              key={mod.name}
              className="plane-inset p-5 rounded-sm"
            >
              <div className="flex items-center gap-2 mb-2.5">
                <span
                  className="w-3.5 h-[1px] shrink-0"
                  style={{ backgroundColor: active.accentVar }}
                  aria-hidden="true"
                />
                <span className="mono text-[10px] font-semibold tracking-[0.18em] text-[var(--ink-muted)]">
                  {mod.code}
                </span>
              </div>
              <h3 className="text-[15px] font-bold text-[var(--ink-primary)] mb-2 tracking-tight">
                {mod.name}
              </h3>
              <p className="text-xs sm:text-[13px] text-[var(--ink-secondary)] leading-relaxed">
                {mod.spec}
              </p>
            </div>
          ))}
        </div>

        {/* Live Proof & Action Bar */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pt-5 border-t border-[var(--border-hairline)]">
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={active.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-plane-ghost px-4 py-2.5 rounded-sm mono text-[11px] font-semibold uppercase tracking-[0.14em]"
            >
              <span>{active.liveLabel}</span>
              <span aria-hidden="true">-&gt;</span>
            </a>
            <a
              href="https://hq.metaventionsai.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--ink-muted)] hover:text-[var(--accent-amethyst)] transition-colors px-1 py-1"
            >
              HQ Telemetry
            </a>
            <a
              href="https://horizon.metaventionsai.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--ink-muted)] hover:text-[var(--accent-cyan)] transition-colors px-1 py-1"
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
            className="btn-inverse-primary px-6 py-3 rounded-sm mono text-[11px] font-bold tracking-[0.18em] uppercase cursor-pointer click-feedback focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-amethyst)]"
          >
            Request Architecture Access
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductModal;
