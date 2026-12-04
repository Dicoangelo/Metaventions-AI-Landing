import React, { useState, useEffect } from 'react';
import { useModalA11y } from '../hooks/useModalA11y';

export type ProtocolId = 'S-01' | 'P-02' | 'L-03';

interface ProductModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialProtocol?: ProtocolId;
  onRequestAccess?: () => void;
  isDarkMode?: boolean;
}

const PROTOCOLS: Record<
  ProtocolId,
  {
    id: ProtocolId;
    title: string;
    tagline: string;
    accent: string;
    status: string;
    image: string;
    overview: string;
    modules: { name: string; spec: string }[];
  }
> = {
  'S-01': {
    id: 'S-01',
    title: 'Structura OS',
    tagline: 'Your Logic. Your Assets. Your Core.',
    accent: '#18E6FF',
    status: 'FLAGSHIP ARCHITECTURE',
    image: '/black-amethyst/eco-structura.webp',
    overview:
      'The sovereign operating environment where vision materializes into working systems. Structura OS unifies visual assets, deterministic process logic, and natural-language voice cores inside one private stack.',
    modules: [
      { name: 'Asset Studio', spec: 'Real-time deployment of multimodal assets with crisp obsidian-glass control surfaces.' },
      { name: 'Process Logic', spec: 'Deterministic node routing and auditable decision graphs for agentic intent.' },
      { name: 'Voice Core', spec: 'Low-latency natural language command interface bridged directly to system primitives.' },
    ],
  },
  'P-02': {
    id: 'P-02',
    title: 'Agentic Partner Weaver',
    tagline: 'Intelligence Architected, Not Prompted.',
    accent: '#7B2CFF',
    status: 'LIVE // 12 NODES',
    image: '/black-amethyst/eco-weaver.webp',
    overview:
      'A high-fidelity collaboration fabric connecting a human operator with specialized autonomous agents across research, markets, engineering, and field execution under continuous telemetry.',
    modules: [
      { name: 'Semantic Dispatch Routing', spec: 'Confidence-gated dispatch that matches every request to the right specialist node.' },
      { name: 'Shared Memory Fabric', spec: 'Persistent cross-agent context without leaking private operator state.' },
      { name: 'MCP Command Cards', spec: 'Interactive UI surfaces rendering live fleet status and structured actions.' },
    ],
  },
  'L-03': {
    id: 'L-03',
    title: 'Metavention Labs',
    tagline: 'Where Invention Emerges From Vision.',
    accent: '#FF6B8A',
    status: 'R&D STUDIO',
    image: '/black-amethyst/eco-labs.webp',
    overview:
      'Rapid prototyping arm exploring generative media pipelines, neural interaction protocols, and bespoke sovereign tools built from first principles in New York.',
    modules: [
      { name: 'Generative Cinema', spec: '4K motion systems, real-portrait animation, and original neural scoring pipelines.' },
      { name: 'Protocol Prototyping', spec: 'Zero-to-one systems architecture across MCP servers, local runtimes, and edge apps.' },
      { name: 'Research Synthesis', spec: 'Translating frontier ML papers directly into deployable operator instruments.' },
    ],
  },
};

const PROTOCOL_ORDER: ProtocolId[] = ['S-01', 'P-02', 'L-03'];

const ProductModal: React.FC<ProductModalProps> = ({
  isOpen,
  onClose,
  initialProtocol = 'S-01',
  onRequestAccess,
}) => {
  const [syncing, setSyncing] = useState(true);
  const [selected, setSelected] = useState<ProtocolId>(initialProtocol);
  const modalRef = useModalA11y(isOpen, onClose);

  useEffect(() => {
    if (isOpen) {
      setSelected(initialProtocol);
      setSyncing(true);
      const timer = setTimeout(() => setSyncing(false), 180);
      return () => clearTimeout(timer);
    }
  }, [isOpen, initialProtocol]);

  if (!isOpen) return null;

  const active = PROTOCOLS[selected];

  return (
    <div
      ref={modalRef}
      role="dialog"
      aria-modal="true"
      aria-label="Product Architecture"
      onClick={onClose}
      className="fixed inset-0 z-[110] flex items-center justify-center p-4 sm:p-6 bg-black/70 backdrop-blur-md transition-opacity duration-200"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-5xl glass-modal rounded-sm p-6 sm:p-8 lg:p-12 relative overflow-y-auto max-h-[90vh] shadow-2xl min-h-[480px] animate-in zoom-in-95 duration-200 ease-out"
      >
        <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-[#FF3DF2] via-[#7B2CFF] to-[#18E6FF] z-30"></div>

        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute top-4 sm:top-6 right-4 sm:right-8 mono text-black/40 dark:text-white/40 hover:text-[#18E6FF] text-2xl transition-colors click-feedback z-30 cursor-pointer"
        >
          ×
        </button>

        {/* Sync Layer */}
        <div
          className={`absolute inset-0 flex flex-col items-center justify-center p-6 sm:p-12 transition-opacity duration-300 z-10 ${
            syncing ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        >
          <div className="w-8 h-8 border-2 border-black/10 dark:border-white/10 border-t-[#FF3DF2] rounded-full animate-spin mb-10"></div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-8 w-full opacity-10">
            <div className="h-32 sm:h-48 w-full skeleton-shimmer rounded-sm"></div>
            <div className="h-32 sm:h-48 w-full skeleton-shimmer rounded-sm hidden sm:block"></div>
            <div className="h-32 sm:h-48 w-full skeleton-shimmer rounded-sm hidden sm:block"></div>
          </div>
        </div>

        {/* Content Layer */}
        <div className={`transition-all duration-300 ${syncing ? 'opacity-0 scale-98' : 'opacity-100 scale-100'}`}>
          {/* Protocol Selector Tabs */}
          <div className="grid grid-cols-3 gap-2 sm:gap-3 mb-7 pr-8">
            {PROTOCOL_ORDER.map((id) => {
              const proto = PROTOCOLS[id];
              const isSelected = id === selected;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setSelected(id)}
                  className={`p-3 sm:p-4 rounded-sm border text-left transition-all cursor-pointer click-feedback ${
                    isSelected
                      ? 'bg-[#05070D] text-white border-[#7B2CFF] shadow-[0_0_25px_rgba(123,44,255,0.22)]'
                      : 'bg-black/[0.03] dark:bg-white/[0.04] border-black/10 dark:border-white/10 text-black dark:text-white hover:border-[#7B2CFF]/50'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="mono text-[8px] font-black tracking-[0.22em] opacity-65">{proto.id}</span>
                    <span
                      className="w-1.5 h-1.5 rounded-full"
                      style={{ backgroundColor: proto.accent, boxShadow: `0 0 8px ${proto.accent}` }}
                    ></span>
                  </div>
                  <div className="font-black text-xs sm:text-sm tracking-tight truncate">{proto.title}</div>
                </button>
              );
            })}
          </div>

          {/* Active Protocol Hero Panel */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 mb-7 items-center">
            <div className="lg:col-span-5 rounded-sm overflow-hidden border border-black/15 dark:border-white/15 bg-[#05070D] relative aspect-video">
              <img src={active.image} alt={active.title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#05070D]/80 via-transparent to-transparent"></div>
              <div className="absolute bottom-3 left-3 px-2.5 py-1 rounded-[2px] bg-[#05070D]/85 border border-white/15">
                <span className="mono text-[8px] font-black tracking-[0.22em] uppercase" style={{ color: active.accent }}>
                  {active.status}
                </span>
              </div>
            </div>

            <div className="lg:col-span-7">
              <span className="mono text-[9px] font-black tracking-[0.35em] uppercase block mb-2" style={{ color: active.accent }}>
                PROTOCOL // {active.id}
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-black dark:text-white tracking-tighter mb-2">
                {active.title}
              </h2>
              <p className="text-sm sm:text-base text-black/55 dark:text-white/55 font-medium italic mb-4">
                {active.tagline}
              </p>
              <p className="text-sm sm:text-base text-black/75 dark:text-white/75 leading-relaxed font-light">
                {active.overview}
              </p>
            </div>
          </div>

          {/* 3 Core Architectural Modules */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            {active.modules.map((mod, idx) => (
              <div
                key={mod.name}
                className="p-4 sm:p-5 rounded-sm bg-black/[0.03] dark:bg-white/[0.05] border border-black/10 dark:border-white/10"
              >
                <span className="mono text-[8px] font-black tracking-[0.22em] text-black/45 dark:text-white/45 block mb-2">
                  MOD_0{idx + 1}
                </span>
                <h3 className="text-sm sm:text-base font-black text-black dark:text-white mb-1.5 tracking-tight">
                  {mod.name}
                </h3>
                <p className="text-xs text-black/65 dark:text-white/65 leading-relaxed">{mod.spec}</p>
              </div>
            ))}
          </div>

          {/* Wired Action Bar */}
          <div className="flex flex-wrap items-center justify-center sm:justify-between gap-4 pt-5 border-t border-black/10 dark:border-white/10">
            <a
              href="https://grokbot-command-mcp.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="mono text-[9px] sm:text-[10px] font-black uppercase tracking-[0.25em] text-[#7B2CFF] dark:text-[#18E6FF] hover:underline"
            >
              Inspect Live Command Deck -&gt;
            </a>

            <button
              type="button"
              onClick={() => {
                onClose();
                if (onRequestAccess) onRequestAccess();
              }}
              className="px-7 sm:px-10 py-3 sm:py-3.5 bg-black dark:bg-white text-white dark:text-black mono text-[9px] sm:text-[10px] font-black tracking-[0.3em] uppercase hover:bg-[#7B2CFF] dark:hover:bg-[#7B2CFF] dark:hover:text-white transition-all rounded-sm cursor-pointer click-feedback"
            >
              Request Protocol Access
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductModal;
