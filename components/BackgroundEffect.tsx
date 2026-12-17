import React, { useEffect, useRef } from 'react';

interface BackgroundEffectProps {
  customBg?: string | null;
  bgOpacity?: number;
  isDarkMode?: boolean;
}

const BackgroundEffect: React.FC<BackgroundEffectProps> = ({
  customBg,
  bgOpacity = 0.4,
  isDarkMode = true,
}) => {
  const parallaxRef = useRef<HTMLDivElement>(null);
  const auroraRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) return;

    let rafId = 0;

    const applyParallax = () => {
      rafId = 0;
      const scrollY = window.scrollY;

      if (parallaxRef.current) {
        const maxShift = window.innerHeight * 0.1;
        const shift = -Math.min(scrollY * 0.03, maxShift);
        parallaxRef.current.style.transform = `translate3d(0, ${shift}px, 0) scale(1.04)`;
      }

      if (auroraRef.current) {
        const shift = -Math.min(scrollY * 0.015, 72);
        auroraRef.current.style.transform = `translate3d(0, ${shift}px, 0)`;
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(applyParallax);
      }
    };

    applyParallax();
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [customBg]);

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 -z-10 pointer-events-none overflow-hidden transition-colors duration-500 ${
        isDarkMode ? 'bg-[#050508]' : 'bg-[#F8F9FC]'
      }`}
    >
      {/* 1. Ambient Obsidian-Amethyst-Cyan Atmosphere (matched 1:1 with HQ v4) */}
      {!customBg ? (
        <div
          ref={auroraRef}
          className="absolute inset-0 will-change-transform transition-opacity duration-500"
          style={{
            background: isDarkMode
              ? [
                  'radial-gradient(ellipse 76% 44% at 12% -4%, rgba(168, 85, 247, 0.14), transparent 58%)',
                  'radial-gradient(ellipse 62% 40% at 90% 4%, rgba(56, 189, 248, 0.10), transparent 54%)',
                  'radial-gradient(ellipse 54% 38% at 50% 102%, rgba(123, 44, 255, 0.09), transparent 64%)',
                ].join(', ')
              : [
                  'radial-gradient(ellipse 74% 44% at 12% -6%, rgba(123, 44, 255, 0.075), transparent 60%)',
                  'radial-gradient(ellipse 60% 40% at 90% 2%, rgba(2, 132, 199, 0.065), transparent 56%)',
                  'radial-gradient(ellipse 52% 38% at 50% 104%, rgba(123, 44, 255, 0.045), transparent 64%)',
                ].join(', '),
          }}
        />
      ) : (
        <>
          <div
            ref={parallaxRef}
            className="absolute inset-x-0 -top-[4vh] bg-cover bg-center bg-no-repeat transition-opacity duration-500 will-change-transform"
            style={{
              backgroundImage: `url(${customBg})`,
              opacity: bgOpacity,
              height: '124vh',
              width: '100%',
            }}
          />
          <div
            className={`absolute inset-0 transition-colors duration-500 ${
              isDarkMode ? 'bg-[#050508]/60' : 'bg-[#F8F9FC]/65'
            }`}
          />
        </>
      )}

      {/* 2. Restrained Radial-Masked Architectural Grid */}
      <div
        className="absolute inset-0 grid-bg-light"
        style={{
          opacity: isDarkMode ? 0.42 : 0.35,
          maskImage:
            'radial-gradient(ellipse 78% 60% at 50% 20%, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.22) 60%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 78% 60% at 50% 20%, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.22) 60%, transparent 100%)',
        }}
      />

      {/* 3. Subtle Horizon Optical Sheen at Top Edge */}
      <div
        className="absolute top-0 inset-x-0 h-[1px]"
        style={{
          background: isDarkMode
            ? 'linear-gradient(90deg, transparent 8%, rgba(168, 85, 247, 0.42) 35%, rgba(56, 189, 248, 0.36) 65%, transparent 92%)'
            : 'linear-gradient(90deg, transparent 8%, rgba(123, 44, 255, 0.25) 35%, rgba(2, 132, 199, 0.22) 65%, transparent 92%)',
        }}
      />

      {/* 4. Ultra-Fine Tactile Film Grain */}
      <div className="absolute inset-0 film-grain-overlay" />

      {/* 5. Calm Edge Vignette Focusing Attention on Content */}
      <div
        className="absolute inset-0 transition-opacity duration-500"
        style={{
          background: isDarkMode
            ? 'radial-gradient(circle at 50% 35%, transparent 28%, rgba(5, 5, 8, 0.72) 100%)'
            : 'radial-gradient(circle at 50% 35%, transparent 32%, rgba(241, 243, 249, 0.52) 100%)',
        }}
      />
    </div>
  );
};

export default BackgroundEffect;
