import React from 'react';

interface MissionProps {
  onOpenVision: () => void;
}

const CONSTRAINT_PILLARS = [
  {
    kicker: '01 // THE COMPUTE TRAP',
    stage: 'PROBLEM',
    accentText: 'text-[#0284C7] dark:text-[#38BDF8]',
    stagePill:
      'bg-[#0284C7]/10 dark:bg-[#38BDF8]/12 text-[#0369A1] dark:text-[#7DD3FC] border-[#0284C7]/20 dark:border-[#38BDF8]/25',
    title: 'Beyond the prompt window.',
    body: 'Raw intelligence commoditized. Multi-agent failures now happen outside the prompt: handoff drift, context rot, and unprivileged self-review.',
    specLabel: 'FAILURE SURFACE',
    specValue: 'HANDOFF DRIFT / CONTEXT ROT',
  },
  {
    kicker: '02 // IMMUNE CONTROL PLANES',
    stage: 'CONSTRAINT SHIFT',
    accentText: 'text-[#7B2CFF] dark:text-[#D8B4FE]',
    stagePill:
      'bg-[#7B2CFF]/10 dark:bg-[#A855F7]/15 text-[#6D28D9] dark:text-[#E9D5FF] border-[#7B2CFF]/25 dark:border-[#A855F7]/30',
    title: 'Whole-graph deterministic contracts.',
    body: 'Instead of trusting loose prompt chains, Metaventions AI compiles whole-graph contracts with blast-radius gates, Hurst and MAST circuit breakers, and Darwin-Immune hazard scanning.',
    specLabel: 'ENFORCEMENT',
    specValue: 'BLAST-RADIUS + HURST / MAST',
  },
  {
    kicker: '03 // COGNITIVE EQUITY',
    stage: 'PROOF',
    accentText: 'text-[#059669] dark:text-[#10B981]',
    stagePill:
      'bg-[#059669]/10 dark:bg-[#10B981]/14 text-[#047857] dark:text-[#6EE7B7] border-[#059669]/20 dark:border-[#10B981]/28',
    title: 'Local cryptographic ownership.',
    body: 'Every research trail, audit receipt, and execution decision belongs to you locally, pinned by SHA-256 with zero vendor lock-in.',
    specLabel: 'VERIFICATION',
    specValue: 'SHA-256 LOCAL RECEIPTS',
  },
];

const Mission: React.FC<MissionProps> = ({ onOpenVision }) => {
  return (
    <section id="mission" className="section-shell relative">
      {/* Editorial Section Header */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end mb-12 lg:mb-14">
        <div className="lg:col-span-7">
          <div className="eyebrow-mono mb-5">
            <span>01 // THEORY OF CONSTRAINTS</span>
          </div>
          <h2
            className="font-editorial font-normal text-[#0B0D16] dark:text-[#F5F7FA] leading-[1.06] tracking-[-0.02em]"
            style={{ fontSize: 'clamp(34px, 4.4vw, 56px)' }}
          >
            Intelligence commoditized.
            <br />
            <span className="italic text-[#7B2CFF] dark:text-[#D8B4FE]">
              Control planes became the bottleneck.
            </span>
          </h2>
        </div>

        <div className="lg:col-span-5 lg:pb-1">
          <p className="text-[15px] sm:text-base leading-[1.68] text-[#334155] dark:text-[#94A3B8]">
            Scaling model parameters solved single-turn generation. Reliable autonomous execution now depends on the deterministic architecture governing handoffs, memory boundaries, and verification.
          </p>
        </div>
      </div>

      {/* Problem -> Constraint Shift -> Proof Pillar Triad */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 lg:gap-6">
        {CONSTRAINT_PILLARS.map((pillar) => (
          <article
            key={pillar.kicker}
            className="specular-card rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-6 transition-all duration-300"
          >
            <div>
              <div className="flex items-center justify-between gap-2 flex-nowrap mb-5">
                <span
                  className={`mono text-[9.5px] xl:text-[10px] font-semibold uppercase tracking-[0.07em] xl:tracking-[0.09em] whitespace-nowrap ${pillar.accentText}`}
                >
                  {pillar.kicker}
                </span>
                <span
                  className={`mono text-[8.5px] xl:text-[9px] font-medium uppercase tracking-[0.07em] xl:tracking-[0.08em] px-2 py-0.5 rounded-full border whitespace-nowrap shrink-0 ${pillar.stagePill}`}
                >
                  {pillar.stage}
                </span>
              </div>

              <h3 className="font-editorial text-[27px] sm:text-[30px] font-normal leading-[1.12] tracking-[-0.015em] text-[#0B0D16] dark:text-[#F5F7FA] mb-3.5">
                {pillar.title}
              </h3>

              <p className="text-[14.5px] sm:text-[15px] leading-[1.66] text-[#334155] dark:text-[#CBD5E1]">
                {pillar.body}
              </p>
            </div>

            <div className="surface-inset rounded-xl px-3.5 py-2.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-2 border border-[#0B0D16]/8 dark:border-white/[0.06]">
              <span className="mono text-[9px] uppercase tracking-[0.12em] text-[#64748B] shrink-0">
                {pillar.specLabel}
              </span>
              <span className="mono text-[9.5px] sm:text-[10px] font-medium uppercase tracking-[0.06em] text-[#0B0D16] dark:text-[#E2E8F0] sm:text-right">
                {pillar.specValue}
              </span>
            </div>
          </article>
        ))}
      </div>

      {/* Sovereign Thesis Closing Bar */}
      <div className="mt-6 sm:mt-8 surface-obsidian rounded-2xl p-5 sm:p-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
        <div className="flex items-start sm:items-center gap-4">
          <span
            aria-hidden="true"
            className="w-0.5 h-10 rounded-full bg-gradient-to-b from-[#A855F7] to-[#38BDF8] shrink-0"
          />
          <p className="font-editorial italic text-xl sm:text-2xl text-[#0B0D16] dark:text-[#F5F7FA] leading-snug">
            "We do not ship chat wrappers. We compile sovereign operating systems."
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenVision}
          className="btn-ghost-obsidian inline-flex items-center gap-2.5 px-5 py-3 rounded-xl text-[13.5px] sm:text-[14px] font-medium whitespace-nowrap cursor-pointer shrink-0"
        >
          <span>Read the Sovereign Thesis</span>
          <svg
            width="15"
            height="15"
            viewBox="0 0 16 16"
            fill="none"
            aria-hidden="true"
            className="shrink-0"
          >
            <path
              d="M3.5 8H12.5M12.5 8L8.5 4M12.5 8L8.5 12"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>
    </section>
  );
};

export default Mission;
