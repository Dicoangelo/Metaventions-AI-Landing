
import React from 'react';

const Footer: React.FC = () => {
  const socials = [
    { label: 'Conductor HQ', href: 'https://metaventions-hq.vercel.app/' },
    { label: 'Horizon', href: 'https://metaventions-hq.vercel.app/horizon' },
    { label: 'Fleet Console', href: 'https://grokbot-command-mcp.vercel.app' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/dico-angelo/' },
    { label: 'GitHub', href: 'https://github.com/Dicoangelo' },
    { label: 'X', href: 'https://x.com/dicoangelo' },
    { label: 'Substack', href: 'https://substack.com/@thedicoangelo' }
  ];

  return (
    <footer className="py-12 sm:py-16 lg:py-24 px-4 sm:px-6 lg:px-10 mt-16 sm:mt-24 lg:mt-40 glass-liquid-subtle relative overflow-hidden transition-colors duration-500">
      <div className="absolute top-0 left-0 w-full h-[0.5px] bg-gradient-to-r from-transparent via-black dark:via-white to-transparent opacity-10"></div>

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8 sm:gap-12 lg:gap-16 relative z-10">
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <div className="mono font-black text-lg sm:text-xl lg:text-2xl tracking-tighter text-black dark:text-white mb-3 sm:mb-4 flex items-center gap-3 sm:gap-4 transition-colors duration-500">
            <img
              src="/black-amethyst/crest.webp"
              alt="Metaventions AI Crest"
              className="w-7 h-7 sm:w-8 sm:h-8 rounded-sm object-cover border border-[#7B2CFF]/50 shadow-[0_0_16px_rgba(123,44,255,0.3)] bg-[#05070D]"
            />
            METAVENTIONS<span className="text-[#18E6FF]"> AI</span>
          </div>
          <a
            href="https://dicoangelo.metaventionsai.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-black dark:text-white/70 mono text-[10px] sm:text-[11px] tracking-[0.15em] uppercase font-bold mb-2 hover:text-[#7B2CFF] transition-colors duration-500 click-feedback"
          >
            Dico Angelo // Founder
          </a>
          <a
            href="mailto:dicoangelo@metaventionsai.com"
            className="text-black dark:text-white/60 mono text-[10px] sm:text-[11px] tracking-[0.1em] mb-3 hover:text-[#7B2CFF] transition-colors duration-500 click-feedback"
          >
            dicoangelo@metaventionsai.com
          </a>
          <p className="text-black dark:text-white/50 mono text-[8px] sm:text-[9px] tracking-[0.2em] sm:tracking-[0.3em] uppercase font-bold transition-colors duration-500">&copy; 2026 Metaventions AI // <span className="hidden sm:inline">MANHATTAN, NY //</span> Orbital_Core_01</p>
        </div>

        <div className="flex flex-wrap justify-center gap-4 sm:gap-6 lg:gap-8 md:gap-16">
          {socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="mono text-[9px] sm:text-[10px] font-black tracking-[0.3em] sm:tracking-[0.5em] uppercase text-black dark:text-white/70 hover:text-[#7B2CFF] transition-colors duration-500 click-feedback py-2"
            >
              {social.label}
            </a>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-12 sm:mt-16 lg:mt-24 pt-6 sm:pt-8 lg:pt-10 border-t border-black/10 dark:border-white/10 flex justify-center md:justify-end items-center">
        <div className="flex gap-3 sm:gap-4">
          <div className="w-1.5 h-1.5 rounded-full bg-[#18E6FF]"></div>
          <div className="w-1.5 h-1.5 rounded-full bg-[#7B2CFF]"></div>
          <div className="w-1.5 h-1.5 rounded-full bg-[#FF6B8A]"></div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
