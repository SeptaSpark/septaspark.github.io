// Fast zero-browser static SEO validator. Run after `npm run build`: node check-seo.mjs
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(here, '..');
const U = 'https://septaspark.in';

const smPath = path.join(root, 'sitemap.xml');
if (!fs.existsSync(smPath)) {
  console.error('FAIL missing sitemap.xml');
  process.exit(1);
}
const sm = fs.readFileSync(smPath, 'utf8');
const urls = [...sm.matchAll(/<loc>https:\/\/septaspark\.in([^<]*)<\/loc>/g)].map((m) => m[1]);
const titles = new Map();
const descs = new Map();
let fails = 0;

const fail = (u, msg) => {
  fails++;
  console.error(`FAIL | ${u} | ${msg}`);
};

const allUrls = [...urls, '/404.html'];
for (const u of allUrls) {
  const file = path.join(root, u.endsWith('/') ? path.join(u, 'index.html') : u);
  if (!fs.existsSync(file)) {
    fail(u, 'missing built HTML file');
    continue;
  }
  const h = fs.readFileSync(file, 'utf8');
  const title = (h.match(/<title>([^<]*)<\/title>/) || [])[1] || '';
  const desc = (h.match(/<meta name="description" content="([^"]*)"/) || [])[1] || '';
  const canon = (h.match(/<link rel="canonical" href="([^"]*)"/) || [])[1] || '';
  const ogImg = (h.match(/<meta property="og:image" content="([^"]*)"/) || [])[1] || '';
  const twTitle = (h.match(/<meta name="twitter:title" content="([^"]*)"/) || [])[1] || '';
  const twDesc = (h.match(/<meta name="twitter:description" content="([^"]*)"/) || [])[1] || '';
  const twImg = (h.match(/<meta name="twitter:image" content="([^"]*)"/) || [])[1] || '';
  const h1Count = [...h.matchAll(/<h1[^>]*>/g)].length;
  const noindex = /content="noindex"/.test(h);

  if (u === '/404.html') {
    if (!noindex) fail(u, '404.html must have noindex');
    continue;
  }

  if (noindex) fail(u, 'sitemap URL must not be noindex');
  if (!title) fail(u, 'missing <title>');
  if (title.length > 65) fail(u, `title too long (${title.length})`);
  if (titles.has(title)) fail(u, `duplicate title with ${titles.get(title)}`);
  else titles.set(title, u);

  if (!desc) fail(u, 'missing meta description');
  if (desc.length > 165) fail(u, `description too long (${desc.length})`);
  if (descs.has(desc)) fail(u, `duplicate description with ${descs.get(desc)}`);
  else descs.set(desc, u);

  if (canon !== U + u) fail(u, `canonical mismatch: ${canon}`);
  if (!ogImg) fail(u, 'missing og:image');
  else {
    const localOg = path.join(root, ogImg.replace(U + '/', ''));
    if (!fs.existsSync(localOg)) fail(u, `og:image missing on disk: ${ogImg}`);
  }
  if (!twTitle) fail(u, 'missing twitter:title');
  if (!twDesc) fail(u, 'missing twitter:description');
  if (!twImg) fail(u, 'missing twitter:image');
  if (h1Count !== 1) fail(u, `expected 1 H1, found ${h1Count}`);

  // Image alt & dimension check
  for (const m of h.matchAll(/<img\b[^>]*>/g)) {
    if (!/\balt="/.test(m[0])) fail(u, `img missing alt: ${m[0]}`);
    if (!/\bwidth="/.test(m[0]) || !/\bheight="/.test(m[0])) fail(u, `img missing width/height: ${m[0]}`);
  }

  // JSON-LD validity check
  const ldMatch = h.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  if (!ldMatch) fail(u, 'missing JSON-LD');
  else {
    try {
      const parsed = JSON.parse(ldMatch[1]);
      if (!Array.isArray(parsed['@graph']) || parsed['@graph'].length === 0) fail(u, 'empty JSON-LD @graph');
    } catch (e) {
      fail(u, `invalid JSON-LD: ${e.message}`);
    }
  }

  // Internal link existence check
  for (const m of h.matchAll(/href="(\/[^"#?]*)(?:#([^"]+))?"/g)) {
    const targetPath = m[1];
    const hash = m[2];
    if (targetPath.startsWith('/assets/') || targetPath === '/favicon.ico' || targetPath === '/site.webmanifest') continue;
    const tf = path.join(root, targetPath.endsWith('/') ? path.join(targetPath, 'index.html') : targetPath);
    if (!fs.existsSync(tf)) {
      fail(u, `broken internal link: ${targetPath}`);
    } else if (hash) {
      const th = fs.readFileSync(tf, 'utf8');
      if (!th.includes(`id="${hash}"`)) fail(u, `broken anchor: ${targetPath}#${hash}`);
    }
  }
}

console.log(fails === 0 ? `SEO CHECK PASSED (${urls.length} indexable URLs + 404.html)` : `SEO CHECK FAILED (${fails} issue(s))`);
process.exit(fails === 0 ? 0 : 1);
