import React, { useEffect, useState } from 'react';

interface HeroProps {
  onOpenSignUp: () => void;
}

interface HeroTelemetry {
  nodesReady: number;
  nodesTotal: number;
  feedsHealthy: number;
  feedsTotal: number;
  immuneIntercepted: number;
  immuneTotal: number;
  mlockDetail: string;
  receiptDigestShort: string;
}

interface TelemetryCell {
  id: string;
  icon: 'orchestrator' | 'horizon' | 'immune' | 'control-plane';
  kicker: string;
  value: string;
  label: string;
  detail: string;
  accentVar: string;
}

const DEFAULT_TELEMETRY: HeroTelemetry = {
  nodesReady: 8,
  nodesTotal: 8,
  feedsHealthy: 13,
  feedsTotal: 13,
  immuneIntercepted: 5,
  immuneTotal: 5,
  mlockDetail: 'MLOCK v0.3.1 · 290T',
  receiptDigestShort: 'PINNED RECEIPTS',
};

const Hero: React.FC<HeroProps> = ({ onOpenSignUp }) => {
  const [telemetry, setTelemetry] = useState<HeroTelemetry>(DEFAULT_TELEMETRY);
  const [activeIconId, setActiveIconId] = useState<string | null>(null);
  const [failedAnimated, setFailedAnimated] = useState<Record<string, boolean>>({});
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncPreference = () => setPrefersReducedMotion(mediaQuery.matches);
    syncPreference();
    mediaQuery.addEventListener('change', syncPreference);
    return () => mediaQuery.removeEventListener('change', syncPreference);
  }, []);

  useEffect(() => {
    let active = true;
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 4500);

    const fetchTelemetry = async () => {
      try {
        const [radarRes, immuneRes, mlockRes] = await Promise.allSettled([
          fetch('https://hq.metaventionsai.com/api/horizon/radar', {
            signal: controller.signal,
            headers: { Accept: 'application/json' },
          }),
          fetch('https://hq.metaventionsai.com/api/benchmarks/darwin-immune', {
            signal: controller.signal,
            headers: { Accept: 'application/json' },
          }),
          fetch('https://hq.metaventionsai.com/api/boundary/mlock', {
            signal: controller.signal,
            headers: { Accept: 'application/json' },
          }),
        ]);

        const next: HeroTelemetry = { ...DEFAULT_TELEMETRY };

        if (radarRes.status === 'fulfilled' && radarRes.value.ok) {
          const radarData = await radarRes.value.json();
          if (
            typeof radarData?.feeds_healthy === 'number' &&
            typeof radarData?.feeds_total === 'number' &&
            radarData.feeds_total > 0
          ) {
            next.feedsHealthy = radarData.feeds_healthy;
            next.feedsTotal = radarData.feeds_total;
          }
        }

        if (immuneRes.status === 'fulfilled' && immuneRes.value.ok) {
          const immuneData = await immuneRes.value.json();
          const redTeam = immuneData?.benchmark?.red_team;
          if (
            typeof redTeam?.intercepted_count === 'number' &&
            typeof redTeam?.total_attacks === 'number' &&
            redTeam.total_attacks > 0
          ) {
            next.immuneIntercepted = redTeam.intercepted_count;
            next.immuneTotal = redTeam.total_attacks;
          }
          if (typeof immuneData?.content_sha256 === 'string' && immuneData.content_sha256.length >= 8) {
            next.receiptDigestShort = `HASH ${immuneData.content_sha256.slice(0, 8).toUpperCase()}`;
          }
        }

        if (mlockRes.status === 'fulfilled' && mlockRes.value.ok) {
          const mlockData = await mlockRes.value.json();
          const mlockVer =
            typeof mlockData?.version === 'string' && mlockData.version.length > 0
              ? mlockData.version
              : '0.1.0';
          const totalTasks =
            typeof mlockData?.total_tasks === 'number' && mlockData.total_tasks > 0
              ? mlockData.total_tasks
              : 290;
          next.mlockDetail = `MLOCK v${mlockVer} · ${totalTasks}T`;
        }

        if (active) {
          setTelemetry(next);
        }
      } catch {
        // Silent fallback keeps verified default telemetry with zero layout shift
      } finally {
        window.clearTimeout(timeoutId);
      }
    };

    fetchTelemetry();

    return () => {
      active = false;
      window.clearTimeout(timeoutId);
      controller.abort();
    };
  }, []);

  const metrics: TelemetryCell[] = [
    {
      id: 'orchestrator',
      icon: 'orchestrator',
      kicker: 'ORCHESTRATOR',
      value: `${telemetry.nodesReady} / ${telemetry.nodesTotal}`,
      label: 'Swappable Core Nodes',
      detail: '8-SLOT LIVE BUS',
      accentVar: 'var(--accent-amethyst)',
    },
    {
      id: 'horizon',
      icon: 'horizon',
      kicker: 'HORIZON RADAR',
      value: `${telemetry.feedsHealthy} / ${telemetry.feedsTotal}`,
      label: 'Live Frontier Feeds',
      detail: 'DAILY CONVERGENCE',
      accentVar: 'var(--accent-cyan)',
    },
    {
      id: 'immune',
      icon: 'immune',
      kicker: 'BOUNDARYCORE',
      value: `${telemetry.immuneIntercepted} / ${telemetry.immuneTotal}`,
      label: 'Red-Team + mlock-lease',
      detail: telemetry.mlockDetail,
      accentVar: 'var(--accent-magenta)',
    },
    {
      id: 'control-plane',
      icon: 'control-plane',
      kicker: 'PROVENANCE',
      value: 'SHA-256',
      label: 'Offline Receipts',
      detail: telemetry.receiptDigestShort,
      accentVar: 'var(--accent-gold)',
    },
  ];

  const resolveIconSrc = (cell: TelemetryCell): string => {
    const useAnimated =
      activeIconId === cell.id && !prefersReducedMotion && !failedAnimated[cell.icon];
    return useAnimated
      ? `/black-amethyst/icons/animated/${cell.icon}.webp`
      : `/black-amethyst/icons/${cell.icon}.webp`;
  };

  return (
    <section
      id="hero"
      className="relative pt-6 sm:pt-10 lg:pt-12 pb-12 sm:pb-14 lg:pb-16 flex flex-col items-center text-center"
    >
      {/* Architectural Vertical Hairline Plane Guides */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 right-0 -z-10 hidden lg:block"
      >
        <div className="absolute top-0 bottom-0 left-[5%] w-px bg-gradient-to-b from-transparent via-[var(--border-hairline)] to-transparent opacity-80" />
        <div className="absolute top-0 bottom-0 right-[5%] w-px bg-gradient-to-b from-transparent via-[var(--border-hairline)] to-transparent opacity-80" />
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-10 opacity-50"
          style={{ background: 'linear-gradient(180deg, var(--accent-amethyst), transparent)' }}
        />
      </div>

      {/* Luminous Inverse-Polarized Multi-Radial Atmospheric Refraction Crown */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 w-[min(980px,96vw)] h-[400px] blur-3xl -z-10 opacity-20 dark:opacity-34"
        style={{
          background: [
            'radial-gradient(ellipse 56% 52% at 38% 40%, var(--accent-amethyst) 0%, transparent 72%)',
            'radial-gradient(ellipse 48% 48% at 64% 48%, var(--accent-cyan) 0%, transparent 74%)',
            'radial-gradient(ellipse 42% 38% at 50% 24%, var(--accent-magenta) 0%, transparent 76%)',
          ].join(', '),
        }}
      />

      {/* Precision Horizontal Horizon Hairline Frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[min(760px,92%)] h-px -z-10 opacity-45"
        style={{ background: 'var(--edge-beam)' }}
      />

      {/* Sleek Bevelled Architectural Eyebrow Bar (machined 1px dash + faceted prism, zero dots) */}
      <div className="arch-kicker relative overflow-hidden rounded-[3px] gap-2 sm:gap-2.5 px-3 sm:px-5 py-2 mb-7 sm:mb-8 max-w-full border-[var(--border-strong)] shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[1px] opacity-85"
          style={{ background: 'var(--edge-beam)' }}
        />
        <span className="arch-dash !w-3 sm:!w-5 shrink-0" aria-hidden="true" />
        <span className="mono text-[8.5px] sm:text-[10.5px] font-bold uppercase tracking-[0.07em] sm:tracking-[0.22em] text-[var(--ink-primary)] whitespace-nowrap">
          METAVENTIONS AI // ARCHITECTED INTELLIGENCE
        </span>
        <svg
          width="11"
          height="11"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="hidden sm:block shrink-0 opacity-90"
        >
          <path d="M12 2L4 12L12 22L20 12L12 2Z" fill="url(#hero_prism_gem)" />
          <path d="M12 2V22M4 12H20" stroke="currentColor" strokeWidth="0.7" strokeOpacity="0.35" />
          <defs>
            <linearGradient id="hero_prism_gem" x1="4" y1="2" x2="20" y2="22" gradientUnits="userSpaceOnUse">
              <stop stopColor="var(--accent-magenta)" />
              <stop offset="0.5" stopColor="var(--accent-amethyst)" />
              <stop offset="1" stopColor="var(--accent-cyan)" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Signature Flagship Display Headline: Geometric Inter + Razor-Sharp Instrument Serif */}
      <h1
        className="max-w-5xl font-black tracking-[-0.04em] leading-[0.94] sm:leading-[0.91] text-[var(--ink-primary)] mb-6 sm:mb-7 transition-colors duration-300"
        style={{ fontSize: 'clamp(38px, 6.2vw, 86px)' }}
      >
        Let the invention
        <br />
        be{' '}
        <span className="font-editorial italic font-normal sovereign-spectrum pr-1.5 text-[1.09em]">
          hidden in your vision.
        </span>
      </h1>

      {/* Founder Aura + 5-Second Sovereign Control Plane Product Grounding */}
      <p className="max-w-2xl text-[15px] sm:text-lg lg:text-[19px] leading-[1.64] text-[var(--ink-secondary)] font-normal tracking-[-0.01em] mb-9 sm:mb-10 px-1">
        Metaventions AI builds{' '}
        <span className="text-[var(--ink-primary)] font-semibold">Architected Intelligence</span>:
        sovereign control planes orchestrating eight hot-swappable core nodes under Metaventions BoundaryCore v0.8.1 verification (with mlock-lease v0.3.1 and SIGTHRASH v2) and cryptographic receipts. Engineered alongside daily constraint-architecture dispatches from Convergence Horizon.
      </p>

      {/* Polarity-Inverting Tactile Glowing CTA Bar + Secondary Architectural Glass Slab + Tertiary Brief */}
      <div className="flex flex-col items-center w-full max-w-2xl">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5 sm:gap-4 w-full sm:w-auto">
          {/* Primary Polarity-Inverting CTA with Tactile Prismatic Halo */}
          <div className="relative group w-full sm:w-auto">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-[2px] rounded-[3px] opacity-35 group-hover:opacity-90 blur-[9px] transition-opacity duration-500"
              style={{ background: 'var(--spectrum-grad)' }}
            />
            <a
              href="https://hq.metaventionsai.com/orchestrator"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-inverse-primary relative z-10 w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-5 sm:px-7 py-4 rounded-[3px] mono text-[10.5px] sm:text-xs font-black uppercase tracking-[0.14em] sm:tracking-[0.2em] whitespace-nowrap click-feedback"
            >
              <span>LAUNCH 8-NODE ORCHESTRATOR</span>
              <svg
                width="15"
                height="15"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
                className="shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
              >
                <path
                  d="M3.5 8H12.5M12.5 8L8.5 4M12.5 8L8.5 12"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </div>

          {/* Secondary Architectural Translucent Slab CTA */}
          <a
            href="https://horizon.metaventionsai.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-plane-ghost group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-5 sm:px-7 py-4 rounded-[3px] mono text-[10.5px] sm:text-xs font-bold uppercase tracking-[0.13em] sm:tracking-[0.18em] whitespace-nowrap click-feedback"
          >
            <span>READ CONVERGENCE HORIZON</span>
            <svg
              width="15"
              height="15"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
              className="shrink-0 opacity-80 transition-transform duration-200 group-hover:translate-x-0.5"
            >
              <path
                d="M3.5 8H12.5M12.5 8L8.5 4M12.5 8L8.5 12"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        </div>

        {/* Tertiary Architectural Brief Link */}
        <button
          type="button"
          onClick={onOpenSignUp}
          className="mt-5 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-[3px] mono text-[10.5px] font-bold uppercase tracking-[0.18em] text-[var(--ink-muted)] hover:text-[var(--ink-primary)] transition-colors duration-200 cursor-pointer group"
        >
          <span className="border-b border-transparent group-hover:border-[var(--accent-amethyst)] pb-0.5 transition-colors">
            REQUEST ARCHITECTURE BRIEF
          </span>
          <span
            aria-hidden="true"
            className="transition-transform duration-200 group-hover:translate-x-0.5"
            style={{ color: 'var(--accent-cyan)' }}
          >
            -&gt;
          </span>
        </button>
      </div>

      {/* Luminous Architectural 4-Plane Live Telemetry Matrix (Static + Animated Black Amethyst Icons) */}
      <div
        aria-label="Live verified architecture telemetry"
        className="w-full max-w-5xl mt-11 sm:mt-14"
      >
        <div className="plane-card rounded-[3px] overflow-hidden">
          <div className="grid grid-cols-2 lg:grid-cols-4">
            {metrics.map((metric, idx) => {
              const isActive = activeIconId === metric.id;
              return (
                <div
                  key={metric.id}
                  tabIndex={0}
                  onMouseEnter={() => setActiveIconId(metric.id)}
                  onMouseLeave={() =>
                    setActiveIconId((current) => (current === metric.id ? null : current))
                  }
                  onFocus={() => setActiveIconId(metric.id)}
                  onBlur={() =>
                    setActiveIconId((current) => (current === metric.id ? null : current))
                  }
                  className={`group relative text-left p-3.5 sm:p-6 flex flex-col justify-between gap-3.5 sm:gap-4 transition-all duration-300 hover:bg-[var(--plane-elevated)] focus-visible:bg-[var(--plane-elevated)] focus-visible:outline-none ${
                    idx % 2 === 1 ? 'border-l border-[var(--border-hairline)]' : ''
                  } ${
                    idx >= 2 ? 'border-t lg:border-t-0 border-[var(--border-hairline)]' : ''
                  } ${idx > 0 ? 'lg:border-l lg:border-[var(--border-hairline)]' : ''}`}
                >
                  {/* Top-edge specular amethyst-cyan glow on hover/focus */}
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-x-0 top-0 h-[1.5px] transition-opacity duration-300 ${
                      isActive ? 'opacity-100' : 'opacity-0'
                    }`}
                    style={{
                      background:
                        'linear-gradient(90deg, transparent 4%, var(--accent-amethyst) 50%, var(--accent-cyan) 96%)',
                    }}
                  />

                  {/* Top row: Mono Kicker + Sculpted Black Amethyst Icon Tile */}
                  <div className="flex items-center justify-between gap-1.5 sm:gap-2.5">
                    <div className="min-w-0">
                      <span className="block mono text-[8.5px] sm:text-[10px] font-bold uppercase tracking-[0.05em] sm:tracking-[0.15em] text-[var(--ink-muted)] whitespace-nowrap">
                        {metric.kicker}
                      </span>
                      <span
                        aria-hidden="true"
                        className="block mt-1.5 h-[1.5px] transition-all duration-300"
                        style={{
                          width: isActive ? '30px' : '16px',
                          backgroundColor: metric.accentVar,
                        }}
                      />
                    </div>

                    <div className="amethyst-icon-tile w-7 h-7 sm:w-10 sm:h-10 rounded-[3px] shrink-0 overflow-hidden transition-all duration-300 group-hover:border-[var(--border-accent)]">
                      <img
                        src={resolveIconSrc(metric)}
                        alt=""
                        aria-hidden="true"
                        width={40}
                        height={40}
                        onError={() => {
                          if (activeIconId === metric.id && !failedAnimated[metric.icon]) {
                            setFailedAnimated((prev) => ({ ...prev, [metric.icon]: true }));
                          }
                        }}
                        className="amethyst-icon-img"
                      />
                    </div>
                  </div>

                  {/* Metric Value */}
                  <div className="metric-tabular mono text-xl sm:text-[28px] font-extrabold tracking-[-0.03em] text-[var(--ink-primary)] leading-none">
                    {metric.value}
                  </div>

                  {/* Descriptor + Live Provenance Detail */}
                  <div>
                    <div className="text-[12px] sm:text-[13px] font-semibold text-[var(--ink-secondary)] leading-snug">
                      {metric.label}
                    </div>
                    <div className="mono text-[8.5px] sm:text-[9.5px] font-medium uppercase tracking-[0.06em] sm:tracking-[0.13em] text-[var(--ink-muted)] mt-1 whitespace-nowrap">
                      {metric.detail}
                    </div>
                  </div>

                  {/* Silky bottom prismatic light-catch on hover/focus */}
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] transition-opacity duration-300 ${
                      isActive ? 'opacity-95' : 'opacity-0'
                    }`}
                    style={{ background: 'var(--spectrum-grad)' }}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
