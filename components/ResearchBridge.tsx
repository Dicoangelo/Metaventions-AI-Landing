import React, { useEffect, useState } from 'react';
import Reveal from './Reveal';
import {
  FEATURED_ISSUE_SLUG,
  PINFORGE_ISSUE_SLUG,
  formatReadCount,
  useHorizonTelemetry,
} from '../hooks/useHorizonTelemetry';

type ResearchIconId = 'horizon' | 'kernel' | 'frontier' | 'control-plane' | 'graph';

interface ResearchSurface {
  id: string;
  icon: ResearchIconId;
  kicker: string;
  title: string;
  description: string;
  specs: string[];
  accentVar: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel: string;
  secondaryHref: string;
  relatedSlug?: string;
}

const FEATURED_DISPATCH = {
  issueLabel: 'ISSUE #013 // FEATURED DISPATCH',
  dateLabel: 'DECEMBER 25, 2026',
  gateLabel: '10/10 IMMUNE GATE',
  title:
    'SeamForge v0.3: Closing MIT FormalGen, 1.35M-Shot qLDPC Hook Errors, and Automated Dimensional Discovery',
  summary:
    'SeamForge closes MIT FormalGen Pass-4 failures with live Lean 4.12 synthesis, runs 1.35 million PinForge-CavityOSD qLDPC shots head-to-head against IBM Bravyi, cuts time-ordered hook false rejects to 0.00%, and now expands in SeamForge v0.4.0 to five drop-in Lean, Stim, CalculiX, OpenFOAM, and Abaqus CLI auditors sealed by 42 Ed25519 Merkle receipts.',
  issueHref:
    'https://horizon.metaventionsai.com/horizon/2026-12-25-seamforge-v03-closing-formal-physical-seam',
  archiveHref: 'https://horizon.metaventionsai.com/horizon',
  horizonHref: 'https://horizon.metaventionsai.com/',
  seamforgeReleaseHref:
    'https://github.com/Dicoangelo/seamforge/releases/tag/v0.4.0',
  metrics: [
    {
      value: '73 + 25',
      label: 'Lean 4.12 Theorems',
      detail: 'STATIC + DYNAMIC',
      accentVar: 'var(--accent-amethyst)',
    },
    {
      value: '1.35M',
      label: 'Live qLDPC Shots',
      detail: 'VS IBM BRAVYI',
      accentVar: 'var(--accent-cyan)',
    },
    {
      value: '0.00%',
      label: 'Pi_hook_TO Rejects',
      detail: '428 GROSS SCHEDULES',
      accentVar: 'var(--accent-teal)',
    },
    {
      value: '42 / 42',
      label: 'Merkle Receipts',
      detail: 'ED25519 + RFC 6962',
      accentVar: 'var(--accent-gold)',
    },
  ],
};

const RESEARCH_SURFACES: ResearchSurface[] = [
  {
    id: 'seamforge',
    icon: 'kernel',
    kicker: 'OPEN SOURCE // v0.4.0 · LEAN 4.12 + OPENFOAM + ABAQUS + STIM',
    title: 'SeamForge v0.4.0',
    description:
      'Closed-loop formal-to-physical verification compiler pairing SymPy SI dimensional-matrix nullspace discovery, live Lean 4.12 theorem synthesis, biased and coherent Stim QEC audits, and five drop-in CLI auditors (audit-lean, audit-stim, wrap-ccx, wrap-openfoam, wrap-abaqus) with offline Ed25519 Merkle receipts.',
    specs: ['v0.4.0', '5 CLI Auditors', 'OpenFOAM + Abaqus', '42 Merkle Receipts'],
    accentVar: 'var(--accent-amethyst)',
    primaryLabel: 'SeamForge v0.4.0 Release',
    primaryHref: 'https://github.com/Dicoangelo/seamforge/releases/tag/v0.4.0',
    secondaryLabel: 'GitHub Repository',
    secondaryHref: 'https://github.com/Dicoangelo/seamforge',
    relatedSlug: FEATURED_ISSUE_SLUG,
  },
  {
    id: 'pinforge',
    icon: 'frontier',
    kicker: 'OPEN SOURCE // v1.6.0 · C++17 QLDPC + TRITON',
    title: 'PinForge v1.6.0',
    description:
      'Cross-silo autonomous discovery engine uniting CavityOSD C++17 Bivariate Bicycle qLDPC decoding (SEAMFORGE_V03_OPT at d=6/10/11) with native-BF16 7B Triton KV-cache quantization (7.44x compression at 16K) and 12 Ed25519-sealed ledgers.',
    specs: ['v1.6.0', 'CavityOSD C++17', '7.44x 7B KV Cache', '12 Sealed Ledgers'],
    accentVar: 'var(--accent-cyan)',
    primaryLabel: 'View on GitHub',
    primaryHref: 'https://github.com/Dicoangelo/pinforge',
    secondaryLabel: 'Read Issue #011',
    secondaryHref:
      'https://horizon.metaventionsai.com/horizon/2026-12-22-cross-silo-compiler-qldpc-cavity-osd-dc-kv-cache',
    relatedSlug: PINFORGE_ISSUE_SLUG,
  },
  {
    id: 'conductor-hq',
    icon: 'control-plane',
    kicker: 'CONTROL PLANE // SOVEREIGN RUNTIME',
    title: 'Convergence Conductor HQ',
    description:
      'Live multi-agent control plane compiling five-stage DAG contracts, eight hot-swappable orchestration cartridges, Metaventions BoundaryCore v0.8.1 immune gates, mlock-lease v0.3.1, and Hurst + MAST stability monitors.',
    specs: ['8-Node Bus', 'BoundaryCore v0.8.1', 'mlock-lease v0.3.1', 'Hurst + MAST'],
    accentVar: 'var(--accent-teal)',
    primaryLabel: 'Open HQ Control Plane',
    primaryHref: 'https://hq.metaventionsai.com/',
    secondaryLabel: 'Orchestrator',
    secondaryHref: 'https://hq.metaventionsai.com/orchestrator',
  },
  {
    id: 'harness-index',
    icon: 'graph',
    kicker: 'OPEN INDEX // MODEL-7 + REMOTE MCP',
    title: 'Harness Index',
    description:
      'Ed25519-signed frontier agent harness lite-graph mapping 78 primary-source specifications, 414 typed architectural edges, and 89/89 live-verified citations with 14 Remote /mcp tools and interactive Scalar /docs/.',
    specs: ['78 Primary Specs', '414 Typed Edges', '14 Remote MCP', 'Ed25519 Signed'],
    accentVar: 'var(--accent-gold)',
    primaryLabel: 'Open Harness Index',
    primaryHref: 'https://index.metaventionsai.com/',
    secondaryLabel: 'Horizon Archive',
    secondaryHref: 'https://horizon.metaventionsai.com/horizon',
  },
];

const ResearchBridge: React.FC = () => {
  const horizon = useHorizonTelemetry();
  const [activeId, setActiveId] = useState<string | null>(null);
  const [failedAnimated, setFailedAnimated] = useState<Record<string, boolean>>({});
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

  const resolveIcon = (id: string, icon: ResearchIconId): string => {
    const useAnimated = activeId === id && !prefersReducedMotion && !failedAnimated[icon];
    return useAnimated
      ? `/black-amethyst/icons/animated/${icon}.webp`
      : `/black-amethyst/icons/${icon}.webp`;
  };

  const totalReadsLabel = formatReadCount(horizon.totalViews);
  const featuredReadsLabel = formatReadCount(
    horizon.countsBySlug[FEATURED_ISSUE_SLUG]
  );

  const provenanceLinks = [
    { label: 'The Convergence Horizon', href: 'https://horizon.metaventionsai.com/' },
    {
      label: `All ${horizon.totalIssues} Dispatches`,
      href: 'https://horizon.metaventionsai.com/horizon',
    },
    {
      label: 'SeamForge v0.4.0',
      href: 'https://github.com/Dicoangelo/seamforge/releases/tag/v0.4.0',
    },
    { label: 'ORCID 0009-0001-6291-7311', href: 'https://orcid.org/0009-0001-6291-7311' },
    { label: 'GitHub @Dicoangelo', href: 'https://github.com/Dicoangelo' },
  ];

  return (
    <section
      id="research"
      aria-labelledby="research-publications-heading"
      className="section-shell relative"
    >
      {/* Section Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12 pb-8 border-b border-[var(--border-hairline)]">
        <div className="max-w-3xl">
          <div className="arch-kicker mb-4">
            <span className="arch-dash" aria-hidden="true" />
            <span>05 // RESEARCH &amp; PUBLICATIONS</span>
          </div>

          <h2
            id="research-publications-heading"
            className="text-3xl sm:text-5xl lg:text-[54px] font-black leading-[1.02] tracking-[-0.035em] text-[var(--ink-primary)]"
          >
            Open proofs.{' '}
            <span className="font-editorial italic font-normal sovereign-spectrum text-[1.08em]">
              Live dispatches.
            </span>
          </h2>

          <p className="mt-4 text-[15px] sm:text-base text-[var(--ink-secondary)] leading-relaxed max-w-2xl">
            Every architectural thesis is paired with public code, reproducible benchmark ledgers,
            and cryptographically signed dispatches published directly from The Convergence Horizon.
          </p>
        </div>

        <div className="flex flex-col items-start lg:items-end gap-2.5 shrink-0">
          {/* Live Readership Telemetry Pill */}
          <div className="telemetry-live-pill px-3.5 py-2 mono metric-tabular text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--ink-primary)]">
            <span className="telemetry-pulse-bar" aria-hidden="true" />
            <span>
              {totalReadsLabel
                ? `LIVE READERSHIP: ${totalReadsLabel}`
                : `HORIZON RADAR: ${horizon.gateStatus}`}
            </span>
            {horizon.articleViews !== null && (
              <span className="hidden sm:inline text-[var(--accent-cyan)]">
                · {horizon.articleViews.toLocaleString()} DISPATCH
              </span>
            )}
          </div>

          <div className="plane-inset rounded-sm px-4 py-2.5 border-l-2 border-l-[var(--accent-amethyst)] mono metric-tabular text-[10px] tracking-[0.14em] uppercase text-[var(--ink-muted)] lg:text-right leading-relaxed">
            <div className="text-[var(--ink-primary)] font-bold">
              HORIZON ARCHIVE: {horizon.totalIssues} VERIFIED ISSUES
            </div>
            <div className="text-[var(--accent-cyan)] font-semibold">
              PROVENANCE: ED25519 + SHA-256 MERKLE
            </div>
          </div>
        </div>
      </div>

      {/* Featured Publication Slab: Horizon Issue #013 + SeamForge v0.4.0 */}
      <Reveal delayMs={0}>
        <article
          onMouseEnter={() => setActiveId('featured-issue-013')}
          onMouseLeave={() =>
            setActiveId((prev) => (prev === 'featured-issue-013' ? null : prev))
          }
          onFocus={() => setActiveId('featured-issue-013')}
          onBlur={() =>
            setActiveId((prev) => (prev === 'featured-issue-013' ? null : prev))
          }
          className="group plane-card glass-slab-floating rounded-sm p-5 sm:p-8 lg:p-10 mb-6 lg:mb-7"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 items-center">
            {/* Narrative & Direct Crawl Actions */}
            <div className="lg:col-span-7 flex flex-col">
              <div className="flex flex-wrap items-center gap-2 mb-4">
                <span className="mono metric-tabular text-[9.5px] sm:text-[10px] font-bold uppercase tracking-[0.14em] sm:tracking-[0.16em] px-2.5 py-1 rounded-sm border border-[var(--border-accent)] bg-[var(--plane-inset)] text-[var(--accent-amethyst)]">
                  {FEATURED_DISPATCH.issueLabel}
                </span>
                <span className="mono metric-tabular text-[9.5px] sm:text-[10px] font-semibold uppercase tracking-[0.12em] sm:tracking-[0.14em] px-2.5 py-1 rounded-sm border border-[var(--border-hairline)] bg-[var(--plane-inset)] text-[var(--ink-muted)]">
                  {FEATURED_DISPATCH.dateLabel}
                </span>
                <span className="mono metric-tabular text-[9.5px] sm:text-[10px] font-bold uppercase tracking-[0.12em] sm:tracking-[0.14em] px-2.5 py-1 rounded-sm border border-[var(--border-hairline)] bg-[var(--plane-inset)] text-[var(--accent-teal)]">
                  {FEATURED_DISPATCH.gateLabel}
                </span>
                {featuredReadsLabel && (
                  <span className="telemetry-live-pill px-2.5 py-1 mono metric-tabular text-[9.5px] sm:text-[10px] font-bold uppercase tracking-[0.12em] text-[var(--accent-cyan)]">
                    <span className="telemetry-pulse-bar" aria-hidden="true" />
                    ISSUE #013: {featuredReadsLabel}
                  </span>
                )}
              </div>

              <div className="flex items-start gap-3 sm:gap-3.5 mb-3.5">
                <div
                  className="amethyst-icon-tile rounded-sm overflow-hidden shrink-0 flex items-center justify-center mt-1"
                  style={{ width: 38, height: 38 }}
                >
                  <img
                    src={resolveIcon('featured-issue-013', 'horizon')}
                    alt="The Convergence Horizon Issue 013 emblem"
                    width={38}
                    height={38}
                    loading="lazy"
                    decoding="async"
                    onError={() =>
                      setFailedAnimated((prev) =>
                        prev.horizon ? prev : { ...prev, horizon: true }
                      )
                    }
                    className="amethyst-icon-img w-full h-full object-cover select-none"
                  />
                </div>
                <h3 className="text-[21px] sm:text-[28px] lg:text-[31px] font-black leading-[1.12] tracking-[-0.03em] text-[var(--ink-primary)]">
                  <a
                    href={FEATURED_DISPATCH.issueHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[var(--accent-amethyst)] transition-colors"
                  >
                    {FEATURED_DISPATCH.title}
                  </a>
                </h3>
              </div>

              <p className="text-[14px] sm:text-[15px] leading-relaxed text-[var(--ink-secondary)] mb-6">
                {FEATURED_DISPATCH.summary}
              </p>

              <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                <a
                  href={FEATURED_DISPATCH.issueHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-inverse-primary px-4 sm:px-5 py-3 rounded-sm mono text-[10px] sm:text-[10.5px] font-bold uppercase tracking-[0.14em] sm:tracking-[0.16em] click-feedback"
                >
                  <span>Read Issue #013</span>
                  <span aria-hidden="true">-&gt;</span>
                </a>
                <a
                  href={FEATURED_DISPATCH.seamforgeReleaseHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-plane-ghost px-4 sm:px-5 py-3 rounded-sm mono metric-tabular text-[10px] sm:text-[10.5px] font-bold uppercase tracking-[0.14em] sm:tracking-[0.16em] click-feedback"
                >
                  <span>SeamForge v0.4.0</span>
                  <span aria-hidden="true">-&gt;</span>
                </a>
                <a
                  href={FEATURED_DISPATCH.archiveHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mono metric-tabular text-[10px] sm:text-[10.5px] font-bold uppercase tracking-[0.14em] text-[var(--accent-cyan)] hover:text-[var(--ink-primary)] transition-colors px-2 py-2"
                >
                  Horizon Archive ({horizon.totalIssues}) -&gt;
                </a>
              </div>
            </div>

            {/* 2x2 Verified Proof Telemetry Matrix */}
            <div className="lg:col-span-5">
              <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
                {FEATURED_DISPATCH.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="plane-inset rounded-sm p-3.5 sm:p-4 border-t-2 flex flex-col justify-between gap-2 transition-colors duration-200 hover:bg-[var(--plane-elevated)]"
                    style={{ borderTopColor: metric.accentVar }}
                  >
                    <div className="mono metric-tabular text-xl sm:text-[26px] font-extrabold tracking-[-0.03em] text-[var(--ink-primary)] leading-none">
                      {metric.value}
                    </div>
                    <div>
                      <div className="text-[11.5px] sm:text-xs font-semibold text-[var(--ink-secondary)]">
                        {metric.label}
                      </div>
                      <div className="mono text-[8.5px] sm:text-[9px] font-semibold uppercase tracking-[0.12em] sm:tracking-[0.14em] text-[var(--ink-muted)] mt-0.5">
                        {metric.detail}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </article>
      </Reveal>

      {/* 4-Card Canonical Research & Open-Source Bridge Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6">
        {RESEARCH_SURFACES.map((surface, idx) => {
          const surfaceReads = surface.relatedSlug
            ? formatReadCount(horizon.countsBySlug[surface.relatedSlug])
            : null;
          return (
            <Reveal key={surface.id} delayMs={idx * 70} className="h-full">
              <article
                onMouseEnter={() => setActiveId(surface.id)}
                onMouseLeave={() =>
                  setActiveId((prev) => (prev === surface.id ? null : prev))
                }
                onFocus={() => setActiveId(surface.id)}
                onBlur={() =>
                  setActiveId((prev) => (prev === surface.id ? null : prev))
                }
                className="group plane-card glass-slab-floating h-full relative rounded-sm p-5 sm:p-7 flex flex-col transition-transform duration-300 hover:-translate-y-0.5"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 left-0 right-0 h-[1.5px] opacity-85"
                  style={{ backgroundColor: surface.accentVar }}
                />

                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <div className="mono text-[9.5px] sm:text-[10px] font-bold uppercase tracking-[0.14em] sm:tracking-[0.16em] text-[var(--ink-muted)]">
                    {surface.kicker}
                  </div>
                  {surfaceReads && (
                    <span className="mono metric-tabular text-[9px] font-bold uppercase tracking-[0.12em] px-2 py-0.5 rounded-sm border border-[var(--border-hairline)] bg-[var(--plane-inset)] text-[var(--accent-cyan)] shrink-0">
                      {surfaceReads}
                    </span>
                  )}
                </div>

                <div className="flex items-start gap-3 mb-3">
                  <div
                    className="amethyst-icon-tile rounded-sm overflow-hidden shrink-0 flex items-center justify-center mt-0.5"
                    style={{ width: 32, height: 32 }}
                  >
                    <img
                      src={resolveIcon(surface.id, surface.icon)}
                      alt={`${surface.title} emblem`}
                      width={32}
                      height={32}
                      loading="lazy"
                      decoding="async"
                      onError={() =>
                        setFailedAnimated((prev) =>
                          prev[surface.icon] ? prev : { ...prev, [surface.icon]: true }
                        )
                      }
                      className="amethyst-icon-img w-full h-full object-cover select-none"
                    />
                  </div>
                  <h3 className="text-[20px] sm:text-[23px] font-extrabold leading-[1.15] tracking-[-0.025em] text-[var(--ink-primary)] group-hover:text-[var(--accent-amethyst)] transition-colors">
                    <a
                      href={surface.primaryHref}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {surface.title}
                    </a>
                  </h3>
                </div>

                <p className="text-[13.5px] sm:text-sm leading-relaxed text-[var(--ink-secondary)] mb-5 flex-1">
                  {surface.description}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-5">
                  {surface.specs.map((spec) => (
                    <span
                      key={spec}
                      className="plane-inset mono metric-tabular text-[10px] font-semibold tracking-[0.05em] px-2.5 py-1 rounded-sm text-[var(--ink-secondary)]"
                    >
                      {spec}
                    </span>
                  ))}
                </div>

                <div className="mt-auto pt-4 border-t border-[var(--border-hairline)] flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={surface.primaryHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 mono text-[10.5px] font-bold uppercase tracking-[0.15em] text-[var(--ink-primary)] hover:text-[var(--accent-cyan)] transition-colors py-1"
                  >
                    <span>{surface.primaryLabel}</span>
                    <span aria-hidden="true">-&gt;</span>
                  </a>

                  <a
                    href={surface.secondaryHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 mono text-[10.5px] font-bold uppercase tracking-[0.14em] text-[var(--accent-amethyst)] hover:text-[var(--ink-primary)] transition-colors py-1"
                  >
                    <span>{surface.secondaryLabel}</span>
                    <span aria-hidden="true">-&gt;</span>
                  </a>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>

      {/* Canonical Provenance & Directory Strip */}
      <div className="mt-6 plane-inset rounded-sm px-4 sm:px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="arch-tick shrink-0" aria-hidden="true" />
          <span className="mono text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--ink-muted)]">
            CANONICAL RESEARCH GRAPH
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-x-4 sm:gap-x-5 gap-y-2">
          {provenanceLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="mono metric-tabular text-[10.5px] font-semibold tracking-[0.1em] text-[var(--ink-secondary)] hover:text-[var(--accent-cyan)] transition-colors"
            >
              {link.label} -&gt;
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ResearchBridge;
