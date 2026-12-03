export type LiveMode = 'voice-core' | 'live-translate';
export type ThinkingLevel = 'MINIMAL' | 'HIGH';
export type VoiceName = 'Charon' | 'Puck' | 'Kore' | 'Fenrir' | 'Aoede';
export type TranslateStyle = 'natural' | 'executive' | 'technical';

export interface LanguageOption {
  code: string;
  label: string;
  native: string;
  featured?: boolean;
}

export const TRANSLATE_LANGUAGES: LanguageOption[] = [
  { code: 'hi', label: 'Hindi', native: 'हिन्दी', featured: true },
  { code: 'es', label: 'Spanish', native: 'Español', featured: true },
  { code: 'fr', label: 'French', native: 'Français', featured: true },
  { code: 'ja', label: 'Japanese', native: '日本語', featured: true },
  { code: 'zh', label: 'Mandarin Chinese', native: '中文', featured: true },
  { code: 'ar', label: 'Arabic', native: 'العربية', featured: true },
  { code: 'pt', label: 'Portuguese', native: 'Português', featured: true },
  { code: 'de', label: 'German', native: 'Deutsch', featured: true },
  { code: 'ko', label: 'Korean', native: '한국어', featured: true },
  { code: 'it', label: 'Italian', native: 'Italiano', featured: true },
  { code: 'en', label: 'English', native: 'English', featured: true },
  { code: 'pl', label: 'Polish', native: 'Polski', featured: true },
  { code: 'af', label: 'Afrikaans', native: 'Afrikaans' },
  { code: 'sq', label: 'Albanian', native: 'Shqip' },
  { code: 'am', label: 'Amharic', native: 'አማርኛ' },
  { code: 'hy', label: 'Armenian', native: 'Հայերեն' },
  { code: 'az', label: 'Azerbaijani', native: 'Azərbaycan' },
  { code: 'eu', label: 'Basque', native: 'Euskara' },
  { code: 'bn', label: 'Bengali', native: 'বাংলা' },
  { code: 'bs', label: 'Bosnian', native: 'Bosanski' },
  { code: 'bg', label: 'Bulgarian', native: 'Български' },
  { code: 'my', label: 'Burmese', native: 'မြန်မာ' },
  { code: 'ca', label: 'Catalan', native: 'Català' },
  { code: 'hr', label: 'Croatian', native: 'Hrvatski' },
  { code: 'cs', label: 'Czech', native: 'Čeština' },
  { code: 'da', label: 'Danish', native: 'Dansk' },
  { code: 'nl', label: 'Dutch', native: 'Nederlands' },
  { code: 'et', label: 'Estonian', native: 'Eesti' },
  { code: 'fil', label: 'Filipino', native: 'Filipino' },
  { code: 'fi', label: 'Finnish', native: 'Suomi' },
  { code: 'gl', label: 'Galician', native: 'Galego' },
  { code: 'ka', label: 'Georgian', native: 'ქართული' },
  { code: 'el', label: 'Greek', native: 'Ελληνικά' },
  { code: 'gu', label: 'Gujarati', native: 'ગુજરાતી' },
  { code: 'he', label: 'Hebrew', native: 'עברית' },
  { code: 'hu', label: 'Hungarian', native: 'Magyar' },
  { code: 'is', label: 'Icelandic', native: 'Íslenska' },
  { code: 'id', label: 'Indonesian', native: 'Bahasa Indonesia' },
  { code: 'kn', label: 'Kannada', native: 'ಕನ್ನಡ' },
  { code: 'kk', label: 'Kazakh', native: 'Қазақша' },
  { code: 'km', label: 'Khmer', native: 'ខ្មែរ' },
  { code: 'lo', label: 'Lao', native: 'ລາວ' },
  { code: 'lv', label: 'Latvian', native: 'Latviešu' },
  { code: 'lt', label: 'Lithuanian', native: 'Lietuvių' },
  { code: 'mk', label: 'Macedonian', native: 'Македонски' },
  { code: 'ms', label: 'Malay', native: 'Bahasa Melayu' },
  { code: 'ml', label: 'Malayalam', native: 'മലയാളം' },
  { code: 'mr', label: 'Marathi', native: 'मराठी' },
  { code: 'mn', label: 'Mongolian', native: 'Монгол' },
  { code: 'ne', label: 'Nepali', native: 'नेपाली' },
  { code: 'no', label: 'Norwegian', native: 'Norsk' },
  { code: 'fa', label: 'Persian', native: 'فارسی' },
  { code: 'pa', label: 'Punjabi', native: 'ਪੰਜਾਬੀ' },
  { code: 'ro', label: 'Romanian', native: 'Română' },
  { code: 'ru', label: 'Russian', native: 'Русский' },
  { code: 'sr', label: 'Serbian', native: 'Српски' },
  { code: 'si', label: 'Sinhala', native: 'සිංහල' },
  { code: 'sk', label: 'Slovak', native: 'Slovenčina' },
  { code: 'sl', label: 'Slovenian', native: 'Slovenščina' },
  { code: 'sw', label: 'Swahili', native: 'Kiswahili' },
  { code: 'sv', label: 'Swedish', native: 'Svenska' },
  { code: 'ta', label: 'Tamil', native: 'தமிழ்' },
  { code: 'te', label: 'Telugu', native: 'తెలుగు' },
  { code: 'th', label: 'Thai', native: 'ไทย' },
  { code: 'tr', label: 'Turkish', native: 'Türkçe' },
  { code: 'uk', label: 'Ukrainian', native: 'Українська' },
  { code: 'ur', label: 'Urdu', native: 'اردو' },
  { code: 'uz', label: 'Uzbek', native: 'Oʻzbekcha' },
  { code: 'vi', label: 'Vietnamese', native: 'Tiếng Việt' },
  { code: 'zu', label: 'Zulu', native: 'isiZulu' },
];

export interface LiveToolCall {
  id: string;
  name: string;
  args: Record<string, unknown>;
}

export interface LiveSessionCallbacks {
  onStatus: (status: 'connecting' | 'live' | 'closed' | 'error', detail?: string) => void;
  onInputTranscript: (text: string) => void;
  onOutputTranscript: (text: string) => void;
  onAudioLevels: (levels: { input: number; output: number }) => void;
  onTtfaMs: (ms: number) => void;
  onInteractionStatus: (status: 'IDLE' | 'IN_PROGRESS') => void;
  onTurnComplete: () => void;
  onToolCall: (call: LiveToolCall) => Record<string, unknown>;
}

export interface LiveConnectOptions {
  mode: LiveMode;
  thinkingLevel?: ThinkingLevel;
  voiceName?: VoiceName;
  targetLanguageCode?: string;
  echoTargetLanguage?: boolean;
  translateStyle?: TranslateStyle;
  enableMic?: boolean;
}

const WORKLET_SOURCE = `
class Pcm16CaptureProcessor extends AudioWorkletProcessor {
  constructor() {
    super();
    this._buffer = [];
    this._targetRate = 16000;
  }
  process(inputs) {
    const input = inputs[0]?.[0];
    if (!input || input.length === 0) return true;

    const ratio = sampleRate / this._targetRate;
    let rmsSum = 0;
    for (let i = 0; i < input.length; i++) {
      rmsSum += input[i] * input[i];
    }
    const rms = Math.sqrt(rmsSum / input.length);

    if (ratio <= 1.001) {
      for (let i = 0; i < input.length; i++) {
        this._buffer.push(input[i]);
      }
    } else {
      for (let pos = 0; pos < input.length; pos += ratio) {
        const idx = Math.floor(pos);
        this._buffer.push(input[idx]);
      }
    }

    if (this._buffer.length >= 1600) {
      const slice = this._buffer.splice(0, 1600);
      const pcm = new Int16Array(slice.length);
      for (let i = 0; i < slice.length; i++) {
        const s = Math.max(-1, Math.min(1, slice[i]));
        pcm[i] = s < 0 ? s * 0x8000 : s * 0x7fff;
      }
      this.port.postMessage({ pcm: pcm.buffer, rms }, [pcm.buffer]);
    }
    return true;
  }
}
registerProcessor('pcm16-capture-processor', Pcm16CaptureProcessor);
`;

function arrayBufferToBase64(buf: ArrayBuffer): string {
  const bytes = new Uint8Array(buf);
  let binary = '';
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
  }
  return btoa(binary);
}

function base64ToInt16(b64: string): Int16Array {
  const binary = atob(b64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new Int16Array(bytes.buffer);
}

export class GeminiLiveSession {
  private ws: WebSocket | null = null;
  private playbackCtx: AudioContext | null = null;
  private captureCtx: AudioContext | null = null;
  private micStream: MediaStream | null = null;
  private workletNode: AudioWorkletNode | null = null;
  private workletUrl: string | null = null;
  private activeSources: Set<AudioBufferSourceNode> = new Set();
  private nextPlayTime = 0;
  private micMuted = false;
  private lastInputTs = 0;
  private awaitingFirstAudio = false;
  private inputLevel = 0;
  private outputLevel = 0;
  private levelTimer: number | null = null;
  private callbacks: LiveSessionCallbacks;

  constructor(callbacks: LiveSessionCallbacks) {
    this.callbacks = callbacks;
  }

  async connect(options: LiveConnectOptions): Promise<void> {
    this.disconnect();
    this.callbacks.onStatus('connecting', 'Minting single-use Gemini 4 Live ephemeral token...');

    const tokenRes = await fetch('/api/live-token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        mode: options.mode,
        thinkingLevel: options.thinkingLevel,
        voiceName: options.voiceName,
        targetLanguageCode: options.targetLanguageCode,
        echoTargetLanguage: options.echoTargetLanguage,
        translateStyle: options.translateStyle,
      }),
    });

    const tokenJson = (await tokenRes.json().catch(() => ({}))) as {
      token?: string;
      model?: string;
      error?: string;
    };

    if (!tokenRes.ok || !tokenJson.token || !tokenJson.model) {
      const msg = tokenJson.error || `Token request failed (${tokenRes.status}).`;
      this.callbacks.onStatus('error', msg);
      throw new Error(msg);
    }

    this.playbackCtx = new AudioContext({ sampleRate: 24000 });
    await this.playbackCtx.resume().catch(() => {});
    this.nextPlayTime = this.playbackCtx.currentTime;

    const wsUrl = `wss://generativelanguage.googleapis.com/ws/google.ai.generativelanguage.v1beta.GenerativeService.BidiGenerateContentConstrained?access_token=${encodeURIComponent(
      tokenJson.token
    )}`;

    await new Promise<void>((resolve, reject) => {
      const ws = new WebSocket(wsUrl);
      this.ws = ws;
      let settled = false;

      const timeout = window.setTimeout(() => {
        if (!settled) {
          settled = true;
          ws.close();
          reject(new Error('Gemini 4 Live WebSocket setup timed out.'));
        }
      }, 10000);

      ws.onopen = () => {
        ws.send(JSON.stringify({ setup: { model: tokenJson.model } }));
      };

      ws.onmessage = async (ev) => {
        const raw = typeof ev.data === 'string' ? ev.data : await (ev.data as Blob).text();
        let msg: Record<string, any>;
        try {
          msg = JSON.parse(raw);
        } catch {
          return;
        }

        if (msg.setupComplete && !settled) {
          settled = true;
          window.clearTimeout(timeout);
          this.startLevelLoop();
          if (options.enableMic !== false) {
            try {
              await this.startMicCapture();
            } catch (micErr) {
              this.callbacks.onStatus(
                'live',
                `Connected without microphone (${micErr instanceof Error ? micErr.message : 'mic denied'}). Text input active.`
              );
              resolve();
              return;
            }
          }
          this.callbacks.onStatus('live');
          resolve();
          return;
        }

        this.handleServerMessage(msg);
      };

      ws.onerror = () => {
        if (!settled) {
          settled = true;
          window.clearTimeout(timeout);
          reject(new Error('WebSocket connection error.'));
        } else {
          this.callbacks.onStatus('error', 'Live stream connection interrupted.');
        }
      };

      ws.onclose = (ev) => {
        window.clearTimeout(timeout);
        if (!settled) {
          settled = true;
          reject(new Error(ev.reason || `Connection closed (${ev.code}).`));
        } else {
          this.cleanupAudioOnly();
          this.callbacks.onStatus('closed', ev.reason || undefined);
        }
      };
    });
  }

  private handleServerMessage(msg: Record<string, any>) {
    if (msg.interactionStatus === 'IN_PROGRESS' || msg.interactionStatus === 'IDLE') {
      this.callbacks.onInteractionStatus(msg.interactionStatus);
    }

    if (msg.toolCall?.functionCalls && Array.isArray(msg.toolCall.functionCalls)) {
      const responses = msg.toolCall.functionCalls.map((fc: any) => {
        const result = this.callbacks.onToolCall({
          id: String(fc.id || ''),
          name: String(fc.name || ''),
          args: (fc.args && typeof fc.args === 'object' ? fc.args : {}) as Record<string, unknown>,
        });
        return {
          id: fc.id,
          name: fc.name,
          response: result,
        };
      });
      if (this.ws && this.ws.readyState === WebSocket.OPEN) {
        this.ws.send(JSON.stringify({ toolResponse: { functionResponses: responses } }));
      }
    }

    const sc = msg.serverContent;
    if (!sc) return;

    if (sc.interrupted) {
      this.clearPlaybackQueue();
    }

    if (sc.inputTranscription?.text) {
      this.callbacks.onInputTranscript(sc.inputTranscription.text);
    }

    if (sc.outputTranscription?.text) {
      this.callbacks.onOutputTranscript(sc.outputTranscription.text);
    }

    if (sc.modelTurn?.parts && Array.isArray(sc.modelTurn.parts)) {
      for (const part of sc.modelTurn.parts) {
        if (part.inlineData?.data) {
          if (this.awaitingFirstAudio && this.lastInputTs > 0) {
            const elapsed = Math.max(1, Math.round(performance.now() - this.lastInputTs));
            this.callbacks.onTtfaMs(elapsed);
            this.awaitingFirstAudio = false;
          }
          this.enqueuePcm24k(part.inlineData.data);
        }
      }
    }

    if (sc.turnComplete) {
      this.callbacks.onTurnComplete();
    }
  }

  private async startMicCapture(): Promise<void> {
    if (!navigator.mediaDevices?.getUserMedia) {
      throw new Error('Browser audio capture unavailable');
    }
    this.micStream = await navigator.mediaDevices.getUserMedia({
      audio: {
        channelCount: 1,
        echoCancellation: true,
        noiseSuppression: true,
        autoGainControl: true,
      },
    });

    this.captureCtx = new AudioContext();
    await this.captureCtx.resume().catch(() => {});
    const source = this.captureCtx.createMediaStreamSource(this.micStream);

    if (this.captureCtx.audioWorklet) {
      const blob = new Blob([WORKLET_SOURCE], { type: 'application/javascript' });
      this.workletUrl = URL.createObjectURL(blob);
      await this.captureCtx.audioWorklet.addModule(this.workletUrl);
      this.workletNode = new AudioWorkletNode(this.captureCtx, 'pcm16-capture-processor');
      this.workletNode.port.onmessage = (ev) => {
        if (this.micMuted || !this.ws || this.ws.readyState !== WebSocket.OPEN) {
          this.inputLevel = 0;
          return;
        }
        const { pcm, rms } = ev.data as { pcm: ArrayBuffer; rms: number };
        this.inputLevel = Math.min(1, rms * 5.5);
        if (rms > 0.02) {
          this.lastInputTs = performance.now();
          this.awaitingFirstAudio = true;
        }
        this.ws.send(
          JSON.stringify({
            realtimeInput: {
              audio: {
                mimeType: 'audio/pcm;rate=16000',
                data: arrayBufferToBase64(pcm),
              },
            },
          })
        );
      };
      const silentSink = this.captureCtx.createGain();
      silentSink.gain.value = 0;
      source.connect(this.workletNode);
      this.workletNode.connect(silentSink);
      silentSink.connect(this.captureCtx.destination);
    }
  }

  private enqueuePcm24k(base64Data: string) {
    if (!this.playbackCtx) return;
    if (this.playbackCtx.state === 'suspended') {
      this.playbackCtx.resume().catch(() => {});
    }

    const int16 = base64ToInt16(base64Data);
    if (int16.length === 0) return;

    const float32 = new Float32Array(int16.length);
    let rmsSum = 0;
    for (let i = 0; i < int16.length; i++) {
      const sample = int16[i] / 32768;
      float32[i] = sample;
      rmsSum += sample * sample;
    }
    this.outputLevel = Math.min(1, Math.sqrt(rmsSum / int16.length) * 4.5);

    const buffer = this.playbackCtx.createBuffer(1, float32.length, 24000);
    buffer.getChannelData(0).set(float32);

    const src = this.playbackCtx.createBufferSource();
    src.buffer = buffer;
    src.connect(this.playbackCtx.destination);

    const now = this.playbackCtx.currentTime;
    const startAt = Math.max(now + 0.01, this.nextPlayTime);
    src.start(startAt);
    this.nextPlayTime = startAt + buffer.duration;

    this.activeSources.add(src);
    src.onended = () => {
      this.activeSources.delete(src);
      if (this.activeSources.size === 0) {
        this.outputLevel = 0;
      }
    };
  }

  clearPlaybackQueue() {
    for (const src of this.activeSources) {
      try {
        src.stop();
      } catch {}
    }
    this.activeSources.clear();
    if (this.playbackCtx) {
      this.nextPlayTime = this.playbackCtx.currentTime;
    }
    this.outputLevel = 0;
  }

  setMuted(muted: boolean) {
    this.micMuted = muted;
    if (muted && this.ws && this.ws.readyState === WebSocket.OPEN) {
      this.ws.send(JSON.stringify({ realtimeInput: { audioStreamEnd: true } }));
      this.inputLevel = 0;
    }
  }

  sendText(text: string) {
    const trimmed = text.trim();
    if (!trimmed || !this.ws || this.ws.readyState !== WebSocket.OPEN) return;
    this.lastInputTs = performance.now();
    this.awaitingFirstAudio = true;
    this.ws.send(JSON.stringify({ realtimeInput: { text: trimmed } }));
  }

  private startLevelLoop() {
    if (this.levelTimer !== null) window.clearInterval(this.levelTimer);
    this.levelTimer = window.setInterval(() => {
      this.callbacks.onAudioLevels({ input: this.inputLevel, output: this.outputLevel });
      this.inputLevel *= 0.82;
      if (this.activeSources.size === 0) this.outputLevel *= 0.75;
    }, 60);
  }

  private cleanupAudioOnly() {
    if (this.levelTimer !== null) {
      window.clearInterval(this.levelTimer);
      this.levelTimer = null;
    }
    this.clearPlaybackQueue();
    if (this.workletNode) {
      this.workletNode.disconnect();
      this.workletNode = null;
    }
    if (this.workletUrl) {
      URL.revokeObjectURL(this.workletUrl);
      this.workletUrl = null;
    }
    if (this.micStream) {
      this.micStream.getTracks().forEach((t) => t.stop());
      this.micStream = null;
    }
    if (this.captureCtx) {
      this.captureCtx.close().catch(() => {});
      this.captureCtx = null;
    }
    if (this.playbackCtx) {
      this.playbackCtx.close().catch(() => {});
      this.playbackCtx = null;
    }
    this.callbacks.onAudioLevels({ input: 0, output: 0 });
  }

  disconnect() {
    if (this.ws) {
      try {
        this.ws.close(1000, 'Client disconnect');
      } catch {}
      this.ws = null;
    }
    this.cleanupAudioOnly();
  }
}
