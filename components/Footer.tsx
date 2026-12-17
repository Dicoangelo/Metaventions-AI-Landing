import React from 'react';

const LIVE_SURFACES = [
  { label: 'HQ Control Plane', href: 'https://hq.metaventionsai.com/' },
  { label: '8-Node Orchestrator', href: 'https://hq.metaventionsai.com/orchestrator' },
  { label: 'Convergence Horizon', href: 'https://horizon.metaventionsai.com/' },
  { label: 'Frontier Alpha', href: 'https://frontier-alpha.metaventionsai.com/' },
  { label: 'Portfolio', href: 'https://dicoangelo.metaventionsai.com/' },
];

const CHANNELS = [
  { label: 'GitHub', href: 'https://github.com/Dicoangelo' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/dico-angelo/' },
  { label: 'X', href: 'https://x.com/dicoangelo' },
  { label: 'Substack', href: 'https://substack.com/@thedicoangelo' },
];

const Footer: React.FC = () => {
  return (
    <footer className="relative mt-12 sm:mt-16 border-t border-[#0B0D16]/10 dark:border-white/[0.085] bg-[#F8F9FC]/90 dark:bg-[#050508]/95 backdrop-blur-xl transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 sm:pt-18 pb-10 sm:pb-12">
        {/* 3-Column Architectural Ecosystem Map */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 pb-12 sm:pb-14">
          {/* Column 1: Brand Lockup & Sign-off */}
          <div className="md:col-span-6 flex flex-col justify-between gap-6">
            <div>
              <div className="flex items-center gap-3.5 mb-5">
                <img
                  src="/black-amethyst/crest.webp"
                  alt="Metaventions AI Crest"
                  className="w-9 h-9 rounded-lg object-cover border border-[#7B2CFF]/30 dark:border-[#A855F7]/35 shadow-[0_0_20px_rgba(168,85,247,0.2)] bg-[#050508]"
                />
                <div>
                  <div className="mono text-sm font-bold tracking-[0.22em] uppercase text-[#0B0D16] dark:text-[#F5F7FA]">
                    METAVENTIONS <span className="text-[#7B2CFF] dark:text-[#A855F7]">AI</span>
                  </div>
                  <div className="mono text-[10px] tracking-[0.16em] uppercase text-[#64748B] dark:text-[#94A3B8]">
                    Architected Intelligence · Manhattan, NY
                  </div>
                </div>
              </div>

              <p className="font-editorial italic text-2xl sm:text-[28px] leading-snug text-[#0B0D16] dark:text-[#F5F7FA] max-w-md mb-5">
                &ldquo;Let the invention be hidden in your vision.&rdquo;
              </p>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#475569] dark:text-[#94A3B8]">
                <a
                  href="https://dicoangelo.metaventionsai.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mono text-[11px] uppercase tracking-[0.14em] font-medium text-[#0B0D16] dark:text-[#CBD5E1] hover:text-[#7B2CFF] dark:hover:text-[#D8B4FE] transition-colors"
                >
                  Dico Angelo · Founder
                </a>
                <a
                  href="mailto:dicoangelo@metaventionsai.com"
                  className="mono text-[11px] tracking-[0.06em] hover:text-[#7B2CFF] dark:hover:text-[#38BDF8] transition-colors"
                >
                  dicoangelo@metaventionsai.com
                </a>
              </div>
            </div>
          </div>

          {/* Column 2: Live Surfaces */}
          <div className="md:col-span-3">
            <h3 className="mono text-[10px] font-semibold uppercase tracking-[0.22em] text-[#64748B] dark:text-[#94A3B8] mb-4">
              Live Surfaces
            </h3>
            <ul className="space-y-2.5">
              {LIVE_SURFACES.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 text-sm text-[#334155] dark:text-[#CBD5E1] hover:text-[#7B2CFF] dark:hover:text-[#F5F7FA] transition-colors"
                  >
                    <span>{item.label}</span>
                    <span
                      aria-hidden="true"
                      className="mono text-[11px] text-[#64748B] dark:text-[#64748B] group-hover:text-[#7B2CFF] dark:group-hover:text-[#38BDF8] group-hover:translate-x-0.5 transition-all"
                    >
                      -&gt;
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Channels */}
          <div className="md:col-span-3 flex flex-col justify-between gap-6">
            <div>
              <h3 className="mono text-[10px] font-semibold uppercase tracking-[0.22em] text-[#64748B] dark:text-[#94A3B8] mb-4">
                Channels
              </h3>
              <ul className="space-y-2.5">
                {CHANNELS.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2 text-sm text-[#334155] dark:text-[#CBD5E1] hover:text-[#7B2CFF] dark:hover:text-[#F5F7FA] transition-colors"
                    >
                      <span>{item.label}</span>
                      <span
                        aria-hidden="true"
                        className="mono text-[11px] text-[#64748B] group-hover:text-[#7B2CFF] dark:group-hover:text-[#D8B4FE] group-hover:translate-x-0.5 transition-all"
                      >
                        -&gt;
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="surface-inset rounded-lg px-3.5 py-2.5 inline-flex items-center gap-2.5 w-fit border border-[#0B0D16]/10 dark:border-white/[0.085]">
              <span className="status-dot-live shrink-0" aria-hidden="true" />
              <span className="mono text-[10px] uppercase tracking-[0.16em] text-[#334155] dark:text-[#CBD5E1]">
                Sovereign Dual-Cloud Active
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Sovereign Posture Bar */}
        <div className="pt-6 border-t border-[#0B0D16]/10 dark:border-white/[0.085] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <p className="mono text-[10px] tracking-[0.14em] uppercase text-[#64748B] dark:text-[#94A3B8]">
            &copy; 2026 Metaventions AI. All rights reserved.
          </p>
          <p className="mono text-[10px] tracking-[0.14em] uppercase text-[#64748B] dark:text-[#94A3B8]">
            Sovereign Control Planes · Deterministic Contracts · Zero Vendor Lock-In
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
