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
  const planeGlowRef = useRef<HTMLDivElement>(null);
  const glossRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) return;

    let scrollRaf = 0;
    let pointerRaf = 0;
    let targetX = 50;
    let targetY = 24;

    const applyParallax = () => {
      scrollRaf = 0;
      const scrollY = window.scrollY;

      if (parallaxRef.current) {
        const maxShift = window.innerHeight * 0.1;
        const shift = -Math.min(scrollY * 0.03, maxShift);
        parallaxRef.current.style.transform = `translate3d(0, ${shift}px, 0) scale(1.04)`;
      }

      if (planeGlowRef.current) {
        const shift = -Math.min(scrollY * 0.018, 84);
        planeGlowRef.current.style.transform = `translate3d(0, ${shift}px, 0)`;
      }
    };

    const applyGloss = () => {
      pointerRaf = 0;
      if (!glossRef.current) return;
      glossRef.current.style.background = isDarkMode
        ? `radial-gradient(760px circle at ${targetX}% ${targetY}%, rgba(157, 92, 255, 0.11) 0%, rgba(24, 230, 255, 0.055) 38%, transparent 72%)`
        : `radial-gradient(760px circle at ${targetX}% ${targetY}%, rgba(255, 255, 255, 0.55) 0%, rgba(91, 33, 182, 0.05) 36%, rgba(3, 105, 161, 0.03) 56%, transparent 74%)`;
    };

    const onScroll = () => {
      if (!scrollRaf) {
        scrollRaf = window.requestAnimationFrame(applyParallax);
      }
    };

    const onPointerMove = (e: MouseEvent) => {
      targetX = Math.round((e.clientX / window.innerWidth) * 100);
      targetY = Math.round((e.clientY / window.innerHeight) * 100);
      if (!pointerRaf) {
        pointerRaf = window.requestAnimationFrame(applyGloss);
      }
    };

    applyParallax();
    applyGloss();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('mousemove', onPointerMove, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('mousemove', onPointerMove);
      if (scrollRaf) window.cancelAnimationFrame(scrollRaf);
      if (pointerRaf) window.cancelAnimationFrame(pointerRaf);
    };
  }, [customBg, isDarkMode]);

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 -z-10 pointer-events-none overflow-hidden transition-colors duration-500 ${
        isDarkMode ? 'bg-[#05070D]' : 'bg-[#F4F5F9]'
      }`}
    >
      {/* 1. Ambient Obsidian-Amethyst Light Field (GPU-composited multi-radial glow) */}
      {!customBg ? (
        <div
          ref={planeGlowRef}
          className="absolute inset-0 will-change-transform transition-opacity duration-500"
        >
          {/* Base multi-radial atmospheric depth field */}
          <div
            className="absolute inset-0"
            style={{
              background: isDarkMode
                ? [
                    'radial-gradient(ellipse 76% 50% at 14% -8%, rgba(123, 44, 255, 0.22), transparent 62%)',
                    'radial-gradient(ellipse 68% 46% at 88% 4%, rgba(24, 230, 255, 0.14), transparent 58%)',
                    'radial-gradient(ellipse 58% 40% at 50% 42%, rgba(168, 85, 247, 0.085), transparent 68%)',
                    'radial-gradient(ellipse 62% 36% at 50% 106%, rgba(255, 61, 242, 0.095), transparent 68%)',
                  ].join(', ')
                : [
                    'radial-gradient(ellipse 84% 52% at 50% -12%, rgba(255, 255, 255, 0.96), transparent 64%)',
                    'radial-gradient(ellipse 72% 46% at 12% 2%, rgba(91, 33, 182, 0.09), transparent 60%)',
                    'radial-gradient(ellipse 62% 44% at 90% 6%, rgba(3, 105, 161, 0.08), transparent 58%)',
                    'radial-gradient(ellipse 54% 34% at 50% 104%, rgba(157, 23, 77, 0.05), transparent 68%)',
                  ].join(', '),
            }}
          />

          {/* Slow GPU-composited Amethyst drift lobe (reduced-motion safe) */}
          <div
            className="ambient-field-a absolute -top-[18vh] -left-[12vw] w-[62vw] h-[56vh] rounded-full blur-3xl"
            style={{
              background: isDarkMode
                ? 'radial-gradient(circle at 42% 45%, rgba(168, 85, 247, 0.16) 0%, rgba(123, 44, 255, 0.06) 46%, transparent 72%)'
                : 'radial-gradient(circle at 42% 45%, rgba(91, 33, 182, 0.075) 0%, transparent 70%)',
            }}
          />

          {/* Slow GPU-composited Optical Cyan drift lobe (reduced-motion safe) */}
          <div
            className="ambient-field-b absolute -top-[10vh] -right-[10vw] w-[54vw] h-[50vh] rounded-full blur-3xl"
            style={{
              background: isDarkMode
                ? 'radial-gradient(circle at 55% 45%, rgba(24, 230, 255, 0.12) 0%, rgba(56, 189, 248, 0.045) 48%, transparent 72%)'
                : 'radial-gradient(circle at 55% 45%, rgba(3, 105, 161, 0.065) 0%, transparent 70%)',
            }}
          />
        </div>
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
              isDarkMode ? 'bg-[#05070D]/62' : 'bg-[#F4F5F9]/68'
            }`}
          />
        </>
      )}

      {/* 2. Restrained Etched-Glass Architectural Grid */}
      <div
        className="absolute inset-0 grid-bg-light transition-opacity duration-500"
        style={{
          opacity: isDarkMode ? 0.44 : 0.50,
          maskImage:
            'radial-gradient(ellipse 80% 62% at 50% 22%, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.28) 62%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 80% 62% at 50% 22%, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.28) 62%, transparent 100%)',
        }}
      />

      {/* 3. Whisper-Soft Vertical Structural Guide Planes */}
      <div
        className="absolute inset-0 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        style={{
          maskImage:
            'linear-gradient(180deg, rgba(0,0,0,0.52) 0%, rgba(0,0,0,0.20) 52%, transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(180deg, rgba(0,0,0,0.52) 0%, rgba(0,0,0,0.20) 52%, transparent 100%)',
        }}
      >
        <div
          className={`absolute inset-y-0 left-1/4 w-px transition-colors duration-500 ${
            isDarkMode ? 'bg-white/[0.032]' : 'bg-[#05070D]/[0.045]'
          }`}
        />
        <div
          className={`absolute inset-y-0 left-1/2 w-px transition-colors duration-500 ${
            isDarkMode ? 'bg-white/[0.04]' : 'bg-[#05070D]/[0.055]'
          }`}
        />
        <div
          className={`absolute inset-y-0 left-3/4 w-px transition-colors duration-500 ${
            isDarkMode ? 'bg-white/[0.032]' : 'bg-[#05070D]/[0.045]'
          }`}
        />
      </div>

      {/* 4. Subtle Reactive Optical Specularity Across Glass Plane */}
      <div
        ref={glossRef}
        className="absolute inset-0 transition-opacity duration-500 opacity-85"
      />

      {/* 5. Razor 1px Horizon Prismatic Beam at Viewport Crown */}
      <div
        className="absolute top-0 inset-x-0 h-[1px]"
        style={{
          background: isDarkMode
            ? 'linear-gradient(90deg, transparent 4%, rgba(255, 61, 242, 0.45) 26%, rgba(157, 92, 255, 0.62) 50%, rgba(24, 230, 255, 0.56) 74%, transparent 96%)'
            : 'linear-gradient(90deg, transparent 4%, rgba(157, 23, 77, 0.34) 26%, rgba(91, 33, 182, 0.48) 50%, rgba(3, 105, 161, 0.42) 74%, transparent 96%)',
        }}
      />

      {/* 6. Ultra-Fine Tactile Surface Grain */}
      <div className="absolute inset-0 film-grain-overlay" />

      {/* 7. Balanced Architectural Vignette Focusing Visual Hierarchy */}
      <div
        className="absolute inset-0 transition-opacity duration-500"
        style={{
          background: isDarkMode
            ? 'radial-gradient(circle at 50% 34%, transparent 26%, rgba(5, 7, 13, 0.78) 100%)'
            : 'radial-gradient(circle at 50% 34%, transparent 30%, rgba(232, 236, 245, 0.56) 100%)',
        }}
      />
    </div>
  );
};

export default BackgroundEffect;
