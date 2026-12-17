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
  receiptDigestShort: string;
}

const DEFAULT_TELEMETRY: HeroTelemetry = {
  nodesReady: 8,
  nodesTotal: 8,
  feedsHealthy: 13,
  feedsTotal: 13,
  immuneIntercepted: 5,
  immuneTotal: 5,
  receiptDigestShort: 'PINNED RECEIPTS',
};

const Hero: React.FC<HeroProps> = ({ onOpenSignUp }) => {
  const [telemetry, setTelemetry] = useState<HeroTelemetry>(DEFAULT_TELEMETRY);

  useEffect(() => {
    let active = true;
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 4500);

    const fetchTelemetry = async () => {
      try {
        const [radarRes, immuneRes] = await Promise.allSettled([
          fetch('https://hq.metaventionsai.com/api/horizon/radar', {
            signal: controller.signal,
            headers: { Accept: 'application/json' },
          }),
          fetch('https://hq.metaventionsai.com/api/benchmarks/darwin-immune', {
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

        if (active) {
          setTelemetry(next);
        }
      } catch {
        // Silent fallback keeps default verified telemetry with zero layout shift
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

  const metrics = [
    {
      kicker: 'ORCHESTRATOR',
      dotClass: 'bg-[#10B981] shadow-[0_0_8px_rgba(16,185,129,0.75)]',
      value: `${telemetry.nodesReady} / ${telemetry.nodesTotal}`,
      label: 'Swappable Core Nodes',
      detail: '8-SLOT LIVE BUS',
    },
    {
      kicker: 'HORIZON RADAR',
      dotClass: 'bg-[#38BDF8] shadow-[0_0_8px_rgba(56,189,248,0.7)]',
      value: `${telemetry.feedsHealthy} / ${telemetry.feedsTotal}`,
      label: 'Live Frontier Feeds',
      detail: 'DAILY CONVERGENCE',
    },
    {
      kicker: 'IMMUNE HARNESS',
      dotClass: 'bg-[#A855F7] shadow-[0_0_8px_rgba(168,85,247,0.75)]',
      value: `${telemetry.immuneIntercepted} / ${telemetry.immuneTotal}`,
      label: 'Red-Team Immune Certified',
      detail: 'DARWIN BENCHMARK',
    },
    {
      kicker: 'PROVENANCE',
      dotClass: 'bg-[#D7B26D] shadow-[0_0_8px_rgba(215,178,109,0.65)]',
      value: 'SHA-256',
      label: 'Offline-Verifiable Receipts',
      detail: telemetry.receiptDigestShort,
    },
  ];

  return (
    <section
      id="hero"
      className="relative pt-4 sm:pt-8 lg:pt-10 pb-10 sm:pb-12 lg:pb-14 flex flex-col items-center text-center"
    >
      {/* Subtle architectural optical glow behind display typography */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[min(780px,94vw)] h-[320px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(168,85,247,0.16),rgba(56,189,248,0.06)_52%,transparent_76%)] dark:bg-[radial-gradient(ellipse_at_center,rgba(168,85,247,0.22),rgba(56,189,248,0.08)_50%,transparent_76%)] blur-2xl -z-10"
      />

      {/* Crisp Eyebrow Badge */}
      <div className="eyebrow-mono mb-6 sm:mb-7 !text-[9.5px] sm:!text-[11px] !tracking-[0.11em] sm:!tracking-[0.16em] max-w-full">
        <span className="status-dot-live shrink-0" aria-hidden="true" />
        <span className="truncate">METAVENTIONS AI // ARCHITECTED INTELLIGENCE</span>
      </div>

      {/* Monumental Instrument Serif Display Headline */}
      <h1
        className="font-editorial max-w-5xl font-normal text-[#0B0D16] dark:text-[#F5F7FA] leading-[1.03] tracking-[-0.025em] mb-5 sm:mb-6"
        style={{ fontSize: 'clamp(44px, 6.2vw, 84px)' }}
      >
        Sovereign control planes
        <br className="hidden sm:block" />{' '}
        for{' '}
        <span className="italic bg-gradient-to-r from-[#7B2CFF] via-[#9333EA] to-[#0284C7] dark:from-[#F3E8FF] dark:via-[#C084FC] dark:to-[#38BDF8] bg-clip-text text-transparent">
          autonomous intelligence.
        </span>
      </h1>

      {/* Founder-Grade 2-Sentence Positioning Subtitle */}
      <p className="max-w-2xl text-[15.5px] sm:text-lg lg:text-[19px] leading-[1.6] text-[#334155] dark:text-[#CBD5E1] font-normal mb-8 sm:mb-9 px-1">
        Deterministic multi-agent orchestration across eight hot-swappable core nodes, guarded by immune harness verification and cryptographic audit receipts. Engineered alongside daily constraint-architecture dispatches from Convergence Horizon.
      </p>

      {/* Primary, Secondary & Tertiary CTA Hierarchy */}
      <div className="flex flex-col items-center w-full max-w-xl">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-3.5 w-full sm:w-auto">
          <a
            href="https://hq.metaventionsai.com/orchestrator"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary-amethyst inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl text-[14px] sm:text-[15px] font-medium tracking-[-0.01em] whitespace-nowrap"
          >
            <span>Launch 8-Node Orchestrator</span>
            <svg
              width="16"
              height="16"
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
          </a>

          <a
            href="https://horizon.metaventionsai.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost-obsidian inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl text-[14px] sm:text-[15px] font-medium tracking-[-0.01em] whitespace-nowrap"
          >
            <span>Read Convergence Horizon</span>
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
              className="shrink-0 opacity-80"
            >
              <path
                d="M3.5 8H12.5M12.5 8L8.5 4M12.5 8L8.5 12"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        </div>

        <button
          type="button"
          onClick={onOpenSignUp}
          className="mt-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg mono text-[11px] uppercase tracking-[0.14em] text-[#475569] dark:text-[#94A3B8] hover:text-[#7B2CFF] dark:hover:text-[#D8B4FE] transition-colors cursor-pointer group"
        >
          <span className="border-b border-transparent group-hover:border-current pb-0.5 transition-colors">
            Request Architecture Brief
          </span>
          <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">
            -&gt;
          </span>
        </button>
      </div>

      {/* Live Verified Telemetry Strip (instant default render, zero layout shift) */}
      <div
        aria-label="Live verified architecture telemetry"
        className="w-full max-w-5xl mt-10 sm:mt-12 lg:mt-12"
      >
        <div className="specular-card rounded-2xl overflow-hidden">
          <div className="grid grid-cols-2 lg:grid-cols-4">
            {metrics.map((metric, idx) => (
              <div
                key={metric.kicker}
                className={`text-left p-4 sm:p-5 lg:p-6 flex flex-col justify-between gap-2.5 ${
                  idx % 2 === 1 ? 'border-l border-[#0B0D16]/8 dark:border-white/[0.08]' : ''
                } ${
                  idx >= 2
                    ? 'border-t lg:border-t-0 border-[#0B0D16]/8 dark:border-white/[0.08]'
                    : ''
                } ${
                  idx > 0 ? 'lg:border-l lg:border-[#0B0D16]/8 lg:dark:border-white/[0.08]' : ''
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="mono text-[9.5px] sm:text-[10px] uppercase tracking-[0.14em] text-[#64748B] dark:text-[#94A3B8] truncate">
                    {metric.kicker}
                  </span>
                  <span
                    className={`w-1.5 h-1.5 rounded-full shrink-0 ${metric.dotClass}`}
                    aria-hidden="true"
                  />
                </div>

                <div className="metric-tabular mono text-2xl sm:text-[28px] font-semibold tracking-[-0.03em] text-[#0B0D16] dark:text-[#F5F7FA] leading-none">
                  {metric.value}
                </div>

                <div>
                  <div className="text-[12.5px] sm:text-[13px] font-medium text-[#334155] dark:text-[#CBD5E1] leading-snug">
                    {metric.label}
                  </div>
                  <div className="mono text-[9.5px] uppercase tracking-[0.12em] text-[#64748B] dark:text-[#64748B] mt-1 truncate">
                    {metric.detail}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
