import React, { useEffect, useRef, useState } from 'react';
import AgentFleetStrip from './AgentFleetStrip';
import Reveal from './Reveal';
import {
  formatReadCount,
  useHorizonTelemetry,
} from '../hooks/useHorizonTelemetry';

interface BlackAmethystShowcaseProps {
  onOpenSettings?: () => void;
}

type SurfaceIconId = 'orchestrator' | 'control-plane' | 'horizon';

interface LiveSurface {
  id: string;
  icon: SurfaceIconId;
  tag: string;
  title: string;
  image: string;
  imageAlt: string;
  objectPosition: string;
  metrics: { label: string; tone?: 'amethyst' | 'cyan' | 'teal' }[];
  summary: string;
  ctaLabel: string;
  href: string;
}

const STUDIO_SCORE_URL =
  'https://horizon.metaventionsai.com/horizon/media/2026-12-16-privileged-verification-immune-harness/score.mp3';

const FOUNDER_PORTRAIT = {
  video: '/black-amethyst/dico-obsidian-loop.mp4',
  poster: '/black-amethyst/dico-obsidian-poster.webp',
};

const BlackAmethystShowcase: React.FC<BlackAmethystShowcaseProps> = ({
  onOpenSettings,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);

  const horizon = useHorizonTelemetry();
  const [isThemePlaying, setIsThemePlaying] = useState<boolean>(false);
  const [hoveredSurfaceId, setHoveredSurfaceId] = useState<string | null>(null);
  const [failedAnimatedIcons, setFailedAnimatedIcons] = useState<
    Record<string, boolean>
  >({});
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(
    () => {
      if (typeof window === 'undefined' || !window.matchMedia) return false;
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
  );

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (event: MediaQueryListEvent) =>
      setPrefersReducedMotion(event.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  // Graceful support for any voice/modal showcase focus event
  useEffect(() => {
    const onPlayShowcase = () => {
      sectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      if (audioRef.current && audioRef.current.paused) {
        audioRef.current.volume = 0.42;
        audioRef.current
          .play()
          .then(() => setIsThemePlaying(true))
          .catch(() => {});
      }
    };

    window.addEventListener('metaventions:play-film', onPlayShowcase);
    return () =>
      window.removeEventListener('metaventions:play-film', onPlayShowcase);
  }, []);

  const toggleStudioScore = () => {
    if (!audioRef.current) return;
    if (isThemePlaying) {
      audioRef.current.pause();
      setIsThemePlaying(false);
    } else {
      audioRef.current.volume = 0.42;
      audioRef.current
        .play()
        .then(() => setIsThemePlaying(true))
        .catch(() => setIsThemePlaying(false));
    }
  };

  const totalReadsLabel = formatReadCount(horizon.totalViews);

  const liveSurfaces: LiveSurface[] = [
    {
      id: 'orchestrator',
      icon: 'orchestrator',
      tag: 'SURFACE 01 // ORCHESTRATOR',
      title: '8-Node Swappable Orchestrator',
      image: '/black-amethyst/orchestrator-hero.webp',
      imageAlt:
        'Sculpted matte-black obsidian and brushed titanium 8-cartridge optical orchestrator hardware rack',
      objectPosition: 'object-[85%_50%]',
      metrics: [
        { label: '8 HOT-SWAPPABLE NODES', tone: 'amethyst' },
        { label: 'CHAINED SHA-256', tone: 'cyan' },
      ],
      summary:
        'Reorder, toggle, and run deterministic read-only cartridges across an optical signal bus with chained SHA-256 execution dossiers.',
      ctaLabel: 'Open Orchestrator Studio',
      href: 'https://hq.metaventionsai.com/orchestrator',
    },
    {
      id: 'hq',
      icon: 'control-plane',
      tag: 'SURFACE 02 // CONTROL PLANE',
      title: 'Convergence Conductor HQ',
      image: '/black-amethyst/hq-hero.webp',
      imageAlt:
        'Monolithic faceted matte-black obsidian prism refracting royal amethyst and optical cyan planes',
      objectPosition: 'object-[85%_50%]',
      metrics: [
        { label: '-60.11% TOKENS', tone: 'teal' },
        { label: 'R0 -> 0.00', tone: 'cyan' },
        { label: '5/5 IMMUNE', tone: 'amethyst' },
      ],
      summary:
        '5-stage DAG compiler, Metaventions BoundaryCore 5/5 red-team and Mind-Virus scanner (-60.11% context tokens, R0 -> 0.00), mlock-lease v0.3.1 with SIGTHRASH v2, plus Hurst + MAST circuit breaker.',
      ctaLabel: 'Open Control Plane',
      href: 'https://hq.metaventionsai.com/',
    },
    {
      id: 'horizon',
      icon: 'horizon',
      tag: 'SURFACE 03 // DISPATCHES',
      title: 'The Convergence Horizon',
      image: '/black-amethyst/horizon-issue3.webp',
      imageAlt:
        'Obsidian and royal amethyst immune verification prism refracting chaotic violet filaments into one calibrated cyan beam',
      objectPosition: 'object-center',
      metrics: [
        { label: `${horizon.totalIssues} ISSUES`, tone: 'amethyst' },
        ...(totalReadsLabel
          ? [{ label: totalReadsLabel, tone: 'cyan' as const }]
          : [{ label: '13-FEED RADAR', tone: 'cyan' as const }]),
        { label: horizon.gateStatus, tone: 'teal' },
      ],
      summary:
        'Daily frontier constraint-architecture dispatches backed by a 13-feed SHA-256 signal radar, primary arXiv citations, and working proof receipts.',
      ctaLabel: 'Read Issue #013',
      href: 'https://horizon.metaventionsai.com/horizon/2026-12-25-seamforge-v03-closing-formal-physical-seam',
    },
  ];

  return (
    <section
      id="showcase"
      ref={sectionRef}
      className="section-shell relative"
      aria-labelledby="live-surfaces-heading"
    >
      {/* Hidden Ambient Studio Score */}
      <audio
        ref={audioRef}
        src={STUDIO_SCORE_URL}
        loop
        preload="none"
        onEnded={() => setIsThemePlaying(false)}
      />

      {/* Section Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12 pb-8 border-b border-[var(--border-hairline)]">
        <div className="max-w-3xl">
          <div className="arch-kicker mb-4">
            <span className="arch-dash" aria-hidden="true" />
            <span>02 // LIVE OPERATING SURFACES</span>
          </div>

          <h2
            id="live-surfaces-heading"
            className="text-3xl sm:text-5xl lg:text-[54px] font-black leading-[1.02] tracking-[-0.035em] text-[var(--ink-primary)]"
          >
            Not slideware.{' '}
            <span className="font-editorial italic font-normal sovereign-spectrum text-[1.08em]">
              Three live sovereign surfaces.
            </span>
          </h2>

          <p className="mt-4 text-[15px] sm:text-base text-[var(--ink-secondary)] leading-relaxed max-w-2xl">
            Inspect the production orchestrator, verify deterministic immune proofs in real time, and
            read daily constraint-architecture dispatches backed by SHA-256 receipts.
          </p>
        </div>

        {/* Right Telemetry Posture + Subtle Backdrop Control */}
        <div className="flex flex-wrap lg:flex-col items-start lg:items-end gap-2.5 shrink-0">
          <div className="plane-inset inline-flex items-center gap-2.5 px-3.5 py-2 rounded-sm border-l-2 border-l-[var(--accent-cyan)]">
            <span className="arch-tick" aria-hidden="true" />
            <span className="mono metric-tabular text-[10px] font-bold uppercase tracking-[0.14em] sm:tracking-[0.16em] text-[var(--ink-primary)]">
              DUAL-CLOUD PRODUCTION // SHA-256 PINNED
            </span>
          </div>
          {onOpenSettings && (
            <button
              type="button"
              onClick={onOpenSettings}
              className="mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--ink-muted)] hover:text-[var(--accent-amethyst)] transition-colors cursor-pointer"
            >
              Customize Surface Backdrop -&gt;
            </button>
          )}
        </div>
      </div>

      {/* 1. Three-Surface Live Platform Showcase Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-6">
        {liveSurfaces.map((surface, idx) => {
          const isHovered = hoveredSurfaceId === surface.id;
          const useAnimatedIcon =
            isHovered && !prefersReducedMotion && !failedAnimatedIcons[surface.icon];
          const iconSrc = useAnimatedIcon
            ? `/black-amethyst/icons/animated/${surface.icon}.webp`
            : `/black-amethyst/icons/${surface.icon}.webp`;

          return (
            <Reveal key={surface.id} delayMs={idx * 75} className="h-full">
              <article
                onMouseEnter={() => setHoveredSurfaceId(surface.id)}
                onMouseLeave={() =>
                  setHoveredSurfaceId((prev) => (prev === surface.id ? null : prev))
                }
                onFocus={() => setHoveredSurfaceId(surface.id)}
                onBlur={() =>
                  setHoveredSurfaceId((prev) => (prev === surface.id ? null : prev))
                }
                className="plane-card glass-slab-floating h-full rounded-sm flex flex-col group transition-transform duration-300 hover:-translate-y-0.5"
              >
                {/* 4K-Derived Architectural Plate */}
                <a
                  href={surface.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative aspect-[16/10] w-full bg-[#05070D] overflow-hidden block border-b border-[var(--border-hairline)]"
                >
                  <img
                    src={surface.image}
                    alt={surface.imageAlt}
                    loading="lazy"
                    className={`w-full h-full object-cover ${surface.objectPosition} group-hover:scale-[1.03] transition-transform duration-500 ease-out`}
                  />
                  {/* Restrained dark edge vignette for technical overlay legibility */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#05070D]/80 via-[#05070D]/15 to-[#05070D]/40 pointer-events-none"
                  />

                  {/* Top-left Surface Tag (Sharp 2px Plate + Hairline Dash, Zero Dots) */}
                  <div className="absolute top-3.5 left-3.5 inline-flex items-center gap-2 px-2.5 py-1 rounded-sm bg-[#05070D]/85 backdrop-blur-md border border-white/15">
                    <span
                      aria-hidden="true"
                      className="w-2.5 h-[1.5px] bg-[#18E6FF] shrink-0"
                    />
                    <span className="mono text-[9px] font-bold uppercase tracking-[0.16em] text-[#F5F7FA]">
                      {surface.tag}
                    </span>
                  </div>

                  {/* Bottom-left Metric Chips */}
                  <div className="absolute bottom-3 left-3.5 right-3.5 flex flex-wrap items-center gap-1.5">
                    {surface.metrics.map((metric) => {
                      const toneClasses =
                        metric.tone === 'teal'
                          ? 'text-[#00FFC6] border-[#00FFC6]/35 bg-[#05070D]/85'
                          : metric.tone === 'cyan'
                            ? 'text-[#18E6FF] border-[#18E6FF]/35 bg-[#05070D]/85'
                            : 'text-[#D8B4FE] border-[#9D5CFF]/45 bg-[#05070D]/85';
                      return (
                        <span
                          key={metric.label}
                          className={`mono metric-tabular text-[9px] font-bold uppercase tracking-[0.12em] px-2 py-0.5 rounded-sm border backdrop-blur-md ${toneClasses}`}
                        >
                          {metric.label}
                        </span>
                      );
                    })}
                  </div>
                </a>

                {/* Surface Narrative & Launch CTA */}
                <div className="p-5 sm:p-6 flex flex-col flex-1 relative">
                  {/* Crisp Left Prismatic Accent Hairline on Hover */}
                  <div
                    aria-hidden="true"
                    className="absolute left-0 top-6 bottom-6 w-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{
                      background:
                        'linear-gradient(180deg, var(--accent-cyan) 0%, var(--accent-amethyst) 100%)',
                    }}
                  />

                  {/* Surface Header with 28px Sculpted Black Amethyst Icon Tile */}
                  <div className="flex items-start gap-3">
                    <div
                      className="amethyst-icon-tile rounded-sm overflow-hidden shrink-0 flex items-center justify-center mt-0.5"
                      style={{ width: 28, height: 28 }}
                    >
                      <img
                        src={iconSrc}
                        alt={`${surface.title} sculpted architectural emblem`}
                        width={28}
                        height={28}
                        loading="lazy"
                        decoding="async"
                        onError={() => {
                          if (useAnimatedIcon) {
                            setFailedAnimatedIcons((prev) =>
                              prev[surface.icon]
                                ? prev
                                : { ...prev, [surface.icon]: true }
                            );
                          }
                        }}
                        className="amethyst-icon-img w-full h-full object-cover select-none"
                      />
                    </div>
                    <h3 className="text-[20px] sm:text-[23px] font-extrabold leading-[1.12] tracking-[-0.025em] text-[var(--ink-primary)] group-hover:text-[var(--accent-amethyst)] transition-colors">
                      {surface.title}
                    </h3>
                  </div>

                  <p className="mt-3 text-[13.5px] sm:text-[14px] text-[var(--ink-secondary)] leading-relaxed flex-1">
                    {surface.summary}
                  </p>

                  <div className="mt-6 pt-4 border-t border-[var(--border-hairline)] flex items-center justify-between gap-3">
                    <a
                      href={surface.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 mono text-[11px] font-bold uppercase tracking-[0.15em] text-[var(--accent-amethyst)] group-hover:text-[var(--accent-cyan)] transition-colors"
                    >
                      <span>{surface.ctaLabel}</span>
                      <span
                        aria-hidden="true"
                        className="transition-transform duration-200 group-hover:translate-x-0.5"
                      >
                        -&gt;
                      </span>
                    </a>
                    <span className="inline-flex items-center gap-1.5 mono text-[9px] font-bold uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                      <span
                        aria-hidden="true"
                        className="w-[2px] h-2.5 bg-[var(--accent-teal)]"
                      />
                      LIVE
                    </span>
                  </div>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>

      {/* 2. Interactive 8-Node Sculpted Hardware Rack */}
      <Reveal delayMs={60} className="mt-8 sm:mt-10">
        <AgentFleetStrip />
      </Reveal>

      {/* 3. Live Convergence Horizon Dispatches Strip */}
      <div className="mt-8 sm:mt-10">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4 pb-3 border-b border-[var(--border-hairline)]">
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
            <div
              className="amethyst-icon-tile rounded-sm overflow-hidden shrink-0 flex items-center justify-center"
              style={{ width: 24, height: 24 }}
            >
              <img
                src="/black-amethyst/icons/horizon.webp"
                alt="The Convergence Horizon emblem"
                width={24}
                height={24}
                loading="lazy"
                decoding="async"
                className="amethyst-icon-img w-full h-full object-cover select-none"
              />
            </div>
            <span className="mono text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.16em] sm:tracking-[0.2em] text-[var(--ink-primary)]">
              THE CONVERGENCE HORIZON // RECENT DISPATCHES
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-sm border border-[var(--border-hairline)] bg-[var(--plane-inset)] mono metric-tabular text-[9px] font-bold uppercase tracking-[0.14em] text-[var(--accent-teal)]">
              <span
                className="w-2 h-[1.5px] bg-[var(--accent-teal)] shrink-0"
                aria-hidden="true"
              />
              {horizon.totalIssues} ISSUES ·{' '}
              {horizon.isLive ? 'LIVE API SYNC' : 'VERIFIED ARCHIVE'}
            </span>
            {totalReadsLabel && (
              <span className="telemetry-live-pill px-2.5 py-0.5 mono metric-tabular text-[9px] font-bold uppercase tracking-[0.14em] text-[var(--accent-cyan)]">
                <span className="telemetry-pulse-bar" aria-hidden="true" />
                {totalReadsLabel}
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            <a
              href="https://github.com/Dicoangelo/seamforge/releases/tag/v0.4.0"
              target="_blank"
              rel="noopener noreferrer"
              className="mono metric-tabular text-[9.5px] font-bold uppercase tracking-[0.14em] px-2.5 py-1 rounded-sm border border-[var(--border-accent)] bg-[var(--plane-inset)] text-[var(--accent-amethyst)] hover:text-[var(--accent-cyan)] hover:border-[var(--accent-cyan)] transition-colors"
            >
              SeamForge v0.4.0 -&gt;
            </a>
            <a
              href="https://horizon.metaventionsai.com/horizon"
              target="_blank"
              rel="noopener noreferrer"
              className="mono metric-tabular text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--accent-amethyst)] hover:text-[var(--accent-cyan)] transition-colors"
            >
              All {horizon.totalIssues} Issues &amp; Signal Radar -&gt;
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
          {horizon.dispatches.map((issue, idx) => {
            const issueReads = formatReadCount(horizon.countsBySlug[issue.slug]);
            return (
              <Reveal key={issue.slug} delayMs={idx * 75} className="h-full">
                <a
                  href={`https://horizon.metaventionsai.com/horizon/${issue.slug}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="plane-card glass-slab h-full rounded-sm p-5 sm:p-6 flex flex-col group transition-transform duration-200 hover:-translate-y-0.5"
                >
                  {/* Issue Number, Live View Count & Date */}
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-1.5">
                      <span className="mono metric-tabular text-[10px] font-bold uppercase tracking-[0.16em] px-2 py-0.5 rounded-sm border border-[var(--border-accent)] bg-[var(--plane-inset)] text-[var(--accent-amethyst)]">
                        ISSUE #{String(issue.issueNumber).padStart(3, '0')}
                      </span>
                      {issueReads && (
                        <span className="mono metric-tabular text-[9px] font-bold uppercase tracking-[0.12em] px-2 py-0.5 rounded-sm border border-[var(--border-hairline)] bg-[var(--plane-inset)] text-[var(--accent-cyan)]">
                          {issueReads}
                        </span>
                      )}
                    </div>
                    <span className="mono metric-tabular text-[10px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                      {issue.dateLabel}
                    </span>
                  </div>

                  {/* Architectural Dispatch Title */}
                  <h3 className="text-[18px] sm:text-[20px] font-extrabold leading-[1.18] tracking-[-0.025em] text-[var(--ink-primary)] group-hover:text-[var(--accent-amethyst)] transition-colors">
                    {issue.title}
                  </h3>

                  {/* Snapped Bottleneck Summary */}
                  <div className="plane-inset mt-4 p-3.5 rounded-sm border-l-2 border-l-[var(--accent-cyan)] flex-1">
                    <div className="mono text-[9px] font-bold uppercase tracking-[0.16em] text-[var(--accent-cyan)] mb-1.5">
                      SNAPPED BOTTLENECK
                    </div>
                    <p className="text-[12.5px] sm:text-[13px] text-[var(--ink-secondary)] leading-relaxed">
                      {issue.snappedBottleneck}
                    </p>
                  </div>

                  {/* Footer Metadata & Read Link */}
                  <div className="mt-4 pt-3.5 border-t border-[var(--border-hairline)] flex items-center justify-between gap-2">
                    <span className="mono metric-tabular text-[9px] uppercase tracking-[0.11em] text-[var(--ink-muted)]">
                      {issue.readingTimeMin} MIN · {issue.citationCount} CITES · {issue.gateStatus}
                    </span>
                    <span className="mono text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--accent-cyan)] group-hover:translate-x-0.5 transition-transform shrink-0">
                      Read -&gt;
                    </span>
                  </div>
                </a>
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* 4. Founder & Origin Spotlight (Restrained 2-Column Architectural Slab) */}
      <Reveal delayMs={60} className="mt-8 sm:mt-10">
        <div className="plane-card glass-slab-floating rounded-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Portrait Column (Obsidian Founder Portrait Only) */}
            <div className="lg:col-span-5 relative bg-[#05070D] min-h-[250px] sm:min-h-[300px] lg:min-h-[340px] border-b lg:border-b-0 lg:border-r border-[var(--border-hairline)] overflow-hidden">
              <video
                src={FOUNDER_PORTRAIT.video}
                poster={FOUNDER_PORTRAIT.poster}
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover object-top"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#05070D]/72 via-transparent to-[#05070D]/22 pointer-events-none"
              />

              {/* Top-left Founder Tag (Sharp 2px Plate + Hairline Dash) */}
              <div className="absolute top-4 left-4 inline-flex items-center gap-2 px-2.5 py-1 rounded-sm bg-[#05070D]/85 backdrop-blur-md border border-white/15">
                <span
                  className="w-2.5 h-[1.5px] bg-[#18E6FF] shrink-0"
                  aria-hidden="true"
                />
                <span className="mono text-[9px] font-bold uppercase tracking-[0.16em] text-[#F5F7FA]">
                  FOUNDER // ORIGIN
                </span>
              </div>
            </div>

            {/* Bio & Links Column */}
            <div className="lg:col-span-7 relative p-5 sm:p-8 lg:p-10 flex flex-col justify-between overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 opacity-80"
                style={{
                  background:
                    'radial-gradient(circle, var(--plane-glow) 0%, transparent 70%)',
                }}
              />
              <div className="relative z-10">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center gap-2.5 mono text-[10px] font-bold uppercase tracking-[0.18em] sm:tracking-[0.2em] text-[var(--accent-amethyst)]">
                    <span className="arch-dash" aria-hidden="true" />
                    FOUNDER &amp; CONVERGENCE ARCHITECT
                  </span>
                  <span className="mono metric-tabular text-[10px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                    NEW YORK · EST. 2025
                  </span>
                </div>

                <h3 className="text-3xl sm:text-4xl font-black leading-tight tracking-[-0.035em] text-[var(--ink-primary)]">
                  Dico Angelo
                </h3>

                <p className="mt-3.5 text-[14.5px] sm:text-[15px] text-[var(--ink-secondary)] leading-relaxed max-w-2xl">
                  Architecting sovereign multi-agent control planes, immune harness compilers, and
                  cryptographically verifiable intelligence infrastructure. Built from first principles
                  so operators keep permanent ownership of their operational lineage and proof bundles.
                </p>

                {/* Calm Architectural Telemetry Bar (zero wrapping on 375px) */}
                <div className="plane-inset mt-6 grid grid-cols-3 gap-2 sm:gap-3 p-3 sm:p-4 rounded-sm">
                  <div className="min-w-0">
                    <div className="mono metric-tabular text-base sm:text-lg font-bold text-[var(--ink-primary)]">
                      08
                    </div>
                    <div className="mono text-[8.5px] sm:text-[9px] font-semibold uppercase tracking-[0.1em] sm:tracking-[0.14em] text-[var(--ink-muted)] mt-0.5">
                      Core Nodes
                    </div>
                  </div>
                  <div className="border-x border-[var(--border-hairline)] px-2 sm:px-3 min-w-0">
                    <div className="mono metric-tabular text-base sm:text-lg font-bold text-[var(--accent-amethyst)]">
                      {String(horizon.totalIssues).padStart(2, '0')}
                    </div>
                    <div className="mono text-[8.5px] sm:text-[9px] font-semibold uppercase tracking-[0.1em] sm:tracking-[0.14em] text-[var(--ink-muted)] mt-0.5">
                      Dispatches
                    </div>
                  </div>
                  <div className="pl-0.5 sm:pl-1 min-w-0">
                    <div className="mono metric-tabular text-base sm:text-lg font-bold text-[var(--accent-cyan)] whitespace-nowrap">
                      SHA-256
                    </div>
                    <div className="mono text-[8.5px] sm:text-[9px] font-semibold uppercase tracking-[0.1em] sm:tracking-[0.14em] text-[var(--ink-muted)] mt-0.5">
                      Receipt Proof
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Links + Ambient Studio Score Preview */}
              <div className="relative z-10 mt-6 pt-5 border-t border-[var(--border-hairline)] flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                  <a
                    href="https://dicoangelo.metaventionsai.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-inverse-primary inline-flex items-center gap-2 px-4 py-2.5 rounded-sm mono text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.14em] click-feedback"
                  >
                    <span>Portfolio</span>
                    <span aria-hidden="true">-&gt;</span>
                  </a>
                  <a
                    href="https://horizon.metaventionsai.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-plane-ghost inline-flex items-center gap-2 px-4 py-2.5 rounded-sm mono text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.14em] click-feedback"
                  >
                    <span>The Convergence Horizon</span>
                    <span aria-hidden="true">-&gt;</span>
                  </a>
                </div>

                <button
                  type="button"
                  onClick={toggleStudioScore}
                  className="btn-plane-ghost inline-flex items-center gap-2.5 px-3.5 py-2 rounded-sm cursor-pointer click-feedback"
                  aria-pressed={isThemePlaying}
                >
                  {/* 3-Bar Architectural Audio Equalizer Indicator (Zero Dots) */}
                  <span
                    aria-hidden="true"
                    className="inline-flex items-end gap-[2px] h-3"
                  >
                    <span
                      className={`w-[2px] transition-all ${
                        isThemePlaying
                          ? 'h-3 bg-[var(--accent-cyan)] animate-pulse'
                          : 'h-1.5 bg-[var(--ink-muted)]'
                      }`}
                    />
                    <span
                      className={`w-[2px] transition-all ${
                        isThemePlaying
                          ? 'h-2 bg-[var(--accent-amethyst)] animate-pulse'
                          : 'h-2.5 bg-[var(--ink-muted)]'
                      }`}
                    />
                    <span
                      className={`w-[2px] transition-all ${
                        isThemePlaying
                          ? 'h-3 bg-[var(--accent-cyan)] animate-pulse'
                          : 'h-1.5 bg-[var(--ink-muted)]'
                      }`}
                    />
                  </span>
                  <span className="mono text-[10px] font-bold uppercase tracking-[0.14em]">
                    {isThemePlaying ? 'Pause Studio Score' : 'Preview Studio Score'}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
};

export default BlackAmethystShowcase;
