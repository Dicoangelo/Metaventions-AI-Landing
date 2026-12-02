
import React, { useEffect, useRef, useState } from 'react';
import type { ProtocolId } from './ProductModal';

interface EcosystemProps {
  onOpenProduct?: (protocolId?: ProtocolId) => void;
}

const Ecosystem: React.FC<EcosystemProps> = ({ onOpenProduct }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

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

  const cards: {
    title: string;
    text: string;
    id: ProtocolId;
    glow: string;
    poster: string;
    motion: string;
  }[] = [
    {
      title: "Structura OS",
      text: "The operating environment where vision materializes. Integrate assets, logic, and voice cores into a single, reactive system.",
      id: "S-01",
      glow: "#18E6FF",
      poster: "/black-amethyst/eco-structura.webp",
      motion: "/black-amethyst/eco-structura.mp4"
    },
    {
      title: "Agentic Partner Weaver",
      text: "A framework for high-fidelity collaboration between human operators and autonomous agents. Where intelligence is architected, not prompted.",
      id: "P-02",
      glow: "#7B2CFF",
      poster: "/black-amethyst/eco-weaver.webp",
      motion: "/black-amethyst/eco-weaver.mp4"
    },
    {
      title: "Metavention Labs",
      text: "Rapid prototyping of protocols, generative systems, and neural architectures. Where invention emerges from vision.",
      id: "L-03",
      glow: "#FF6B8A",
      poster: "/black-amethyst/eco-labs.webp",
      motion: "/black-amethyst/eco-labs.mp4"
    }
  ];

  const handleCardEnter = (idx: number, el: HTMLDivElement, glow: string) => {
    setHoveredIdx(idx);
    el.style.borderColor = `${glow}60`;
    el.style.boxShadow = `0 25px 60px ${glow}20, 0 0 40px ${glow}10`;
    const vid = videoRefs.current[idx];
    if (vid) {
      vid.play().catch(() => {});
    }
  };

  const handleCardLeave = (idx: number, el: HTMLDivElement) => {
    setHoveredIdx((prev) => (prev === idx ? null : prev));
    el.style.borderColor = '';
    el.style.boxShadow = 'none';
    const vid = videoRefs.current[idx];
    if (vid) {
      vid.pause();
    }
  };

  return (
    <section
      id="ecosystem"
      ref={sectionRef}
      className="py-16 sm:py-24 lg:py-40"
    >
      <div className={`flex flex-col md:flex-row justify-between items-start md:items-end mb-12 sm:mb-16 lg:mb-28 border-b border-black/10 dark:border-white/10 pb-8 sm:pb-10 lg:pb-12 transition-colors duration-500 reveal-hidden ${isVisible ? 'reveal-visible' : ''}`}>
        <div className="max-w-2xl mb-6 md:mb-0">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tighter text-black dark:text-white mb-4 sm:mb-6">The Ecosystem</h2>
          <p className="text-black/60 dark:text-white/60 mono text-[9px] sm:text-[10px] tracking-[0.3em] sm:tracking-[0.5em] uppercase font-bold">Disciplined Futurism // Multi-Layer Protocols</p>
        </div>
        <div className="md:block">
          <div className="mono text-[8px] sm:text-[9px] text-black/50 dark:text-white/50 text-left md:text-right font-black transition-colors duration-500">
            LATENCY: 0.002ms<br />
            NODES_ACTIVE: 1,492
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-12">
        {cards.map((card, idx) => (
          <div
            key={idx}
            className={`group relative reveal-hidden ${isVisible ? 'reveal-visible' : ''}`}
            style={{ transitionDelay: `${(idx + 1) * 150}ms` }}
          >
            {/* Glow effect behind card */}
            <div
              className="absolute -inset-1 rounded-sm opacity-0 group-hover:opacity-40 blur-xl transition-opacity duration-700"
              style={{ backgroundColor: card.glow }}
            />

            <div
              className="relative glass-slab h-full rounded-sm overflow-hidden flex flex-col border border-black/10 dark:border-white/10 transition-all duration-500 group-hover:-translate-y-2 lg:group-hover:-translate-y-3 group-hover:scale-[1.01] lg:group-hover:scale-[1.02] click-feedback"
              style={{
                '--card-glow': card.glow,
                boxShadow: 'none',
              } as React.CSSProperties}
              onMouseEnter={(e) => handleCardEnter(idx, e.currentTarget, card.glow)}
              onMouseLeave={(e) => handleCardLeave(idx, e.currentTarget)}
            >
              {/* Black Amethyst 16:9 Motion Header */}
              <div className="relative aspect-[16/9] w-full bg-[#05070D] overflow-hidden border-b border-black/10 dark:border-white/10">
                <img
                  src={card.poster}
                  alt={card.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <video
                  ref={(el) => {
                    videoRefs.current[idx] = el;
                  }}
                  src={card.motion}
                  muted
                  loop
                  playsInline
                  preload="none"
                  className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
                    hoveredIdx === idx ? 'opacity-100' : 'opacity-0'
                  }`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#05070D]/75 via-transparent to-[#05070D]/20 pointer-events-none"></div>

                <div className="absolute top-3 left-3 px-2.5 py-1 rounded-[2px] bg-[#05070D]/75 backdrop-blur-md border border-white/15">
                  <span className="mono text-[10px] font-black text-white/90 tracking-[0.3em]">{card.id}</span>
                </div>

                <div
                  className="absolute top-4 right-4 w-2 h-2 rounded-full transition-all duration-500 group-hover:scale-150"
                  style={{
                    backgroundColor: card.glow,
                    boxShadow: `0 0 10px ${card.glow}`,
                  }}
                />
              </div>

              <div className="p-6 sm:p-8 lg:p-10 flex flex-col flex-grow">
                <h3
                  className="text-xl sm:text-2xl lg:text-3xl font-black mb-4 sm:mb-5 text-black dark:text-white tracking-tighter leading-none transition-all duration-500"
                  style={{ '--hover-color': card.glow } as React.CSSProperties}
                  onMouseEnter={(e) => e.currentTarget.style.color = card.glow}
                  onMouseLeave={(e) => e.currentTarget.style.color = ''}
                >
                  {card.title}
                </h3>
                <p className="text-black/70 dark:text-white/70 text-sm sm:text-base lg:text-lg leading-relaxed font-light mb-6 sm:mb-8 transition-colors duration-500">
                  {card.text}
                </p>

                <div className="mt-auto pt-5 sm:pt-6 border-t border-black/10 dark:border-white/10 group-hover:border-opacity-30 flex items-center justify-between transition-all duration-500">
                  <button
                    onClick={() => onOpenProduct?.(card.id)}
                    className="mono text-black/50 dark:text-white/50 text-[9px] sm:text-[10px] font-black tracking-[0.3em] sm:tracking-[0.4em] uppercase transition-colors duration-300 cursor-pointer py-2"
                    style={{ '--btn-hover': card.glow } as React.CSSProperties}
                    onMouseEnter={(e) => e.currentTarget.style.color = card.glow}
                    onMouseLeave={(e) => e.currentTarget.style.color = ''}
                  >
                    INIT_ACCESS
                  </button>
                  <svg
                    className="w-4 h-4 text-black/20 dark:text-white/20 transition-all duration-500 group-hover:translate-x-1"
                    style={{ color: undefined }}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Ecosystem;
