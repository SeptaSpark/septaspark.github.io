// Independent live production SEO verification script.
// Run: npm run seo:production
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const ORIGIN = 'https://septaspark.in';
const here = path.dirname(fileURLToPath(import.meta.url));
const reportDir = process.env.SEO_REPORT_DIR || path.join(here, '..', '..', '..');
const timestamp = new Date().toISOString();

const critical = [];
const warnings = [];
const results = [];

async function fetchText(url) {
  const res = await fetch(url, { redirect: 'manual', signal: AbortSignal.timeout(15000) });
  const text = await res.text();
  return { status: res.status, headers: Object.fromEntries(res.headers.entries()), text };
}

async function run() {
  console.log(`Running live production SEO check for ${ORIGIN} at ${timestamp}`);

  // 1. robots.txt
  const robots = await fetchText(`${ORIGIN}/robots.txt`);
  if (robots.status !== 200) critical.push(`robots.txt returned ${robots.status}`);
  if (!/Sitemap:\s*https:\/\/septaspark\.in\/sitemap\.xml/i.test(robots.text)) {
    warnings.push('robots.txt missing expected Sitemap directive');
  }

  // 2. sitemap.xml
  const sitemap = await fetchText(`${ORIGIN}/sitemap.xml`);
  if (sitemap.status !== 200) {
    critical.push(`sitemap.xml returned ${sitemap.status}`);
    throw new Error('Cannot proceed without live sitemap.xml');
  }
  const urls = [...sitemap.text.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  const seenUrls = new Set();
  for (const u of urls) {
    if (seenUrls.has(u)) warnings.push(`Duplicate sitemap URL: ${u}`);
    seenUrls.add(u);
    if (!u.startsWith(ORIGIN + '/')) critical.push(`Non-canonical origin in sitemap: ${u}`);
    if (/dashboard|login|admin|localhost/i.test(u)) critical.push(`Private/dev URL in sitemap: ${u}`);
  }

  // 3. Audit every sitemap URL live
  const titles = new Map();
  const descs = new Map();
  const internalLinks = new Set();

  for (const url of urls) {
    const r = await fetchText(url);
    const h = r.text;
    const title = (h.match(/<title>([^<]*)<\/title>/) || [])[1] || '';
    const desc = (h.match(/<meta name="description" content="([^"]*)"/) || [])[1] || '';
    const canon = (h.match(/<link rel="canonical" href="([^"]*)"/) || [])[1] || '';
    const h1Count = [...h.matchAll(/<h1[^>]*>/g)].length;
    const lang = (h.match(/<html[^>]*lang="([^"]*)"/) || [])[1] || '';
    const robotsMeta = (h.match(/<meta name="robots" content="([^"]*)"/) || [])[1] || '';
    const ogTitle = (h.match(/<meta property="og:title" content="([^"]*)"/) || [])[1] || '';
    const ogDesc = (h.match(/<meta property="og:description" content="([^"]*)"/) || [])[1] || '';
    const ogImg = (h.match(/<meta property="og:image" content="([^"]*)"/) || [])[1] || '';
    const ogImgAlt = (h.match(/<meta property="og:image:alt" content="([^"]*)"/) || [])[1] || '';
    const twCard = (h.match(/<meta name="twitter:card" content="([^"]*)"/) || [])[1] || '';
    const twTitle = (h.match(/<meta name="twitter:title" content="([^"]*)"/) || [])[1] || '';
    const twDesc = (h.match(/<meta name="twitter:description" content="([^"]*)"/) || [])[1] || '';
    const twImg = (h.match(/<meta name="twitter:image" content="([^"]*)"/) || [])[1] || '';
    const ldMatch = h.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
    let ldValid = false;
    let ldTypes = [];
    if (ldMatch) {
      try {
        const parsed = JSON.parse(ldMatch[1]);
        ldTypes = (parsed['@graph'] || []).map((x) => x['@type']);
        ldValid = ldTypes.length > 0;
      } catch {
        ldValid = false;
      }
    }
    const wordCount = ((h.match(/<main[^>]*>([\s\S]*?)<\/main>/) || [])[1] || '')
      .replace(/<[^>]+>/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
      .split(' ')
      .filter(Boolean).length;

    const row = {
      url,
      status: r.status,
      title,
      titleLen: title.length,
      descLen: desc.length,
      canonical: canon,
      canonicalMatch: canon === url,
      h1Count,
      lang,
      robotsMeta,
      noindex: /noindex/i.test(robotsMeta),
      ogComplete: Boolean(ogTitle && ogDesc && ogImg),
      ogImgAlt: Boolean(ogImgAlt),
      twCard,
      twExplicit: Boolean(twTitle && twDesc && twImg),
      ldValid,
      ldTypes,
      wordCount,
      lastModified: r.headers['last-modified'] || '',
    };
    results.push(row);

    if (r.status !== 200) critical.push(`${url} returned HTTP ${r.status}`);
    if (!title) critical.push(`${url} missing <title>`);
    else if (titles.has(title)) critical.push(`Duplicate title: ${url} & ${titles.get(title)}`);
    else titles.set(title, url);
    if (!desc) critical.push(`${url} missing meta description`);
    else if (descs.has(desc)) critical.push(`Duplicate description: ${url} & ${descs.get(desc)}`);
    else descs.set(desc, url);
    if (!row.canonicalMatch) critical.push(`${url} canonical mismatch: ${canon}`);
    if (h1Count !== 1) critical.push(`${url} H1 count = ${h1Count}`);
    if (row.noindex) critical.push(`${url} has noindex in sitemap`);
    if (!ldValid) critical.push(`${url} invalid or missing JSON-LD`);
    if (!row.ogImgAlt) warnings.push(`${url} missing og:image:alt (local build NOT yet deployed)`);
    if (!row.twExplicit) warnings.push(`${url} missing explicit twitter:title/description/image (local build NOT yet deployed)`);

    for (const m of h.matchAll(/href="(\/[^"#?]*)"/g)) {
      const p = m[1];
      if (!p.startsWith('/assets/') && p !== '/favicon.ico' && p !== '/site.webmanifest') {
        internalLinks.add(ORIGIN + p);
      }
    }
  }

  // 4. Verify live internal links
  for (const link of internalLinks) {
    if (seenUrls.has(link)) continue;
    const lr = await fetch(link, { method: 'HEAD', redirect: 'manual', signal: AbortSignal.timeout(10000) });
    if (lr.status >= 400) critical.push(`Broken internal link: ${link} (${lr.status})`);
  }

  // 5. Save JSON & CSV reports
  fs.mkdirSync(reportDir, { recursive: true });
  const reportJson = {
    timestamp,
    origin: ORIGIN,
    sitemapCount: urls.length,
    criticalCount: critical.length,
    warningCount: warnings.length,
    critical,
    warnings,
    results,
  };
  fs.writeFileSync(path.join(reportDir, 'production_seo_report.json'), JSON.stringify(reportJson, null, 2));

  const csvHeader = 'URL,HTTP_Status,Title_Len,Desc_Len,Canonical_Match,H1_Count,Lang,Noindex,OG_Complete,OG_Img_Alt,Twitter_Explicit,LD_Valid,LD_Types,Words,Last_Modified';
  const csvRows = results.map((x) =>
    [x.url, x.status, x.titleLen, x.descLen, x.canonicalMatch, x.h1Count, x.lang, x.noindex, x.ogComplete, x.ogImgAlt, x.twExplicit, x.ldValid, `"${x.ldTypes.join('|')}"`, x.wordCount, `"${x.lastModified}"`].join(','),
  );
  fs.writeFileSync(path.join(reportDir, 'PRODUCTION_URL_AUDIT.csv'), [csvHeader, ...csvRows].join('\n'));

  console.log(`Checked ${urls.length} live URLs | CRITICAL=${critical.length} | WARNINGS=${warnings.length}`);
  if (critical.length > 0) console.log('CRITICAL:', critical);
  if (warnings.length > 0) console.log(`WARNINGS (first 5):`, warnings.slice(0, 5));
  process.exit(critical.length > 0 ? 1 : 0);
}

run().catch((e) => {
  console.error('FATAL:', e.message);
  process.exit(2);
});
