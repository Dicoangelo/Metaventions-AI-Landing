import React from 'react';

const LIVE_SURFACES = [
  { label: 'Convergence Conductor HQ', href: 'https://hq.metaventionsai.com/' },
  { label: '8-Node Orchestrator', href: 'https://hq.metaventionsai.com/orchestrator' },
  { label: 'Zero-Upload Browser Auditor', href: 'https://hq.metaventionsai.com/audit' },
  { label: 'Harness Index', href: 'https://index.metaventionsai.com/' },
  { label: 'Frontier Alpha v2.1.0', href: 'https://frontier-alpha.metaventionsai.com/boundary' },
  { label: 'Portfolio', href: 'https://dicoangelo.metaventionsai.com/' },
];

const RESEARCH_PUBLICATIONS = [
  { label: 'The Convergence Horizon', href: 'https://horizon.metaventionsai.com/' },
  { label: 'Horizon Dispatch Archive', href: 'https://horizon.metaventionsai.com/horizon' },
  {
    label: 'Issue #013: SeamForge v0.3',
    href: 'https://horizon.metaventionsai.com/horizon/2026-12-25-seamforge-v03-closing-formal-physical-seam',
  },
  {
    label: 'SeamForge v0.4.0 Release',
    href: 'https://github.com/Dicoangelo/seamforge/releases/tag/v0.4.0',
  },
  { label: 'SeamForge (GitHub)', href: 'https://github.com/Dicoangelo/seamforge' },
  { label: 'PinForge v1.6.0 (GitHub)', href: 'https://github.com/Dicoangelo/pinforge' },
];

const CHANNELS = [
  { label: 'GitHub', href: 'https://github.com/Dicoangelo' },
  { label: 'ORCID', href: 'https://orcid.org/0009-0001-6291-7311' },
  { label: 'Google Scholar', href: 'https://scholar.google.com/citations?user=zT3WqY8AAAAJ' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/dico-angelo/' },
  { label: 'X', href: 'https://x.com/dicoangelo' },
  { label: 'Substack', href: 'https://substack.com/@thedicoangelo' },
];

const Footer: React.FC = () => {
  return (
    <footer className="relative mt-12 sm:mt-16 glass-liquid-subtle border-t border-[var(--border-hairline)] transition-colors duration-500">
      {/* Sharp 1px Prismatic Top Border Beam */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[1px] pointer-events-none"
        style={{ background: 'var(--edge-beam)' }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 sm:pt-18 pb-10 sm:pb-12">
        {/* 4-Column Architectural Ecosystem Map */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 sm:pb-14">
          {/* Column 1: Brand Lockup & Sign-off */}
          <div className="sm:col-span-2 lg:col-span-4 flex flex-col justify-between gap-6">
            <div>
              <div className="flex items-center gap-3.5 mb-6">
                <div
                  className="amethyst-icon-tile rounded-sm overflow-hidden shrink-0 flex items-center justify-center"
                  style={{ width: 40, height: 40 }}
                >
                  <img
                    src="/black-amethyst/crest.webp"
                    alt="Metaventions AI Crest"
                    width={40}
                    height={40}
                    loading="lazy"
                    decoding="async"
                    className="amethyst-icon-img w-full h-full object-cover select-none"
                  />
                </div>
                <div>
                  <div className="mono text-sm font-black tracking-[0.22em] uppercase text-[var(--ink-primary)]">
                    METAVENTIONS <span className="sovereign-spectrum">AI</span>
                  </div>
                  <div className="mono text-[10px] font-semibold tracking-[0.16em] uppercase text-[var(--ink-muted)]">
                    Architected Intelligence · Manhattan, NY
                  </div>
                </div>
              </div>

              <p className="font-editorial italic text-2xl sm:text-[28px] leading-snug text-[var(--ink-primary)] max-w-md mb-6 border-l-2 border-[var(--accent-amethyst)] pl-4">
                &ldquo;Let the invention be hidden in your vision.&rdquo;
              </p>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[var(--ink-muted)]">
                <a
                  href="https://dicoangelo.metaventionsai.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mono text-[11px] uppercase tracking-[0.14em] font-bold text-[var(--ink-primary)] hover:text-[var(--accent-amethyst)] transition-colors"
                >
                  Dico Angelo · Founder
                </a>
                <a
                  href="mailto:dicoangelo@metaventionsai.com"
                  className="mono text-[11px] font-medium tracking-[0.06em] text-[var(--ink-secondary)] hover:text-[var(--accent-cyan)] transition-colors"
                >
                  dicoangelo@metaventionsai.com
                </a>
              </div>
            </div>
          </div>

          {/* Column 2: Research & Releases */}
          <div className="lg:col-span-3">
            <h3 className="mono text-[10px] font-bold uppercase tracking-[0.22em] text-[var(--ink-muted)] mb-4 flex items-center gap-2">
              <span className="w-3 h-[1px] bg-[var(--accent-amethyst)]" aria-hidden="true" />
              <span>Research &amp; Releases</span>
            </h3>
            <ul className="space-y-2.5">
              {RESEARCH_PUBLICATIONS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 text-sm font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] transition-colors"
                  >
                    <span>{item.label}</span>
                    <span
                      aria-hidden="true"
                      className="mono text-[11px] text-[var(--ink-muted)] group-hover:text-[var(--accent-amethyst)] group-hover:translate-x-0.5 transition-all"
                    >
                      -&gt;
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Live Surfaces */}
          <div className="lg:col-span-3">
            <h3 className="mono text-[10px] font-bold uppercase tracking-[0.22em] text-[var(--ink-muted)] mb-4 flex items-center gap-2">
              <span className="w-3 h-[1px] bg-[var(--accent-cyan)]" aria-hidden="true" />
              <span>Live Surfaces</span>
            </h3>
            <ul className="space-y-2.5">
              {LIVE_SURFACES.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 text-sm font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] transition-colors"
                  >
                    <span>{item.label}</span>
                    <span
                      aria-hidden="true"
                      className="mono text-[11px] text-[var(--ink-muted)] group-hover:text-[var(--accent-cyan)] group-hover:translate-x-0.5 transition-all"
                    >
                      -&gt;
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Channels */}
          <div className="sm:col-span-2 lg:col-span-2 flex flex-col justify-between gap-6">
            <div>
              <h3 className="mono text-[10px] font-bold uppercase tracking-[0.22em] text-[var(--ink-muted)] mb-4 flex items-center gap-2">
                <span className="w-3 h-[1px] bg-[var(--accent-teal)]" aria-hidden="true" />
                <span>Channels</span>
              </h3>
              <ul className="space-y-2.5">
                {CHANNELS.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2 text-sm font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] transition-colors"
                    >
                      <span>{item.label}</span>
                      <span
                        aria-hidden="true"
                        className="mono text-[11px] text-[var(--ink-muted)] group-hover:text-[var(--accent-teal)] group-hover:translate-x-0.5 transition-all"
                      >
                        -&gt;
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="plane-inset rounded-sm px-3 py-2.5 inline-flex items-center gap-2 w-fit border-l-2 border-l-[var(--accent-teal)]">
              <span className="arch-tick shrink-0" aria-hidden="true" />
              <span className="mono text-[9.5px] font-bold uppercase tracking-[0.14em] text-[var(--ink-primary)]">
                Dual-Cloud Active
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Sovereign Posture Bar */}
        <div className="pt-6 border-t border-[var(--border-hairline)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <p className="mono metric-tabular text-[10px] font-medium tracking-[0.14em] uppercase text-[var(--ink-muted)]">
            &copy; 2026 Metaventions AI. All rights reserved.
          </p>
          <p className="mono text-[10px] font-medium tracking-[0.14em] uppercase text-[var(--ink-muted)]">
            Sovereign Control Planes · Deterministic Contracts · Zero Vendor Lock-In
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
