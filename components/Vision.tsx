import React from 'react';

interface VisionProps {
  onOpenSignUp?: () => void;
  onOpenVisionModal?: () => void;
}

const PRINCIPLES = [
  {
    code: '01',
    label: 'HUMAN AGENCY',
    title: 'Architected Over Prompted',
    body: 'Chat windows are transitional surfaces. Durable leverage comes from deterministic DAG contracts, explicit approval gates, and direct operator command.',
  },
  {
    code: '02',
    label: 'IMMUNE INTEGRITY',
    title: 'Verified Before Execution',
    body: 'Autonomous handoffs clear scope fences, Hurst and MAST stability gates, and Darwin-Immune hazard scans before touching production state.',
  },
  {
    code: '03',
    label: 'COGNITIVE EQUITY',
    title: 'Owned Locally, Proven Offline',
    body: 'Research lineage, verification logs, and decision receipts remain local-first and pinned by SHA-256 so your intelligence compounds with zero vendor lock-in.',
  },
];

const Vision: React.FC<VisionProps> = ({ onOpenSignUp, onOpenVisionModal }) => {
  return (
    <section id="vision" className="section-shell relative">
      <div className="specular-card relative overflow-hidden rounded-2xl">
        {/* Subtle Amethyst-to-Cyan Optical Halo */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-80 opacity-90 dark:opacity-100"
          style={{
            background:
              'radial-gradient(ellipse 68% 60% at 50% -6%, rgba(168, 85, 247, 0.16), rgba(56, 189, 248, 0.05) 54%, transparent 78%)',
          }}
        />

        {/* Monumental Editorial Statement */}
        <div className="relative z-10 px-6 py-14 sm:px-12 sm:py-20 lg:px-20 lg:py-24 text-center max-w-4xl mx-auto">
          <div className="flex justify-center mb-7">
            <div className="eyebrow-mono">
              <span>05 // CLOSING THESIS · COGNITIVE EQUITY</span>
            </div>
          </div>

          <h2 className="font-editorial text-[clamp(36px,5.4vw,68px)] leading-[1.04] tracking-[-0.025em] text-[#0B0D16] dark:text-[#F5F7FA] mb-7">
            Intelligence is becoming a utility.{' '}
            <span className="italic text-[#7B2CFF] dark:text-[#D8B4FE]">Sovereign control</span> is
            the enduring moat.
          </h2>

          <p className="text-base sm:text-lg leading-relaxed text-[#334155] dark:text-[#CBD5E1] max-w-2xl mx-auto mb-4">
            As model capability commoditizes, institutional advantage shifts from rented prompts to
            owned control planes: deterministic orchestration, immune verification, and local
            research lineage that compounds in your hands.
          </p>

          <p className="text-sm sm:text-base leading-relaxed text-[#64748B] dark:text-[#94A3B8] max-w-xl mx-auto mb-10">
            Cognitive Equity means every reasoning trail, contract verdict, and architectural asset
            stays inspectable, verifiable offline, and permanently under operator command.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
            {onOpenSignUp && (
              <button
                type="button"
                onClick={onOpenSignUp}
                className="btn-primary-amethyst w-full sm:w-auto px-7 py-3.5 rounded-lg mono text-[11px] font-semibold uppercase tracking-[0.18em] cursor-pointer click-feedback"
              >
                Request Architecture Access
              </button>
            )}
            {onOpenVisionModal && (
              <button
                type="button"
                onClick={onOpenVisionModal}
                className="btn-ghost-obsidian w-full sm:w-auto px-7 py-3.5 rounded-lg mono text-[11px] font-semibold uppercase tracking-[0.18em] cursor-pointer click-feedback"
              >
                Read Full Manifesto
              </button>
            )}
          </div>
        </div>

        {/* Sovereign Principles Strip */}
        <div className="relative z-10 border-t border-[#0B0D16]/10 dark:border-white/[0.085] bg-[#F8F9FC]/60 dark:bg-[#05060C]/65">
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#0B0D16]/10 dark:divide-white/[0.085]">
            {PRINCIPLES.map((item) => (
              <div key={item.code} className="p-6 sm:p-8 lg:p-9 text-left">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="mono metric-tabular text-[10px] font-semibold tracking-[0.2em] uppercase text-[#7B2CFF] dark:text-[#D8B4FE]">
                    {item.code} // {item.label}
                  </span>
                </div>
                <h3 className="font-editorial text-2xl sm:text-[26px] leading-tight text-[#0B0D16] dark:text-[#F5F7FA] mb-2.5">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Vision;
