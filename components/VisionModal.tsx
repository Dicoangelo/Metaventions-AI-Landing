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
    accent: '#A855F7',
    body: 'Autonomous fleets operate under explicit operator authority. Every execution stage is inspectable, scope-fenced, and gated by human approval before irreversible action.',
  },
  {
    idx: '02',
    title: 'Cognitive Equity',
    accent: '#38BDF8',
    body: 'Your memory, research lineage, and audit receipts compound on infrastructure you own. Local-first storage and SHA-256 provenance eliminate quiet vendor lock-in.',
  },
  {
    idx: '03',
    title: 'Privileged Verification',
    accent: '#10B981',
    body: 'Unprivileged model self-review echoes shared blind spots. Real reliability requires external ground truth, immune hazard scanning, and deterministic circuit breakers.',
  },
  {
    idx: '04',
    title: 'Deterministic Choreography',
    accent: '#D7B26D',
    body: 'Loose prompt loops fracture at multi-agent scale. Whole-graph DAG contracts and hot-swappable specialist nodes turn shifting intent into reproducible systems.',
  },
];

const HORIZON = [
  {
    phase: 'PHASE 01 // SUBSTRATE',
    status: 'SHIPPED',
    statusColor: '#10B981',
    summary: 'Local-first research lineage, 13-feed SHA-256 signal radar, and verifiable artifact provenance.',
  },
  {
    phase: 'PHASE 02 // CONTROL PLANE',
    status: 'LIVE',
    statusColor: '#38BDF8',
    summary: '8-node hot-swappable orchestrator, 5-stage DAG contracts, Darwin-Immune scanning, and Hurst plus MAST telemetry.',
  },
  {
    phase: 'PHASE 03 // CONVERGENCE OS',
    status: 'BUILDING',
    statusColor: '#A855F7',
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
      className="fixed inset-0 z-[110] flex items-center justify-center p-4 sm:p-6 bg-[#050508]/78 dark:bg-[#050508]/84 backdrop-blur-xl transition-opacity duration-200"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-5xl glass-modal rounded-xl p-6 sm:p-10 lg:p-12 relative overflow-y-auto max-h-[90vh] animate-in fade-in zoom-in-95 duration-200 ease-out"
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
          aria-label="Close vision manifesto"
          className="absolute top-4 right-4 sm:top-6 sm:right-6 w-9 h-9 rounded-lg flex items-center justify-center bg-[#0B0D16]/[0.05] dark:bg-white/[0.06] border border-[#0B0D16]/12 dark:border-white/[0.12] text-[#0B0D16]/75 dark:text-[#CBD5E1] hover:text-[#0B0D16] dark:hover:text-white hover:border-[#7B2CFF]/50 dark:hover:border-[#A855F7]/60 hover:bg-[#7B2CFF]/10 dark:hover:bg-[#A855F7]/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7] transition-all click-feedback z-30 cursor-pointer"
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>

        {/* Header with Sculpted Crest */}
        <div className="flex flex-col items-center text-center mb-8 sm:mb-10 pt-2">
          <div className="eyebrow-mono inline-flex items-center gap-2.5 mb-5">
            <img
              src="/black-amethyst/crest.webp"
              alt="Metaventions AI Crest"
              className="w-4 h-4 rounded-full object-cover border border-[#A855F7]/50"
            />
            <span>SOVEREIGN THESIS // EST. 2025</span>
          </div>

          <h2 className="font-editorial text-4xl sm:text-5xl lg:text-[56px] font-normal text-[#0B0D16] dark:text-[#F5F7FA] tracking-[-0.02em] leading-[1.04] mb-4">
            Intelligence, <span className="italic text-[#7B2CFF] dark:text-[#D8B4FE]">Architected.</span>
          </h2>

          <p className="max-w-3xl text-sm sm:text-base lg:text-[17px] text-[#334155] dark:text-[#CBD5E1] leading-relaxed">
            Frontier models have become abundant utilities. Durable leverage now sits in the control plane: deterministic routing, privileged external verification, and local ownership of every research trail and execution receipt.
          </p>
        </div>

        {/* 4 Sovereign Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
          {PILLARS.map((pillar) => (
            <div
              key={pillar.idx}
              className="surface-inset p-5 sm:p-6 rounded-xl transition-colors"
            >
              <div className="flex items-center gap-2.5 mb-3">
                <span
                  className="w-2 h-2 rounded-full shrink-0"
                  style={{ backgroundColor: pillar.accent, boxShadow: `0 0 8px ${pillar.accent}` }}
                />
                <span className="mono text-[10px] font-medium tracking-[0.2em] uppercase text-[#64748B] dark:text-[#94A3B8]">
                  AXIOM {pillar.idx}
                </span>
              </div>
              <h3 className="font-editorial text-2xl font-normal text-[#0B0D16] dark:text-[#F5F7FA] tracking-[-0.015em] mb-2">
                {pillar.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#475569] dark:text-[#94A3B8] leading-relaxed">
                {pillar.body}
              </p>
            </div>
          ))}
        </div>

        {/* Architectural Horizon (2025 - 2027) */}
        <div className="surface-inset rounded-xl p-5 sm:p-6 mb-8">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-4 border-b border-[#0B0D16]/10 dark:border-white/[0.085]">
            <span className="mono text-[11px] font-medium tracking-[0.2em] uppercase text-[#0284C7] dark:text-[#38BDF8]">
              ARCHITECTURAL HORIZON // 2025 - 2027
            </span>
            <span className="mono text-[10px] font-medium tracking-[0.18em] uppercase text-[#64748B] dark:text-[#94A3B8]">
              NEW YORK, NY
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {HORIZON.map((step) => (
              <div
                key={step.phase}
                className="surface-obsidian p-4 rounded-lg"
              >
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <span className="mono text-[10px] font-medium tracking-[0.14em] text-[#0B0D16] dark:text-[#E2E8F0]">
                    {step.phase}
                  </span>
                  <span
                    className="mono text-[9px] font-semibold tracking-[0.16em] px-2 py-0.5 rounded bg-[#0B0D16]/[0.05] dark:bg-white/[0.07]"
                    style={{ color: step.statusColor }}
                  >
                    {step.status}
                  </span>
                </div>
                <p className="text-xs sm:text-[13px] text-[#475569] dark:text-[#94A3B8] leading-relaxed">
                  {step.summary}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Action Footer */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-5 border-t border-[#0B0D16]/10 dark:border-white/[0.09]">
          <span className="mono text-[10px] text-[#64748B] dark:text-[#94A3B8] tracking-[0.2em] uppercase text-center sm:text-left">
            METAVENTIONS AI // LET THE INVENTION BE HIDDEN IN YOUR VISION
          </span>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href="https://hq.metaventionsai.com/orchestrator"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost-obsidian px-4 py-2.5 rounded-lg mono text-[11px] uppercase tracking-[0.16em]"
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
                className="btn-primary-amethyst px-5 py-2.5 rounded-lg text-white mono text-[11px] font-medium uppercase tracking-[0.18em] transition-all cursor-pointer click-feedback focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7]"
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
