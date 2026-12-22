import React, { useEffect, useState } from 'react';
import { useModalA11y } from '../hooks/useModalA11y';

interface InvestorsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenContact?: () => void;
  isDarkMode?: boolean;
}

const InvestorsModal: React.FC<InvestorsModalProps> = ({ isOpen, onClose, onOpenContact }) => {
  const modalRef = useModalA11y(isOpen, onClose);
  const [headerAnimFailed, setHeaderAnimFailed] = useState(false);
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

  if (!isOpen) return null;

  const useAnimatedHeader = !prefersReducedMotion && !headerAnimFailed;
  const headerIconSrc = useAnimatedHeader
    ? '/black-amethyst/icons/animated/ventures.webp'
    : '/black-amethyst/icons/ventures.webp';

  return (
    <div
      ref={modalRef}
      role="dialog"
      aria-modal="true"
      aria-label="Strategic Partners and Investors"
      onClick={onClose}
      className="fixed inset-0 z-[110] flex items-center justify-center p-4 sm:p-6 bg-[#05070D]/58 dark:bg-[#05070D]/84 backdrop-blur-xl transition-opacity duration-200"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-4xl glass-modal glass-gold rounded-sm p-6 sm:p-9 lg:p-11 relative overflow-y-auto max-h-[90vh] animate-in fade-in zoom-in-95 duration-200 ease-out"
      >
        {/* 1px Specular Gold-to-Amethyst Top Edge Beam */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 right-0 h-[1px]"
          style={{
            background:
              'linear-gradient(90deg, transparent 4%, var(--accent-gold) 36%, var(--accent-amethyst) 70%, transparent 96%)',
          }}
        />

        {/* High-Contrast Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close investors brief"
          className="absolute top-4 right-4 sm:top-6 sm:right-6 w-9 h-9 rounded-sm flex items-center justify-center bg-[var(--plane-inset)] border border-[#8B6214]/35 dark:border-[#E2C27E]/30 text-[#734E0C] dark:text-[#E2C27E] hover:text-[var(--ink-primary)] hover:border-[#8B6214]/70 dark:hover:border-[#E2C27E]/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-gold)] transition-all click-feedback z-30 cursor-pointer"
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>

        {/* Header with 34px Sculpted Ventures Emblem */}
        <div className="mb-8 text-center flex flex-col items-center pt-1">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5 sm:gap-3 mb-4 px-8 sm:px-12">
            <span
              className="amethyst-icon-tile rounded-[3px] shrink-0 border-[#8B6214]/45 dark:border-[#E2C27E]/40"
              style={{ width: 34, height: 34 }}
            >
              <img
                src={headerIconSrc}
                alt=""
                aria-hidden="true"
                width={34}
                height={34}
                decoding="async"
                onError={() => {
                  if (useAnimatedHeader) setHeaderAnimFailed(true);
                }}
                className="amethyst-icon-img select-none"
              />
            </span>
            <div className="arch-kicker rounded-sm inline-flex items-center gap-2.5 border-[#8B6214]/35 dark:border-[#E2C27E]/35">
              <span className="w-4 h-[1px] bg-[var(--accent-gold)] shrink-0" aria-hidden="true" />
              <span className="mono text-[10px] font-semibold tracking-[0.22em] text-[var(--accent-gold)] uppercase">
                STRATEGIC PARTNERS // SOVEREIGN TIER
              </span>
            </div>
          </div>

          <h2 className="font-black tracking-tighter text-3xl sm:text-5xl text-[var(--ink-primary)] leading-[1.02]">
            Building the Control Plane of the{' '}
            <span className="gold-spectrum">Agentic Age.</span>
          </h2>
        </div>

        {/* Core Thesis & Grounded Proof */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-7 mb-7">
          <div className="flex flex-col justify-between space-y-5">
            <p className="text-lg sm:text-xl text-[var(--ink-primary)] font-bold leading-snug tracking-tight border-l-2 border-[var(--accent-gold)] pl-5">
              As autonomous agents move from chat boxes into persistent infrastructure, the durable bottleneck shifts from raw model weights to verifiable control.
            </p>

            <div className="grid grid-cols-3 gap-2.5">
              <div className="plane-inset p-3.5 rounded-sm text-center">
                <div className="metric-tabular text-base font-black text-[var(--accent-gold)]">2025</div>
                <div className="mono text-[9px] font-semibold tracking-[0.16em] text-[var(--ink-muted)] uppercase mt-1">
                  Founded
                </div>
              </div>
              <div className="plane-inset p-3.5 rounded-sm text-center">
                <div className="metric-tabular text-base font-black text-[var(--ink-primary)]">8 Nodes</div>
                <div className="mono text-[9px] font-semibold tracking-[0.16em] text-[var(--ink-muted)] uppercase mt-1">
                  Orchestrator
                </div>
              </div>
              <div className="plane-inset p-3.5 rounded-sm text-center">
                <div className="metric-tabular text-base font-black text-[var(--accent-cyan)]">3 Live</div>
                <div className="mono text-[9px] font-semibold tracking-[0.16em] text-[var(--ink-muted)] uppercase mt-1">
                  Prod Surfaces
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="plane-card p-5 rounded-sm">
              <div className="flex items-center gap-2 mb-2">
                <span className="w-4 h-[1px] bg-[var(--accent-gold)] shrink-0" aria-hidden="true" />
                <h3 className="mono text-[11px] font-semibold tracking-[0.2em] text-[var(--accent-gold)] uppercase">
                  Architectural Moat
                </h3>
              </div>
              <p className="text-[var(--ink-secondary)] text-sm leading-relaxed">
                Deterministic 5-stage DAG contracts, hot-swappable specialist cartridges, Metaventions BoundaryCore verification (with mlock-lease v0.3.1 and SIGTHRASH v2), and offline-verifiable SHA-256 receipts designed for zero vendor lock-in.
              </p>
            </div>

            <div className="plane-card p-5 rounded-sm">
              <div className="flex items-center gap-2 mb-2">
                <span className="w-4 h-[1px] bg-[var(--accent-cyan)] shrink-0" aria-hidden="true" />
                <h3 className="mono text-[11px] font-semibold tracking-[0.2em] text-[var(--accent-cyan)] uppercase">
                  Inspectable Public Proof
                </h3>
              </div>
              <p className="text-[var(--ink-secondary)] text-sm leading-relaxed mb-3">
                No closed pitch deck required to inspect the systems. Verify our live 8-Node Orchestrator, Convergence Conductor HQ, and Horizon dispatches directly in production.
              </p>
              <div className="flex flex-wrap gap-x-4 gap-y-1.5 pt-2.5 border-t border-[var(--border-hairline)]">
                <a
                  href="https://hq.metaventionsai.com/orchestrator"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mono text-[10px] font-semibold tracking-[0.12em] text-[var(--accent-amethyst)] hover:underline"
                >
                  Orchestrator -&gt;
                </a>
                <a
                  href="https://hq.metaventionsai.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mono text-[10px] font-semibold tracking-[0.12em] text-[var(--accent-cyan)] hover:underline"
                >
                  HQ Telemetry -&gt;
                </a>
                <a
                  href="https://horizon.metaventionsai.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mono text-[10px] font-semibold tracking-[0.12em] text-[var(--accent-teal)] hover:underline"
                >
                  Horizon -&gt;
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Direct Correspondence Panel */}
        <div className="relative rounded-sm bg-[#FAF6EE]/95 dark:bg-[#0B0E18]/95 border border-[#8B6214]/38 dark:border-[#E2C27E]/34 shadow-[inset_0_1px_0_rgba(255,255,255,0.85)] dark:shadow-[inset_0_1px_0_rgba(226,194,126,0.14)] p-6 text-center overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-0 right-0 h-[1px]"
            style={{
              background:
                'linear-gradient(90deg, transparent 8%, var(--accent-gold) 50%, transparent 92%)',
            }}
          />
          <span className="mono text-[10px] font-semibold tracking-[0.22em] text-[var(--accent-gold)] uppercase block mb-2">
            DIRECT PRINCIPAL CHANNEL
          </span>
          <p className="text-lg sm:text-2xl font-black text-[var(--ink-primary)] mb-5 tracking-tight break-all sm:break-normal">
            dicoangelo@metaventionsai.com
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href="mailto:dicoangelo@metaventionsai.com?subject=Metaventions%20AI%20-%20Strategic%20Inquiry"
              className="btn-inverse-primary px-6 sm:px-8 py-3 rounded-sm mono text-[11px] font-bold tracking-[0.18em] inline-flex items-center justify-center uppercase click-feedback focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-gold)]"
            >
              Initialize Partnership
            </a>
            {onOpenContact && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenContact();
                }}
                className="btn-plane-ghost px-5 py-3 rounded-sm mono text-[11px] font-semibold tracking-[0.16em] uppercase cursor-pointer click-feedback focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-gold)]"
              >
                Send Brief Inline
              </button>
            )}
          </div>
        </div>

        <div className="mt-5 text-center">
          <span className="mono text-[10px] text-[var(--ink-muted)] tracking-[0.2em] uppercase">
            NEW YORK, NY // DIRECT FOUNDER CORRESPONDENCE
          </span>
        </div>
      </div>
    </div>
  );
};

export default InvestorsModal;
