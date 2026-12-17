import React from 'react';
import { useModalA11y } from '../hooks/useModalA11y';

interface InvestorsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenContact?: () => void;
  isDarkMode?: boolean;
}

const InvestorsModal: React.FC<InvestorsModalProps> = ({ isOpen, onClose, onOpenContact }) => {
  const modalRef = useModalA11y(isOpen, onClose);

  if (!isOpen) return null;

  return (
    <div
      ref={modalRef}
      role="dialog"
      aria-modal="true"
      aria-label="Strategic Partners and Investors"
      onClick={onClose}
      className="fixed inset-0 z-[110] flex items-center justify-center p-4 sm:p-6 bg-[#050508]/78 dark:bg-[#050508]/84 backdrop-blur-xl transition-opacity duration-200"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{ borderColor: 'rgba(215, 178, 109, 0.34)' }}
        className="w-full max-w-4xl glass-modal rounded-xl p-6 sm:p-9 lg:p-11 relative overflow-y-auto max-h-[90vh] animate-in fade-in zoom-in-95 duration-200 ease-out"
      >
        {/* 1px Specular Gold-to-Amethyst Hairline */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 right-0 h-[1px]"
          style={{
            background:
              'linear-gradient(90deg, transparent 4%, rgba(215,178,109,0.85) 36%, rgba(168,85,247,0.5) 70%, transparent 96%)',
          }}
        />

        {/* High-Contrast Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close investors brief"
          className="absolute top-4 right-4 sm:top-6 sm:right-6 w-9 h-9 rounded-lg flex items-center justify-center bg-[#0B0D16]/[0.05] dark:bg-white/[0.06] border border-[#B08944]/25 dark:border-[#D7B26D]/30 text-[#0B0D16]/75 dark:text-[#D7B26D] hover:text-[#0B0D16] dark:hover:text-white hover:border-[#B08944]/60 dark:hover:border-[#D7B26D]/70 hover:bg-[#D7B26D]/12 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D7B26D] transition-all click-feedback z-30 cursor-pointer"
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>

        {/* Header */}
        <div className="mb-8 text-center flex flex-col items-center pt-1">
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-[#B08944]/30 dark:border-[#D7B26D]/35 bg-[#D7B26D]/10 mb-4">
            <img
              src="/black-amethyst/crest.webp"
              alt="Metaventions AI Crest"
              className="w-4 h-4 rounded-full object-cover border border-[#D7B26D]/50"
            />
            <span className="mono text-[10px] font-medium tracking-[0.22em] text-[#8A682B] dark:text-[#E5C98B] uppercase">
              STRATEGIC PARTNERS // SOVEREIGN TIER
            </span>
          </div>

          <h2 className="font-editorial text-4xl sm:text-5xl font-normal text-[#0B0D16] dark:text-[#F5F7FA] tracking-[-0.02em] leading-[1.06]">
            Building the Control Plane of the{' '}
            <span className="italic text-[#9A7432] dark:text-[#E5C98B]">Agentic Age.</span>
          </h2>
        </div>

        {/* Core Thesis & Grounded Proof */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-7 mb-7">
          <div className="flex flex-col justify-between space-y-5">
            <p className="text-lg sm:text-xl text-[#0B0D16] dark:text-[#F5F7FA] font-medium leading-snug tracking-tight border-l-2 border-[#B08944] dark:border-[#D7B26D] pl-5">
              As autonomous agents move from chat boxes into persistent infrastructure, the durable bottleneck shifts from raw model weights to verifiable control.
            </p>

            <div className="grid grid-cols-3 gap-2.5">
              <div className="surface-inset p-3.5 rounded-lg text-center">
                <div className="metric-tabular text-base font-semibold text-[#8A682B] dark:text-[#E5C98B]">2025</div>
                <div className="mono text-[9px] tracking-[0.16em] text-[#64748B] dark:text-[#94A3B8] uppercase mt-1">
                  Founded
                </div>
              </div>
              <div className="surface-inset p-3.5 rounded-lg text-center">
                <div className="metric-tabular text-base font-semibold text-[#0B0D16] dark:text-[#F5F7FA]">8 Nodes</div>
                <div className="mono text-[9px] tracking-[0.16em] text-[#64748B] dark:text-[#94A3B8] uppercase mt-1">
                  Orchestrator
                </div>
              </div>
              <div className="surface-inset p-3.5 rounded-lg text-center">
                <div className="metric-tabular text-base font-semibold text-[#0284C7] dark:text-[#38BDF8]">3 Live</div>
                <div className="mono text-[9px] tracking-[0.16em] text-[#64748B] dark:text-[#94A3B8] uppercase mt-1">
                  Prod Surfaces
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="surface-inset p-5 rounded-xl">
              <h3 className="mono text-[11px] font-medium tracking-[0.2em] text-[#8A682B] dark:text-[#E5C98B] uppercase mb-2">
                Architectural Moat
              </h3>
              <p className="text-[#475569] dark:text-[#CBD5E1] text-sm leading-relaxed">
                Deterministic 5-stage DAG contracts, hot-swappable specialist cartridges, Darwin-Immune harness verification, and offline-verifiable SHA-256 receipts designed for zero vendor lock-in.
              </p>
            </div>

            <div className="surface-inset p-5 rounded-xl">
              <h3 className="mono text-[11px] font-medium tracking-[0.2em] text-[#0284C7] dark:text-[#38BDF8] uppercase mb-2">
                Inspectable Public Proof
              </h3>
              <p className="text-[#475569] dark:text-[#CBD5E1] text-sm leading-relaxed mb-3">
                No closed pitch deck required to inspect the systems. Verify our live 8-Node Orchestrator, Convergence Conductor HQ, and Horizon dispatches directly in production.
              </p>
              <div className="flex flex-wrap gap-x-4 gap-y-1.5 pt-2 border-t border-[#0B0D16]/8 dark:border-white/[0.08]">
                <a
                  href="https://hq.metaventionsai.com/orchestrator"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mono text-[10px] font-medium tracking-[0.12em] text-[#7B2CFF] dark:text-[#D8B4FE] hover:underline"
                >
                  Orchestrator -&gt;
                </a>
                <a
                  href="https://hq.metaventionsai.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mono text-[10px] font-medium tracking-[0.12em] text-[#0284C7] dark:text-[#38BDF8] hover:underline"
                >
                  HQ Telemetry -&gt;
                </a>
                <a
                  href="https://horizon.metaventionsai.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mono text-[10px] font-medium tracking-[0.12em] text-[#059669] dark:text-[#10B981] hover:underline"
                >
                  Horizon -&gt;
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Direct Correspondence Panel */}
        <div className="rounded-xl bg-[#F1F3F9] dark:bg-[#080912] dark:bg-gradient-to-b dark:from-[#D7B26D]/12 dark:to-[#05060C]/95 border border-[#B08944]/30 dark:border-[#D7B26D]/30 p-6 text-center">
          <span className="mono text-[10px] font-medium tracking-[0.22em] text-[#8A682B] dark:text-[#E5C98B] uppercase block mb-2">
            DIRECT PRINCIPAL CHANNEL
          </span>
          <p className="text-lg sm:text-2xl font-semibold text-[#0B0D16] dark:text-[#F5F7FA] mb-5 tracking-tight break-all sm:break-normal">
            dicoangelo@metaventionsai.com
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href="mailto:dicoangelo@metaventionsai.com?subject=Metaventions%20AI%20-%20Strategic%20Inquiry"
              className="px-6 sm:px-8 py-3 bg-[#B08944] dark:bg-[#D7B26D] text-white dark:text-[#050508] font-semibold rounded-lg transition-all hover:bg-[#9A7432] dark:hover:bg-[#E5C98B] shadow-md mono text-[11px] tracking-[0.18em] inline-block uppercase click-feedback focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D7B26D]"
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
                className="btn-ghost-obsidian px-5 py-3 rounded-lg mono text-[11px] tracking-[0.16em] uppercase cursor-pointer click-feedback focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D7B26D]"
              >
                Send Brief Inline
              </button>
            )}
          </div>
        </div>

        <div className="mt-5 text-center">
          <span className="mono text-[10px] text-[#64748B] dark:text-[#94A3B8] tracking-[0.2em] uppercase">
            NEW YORK, NY // DIRECT FOUNDER CORRESPONDENCE
          </span>
        </div>
      </div>
    </div>
  );
};

export default InvestorsModal;
