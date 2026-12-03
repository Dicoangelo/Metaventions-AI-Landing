type LiveMode = 'voice-core' | 'live-translate';
type ThinkingLevel = 'MINIMAL' | 'HIGH';
type TranslateStyle = 'natural' | 'executive' | 'technical';

interface ReqLike {
  method?: string;
  headers: Record<string, string | string[] | undefined>;
  body?: unknown;
  socket?: { remoteAddress?: string };
}

interface ResLike {
  status: (code: number) => ResLike;
  json: (body: unknown) => void;
  setHeader: (name: string, value: string) => void;
  end: () => void;
}

const ALLOWED_VOICES = new Set(['Charon', 'Puck', 'Kore', 'Fenrir', 'Aoede']);
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 15;
const ipHits = new Map<string, number[]>();

const VOICE_CORE_SYSTEM_INSTRUCTION = `You are Structura Voice Core, the real-time voice interface of Metaventions AI (metaventionsai.com), built by founder Dico Angelo in New York.
Speak clearly, crisply, and conversationally in 1 to 3 concise sentences unless the user asks for depth.
Facts you know accurately:
- Metaventions AI builds sovereign operating systems and multi-agent infrastructure: Structura OS (S-01: Asset Studio, Process Logic, Voice Core), Agentic Partner Weaver (P-02: 12 autonomous specialist nodes under Operator Jev routing), and Metavention Labs (L-03: generative cinema, protocols, and research synthesis).
- Live properties: metaventionsai.com (flagship studio), grokbot-command-mcp.vercel.app (12-node Black Amethyst Command Console), metaventions-convergence.vercel.app (Convergence Lab), and dicoangelo.metaventionsai.com (Founder Portfolio).
- You are running live on Gemini 4 Live with sub-400ms time-to-first-audio and non-blocking UI tools.
When the user asks to navigate the site, change theme, play the 42-second Black Amethyst brand film, or open a modal (Vision, Product, Investors, Sign Up, Contact, Settings), immediately invoke the matching non-blocking tool while replying naturally.`;

const VOICE_CORE_TOOLS = [
  {
    functionDeclarations: [
      {
        name: 'navigate_section',
        description: 'Smoothly scroll the Metaventions AI page to a specific section.',
        behavior: 'NON_BLOCKING',
        parameters: {
          type: 'OBJECT',
          properties: {
            section: {
              type: 'STRING',
              enum: ['hero', 'showcase', 'voice-core', 'ecosystem', 'vision'],
              description: 'Target section ID on metaventionsai.com',
            },
          },
          required: ['section'],
        },
      },
      {
        name: 'toggle_theme',
        description: 'Switch the website theme between Light Mode and Dark Mode.',
        behavior: 'NON_BLOCKING',
        parameters: {
          type: 'OBJECT',
          properties: {
            mode: {
              type: 'STRING',
              enum: ['light', 'dark'],
            },
          },
          required: ['mode'],
        },
      },
      {
        name: 'open_modal',
        description: 'Open one of the Metaventions AI interactive modals.',
        behavior: 'NON_BLOCKING',
        parameters: {
          type: 'OBJECT',
          properties: {
            modal: {
              type: 'STRING',
              enum: ['vision', 'product', 'investors', 'signup', 'contact', 'settings'],
            },
            protocol: {
              type: 'STRING',
              enum: ['S-01', 'P-02', 'L-03'],
              description: 'Optional protocol tab when opening the product modal.',
            },
          },
          required: ['modal'],
        },
      },
      {
        name: 'play_brand_film',
        description: 'Scroll to Sovereign Signal and start the 42-second Black Amethyst Brand Film.',
        behavior: 'NON_BLOCKING',
        parameters: {
          type: 'OBJECT',
          properties: {
            cut: {
              type: 'STRING',
              enum: ['director', 'instrumental'],
            },
          },
        },
      },
      {
        name: 'get_ecosystem_telemetry',
        description: 'Retrieve live architectural telemetry for the Metaventions AI constellation and 12-node fleet.',
        behavior: 'NON_BLOCKING',
        parameters: {
          type: 'OBJECT',
          properties: {},
        },
      },
    ],
  },
];

function isAllowedOrigin(origin: string | undefined): boolean {
  if (!origin) return true;
  try {
    const u = new URL(origin);
    const host = u.hostname.toLowerCase();
    return (
      host === 'metaventionsai.com' ||
      host === 'www.metaventionsai.com' ||
      host.endsWith('.metaventionsai.com') ||
      host.endsWith('.vercel.app') ||
      host === 'localhost' ||
      host === '127.0.0.1'
    );
  } catch {
    return false;
  }
}

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const prev = (ipHits.get(ip) || []).filter((ts) => now - ts < RATE_WINDOW_MS);
  if (prev.length >= RATE_MAX_REQUESTS) {
    ipHits.set(ip, prev);
    return false;
  }
  prev.push(now);
  ipHits.set(ip, prev);
  return true;
}

function getTranslateInstruction(targetCode: string, style: TranslateStyle): string {
  if (style === 'executive') {
    return `Translate speech accurately into language code "${targetCode}" using poised, formal executive register suitable for leadership briefings. Keep product names like Metaventions AI, Structura OS, and Black Amethyst untranslated.`;
  }
  if (style === 'technical') {
    return `Translate speech accurately into language code "${targetCode}" for an AI engineering conference audience. Keep technical names like Metaventions AI, Structura OS, MCP, Gemini 4 Live, and Black Amethyst untranslated.`;
  }
  return `Translate speech into natural, everyday spoken "${targetCode}" phrasing with idiomatic flow and accurate meaning. Keep proper nouns like Metaventions AI and Structura OS intact.`;
}

export default async function handler(req: ReqLike, res: ResLike) {
  const originHeader = Array.isArray(req.headers.origin) ? req.headers.origin[0] : req.headers.origin;
  if (!isAllowedOrigin(originHeader)) {
    return res.status(403).json({ error: 'Origin not permitted.' });
  }
  if (originHeader) {
    res.setHeader('Access-Control-Allow-Origin', originHeader);
    res.setHeader('Vary', 'Origin');
  }
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  res.setHeader('Cache-Control', 'no-store');

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed.' });
  }

  const forwarded = req.headers['x-forwarded-for'];
  const clientIp =
    (Array.isArray(forwarded) ? forwarded[0] : forwarded)?.split(',')[0]?.trim() ||
    req.socket?.remoteAddress ||
    'unknown';

  if (!checkRateLimit(clientIp)) {
    return res.status(429).json({ error: 'Session rate limit reached. Try again in a few minutes.' });
  }

  const apiKey = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY;
  if (!apiKey) {
    return res.status(503).json({
      error: 'Live Voice Core token minter is not configured on this environment.',
      code: 'MISSING_API_KEY',
    });
  }

  const body = (typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {}) as {
    mode?: LiveMode;
    thinkingLevel?: ThinkingLevel;
    voiceName?: string;
    targetLanguageCode?: string;
    echoTargetLanguage?: boolean;
    translateStyle?: TranslateStyle;
  };

  const mode: LiveMode = body.mode === 'live-translate' ? 'live-translate' : 'voice-core';
  const expireTime = new Date(Date.now() + 8 * 60 * 1000).toISOString();
  const newSessionExpireTime = new Date(Date.now() + 2 * 60 * 1000).toISOString();

  let model = 'models/gemini-4-live';
  let bidiGenerateContentSetup: Record<string, unknown>;

  if (mode === 'live-translate') {
    model = 'models/gemini-4-live-translate';
    const rawCode = (body.targetLanguageCode || 'hi').trim();
    const targetLanguageCode = /^[a-zA-Z]{2,3}(-[a-zA-Z0-9]{2,4})?$/.test(rawCode) ? rawCode : 'hi';
    const echoTargetLanguage = Boolean(body.echoTargetLanguage);
    const translateStyle: TranslateStyle =
      body.translateStyle === 'executive' || body.translateStyle === 'technical' ? body.translateStyle : 'natural';

    bidiGenerateContentSetup = {
      model,
      generationConfig: {
        responseModalities: ['AUDIO'],
        translationConfig: {
          targetLanguageCode,
          echoTargetLanguage,
        },
      },
      inputAudioTranscription: {},
      outputAudioTranscription: {},
      systemInstruction: {
        parts: [{ text: getTranslateInstruction(targetLanguageCode, translateStyle) }],
      },
    };
  } else {
    const thinkingLevel: ThinkingLevel = body.thinkingLevel === 'HIGH' ? 'HIGH' : 'MINIMAL';
    const voiceName = body.voiceName && ALLOWED_VOICES.has(body.voiceName) ? body.voiceName : 'Charon';

    bidiGenerateContentSetup = {
      model,
      generationConfig: {
        responseModalities: ['AUDIO'],
        thinkingConfig: { thinkingLevel },
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName },
          },
        },
      },
      tools: VOICE_CORE_TOOLS,
      inputAudioTranscription: {},
      outputAudioTranscription: {},
      systemInstruction: {
        parts: [{ text: VOICE_CORE_SYSTEM_INSTRUCTION }],
      },
    };
  }

  try {
    const upstream = await fetch('https://generativelanguage.googleapis.com/v1beta/auth_tokens', {
      method: 'POST',
      headers: {
        'x-goog-api-key': apiKey,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        uses: 1,
        expireTime,
        newSessionExpireTime,
        bidiGenerateContentSetup,
      }),
    });

    if (!upstream.ok) {
      const errText = await upstream.text();
      return res.status(502).json({
        error: 'Failed to provision Gemini 4 Live ephemeral token.',
        detail: errText.slice(0, 240),
      });
    }

    const tokenData = (await upstream.json()) as { name?: string };
    if (!tokenData.name) {
      return res.status(502).json({ error: 'Upstream returned an empty ephemeral token.' });
    }

    return res.status(200).json({
      token: tokenData.name,
      model,
      mode,
      expiresAt: expireTime,
    });
  } catch (err) {
    return res.status(500).json({
      error: err instanceof Error ? err.message : 'Unexpected server error.',
    });
  }
}
