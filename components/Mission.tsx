import React, { useEffect, useState } from 'react';
import Reveal from './Reveal';

interface MissionProps {
  onOpenVision: () => void;
}

type MissionIconId = 'flow' | 'immune' | 'kernel';

interface ConstraintPillar {
  kicker: string;
  stage: string;
  icon: MissionIconId;
  accentVar: string;
  title: string;
  body: string;
  specLabel: string;
  specValue: string;
}

const CONSTRAINT_PILLARS: ConstraintPillar[] = [
  {
    kicker: '01 // THE COMPUTE TRAP',
    stage: 'PROBLEM',
    icon: 'flow',
    accentVar: 'var(--accent-cyan)',
    title: 'Beyond the prompt window.',
    body: 'Raw intelligence commoditized. Multi-agent failures now happen outside the prompt: handoff drift, context rot, and unprivileged self-review.',
    specLabel: 'FAILURE SURFACE',
    specValue: 'HANDOFF DRIFT / CONTEXT ROT',
  },
  {
    kicker: '02 // IMMUNE CONTROL PLANES',
    stage: 'CONSTRAINT SHIFT',
    icon: 'immune',
    accentVar: 'var(--accent-amethyst)',
    title: 'Whole-graph deterministic contracts.',
    body: 'Instead of trusting loose prompt chains, Metaventions AI compiles whole-graph contracts with blast-radius gates, Hurst and MAST circuit breakers, and Metaventions BoundaryCore verification (mlock-lease + SIGTHRASH v2).',
    specLabel: 'ENFORCEMENT',
    specValue: 'BLAST-RADIUS + HURST / MAST',
  },
  {
    kicker: '03 // COGNITIVE EQUITY',
    stage: 'PROOF',
    icon: 'kernel',
    accentVar: 'var(--accent-teal)',
    title: 'Local cryptographic ownership.',
    body: 'Every research trail, audit receipt, and execution decision belongs to you locally, pinned by SHA-256 with zero vendor lock-in.',
    specLabel: 'VERIFICATION',
    specValue: 'SHA-256 LOCAL RECEIPTS',
  },
];

const STACK_LAYERS = [
  {
    idx: 'L-01',
    label: 'SOVEREIGN RUNTIME',
    desc: 'Private stack control',
    accentVar: 'var(--accent-cyan)',
  },
  {
    idx: 'L-02',
    label: 'IMMUNE HARNESS',
    desc: 'Blast-radius circuit gates',
    accentVar: 'var(--accent-amethyst)',
  },
  {
    idx: 'L-03',
    label: 'HUMAN INTENT',
    desc: 'Operator-first control loop',
    accentVar: 'var(--accent-magenta)',
  },
];

const Mission: React.FC<MissionProps> = ({ onOpenVision }) => {
  const [activePillarKicker, setActivePillarKicker] = useState<string | null>(null);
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
    <section id="mission" className="section-shell relative overflow-hidden">
      {/* Structural Vertical Hairline Planes (895bc12 architectural DNA) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-1/4 w-px h-full bg-gradient-to-b from-transparent via-[var(--border-hairline)] to-transparent hidden lg:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-[3%] w-px h-full bg-gradient-to-b from-transparent via-[var(--border-hairline)] to-transparent hidden xl:block"
      />

      {/* Top Band: 2-Column Architectural Editorial + Floating Beam Slab */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center relative z-10 mb-12 lg:mb-14">
        <div className="lg:col-span-6 space-y-6">
          <div className="flex items-center gap-3">
            <span className="arch-dash" aria-hidden="true" />
            <span
              className="mono font-black text-[10px] uppercase tracking-[0.24em]"
              style={{ color: 'var(--accent-amethyst)' }}
            >
              01 // THEORY OF CONSTRAINTS
            </span>
          </div>

          <h2
            className="font-black tracking-[-0.04em] leading-[0.98] text-[var(--ink-primary)] transition-colors duration-300"
            style={{ fontSize: 'clamp(32px, 4.4vw, 58px)' }}
          >
            Intelligence commoditized.
            <br />
            <span className="font-editorial italic font-normal sovereign-spectrum pr-1 text-[1.08em]">
              Control planes became the bottleneck.
            </span>
          </h2>

          <p
            className="font-editorial italic text-xl sm:text-2xl text-[var(--ink-primary)] leading-snug max-w-xl border-l-2 pl-5 sm:pl-7 transition-colors duration-300"
            style={{ borderColor: 'var(--accent-cyan)' }}
          >
            "We do not ship chat wrappers. We compile sovereign operating systems."
          </p>

          <div>
            <button
              type="button"
              onClick={onOpenVision}
              className="btn-plane-ghost inline-flex items-center gap-2.5 px-5 py-3 rounded-sm mono text-[10.5px] font-bold uppercase tracking-[0.18em] whitespace-nowrap cursor-pointer click-feedback group"
            >
              <span>READ THE SOVEREIGN THESIS</span>
              <svg
                width="14"
                height="14"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
                className="shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
              >
                <path
                  d="M3.5 8H12.5M12.5 8L8.5 4M12.5 8L8.5 12"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Right Architectural Floating Plane with Luminous Vertical Prismatic Edge Beam */}
        <div className="lg:col-span-6">
          <div className="glass-slab-floating rounded-[3px] p-6 sm:p-8 lg:p-10 relative overflow-hidden">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 left-0 w-1 h-full z-10"
              style={{ background: 'var(--edge-beam-v)' }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 left-0 w-12 h-full blur-2xl opacity-14 dark:opacity-22"
              style={{ background: 'var(--edge-beam-v)' }}
            />

            <p className="text-base sm:text-lg lg:text-[21px] text-[var(--ink-primary)] leading-[1.45] font-light tracking-[-0.015em] mb-4 sm:mb-5">
              Scaling model parameters solved single-turn generation. Reliable autonomous execution now depends on{' '}
              <span className="compute-halo font-black">deterministic control planes</span>{' '}
              governing handoffs, memory boundaries, and cryptographic verification.
            </p>

            <p className="text-sm sm:text-[15px] text-[var(--ink-secondary)] leading-[1.65] font-medium mb-6">
              Metaventions AI builds operator-owned multi-agent infrastructure where architectural constraints replace fragile prompt chains, turning high-stakes execution into verifiable engineering.
            </p>

            {/* 3-Layer Sovereign Stack Readout (zero colored dots, machined hairlines only) */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-5 border-t border-[var(--border-hairline)]">
              {STACK_LAYERS.map((layer) => (
                <div key={layer.idx} className="plane-inset rounded-sm p-3">
                  <div className="flex items-center gap-2 mb-1.5">
                    <span
                      aria-hidden="true"
                      className="w-3.5 h-[1.5px] shrink-0"
                      style={{ backgroundColor: layer.accentVar }}
                    />
                    <span className="mono metric-tabular text-[9px] font-bold tracking-[0.16em] text-[var(--ink-muted)]">
                      {layer.idx}
                    </span>
                  </div>
                  <div className="mono text-[9.5px] font-black tracking-[0.12em] text-[var(--ink-primary)] uppercase">
                    {layer.label}
                  </div>
                  <div className="text-[11px] text-[var(--ink-secondary)] mt-0.5 leading-snug">
                    {layer.desc}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Band: 3-Pillar Theory of Constraints Narrative */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 lg:gap-6 relative z-10">
        {CONSTRAINT_PILLARS.map((pillar, idx) => {
          const isActive = activePillarKicker === pillar.kicker;
          const useAnimatedIcon =
            isActive && !prefersReducedMotion && !failedAnimatedIcons[pillar.icon];
          const iconSrc = useAnimatedIcon
            ? `/black-amethyst/icons/animated/${pillar.icon}.webp`
            : `/black-amethyst/icons/${pillar.icon}.webp`;

          return (
            <Reveal key={pillar.kicker} delayMs={idx * 75} className="h-full">
              <article
                tabIndex={0}
                onMouseEnter={() => setActivePillarKicker(pillar.kicker)}
                onMouseLeave={() =>
                  setActivePillarKicker((prev) => (prev === pillar.kicker ? null : prev))
                }
                onFocus={() => setActivePillarKicker(pillar.kicker)}
                onBlur={() =>
                  setActivePillarKicker((prev) => (prev === pillar.kicker ? null : prev))
                }
                className="plane-card group h-full rounded-[3px] p-5 sm:p-6 flex flex-col justify-between gap-6 relative overflow-hidden hover:-translate-y-0.5 focus-visible:outline-none focus-visible:border-[var(--border-accent)]"
              >
              {/* Silky left architectural refraction beam */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-0 w-[2px] h-full opacity-75 group-hover:opacity-100 transition-opacity duration-300"
                style={{ backgroundColor: pillar.accentVar }}
              />

              <div>
                {/* Fixed-height 28px Sculpted Icon Tile + Stage Plate (aligned H3 baseline across 1440px, zero truncation on 390px) */}
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div
                    className="amethyst-icon-tile rounded-[3px] shrink-0"
                    style={{ width: 28, height: 28 }}
                  >
                    <img
                      src={iconSrc}
                      alt=""
                      aria-hidden="true"
                      width={28}
                      height={28}
                      loading="lazy"
                      decoding="async"
                      onError={() => {
                        if (useAnimatedIcon) {
                          setFailedAnimatedIcons((prev) =>
                            prev[pillar.icon] ? prev : { ...prev, [pillar.icon]: true }
                          );
                        }
                      }}
                      className="amethyst-icon-img select-none"
                    />
                  </div>
                  <span className="plane-inset rounded-sm px-2 py-0.5 mono text-[8.5px] font-bold uppercase tracking-[0.12em] text-[var(--ink-secondary)] whitespace-nowrap shrink-0">
                    {pillar.stage}
                  </span>
                </div>

                {/* Single-line Architectural Kicker */}
                <div className="flex items-center gap-2 mb-3">
                  <span
                    aria-hidden="true"
                    className="w-3 h-[1.5px] shrink-0"
                    style={{ backgroundColor: pillar.accentVar }}
                  />
                  <span
                    className="mono metric-tabular text-[9.5px] xl:text-[10px] font-bold uppercase tracking-[0.1em] leading-none"
                    style={{ color: pillar.accentVar }}
                  >
                    {pillar.kicker}
                  </span>
                </div>

                <h3 className="text-[22px] sm:text-[24px] font-black tracking-[-0.03em] leading-[1.12] text-[var(--ink-primary)] mb-3">
                  {pillar.title}
                </h3>

                <p className="text-[14px] sm:text-[14.5px] leading-[1.65] text-[var(--ink-secondary)]">
                  {pillar.body}
                </p>
              </div>

              <div className="plane-inset rounded-sm px-3.5 py-2.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-2">
                <span className="mono text-[9px] font-bold uppercase tracking-[0.14em] text-[var(--ink-muted)] shrink-0">
                  {pillar.specLabel}
                </span>
                <span className="mono text-[9.5px] font-bold uppercase tracking-[0.08em] text-[var(--ink-primary)] sm:text-right break-words">
                  {pillar.specValue}
                </span>
              </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
};

export default Mission;
