import React, { useEffect, useRef, useState } from 'react';
import AgentFleetStrip from './AgentFleetStrip';

interface BlackAmethystShowcaseProps {
  onOpenSettings?: () => void;
}

const FILM_URLS = {
  director: 'https://grokbot-command-mcp.vercel.app/assets/brand-film-dc.mp4',
  instrumental: 'https://grokbot-command-mcp.vercel.app/assets/brand-film.mp4',
};

const AUDIO_THEME_URL = 'https://grokbot-command-mcp.vercel.app/assets/theme-lyria35.mp3';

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

const CHAPTERS = [
  { label: 'Identity', time: 0, stamp: '00:00' },
  { label: 'Sovereign Fleet', time: 11, stamp: '00:11' },
  { label: 'Architect', time: 25, stamp: '00:25' },
  { label: 'Horizon', time: 35, stamp: '00:35' },
];

const BlackAmethystShowcase: React.FC<BlackAmethystShowcaseProps> = ({ onOpenSettings }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);

  const [isVisible, setIsVisible] = useState(false);
  const [filmCut, setFilmCut] = useState<'director' | 'instrumental'>('director');
  const [isFilmStarted, setIsFilmStarted] = useState(false);
  const [isThemePlaying, setIsThemePlaying] = useState(false);
  const [portraitStyle, setPortraitStyle] = useState<'obsidian' | 'neon'>('obsidian');
  const [activeChapter, setActiveChapter] = useState<number>(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onPlayFilm = (ev: Event) => {
      const detail = (ev as CustomEvent<{ cut?: 'director' | 'instrumental' }>).detail;
      if (detail?.cut === 'director' || detail?.cut === 'instrumental') {
        setFilmCut(detail.cut);
      }
      if (audioRef.current && !audioRef.current.paused) {
        audioRef.current.pause();
        setIsThemePlaying(false);
      }
      setIsFilmStarted(true);
      window.setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.play().catch(() => {});
        }
      }, 60);
    };

    window.addEventListener('metaventions:play-film', onPlayFilm);
    return () => window.removeEventListener('metaventions:play-film', onPlayFilm);
  }, []);

  const stopAmbientAudio = () => {
    if (audioRef.current && !audioRef.current.paused) {
      audioRef.current.pause();
      setIsThemePlaying(false);
    }
  };

  const handleStartFilm = () => {
    stopAmbientAudio();
    setIsFilmStarted(true);
    if (videoRef.current) {
      videoRef.current.play().catch(() => {});
    }
  };

  const handleJumpChapter = (idx: number, seconds: number) => {
    stopAmbientAudio();
    setActiveChapter(idx);
    setIsFilmStarted(true);
    if (videoRef.current) {
      videoRef.current.currentTime = seconds;
      videoRef.current.play().catch(() => {});
    }
  };

  const handleSwitchCut = (cut: 'director' | 'instrumental') => {
    if (cut === filmCut) return;
    const wasPlaying = videoRef.current ? !videoRef.current.paused : false;
    const currentTime = videoRef.current ? videoRef.current.currentTime : 0;
    setFilmCut(cut);

    requestAnimationFrame(() => {
      if (videoRef.current) {
        videoRef.current.load();
        const onLoaded = () => {
          if (videoRef.current) {
            if (currentTime > 0 && currentTime < (videoRef.current.duration || 42)) {
              videoRef.current.currentTime = currentTime;
            }
            if (wasPlaying) {
              stopAmbientAudio();
              videoRef.current.play().catch(() => {});
            }
          }
        };
        videoRef.current.addEventListener('loadedmetadata', onLoaded, { once: true });
      }
    });
  };

  const toggleAmbientTheme = () => {
    if (!audioRef.current) return;
    if (isThemePlaying) {
      audioRef.current.pause();
      setIsThemePlaying(false);
    } else {
      if (videoRef.current && !videoRef.current.paused) {
        videoRef.current.pause();
      }
      audioRef.current.volume = 0.45;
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
      className="py-16 sm:py-24 lg:py-32 relative"
    >
      {/* Hidden Ambient Soundtrack */}
      <audio
        ref={audioRef}
        src={AUDIO_THEME_URL}
        loop
        preload="none"
        onEnded={() => setIsThemePlaying(false)}
      />

      {/* Section Header */}
      <div
        className={`flex flex-col md:flex-row justify-between items-start md:items-end mb-10 sm:mb-14 lg:mb-16 border-b border-black/10 dark:border-white/10 pb-6 sm:pb-8 lg:pb-10 transition-colors duration-500 reveal-hidden ${
          isVisible ? 'reveal-visible' : ''
        }`}
      >
        <div className="max-w-2xl mb-5 md:mb-0">
          <div className="flex items-center gap-3 mb-3 sm:mb-4">
            <div className="w-6 sm:w-8 h-[1px] bg-[#7B2CFF]"></div>
            <span className="mono text-[#7B2CFF] font-black tracking-[0.3em] sm:tracking-[0.4em] text-[9px] sm:text-[10px] uppercase">
              METAVENTIONS_AI // STUDIO_SIGNAL
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tighter text-black dark:text-white leading-none">
            Sovereign <span className="sovereign-spectrum italic">Signal.</span>
          </h2>
        </div>

        <div className="mono text-[8px] sm:text-[9px] text-black/50 dark:text-white/50 text-left md:text-right font-black tracking-[0.2em] uppercase leading-relaxed">
          STUDIO_FILM: 00:42 // 1080P_STREAM<br />
          ORIGINAL_SCORE // VOICED_DIRECTOR_CUT
        </div>
      </div>

      {/* Main 12-Column Grid: Cinema Film (8 cols) + Real Founder Portrait (4 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
        {/* Cinema Frame */}
        <div
          className={`lg:col-span-8 flex flex-col bg-[#05070D] border border-black/15 dark:border-white/15 rounded-sm overflow-hidden shadow-[0_24px_80px_rgba(5,7,13,0.22)] dark:shadow-[0_24px_90px_rgba(123,44,255,0.16)] reveal-hidden ${
            isVisible ? 'reveal-visible' : ''
          }`}
          style={{ transitionDelay: '120ms' }}
        >
          {/* Spectrum hairline */}
          <div className="h-[2px] w-full bg-gradient-to-r from-[#FF3DF2] via-[#7B2CFF] to-[#18E6FF]"></div>

          {/* Cinema Top HUD */}
          <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3.5 border-b border-white/10 bg-[#080B14]">
            <div className="flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-[#7B2CFF] shadow-[0_0_10px_#7B2CFF] animate-pulse"></span>
              <span className="mono text-[9px] sm:text-[10px] font-black tracking-[0.25em] uppercase text-white/90">
                METAVENTIONS AI // STUDIO FILM
              </span>
            </div>

            <div className="inline-flex items-center rounded-sm border border-white/15 bg-black/50 p-0.5">
              <button
                type="button"
                onClick={() => handleSwitchCut('director')}
                className={`mono text-[9px] font-black uppercase tracking-[0.18em] px-2.5 py-1 rounded-[2px] transition-all cursor-pointer ${
                  filmCut === 'director'
                    ? 'bg-[#7B2CFF] text-white shadow-[0_0_14px_rgba(123,44,255,0.5)]'
                    : 'text-white/60 hover:text-white'
                }`}
              >
                Director&apos;s Cut
              </button>
              <button
                type="button"
                onClick={() => handleSwitchCut('instrumental')}
                className={`mono text-[9px] font-black uppercase tracking-[0.18em] px-2.5 py-1 rounded-[2px] transition-all cursor-pointer ${
                  filmCut === 'instrumental'
                    ? 'bg-[#18E6FF] text-[#05070D] shadow-[0_0_14px_rgba(24,230,255,0.45)]'
                    : 'text-white/60 hover:text-white'
                }`}
              >
                Instrumental
              </button>
            </div>
          </div>

          {/* 16:9 Cinema Viewport */}
          <div className="relative aspect-video w-full bg-[#05070D] group">
            <video
              ref={videoRef}
              src={FILM_URLS[filmCut]}
              poster="/black-amethyst/hero-constellation.webp"
              controls={isFilmStarted}
              playsInline
              preload="metadata"
              onPlay={() => {
                setIsFilmStarted(true);
                stopAmbientAudio();
              }}
              onTimeUpdate={() => {
                const t = videoRef.current?.currentTime ?? 0;
                let idx = 0;
                for (let i = CHAPTERS.length - 1; i >= 0; i--) {
                  if (t >= CHAPTERS[i].time) {
                    idx = i;
                    break;
                  }
                }
                setActiveChapter(idx);
              }}
              className="w-full h-full object-cover"
            />

            {!isFilmStarted && (
              <button
                type="button"
                onClick={handleStartFilm}
                aria-label="Play Metaventions AI 42 second brand film"
                className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-t from-[#05070D]/80 via-[#05070D]/25 to-[#05070D]/20 hover:bg-[#05070D]/35 transition-all cursor-pointer group px-4"
              >
                <div className="relative flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 rounded-full border border-white/35 bg-[#05070D]/80 backdrop-blur-md shadow-[0_0_50px_rgba(123,44,255,0.6)] group-hover:scale-105 group-hover:border-[#18E6FF] transition-all duration-300">
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="text-white ml-1 group-hover:text-[#18E6FF] transition-colors"
                    aria-hidden="true"
                  >
                    <polygon points="6,4 20,12 6,20" />
                  </svg>
                </div>
                <div className="mt-5 px-4 py-2.5 rounded-sm bg-[#05070D]/85 backdrop-blur-md border border-white/15 shadow-2xl text-center">
                  <span className="block mono text-[10px] sm:text-[11px] font-black uppercase tracking-[0.32em] text-white">
                    Play 42s Sovereign Film
                  </span>
                  <span className="mt-1 block mono text-[8px] sm:text-[9px] tracking-[0.22em] uppercase text-[#18E6FF]">
                    {filmCut === 'director' ? "Narrated Director's Cut + Original Score" : 'Original Studio Instrumental'}
                  </span>
                </div>
              </button>
            )}
          </div>

          {/* Interactive Chapter Jump Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 border-t border-white/10 bg-[#060810]">
            {CHAPTERS.map((chap, idx) => (
              <button
                key={chap.label}
                type="button"
                onClick={() => handleJumpChapter(idx, chap.time)}
                className={`px-3 py-2.5 text-left border-r border-b sm:border-b-0 border-white/10 last:border-r-0 transition-colors cursor-pointer ${
                  isFilmStarted && activeChapter === idx
                    ? 'bg-[#7B2CFF]/20 text-white'
                    : 'text-white/55 hover:text-white hover:bg-white/[0.04]'
                }`}
              >
                <span className="block mono text-[8px] font-black tracking-[0.22em] text-[#18E6FF]">
                  {chap.stamp}
                </span>
                <span className="block mono text-[9px] font-bold uppercase tracking-[0.14em] truncate mt-0.5">
                  {chap.label}
                </span>
              </button>
            ))}
          </div>

          {/* Cinema Footer Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 px-4 sm:px-6 py-3.5 bg-[#080B14] border-t border-white/10 mt-auto">
            <button
              type="button"
              onClick={toggleAmbientTheme}
              className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-sm border border-white/15 bg-white/5 hover:border-[#18E6FF]/50 text-white/85 hover:text-white transition-all cursor-pointer click-feedback"
            >
              <span
                className={`w-2 h-2 rounded-full ${
                  isThemePlaying
                    ? 'bg-[#18E6FF] shadow-[0_0_10px_#18E6FF] animate-ping'
                    : 'bg-white/40'
                }`}
              ></span>
              <span className="mono text-[9px] font-black uppercase tracking-[0.22em]">
                {isThemePlaying ? 'Pause Studio Score' : 'Preview Studio Score'}
              </span>
            </button>

            <a
              href="https://metaventions-hq.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mono text-[9px] sm:text-[10px] font-black uppercase tracking-[0.25em] text-[#18E6FF] hover:text-white transition-colors"
            >
              <span>Open Conductor Control Plane</span>
              <span aria-hidden="true">-&gt;</span>
            </a>
          </div>
        </div>

        {/* Founder Spotlight Card (Real DSLR Portrait) */}
        <div
          className={`lg:col-span-4 flex flex-col glass-slab rounded-sm border border-black/15 dark:border-white/15 overflow-hidden shadow-lg reveal-hidden ${
            isVisible ? 'reveal-visible' : ''
          }`}
          style={{ transitionDelay: '240ms' }}
        >
          {/* Matched Spectrum Hairline & Obsidian HUD Header */}
          <div className="h-[2px] w-full bg-gradient-to-r from-[#18E6FF] via-[#7B2CFF] to-[#FF3DF2]"></div>
          <div className="flex items-center justify-between gap-2 px-4 py-3.5 border-b border-white/10 bg-[#080B14]">
            <div className="flex items-center gap-2 min-w-0">
              <span className="w-1.5 h-1.5 rounded-full bg-[#18E6FF] shadow-[0_0_8px_#18E6FF] shrink-0"></span>
              <span className="mono text-[9px] font-black uppercase tracking-[0.22em] text-white/90 truncate">
                FOUNDER // ARCHITECT
              </span>
            </div>
            <div className="inline-flex items-center rounded-sm border border-white/15 bg-black/50 p-0.5 shrink-0">
              {(['obsidian', 'neon'] as const).map((styleKey) => (
                <button
                  key={styleKey}
                  type="button"
                  onClick={() => setPortraitStyle(styleKey)}
                  className={`mono text-[8px] font-black uppercase tracking-[0.16em] px-2 py-1 rounded-[2px] transition-all cursor-pointer ${
                    portraitStyle === styleKey
                      ? 'bg-[#7B2CFF] text-white shadow-[0_0_12px_rgba(123,44,255,0.45)]'
                      : 'text-white/60 hover:text-white'
                  }`}
                >
                  {PORTRAITS[styleKey].label}
                </button>
              ))}
            </div>
          </div>

          {/* Unobstructed Real DSLR Portrait Viewport */}
          <div className="relative aspect-[16/10] lg:aspect-[16/11] w-full bg-[#05070D] overflow-hidden border-b border-black/10 dark:border-white/10">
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
            <div className="absolute inset-0 bg-gradient-to-t from-[#05070D]/45 via-transparent to-transparent pointer-events-none"></div>
          </div>

          {/* Founder Bio & Direct Links */}
          <div className="p-6 sm:p-7 flex flex-col flex-grow">
            <div className="flex items-center justify-between gap-2 mb-2">
              <h3 className="text-2xl font-black tracking-tight text-black dark:text-white">
                Dico Angelo
              </h3>
              <span className="mono text-[9px] font-black uppercase tracking-[0.25em] text-[#7B2CFF]">
                NYC
              </span>
            </div>

            <p className="text-sm sm:text-[15px] text-black/75 dark:text-white/75 leading-relaxed font-light mb-5">
              Founder of Metaventions AI. Architecting sovereign operating systems, multi-agent command surfaces, and human-first intelligence infrastructure.
            </p>

            {/* Operator Telemetry Strip */}
            <div className="grid grid-cols-3 gap-2 mb-5 py-3 border-y border-black/10 dark:border-white/10 text-center">
              <div>
                <div className="mono text-sm font-black text-black dark:text-white">08</div>
                <div className="mono text-[8px] font-bold uppercase tracking-[0.18em] text-black/50 dark:text-white/50">Core Nodes</div>
              </div>
              <div className="border-x border-black/10 dark:border-white/10">
                <div className="mono text-sm font-black text-[#7B2CFF]">03</div>
                <div className="mono text-[8px] font-bold uppercase tracking-[0.18em] text-black/50 dark:text-white/50">Protocols</div>
              </div>
              <div>
                <div className="mono text-sm font-black text-[#0B1020] dark:text-[#18E6FF]">2025</div>
                <div className="mono text-[8px] font-bold uppercase tracking-[0.18em] text-black/50 dark:text-white/50">Founded</div>
              </div>
            </div>

            <div className="mt-auto grid grid-cols-2 gap-3">
              <a
                href="https://dicoangelo.metaventionsai.com"
                target="_blank"
                rel="noopener noreferrer"
                className="py-2.5 px-3 rounded-sm bg-black dark:bg-white text-white dark:text-black hover:bg-[#7B2CFF] dark:hover:bg-[#7B2CFF] dark:hover:text-white mono text-[9px] font-black uppercase tracking-[0.22em] text-center transition-colors click-feedback"
              >
                Portfolio
              </a>
              <a
                href="https://metaventions-hq.vercel.app/horizon"
                target="_blank"
                rel="noopener noreferrer"
                className="py-2.5 px-3 rounded-sm border border-black/15 dark:border-white/20 text-black dark:text-white hover:border-[#7B2CFF] hover:text-[#7B2CFF] dark:hover:border-[#18E6FF] dark:hover:text-[#18E6FF] mono text-[9px] font-black uppercase tracking-[0.22em] text-center transition-colors click-feedback"
              >
                Horizon
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Compact Identity & Backdrop Strip */}
      <div
        className={`grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 mt-6 sm:mt-8 reveal-hidden ${
          isVisible ? 'reveal-visible' : ''
        }`}
        style={{ transitionDelay: '340ms' }}
      >
        <div className="glass-slab rounded-sm border border-black/10 dark:border-white/10 p-4 flex items-center gap-4">
          <img
            src="/black-amethyst/crest.webp"
            alt="Metaventions AI Crest"
            className="w-14 h-14 rounded-sm object-cover border border-[#7B2CFF]/35 bg-[#05070D] shrink-0"
            loading="lazy"
          />
          <div className="min-w-0">
            <div className="mono text-[9px] font-black uppercase tracking-[0.25em] text-[#7B2CFF] mb-1">
              METAVENTIONS_CREST
            </div>
            <p className="text-xs sm:text-sm font-medium text-black/80 dark:text-white/80 leading-snug">
              Sovereign prism identity unifying web, desktop, and multi-agent infrastructure.
            </p>
          </div>
        </div>

        <a
          href="https://metaventions-hq.vercel.app/"
          target="_blank"
          rel="noopener noreferrer"
          className="glass-slab rounded-sm border border-black/10 dark:border-white/10 hover:border-[#18E6FF]/50 p-4 flex items-center gap-4 transition-all group click-feedback"
        >
          <img
            src="/black-amethyst/mcp-hub.webp"
            alt="Metaventions Convergence Conductor Hub"
            className="w-20 h-14 rounded-sm object-cover border border-white/15 bg-[#05070D] shrink-0"
            loading="lazy"
          />
          <div className="min-w-0">
            <div className="mono text-[9px] font-black uppercase tracking-[0.25em] text-[#0B1020] dark:text-[#18E6FF] group-hover:text-[#7B2CFF] dark:group-hover:text-white transition-colors mb-1">
              CONDUCTOR_HQ // LIVE PROOFS
            </div>
            <p className="text-xs sm:text-sm font-medium text-black/80 dark:text-white/80 leading-snug">
              Explore deterministic 5-stage gates, SHA-256 replay receipts, and daily dispatches.
            </p>
          </div>
        </a>

        <button
          type="button"
          onClick={onOpenSettings}
          className="glass-slab rounded-sm border border-black/10 dark:border-white/10 hover:border-[#7B2CFF]/50 p-4 flex items-center gap-4 text-left transition-all group cursor-pointer click-feedback"
        >
          <img
            src="/black-amethyst/hero-minimal.webp"
            alt="Metaventions 5.5K Obsidian Backdrop Preview"
            className="w-20 h-14 rounded-sm object-cover border border-white/15 bg-[#05070D] shrink-0"
            loading="lazy"
          />
          <div className="min-w-0">
            <div className="mono text-[9px] font-black uppercase tracking-[0.25em] text-[#7B2CFF] mb-1">
              STUDIO_BACKDROPS
            </div>
            <p className="text-xs sm:text-sm font-medium text-black/80 dark:text-white/80 leading-snug">
              Switch 5.5K obsidian backdrops and glass opacity live in Settings.
            </p>
          </div>
        </button>
      </div>

      {/* Interactive 12-Node Autonomous Fleet */}
      <div
        className={`reveal-hidden ${isVisible ? 'reveal-visible' : ''}`}
        style={{ transitionDelay: '420ms' }}
      >
        <AgentFleetStrip />
      </div>
    </section>
  );
};

export default BlackAmethystShowcase;
