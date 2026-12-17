import React from 'react';
import { useModalA11y } from '../hooks/useModalA11y';

interface VisionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenSignUp?: () => void;
  isDarkMode?: boolean;
}

const PILLARS = [
  {
    idx: '01',
    title: 'Human Agency',
    icon: '/black-amethyst/icons/control-plane.webp',
    accentVar: 'var(--accent-amethyst)',
    body: 'Autonomous fleets operate under explicit operator authority. Every execution stage is inspectable, scope-fenced, and gated by human approval before irreversible action.',
  },
  {
    idx: '02',
    title: 'Cognitive Equity',
    icon: '/black-amethyst/icons/horizon.webp',
    accentVar: 'var(--accent-cyan)',
    body: 'Your memory, research lineage, and audit receipts compound on infrastructure you own. Local-first storage and SHA-256 provenance eliminate quiet vendor lock-in.',
  },
  {
    idx: '03',
    title: 'Privileged Verification',
    icon: '/black-amethyst/icons/immune.webp',
    accentVar: 'var(--accent-teal)',
    body: 'Unprivileged model self-review echoes shared blind spots. Real reliability requires external ground truth, immune hazard scanning, and deterministic circuit breakers.',
  },
  {
    idx: '04',
    title: 'Deterministic Choreography',
    icon: '/black-amethyst/icons/orchestrator.webp',
    accentVar: 'var(--accent-gold)',
    body: 'Loose prompt loops fracture at multi-agent scale. Whole-graph DAG contracts and hot-swappable specialist nodes turn shifting intent into reproducible systems.',
  },
];

const HORIZON = [
  {
    phase: 'PHASE 01 // SUBSTRATE',
    status: 'SHIPPED',
    accentVar: 'var(--accent-teal)',
    summary: 'Local-first research lineage, 13-feed SHA-256 signal radar, and verifiable artifact provenance.',
  },
  {
    phase: 'PHASE 02 // CONTROL PLANE',
    status: 'LIVE',
    accentVar: 'var(--accent-cyan)',
    summary: '8-node hot-swappable orchestrator, 5-stage DAG contracts, Darwin-Immune scanning, and Hurst plus MAST telemetry.',
  },
  {
    phase: 'PHASE 03 // CONVERGENCE OS',
    status: 'BUILDING',
    accentVar: 'var(--accent-amethyst)',
    summary: 'Unified sovereign operating environment connecting voice-directed intent, immune verification, and client-owned proof bundles.',
  },
];

const VisionModal: React.FC<VisionModalProps> = ({ isOpen, onClose, onOpenSignUp }) => {
  const modalRef = useModalA11y(isOpen, onClose);

  if (!isOpen) return null;

  return (
    <div
      ref={modalRef}
      role="dialog"
      aria-modal="true"
      aria-label="Sovereign Thesis and Vision Manifesto"
      onClick={onClose}
      className="fixed inset-0 z-[110] flex items-center justify-center p-4 sm:p-6 bg-[#05070D]/58 dark:bg-[#05070D]/84 backdrop-blur-xl transition-opacity duration-200"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-5xl glass-modal rounded-sm p-6 sm:p-10 lg:p-12 relative overflow-y-auto max-h-[90vh] animate-in fade-in zoom-in-95 duration-200 ease-out"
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
          aria-label="Close vision manifesto"
          className="absolute top-4 right-4 sm:top-6 sm:right-6 w-9 h-9 rounded-sm flex items-center justify-center bg-[var(--plane-inset)] border border-[var(--border-hairline)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:border-[var(--border-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-amethyst)] transition-all click-feedback z-30 cursor-pointer"
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>

        {/* Header with Sculpted Emblem */}
        <div className="flex flex-col items-center text-center mb-8 sm:mb-10 pt-2">
          <div className="arch-kicker rounded-sm inline-flex items-center gap-2.5 mb-5">
            <span className="amethyst-icon-tile w-5 h-5 rounded-sm shrink-0">
              <img
                src="/black-amethyst/icons/conductor.webp"
                alt=""
                aria-hidden="true"
                className="amethyst-icon-img"
              />
            </span>
            <span className="arch-dash" aria-hidden="true" />
            <span>SOVEREIGN THESIS // EST. 2025</span>
          </div>

          <h2 className="font-black tracking-tighter text-4xl sm:text-5xl lg:text-[54px] text-[var(--ink-primary)] leading-[0.98] mb-4">
            Intelligence, <span className="sovereign-spectrum">Architected.</span>
          </h2>

          <p className="max-w-3xl text-sm sm:text-base lg:text-[16px] text-[var(--ink-secondary)] leading-relaxed">
            Frontier models have become abundant utilities. Durable leverage now sits in the control plane: deterministic routing, privileged external verification, and local ownership of every research trail and execution receipt.
          </p>
        </div>

        {/* 4 Sovereign Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
          {PILLARS.map((pillar) => (
            <div
              key={pillar.idx}
              className="group plane-card rounded-sm p-5 sm:p-6 transition-colors"
            >
              <div className="flex items-center gap-3 mb-3.5">
                <span className="amethyst-icon-tile w-9 h-9 rounded-sm shrink-0">
                  <img
                    src={pillar.icon}
                    alt=""
                    aria-hidden="true"
                    className="amethyst-icon-img"
                  />
                </span>
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    className="w-4 h-[1px] shrink-0"
                    style={{ backgroundColor: pillar.accentVar }}
                    aria-hidden="true"
                  />
                  <span
                    className="mono text-[10px] font-semibold tracking-[0.2em] uppercase"
                    style={{ color: pillar.accentVar }}
                  >
                    AXIOM {pillar.idx}
                  </span>
                </div>
              </div>
              <h3 className="font-extrabold tracking-tight text-xl text-[var(--ink-primary)] leading-snug mb-2">
                {pillar.title}
              </h3>
              <p className="text-xs sm:text-sm text-[var(--ink-secondary)] leading-relaxed">
                {pillar.body}
              </p>
            </div>
          ))}
        </div>

        {/* Architectural Horizon (2025 - 2027) */}
        <div className="plane-inset rounded-sm p-5 sm:p-6 mb-8">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-4 border-b border-[var(--border-hairline)]">
            <span className="mono text-[11px] font-semibold tracking-[0.2em] uppercase text-[var(--accent-cyan)] inline-flex items-center gap-2.5">
              <span className="arch-dash" aria-hidden="true" />
              ARCHITECTURAL HORIZON // 2025 - 2027
            </span>
            <span className="mono text-[10px] font-medium tracking-[0.18em] uppercase text-[var(--ink-muted)]">
              NEW YORK, NY
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {HORIZON.map((step) => (
              <div
                key={step.phase}
                className="plane-card rounded-sm p-4"
              >
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <span className="mono text-[10px] font-semibold tracking-[0.14em] text-[var(--ink-primary)]">
                    {step.phase}
                  </span>
                  <span
                    className="mono text-[9px] font-bold tracking-[0.16em] px-2 py-0.5 rounded-sm bg-[var(--plane-inset)] border border-[var(--border-hairline)]"
                    style={{ color: step.accentVar }}
                  >
                    {step.status}
                  </span>
                </div>
                <p className="text-xs sm:text-[13px] text-[var(--ink-secondary)] leading-relaxed">
                  {step.summary}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Action Footer */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-5 border-t border-[var(--border-hairline)]">
          <span className="mono text-[10px] text-[var(--ink-muted)] tracking-[0.2em] uppercase text-center sm:text-left">
            METAVENTIONS AI // LET THE INVENTION BE HIDDEN IN YOUR VISION
          </span>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href="https://hq.metaventionsai.com/orchestrator"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-plane-ghost px-4 py-2.5 rounded-sm mono text-[11px] font-semibold uppercase tracking-[0.16em]"
            >
              Launch Orchestrator -&gt;
            </a>
            {onOpenSignUp && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenSignUp();
                }}
                className="btn-inverse-primary px-5 py-2.5 rounded-sm mono text-[11px] font-bold uppercase tracking-[0.18em] transition-all cursor-pointer click-feedback focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-amethyst)]"
              >
                Request Early Access
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default VisionModal;
