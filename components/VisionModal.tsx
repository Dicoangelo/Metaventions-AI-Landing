import React, { useState, useEffect } from 'react';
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
    accent: '#7B2CFF',
    body: 'Systems empower rather than replace. Every agentic workflow is inspectable, modular, and governed by direct human oversight.',
  },
  {
    idx: '02',
    title: 'Sovereign Autonomy',
    accent: '#18E6FF',
    body: 'Your data, your logic, your memory, your assets. Private local-first stacks ensure your cognitive capital remains strictly your own.',
  },
  {
    idx: '03',
    title: 'Architected Over Prompted',
    accent: '#FF3DF2',
    body: 'Chat boxes are transitional UI. True leverage comes from deterministic routing, persistent context substrates, and multi-agent choreography.',
  },
  {
    idx: '04',
    title: 'Coherence At Scale',
    accent: '#00FFC6',
    body: 'Intelligence compounds when every instrument shares one living topology, from personal command decks to enterprise operating systems.',
  },
];

const HORIZON = [
  {
    phase: 'PHASE I // FOUNDATION',
    status: 'COMPLETE',
    statusColor: '#00FFC6',
    summary: 'Private substrates, local-first memory architectures, and sovereign identity systems.',
  },
  {
    phase: 'PHASE II // ORCHESTRATION',
    status: 'ACTIVE',
    statusColor: '#18E6FF',
    summary: 'Live 12-node autonomous agent fleet, MCP command interfaces, and human-in-the-loop intent weaving.',
  },
  {
    phase: 'PHASE III // STRUCTURA OS',
    status: 'ARCHITECTING',
    statusColor: '#7B2CFF',
    summary: 'Unified reactive operating environment where vision materializes directly into executable infrastructure.',
  },
];

const VisionModal: React.FC<VisionModalProps> = ({ isOpen, onClose, onOpenSignUp }) => {
  const [syncing, setSyncing] = useState(true);
  const modalRef = useModalA11y(isOpen, onClose);

  useEffect(() => {
    if (isOpen) {
      setSyncing(true);
      const timer = setTimeout(() => setSyncing(false), 180);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleWatchFilm = () => {
    onClose();
    window.setTimeout(() => {
      document.getElementById('showcase')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      window.setTimeout(() => {
        window.dispatchEvent(new CustomEvent('metaventions:play-film'));
      }, 450);
    }, 100);
  };

  return (
    <div
      ref={modalRef}
      role="dialog"
      aria-modal="true"
      aria-label="Vision Manifesto"
      onClick={onClose}
      className="fixed inset-0 z-[110] flex items-center justify-center p-4 sm:p-6 bg-black/70 backdrop-blur-md transition-opacity duration-200"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-5xl glass-modal rounded-sm p-6 sm:p-10 lg:p-14 relative overflow-y-auto max-h-[90vh] shadow-2xl min-h-[460px] animate-in fade-in zoom-in-95 duration-200 ease-out"
      >
        <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-[#FF3DF2] via-[#7B2CFF] to-[#18E6FF] z-30"></div>

        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute top-4 sm:top-6 right-4 sm:right-8 mono text-black/40 dark:text-white/40 hover:text-[#7B2CFF] dark:hover:text-[#18E6FF] text-2xl transition-colors click-feedback z-30 cursor-pointer"
        >
          ×
        </button>

        {/* Sync Layer */}
        <div
          className={`absolute inset-0 flex flex-col items-center justify-center p-6 sm:p-16 transition-opacity duration-300 z-10 ${
            syncing ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        >
          <div className="w-8 h-8 border-2 border-black/10 dark:border-white/10 border-t-[#7B2CFF] rounded-full animate-spin mb-10"></div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full opacity-10">
            <div className="h-32 w-full skeleton-shimmer rounded-sm"></div>
            <div className="h-32 w-full skeleton-shimmer rounded-sm hidden sm:block"></div>
          </div>
        </div>

        {/* Content Layer */}
        <div className={`transition-all duration-300 ${syncing ? 'opacity-0 scale-98' : 'opacity-100 scale-100'}`}>
          {/* Header with Black Amethyst Crest */}
          <div className="flex flex-col items-center text-center mb-8 sm:mb-10">
            <div className="inline-flex items-center gap-3 px-3.5 py-1.5 rounded-sm border border-black/10 dark:border-white/15 bg-black/[0.03] dark:bg-white/[0.04] mb-5">
              <img
                src="/black-amethyst/crest.webp"
                alt="Metaventions AI Crest"
                className="w-5 h-5 rounded-[2px] object-cover border border-[#7B2CFF]/50"
              />
              <span className="mono text-[9px] font-black tracking-[0.35em] text-[#7B2CFF] dark:text-[#18E6FF] uppercase">
                SYSTEM_PHILOSOPHY // EST_2025
              </span>
            </div>

            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black text-black dark:text-white tracking-tighter leading-none mb-4">
              Intelligence, <span className="sovereign-spectrum italic">Architected.</span>
            </h2>

            <p className="max-w-3xl text-base sm:text-lg lg:text-xl text-black/80 dark:text-white/85 font-light leading-relaxed">
              The future of software is not a set of buttons; it is a partner in creation. The human remains the central architect, with autonomous systems weaving intent into working infrastructure.
            </p>
          </div>

          {/* 4 Sovereign Pillars */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 mb-8">
            {PILLARS.map((pillar) => (
              <div
                key={pillar.idx}
                className="p-5 sm:p-6 rounded-sm bg-black/[0.03] dark:bg-white/[0.04] border border-black/10 dark:border-white/10 hover:border-[#7B2CFF]/40 transition-colors"
              >
                <div className="flex items-center gap-2.5 mb-2.5">
                  <span
                    className="w-2 h-2 rounded-full shrink-0"
                    style={{ backgroundColor: pillar.accent, boxShadow: `0 0 8px ${pillar.accent}` }}
                  ></span>
                  <span className="mono text-[9px] font-black tracking-[0.25em] uppercase text-black/45 dark:text-white/45">
                    AXIOM_{pillar.idx}
                  </span>
                </div>
                <h3 className="mono text-xs sm:text-sm font-black uppercase tracking-[0.18em] text-black dark:text-white mb-2">
                  {pillar.title}
                </h3>
                <p className="text-xs sm:text-sm text-black/70 dark:text-white/70 leading-relaxed">
                  {pillar.body}
                </p>
              </div>
            ))}
          </div>

          {/* Evolution Horizon (2025 -> 2027) */}
          <div className="rounded-sm bg-[#05070D] border border-white/15 p-5 sm:p-6 mb-8 text-white">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-4 border-b border-white/10">
              <span className="mono text-[9px] font-black tracking-[0.3em] uppercase text-[#18E6FF]">
                ARCHITECTURAL HORIZON // 2025 - 2027
              </span>
              <span className="mono text-[8px] font-bold tracking-[0.24em] uppercase text-white/50">
                MANHATTAN, NY
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {HORIZON.map((step) => (
                <div key={step.phase} className="p-3.5 rounded-sm bg-white/[0.03] border border-white/10">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="mono text-[8px] font-black tracking-[0.18em] text-white/85">
                      {step.phase}
                    </span>
                    <span
                      className="mono text-[7px] font-black tracking-[0.18em] px-1.5 py-0.5 rounded-[2px] bg-white/10"
                      style={{ color: step.statusColor }}
                    >
                      {step.status}
                    </span>
                  </div>
                  <p className="text-xs text-white/70 leading-relaxed">{step.summary}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Action Footer */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-5 border-t border-black/10 dark:border-white/10">
            <span className="mono text-[8px] sm:text-[9px] text-black/50 dark:text-white/50 tracking-[0.28em] uppercase font-bold">
              METAVENTIONS AI // LET THE INVENTION BE HIDDEN IN YOUR VISION
            </span>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleWatchFilm}
                className="px-4 py-2.5 rounded-sm border border-black/15 dark:border-white/20 text-black dark:text-white hover:border-[#7B2CFF] hover:text-[#7B2CFF] dark:hover:border-[#18E6FF] dark:hover:text-[#18E6FF] mono text-[9px] font-black uppercase tracking-[0.22em] transition-colors cursor-pointer click-feedback"
              >
                Watch 42s Film
              </button>
              {onOpenSignUp && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenSignUp();
                  }}
                  className="px-5 py-2.5 rounded-sm bg-black dark:bg-white text-white dark:text-black hover:bg-[#7B2CFF] dark:hover:bg-[#7B2CFF] dark:hover:text-white mono text-[9px] font-black uppercase tracking-[0.26em] transition-colors cursor-pointer click-feedback"
                >
                  Request Early Access
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VisionModal;
