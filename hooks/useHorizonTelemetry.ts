import { useEffect, useState } from 'react';

export interface HorizonDispatch {
  issueNumber: number;
  slug: string;
  dateLabel: string;
  title: string;
  snappedBottleneck: string;
  readingTimeMin: number;
  citationCount: number;
  gateStatus: string;
}

interface ApiHorizonArticle {
  issue_number?: number;
  slug?: string;
  date_label?: string;
  title?: string;
  short_title?: string;
  dek?: string;
  reading_time_min?: number;
  citation_count?: number;
  gate_status?: string;
  bottleneck_shift?: {
    snapped_to?: string;
  };
}

interface ApiHorizonCatalog {
  total_issues?: number;
  gate_status?: string;
  generated_at?: string;
  articles?: ApiHorizonArticle[];
}

interface ApiHorizonViews {
  ok?: boolean;
  total_views?: number;
  article_views?: number;
  index_views?: number;
  counts?: Record<string, number>;
}

export interface HorizonTelemetryState {
  totalIssues: number;
  totalViews: number | null;
  articleViews: number | null;
  indexViews: number | null;
  countsBySlug: Record<string, number>;
  gateStatus: string;
  dispatches: HorizonDispatch[];
  isCatalogLive: boolean;
  isViewsLive: boolean;
  isLive: boolean;
}

export const FEATURED_ISSUE_SLUG =
  '2026-12-25-seamforge-v03-closing-formal-physical-seam';
export const PINFORGE_ISSUE_SLUG =
  '2026-12-22-cross-silo-compiler-qldpc-cavity-osd-dc-kv-cache';

export const FALLBACK_DISPATCHES: HorizonDispatch[] = [
  {
    issueNumber: 13,
    slug: FEATURED_ISSUE_SLUG,
    dateLabel: 'December 25, 2026',
    title:
      'SeamForge v0.3: Closing MIT FormalGen, 1.35M-Shot qLDPC Hook Errors, and Automated Dimensional Discovery',
    snappedBottleneck:
      'End-to-end trust across external engineering meshes and higher-order quantum circuit noise: bridging Lean obstruction certificates to arbitrary CAD/FEM geometries and non-Pauli coherent hardware noise.',
    readingTimeMin: 8,
    citationCount: 10,
    gateStatus: '10/10 PASS',
  },
  {
    issueNumber: 12,
    slug: '2026-12-24-proof-carrying-science-formal-kernels-physical-reality',
    dateLabel: 'December 24, 2026',
    title:
      'Proof-Carrying Science: What Five Full arXiv Papers Reveal Where Lean Kernels Meet Physical Reality',
    snappedBottleneck:
      'The assumption-to-continuum boundary: translating physical reality into faithful formal specifications without modeling loopholes and preserving failed-search artifacts.',
    readingTimeMin: 10,
    citationCount: 9,
    gateStatus: '10/10 PASS',
  },
  {
    issueNumber: 11,
    slug: PINFORGE_ISSUE_SLUG,
    dateLabel: 'December 22, 2026',
    title:
      'Compiling Across Silos: How One Autonomous Loop Beat qLDPC Decoders and 7B KV-Cache Quantizers in 24 Hours',
    snappedBottleneck:
      'Hardware-level algorithmic seams at scale: hyperedge trapping sets on Bivariate Bicycle qLDPC codes and Layer-0 static key DC bias in native-BF16 7B KV-cache quantization.',
    readingTimeMin: 8,
    citationCount: 8,
    gateStatus: '10/10 PASS',
  },
];

const DEFAULT_STATE: HorizonTelemetryState = {
  totalIssues: 13,
  totalViews: null,
  articleViews: null,
  indexViews: null,
  countsBySlug: {},
  gateStatus: '10/10 PASS',
  dispatches: FALLBACK_DISPATCHES,
  isCatalogLive: false,
  isViewsLive: false,
  isLive: false,
};

const DANGLING_TAIL_WORDS =
  /\s+(?:while|and|or|but|across|with|without|of|in|to|for|the|a|an|by|from|that|which|as|on|at|into|over|under)$/i;

function cleanCopy(raw: string): string {
  return String(raw || '')
    .replace(/[\u2014\u2013]/g, ' - ')
    .replace(/\s+/g, ' ')
    .trim();
}

function truncateBottleneck(raw: string, maxLen = 280): string {
  const cleaned = cleanCopy(raw);
  if (cleaned.length <= maxLen) return cleaned;

  const slice = cleaned.slice(0, maxLen);

  const lastPeriod = Math.max(
    slice.lastIndexOf('. '),
    slice.lastIndexOf('! '),
    slice.lastIndexOf('? ')
  );
  if (lastPeriod >= 90) {
    return slice.slice(0, lastPeriod + 1).trim();
  }

  const lastClause = Math.max(
    slice.lastIndexOf('; '),
    slice.lastIndexOf(', '),
    slice.lastIndexOf(': ')
  );
  if (lastClause >= 110) {
    let clause = slice.slice(0, lastClause).replace(/[,;:.-]+$/, '').trim();
    while (DANGLING_TAIL_WORDS.test(clause)) {
      clause = clause.replace(DANGLING_TAIL_WORDS, '').trim();
    }
    return `${clause}.`;
  }

  const lastSpace = slice.lastIndexOf(' ');
  let trimmed = (lastSpace > 60 ? slice.slice(0, lastSpace) : slice)
    .replace(/[,;:.-]+$/, '')
    .trim();
  while (DANGLING_TAIL_WORDS.test(trimmed)) {
    trimmed = trimmed.replace(DANGLING_TAIL_WORDS, '').trim();
  }
  return `${trimmed}...`;
}

function formatGateLabel(status?: string): string {
  const upper = String(status || '').toUpperCase();
  if (upper === 'PASS_10_OF_10') return '10/10 PASS';
  if (upper === 'PASS_8_OF_8') return '8/8 PASS';
  return '10/10 PASS';
}

let cachedTelemetry: HorizonTelemetryState | null = null;
let inflightRequest: Promise<HorizonTelemetryState> | null = null;

async function loadHorizonTelemetry(): Promise<HorizonTelemetryState> {
  if (cachedTelemetry) return cachedTelemetry;
  if (inflightRequest) return inflightRequest;

  inflightRequest = (async () => {
    const controller = new AbortController();
    const timeoutId =
      typeof window !== 'undefined'
        ? window.setTimeout(() => controller.abort(), 5000)
        : undefined;

    const next: HorizonTelemetryState = {
      ...DEFAULT_STATE,
      countsBySlug: {},
      dispatches: [...FALLBACK_DISPATCHES],
    };

    try {
      const [catalogResult, viewsResult] = await Promise.allSettled([
        fetch('https://horizon.metaventionsai.com/api/horizon', {
          signal: controller.signal,
          headers: { Accept: 'application/json' },
        }),
        fetch('https://horizon.metaventionsai.com/api/horizon/views', {
          signal: controller.signal,
          headers: { Accept: 'application/json' },
        }),
      ]);

      if (catalogResult.status === 'fulfilled' && catalogResult.value.ok) {
        const catalog = (await catalogResult.value.json()) as ApiHorizonCatalog;
        if (typeof catalog?.total_issues === 'number' && catalog.total_issues > 0) {
          next.totalIssues = catalog.total_issues;
          next.isCatalogLive = true;
        }
        if (typeof catalog?.gate_status === 'string') {
          next.gateStatus = formatGateLabel(catalog.gate_status);
        }
        if (Array.isArray(catalog?.articles) && catalog.articles.length > 0) {
          const mapped: HorizonDispatch[] = catalog.articles
            .slice(0, 3)
            .map((item, idx) => ({
              issueNumber:
                Number(item.issue_number) ||
                FALLBACK_DISPATCHES[idx]?.issueNumber ||
                13 - idx,
              slug: String(item.slug || FALLBACK_DISPATCHES[idx]?.slug || ''),
              dateLabel: cleanCopy(
                item.date_label || FALLBACK_DISPATCHES[idx]?.dateLabel || ''
              ),
              title: cleanCopy(
                item.title ||
                  item.short_title ||
                  FALLBACK_DISPATCHES[idx]?.title ||
                  ''
              ),
              snappedBottleneck: truncateBottleneck(
                item.bottleneck_shift?.snapped_to ||
                  item.dek ||
                  FALLBACK_DISPATCHES[idx]?.snappedBottleneck ||
                  ''
              ),
              readingTimeMin: Number(item.reading_time_min) || 8,
              citationCount: Number(item.citation_count) || 8,
              gateStatus: formatGateLabel(item.gate_status),
            }))
            .filter((entry) => Boolean(entry.slug && entry.title));

          if (mapped.length > 0) {
            next.dispatches = mapped;
            next.isCatalogLive = true;
          }
        }
      }

      if (viewsResult.status === 'fulfilled' && viewsResult.value.ok) {
        const views = (await viewsResult.value.json()) as ApiHorizonViews;
        if (typeof views?.total_views === 'number' && views.total_views >= 0) {
          next.totalViews = views.total_views;
          next.isViewsLive = true;
        }
        if (typeof views?.article_views === 'number' && views.article_views >= 0) {
          next.articleViews = views.article_views;
        }
        if (typeof views?.index_views === 'number' && views.index_views >= 0) {
          next.indexViews = views.index_views;
        }
        if (views?.counts && typeof views.counts === 'object') {
          const normalized: Record<string, number> = {};
          for (const [slug, rawCount] of Object.entries(views.counts)) {
            const count = Number(rawCount);
            if (Number.isFinite(count) && count >= 0) {
              normalized[slug] = count;
            }
          }
          next.countsBySlug = normalized;
          next.isViewsLive = true;
        }
      }

      next.isLive = next.isCatalogLive || next.isViewsLive;
      cachedTelemetry = next;
      return next;
    } catch {
      return DEFAULT_STATE;
    } finally {
      if (timeoutId !== undefined && typeof window !== 'undefined') {
        window.clearTimeout(timeoutId);
      }
      inflightRequest = null;
    }
  })();

  return inflightRequest;
}

export function formatReadCount(count: number | undefined | null): string | null {
  if (typeof count !== 'number' || !Number.isFinite(count) || count <= 0) {
    return null;
  }
  return `${count.toLocaleString()} ${count === 1 ? 'READ' : 'READS'}`;
}

export function useHorizonTelemetry(): HorizonTelemetryState {
  const [telemetry, setTelemetry] = useState<HorizonTelemetryState>(
    () => cachedTelemetry ?? DEFAULT_STATE
  );

  useEffect(() => {
    let active = true;
    loadHorizonTelemetry().then((result) => {
      if (active) {
        setTelemetry(result);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  return telemetry;
}
