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
          'S-02 Darwin-Immune Verification & Telemetry',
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

  return (
    <section id="voice-core" className="section-shell relative">
      {/* Section Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
        <div className="max-w-2xl">
          <div className="eyebrow-mono mb-5">
            <span>03 // INTERACTIVE VOICE INTERFACE</span>
          </div>
          <h2 className="font-editorial text-[clamp(36px,4.8vw,58px)] leading-[1.06] tracking-[-0.02em] text-[#0B0D16] dark:text-[#F5F7FA] mb-3">
            Direct the architecture{' '}
            <span className="italic text-[#7B2CFF] dark:text-[#D8B4FE]">by voice.</span>
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-[#475569] dark:text-[#94A3B8]">
            Sovereign operators steer live surfaces without losing context: issue spoken commands to
            inspect protocol telemetry, switch themes, or interpret across 70+ languages with
            non-blocking execution.
          </p>
        </div>

        <div className="surface-inset rounded-xl px-4 py-3 border border-[#0B0D16]/10 dark:border-white/[0.085] mono metric-tabular text-[10px] tracking-[0.15em] uppercase text-[#475569] dark:text-[#94A3B8] lg:text-right leading-relaxed shrink-0">
          <div>RESPONSE: SUB-400MS AUDIO STREAM</div>
          <div className="text-[#0284C7] dark:text-[#38BDF8]">
            TRANSLATE: 70+ LANGUAGES · EPHEMERAL SESSION
          </div>
        </div>
      </div>

      {/* Main Architectural Obsidian Hardware Deck */}
      <div className="specular-card rounded-2xl overflow-hidden">
        {/* Top Instrument HUD */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 sm:px-6 py-3.5 border-b border-[#0B0D16]/10 dark:border-white/[0.085] bg-[#F8F9FC]/90 dark:bg-[#080912]/90">
          <div className="flex flex-wrap items-center gap-2.5">
            <span
              className={`w-2 h-2 rounded-full ${
                isLive
                  ? 'bg-[#10B981] shadow-[0_0_10px_rgba(16,185,129,0.75)] animate-pulse'
                  : status === 'connecting'
                  ? 'bg-[#38BDF8] animate-ping'
                  : status === 'error'
                  ? 'bg-[#F43F5E]'
                  : 'bg-[#94A3B8]/60 dark:bg-white/30'
              }`}
              aria-hidden="true"
            />
            <span className="mono metric-tabular text-[10px] font-semibold uppercase tracking-[0.2em] text-[#0B0D16] dark:text-[#F5F7FA]">
              {isLive
                ? mode === 'voice-core'
                  ? 'VOICE CORE // LIVE'
                  : `LIVE TRANSLATE // -> ${activeLangObj.label.toUpperCase()}`
                : status === 'connecting'
                ? 'PROVISIONING SESSION...'
                : 'VOICE CORE // STANDBY'}
            </span>
            {ttfaMs !== null && (
              <span className="mono metric-tabular text-[9px] font-semibold tracking-[0.16em] uppercase px-2 py-0.5 rounded-md bg-[#10B981]/12 border border-[#10B981]/35 text-[#059669] dark:text-[#10B981]">
                TTFA {ttfaMs}ms
              </span>
            )}
            {isLive && interactionStatus === 'IN_PROGRESS' && (
              <span className="mono text-[9px] font-semibold tracking-[0.16em] uppercase px-2 py-0.5 rounded-md bg-[#A855F7]/15 border border-[#A855F7]/40 text-[#7B2CFF] dark:text-[#D8B4FE]">
                PROCESSING
              </span>
            )}
          </div>

          {/* 2-Mode Toggle */}
          <div className="inline-flex items-center rounded-lg border border-[#0B0D16]/10 dark:border-white/[0.1] bg-[#EEF1F7] dark:bg-[#05060C] p-1">
            <button
              type="button"
              onClick={() => handleModeSwitch('voice-core')}
              className={`mono text-[10px] font-semibold uppercase tracking-[0.16em] px-3.5 py-1.5 rounded-md transition-all cursor-pointer ${
                mode === 'voice-core'
                  ? 'bg-[#7B2CFF] dark:bg-[#A855F7] text-white shadow-[0_2px_12px_rgba(168,85,247,0.35)]'
                  : 'text-[#475569] dark:text-[#94A3B8] hover:text-[#0B0D16] dark:hover:text-[#F5F7FA]'
              }`}
            >
              Voice Core
            </button>
            <button
              type="button"
              onClick={() => handleModeSwitch('live-translate')}
              className={`mono text-[10px] font-semibold uppercase tracking-[0.16em] px-3.5 py-1.5 rounded-md transition-all cursor-pointer ${
                mode === 'live-translate'
                  ? 'bg-[#0284C7] dark:bg-[#38BDF8] text-white dark:text-[#050508] shadow-[0_2px_12px_rgba(56,189,248,0.3)]'
                  : 'text-[#475569] dark:text-[#94A3B8] hover:text-[#0B0D16] dark:hover:text-[#F5F7FA]'
              }`}
            >
              Live Translate (70+)
            </button>
          </div>
        </div>

        {/* Workspace Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[#0B0D16]/10 dark:divide-white/[0.085]">
          {/* Left Column: Sculpted Acoustic Chamber & Hardware Controls */}
          <div className="lg:col-span-5 p-5 sm:p-7 flex flex-col justify-between gap-6 bg-[#F8F9FC]/60 dark:bg-[#080912]/70">
            {/* Dark Obsidian Acoustic Orb Chamber */}
            <div className="rounded-xl border border-[#0B0D16]/12 dark:border-white/[0.09] bg-[#06070F] p-6 flex flex-col items-center justify-center relative overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'radial-gradient(circle at 50% 35%, rgba(168, 85, 247, 0.16), rgba(56, 189, 248, 0.05) 52%, transparent 74%)',
                }}
              />

              <div
                className="relative z-10 w-24 h-24 rounded-full border border-white/15 bg-[#050508] flex items-center justify-center transition-transform duration-100"
                style={{
                  transform: `scale(${1 + combinedEnergy * 0.12})`,
                  boxShadow: isLive
                    ? `0 0 ${24 + combinedEnergy * 34}px ${
                        audioLevels.output > audioLevels.input
                          ? 'rgba(168, 85, 247, 0.48)'
                          : 'rgba(56, 189, 248, 0.42)'
                      }`
                    : '0 0 24px rgba(168, 85, 247, 0.16)',
                }}
              >
                <div className="absolute inset-1.5 rounded-full border border-dashed border-[#38BDF8]/35 ui-ring" />
                <img
                  src="/black-amethyst/crest.webp"
                  alt="Metaventions Sovereign Voice Core"
                  className="w-14 h-14 rounded-full object-cover border border-white/20"
                />
              </div>

              {/* 16-Bar Precision Audio Spectrum */}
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
                      className="w-1.5 rounded-full transition-all duration-75"
                      style={{
                        height: `${barHeight}%`,
                        background:
                          idx % 2 === 0
                            ? 'linear-gradient(to top, #7B2CFF, #D8B4FE)'
                            : 'linear-gradient(to top, #0284C7, #38BDF8)',
                        opacity: isLive ? 0.92 : 0.35,
                      }}
                    />
                  );
                })}
              </div>

              {/* Primary Session Controls */}
              <div className="relative z-10 flex flex-wrap items-center justify-center gap-2.5 mt-5 w-full">
                {!isLive ? (
                  <button
                    type="button"
                    disabled={status === 'connecting'}
                    onClick={() => startSession(true)}
                    className="btn-primary-amethyst w-full py-3.5 px-5 rounded-lg mono text-[10px] font-semibold uppercase tracking-[0.2em] cursor-pointer click-feedback disabled:opacity-50"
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
                      className={`flex-1 py-2.5 px-3 rounded-lg border mono text-[10px] font-semibold uppercase tracking-[0.16em] transition-all cursor-pointer click-feedback ${
                        isMuted
                          ? 'bg-[#F43F5E]/15 border-[#F43F5E]/70 text-[#FDA4AF]'
                          : 'bg-white/[0.05] border-white/15 text-[#F5F7FA] hover:border-[#38BDF8]/70'
                      }`}
                    >
                      {isMuted ? 'Unmute Mic' : 'Mute Mic'}
                    </button>
                    <button
                      type="button"
                      onClick={() => sessionRef.current?.clearPlaybackQueue()}
                      className="py-2.5 px-3.5 rounded-lg border border-white/15 bg-white/[0.05] hover:border-[#A855F7]/70 mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#E2E8F0] transition-colors cursor-pointer click-feedback"
                    >
                      Barge-In
                    </button>
                    <button
                      type="button"
                      onClick={stopSession}
                      className="py-2.5 px-4 rounded-lg bg-[#F43F5E] text-white mono text-[10px] font-semibold uppercase tracking-[0.16em] hover:bg-[#E11D48] transition-colors cursor-pointer click-feedback"
                    >
                      End
                    </button>
                  </>
                )}
              </div>

              {statusNote && (
                <p
                  className={`relative z-10 mt-3.5 mono text-[10px] tracking-[0.1em] text-center leading-relaxed ${
                    status === 'error' ? 'text-[#FDA4AF]' : 'text-[#38BDF8]'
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
                  <span className="block mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#64748B] dark:text-[#94A3B8] mb-2.5">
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
                        className={`p-3 rounded-lg border text-left transition-all cursor-pointer disabled:opacity-60 ${
                          thinkingLevel === opt.key
                            ? 'bg-[#7B2CFF]/10 dark:bg-[#A855F7]/15 border-[#7B2CFF]/60 dark:border-[#A855F7]/65 text-[#0B0D16] dark:text-[#F5F7FA]'
                            : 'bg-white dark:bg-[#0B0D16] border-[#0B0D16]/10 dark:border-white/[0.085] text-[#475569] dark:text-[#94A3B8] hover:border-[#7B2CFF]/35 dark:hover:border-white/20'
                        }`}
                      >
                        <div className="mono text-[10px] font-semibold uppercase tracking-[0.14em]">
                          {opt.title}
                        </div>
                        <div className="mono text-[9px] text-[#0284C7] dark:text-[#38BDF8] mt-1">
                          {opt.sub}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="block mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#64748B] dark:text-[#94A3B8] mb-2.5">
                    Voice Persona
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {VOICE_PROFILES.map((v) => (
                      <button
                        key={v.id}
                        type="button"
                        disabled={isLive}
                        onClick={() => setVoiceName(v.id)}
                        className={`px-3 py-1.5 rounded-md border mono text-[10px] font-semibold uppercase tracking-[0.16em] transition-all cursor-pointer disabled:opacity-60 ${
                          voiceName === v.id
                            ? 'bg-[#0B0D16] dark:bg-[#F5F7FA] text-white dark:text-[#050508] border-[#0B0D16] dark:border-[#F5F7FA]'
                            : 'bg-white dark:bg-[#0B0D16] border-[#0B0D16]/12 dark:border-white/[0.1] text-[#475569] dark:text-[#CBD5E1] hover:border-[#7B2CFF]/40 dark:hover:border-[#A855F7]/45'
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
                    <span className="mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#64748B] dark:text-[#94A3B8]">
                      Target Language (70+)
                    </span>
                    <span className="mono text-[10px] font-semibold text-[#0284C7] dark:text-[#38BDF8]">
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
                        className={`px-2.5 py-1.5 rounded-md border text-left transition-all cursor-pointer disabled:opacity-60 ${
                          targetLang === lang.code
                            ? 'bg-[#0284C7]/12 dark:bg-[#38BDF8]/15 border-[#0284C7]/60 dark:border-[#38BDF8]/65 text-[#0B0D16] dark:text-[#F5F7FA]'
                            : 'bg-white dark:bg-[#0B0D16] border-[#0B0D16]/10 dark:border-white/[0.085] text-[#475569] dark:text-[#94A3B8] hover:border-[#0284C7]/40 dark:hover:border-white/20'
                        }`}
                      >
                        <div className="mono text-[9px] font-semibold uppercase truncate">
                          {lang.label}
                        </div>
                        <div className="text-[10px] opacity-70 truncate">{lang.native}</div>
                      </button>
                    ))}
                  </div>

                  <select
                    aria-label="All 70+ Target Languages"
                    disabled={isLive}
                    value={targetLang}
                    onChange={(e) => setTargetLang(e.target.value)}
                    className="w-full bg-white dark:bg-[#05060C] border border-[#0B0D16]/12 dark:border-white/[0.12] rounded-lg px-3 py-2 mono text-[11px] text-[#0B0D16] dark:text-[#F5F7FA] focus:outline-none focus:border-[#0284C7] dark:focus:border-[#38BDF8] disabled:opacity-60"
                  >
                    {TRANSLATE_LANGUAGES.map((lang) => (
                      <option
                        key={lang.code}
                        value={lang.code}
                        className="bg-white dark:bg-[#0B0D16] text-[#0B0D16] dark:text-[#F5F7FA]"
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
                      className={`py-2 px-2 rounded-md border mono text-[9px] font-semibold uppercase tracking-[0.14em] transition-all cursor-pointer disabled:opacity-60 ${
                        translateStyle === s.key
                          ? 'bg-[#7B2CFF]/12 dark:bg-[#A855F7]/20 border-[#7B2CFF]/60 dark:border-[#A855F7]/65 text-[#0B0D16] dark:text-[#F5F7FA]'
                          : 'bg-white dark:bg-[#0B0D16] border-[#0B0D16]/10 dark:border-white/[0.085] text-[#475569] dark:text-[#94A3B8] hover:text-[#0B0D16] dark:hover:text-[#F5F7FA]'
                      }`}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>

                <label className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-lg bg-white dark:bg-[#0B0D16] border border-[#0B0D16]/10 dark:border-white/[0.085] cursor-pointer">
                  <span className="mono text-[9px] font-semibold uppercase tracking-[0.16em] text-[#334155] dark:text-[#CBD5E1]">
                    Echo Speech Already In Target Language
                  </span>
                  <input
                    type="checkbox"
                    disabled={isLive}
                    checked={echoTarget}
                    onChange={(e) => setEchoTarget(e.target.checked)}
                    className="accent-[#7B2CFF] dark:accent-[#38BDF8] cursor-pointer"
                  />
                </label>
              </div>
            )}
          </div>

          {/* Right Column: Live Transcripts, Tool Calls, or Split-Screen Interpreter */}
          <div className="lg:col-span-7 p-5 sm:p-7 flex flex-col justify-between min-h-[440px] bg-white/75 dark:bg-[#0B0D16]/85">
            {mode === 'voice-core' ? (
              <>
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3.5 mb-4 border-b border-[#0B0D16]/10 dark:border-white/[0.085]">
                  <span className="mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#0284C7] dark:text-[#38BDF8]">
                    Live Voice Transcript // Non-Blocking UI Tools
                  </span>
                  <span className="mono metric-tabular text-[9px] font-semibold uppercase tracking-[0.18em] px-2.5 py-1 rounded-md surface-inset text-[#475569] dark:text-[#94A3B8] border border-[#0B0D16]/10 dark:border-white/[0.08]">
                    5 Tools Armed
                  </span>
                </div>

                {/* Live Message Stream */}
                <div
                  ref={logScrollRef}
                  className={`flex-grow space-y-3 mb-4 ${
                    logs.length > 0 ? 'overflow-y-auto max-h-[290px] pr-1' : ''
                  }`}
                >
                  {logs.length === 0 ? (
                    <div className="flex flex-col rounded-xl border border-dashed border-[#0B0D16]/15 dark:border-white/[0.12] p-4 sm:p-6 surface-inset">
                      <p className="text-sm text-[#334155] dark:text-[#CBD5E1] leading-relaxed mb-5">
                        Launch live audio or trigger a sample directive below to speak directly with
                        the <strong className="font-semibold text-[#0B0D16] dark:text-[#F5F7FA]">Sovereign Voice Core</strong>.
                        Spoken replies stream in real time while interface controls execute without
                        interrupting conversation flow.
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {QUICK_COMMANDS.map((cmd) => (
                          <button
                            key={cmd}
                            type="button"
                            onClick={() => handleSendText(cmd)}
                            className="px-3 py-1.5 rounded-md border border-[#0B0D16]/12 dark:border-white/[0.12] bg-white dark:bg-[#0B0D16] hover:border-[#7B2CFF]/60 dark:hover:border-[#A855F7]/70 hover:text-[#7B2CFF] dark:hover:text-[#D8B4FE] mono text-[10px] font-medium tracking-[0.06em] text-[#334155] dark:text-[#CBD5E1] transition-all cursor-pointer click-feedback"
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
                        className={`p-3.5 rounded-lg border text-xs sm:text-sm leading-relaxed ${
                          entry.role === 'tool'
                            ? 'bg-[#10B981]/10 border-[#10B981]/30 text-[#059669] dark:text-[#10B981] mono text-[11px]'
                            : entry.role === 'assistant'
                            ? 'bg-[#7B2CFF]/8 dark:bg-[#A855F7]/12 border-[#7B2CFF]/25 dark:border-[#A855F7]/30 text-[#0B0D16] dark:text-[#F5F7FA]'
                            : 'surface-inset border-[#0B0D16]/10 dark:border-white/[0.085] text-[#334155] dark:text-[#CBD5E1]'
                        }`}
                      >
                        <div className="mono text-[9px] font-semibold uppercase tracking-[0.18em] opacity-65 mb-1">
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
                  className="flex gap-2.5 pt-3.5 border-t border-[#0B0D16]/10 dark:border-white/[0.085]"
                >
                  <input
                    type="text"
                    value={textDraft}
                    onChange={(e) => setTextDraft(e.target.value)}
                    placeholder="Type a voice directive or ask about live architecture..."
                    className="flex-grow bg-[#F8F9FC] dark:bg-[#05060C] border border-[#0B0D16]/12 dark:border-white/[0.12] rounded-lg px-4 py-2.5 text-sm text-[#0B0D16] dark:text-[#F5F7FA] placeholder:text-[#64748B] dark:placeholder:text-[#64748B] focus:outline-none focus:border-[#7B2CFF] dark:focus:border-[#A855F7]"
                  />
                  <button
                    type="submit"
                    disabled={status === 'connecting' || !textDraft.trim()}
                    className="btn-primary-amethyst px-5 sm:px-6 py-2.5 rounded-lg mono text-[10px] font-semibold uppercase tracking-[0.2em] cursor-pointer disabled:opacity-40 click-feedback"
                  >
                    Speak
                  </button>
                </form>
              </>
            ) : (
              /* Split-Screen Simultaneous Interpreter */
              <div className="flex flex-col h-full">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3.5 mb-4 border-b border-[#0B0D16]/10 dark:border-white/[0.085]">
                  <span className="mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#0284C7] dark:text-[#38BDF8]">
                    Simultaneous Speech-to-Speech Interpreter
                  </span>
                  <span className="mono text-[9px] font-semibold uppercase tracking-[0.18em] text-[#64748B] dark:text-[#94A3B8]">
                    AUTO-DETECT -&gt; {activeLangObj.label.toUpperCase()}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-grow mb-4">
                  <div className="rounded-xl border border-[#0B0D16]/10 dark:border-white/[0.085] surface-inset p-5 flex flex-col">
                    <span className="mono text-[9px] font-semibold uppercase tracking-[0.18em] text-[#64748B] dark:text-[#94A3B8] mb-2.5">
                      Input Speech (Auto-Detect)
                    </span>
                    <p className="text-sm text-[#334155] dark:text-[#CBD5E1] leading-relaxed flex-grow">
                      {translateSourceLog ||
                        'Press "Start Live Translate" and speak naturally in English or any of 70+ languages. Streaming begins continuously without turn-taking delays.'}
                    </p>
                  </div>

                  <div className="rounded-xl border border-[#0284C7]/25 dark:border-[#38BDF8]/30 bg-[#0284C7]/[0.05] dark:bg-[#38BDF8]/[0.06] p-5 flex flex-col">
                    <span className="mono text-[9px] font-semibold uppercase tracking-[0.18em] text-[#0284C7] dark:text-[#38BDF8] mb-2.5">
                      Live Translation ({activeLangObj.label} / {activeLangObj.native})
                    </span>
                    <p className="text-sm text-[#0B0D16] dark:text-[#F5F7FA] leading-relaxed font-medium flex-grow">
                      {translateOutputLog ||
                        `Translated ${activeLangObj.label} speech streams directly through your speakers at 24kHz alongside real-time captions here.`}
                    </p>
                  </div>
                </div>

                <div className="px-4 py-3 rounded-xl surface-inset border border-[#0B0D16]/10 dark:border-white/[0.085] flex flex-wrap items-center justify-between gap-2">
                  <span className="mono text-[9px] font-semibold uppercase tracking-[0.16em] text-[#475569] dark:text-[#94A3B8]">
                    REAL-TIME INTERPRETATION // 24KHZ PCM STREAM // HEADPHONES RECOMMENDED
                  </span>
                  <span className="mono text-[9px] font-semibold uppercase tracking-[0.16em] text-[#059669] dark:text-[#10B981]">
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
