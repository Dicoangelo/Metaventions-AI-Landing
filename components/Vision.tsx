import React, { useEffect, useRef, useState } from 'react';

interface VisionProps {
  onOpenSignUp?: () => void;
  onOpenVisionModal?: () => void;
}

const AXIOMS = [
  {
    idx: '01',
    title: 'Human Agency',
    accent: '#7B2CFF',
    text: 'Systems empower, never replace. Every agentic workflow is inspectable, modular, and governed by direct operator oversight.',
  },
  {
    idx: '02',
    title: 'Sovereign Autonomy',
    accent: '#18E6FF',
    text: 'Your data, your logic, your assets. Private local-first stacks ensure your intelligence remains strictly yours.',
  },
  {
    idx: '03',
    title: 'Architected Over Prompted',
    accent: '#FF3DF2',
    text: 'Chat boxes are transitional UI. True leverage comes from deterministic routing, persistent context, and multi-agent choreography.',
  },
  {
    idx: '04',
    title: 'Coherence At Scale',
    accent: '#00FFC6',
    text: 'Intelligence compounds when every instrument shares one living topology, from personal command decks to enterprise operating systems.',
  },
];

const HORIZON = [
  {
    phase: 'PHASE I',
    title: 'Foundation',
    status: 'COMPLETE',
    color: '#00FFC6',
    desc: 'Private substrates, local-first memory architectures, and sovereign identity systems.',
  },
  {
    phase: 'PHASE II',
    title: 'Orchestration',
    status: 'ACTIVE',
    color: '#18E6FF',
    desc: 'Live 12-node autonomous fleet, MCP command interfaces, and human-in-the-loop intent weaving.',
  },
  {
    phase: 'PHASE III',
    title: 'Structura OS',
    status: 'ARCHITECTING',
    color: '#7B2CFF',
    desc: 'Unified reactive operating environment where vision materializes directly into executable infrastructure.',
  },
];

const Vision: React.FC<VisionProps> = ({ onOpenSignUp, onOpenVisionModal }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="vision" ref={sectionRef} className="py-16 sm:py-24 lg:py-32 relative">
      {/* Header */}
      <div
        className={`flex flex-col md:flex-row justify-between items-start md:items-end mb-12 sm:mb-16 border-b border-black/10 dark:border-white/10 pb-8 transition-colors duration-500 reveal-hidden ${
          isVisible ? 'reveal-visible' : ''
        }`}
      >
        <div className="max-w-3xl mb-5 md:mb-0">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-6 sm:w-8 h-[1px] bg-[#FF3DF2]"></div>
            <span className="mono text-[#FF3DF2] text-[9px] sm:text-[10px] font-black tracking-[0.35em] uppercase">
              SYSTEM_PHILOSOPHY // EST_2025
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tighter leading-[0.95] text-black dark:text-white">
            Intelligence, <span className="sovereign-spectrum italic">Architected.</span>
          </h2>
        </div>

        <div className="mono text-[8px] sm:text-[9px] text-black/50 dark:text-white/50 text-left md:text-right font-black tracking-[0.22em] uppercase leading-relaxed">
          MANHATTAN, NY<br />
          SOVEREIGN_MANIFESTO_V2
        </div>
      </div>

      {/* Original Vision Thesis + 4 Sovereign Axioms */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mb-10 sm:mb-12">
        <div
          className={`lg:col-span-5 flex flex-col justify-between space-y-6 reveal-hidden ${
            isVisible ? 'reveal-visible' : ''
          }`}
          style={{ transitionDelay: '100ms' }}
        >
          <div className="space-y-6">
            <p className="text-xl sm:text-2xl lg:text-[26px] text-black dark:text-white leading-snug font-light tracking-tight border-l-2 border-[#7B2CFF] pl-5 sm:pl-6">
              The future of software is not a set of buttons; it is a partner in creation. The user remains the central architect, with AI acting as the weaver of intent.
            </p>
            <p className="text-sm sm:text-base text-black/70 dark:text-white/70 leading-relaxed font-medium">
              Metaventions AI was founded on a clear premise: as intelligence embeds into every layer of work and creation, priority must return to human agency and private ownership of your cognitive stack.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            {onOpenSignUp && (
              <button
                type="button"
                onClick={onOpenSignUp}
                className="px-6 py-3 bg-black dark:bg-white text-white dark:text-black hover:bg-[#7B2CFF] dark:hover:bg-[#7B2CFF] dark:hover:text-white rounded-sm mono text-[9px] sm:text-[10px] font-black uppercase tracking-[0.28em] transition-colors cursor-pointer click-feedback"
              >
                Request Early Access
              </button>
            )}
            {onOpenVisionModal && (
              <button
                type="button"
                onClick={onOpenVisionModal}
                className="px-5 py-3 glass-slab border border-black/15 dark:border-white/20 hover:border-[#7B2CFF] rounded-sm mono text-[9px] sm:text-[10px] font-black uppercase tracking-[0.22em] text-black dark:text-white hover:text-[#7B2CFF] dark:hover:text-[#18E6FF] transition-colors cursor-pointer click-feedback"
              >
                Open Full Brief
              </button>
            )}
          </div>
        </div>

        <div
          className={`lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 reveal-hidden ${
            isVisible ? 'reveal-visible' : ''
          }`}
          style={{ transitionDelay: '200ms' }}
        >
          {AXIOMS.map((item) => (
            <div
              key={item.idx}
              className="glass-slab-floating p-5 sm:p-6 rounded-sm border border-black/10 dark:border-white/10 hover:border-[#7B2CFF]/45 transition-all"
            >
              <div className="flex items-center gap-2.5 mb-3">
                <span
                  className="w-2 h-2 rounded-full shrink-0"
                  style={{ backgroundColor: item.accent, boxShadow: `0 0 8px ${item.accent}` }}
                ></span>
                <span className="mono text-[9px] font-black tracking-[0.25em] text-black/45 dark:text-white/45 uppercase">
                  AXIOM_{item.idx}
                </span>
              </div>
              <h3 className="mono text-xs sm:text-sm font-black uppercase tracking-[0.16em] text-black dark:text-white mb-2">
                {item.title}
              </h3>
              <p className="text-xs sm:text-sm text-black/70 dark:text-white/70 leading-relaxed font-light">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* 2025 - 2027 Sovereign Roadmap Bar */}
      <div
        className={`rounded-sm bg-[#05070D] border border-black/15 dark:border-white/15 overflow-hidden shadow-2xl reveal-hidden ${
          isVisible ? 'reveal-visible' : ''
        }`}
        style={{ transitionDelay: '300ms' }}
      >
        <div className="h-[2px] w-full bg-gradient-to-r from-[#00FFC6] via-[#18E6FF] to-[#7B2CFF]"></div>
        <div className="px-5 sm:px-7 py-4 border-b border-white/10 flex flex-wrap items-center justify-between gap-2 bg-[#080B14]">
          <span className="mono text-[9px] sm:text-[10px] font-black tracking-[0.3em] uppercase text-white/90">
            ARCHITECTURAL HORIZON // 2025 - 2027
          </span>
          <span className="mono text-[8px] sm:text-[9px] font-black tracking-[0.25em] uppercase text-[#18E6FF]">
            BUILDING THE FOUNDATIONAL PROTOCOLS
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/10">
          {HORIZON.map((step) => (
            <div key={step.phase} className="p-5 sm:p-7">
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="mono text-[9px] font-black tracking-[0.24em] text-white/55">
                  {step.phase}
                </span>
                <span
                  className="mono text-[8px] font-black tracking-[0.2em] px-2 py-0.5 rounded-[2px] bg-white/10"
                  style={{ color: step.color }}
                >
                  {step.status}
                </span>
              </div>
              <h3 className="text-lg sm:text-xl font-black text-white tracking-tight mb-2">
                {step.title}
              </h3>
              <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-light">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Vision;
