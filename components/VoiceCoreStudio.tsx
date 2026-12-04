import React, { useEffect, useRef, useState } from 'react';
import {
  GeminiLiveSession,
  LiveMode,
  LiveToolCall,
  ThinkingLevel,
  TRANSLATE_LANGUAGES,
  TranslateStyle,
  VoiceName,
} from '../lib/geminiLiveAudio';
import type { ProtocolId } from './ProductModal';

interface VoiceCoreStudioProps {
  onSetDarkMode: (dark: boolean) => void;
  onOpenModal: (
    modal: 'vision' | 'product' | 'investors' | 'signup' | 'contact' | 'settings',
    protocol?: ProtocolId
  ) => void;
}

interface LogEntry {
  id: string;
  role: 'operator' | 'assistant' | 'tool';
  text: string;
  meta?: string;
}

const VOICE_PROFILES: { id: VoiceName; label: string }[] = [
  { id: 'Charon', label: 'Architect' },
  { id: 'Puck', label: 'Kinetic' },
  { id: 'Kore', label: 'Clarity' },
  { id: 'Fenrir', label: 'Command' },
  { id: 'Aoede', label: 'Synthesis' },
];
const voiceLabelFor = (v: VoiceName): string =>
  VOICE_PROFILES.find((p) => p.id === v)?.label ?? 'Architect';
const FEATURED_LANGS = TRANSLATE_LANGUAGES.filter((l) => l.featured);

const QUICK_COMMANDS = [
  'Switch to dark mode',
  'Open Structura OS specs',
  'Play the 42s brand film',
  'Open the investor vault',
];

const VoiceCoreStudio: React.FC<VoiceCoreStudioProps> = ({ onSetDarkMode, onOpenModal }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const sessionRef = useRef<GeminiLiveSession | null>(null);
  const logEndRef = useRef<HTMLDivElement>(null);

  const [isVisible, setIsVisible] = useState(false);
  const [mode, setMode] = useState<LiveMode>('voice-core');
  const [status, setStatus] = useState<'idle' | 'connecting' | 'live' | 'error'>('idle');
  const [statusNote, setStatusNote] = useState<string>('');
  const [thinkingLevel, setThinkingLevel] = useState<ThinkingLevel>('MINIMAL');
  const [voiceName, setVoiceName] = useState<VoiceName>('Charon');
  const [targetLang, setTargetLang] = useState<string>('hi');
  const [translateStyle, setTranslateStyle] = useState<TranslateStyle>('natural');
  const [echoTarget, setEchoTarget] = useState<boolean>(false);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [audioLevels, setAudioLevels] = useState({ input: 0, output: 0 });
  const [ttfaMs, setTtfaMs] = useState<number | null>(null);
  const [interactionStatus, setInteractionStatus] = useState<'IDLE' | 'IN_PROGRESS'>('IDLE');
  const [textDraft, setTextDraft] = useState<string>('');
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [translateSourceLog, setTranslateSourceLog] = useState<string>('');
  const [translateOutputLog, setTranslateOutputLog] = useState<string>('');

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
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    return () => {
      sessionRef.current?.disconnect();
    };
  }, []);

  useEffect(() => {
    logEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, [logs]);

  const appendOrUpdateLog = (role: 'operator' | 'assistant', chunk: string) => {
    setLogs((prev) => {
      const last = prev[prev.length - 1];
      if (last && last.role === role) {
        return [...prev.slice(0, -1), { ...last, text: `${last.text}${chunk}` }];
      }
      return [
        ...prev.slice(-24),
        {
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          role,
          text: chunk.trimStart(),
          meta: role === 'assistant' ? voiceLabelFor(voiceName).toUpperCase() : 'OPERATOR',
        },
      ];
    });
  };

  const handleToolCall = (call: LiveToolCall): Record<string, unknown> => {
    const args = call.args || {};
    let result: Record<string, unknown> = { ok: true };

    if (call.name === 'toggle_theme') {
      const targetDark = args.mode === 'dark';
      onSetDarkMode(targetDark);
      result = { ok: true, theme: targetDark ? 'dark' : 'light' };
    } else if (call.name === 'navigate_section') {
      const sec = typeof args.section === 'string' ? args.section : 'showcase';
      document.getElementById(sec)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      result = { ok: true, scrolledTo: sec };
    } else if (call.name === 'open_modal') {
      const modal = args.modal as 'vision' | 'product' | 'investors' | 'signup' | 'contact' | 'settings';
      const proto = args.protocol as ProtocolId | undefined;
      onOpenModal(modal, proto);
      result = { ok: true, opened: modal, protocol: proto || null };
    } else if (call.name === 'play_brand_film') {
      const cut = args.cut === 'instrumental' ? 'instrumental' : 'director';
      document.getElementById('showcase')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      window.setTimeout(() => {
        window.dispatchEvent(new CustomEvent('metaventions:play-film', { detail: { cut } }));
      }, 350);
      result = { ok: true, playing: 'black-amethyst-brand-film', cut };
    } else if (call.name === 'get_ecosystem_telemetry') {
      result = {
        ok: true,
        studio: 'Metaventions AI',
        hq: 'Manhattan, NY',
        activeNodes: 12,
        protocols: ['S-01 Structura OS', 'P-02 Agentic Partner Weaver', 'L-03 Metavention Labs'],
        liveProperties: [
          'https://www.metaventionsai.com',
          'https://metaventions-convergence.vercel.app',
          'https://grokbot-command-mcp.vercel.app',
          'https://dicoangelo.metaventionsai.com',
        ],
        voiceEngine: 'Structura Voice Core (Sub-400ms streaming voice)',
      };
    }

    setLogs((prev) => [
      ...prev.slice(-24),
      {
        id: `${Date.now()}-tool-${call.name}`,
        role: 'tool',
        text: `${call.name}(${Object.keys(args).length ? JSON.stringify(args) : ''})`,
        meta: 'NON_BLOCKING_TOOL',
      },
    ]);

    return result;
  };

  const startSession = async (enableMic = true) => {
    setStatus('connecting');
    setStatusNote('Provisioning single-use ephemeral token...');
    setIsMuted(false);
    setTtfaMs(null);
    setInteractionStatus('IDLE');

    if (mode === 'live-translate') {
      setTranslateSourceLog('');
      setTranslateOutputLog('');
    }

    const session = new GeminiLiveSession({
      onStatus: (next, detail) => {
        if (next === 'connecting') {
          setStatus('connecting');
          setStatusNote(detail || 'Connecting...');
        } else if (next === 'live') {
          setStatus('live');
          setStatusNote(detail || '');
        } else if (next === 'error') {
          setStatus('error');
          setStatusNote(detail || 'Connection error.');
        } else {
          setStatus('idle');
          setStatusNote(detail || '');
          setInteractionStatus('IDLE');
        }
      },
      onInputTranscript: (chunk) => {
        if (mode === 'live-translate') {
          setTranslateSourceLog((prev) => `${prev}${chunk}`.slice(-1200));
        } else {
          appendOrUpdateLog('operator', chunk);
        }
      },
      onOutputTranscript: (chunk) => {
        if (mode === 'live-translate') {
          setTranslateOutputLog((prev) => `${prev}${chunk}`.slice(-1200));
        } else {
          appendOrUpdateLog('assistant', chunk);
        }
      },
      onAudioLevels: (levels) => setAudioLevels(levels),
      onTtfaMs: (ms) => setTtfaMs(ms),
      onInteractionStatus: (st) => setInteractionStatus(st),
      onTurnComplete: () => setInteractionStatus('IDLE'),
      onToolCall: handleToolCall,
    });

    sessionRef.current = session;

    try {
      await session.connect({
        mode,
        thinkingLevel,
        voiceName,
        targetLanguageCode: targetLang,
        echoTargetLanguage: echoTarget,
        translateStyle,
        enableMic,
      });
    } catch (err) {
      setStatus('error');
      setStatusNote(err instanceof Error ? err.message : 'Unable to start live session.');
    }
  };

  const stopSession = () => {
    sessionRef.current?.disconnect();
    sessionRef.current = null;
    setStatus('idle');
    setStatusNote('');
    setIsMuted(false);
    setAudioLevels({ input: 0, output: 0 });
    setInteractionStatus('IDLE');
  };

  const handleModeSwitch = (nextMode: LiveMode) => {
    if (nextMode === mode) return;
    if (status === 'live' || status === 'connecting') {
      stopSession();
    }
    setMode(nextMode);
    setStatusNote('');
    setTtfaMs(null);
  };

  const handleSendText = async (promptText?: string) => {
    const content = (promptText ?? textDraft).trim();
    if (!content) return;
    if (!promptText) setTextDraft('');

    if (status !== 'live') {
      await startSession(false);
    }
    appendOrUpdateLog('operator', content);
    sessionRef.current?.sendText(content);
  };

  const activeLangObj = TRANSLATE_LANGUAGES.find((l) => l.code === targetLang) || TRANSLATE_LANGUAGES[0];
  const isLive = status === 'live';
  const combinedEnergy = Math.max(audioLevels.input, audioLevels.output);

  return (
    <section id="voice-core" ref={sectionRef} className="py-16 sm:py-24 lg:py-32 relative">
      {/* Section Header */}
      <div
        className={`flex flex-col md:flex-row justify-between items-start md:items-end mb-10 sm:mb-14 border-b border-black/10 dark:border-white/10 pb-6 sm:pb-8 transition-colors duration-500 reveal-hidden ${
          isVisible ? 'reveal-visible' : ''
        }`}
      >
        <div className="max-w-3xl mb-5 md:mb-0">
          <div className="flex items-center gap-3 mb-3 sm:mb-4">
            <div className="w-6 sm:w-8 h-[1px] bg-[#18E6FF]"></div>
            <span className="mono text-[#7B2CFF] dark:text-[#18E6FF] font-black tracking-[0.32em] text-[9px] sm:text-[10px] uppercase">
              STRUCTURA // REAL-TIME VOICE CORE
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tighter text-black dark:text-white leading-none">
            Voice Core <span className="sovereign-spectrum italic">Live.</span>
          </h2>
        </div>

        <div className="mono text-[8px] sm:text-[9px] text-black/55 dark:text-white/55 text-left md:text-right font-black tracking-[0.2em] uppercase leading-relaxed">
          REAL-TIME VOICE: SUB-400MS RESPONSE // STREAMING AUDIO<br />
          LIVE TRANSLATE: 70+ LANGUAGES // EPHEMERAL SESSION
        </div>
      </div>

      {/* Main Obsidian Voice Instrument */}
      <div
        className={`rounded-sm bg-[#05070D] border border-black/15 dark:border-white/15 overflow-hidden shadow-[0_28px_90px_rgba(5,7,13,0.24)] dark:shadow-[0_28px_100px_rgba(123,44,255,0.18)] text-white reveal-hidden ${
          isVisible ? 'reveal-visible' : ''
        }`}
        style={{ transitionDelay: '120ms' }}
      >
        <div className="h-[2px] w-full bg-gradient-to-r from-[#18E6FF] via-[#7B2CFF] to-[#FF3DF2]"></div>

        {/* Top Instrument HUD */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3.5 border-b border-white/10 bg-[#080B14]">
          <div className="flex flex-wrap items-center gap-3">
            <span
              className={`w-2 h-2 rounded-full ${
                isLive
                  ? 'bg-[#00FFC6] shadow-[0_0_12px_#00FFC6] animate-pulse'
                  : status === 'connecting'
                  ? 'bg-[#18E6FF] animate-ping'
                  : status === 'error'
                  ? 'bg-[#FF6B8A]'
                  : 'bg-white/30'
              }`}
            ></span>
            <span className="mono text-[9px] sm:text-[10px] font-black uppercase tracking-[0.24em] text-white/90">
              {isLive
                ? mode === 'voice-core'
                  ? 'STRUCTURA VOICE // LIVE'
                  : `LIVE TRANSLATE // -> ${activeLangObj.label.toUpperCase()}`
                : status === 'connecting'
                ? 'PROVISIONING SESSION...'
                : 'VOICE CORE // STANDBY'}
            </span>
            {ttfaMs !== null && (
              <span className="mono text-[8px] font-black tracking-[0.2em] uppercase px-2 py-0.5 rounded-[2px] bg-[#00FFC6]/15 border border-[#00FFC6]/40 text-[#00FFC6]">
                TTFA: {ttfaMs}ms
              </span>
            )}
            {isLive && interactionStatus === 'IN_PROGRESS' && (
              <span className="mono text-[8px] font-black tracking-[0.2em] uppercase px-2 py-0.5 rounded-[2px] bg-[#7B2CFF]/25 border border-[#7B2CFF]/50 text-[#E9D5FF]">
                THINKING
              </span>
            )}
          </div>

          {/* 2-Mode Toggle */}
          <div className="inline-flex items-center rounded-sm border border-white/15 bg-black/50 p-0.5">
            <button
              type="button"
              onClick={() => handleModeSwitch('voice-core')}
              className={`mono text-[9px] font-black uppercase tracking-[0.18em] px-3 py-1.5 rounded-[2px] transition-all cursor-pointer ${
                mode === 'voice-core'
                  ? 'bg-[#7B2CFF] text-white shadow-[0_0_16px_rgba(123,44,255,0.5)]'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              Voice Core
            </button>
            <button
              type="button"
              onClick={() => handleModeSwitch('live-translate')}
              className={`mono text-[9px] font-black uppercase tracking-[0.18em] px-3 py-1.5 rounded-[2px] transition-all cursor-pointer ${
                mode === 'live-translate'
                  ? 'bg-[#18E6FF] text-[#05070D] shadow-[0_0_16px_rgba(24,230,255,0.45)]'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              Live Translate (70+)
            </button>
          </div>
        </div>

        {/* Workspace Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-white/10">
          {/* Left Column: Audio Orb & Live Controls */}
          <div className="lg:col-span-5 p-5 sm:p-7 flex flex-col justify-between gap-6 bg-gradient-to-b from-[#070A14] to-[#05070D]">
            {/* Reactive Waveform Visualizer */}
            <div className="rounded-sm border border-white/10 bg-black/50 p-5 flex flex-col items-center justify-center relative overflow-hidden">
              <div
                className="w-24 h-24 rounded-full border border-white/15 flex items-center justify-center relative transition-transform duration-100"
                style={{
                  transform: `scale(${1 + combinedEnergy * 0.14})`,
                  boxShadow: isLive
                    ? `0 0 ${32 + combinedEnergy * 48}px ${
                        audioLevels.output > audioLevels.input
                          ? 'rgba(123, 44, 255, 0.55)'
                          : 'rgba(24, 230, 255, 0.45)'
                      }`
                    : '0 0 24px rgba(123, 44, 255, 0.2)',
                }}
              >
                <div className="absolute inset-1.5 rounded-full border border-dashed border-[#18E6FF]/40 ui-ring"></div>
                <img
                  src="/black-amethyst/crest.webp"
                  alt="Structura Voice Core"
                  className="w-14 h-14 rounded-full object-cover border border-white/20"
                />
              </div>

              {/* 16-Bar Live Audio Spectrum */}
              <div className="flex items-end justify-center gap-1 h-9 mt-5 w-full max-w-[240px]" aria-hidden="true">
                {Array.from({ length: 16 }).map((_, idx) => {
                  const centerWeight = 1 - Math.abs(idx - 7.5) / 8.5;
                  const level = idx % 2 === 0 ? audioLevels.output : audioLevels.input;
                  const barHeight = isLive
                    ? Math.max(14, Math.min(100, (level * 120 + 18) * centerWeight))
                    : Math.max(12, 22 * centerWeight);
                  return (
                    <span
                      key={idx}
                      className="w-1.5 rounded-full transition-all duration-75"
                      style={{
                        height: `${barHeight}%`,
                        background:
                          idx % 2 === 0
                            ? 'linear-gradient(to top, #7B2CFF, #FF3DF2)'
                            : 'linear-gradient(to top, #18E6FF, #00FFC6)',
                        opacity: isLive ? 0.95 : 0.35,
                      }}
                    />
                  );
                })}
              </div>

              {/* Primary Session Controls */}
              <div className="flex flex-wrap items-center justify-center gap-2.5 mt-5 w-full">
                {!isLive ? (
                  <button
                    type="button"
                    disabled={status === 'connecting'}
                    onClick={() => startSession(true)}
                    className="w-full py-3.5 px-5 rounded-sm bg-gradient-to-r from-[#7B2CFF] via-[#9D3DFF] to-[#18E6FF] text-white font-black mono text-[10px] uppercase tracking-[0.28em] hover:brightness-110 transition-all shadow-[0_0_30px_rgba(123,44,255,0.4)] cursor-pointer click-feedback disabled:opacity-50"
                  >
                    {status === 'connecting'
                      ? 'Connecting Live WebSocket...'
                      : mode === 'voice-core'
                      ? 'Launch Live Voice Core (Mic)'
                      : `Start Live Translate -> ${activeLangObj.label}`}
                  </button>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        const next = !isMuted;
                        setIsMuted(next);
                        sessionRef.current?.setMuted(next);
                      }}
                      className={`flex-1 py-2.5 px-3 rounded-sm border mono text-[9px] font-black uppercase tracking-[0.2em] transition-all cursor-pointer click-feedback ${
                        isMuted
                          ? 'bg-[#FF6B8A]/20 border-[#FF6B8A] text-[#FF6B8A]'
                          : 'bg-white/5 border-white/20 text-white hover:border-[#18E6FF]'
                      }`}
                    >
                      {isMuted ? 'Unmute Mic' : 'Mute Mic'}
                    </button>
                    <button
                      type="button"
                      onClick={() => sessionRef.current?.clearPlaybackQueue()}
                      className="py-2.5 px-3 rounded-sm border border-white/20 bg-white/5 hover:border-[#7B2CFF] mono text-[9px] font-black uppercase tracking-[0.2em] text-white/85 cursor-pointer click-feedback"
                    >
                      Barge-In
                    </button>
                    <button
                      type="button"
                      onClick={stopSession}
                      className="py-2.5 px-4 rounded-sm bg-[#FF6B8A] text-[#05070D] mono text-[9px] font-black uppercase tracking-[0.2em] hover:brightness-110 cursor-pointer click-feedback"
                    >
                      End
                    </button>
                  </>
                )}
              </div>

              {statusNote && (
                <p
                  className={`mt-3 mono text-[9px] tracking-[0.14em] text-center leading-relaxed ${
                    status === 'error' ? 'text-[#FF6B8A]' : 'text-[#18E6FF]'
                  }`}
                >
                  {statusNote}
                </p>
              )}
            </div>

            {/* Mode-Specific Hardware Controls */}
            {mode === 'voice-core' ? (
              <div className="space-y-4">
                <div>
                  <span className="block mono text-[8px] font-black uppercase tracking-[0.26em] text-white/45 mb-2">
                    REASONING_BUDGET {isLive ? '(RECONNECT TO CHANGE)' : ''}
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { key: 'MINIMAL' as const, title: 'Instant', sub: 'Low-Latency' },
                      { key: 'HIGH' as const, title: 'Deep Reasoning', sub: 'High Precision' },
                    ].map((opt) => (
                      <button
                        key={opt.key}
                        type="button"
                        disabled={isLive}
                        onClick={() => setThinkingLevel(opt.key)}
                        className={`p-3 rounded-sm border text-left transition-all cursor-pointer disabled:opacity-60 ${
                          thinkingLevel === opt.key
                            ? 'bg-[#7B2CFF]/20 border-[#7B2CFF] text-white'
                            : 'bg-white/[0.03] border-white/10 text-white/65 hover:border-white/30'
                        }`}
                      >
                        <div className="mono text-[9px] font-black uppercase tracking-[0.18em]">{opt.title}</div>
                        <div className="mono text-[8px] text-[#18E6FF] mt-0.5">{opt.sub}</div>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="block mono text-[8px] font-black uppercase tracking-[0.26em] text-white/45 mb-2">
                    VOICE_SYNTHESIS
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {VOICE_PROFILES.map((v) => (
                      <button
                        key={v.id}
                        type="button"
                        disabled={isLive}
                        onClick={() => setVoiceName(v.id)}
                        className={`px-2.5 py-1.5 rounded-[2px] border mono text-[8px] font-black uppercase tracking-[0.2em] transition-all cursor-pointer disabled:opacity-60 ${
                          voiceName === v.id
                            ? 'bg-white text-[#05070D] border-white'
                            : 'bg-white/[0.03] border-white/15 text-white/65 hover:text-white'
                        }`}
                      >
                        {v.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="mono text-[8px] font-black uppercase tracking-[0.26em] text-white/45">
                      TARGET_LANGUAGE (70+ SUPPORTED)
                    </span>
                    <span className="mono text-[9px] font-black text-[#18E6FF]">
                      {activeLangObj.label} ({activeLangObj.native})
                    </span>
                  </div>

                  {/* Quick-Pick Featured Languages (Hindi first!) */}
                  <div className="grid grid-cols-3 sm:grid-cols-4 gap-1.5 mb-2.5">
                    {FEATURED_LANGS.map((lang) => (
                      <button
                        key={lang.code}
                        type="button"
                        disabled={isLive}
                        onClick={() => setTargetLang(lang.code)}
                        className={`px-2 py-1.5 rounded-[2px] border text-left transition-all cursor-pointer disabled:opacity-60 ${
                          targetLang === lang.code
                            ? 'bg-[#18E6FF]/20 border-[#18E6FF] text-white'
                            : 'bg-white/[0.03] border-white/10 text-white/65 hover:border-white/30'
                        }`}
                      >
                        <div className="mono text-[8px] font-black uppercase truncate">{lang.label}</div>
                        <div className="text-[10px] text-white/55 truncate">{lang.native}</div>
                      </button>
                    ))}
                  </div>

                  <select
                    aria-label="All 70+ Target Languages"
                    disabled={isLive}
                    value={targetLang}
                    onChange={(e) => setTargetLang(e.target.value)}
                    className="w-full bg-black/60 border border-white/15 rounded-sm px-3 py-2 mono text-[10px] text-white focus:outline-none focus:border-[#18E6FF] disabled:opacity-60"
                  >
                    {TRANSLATE_LANGUAGES.map((lang) => (
                      <option key={lang.code} value={lang.code} className="bg-[#05070D] text-white">
                        {lang.label} ({lang.native}) [{lang.code}]
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-3 gap-1.5">
                  {[
                    { key: 'natural' as const, label: 'Natural' },
                    { key: 'executive' as const, label: 'Executive' },
                    { key: 'technical' as const, label: 'Tech Conf' },
                  ].map((s) => (
                    <button
                      key={s.key}
                      type="button"
                      disabled={isLive}
                      onClick={() => setTranslateStyle(s.key)}
                      className={`py-2 px-2 rounded-[2px] border mono text-[8px] font-black uppercase tracking-[0.16em] cursor-pointer disabled:opacity-60 ${
                        translateStyle === s.key
                          ? 'bg-[#7B2CFF]/25 border-[#7B2CFF] text-white'
                          : 'bg-white/[0.03] border-white/10 text-white/60 hover:text-white'
                      }`}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>

                <label className="flex items-center justify-between gap-3 px-3 py-2 rounded-sm bg-white/[0.03] border border-white/10 cursor-pointer">
                  <span className="mono text-[8px] font-black uppercase tracking-[0.2em] text-white/70">
                    Echo Speech Already In Target Language
                  </span>
                  <input
                    type="checkbox"
                    disabled={isLive}
                    checked={echoTarget}
                    onChange={(e) => setEchoTarget(e.target.checked)}
                    className="accent-[#18E6FF] cursor-pointer"
                  />
                </label>
              </div>
            )}
          </div>

          {/* Right Column: Live Transcripts, Tool Calls, or Split-Screen Interpreter */}
          <div className="lg:col-span-7 p-5 sm:p-7 flex flex-col justify-between min-h-[420px]">
            {mode === 'voice-core' ? (
              <>
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-white/10">
                  <span className="mono text-[9px] font-black uppercase tracking-[0.26em] text-[#18E6FF]">
                    LIVE_VOICE_TRANSCRIPT // NON-BLOCKING UI TOOLS
                  </span>
                  <span className="mono text-[8px] font-bold uppercase tracking-[0.2em] text-white/45">
                    5 TOOLS ARMED
                  </span>
                </div>

                {/* Live Message Stream */}
                <div className="flex-grow overflow-y-auto max-h-[270px] space-y-3 pr-1 mb-4">
                  {logs.length === 0 ? (
                    <div className="h-full min-h-[190px] flex flex-col justify-center rounded-sm border border-dashed border-white/10 p-5 bg-white/[0.02]">
                      <p className="text-sm text-white/80 font-light leading-relaxed mb-4">
                        Launch live voice or click any command below to speak directly with <strong className="text-white font-bold">Structura Voice Core</strong>. It responds in natural spoken audio while executing live page controls asynchronously.
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {QUICK_COMMANDS.map((cmd) => (
                          <button
                            key={cmd}
                            type="button"
                            onClick={() => handleSendText(cmd)}
                            className="px-3 py-1.5 rounded-sm border border-white/15 bg-white/[0.04] hover:border-[#18E6FF] hover:text-[#18E6FF] mono text-[9px] font-bold tracking-[0.12em] text-white/80 transition-all cursor-pointer click-feedback"
                          >
                            &quot;{cmd}&quot;
                          </button>
                        ))}
                      </div>
                    </div>
                  ) : (
                    logs.map((entry) => (
                      <div
                        key={entry.id}
                        className={`p-3 rounded-sm border text-xs sm:text-sm leading-relaxed ${
                          entry.role === 'tool'
                            ? 'bg-[#00FFC6]/10 border-[#00FFC6]/30 text-[#00FFC6] mono text-[10px]'
                            : entry.role === 'assistant'
                            ? 'bg-[#7B2CFF]/12 border-[#7B2CFF]/35 text-white'
                            : 'bg-white/[0.04] border-white/10 text-white/85'
                        }`}
                      >
                        <div className="mono text-[8px] font-black uppercase tracking-[0.22em] opacity-60 mb-1">
                          {entry.meta}
                        </div>
                        <div>{entry.text}</div>
                      </div>
                    ))
                  )}
                  <div ref={logEndRef} />
                </div>

                {/* Text-to-Voice Fallback Input */}
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleSendText();
                  }}
                  className="flex gap-2 pt-3 border-t border-white/10"
                >
                  <input
                    type="text"
                    value={textDraft}
                    onChange={(e) => setTextDraft(e.target.value)}
                    placeholder="Type a voice command or ask Structura Voice Core anything..."
                    className="flex-grow bg-black/60 border border-white/15 rounded-sm px-4 py-2.5 text-xs sm:text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-[#18E6FF]"
                  />
                  <button
                    type="submit"
                    disabled={status === 'connecting' || !textDraft.trim()}
                    className="px-4 sm:px-6 py-2.5 rounded-sm bg-white text-[#05070D] hover:bg-[#18E6FF] mono text-[9px] font-black uppercase tracking-[0.24em] transition-colors cursor-pointer disabled:opacity-40 click-feedback"
                  >
                    Speak
                  </button>
                </form>
              </>
            ) : (
              /* Split-Screen Simultaneous Interpreter */
              <div className="flex flex-col h-full">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-white/10">
                  <span className="mono text-[9px] font-black uppercase tracking-[0.26em] text-[#18E6FF]">
                    SIMULTANEOUS SPEECH-TO-SPEECH INTERPRETER
                  </span>
                  <span className="mono text-[8px] font-bold uppercase tracking-[0.2em] text-white/50">
                    AUTO-DETECT -&gt; {activeLangObj.label.toUpperCase()}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-grow mb-4">
                  <div className="rounded-sm border border-white/10 bg-white/[0.03] p-4 flex flex-col">
                    <span className="mono text-[8px] font-black uppercase tracking-[0.22em] text-white/45 mb-2">
                      INPUT SPEECH (AUTO-DETECT)
                    </span>
                    <p className="text-sm text-white/85 leading-relaxed font-light flex-grow">
                      {translateSourceLog ||
                        'Press "Start Live Translate" and speak naturally in English or any of 70+ languages. Streaming begins continuously without turn-taking delays.'}
                    </p>
                  </div>

                  <div className="rounded-sm border border-[#18E6FF]/35 bg-[#18E6FF]/[0.06] p-4 flex flex-col">
                    <span className="mono text-[8px] font-black uppercase tracking-[0.22em] text-[#18E6FF] mb-2">
                      LIVE TRANSLATION ({activeLangObj.label.toUpperCase()} / {activeLangObj.native})
                    </span>
                    <p className="text-sm text-white leading-relaxed font-medium flex-grow">
                      {translateOutputLog ||
                        `Translated ${activeLangObj.label} speech streams directly through your speakers at 24kHz alongside real-time captions here.`}
                    </p>
                  </div>
                </div>

                <div className="px-4 py-3 rounded-sm bg-white/[0.03] border border-white/10 flex flex-wrap items-center justify-between gap-2">
                  <span className="mono text-[8px] font-black uppercase tracking-[0.2em] text-white/60">
                    MODEL: GEMINI-4-LIVE-TRANSLATE // HEADPHONES RECOMMENDED
                  </span>
                  <span className="mono text-[8px] font-black uppercase tracking-[0.2em] text-[#00FFC6]">
                    NEARLY 2X LOWER INITIAL WAIT
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default VoiceCoreStudio;
