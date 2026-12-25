import React, { useEffect, useRef, useState } from 'react';

interface NavbarProps {
  onOpenSettings: () => void;
  onOpenVision: () => void;
  onOpenProduct: () => void;
  onOpenContact: () => void;
  onOpenInvestors: () => void;
  isDarkMode: boolean;
  toggleTheme: () => void;
}

type SectionKey = 'hero' | 'mission' | 'showcase' | 'ecosystem' | 'research' | 'vision';

interface SectionNavItem {
  id: Exclude<SectionKey, 'hero'>;
  label: string;
  href: string;
  xlOnly?: boolean;
}

const SECTION_NAV_ITEMS: SectionNavItem[] = [
  { id: 'mission', label: 'Thesis', href: '#mission' },
  { id: 'showcase', label: 'Surfaces', href: '#showcase' },
  { id: 'ecosystem', label: 'Stack', href: '#ecosystem' },
  { id: 'research', label: 'Research', href: '#research' },
  { id: 'vision', label: 'Vision', href: '#vision', xlOnly: true },
];

const OBSERVED_SECTION_IDS: { domId: string; key: SectionKey }[] = [
  { domId: 'hero', key: 'hero' },
  { domId: 'mission', key: 'mission' },
  { domId: 'showcase', key: 'showcase' },
  { domId: 'voice-core', key: 'showcase' },
  { domId: 'ecosystem', key: 'ecosystem' },
  { domId: 'research', key: 'research' },
  { domId: 'vision', key: 'vision' },
];

const LIVE_PLATFORMS = [
  {
    label: 'HORIZON',
    href: 'https://horizon.metaventionsai.com/',
    domain: 'horizon.metaventionsai.com',
    featured: false,
  },
  {
    label: 'INDEX',
    href: 'https://index.metaventionsai.com/',
    domain: 'index.metaventionsai.com',
    featured: false,
  },
  {
    label: 'HQ',
    href: 'https://hq.metaventionsai.com/',
    domain: 'hq.metaventionsai.com',
    featured: false,
  },
  {
    label: 'ORCHESTRATOR',
    href: 'https://hq.metaventionsai.com/orchestrator',
    domain: 'hq.metaventionsai.com/orchestrator',
    featured: true,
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
  const [activeSection, setActiveSection] = useState<SectionKey>('hero');
  const [isScrolled, setIsScrolled] = useState(false);
  const progressBarRef = useRef<HTMLDivElement>(null);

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

  // GPU-composited scroll progress hairline + deterministic active section scroll-spy
  useEffect(() => {
    if (typeof window === 'undefined') return;

    let rafId = 0;

    const updateScrollState = () => {
      rafId = 0;
      const scrollY = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollY / docHeight)) : 0;

      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${ratio.toFixed(4)})`;
      }

      setIsScrolled((prev) => {
        const next = scrollY > 18;
        return prev === next ? prev : next;
      });

      // Near bottom of document highlights Vision
      if (docHeight > 0 && scrollY >= docHeight - 60) {
        setActiveSection((prev) => (prev === 'vision' ? prev : 'vision'));
        return;
      }

      const anchorLine = Math.min(260, window.innerHeight * 0.28 + 64);
      let current: SectionKey = 'hero';

      for (const entry of OBSERVED_SECTION_IDS) {
        const el = document.getElementById(entry.domId);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= anchorLine) {
          current = entry.key;
        }
      }

      setActiveSection((prev) => (prev === current ? prev : current));
    };

    const scheduleUpdate = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateScrollState);
      }
    };

    updateScrollState();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    return () => {
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const modalLinks = [
    {
      label: 'Architecture',
      action: () => {
        onOpenProduct();
        setIsMobileMenuOpen(false);
      },
      isGold: false,
      desktopInline: false,
    },
    {
      label: 'Manifesto',
      action: () => {
        onOpenVision();
        setIsMobileMenuOpen(false);
      },
      isGold: false,
      desktopInline: false,
    },
    {
      label: 'Investors',
      action: () => {
        onOpenInvestors();
        setIsMobileMenuOpen(false);
      },
      isGold: true,
      desktopInline: true,
    },
    {
      label: 'Contact',
      action: () => {
        onOpenContact();
        setIsMobileMenuOpen(false);
      },
      isGold: false,
      desktopInline: true,
    },
  ];

  const desktopModalLinks = modalLinks.filter((link) => link.desktopInline);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      {/* Full-width frosted architectural glass bar (intensifies cleanly on scroll) */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 glass-liquid-subtle border-b transition-all duration-300 ${
          isScrolled
            ? 'border-[var(--border-strong)] shadow-[0_12px_36px_rgba(0,0,0,0.34)]'
            : 'border-[var(--border-hairline)]'
        }`}
      />

      {/* Prismatic 1px top hairline beam */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[1px] z-20 opacity-85"
        style={{ background: 'var(--edge-beam, var(--spectrum-grad))' }}
      />

      {/* GPU-composited scroll progress hairline along bottom edge */}
      <div aria-hidden="true" className="scroll-progress-track z-20">
        <div ref={progressBarRef} className="scroll-progress-bar" />
      </div>

      <nav
        aria-label="Primary navigation"
        className="relative z-10 max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2 sm:gap-4"
      >
        {/* Left: Sculpted Crest Lockup + Smart Scroll-Spy Section Pills */}
        <div className="flex items-center gap-2.5 xl:gap-4 min-w-0">
          <button
            type="button"
            onClick={() => {
              window.scrollTo({ top: 0, behavior: 'smooth' });
              setIsMobileMenuOpen(false);
            }}
            className="flex items-center gap-2 sm:gap-2.5 shrink-0 group cursor-pointer click-feedback rounded-sm pr-0.5 focus-visible:outline-none"
            aria-label="Metaventions AI Home"
          >
            <span className="amethyst-icon-tile w-8 h-8 rounded-sm shrink-0 overflow-hidden transition-colors duration-300 group-hover:border-[var(--border-accent)]">
              <img
                src="/black-amethyst/crest.webp"
                alt="Metaventions AI Crest"
                width={32}
                height={32}
                className="amethyst-icon-img"
              />
            </span>
            <span className="mono font-black text-[11.5px] sm:text-[12.5px] xl:text-[13px] tracking-[0.13em] sm:tracking-[0.16em] uppercase text-[var(--ink-primary)] whitespace-nowrap transition-colors duration-300">
              METAVENTIONS
              <span
                className="ml-1 transition-colors duration-300"
                style={{ color: 'var(--accent-cyan)' }}
              >
                AI
              </span>
            </span>
          </button>

          <span
            aria-hidden="true"
            className="hidden xl:block w-px h-4 bg-[var(--border-hairline)] shrink-0"
          />

          {/* Smart Scroll-Spy Frosted Section Rail */}
          <div className="hidden lg:flex items-center gap-2.5 xl:gap-3.5">
            <div
              aria-label="Page sections"
              className="flex items-center gap-0.5 p-0.5 rounded-[3px] plane-inset"
            >
              {SECTION_NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    aria-current={isActive ? 'location' : undefined}
                    className={`nav-pill mono text-[9.5px] xl:text-[10px] font-bold uppercase tracking-[0.1em] xl:tracking-[0.12em] px-2 xl:px-2.5 py-1.5 whitespace-nowrap cursor-pointer click-feedback ${
                      item.xlOnly ? 'hidden xl:inline-flex' : 'inline-flex'
                    } ${
                      isActive
                        ? 'nav-pill-active'
                        : 'text-[var(--ink-secondary)]'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </div>

            <div className="flex items-center gap-2.5 xl:gap-3.5">
              {desktopModalLinks.map((link) => (
                <button
                  key={link.label}
                  type="button"
                  onClick={link.action}
                  className={`nav-link mono text-[9.5px] xl:text-[10px] font-bold uppercase tracking-[0.1em] xl:tracking-[0.13em] whitespace-nowrap cursor-pointer click-feedback transition-colors duration-300 ${
                    link.isGold
                      ? 'nav-link-gold'
                      : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                  }`}
                  style={link.isGold ? { color: 'var(--accent-gold)' } : undefined}
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Sharp Live Surface Buttons + Polarity & Studio Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <div
            aria-label="Live surfaces"
            className="hidden lg:flex items-center plane-inset rounded-[3px] divide-x divide-[var(--border-hairline)] overflow-hidden"
          >
            {LIVE_PLATFORMS.map((platform) => (
              <a
                key={platform.label}
                href={platform.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`relative group inline-flex items-center gap-1 px-2 xl:px-2.5 py-2 mono text-[9px] xl:text-[9.5px] font-bold tracking-[0.08em] xl:tracking-[0.11em] uppercase whitespace-nowrap transition-colors duration-200 ${
                  platform.featured
                    ? 'text-[var(--ink-primary)] bg-[var(--plane-elevated)]'
                    : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:bg-[var(--plane)]'
                }`}
              >
                <span>{platform.label}</span>
                <svg
                  width="10"
                  height="10"
                  viewBox="0 0 12 12"
                  fill="none"
                  aria-hidden="true"
                  className="opacity-70 shrink-0 transition-transform duration-200 group-hover:translate-x-[1px] group-hover:-translate-y-[1px]"
                >
                  <path
                    d="M3.5 8.5L8.5 3.5M8.5 3.5H4.5M8.5 3.5V7.5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                {platform.featured && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px]"
                    style={{ background: 'var(--spectrum-grad)' }}
                  />
                )}
              </a>
            ))}
          </div>

          {/* Theme Polarity Switch: Dark Obsidian <-> Light Polarized Quartz */}
          <button
            type="button"
            onClick={toggleTheme}
            className="w-9 h-9 rounded-[3px] glass-slab flex items-center justify-center text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:border-[var(--border-accent)] transition-all duration-200 click-feedback cursor-pointer"
            aria-label={isDarkMode ? 'Switch to Polarized Quartz Light mode' : 'Switch to Black Amethyst Dark mode'}
            title={isDarkMode ? 'Switch to Light Polarized Quartz' : 'Switch to Dark Obsidian'}
          >
            {isDarkMode ? (
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                style={{ color: 'var(--accent-cyan)' }}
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
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                style={{ color: 'var(--accent-amethyst)' }}
              >
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            )}
          </button>

          {/* Studio Backdrop Settings (architectural layered planes icon) */}
          <button
            type="button"
            onClick={onOpenSettings}
            className="w-9 h-9 rounded-[3px] glass-slab flex items-center justify-center text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:border-[var(--border-accent)] transition-all duration-200 click-feedback cursor-pointer"
            aria-label="Backdrop Settings"
            title="Studio Backdrop Settings"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <polygon points="12 2 2 7 12 12 22 7 12 2" />
              <polyline points="2 17 12 22 22 17" />
              <polyline points="2 12 12 17 22 12" />
            </svg>
          </button>

          {/* Mobile Drawer Toggle */}
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            className="lg:hidden w-9 h-9 rounded-sm glass-slab flex items-center justify-center text-[var(--ink-primary)] hover:border-[var(--border-accent)] transition-all duration-200 click-feedback cursor-pointer"
            aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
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
      </nav>

      {/* Mobile Architectural Drawer (375px zero overflow, scrollable on short viewports) */}
      <div
        id="mobile-nav-drawer"
        className={`lg:hidden absolute top-full left-0 right-0 glass-modal border-t border-[var(--border-hairline)] overflow-y-auto transition-all duration-300 ${
          isMobileMenuOpen
            ? 'max-h-[calc(100dvh-4rem)] opacity-100 pointer-events-auto'
            : 'max-h-0 opacity-0 pointer-events-none border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 py-4 space-y-4">
          {/* Active Scroll-Spy Page Sections */}
          <div>
            <div className="flex items-center gap-2.5 mb-2.5">
              <span className="arch-dash" aria-hidden="true" />
              <p className="mono text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--ink-muted)]">
                On This Page
              </p>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {SECTION_NAV_ITEMS.map((item, idx) => {
                const isActive = activeSection === item.id;
                const isLastOdd =
                  SECTION_NAV_ITEMS.length % 2 === 1 &&
                  idx === SECTION_NAV_ITEMS.length - 1;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    aria-current={isActive ? 'location' : undefined}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`relative w-full text-left px-3 py-2.5 rounded-sm mono text-[10.5px] font-bold uppercase tracking-[0.14em] transition-colors duration-200 click-feedback ${
                      isLastOdd ? 'col-span-2' : ''
                    } ${
                      isActive
                        ? 'bg-[var(--plane-elevated)] border border-[var(--border-accent)] text-[var(--ink-primary)]'
                        : 'plane-inset text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                    }`}
                  >
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute left-0 inset-y-0 w-[2px]"
                        style={{ background: 'var(--spectrum-grad)' }}
                      />
                    )}
                    {item.label}
                  </a>
                );
              })}
            </div>
          </div>

          {/* Briefs & Interactive Modals */}
          <div className="pt-3 border-t border-[var(--border-hairline)]">
            <div className="flex items-center gap-2.5 mb-2.5">
              <span className="arch-dash" aria-hidden="true" />
              <p className="mono text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--ink-muted)]">
                Briefs &amp; Specs
              </p>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {modalLinks.map((link) => (
                <button
                  key={link.label}
                  type="button"
                  onClick={link.action}
                  className="w-full text-left px-3 py-2.5 rounded-sm plane-inset mono text-[10.5px] font-bold uppercase tracking-[0.14em] transition-colors duration-200 hover:border-[var(--border-accent)] cursor-pointer click-feedback"
                  style={{ color: link.isGold ? 'var(--accent-gold)' : 'var(--ink-primary)' }}
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          {/* Live Sovereign Surfaces */}
          <div className="pt-3 border-t border-[var(--border-hairline)]">
            <div className="flex items-center gap-2.5 mb-2.5">
              <span className="arch-dash" aria-hidden="true" />
              <p className="mono text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--ink-muted)]">
                Live Surfaces
              </p>
            </div>
            <div className="space-y-2">
              {LIVE_PLATFORMS.map((platform) => (
                <a
                  key={platform.label}
                  href={platform.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`relative flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-sm border transition-colors duration-200 ${
                    platform.featured
                      ? 'bg-[var(--plane-elevated)] border-[var(--border-accent)] text-[var(--ink-primary)]'
                      : 'plane-inset text-[var(--ink-primary)] hover:border-[var(--border-strong)]'
                  }`}
                >
                  {platform.featured && (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute left-0 inset-y-0 w-[2px]"
                      style={{ background: 'var(--spectrum-grad)' }}
                    />
                  )}
                  <div className="min-w-0">
                    <span className="block mono text-[11px] font-bold uppercase tracking-[0.14em]">
                      {platform.label}
                    </span>
                    <span className="block mono text-[10px] text-[var(--ink-muted)] truncate mt-0.5">
                      {platform.domain}
                    </span>
                  </div>
                  <svg
                    width="13"
                    height="13"
                    viewBox="0 0 12 12"
                    fill="none"
                    aria-hidden="true"
                    className="shrink-0 opacity-75"
                  >
                    <path
                      d="M3.5 8.5L8.5 3.5M8.5 3.5H4.5M8.5 3.5V7.5"
                      stroke="currentColor"
                      strokeWidth="1.5"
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
    </header>
  );
};

export default Navbar;
