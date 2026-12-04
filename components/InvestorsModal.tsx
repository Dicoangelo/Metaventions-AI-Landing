import React, { useState, useEffect } from 'react';
import { useModalA11y } from '../hooks/useModalA11y';

interface InvestorsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenContact?: () => void;
  isDarkMode?: boolean;
}

const InvestorsModal: React.FC<InvestorsModalProps> = ({ isOpen, onClose, onOpenContact }) => {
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

  return (
    <div
      ref={modalRef}
      role="dialog"
      aria-modal="true"
      aria-label="Investors"
      onClick={onClose}
      className="fixed inset-0 z-[110] flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-md transition-opacity duration-200"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-4xl bg-[#070912]/96 border border-[#D7B26D]/45 text-white rounded-sm p-6 sm:p-8 lg:p-10 relative overflow-y-auto max-h-[90vh] shadow-[0_0_90px_rgba(215,178,109,0.28)] min-h-[440px] animate-in zoom-in-95 duration-200 ease-out"
      >
        <div className="absolute top-0 left-0 w-full h-[4px] bg-gradient-to-r from-[#D7B26D] via-[#F9D976] to-[#B38728] z-30"></div>

        <button
          onClick={onClose}
          className="absolute top-4 sm:top-6 right-4 sm:right-8 mono text-[#D7B26D] hover:text-white text-2xl sm:text-3xl transition-colors click-feedback z-30 cursor-pointer"
          aria-label="Close Investors Portal"
        >
          ×
        </button>

        {/* Sync Layer */}
        <div
          className={`absolute inset-0 flex flex-col items-center justify-center p-6 sm:p-16 transition-opacity duration-300 z-10 ${
            syncing ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        >
          <div className="w-8 sm:w-10 h-8 sm:h-10 border-4 border-[#D7B26D]/15 border-t-[#D7B26D] rounded-full animate-spin mb-8"></div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full opacity-10">
            <div className="h-44 w-full skeleton-shimmer rounded-sm"></div>
            <div className="h-44 w-full skeleton-shimmer rounded-sm hidden sm:block"></div>
          </div>
        </div>

        {/* Content Layer */}
        <div className={`transition-all duration-300 ${syncing ? 'opacity-0 scale-98' : 'opacity-100 scale-100'}`}>
          <div className="mb-6 sm:mb-8 text-center flex flex-col items-center">
            <div className="inline-flex items-center gap-3 px-3.5 py-1.5 rounded-sm border border-[#D7B26D]/35 bg-[#D7B26D]/10 mb-4">
              <img
                src="/black-amethyst/crest.webp"
                alt="Metaventions AI Crest"
                className="w-5 h-5 rounded-[2px] object-cover border border-[#D7B26D]/50"
              />
              <span className="mono text-[9px] sm:text-[10px] font-black tracking-[0.45em] text-[#F9D976] uppercase">
                PRIVATE TIER // SYNERGY
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tighter leading-none">
              Architected <span className="gold-spectrum italic">Intelligence.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mb-7">
            <div className="space-y-5">
              <p className="text-xl sm:text-2xl lg:text-3xl text-white font-bold leading-tight tracking-tight border-l-4 border-[#D7B26D] pl-5 sm:pl-7">
                Building the sovereign infrastructure of the <span className="text-[#F9D976]">Agentic Age.</span>
              </p>
              <div className="grid grid-cols-3 gap-2 pt-2">
                <div className="p-3 rounded-sm bg-white/[0.04] border border-[#D7B26D]/20 text-center">
                  <div className="mono text-sm font-black text-[#F9D976]">2025</div>
                  <div className="mono text-[8px] tracking-[0.2em] text-white/55 uppercase mt-0.5">Founded</div>
                </div>
                <div className="p-3 rounded-sm bg-white/[0.04] border border-[#D7B26D]/20 text-center">
                  <div className="mono text-sm font-black text-white">12</div>
                  <div className="mono text-[8px] tracking-[0.2em] text-white/55 uppercase mt-0.5">Live Nodes</div>
                </div>
                <div className="p-3 rounded-sm bg-white/[0.04] border border-[#D7B26D]/20 text-center">
                  <div className="mono text-sm font-black text-[#18E6FF]">NYC</div>
                  <div className="mono text-[8px] tracking-[0.2em] text-white/55 uppercase mt-0.5">Studio HQ</div>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="p-5 rounded-sm bg-white/[0.04] border border-white/10">
                <h3 className="mono text-xs font-black tracking-[0.25em] text-[#F9D976] uppercase mb-2">
                  Architectural Moat
                </h3>
                <p className="text-white/80 text-sm sm:text-base leading-relaxed font-light">
                  Proprietary sovereign OS architectures, deterministic multi-agent orchestration substrates, and human-first control surfaces engineered for full institutional and individual ownership.
                </p>
              </div>
              <div className="p-5 rounded-sm bg-white/[0.04] border border-white/10">
                <h3 className="mono text-xs font-black tracking-[0.25em] text-[#18E6FF] uppercase mb-2">
                  Live Production Proof
                </h3>
                <p className="text-white/80 text-sm sm:text-base leading-relaxed font-light">
                  Active 12-agent command fleet, custom MCP toolkits, and deployed software surfaces already running in daily operator workflows.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-b from-[#D7B26D]/12 to-black/50 border border-[#D7B26D]/40 p-5 sm:p-7 text-center rounded-sm shadow-2xl">
            <h3 className="mono text-[9px] sm:text-[10px] font-black tracking-[0.35em] text-[#F9D976] uppercase mb-2">
              DIRECT_INQUIRY
            </h3>
            <p className="text-lg sm:text-2xl font-black text-white mb-5 tracking-tight break-all sm:break-normal">
              dicoangelo@metaventionsai.com
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <a
                href="mailto:dicoangelo@metaventionsai.com?subject=Metaventions%20AI%20-%20Investor%20Inquiry"
                className="px-7 sm:px-10 py-3.5 sm:py-4 bg-[#D7B26D] text-[#05070D] font-black rounded-sm transition-all hover:bg-[#F9D976] hover:shadow-[0_0_30px_rgba(215,178,109,0.45)] shadow-xl mono text-[10px] sm:text-[11px] tracking-[0.28em] inline-block uppercase click-feedback"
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
                  className="px-6 py-3.5 sm:py-4 border border-[#D7B26D]/45 text-[#F9D976] hover:bg-[#D7B26D]/15 font-black rounded-sm mono text-[10px] tracking-[0.24em] uppercase transition-all cursor-pointer click-feedback"
                >
                  Send Brief Inline
                </button>
              )}
            </div>
          </div>

          <div className="mt-6 text-center">
            <span className="mono text-[8px] sm:text-[9px] text-[#D7B26D]/60 tracking-[0.32em] uppercase">
              Private Tier // SECURED_CHANNEL_01
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InvestorsModal;
