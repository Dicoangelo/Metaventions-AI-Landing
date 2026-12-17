import React, { useEffect, useState } from 'react';

interface NavbarProps {
  onOpenSettings: () => void;
  onOpenVision: () => void;
  onOpenProduct: () => void;
  onOpenContact: () => void;
  onOpenInvestors: () => void;
  isDarkMode: boolean;
  toggleTheme: () => void;
}

const LIVE_PLATFORMS = [
  {
    label: 'Horizon',
    href: 'https://horizon.metaventionsai.com/',
    domain: 'horizon.metaventionsai.com',
    featured: false,
  },
  {
    label: 'Orchestrator',
    href: 'https://hq.metaventionsai.com/orchestrator',
    domain: 'hq.metaventionsai.com/orchestrator',
    featured: true,
  },
  {
    label: 'HQ',
    href: 'https://hq.metaventionsai.com/',
    domain: 'hq.metaventionsai.com',
    featured: false,
  },
];

const Navbar: React.FC<NavbarProps> = ({
  onOpenSettings,
  onOpenVision,
  onOpenProduct,
  onOpenContact,
  onOpenInvestors,
  isDarkMode,
  toggleTheme,
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isMobileMenuOpen]);

  const modalLinks = [
    {
      label: 'Architecture',
      action: () => {
        onOpenProduct();
        setIsMobileMenuOpen(false);
      },
      accent: false,
    },
    {
      label: 'Thesis',
      action: () => {
        onOpenVision();
        setIsMobileMenuOpen(false);
      },
      accent: false,
    },
    {
      label: 'Investors',
      action: () => {
        onOpenInvestors();
        setIsMobileMenuOpen(false);
      },
      accent: true,
    },
    {
      label: 'Contact',
      action: () => {
        onOpenContact();
        setIsMobileMenuOpen(false);
      },
      accent: false,
    },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 lg:px-8 pt-3 pointer-events-none">
      <div className="max-w-7xl mx-auto pointer-events-auto">
        <nav
          aria-label="Primary navigation"
          className="relative surface-glass rounded-2xl border border-[#0B0D16]/10 dark:border-white/[0.10] shadow-[0_12px_36px_rgba(11,13,22,0.08)] dark:shadow-[0_18px_44px_rgba(0,0,0,0.55)] overflow-hidden"
        >
          {/* Top specular amethyst-to-cyan hairline */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#A855F7]/55 to-[#38BDF8]/40"
          />

          <div className="flex items-center justify-between gap-2 sm:gap-4 px-3 sm:px-4 h-14 sm:h-[60px]">
            {/* Left: Sculpted Crest Lockup + Modal Navigation */}
            <div className="flex items-center gap-3 xl:gap-5 min-w-0">
              <button
                type="button"
                onClick={() => {
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                  setIsMobileMenuOpen(false);
                }}
                className="flex items-center gap-2.5 shrink-0 group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7] rounded-xl pr-1"
                aria-label="Metaventions AI Home"
              >
                <span className="w-8 h-8 rounded-full p-[1.5px] bg-gradient-to-br from-[#A855F7]/80 via-[#C084FC]/45 to-[#38BDF8]/55 shadow-[0_0_16px_rgba(168,85,247,0.3)] group-hover:shadow-[0_0_22px_rgba(168,85,247,0.5)] transition-shadow shrink-0 flex items-center justify-center overflow-hidden">
                  <img
                    src="/black-amethyst/crest.webp"
                    alt="Metaventions AI Crest"
                    width={30}
                    height={30}
                    className="w-full h-full rounded-full object-cover bg-[#050508]"
                  />
                </span>
                <span className="mono text-[11px] sm:text-xs font-semibold tracking-[0.16em] uppercase text-[#0B0D16] dark:text-[#F5F7FA] whitespace-nowrap">
                  METAVENTIONS
                  <span className="text-[#7B2CFF] dark:text-[#D8B4FE] ml-1.5">AI</span>
                </span>
              </button>

              <span
                aria-hidden="true"
                className="hidden lg:block h-5 w-px bg-[#0B0D16]/10 dark:bg-white/[0.11] shrink-0"
              />

              <div className="hidden lg:flex items-center gap-0.5 xl:gap-1">
                {modalLinks.map((link) => (
                  <button
                    key={link.label}
                    type="button"
                    onClick={link.action}
                    className={`px-2.5 xl:px-3 py-1.5 rounded-lg text-[13px] font-medium transition-colors whitespace-nowrap cursor-pointer ${
                      link.accent
                        ? 'text-[#9A7434] dark:text-[#D7B26D] hover:bg-[#D7B26D]/10'
                        : 'text-[#334155] dark:text-[#CBD5E1] hover:text-[#0B0D16] dark:hover:text-[#F5F7FA] hover:bg-[#0B0D16]/[0.04] dark:hover:bg-white/[0.05]'
                    }`}
                  >
                    {link.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Right: Live Platform Links + Controls */}
            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              {/* Direct Live Platform Tray */}
              <div
                aria-label="Live platforms"
                className="hidden lg:flex items-center gap-1 p-1 rounded-full bg-[#F1F3F9]/90 dark:bg-[#05060C]/75 border border-[#0B0D16]/10 dark:border-white/[0.09]"
              >
                {LIVE_PLATFORMS.map((platform) => (
                  <a
                    key={platform.label}
                    href={platform.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-1.5 px-2.5 xl:px-3 py-1 rounded-full mono text-[10.5px] font-medium tracking-[0.06em] uppercase transition-all whitespace-nowrap ${
                      platform.featured
                        ? 'bg-[#7B2CFF]/12 dark:bg-[#A855F7]/20 text-[#6D28D9] dark:text-[#E9D5FF] border border-[#7B2CFF]/25 dark:border-[#A855F7]/40 hover:bg-[#7B2CFF]/20 dark:hover:bg-[#A855F7]/30'
                        : 'text-[#475569] dark:text-[#94A3B8] hover:text-[#0B0D16] dark:hover:text-[#F5F7FA] hover:bg-white dark:hover:bg-white/[0.06] border border-transparent'
                    }`}
                  >
                    {platform.featured && (
                      <span className="status-dot-live !w-1.5 !h-1.5" aria-hidden="true" />
                    )}
                    <span>{platform.label}</span>
                    <svg
                      width="10"
                      height="10"
                      viewBox="0 0 12 12"
                      fill="none"
                      aria-hidden="true"
                      className="opacity-65 shrink-0"
                    >
                      <path
                        d="M3.5 8.5L8.5 3.5M8.5 3.5H4.5M8.5 3.5V7.5"
                        stroke="currentColor"
                        strokeWidth="1.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </a>
                ))}
              </div>

              {/* Theme Toggle */}
              <button
                type="button"
                onClick={toggleTheme}
                className="w-9 h-9 rounded-xl flex items-center justify-center bg-[#F1F3F9]/80 dark:bg-white/[0.04] border border-[#0B0D16]/10 dark:border-white/[0.10] text-[#334155] dark:text-[#CBD5E1] hover:text-[#7B2CFF] dark:hover:text-[#38BDF8] hover:border-[#7B2CFF]/35 dark:hover:border-[#A855F7]/40 transition-all cursor-pointer"
                aria-label={isDarkMode ? 'Switch to Alabaster Light mode' : 'Switch to Black Amethyst Dark mode'}
                title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              >
                {isDarkMode ? (
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="12" r="4" />
                    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
                  </svg>
                ) : (
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                  </svg>
                )}
              </button>

              {/* Subtle Settings Gear */}
              <button
                type="button"
                onClick={onOpenSettings}
                className="w-9 h-9 rounded-xl flex items-center justify-center bg-[#F1F3F9]/80 dark:bg-white/[0.04] border border-[#0B0D16]/10 dark:border-white/[0.10] text-[#334155] dark:text-[#94A3B8] hover:text-[#0B0D16] dark:hover:text-[#F5F7FA] hover:border-[#7B2CFF]/35 dark:hover:border-[#A855F7]/40 transition-all cursor-pointer"
                aria-label="Backdrop Settings"
                title="Studio Backdrop Settings"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="3" />
                  <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.604.852.997 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
                </svg>
              </button>

              {/* Mobile Drawer Toggle */}
              <button
                type="button"
                onClick={() => setIsMobileMenuOpen((prev) => !prev)}
                className="lg:hidden w-9 h-9 rounded-xl flex items-center justify-center bg-[#F1F3F9]/80 dark:bg-white/[0.04] border border-[#0B0D16]/10 dark:border-white/[0.10] text-[#0B0D16] dark:text-[#F5F7FA] transition-all cursor-pointer"
                aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={isMobileMenuOpen}
                aria-controls="mobile-nav-drawer"
              >
                {isMobileMenuOpen ? (
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                ) : (
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <line x1="4" y1="7" x2="20" y2="7" />
                    <line x1="4" y1="12" x2="20" y2="12" />
                    <line x1="4" y1="17" x2="20" y2="17" />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </nav>

        {/* Sleek Mobile Navigation Drawer (zero overflow on 390px screens) */}
        <div
          id="mobile-nav-drawer"
          className={`lg:hidden mt-2 surface-glass rounded-2xl border border-[#0B0D16]/10 dark:border-white/[0.12] shadow-[0_24px_60px_rgba(0,0,0,0.22)] dark:shadow-[0_24px_60px_rgba(0,0,0,0.72)] overflow-hidden transition-all duration-300 ${
            isMobileMenuOpen
              ? 'max-h-[460px] opacity-100 translate-y-0'
              : 'max-h-0 opacity-0 -translate-y-1 pointer-events-none border-transparent'
          }`}
        >
          <div className="p-4 space-y-4">
            <div>
              <p className="mono text-[10px] uppercase tracking-[0.18em] text-[#64748B] dark:text-[#94A3B8] px-1 mb-2">
                Navigation
              </p>
              <div className="grid grid-cols-2 gap-2">
                {modalLinks.map((link) => (
                  <button
                    key={link.label}
                    type="button"
                    onClick={link.action}
                    className={`w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-medium border transition-colors cursor-pointer ${
                      link.accent
                        ? 'text-[#9A7434] dark:text-[#D7B26D] bg-[#D7B26D]/10 border-[#D7B26D]/25'
                        : 'text-[#0B0D16] dark:text-[#F5F7FA] bg-[#F1F3F9]/80 dark:bg-white/[0.04] border-[#0B0D16]/8 dark:border-white/[0.08] hover:border-[#7B2CFF]/40 dark:hover:border-[#A855F7]/40'
                    }`}
                  >
                    {link.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-[#0B0D16]/10 dark:border-white/[0.08]">
              <p className="mono text-[10px] uppercase tracking-[0.18em] text-[#64748B] dark:text-[#94A3B8] px-1 mb-2">
                Live Platforms
              </p>
              <div className="space-y-2">
                {LIVE_PLATFORMS.map((platform) => (
                  <a
                    key={platform.label}
                    href={platform.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl border transition-colors ${
                      platform.featured
                        ? 'bg-[#7B2CFF]/10 dark:bg-[#A855F7]/16 border-[#7B2CFF]/30 dark:border-[#A855F7]/40 text-[#6D28D9] dark:text-[#F5F7FA]'
                        : 'bg-[#F1F3F9]/80 dark:bg-white/[0.03] border-[#0B0D16]/8 dark:border-white/[0.08] text-[#0B0D16] dark:text-[#CBD5E1]'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        {platform.featured && (
                          <span className="status-dot-live !w-1.5 !h-1.5 shrink-0" aria-hidden="true" />
                        )}
                        <span className="mono text-xs font-semibold uppercase tracking-[0.1em]">
                          {platform.label}
                        </span>
                      </div>
                      <span className="block mono text-[10px] text-[#64748B] dark:text-[#94A3B8] truncate mt-0.5">
                        {platform.domain}
                      </span>
                    </div>
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 12 12"
                      fill="none"
                      aria-hidden="true"
                      className="shrink-0 opacity-75"
                    >
                      <path
                        d="M3.5 8.5L8.5 3.5M8.5 3.5H4.5M8.5 3.5V7.5"
                        stroke="currentColor"
                        strokeWidth="1.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
