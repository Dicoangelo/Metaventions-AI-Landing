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
  'Switch to light mode',
  'Inspect architecture specs',
  'Read live system telemetry',
  'Open the investor brief',
];

const sanitizeStatusDetail = (
  next: 'connecting' | 'live' | 'closed' | 'error',
  detail?: string
): string => {
  if (next === 'connecting') {
    return 'Provisioning single-use ephemeral voice session...';
  }
  if (!detail) {
    return next === 'error' ? 'Unable to establish live audio session.' : '';
  }
  if (/timed out/i.test(detail)) {
    return 'Live audio socket setup timed out.';
  }
  if (/ephemeral token/i.test(detail)) {
    return 'Unable to provision ephemeral voice session token.';
  }
  return detail;
};

const VoiceCoreStudio: React.FC<VoiceCoreStudioProps> = ({ onSetDarkMode, onOpenModal }) => {
  const sessionRef = useRef<GeminiLiveSession | null>(null);
  const logScrollRef = useRef<HTMLDivElement>(null);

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
  const [chamberHovered, setChamberHovered] = useState<boolean>(false);
  const [animatedConductorFailed, setAnimatedConductorFailed] = useState<boolean>(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (event: MediaQueryListEvent) => setPrefersReducedMotion(event.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  useEffect(() => {
    return () => {
      sessionRef.current?.disconnect();
    };
  }, []);

  useEffect(() => {
    if (logs.length > 0 && logScrollRef.current) {
      logScrollRef.current.scrollTop = logScrollRef.current.scrollHeight;
    }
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
      const modal = args.modal as
        | 'vision'
        | 'product'
        | 'investors'
        | 'signup'
        | 'contact'
        | 'settings';
      const proto = args.protocol as ProtocolId | undefined;
      onOpenModal(modal, proto);
      result = { ok: true, opened: modal, protocol: proto || null };
    } else if (call.name === 'play_brand_film') {
      const cut = args.cut === 'instrumental' ? 'instrumental' : 'director';
      document.getElementById('showcase')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      window.setTimeout(() => {
        window.dispatchEvent(new CustomEvent('metaventions:play-film', { detail: { cut } }));
      }, 350);
      result = { ok: true, playing: 'metaventions-brand-preview', cut };
    } else if (call.name === 'get_ecosystem_telemetry') {
      result = {
        ok: true,
        studio: 'Metaventions AI',
        hq: 'Manhattan, NY',
        activeNodes: 8,
        protocols: [
          'S-01 Convergence Conductor & 8-Node Orchestrator',
          'S-02 Metaventions BoundaryCore Verification & Telemetry',
          'S-03 The Convergence Horizon & ResearchGravity',
        ],
        liveProperties: [
          'https://www.metaventionsai.com',
          'https://hq.metaventionsai.com',
          'https://hq.metaventionsai.com/orchestrator',
          'https://horizon.metaventionsai.com',
          'https://dicoangelo.metaventionsai.com',
        ],
        voiceEngine: 'Sovereign Voice Core (Sub-400ms streaming voice)',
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
    setStatusNote('Provisioning single-use ephemeral voice session...');
    setIsMuted(false);
    setTtfaMs(null);
    setInteractionStatus('IDLE');

    if (mode === 'live-translate') {
      setTranslateSourceLog('');
      setTranslateOutputLog('');
    }

    const session = new GeminiLiveSession({
      onStatus: (next, detail) => {
        const cleanDetail = sanitizeStatusDetail(next, detail);
        if (next === 'connecting') {
          setStatus('connecting');
          setStatusNote(cleanDetail);
        } else if (next === 'live') {
          setStatus('live');
          setStatusNote(cleanDetail);
        } else if (next === 'error') {
          setStatus('error');
          setStatusNote(cleanDetail);
        } else {
          setStatus('idle');
          setStatusNote(cleanDetail);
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
      const rawMsg = err instanceof Error ? err.message : undefined;
      setStatusNote(sanitizeStatusDetail('error', rawMsg));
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

  const activeLangObj =
    TRANSLATE_LANGUAGES.find((l) => l.code === targetLang) || TRANSLATE_LANGUAGES[0];
  const isLive = status === 'live';
  const combinedEnergy = Math.max(audioLevels.input, audioLevels.output);
  const useAnimatedConductor =
    (isLive || chamberHovered) && !prefersReducedMotion && !animatedConductorFailed;
  const conductorIconSrc = useAnimatedConductor
    ? '/black-amethyst/icons/animated/conductor.webp'
    : '/black-amethyst/icons/conductor.webp';

  return (
    <section id="voice-core" className="section-shell relative">
      {/* Section Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12 pb-8 border-b border-[var(--border-hairline)]">
        <div className="max-w-2xl">
          <div className="arch-kicker mb-4">
            <span className="arch-dash" aria-hidden="true" />
            <span>03 // INTERACTIVE VOICE INTERFACE</span>
          </div>
          <h2 className="text-3xl sm:text-5xl lg:text-[54px] font-black leading-[1.02] tracking-[-0.035em] text-[var(--ink-primary)] mb-3">
            Direct the architecture{' '}
            <span className="font-editorial italic font-normal sovereign-spectrum text-[1.08em]">
              by voice.
            </span>
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-[var(--ink-secondary)]">
            Sovereign operators steer live surfaces without losing context: issue spoken commands to
            inspect protocol telemetry, switch themes, or interpret across 70+ languages with
            non-blocking execution.
          </p>
        </div>

        <div className="plane-inset rounded-sm px-4 py-3 border-l-2 border-l-[var(--accent-cyan)] mono metric-tabular text-[10px] tracking-[0.15em] uppercase text-[var(--ink-muted)] lg:text-right leading-relaxed shrink-0">
          <div className="text-[var(--ink-primary)] font-bold">
            RESPONSE: SUB-400MS AUDIO STREAM
          </div>
          <div className="text-[var(--accent-cyan)] font-semibold">
            TRANSLATE: 70+ LANGUAGES · EPHEMERAL SESSION
          </div>
        </div>
      </div>

      {/* Main Architectural Hardware Deck */}
      <div className="plane-card glass-slab-floating rounded-sm overflow-hidden">
        {/* Top Instrument HUD */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 sm:px-6 py-3.5 border-b border-[var(--border-hairline)] bg-[var(--plane-inset)]">
          <div className="flex flex-wrap items-center gap-3">
            {/* Sculpted Conductor Icon Tile */}
            <div
              className="amethyst-icon-tile rounded-sm overflow-hidden shrink-0 flex items-center justify-center"
              style={{ width: 26, height: 26 }}
            >
              <img
                src="/black-amethyst/icons/conductor.webp"
                alt="Voice Core Conductor emblem"
                width={26}
                height={26}
                loading="lazy"
                decoding="async"
                className="amethyst-icon-img w-full h-full object-cover select-none"
              />
            </div>

            {/* Sharp Horizontal Status Hairline Bar (Zero Dots) */}
            <span
              aria-hidden="true"
              className={`h-[2px] w-5 transition-all ${
                isLive
                  ? 'bg-[var(--accent-teal)]'
                  : status === 'connecting'
                  ? 'bg-[var(--accent-cyan)] animate-pulse'
                  : status === 'error'
                  ? 'bg-[#E11D48] dark:bg-[#F43F5E]'
                  : 'bg-[var(--border-strong)]'
              }`}
            />

            <span className="mono metric-tabular text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--ink-primary)]">
              {isLive
                ? mode === 'voice-core'
                  ? 'VOICE CORE // LIVE'
                  : `LIVE TRANSLATE // -> ${activeLangObj.label.toUpperCase()}`
                : status === 'connecting'
                ? 'PROVISIONING SESSION...'
                : 'VOICE CORE // STANDBY'}
            </span>

            {ttfaMs !== null && (
              <span className="mono metric-tabular text-[9px] font-bold tracking-[0.16em] uppercase px-2 py-0.5 rounded-sm border border-[var(--border-hairline)] bg-[var(--plane)] text-[var(--accent-teal)]">
                TTFA {ttfaMs}ms
              </span>
            )}

            {isLive && interactionStatus === 'IN_PROGRESS' && (
              <span className="mono text-[9px] font-bold tracking-[0.16em] uppercase px-2 py-0.5 rounded-sm border border-[var(--border-accent)] bg-[var(--plane)] text-[var(--accent-amethyst)]">
                PROCESSING
              </span>
            )}
          </div>

          {/* Sharp 2px 2-Mode Toggle */}
          <div className="inline-flex items-center rounded-sm border border-[var(--border-hairline)] bg-[var(--plane)] p-0.5">
            <button
              type="button"
              onClick={() => handleModeSwitch('voice-core')}
              className={`mono text-[10px] font-bold uppercase tracking-[0.16em] px-3.5 py-1.5 rounded-sm transition-colors cursor-pointer ${
                mode === 'voice-core'
                  ? 'bg-[var(--cta-bg)] text-[var(--cta-ink)]'
                  : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
              }`}
            >
              Voice Core
            </button>
            <button
              type="button"
              onClick={() => handleModeSwitch('live-translate')}
              className={`mono text-[10px] font-bold uppercase tracking-[0.16em] px-3.5 py-1.5 rounded-sm transition-colors cursor-pointer ${
                mode === 'live-translate'
                  ? 'bg-[var(--cta-bg)] text-[var(--cta-ink)]'
                  : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
              }`}
            >
              Live Translate (70+)
            </button>
          </div>
        </div>

        {/* Workspace Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[var(--border-hairline)]">
          {/* Left Column: Sculpted Acoustic Chamber & Hardware Controls */}
          <div className="lg:col-span-5 p-5 sm:p-7 flex flex-col justify-between gap-6 bg-[var(--plane)]">
            {/* Polarity-Inverting Machined Acoustic Chamber */}
            <div
              onMouseEnter={() => setChamberHovered(true)}
              onMouseLeave={() => setChamberHovered(false)}
              className="plane-inset rounded-sm border border-[var(--border-hairline)] p-6 flex flex-col items-center justify-center relative overflow-hidden"
            >
              {/* Top 2px Prismatic Beam */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[2px]"
                style={{
                  background:
                    'linear-gradient(90deg, var(--accent-cyan) 0%, var(--accent-amethyst) 55%, var(--accent-magenta) 100%)',
                }}
              />

              {/* Machined Square Aperture Frame + Polarity-Inverting Conductor Icon */}
              <div
                className="relative z-10 w-24 h-24 rounded-sm border border-[var(--border-strong)] bg-[var(--canvas)] flex items-center justify-center transition-transform duration-100"
                style={{
                  transform: `scale(${1 + combinedEnergy * 0.1})`,
                  boxShadow: isLive
                    ? `0 0 ${20 + combinedEnergy * 28}px color-mix(in srgb, ${
                        audioLevels.output > audioLevels.input
                          ? 'var(--accent-amethyst)'
                          : 'var(--accent-cyan)'
                      } 36%, transparent)`
                    : 'none',
                }}
              >
                {/* Sharp Corner Reticle Hairlines */}
                <span
                  aria-hidden="true"
                  className="absolute top-1 left-1 w-2 h-2 border-t border-l border-[var(--accent-cyan)]"
                />
                <span
                  aria-hidden="true"
                  className="absolute top-1 right-1 w-2 h-2 border-t border-r border-[var(--accent-amethyst)]"
                />
                <span
                  aria-hidden="true"
                  className="absolute bottom-1 left-1 w-2 h-2 border-b border-l border-[var(--accent-amethyst)]"
                />
                <span
                  aria-hidden="true"
                  className="absolute bottom-1 right-1 w-2 h-2 border-b border-r border-[var(--accent-cyan)]"
                />

                <div
                  className="amethyst-icon-tile rounded-sm overflow-hidden flex items-center justify-center"
                  style={{ width: 64, height: 64 }}
                >
                  <img
                    src={conductorIconSrc}
                    alt="Metaventions Sovereign Voice Core"
                    width={64}
                    height={64}
                    onError={() => {
                      if (useAnimatedConductor) {
                        setAnimatedConductorFailed(true);
                      }
                    }}
                    className="amethyst-icon-img w-full h-full object-cover select-none"
                  />
                </div>
              </div>

              {/* 16-Bar Precision Audio Spectrum (Sharp Rectilinear Bars) */}
              <div
                className="relative z-10 flex items-end justify-center gap-1 h-8 mt-5 w-full max-w-[230px]"
                aria-hidden="true"
              >
                {Array.from({ length: 16 }).map((_, idx) => {
                  const centerWeight = 1 - Math.abs(idx - 7.5) / 8.5;
                  const level = idx % 2 === 0 ? audioLevels.output : audioLevels.input;
                  const barHeight = isLive
                    ? Math.max(14, Math.min(100, (level * 120 + 18) * centerWeight))
                    : Math.max(12, 24 * centerWeight);
                  return (
                    <span
                      key={idx}
                      className="w-1.5 rounded-none transition-all duration-75"
                      style={{
                        height: `${barHeight}%`,
                        background:
                          idx % 2 === 0
                            ? 'var(--accent-amethyst)'
                            : 'var(--accent-cyan)',
                        opacity: isLive ? 0.92 : 0.42,
                      }}
                    />
                  );
                })}
              </div>

              {/* Primary Session Controls */}
              <div className="relative z-10 flex flex-wrap items-center justify-center gap-2 mt-5 w-full">
                {!isLive ? (
                  <button
                    type="button"
                    disabled={status === 'connecting'}
                    onClick={() => startSession(true)}
                    className="btn-inverse-primary w-full py-3.5 px-5 rounded-sm mono text-[10px] font-bold uppercase tracking-[0.2em] cursor-pointer click-feedback disabled:opacity-50"
                  >
                    {status === 'connecting'
                      ? 'Connecting Live Audio...'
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
                      className={`flex-1 py-2.5 px-3 rounded-sm border mono text-[10px] font-bold uppercase tracking-[0.16em] transition-colors cursor-pointer click-feedback ${
                        isMuted
                          ? 'bg-[#E11D48]/15 border-[#E11D48]/60 text-[#BE123C] dark:text-[#FDA4AF]'
                          : 'btn-plane-ghost'
                      }`}
                    >
                      {isMuted ? 'Unmute Mic' : 'Mute Mic'}
                    </button>
                    <button
                      type="button"
                      onClick={() => sessionRef.current?.clearPlaybackQueue()}
                      className="btn-plane-ghost py-2.5 px-3.5 rounded-sm mono text-[10px] font-bold uppercase tracking-[0.16em] cursor-pointer click-feedback"
                    >
                      Barge-In
                    </button>
                    <button
                      type="button"
                      onClick={stopSession}
                      className="py-2.5 px-4 rounded-sm bg-[#E11D48] text-white mono text-[10px] font-bold uppercase tracking-[0.16em] hover:bg-[#BE123C] transition-colors cursor-pointer click-feedback"
                    >
                      End
                    </button>
                  </>
                )}
              </div>

              {statusNote && (
                <p
                  className={`relative z-10 mt-3.5 mono text-[10px] tracking-[0.1em] text-center leading-relaxed ${
                    status === 'error'
                      ? 'text-[#BE123C] dark:text-[#FDA4AF]'
                      : 'text-[var(--accent-cyan)]'
                  }`}
                >
                  {statusNote}
                </p>
              )}
            </div>

            {/* Mode-Specific Hardware Controls */}
            {mode === 'voice-core' ? (
              <div className="space-y-5">
                <div>
                  <span className="block mono text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--ink-muted)] mb-2.5">
                    Reasoning Depth {isLive ? '(Reconnect to change)' : ''}
                  </span>
                  <div className="grid grid-cols-2 gap-2.5">
                    {[
                      { key: 'MINIMAL' as const, title: 'Instant', sub: 'Low-Latency' },
                      { key: 'HIGH' as const, title: 'Deep Reasoning', sub: 'High Precision' },
                    ].map((opt) => (
                      <button
                        key={opt.key}
                        type="button"
                        disabled={isLive}
                        onClick={() => setThinkingLevel(opt.key)}
                        className={`p-3 rounded-sm border text-left transition-colors cursor-pointer disabled:opacity-60 ${
                          thinkingLevel === opt.key
                            ? 'bg-[var(--plane-elevated)] border-[var(--border-accent)] text-[var(--ink-primary)] border-l-2 border-l-[var(--accent-amethyst)]'
                            : 'bg-[var(--plane-inset)] border-[var(--border-hairline)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)]'
                        }`}
                      >
                        <div className="mono text-[10px] font-bold uppercase tracking-[0.14em]">
                          {opt.title}
                        </div>
                        <div className="mono text-[9px] font-semibold text-[var(--accent-cyan)] mt-1">
                          {opt.sub}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="block mono text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--ink-muted)] mb-2.5">
                    Voice Persona
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {VOICE_PROFILES.map((v) => (
                      <button
                        key={v.id}
                        type="button"
                        disabled={isLive}
                        onClick={() => setVoiceName(v.id)}
                        className={`px-3 py-1.5 rounded-sm border mono text-[10px] font-bold uppercase tracking-[0.16em] transition-colors cursor-pointer disabled:opacity-60 ${
                          voiceName === v.id
                            ? 'bg-[var(--cta-bg)] text-[var(--cta-ink)] border-[var(--cta-border)]'
                            : 'bg-[var(--plane-inset)] border-[var(--border-hairline)] text-[var(--ink-secondary)] hover:border-[var(--border-accent)] hover:text-[var(--ink-primary)]'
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
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <span className="mono text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--ink-muted)]">
                      Target Language (70+)
                    </span>
                    <span className="mono text-[10px] font-bold text-[var(--accent-cyan)]">
                      {activeLangObj.label} ({activeLangObj.native})
                    </span>
                  </div>

                  {/* Quick-Pick Featured Languages */}
                  <div className="grid grid-cols-3 sm:grid-cols-4 gap-1.5 mb-2.5">
                    {FEATURED_LANGS.map((lang) => (
                      <button
                        key={lang.code}
                        type="button"
                        disabled={isLive}
                        onClick={() => setTargetLang(lang.code)}
                        className={`px-2.5 py-1.5 rounded-sm border text-left transition-colors cursor-pointer disabled:opacity-60 ${
                          targetLang === lang.code
                            ? 'bg-[var(--plane-elevated)] border-[var(--accent-cyan)] text-[var(--ink-primary)]'
                            : 'bg-[var(--plane-inset)] border-[var(--border-hairline)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)]'
                        }`}
                      >
                        <div className="mono text-[9px] font-bold uppercase truncate">
                          {lang.label}
                        </div>
                        <div className="text-[10px] opacity-75 truncate">{lang.native}</div>
                      </button>
                    ))}
                  </div>

                  <select
                    aria-label="All 70+ Target Languages"
                    disabled={isLive}
                    value={targetLang}
                    onChange={(e) => setTargetLang(e.target.value)}
                    className="w-full bg-[var(--plane-inset)] border border-[var(--border-hairline)] rounded-sm px-3 py-2 mono text-[11px] text-[var(--ink-primary)] focus:outline-none focus:border-[var(--accent-cyan)] disabled:opacity-60"
                  >
                    {TRANSLATE_LANGUAGES.map((lang) => (
                      <option
                        key={lang.code}
                        value={lang.code}
                        className="bg-[var(--canvas)] text-[var(--ink-primary)]"
                      >
                        {lang.label} ({lang.native}) [{lang.code}]
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-3 gap-2">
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
                      className={`py-2 px-2 rounded-sm border mono text-[9px] font-bold uppercase tracking-[0.14em] transition-colors cursor-pointer disabled:opacity-60 ${
                        translateStyle === s.key
                          ? 'bg-[var(--cta-bg)] text-[var(--cta-ink)] border-[var(--cta-border)]'
                          : 'bg-[var(--plane-inset)] border-[var(--border-hairline)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                      }`}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>

                <label className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-sm bg-[var(--plane-inset)] border border-[var(--border-hairline)] cursor-pointer">
                  <span className="mono text-[9px] font-bold uppercase tracking-[0.16em] text-[var(--ink-secondary)]">
                    Echo Speech Already In Target Language
                  </span>
                  <input
                    type="checkbox"
                    disabled={isLive}
                    checked={echoTarget}
                    onChange={(e) => setEchoTarget(e.target.checked)}
                    className="accent-[var(--accent-amethyst)] cursor-pointer"
                  />
                </label>
              </div>
            )}
          </div>

          {/* Right Column: Live Transcripts, Tool Calls, or Split-Screen Interpreter */}
          <div className="lg:col-span-7 p-5 sm:p-7 flex flex-col justify-between min-h-[440px] bg-[var(--plane-elevated)]">
            {mode === 'voice-core' ? (
              <>
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3.5 mb-4 border-b border-[var(--border-hairline)]">
                  <span className="mono text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--accent-cyan)]">
                    Live Voice Transcript // Non-Blocking UI Tools
                  </span>
                  <span className="mono metric-tabular text-[9px] font-bold uppercase tracking-[0.18em] px-2.5 py-1 rounded-sm plane-inset text-[var(--ink-secondary)]">
                    5 Tools Armed
                  </span>
                </div>

                {/* Live Message Stream (Never scrollIntoView on mount; non-clipping empty state) */}
                <div
                  ref={logScrollRef}
                  className={`flex-grow space-y-3 mb-4 ${
                    logs.length > 0 ? 'overflow-y-auto max-h-[290px] pr-1' : ''
                  }`}
                >
                  {logs.length === 0 ? (
                    <div className="flex flex-col rounded-sm border border-dashed border-[var(--border-strong)] p-4 sm:p-6 plane-inset">
                      <p className="text-sm text-[var(--ink-secondary)] leading-relaxed mb-5">
                        Launch live audio or trigger a sample directive below to speak directly with
                        the <strong className="font-bold text-[var(--ink-primary)]">Sovereign Voice Core</strong>.
                        Spoken replies stream in real time while interface controls execute without
                        interrupting conversation flow.
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {QUICK_COMMANDS.map((cmd) => (
                          <button
                            key={cmd}
                            type="button"
                            onClick={() => handleSendText(cmd)}
                            className="px-3 py-1.5 rounded-sm border border-[var(--border-hairline)] bg-[var(--plane)] hover:border-[var(--border-accent)] hover:text-[var(--accent-amethyst)] mono text-[10px] font-semibold tracking-[0.06em] text-[var(--ink-secondary)] transition-colors cursor-pointer click-feedback"
                          >
                            &ldquo;{cmd}&rdquo;
                          </button>
                        ))}
                      </div>
                    </div>
                  ) : (
                    logs.map((entry) => (
                      <div
                        key={entry.id}
                        className={`p-3.5 rounded-sm border text-xs sm:text-sm leading-relaxed ${
                          entry.role === 'tool'
                            ? 'plane-inset border-l-2 border-l-[var(--accent-teal)] text-[var(--accent-teal)] mono text-[11px]'
                            : entry.role === 'assistant'
                            ? 'bg-[var(--plane)] border-[var(--border-accent)] border-l-2 border-l-[var(--accent-amethyst)] text-[var(--ink-primary)]'
                            : 'plane-inset border-[var(--border-hairline)] text-[var(--ink-secondary)]'
                        }`}
                      >
                        <div className="mono text-[9px] font-bold uppercase tracking-[0.18em] opacity-70 mb-1">
                          {entry.meta}
                        </div>
                        <div>{entry.text}</div>
                      </div>
                    ))
                  )}
                </div>

                {/* Text-to-Voice Fallback Input */}
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleSendText();
                  }}
                  className="flex gap-2.5 pt-3.5 border-t border-[var(--border-hairline)]"
                >
                  <input
                    type="text"
                    value={textDraft}
                    onChange={(e) => setTextDraft(e.target.value)}
                    placeholder="Type a voice directive or ask about live architecture..."
                    className="flex-grow bg-[var(--plane-inset)] border border-[var(--border-hairline)] rounded-sm px-4 py-2.5 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:outline-none focus:border-[var(--accent-amethyst)]"
                  />
                  <button
                    type="submit"
                    disabled={status === 'connecting' || !textDraft.trim()}
                    className="btn-inverse-primary px-5 sm:px-6 py-2.5 rounded-sm mono text-[10px] font-bold uppercase tracking-[0.2em] cursor-pointer disabled:opacity-40 click-feedback"
                  >
                    Speak
                  </button>
                </form>
              </>
            ) : (
              /* Split-Screen Simultaneous Interpreter */
              <div className="flex flex-col h-full">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3.5 mb-4 border-b border-[var(--border-hairline)]">
                  <span className="mono text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--accent-cyan)]">
                    Simultaneous Speech-to-Speech Interpreter
                  </span>
                  <span className="mono text-[9px] font-bold uppercase tracking-[0.18em] text-[var(--ink-muted)]">
                    AUTO-DETECT -&gt; {activeLangObj.label.toUpperCase()}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-grow mb-4">
                  <div className="rounded-sm plane-inset p-5 flex flex-col">
                    <span className="mono text-[9px] font-bold uppercase tracking-[0.18em] text-[var(--ink-muted)] mb-2.5">
                      Input Speech (Auto-Detect)
                    </span>
                    <p className="text-sm text-[var(--ink-secondary)] leading-relaxed flex-grow">
                      {translateSourceLog ||
                        'Press "Start Live Translate" and speak naturally in English or any of 70+ languages. Streaming begins continuously without turn-taking delays.'}
                    </p>
                  </div>

                  <div className="rounded-sm plane-inset border-l-2 border-l-[var(--accent-cyan)] p-5 flex flex-col">
                    <span className="mono text-[9px] font-bold uppercase tracking-[0.18em] text-[var(--accent-cyan)] mb-2.5">
                      Live Translation ({activeLangObj.label} / {activeLangObj.native})
                    </span>
                    <p className="text-sm text-[var(--ink-primary)] leading-relaxed font-medium flex-grow">
                      {translateOutputLog ||
                        `Translated ${activeLangObj.label} speech streams directly through your speakers at 24kHz alongside real-time captions here.`}
                    </p>
                  </div>
                </div>

                <div className="px-4 py-3 rounded-sm plane-inset flex flex-wrap items-center justify-between gap-2">
                  <span className="mono text-[9px] font-bold uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                    REAL-TIME INTERPRETATION // 24KHZ PCM STREAM // HEADPHONES RECOMMENDED
                  </span>
                  <span className="mono text-[9px] font-bold uppercase tracking-[0.16em] text-[var(--accent-teal)]">
                    LOW-LATENCY CONTINUOUS STREAM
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
