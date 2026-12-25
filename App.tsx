import React, { useState, useEffect } from 'react';
import { Analytics } from '@vercel/analytics/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Mission from './components/Mission';
import BlackAmethystShowcase from './components/BlackAmethystShowcase';
import VoiceCoreStudio from './components/VoiceCoreStudio';
import Ecosystem from './components/Ecosystem';
import ResearchBridge from './components/ResearchBridge';
import Vision from './components/Vision';
import Footer from './components/Footer';
import BackgroundEffect from './components/BackgroundEffect';
import SettingsModal from './components/SettingsModal';
import SignUpModal from './components/SignUpModal';
import ContactModal from './components/ContactModal';
import VisionModal from './components/VisionModal';
import ProductModal, { ProtocolId } from './components/ProductModal';
import InvestorsModal from './components/InvestorsModal';

const getInitialDarkMode = (): boolean => {
  try {
    return localStorage.getItem('metaventions_theme') !== 'light';
  } catch {
    return true;
  }
};

const syncDocumentTheme = (dark: boolean) => {
  const root = document.documentElement;
  const themeColorMeta = document.querySelector('meta[name="theme-color"]');
  if (dark) {
    root.classList.add('dark');
    document.body.classList.add('dark');
    root.style.backgroundColor = '#05070D';
    root.style.colorScheme = 'dark';
    if (themeColorMeta) themeColorMeta.setAttribute('content', '#05070D');
  } else {
    root.classList.remove('dark');
    document.body.classList.remove('dark');
    root.style.backgroundColor = '#F4F5F9';
    root.style.colorScheme = 'light';
    if (themeColorMeta) themeColorMeta.setAttribute('content', '#F4F5F9');
  }
};

const App: React.FC = () => {
  const [customBg, setCustomBg] = useState<string | null>(null);
  const [bgOpacity, setBgOpacity] = useState<number>(0.4);
  const [isDarkMode, setIsDarkMode] = useState<boolean>(getInitialDarkMode);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isSignUpOpen, setIsSignUpOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isVisionOpen, setIsVisionOpen] = useState(false);
  const [isProductOpen, setIsProductOpen] = useState(false);
  const [activeProtocol, setActiveProtocol] = useState<ProtocolId>('S-01');
  const [isInvestorsOpen, setIsInvestorsOpen] = useState(false);

  useEffect(() => {
    try {
      const storedBg = localStorage.getItem('metaventions_custom_bg');
      const storedOpacity = localStorage.getItem('metaventions_bg_opacity');
      if (storedBg) setCustomBg(storedBg);
      if (storedOpacity) setBgOpacity(parseFloat(storedOpacity));
    } catch {
      // Ignore storage read failures in restricted contexts
    }

    syncDocumentTheme(isDarkMode);

    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash === 'contact') setIsContactOpen(true);
      if (hash === 'vision') setIsVisionOpen(true);
      if (hash === 'product') setIsProductOpen(true);
      if (hash === 'investors') setIsInvestorsOpen(true);
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    syncDocumentTheme(isDarkMode);
  }, [isDarkMode]);

  const setThemeMode = (dark: boolean) => {
    setIsDarkMode(dark);
    syncDocumentTheme(dark);
    try {
      localStorage.setItem('metaventions_theme', dark ? 'dark' : 'light');
    } catch {
      // Ignore storage write failures in restricted contexts
    }
  };

  const toggleTheme = () => {
    setThemeMode(!isDarkMode);
  };

  const handleUpdateBg = (newBg: string | null) => {
    try {
      if (newBg && newBg.length < 4.5 * 1024 * 1024) {
        localStorage.setItem('metaventions_custom_bg', newBg);
      } else {
        localStorage.removeItem('metaventions_custom_bg');
      }
    } catch {
      // Ignore storage quota errors
    }
    setCustomBg(newBg);
  };

  const handleUpdateOpacity = (opacity: number) => {
    setBgOpacity(opacity);
    try {
      localStorage.setItem('metaventions_bg_opacity', opacity.toString());
    } catch {
      // Ignore storage write failures
    }
  };

  return (
    <div
      className={`relative min-h-screen text-[var(--ink-primary)] selection:bg-[#9D5CFF]/30 selection:text-white overflow-x-clip transition-colors duration-500 ${
        isDarkMode ? 'dark' : ''
      }`}
    >
      <a href="#main-content" className="skip-to-content">
        Skip to main content
      </a>

      <BackgroundEffect customBg={customBg} bgOpacity={bgOpacity} isDarkMode={isDarkMode} />

      <Navbar
        onOpenSettings={() => setIsSettingsOpen(true)}
        onOpenVision={() => setIsVisionOpen(true)}
        onOpenProduct={() => setIsProductOpen(true)}
        onOpenContact={() => setIsContactOpen(true)}
        onOpenInvestors={() => setIsInvestorsOpen(true)}
        isDarkMode={isDarkMode}
        toggleTheme={toggleTheme}
      />

      <main
        id="main-content"
        className="relative z-10 pt-24 sm:pt-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex flex-col gap-8 sm:gap-12"
      >
        {/* Outer Architectural Frame Hairlines (Whisper-Soft Desktop Structural Rails) */}
        <div
          aria-hidden="true"
          className="hidden xl:block pointer-events-none fixed inset-y-0 left-1/2 -translate-x-1/2 w-full max-w-7xl border-x border-[var(--border-hairline)] opacity-35 -z-10"
        />

        {/* Act 1: Architected Intelligence Positioning & Live Telemetry */}
        <Hero onOpenSignUp={() => setIsSignUpOpen(true)} />

        <div className="section-divider" aria-hidden="true" />

        {/* Act 2: Theory of Constraints & Sovereign Thesis */}
        <Mission onOpenVision={() => setIsVisionOpen(true)} />

        <div className="section-divider" aria-hidden="true" />

        {/* Act 3: Live Operating Surfaces, Dispatches & 8-Node Core Rack */}
        <BlackAmethystShowcase onOpenSettings={() => setIsSettingsOpen(true)} />

        <div className="section-divider" aria-hidden="true" />

        {/* Act 4: Interactive Voice-Directed Orchestration */}
        <VoiceCoreStudio
          onSetDarkMode={setThemeMode}
          onOpenModal={(modal, protocol) => {
            if (modal === 'vision') setIsVisionOpen(true);
            if (modal === 'product') {
              if (protocol) setActiveProtocol(protocol);
              setIsProductOpen(true);
            }
            if (modal === 'investors') setIsInvestorsOpen(true);
            if (modal === 'signup') setIsSignUpOpen(true);
            if (modal === 'contact') setIsContactOpen(true);
            if (modal === 'settings') setIsSettingsOpen(true);
          }}
        />

        <div className="section-divider" aria-hidden="true" />

        {/* Act 5: Three-Pillar Sovereign Ecosystem */}
        <Ecosystem
          onOpenProduct={(protocolId) => {
            setActiveProtocol(protocolId ?? 'S-01');
            setIsProductOpen(true);
          }}
        />

        <div className="section-divider" aria-hidden="true" />

        {/* Act 6: Research & Publications Canonical Bridge */}
        <ResearchBridge />

        <div className="section-divider" aria-hidden="true" />

        {/* Act 7: Monumental Closing Thesis */}
        <Vision
          onOpenSignUp={() => setIsSignUpOpen(true)}
          onOpenVisionModal={() => setIsVisionOpen(true)}
        />
      </main>

      <Footer />

      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        onUpdateBg={handleUpdateBg}
        currentBg={customBg}
        bgOpacity={bgOpacity}
        onUpdateOpacity={handleUpdateOpacity}
      />

      <SignUpModal
        isOpen={isSignUpOpen}
        onClose={() => setIsSignUpOpen(false)}
      />

      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
        isDarkMode={isDarkMode}
      />

      <VisionModal
        isOpen={isVisionOpen}
        onClose={() => setIsVisionOpen(false)}
        onOpenSignUp={() => setIsSignUpOpen(true)}
        isDarkMode={isDarkMode}
      />

      <ProductModal
        isOpen={isProductOpen}
        onClose={() => setIsProductOpen(false)}
        initialProtocol={activeProtocol}
        onRequestAccess={() => setIsSignUpOpen(true)}
        isDarkMode={isDarkMode}
      />

      <InvestorsModal
        isOpen={isInvestorsOpen}
        onClose={() => setIsInvestorsOpen(false)}
        onOpenContact={() => setIsContactOpen(true)}
        isDarkMode={isDarkMode}
      />

      <Analytics />
    </div>
  );
};

export default App;
