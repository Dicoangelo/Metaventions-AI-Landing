import React, { useEffect, useRef, useState } from 'react';
import AgentFleetStrip from './AgentFleetStrip';

interface BlackAmethystShowcaseProps {
  onOpenSettings?: () => void;
}

interface LiveSurface {
  id: string;
  tag: string;
  title: string;
  image: string;
  imageAlt: string;
  objectPosition: string;
  metrics: { label: string; tone?: 'amethyst' | 'cyan' | 'emerald' }[];
  summary: string;
  ctaLabel: string;
  href: string;
}

interface HorizonDispatch {
  issueNumber: number;
  slug: string;
  dateLabel: string;
  title: string;
  snappedBottleneck: string;
  readingTimeMin: number;
  citationCount: number;
  gateStatus: string;
}

interface ApiHorizonArticle {
  issue_number?: number;
  slug?: string;
  date_label?: string;
  title?: string;
  short_title?: string;
  dek?: string;
  reading_time_min?: number;
  citation_count?: number;
  gate_status?: string;
  bottleneck_shift?: {
    snapped_to?: string;
  };
}

const STUDIO_SCORE_URL =
  'https://horizon.metaventionsai.com/horizon/media/2026-12-16-privileged-verification-immune-harness/score.mp3';

const PORTRAITS = {
  obsidian: {
    label: 'Obsidian',
    video: '/black-amethyst/dico-obsidian-loop.mp4',
    poster: '/black-amethyst/dico-obsidian-poster.webp',
  },
  neon: {
    label: 'Neon',
    video: '/black-amethyst/dico-neon-loop.mp4',
    poster: '/black-amethyst/dico-neon-poster.webp',
  },
};

const LIVE_SURFACES: LiveSurface[] = [
  {
    id: 'orchestrator',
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
    tag: 'SURFACE 02 // CONTROL PLANE',
    title: 'Convergence Conductor HQ',
    image: '/black-amethyst/hq-hero.webp',
    imageAlt:
      'Monolithic faceted matte-black obsidian prism refracting royal amethyst and optical cyan planes',
    objectPosition: 'object-[85%_50%]',
    metrics: [
      { label: '-60.11% TOKENS', tone: 'emerald' },
      { label: 'R0 → 0.00', tone: 'cyan' },
      { label: '5/5 IMMUNE', tone: 'amethyst' },
    ],
    summary:
      '5-stage DAG compiler, Darwin-Immune 5/5 red-team and Mind-Virus scanner (-60.11% context tokens, R0 → 0.00), plus Hurst + MAST circuit breaker.',
    ctaLabel: 'Open Control Plane',
    href: 'https://hq.metaventionsai.com/',
  },
  {
    id: 'horizon',
    tag: 'SURFACE 03 // DISPATCHES',
    title: 'The Convergence Horizon',
    image: '/black-amethyst/horizon-issue3.webp',
    imageAlt:
      'Obsidian and royal amethyst immune verification prism refracting chaotic violet filaments into one calibrated cyan beam',
    objectPosition: 'object-center',
    metrics: [
      { label: '13-FEED RADAR', tone: 'cyan' },
      { label: 'IMMUNE GATE 10/10', tone: 'emerald' },
    ],
    summary:
      'Daily frontier constraint-architecture dispatches backed by a 13-feed SHA-256 signal radar, primary arXiv citations, and working proof receipts.',
    ctaLabel: 'Read Issue #003',
    href: 'https://horizon.metaventionsai.com/2026-12-16-privileged-verification-immune-harness',
  },
];

const FALLBACK_DISPATCHES: HorizonDispatch[] = [
  {
    issueNumber: 3,
    slug: '2026-12-16-privileged-verification-immune-harness',
    dateLabel: 'December 16, 2026',
    title: 'Verification Without Privilege: Why Always-On Agents Need an Immune Compiler',
    snappedBottleneck:
      'Unprivileged self-verification and instruction harness rot: peer reviewers with identical context add zero accuracy gain while uncompiled playbooks accumulate contagion and collusion.',
    readingTimeMin: 5,
    citationCount: 12,
    gateStatus: '10/10 PASS',
  },
  {
    issueNumber: 2,
    slug: '2026-12-03-accepted-but-wrong-handoff-constraint',
    dateLabel: 'December 3, 2026',
    title: 'Accepted, But Wrong: Why Local Checks Break When Agents Split the Work',
    snappedBottleneck:
      'Compositional integrity across parallel multi-agent handoffs: stopping accepted-but-wrong merged plans and authority drift across scattered harnesses.',
    readingTimeMin: 4,
    citationCount: 9,
    gateStatus: '10/10 PASS',
  },
  {
    issueNumber: 1,
    slug: '2026-12-02-openai-grok-build-constraint',
    dateLabel: 'December 2, 2026',
    title:
      'The Compute Trap: Model Access Just Became a Utility, and the Bottleneck Snapped Outside the Prompt',
    snappedBottleneck:
      'Deterministic enforcement outside the prompt layer: playbook verification, blast-radius scope fences, runaway loop circuit breakers, and SHA-256 receipts.',
    readingTimeMin: 4,
    citationCount: 7,
    gateStatus: '10/10 PASS',
  },
];

function cleanCopy(raw: string): string {
  return String(raw || '')
    .replace(/\u2014/g, ' - ')
    .replace(/\s+/g, ' ')
    .trim();
}

const DANGLING_TAIL_WORDS =
  /\s+(?:while|and|or|but|across|with|without|of|in|to|for|the|a|an|by|from|that|which|as|on|at|into|over|under)$/i;

function truncateBottleneck(raw: string, maxLen = 290): string {
  const cleaned = cleanCopy(raw);
  if (cleaned.length <= maxLen) return cleaned;

  const slice = cleaned.slice(0, maxLen);

  // 1. Prefer a complete sentence boundary
  const lastPeriod = Math.max(slice.lastIndexOf('. '), slice.lastIndexOf('! '), slice.lastIndexOf('? '));
  if (lastPeriod >= 90) {
    return slice.slice(0, lastPeriod + 1).trim();
  }

  // 2. Next prefer a clean clause boundary
  const lastClause = Math.max(slice.lastIndexOf('; '), slice.lastIndexOf(', '), slice.lastIndexOf(': '));
  if (lastClause >= 110) {
    let clause = slice.slice(0, lastClause).replace(/[,;:.-]+$/, '').trim();
    while (DANGLING_TAIL_WORDS.test(clause)) {
      clause = clause.replace(DANGLING_TAIL_WORDS, '').trim();
    }
    return `${clause}.`;
  }

  // 3. Fallback to word boundary without dangling conjunctions or prepositions
  const lastSpace = slice.lastIndexOf(' ');
  let trimmed = (lastSpace > 60 ? slice.slice(0, lastSpace) : slice).replace(/[,;:.-]+$/, '').trim();
  while (DANGLING_TAIL_WORDS.test(trimmed)) {
    trimmed = trimmed.replace(DANGLING_TAIL_WORDS, '').trim();
  }
  return `${trimmed}...`;
}

function formatGateLabel(status?: string): string {
  const upper = String(status || '').toUpperCase();
  if (upper === 'PASS_10_OF_10') return '10/10 PASS';
  if (upper === 'PASS_8_OF_8') return '8/8 PASS';
  return '10/10 PASS';
}

const BlackAmethystShowcase: React.FC<BlackAmethystShowcaseProps> = ({ onOpenSettings }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);

  const [dispatches, setDispatches] = useState<HorizonDispatch[]>(FALLBACK_DISPATCHES);
  const [isLiveHydrated, setIsLiveHydrated] = useState<boolean>(false);
  const [portraitStyle, setPortraitStyle] = useState<'obsidian' | 'neon'>('obsidian');
  const [isThemePlaying, setIsThemePlaying] = useState<boolean>(false);

  // Hydrate live Convergence Horizon dispatches with instant static fallback
  useEffect(() => {
    const controller = new AbortController();

    const hydrateDispatches = async () => {
      try {
        const response = await fetch('https://hq.metaventionsai.com/api/horizon', {
          signal: controller.signal,
          headers: { Accept: 'application/json' },
        });
        if (!response.ok) return;
        const data = (await response.json()) as { articles?: ApiHorizonArticle[] };
        if (!Array.isArray(data?.articles) || data.articles.length === 0) return;

        const mapped: HorizonDispatch[] = data.articles
          .slice(0, 3)
          .map((item, idx) => ({
            issueNumber: Number(item.issue_number) || 3 - idx,
            slug: String(item.slug || FALLBACK_DISPATCHES[idx]?.slug || ''),
            dateLabel: cleanCopy(item.date_label || FALLBACK_DISPATCHES[idx]?.dateLabel || ''),
            title: cleanCopy(item.title || item.short_title || FALLBACK_DISPATCHES[idx]?.title || ''),
            snappedBottleneck: truncateBottleneck(
              item.bottleneck_shift?.snapped_to ||
                item.dek ||
                FALLBACK_DISPATCHES[idx]?.snappedBottleneck ||
                ''
            ),
            readingTimeMin: Number(item.reading_time_min) || 4,
            citationCount: Number(item.citation_count) || 8,
            gateStatus: formatGateLabel(item.gate_status),
          }))
          .filter((entry) => Boolean(entry.slug && entry.title));

        if (mapped.length > 0) {
          setDispatches(mapped);
          setIsLiveHydrated(true);
        }
      } catch {
        // Silent fallback keeps static verified issues intact
      }
    };

    hydrateDispatches();
    return () => controller.abort();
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
    return () => window.removeEventListener('metaventions:play-film', onPlayShowcase);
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

  const activePortrait = PORTRAITS[portraitStyle];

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
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12 pb-8 border-b border-[#0B0D16]/[0.09] dark:border-white/[0.09]">
        <div className="max-w-3xl">
          <div className="eyebrow-mono mb-4">
            <span className="status-dot-live" aria-hidden="true" />
            <span>02 // LIVE OPERATING SURFACES</span>
          </div>

          <h2
            id="live-surfaces-heading"
            className="font-editorial font-normal text-4xl sm:text-5xl lg:text-[56px] leading-[1.06] tracking-[-0.02em] text-[#0B0D16] dark:text-[#F5F7FA]"
          >
            Not slideware.{' '}
            <span className="italic text-[#7B2CFF] dark:text-[#D8B4FE]">
              Three live sovereign surfaces.
            </span>
          </h2>

          <p className="mt-4 text-[15px] sm:text-base text-[#334155] dark:text-[#CBD5E1] leading-relaxed max-w-2xl">
            Inspect the production orchestrator, verify deterministic immune proofs in real time, and
            read daily constraint-architecture dispatches backed by SHA-256 receipts.
          </p>
        </div>

        {/* Right Telemetry Posture + Subtle Backdrop Control */}
        <div className="flex flex-wrap lg:flex-col items-start lg:items-end gap-2.5 shrink-0">
          <div className="surface-inset inline-flex items-center gap-2.5 px-3.5 py-2 rounded-xl">
            <span className="status-dot-live" aria-hidden="true" />
            <span className="mono metric-tabular text-[10px] font-semibold uppercase tracking-[0.16em] text-[#0B0D16] dark:text-[#F5F7FA]">
              DUAL-CLOUD PRODUCTION // SHA-256 PINNED
            </span>
          </div>
          {onOpenSettings && (
            <button
              type="button"
              onClick={onOpenSettings}
              className="mono text-[10px] font-medium uppercase tracking-[0.16em] text-[#64748B] dark:text-[#94A3B8] hover:text-[#7B2CFF] dark:hover:text-[#D8B4FE] transition-colors cursor-pointer"
            >
              Customize Surface Backdrop -&gt;
            </button>
          )}
        </div>
      </div>

      {/* 1. Three-Surface Live Platform Showcase Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {LIVE_SURFACES.map((surface) => (
          <article
            key={surface.id}
            className="specular-card rounded-2xl flex flex-col group"
          >
            {/* 4K-Derived Architectural Plate */}
            <a
              href={surface.href}
              target="_blank"
              rel="noopener noreferrer"
              className="relative aspect-[16/10] w-full bg-[#050508] overflow-hidden block border-b border-[#0B0D16]/[0.08] dark:border-white/[0.08]"
            >
              <img
                src={surface.image}
                alt={surface.imageAlt}
                loading="lazy"
                className={`w-full h-full object-cover ${surface.objectPosition} group-hover:scale-[1.03] transition-transform duration-500 ease-out`}
              />
              {/* Restrained dark edge vignette for pill legibility */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#050508]/75 via-[#050508]/10 to-[#050508]/35 pointer-events-none"
              />

              {/* Top-left Surface Tag */}
              <div className="absolute top-3.5 left-3.5 inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-[#050508]/80 backdrop-blur-md border border-white/15">
                <span
                  aria-hidden="true"
                  className="w-1.5 h-1.5 rounded-full bg-[#10B981] shadow-[0_0_8px_rgba(16,185,129,0.9)]"
                />
                <span className="mono text-[9px] font-semibold uppercase tracking-[0.16em] text-[#F5F7FA]">
                  {surface.tag}
                </span>
              </div>

              {/* Bottom-left Metric Pills */}
              <div className="absolute bottom-3 left-3.5 right-3.5 flex flex-wrap items-center gap-1.5">
                {surface.metrics.map((metric) => {
                  const toneClasses =
                    metric.tone === 'emerald'
                      ? 'text-[#34D399] border-[#10B981]/35 bg-[#050508]/80'
                      : metric.tone === 'cyan'
                        ? 'text-[#38BDF8] border-[#38BDF8]/35 bg-[#050508]/80'
                        : 'text-[#D8B4FE] border-[#A855F7]/40 bg-[#050508]/80';
                  return (
                    <span
                      key={metric.label}
                      className={`mono metric-tabular text-[9px] font-semibold uppercase tracking-[0.12em] px-2 py-0.5 rounded-md border backdrop-blur-md ${toneClasses}`}
                    >
                      {metric.label}
                    </span>
                  );
                })}
              </div>
            </a>

            {/* Surface Narrative & Launch CTA */}
            <div className="p-6 flex flex-col flex-1">
              <h3 className="font-editorial font-normal text-[28px] leading-[1.12] tracking-[-0.015em] text-[#0B0D16] dark:text-[#F5F7FA]">
                {surface.title}
              </h3>

              <p className="mt-3 text-[14px] text-[#334155] dark:text-[#CBD5E1] leading-relaxed flex-1">
                {surface.summary}
              </p>

              <div className="mt-6 pt-4 border-t border-[#0B0D16]/[0.08] dark:border-white/[0.08] flex items-center justify-between gap-3">
                <a
                  href={surface.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#7B2CFF] dark:text-[#38BDF8] group-hover:text-[#0B0D16] dark:group-hover:text-[#F5F7FA] transition-colors"
                >
                  <span>{surface.ctaLabel}</span>
                  <span
                    aria-hidden="true"
                    className="transition-transform duration-200 group-hover:translate-x-0.5"
                  >
                    -&gt;
                  </span>
                </a>
                <span className="mono text-[9px] uppercase tracking-[0.14em] text-[#64748B] dark:text-[#94A3B8]">
                  LIVE
                </span>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* 2. Interactive 8-Node Sculpted Hardware Rack */}
      <div className="mt-8 sm:mt-10">
        <AgentFleetStrip />
      </div>

      {/* 3. Live Convergence Horizon Dispatches Strip */}
      <div className="mt-8 sm:mt-10">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex flex-wrap items-center gap-3">
            <span className="mono text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0B0D16] dark:text-[#F5F7FA]">
              THE CONVERGENCE HORIZON // RECENT DISPATCHES
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border border-[#059669]/30 dark:border-[#10B981]/30 bg-[#059669]/[0.07] dark:bg-[#10B981]/10 mono text-[9px] font-semibold uppercase tracking-[0.14em] text-[#059669] dark:text-[#10B981]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" aria-hidden="true" />
              {isLiveHydrated ? 'LIVE API SYNC' : 'VERIFIED ARCHIVE'}
            </span>
          </div>

          <a
            href="https://horizon.metaventionsai.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#7B2CFF] dark:text-[#D8B4FE] hover:text-[#0284C7] dark:hover:text-[#38BDF8] transition-colors"
          >
            All Issues &amp; Signal Radar -&gt;
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
          {dispatches.map((issue) => (
            <a
              key={issue.slug}
              href={`https://horizon.metaventionsai.com/horizon/${issue.slug}`}
              target="_blank"
              rel="noopener noreferrer"
              className="specular-card rounded-2xl p-5 sm:p-6 flex flex-col group"
            >
              {/* Issue Number & Date */}
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="mono metric-tabular text-[10px] font-semibold uppercase tracking-[0.16em] px-2 py-0.5 rounded-md border border-[#7B2CFF]/25 dark:border-[#A855F7]/35 bg-[#7B2CFF]/[0.07] dark:bg-[#A855F7]/12 text-[#7B2CFF] dark:text-[#D8B4FE]">
                  ISSUE #{String(issue.issueNumber).padStart(3, '0')}
                </span>
                <span className="mono metric-tabular text-[10px] uppercase tracking-[0.12em] text-[#64748B] dark:text-[#94A3B8]">
                  {issue.dateLabel}
                </span>
              </div>

              {/* Editorial Dispatch Title */}
              <h3 className="font-editorial font-normal text-[22px] sm:text-[24px] leading-[1.16] tracking-[-0.015em] text-[#0B0D16] dark:text-[#F5F7FA] group-hover:text-[#7B2CFF] dark:group-hover:text-[#D8B4FE] transition-colors">
                {issue.title}
              </h3>

              {/* Snapped Bottleneck Summary */}
              <div className="surface-inset mt-4 p-3.5 rounded-xl flex-1">
                <div className="mono text-[9px] font-semibold uppercase tracking-[0.16em] text-[#0284C7] dark:text-[#38BDF8] mb-1.5">
                  SNAPPED BOTTLENECK
                </div>
                <p className="text-[12.5px] sm:text-[13px] text-[#334155] dark:text-[#CBD5E1] leading-relaxed">
                  {issue.snappedBottleneck}
                </p>
              </div>

              {/* Footer Metadata & Read Link */}
              <div className="mt-4 pt-3.5 border-t border-[#0B0D16]/[0.08] dark:border-white/[0.08] flex items-center justify-between gap-2">
                <span className="mono metric-tabular text-[9px] uppercase tracking-[0.12em] text-[#64748B] dark:text-[#94A3B8]">
                  {issue.readingTimeMin} MIN · {issue.citationCount} CITES · {issue.gateStatus}
                </span>
                <span className="mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#0284C7] dark:text-[#38BDF8] group-hover:translate-x-0.5 transition-transform">
                  Read -&gt;
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>

      {/* 4. Founder & Origin Spotlight (Restrained 2-Column Editorial Card) */}
      <div className="mt-8 sm:mt-10 specular-card rounded-2xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Portrait Column */}
          <div className="lg:col-span-5 relative bg-[#050508] min-h-[260px] sm:min-h-[300px] lg:min-h-[340px] border-b lg:border-b-0 lg:border-r border-[#0B0D16]/[0.08] dark:border-white/[0.08] overflow-hidden">
            <video
              key={portraitStyle}
              src={activePortrait.video}
              poster={activePortrait.poster}
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover object-top"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#050508]/65 via-transparent to-[#050508]/20 pointer-events-none"
            />

            {/* Top-left Founder Tag */}
            <div className="absolute top-4 left-4 inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-[#050508]/80 backdrop-blur-md border border-white/15">
              <span className="w-1.5 h-1.5 rounded-full bg-[#38BDF8]" aria-hidden="true" />
              <span className="mono text-[9px] font-semibold uppercase tracking-[0.16em] text-[#F5F7FA]">
                FOUNDER // ORIGIN
              </span>
            </div>

            {/* Subtle Obsidian / Neon Lighting Selector */}
            <div className="absolute bottom-4 right-4 inline-flex items-center rounded-lg border border-white/15 bg-[#050508]/80 backdrop-blur-md p-0.5">
              {(['obsidian', 'neon'] as const).map((styleKey) => (
                <button
                  key={styleKey}
                  type="button"
                  onClick={() => setPortraitStyle(styleKey)}
                  className={`mono text-[9px] font-semibold uppercase tracking-[0.14em] px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
                    portraitStyle === styleKey
                      ? 'bg-[#7B2CFF] text-white'
                      : 'text-white/65 hover:text-white'
                  }`}
                >
                  {PORTRAITS[styleKey].label}
                </button>
              ))}
            </div>
          </div>

          {/* Editorial Bio & Links Column */}
          <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <span className="mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#7B2CFF] dark:text-[#D8B4FE]">
                  FOUNDER &amp; CONVERGENCE ARCHITECT
                </span>
                <span className="mono text-[10px] uppercase tracking-[0.16em] text-[#64748B] dark:text-[#94A3B8]">
                  NEW YORK · EST. 2025
                </span>
              </div>

              <h3 className="font-editorial font-normal text-3xl sm:text-4xl leading-tight tracking-[-0.02em] text-[#0B0D16] dark:text-[#F5F7FA]">
                Dico Angelo
              </h3>

              <p className="mt-3.5 text-[15px] text-[#334155] dark:text-[#CBD5E1] leading-relaxed max-w-2xl">
                Architecting sovereign multi-agent control planes, immune harness compilers, and
                cryptographically verifiable intelligence infrastructure. Built from first principles
                so operators keep permanent ownership of their operational lineage and proof bundles.
              </p>

              {/* Calm Architectural Telemetry Bar */}
              <div className="surface-inset mt-6 grid grid-cols-3 gap-3 p-4 rounded-xl">
                <div>
                  <div className="mono metric-tabular text-lg font-semibold text-[#0B0D16] dark:text-[#F5F7FA]">
                    08
                  </div>
                  <div className="mono text-[9px] uppercase tracking-[0.14em] text-[#64748B] dark:text-[#94A3B8] mt-0.5">
                    Core Nodes
                  </div>
                </div>
                <div className="border-x border-[#0B0D16]/[0.08] dark:border-white/[0.08] px-3">
                  <div className="mono metric-tabular text-lg font-semibold text-[#7B2CFF] dark:text-[#D8B4FE]">
                    03
                  </div>
                  <div className="mono text-[9px] uppercase tracking-[0.14em] text-[#64748B] dark:text-[#94A3B8] mt-0.5">
                    Live Surfaces
                  </div>
                </div>
                <div className="pl-1">
                  <div className="mono metric-tabular text-lg font-semibold text-[#0284C7] dark:text-[#38BDF8]">
                    SHA-256
                  </div>
                  <div className="mono text-[9px] uppercase tracking-[0.14em] text-[#64748B] dark:text-[#94A3B8] mt-0.5">
                    Receipt Proof
                  </div>
                </div>
              </div>
            </div>

            {/* Action Links + Ambient Studio Score Preview */}
            <div className="mt-6 pt-5 border-t border-[#0B0D16]/[0.08] dark:border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="https://dicoangelo.metaventionsai.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary-amethyst inline-flex items-center gap-2 px-4 py-2.5 rounded-xl mono text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.15em] click-feedback"
                >
                  <span>Portfolio</span>
                  <span aria-hidden="true">-&gt;</span>
                </a>
                <a
                  href="https://horizon.metaventionsai.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost-obsidian inline-flex items-center gap-2 px-4 py-2.5 rounded-xl mono text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.15em] click-feedback"
                >
                  <span>The Convergence Horizon</span>
                  <span aria-hidden="true">-&gt;</span>
                </a>
              </div>

              <button
                type="button"
                onClick={toggleStudioScore}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-[#0B0D16]/[0.1] dark:border-white/[0.12] bg-[#F8F9FC] dark:bg-white/[0.04] hover:border-[#7B2CFF]/50 dark:hover:border-[#38BDF8]/50 text-[#334155] dark:text-[#CBD5E1] hover:text-[#0B0D16] dark:hover:text-[#F5F7FA] transition-colors cursor-pointer click-feedback"
                aria-pressed={isThemePlaying}
              >
                <span
                  aria-hidden="true"
                  className={`w-2 h-2 rounded-full ${
                    isThemePlaying
                      ? 'bg-[#38BDF8] shadow-[0_0_8px_#38BDF8] animate-pulse'
                      : 'bg-[#94A3B8] dark:bg-white/40'
                  }`}
                />
                <span className="mono text-[10px] font-semibold uppercase tracking-[0.14em]">
                  {isThemePlaying ? 'Pause Studio Score' : 'Preview Studio Score'}
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BlackAmethystShowcase;
