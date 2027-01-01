// node build.mjs  Writes the finished site to the repository root.
import fs from 'fs'; import path from 'path'; import crypto from 'crypto'; import { fileURLToPath } from 'url'; import { build } from 'esbuild';
import home from './pages/home.mjs'; import { menu, events, life, services } from './pages/products.mjs'; import { index, g1, g2, g3 } from './pages/guides.mjs'; import { tool, privacy, nf } from './pages/other.mjs'; import * as T from './pages/tools.mjs';
const here = path.dirname(fileURLToPath(import.meta.url)), out = path.join(here, '..'), A = path.join(out, 'assets'), U = 'https://septaspark.in', DATE = '2027-01-01';
process.chdir(here);
fs.rmSync(A, { recursive: true, force: true }); fs.mkdirSync(A, { recursive: true });
fs.cpSync('static', A, { recursive: true });
await build({ entryPoints: { loop: 'js/loop.js', main: 'js/main.js', qr: 'js/qr.js', card: 'js/card.js', quote: 'js/quote.js', qty: 'js/qty.js', sticker: 'js/sticker.js', site: 'site.css' }, bundle: true, minify: true, format: 'esm', target: 'es2022', outdir: A, external: ['/assets/*'], legalComments: 'none' });
const V = crypto.createHash('sha1').update(fs.readdirSync(A).filter((f) => /\.(js|css)$/.test(f)).sort().map((f) => fs.readFileSync(path.join(A, f))).join('')).digest('hex').slice(0, 8);
const org = { '@type': 'Organization', '@id': U + '/#org', name: 'SeptaSpark Technologies', alternateName: 'SeptaSpark', url: U + '/', logo: U + '/assets/logo-512.png', email: 'contact@septaspark.in', address: { '@type': 'PostalAddress', addressLocality: 'Chennai', addressRegion: 'Tamil Nadu', addressCountry: 'IN' }, sameAs: ['https://github.com/SeptaSpark', 'https://www.instagram.com/septaspark/'] };
const strip = (s) => s.replace(/<[^>]+>/g, '');
function ld(p) {
  const g = [org], url = U + p.path;
  if (p.path === '/') g.push({ '@type': 'WebSite', '@id': U + '/#site', name: 'SeptaSpark Technologies', alternateName: 'SeptaSpark', url: U + '/', publisher: { '@id': U + '/#org' }, inLanguage: 'en-IN' });
  if (p.crumb) { const t = [['/', 'Home'], ...(p.parent ? [p.parent] : []), [p.path, p.crumb]]; g.push({ '@type': 'BreadcrumbList', itemListElement: t.map(([u, n], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: U + u })) }); }
  if (p.app) g.push({ '@type': 'SoftwareApplication', name: p.app[0], applicationCategory: p.app[1], operatingSystem: p.app[2], url: p.app[3], description: p.desc, publisher: { '@id': U + '/#org' } });
  if (p.tool) g.push({ '@type': 'WebApplication', name: p.tool, applicationCategory: 'UtilitiesApplication', operatingSystem: 'Any', url, offers: { '@type': 'Offer', price: 0, priceCurrency: 'INR' }, publisher: { '@id': U + '/#org' } });
  if (p.service) g.push({ '@type': 'Service', serviceType: 'Web and mobile app development', provider: { '@id': U + '/#org' }, areaServed: [{ '@type': 'City', name: 'Chennai' }, { '@type': 'Country', name: 'India' }], url });
  if (p.article) g.push({ '@type': 'Article', headline: p.h1, description: p.desc, datePublished: DATE, dateModified: DATE, author: { '@id': U + '/#org' }, publisher: { '@id': U + '/#org' }, image: U + '/assets/' + (p.og || 'og.png'), mainEntityOfPage: url });
  if (p.qa) g.push({ '@type': 'FAQPage', mainEntity: p.qa.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: strip(a) } })) });
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': g }).replace(/</g, '\\u003c');
}
const nav = [['/digital-qr-menu/', 'SeptaMenu'], ['/event-estimates/', 'SeptaEvents'], ['/life-os/', 'Life OS'], ['/services/', 'Services'], ['/tools/', 'Free tools'], ['/guides/', 'Guides']];
const attr = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
function page(p) {
  const url = U + p.path, og = U + '/assets/' + (p.og || 'og.png');
  const crumbs = p.crumb ? `<nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a> / ${p.parent ? `<a href="${p.parent[0]}">${p.parent[1]}</a> / ` : ''}<span aria-current="page">${p.crumb}</span></nav>` : '';
  return `<!doctype html>
<html lang="en-IN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${attr(p.title)}</title>
<meta name="description" content="${attr(p.desc)}">
${p.noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${url}">\n<meta name="robots" content="index, follow, max-image-preview:large">`}
${p.path === '/' ? '<meta name="msvalidate.01" content="0E09320971ABC3EE9777A07FAE7C6730">\n' : ''}<meta name="theme-color" content="#fff3eb">
<meta property="og:type" content="${p.article ? 'article' : 'website'}">
<meta property="og:site_name" content="SeptaSpark Technologies">
<meta property="og:locale" content="en_IN">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${attr(p.title)}">
<meta property="og:description" content="${attr(p.desc)}">
<meta property="og:image" content="${og}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/assets/apple-touch-icon.png">
<link rel="preload" href="/assets/figtree.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/bricolage.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/site.css?v=${V}">
<script type="module" src="/assets/main.js?v=${V}"></script>${p.js ? `\n<script type="module" src="/assets/${p.js}?v=${V}"></script>` : ''}
${p.noindex ? '' : `<script type="application/ld+json">${ld(p)}</script>`}
</head>
<body${p.cls ? ` class="${p.cls}"` : ''}>
<a class="skip" href="#main">Skip to content</a>
<div class="progress" aria-hidden="true"></div>
<header class="top"><div class="wrap"><a class="brand" href="/"><img src="/assets/favicon.svg" width="34" height="34" alt="">SeptaSpark</a><button class="nav-toggle" type="button" aria-expanded="false" aria-controls="nav" aria-label="Menu"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M2 5h16M2 10h16M2 15h16"/></svg></button><nav class="nav" id="nav" aria-label="Main">${nav.map(([u, n]) => `<a href="${u}"${p.path === u ? ' aria-current="page"' : ''}>${n}</a>`).join('')}<a class="btn dark" href="/#contact">Get a free demo</a></nav></div></header>
<main id="main">${p.body.replace('%CRUMBS%', crumbs).replaceAll('%V%', V)}</main>
<footer class="foot"><div class="wrap"><div class="foot-grid"><div><a class="brand" href="/"><img src="/assets/favicon.svg" width="34" height="34" alt="">SeptaSpark</a><p>Empowering a smarter world with calm software.<br>Chennai, Tamil Nadu, India</p></div><div><h2>Products</h2><ul><li><a href="/digital-qr-menu/">SeptaMenu</a></li><li><a href="/event-estimates/">SeptaEvents</a></li><li><a href="/life-os/">Spark Life OS</a></li><li><a href="/services/">Client services</a></li></ul></div><div><h2>Free tools</h2><ul><li><a href="/tools/tamil-menu-card-maker/">Tamil menu card maker</a></li><li><a href="/tools/table-qr-code-stickers/">Table QR stickers</a></li><li><a href="/tools/catering-quotation-maker/">Catering quotation</a></li><li><a href="/tools/wedding-photography-quotation-maker/">Photography quotation</a></li><li><a href="/tools/">All free tools</a></li><li><a href="/guides/">All guides</a></li></ul></div><div><h2>Contact</h2><ul><li><a href="mailto:contact@septaspark.in">contact@septaspark.in</a></li><li><a href="https://www.instagram.com/septaspark/">Instagram</a></li><li><a href="https://github.com/SeptaSpark">GitHub</a></li></ul></div></div><div class="foot-end"><span>© 2027 SeptaSpark Technologies</span><a href="/privacy/">Privacy</a></div></div></footer>
</body>
</html>
`;
}
const pages = [home, menu, events, life, services, index, g1, g2, g3, tool, T.hub, T.card, T.sticker, T.cater, T.photo, T.qty, T.names, T.wedding, T.price, privacy, nf];
for (const p of pages) { const f = path.join(out, p.path.endsWith('/') ? p.path + 'index.html' : p.path); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, page(p)); if (!p.noindex && (p.title.length > 75 || p.desc.length > 165)) console.log('long', p.path, p.title.length, p.desc.length); }
const live = pages.filter((p) => !p.noindex);
fs.writeFileSync(path.join(out, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${live.map((p) => `  <url><loc>${U + p.path}</loc><lastmod>${DATE}</lastmod></url>`).join('\n')}\n</urlset>\n`);
fs.writeFileSync(path.join(out, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${U}/sitemap.xml\n`);
fs.writeFileSync(path.join(out, 'llms.txt'), `# SeptaSpark Technologies\n\n> A small software team in Chennai, India. QR menus for restaurants, estimate pages for event vendors, and custom web and Android apps.\n\nContact: contact@septaspark.in\n\n## Pages\n${live.map((p) => `- [${p.title}](${U + p.path}): ${p.desc}`).join('\n')}\n\n## Live demos\n- SeptaMenu: https://menu.septaspark.in/\n- SeptaEvents: https://events.septaspark.in/\n`);
// ICO holding one 48px PNG
const png = fs.readFileSync('static/favicon-48.png'), h = Buffer.alloc(22); h.writeUInt16LE(1, 2); h.writeUInt16LE(1, 4); h[6] = 48; h[7] = 48; h.writeUInt16LE(1, 10); h.writeUInt16LE(32, 12); h.writeUInt32LE(png.length, 14); h.writeUInt32LE(22, 18); fs.writeFileSync(path.join(out, 'favicon.ico'), Buffer.concat([h, png]));
console.log('built', pages.length, 'pages', V);
