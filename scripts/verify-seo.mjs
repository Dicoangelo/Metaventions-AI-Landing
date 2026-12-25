import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const DIST = path.join(ROOT, 'dist');
const INDEXNOW_KEY = 'c8e4a91f7b2d40659a3e8f1c5d204b7e';

const REQUIRED_SAME_AS = [
  'https://github.com/Dicoangelo',
  'https://orcid.org/0009-0001-6291-7311',
  'https://horizon.metaventionsai.com/',
  'https://hq.metaventionsai.com/',
  'https://index.metaventionsai.com/',
];

const REQUIRED_BRIDGE_URLS = [
  'https://horizon.metaventionsai.com/',
  'https://horizon.metaventionsai.com/horizon',
  'https://horizon.metaventionsai.com/horizon/2026-12-25-seamforge-v03-closing-formal-physical-seam',
  'https://github.com/Dicoangelo/seamforge',
  'https://github.com/Dicoangelo/pinforge',
  'https://hq.metaventionsai.com/',
  'https://index.metaventionsai.com/',
];

function assert(condition, message) {
  if (!condition) {
    throw new Error(`SEO VERIFY FAILED: ${message}`);
  }
}

function run() {
  // 1. Static SEO files present in dist/
  const robotsPath = path.join(DIST, 'robots.txt');
  const sitemapPath = path.join(DIST, 'sitemap.xml');
  const indexNowPath = path.join(DIST, `${INDEXNOW_KEY}.txt`);
  const indexHtmlPath = path.join(DIST, 'index.html');

  for (const p of [robotsPath, sitemapPath, indexNowPath, indexHtmlPath]) {
    assert(fs.existsSync(p), `Missing build artifact ${path.relative(ROOT, p)}`);
  }

  const robots = fs.readFileSync(robotsPath, 'utf8');
  assert(robots.includes('User-agent: *'), 'robots.txt missing User-agent');
  assert(robots.includes('Allow: /'), 'robots.txt missing Allow: /');
  assert(
    robots.includes('Sitemap: https://www.metaventionsai.com/sitemap.xml'),
    'robots.txt missing canonical sitemap'
  );
  assert(
    robots.includes('Sitemap: https://horizon.metaventionsai.com/sitemap.xml'),
    'robots.txt missing Horizon sitemap'
  );

  const sitemap = fs.readFileSync(sitemapPath, 'utf8');
  assert(
    sitemap.includes('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"'),
    'sitemap.xml missing urlset namespace'
  );
  assert(
    sitemap.includes('<loc>https://www.metaventionsai.com/</loc>'),
    'sitemap.xml missing canonical root loc'
  );
  assert(sitemap.includes('</urlset>'), 'sitemap.xml unclosed');

  const indexNow = fs.readFileSync(indexNowPath, 'utf8').trim();
  assert(indexNow === INDEXNOW_KEY, `IndexNow key mismatch: ${indexNow}`);

  // 2. Canonical + JSON-LD Organization & WebSite validation
  const html = fs.readFileSync(indexHtmlPath, 'utf8');
  assert(
    /<link\s+rel="canonical"\s+href="https:\/\/www\.metaventionsai\.com\/"\s*\/?>/.test(html),
    'index.html missing canonical link'
  );

  const jsonLdMatches = [
    ...html.matchAll(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/g),
  ];
  assert(jsonLdMatches.length >= 1, 'index.html missing JSON-LD script');

  const nodes = [];
  for (const match of jsonLdMatches) {
    const parsed = JSON.parse(match[1]);
    if (Array.isArray(parsed['@graph'])) {
      nodes.push(...parsed['@graph']);
    } else {
      nodes.push(parsed);
    }
  }

  const org = nodes.find((n) => n['@type'] === 'Organization');
  const website = nodes.find((n) => n['@type'] === 'WebSite');
  assert(Boolean(org), 'JSON-LD missing Organization node');
  assert(Boolean(website), 'JSON-LD missing WebSite node');
  assert(
    org.url === 'https://www.metaventionsai.com/',
    'JSON-LD Organization.url mismatch'
  );
  assert(
    website.url === 'https://www.metaventionsai.com/',
    'JSON-LD WebSite.url mismatch'
  );
  assert(Array.isArray(org.sameAs), 'JSON-LD Organization.sameAs must be an array');

  for (const url of REQUIRED_SAME_AS) {
    assert(org.sameAs.includes(url), `JSON-LD Organization.sameAs missing ${url}`);
  }

  // 3. Bridge links present in BOTH raw dist/index.html (<noscript>) AND compiled JS bundle
  const assetsDir = path.join(DIST, 'assets');
  const jsFiles = fs
    .readdirSync(assetsDir)
    .filter((f) => f.endsWith('.js'))
    .map((f) => fs.readFileSync(path.join(assetsDir, f), 'utf8'))
    .join('\n');

  for (const url of REQUIRED_BRIDGE_URLS) {
    assert(html.includes(`href="${url}"`), `dist/index.html missing direct href="${url}"`);
    assert(jsFiles.includes(url), `compiled JS bundle missing bridge link ${url}`);
  }

  // 4. vercel.json host guard for *.vercel.app
  const vercelConfig = JSON.parse(fs.readFileSync(path.join(ROOT, 'vercel.json'), 'utf8'));
  assert(Array.isArray(vercelConfig.headers), 'vercel.json missing headers array');
  const vercelAppRule = vercelConfig.headers.find(
    (rule) =>
      Array.isArray(rule.has) &&
      rule.has.some((h) => h.type === 'host' && String(h.value).includes('vercel\\.app')) &&
      Array.isArray(rule.headers) &&
      rule.headers.some(
        (hdr) =>
          hdr.key.toLowerCase() === 'x-robots-tag' &&
          hdr.value.toLowerCase().includes('noindex')
      )
  );
  assert(Boolean(vercelAppRule), 'vercel.json missing *.vercel.app X-Robots-Tag noindex rule');

  console.log(
    JSON.stringify(
      {
        status: 'PASS',
        robots: 'dist/robots.txt',
        sitemap: 'dist/sitemap.xml',
        indexNow: `dist/${INDEXNOW_KEY}.txt`,
        jsonLdTypes: nodes.map((n) => n['@type']),
        sameAsCount: org.sameAs.length,
        bridgeUrlsVerified: REQUIRED_BRIDGE_URLS.length,
        vercelAppNoindexGuard: true,
      },
      null,
      2
    )
  );
}

run();
