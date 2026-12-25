import React, { useEffect, useState } from 'react';
import Reveal from './Reveal';

interface VisionProps {
  onOpenSignUp?: () => void;
  onOpenVisionModal?: () => void;
}

type PrincipleIconId = 'control-plane' | 'graph' | 'ventures';

interface SovereignPrinciple {
  code: string;
  icon: PrincipleIconId;
  label: string;
  title: string;
  accentVar: string;
  body: string;
}

const PRINCIPLES: SovereignPrinciple[] = [
  {
    code: '01',
    icon: 'control-plane',
    label: 'HUMAN AGENCY',
    title: 'Architected Over Prompted',
    accentVar: 'var(--accent-amethyst)',
    body: 'Chat windows are transitional surfaces. Durable leverage comes from deterministic DAG contracts, explicit approval gates, and direct operator command.',
  },
  {
    code: '02',
    icon: 'graph',
    label: 'IMMUNE INTEGRITY',
    title: 'Verified Before Execution',
    accentVar: 'var(--accent-cyan)',
    body: 'Autonomous handoffs clear scope fences, Hurst and MAST stability gates, and Metaventions BoundaryCore hazard scans before touching production state.',
  },
  {
    code: '03',
    icon: 'ventures',
    label: 'COGNITIVE EQUITY',
    title: 'Owned Locally, Proven Offline',
    accentVar: 'var(--accent-teal)',
    body: 'Research lineage, verification logs, and decision receipts remain local-first and pinned by SHA-256 so your intelligence compounds with zero vendor lock-in.',
  },
];

const Vision: React.FC<VisionProps> = ({ onOpenSignUp, onOpenVisionModal }) => {
  const [activeCode, setActiveCode] = useState<string | null>(null);
  const [failedAnimatedIcons, setFailedAnimatedIcons] = useState<Record<string, boolean>>({});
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

  return (
    <section id="vision" className="section-shell relative">
      {/* Sharp-Edged Architectural Monolith Slab */}
      <Reveal delayMs={0}>
        <div className="plane-card glass-slab-floating relative overflow-hidden rounded-sm">
        {/* Top 2px Prismatic Edge Beam */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-[2px] z-20"
          style={{
            background:
              'linear-gradient(90deg, var(--accent-cyan) 0%, var(--accent-amethyst) 50%, var(--accent-magenta) 100%)',
          }}
        />

        {/* Luminous Atmospheric Optical Halo (Polarized in Dark Obsidian & Light Alabaster) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-80 opacity-90"
          style={{
            background:
              'radial-gradient(ellipse 68% 58% at 50% -4%, var(--plane-glow) 0%, transparent 76%)',
          }}
        />

        {/* Architectural Vertical Guide Planes Framing the Statement Thesis */}
        <div className="relative z-10 px-4 sm:px-10 lg:px-16">
          <div className="lg:border-x lg:border-[var(--border-hairline)] px-4 py-14 sm:px-10 sm:py-20 lg:px-16 lg:py-24 text-center max-w-4xl mx-auto relative">
            {/* Corner Precision Hairline Ticks on Desktop */}
            <span
              aria-hidden="true"
              className="hidden lg:block absolute top-6 left-6 w-3 h-3 border-t border-l border-[var(--accent-cyan)] opacity-70"
            />
            <span
              aria-hidden="true"
              className="hidden lg:block absolute top-6 right-6 w-3 h-3 border-t border-r border-[var(--accent-amethyst)] opacity-70"
            />

            <div className="flex justify-center mb-7">
              <div className="arch-kicker">
                <span className="arch-dash" aria-hidden="true" />
                <span>06 // CLOSING THESIS · COGNITIVE EQUITY</span>
              </div>
            </div>

            <h2 className="text-[clamp(32px,5.2vw,66px)] font-black leading-[1.0] tracking-[-0.04em] text-[var(--ink-primary)] mb-7">
              Intelligence is becoming a utility.{' '}
              <span className="font-editorial italic font-normal sovereign-spectrum text-[1.08em]">
                Sovereign control
              </span>{' '}
              is the enduring moat.
            </h2>

            <p className="text-base sm:text-lg leading-relaxed text-[var(--ink-secondary)] max-w-2xl mx-auto mb-4">
              As model capability commoditizes, institutional advantage shifts from rented prompts
              to owned control planes: deterministic orchestration, immune verification, and local
              research lineage that compounds in your hands.
            </p>

            <p className="text-sm sm:text-base leading-relaxed text-[var(--ink-muted)] max-w-xl mx-auto mb-10">
              Cognitive Equity means every reasoning trail, contract verdict, and architectural
              asset stays inspectable, verifiable offline, and permanently under operator command.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
              {onOpenSignUp && (
                <button
                  type="button"
                  onClick={onOpenSignUp}
                  className="btn-inverse-primary w-full sm:w-auto px-7 py-3.5 rounded-sm mono text-[11px] font-bold uppercase tracking-[0.18em] cursor-pointer click-feedback"
                >
                  Request Architecture Access
                </button>
              )}
              {onOpenVisionModal && (
                <button
                  type="button"
                  onClick={onOpenVisionModal}
                  className="btn-plane-ghost w-full sm:w-auto px-7 py-3.5 rounded-sm mono text-[11px] font-bold uppercase tracking-[0.18em] cursor-pointer click-feedback"
                >
                  Read Full Manifesto
                </button>
              )}
            </div>
          </div>
        </div>

        {/* 3-Column Sovereign Principles Matrix */}
        <div className="relative z-10 border-t border-[var(--border-hairline)] bg-[var(--plane-inset)]">
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[var(--border-hairline)]">
            {PRINCIPLES.map((item, idx) => {
              const isActive = activeCode === item.code;
              const useAnimatedIcon =
                isActive && !prefersReducedMotion && !failedAnimatedIcons[item.icon];
              const iconSrc = useAnimatedIcon
                ? `/black-amethyst/icons/animated/${item.icon}.webp`
                : `/black-amethyst/icons/${item.icon}.webp`;

              return (
                <Reveal key={item.code} delayMs={idx * 75} className="h-full">
                  <div
                    tabIndex={0}
                    onMouseEnter={() => setActiveCode(item.code)}
                    onMouseLeave={() =>
                      setActiveCode((prev) => (prev === item.code ? null : prev))
                    }
                    onFocus={() => setActiveCode(item.code)}
                    onBlur={() =>
                      setActiveCode((prev) => (prev === item.code ? null : prev))
                    }
                    className="group h-full p-5 sm:p-8 lg:p-9 text-left relative transition-colors duration-200 hover:bg-[var(--plane-elevated)]/40 focus-visible:bg-[var(--plane-elevated)]/40 focus-visible:outline-none"
                  >
                  <div className="flex items-center gap-3 mb-4">
                    <div
                      className="amethyst-icon-tile rounded-[3px] shrink-0"
                      style={{ width: 26, height: 26 }}
                    >
                      <img
                        src={iconSrc}
                        alt=""
                        aria-hidden="true"
                        width={26}
                        height={26}
                        loading="lazy"
                        decoding="async"
                        onError={() => {
                          if (useAnimatedIcon) {
                            setFailedAnimatedIcons((prev) =>
                              prev[item.icon] ? prev : { ...prev, [item.icon]: true }
                            );
                          }
                        }}
                        className="amethyst-icon-img select-none"
                      />
                    </div>
                    <div className="flex items-center gap-2 min-w-0">
                      <span
                        aria-hidden="true"
                        className="w-3.5 h-[1.5px] shrink-0"
                        style={{ backgroundColor: item.accentVar }}
                      />
                      <span
                        className="mono metric-tabular text-[9.5px] lg:text-[10px] font-bold tracking-[0.15em] lg:tracking-[0.18em] uppercase"
                        style={{ color: item.accentVar }}
                      >
                        {item.code} // {item.label}
                      </span>
                    </div>
                  </div>
                  <h3 className="text-xl sm:text-[22px] font-extrabold leading-tight tracking-[-0.025em] text-[var(--ink-primary)] mb-2.5">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {item.body}
                  </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
        </div>
      </Reveal>
    </section>
  );
};

export default Vision;
