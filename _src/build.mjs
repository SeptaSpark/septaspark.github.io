// node build.mjs  Writes the finished site to the repository root.
import fs from 'fs'; import path from 'path'; import crypto from 'crypto'; import { fileURLToPath } from 'url'; import { build } from 'esbuild';
import home from './pages/home.mjs'; import { menu, events, life, services } from './pages/products.mjs'; import { index, g1, g2, g3 } from './pages/guides.mjs'; import { tool, privacy, nf } from './pages/other.mjs'; import * as T from './pages/tools.mjs'; import { about } from './pages/about.mjs';
const here = path.dirname(fileURLToPath(import.meta.url)), out = path.join(here, '..'), A = path.join(out, 'assets'), U = 'https://septaspark.in', DATE = '2027-01-01';
process.chdir(here);
fs.rmSync(A, { recursive: true, force: true }); fs.mkdirSync(A, { recursive: true });
fs.cpSync('static', A, { recursive: true });
await build({ entryPoints: { loop: 'js/loop.js', main: 'js/main.js', qr: 'js/qr.js', card: 'js/card.js', quote: 'js/quote.js', qty: 'js/qty.js', sticker: 'js/sticker.js', site: 'site.css' }, bundle: true, minify: true, format: 'esm', target: 'es2022', outdir: A, external: ['/assets/*'], legalComments: 'none' });
const V = crypto.createHash('sha1').update(fs.readdirSync(A).filter((f) => /\.(js|css)$/.test(f)).sort().map((f) => fs.readFileSync(path.join(A, f))).join('')).digest('hex').slice(0, 8);
const org = { '@type': 'Organization', '@id': U + '/#org', name: 'SeptaSpark Technologies', alternateName: ['SeptaSpark', 'Septa Spark', 'Septa Spark Technologies'], url: U + '/', logo: { '@type': 'ImageObject', url: U + '/assets/logo-512.png', width: 512, height: 512 }, image: U + '/assets/logo-512.png', slogan: 'Calm software for a smarter world', knowsAbout: ['QR menu for restaurants', 'Web application development', 'Android app development', 'WhatsApp ordering', 'Event estimates'], email: 'contact@septaspark.in', address: { '@type': 'PostalAddress', addressLocality: 'Chennai', addressRegion: 'Tamil Nadu', addressCountry: 'IN' }, sameAs: ['https://github.com/SeptaSpark', 'https://www.instagram.com/septaspark/'] };
const strip = (s) => s.replace(/<[^>]+>/g, '');
const OG = (p) => p.og || (fs.existsSync(`static/og-${(p.path === '/' ? 'home' : p.path.replace(/^\/|\/$/g, '').replace(/\W+/g, '-'))}.jpg`) ? `og-${(p.path === '/' ? 'home' : p.path.replace(/^\/|\/$/g, '').replace(/\W+/g, '-'))}.jpg` : 'og.png');
// Links between pages on the same subject
const MENU = ['/digital-qr-menu/', '/tools/tamil-menu-card-maker/', '/tools/table-qr-code-stickers/', '/guides/qr-menu-price-in-india/', '/guides/qr-menu-for-restaurants/', '/guides/food-names-in-tamil-and-english/'], CATER = ['/guides/marriage-catering-menu-list-in-tamil/', '/tools/catering-quotation-maker/', '/tools/catering-quantity-calculator/', '/guides/catering-cost-per-plate/', '/digital-qr-menu/'], EVENT = ['/event-estimates/', '/tools/wedding-photography-quotation-maker/', '/guides/wedding-photography-quotation/', '/tools/whatsapp-qr-code/', '/guides/marriage-catering-menu-list-in-tamil/'];
function related(p) {
  if (!p.article && !p.tool) return '';
  const set = [CATER, EVENT, MENU].find((s) => s.slice(0, 4).includes(p.path)) || MENU, l = [...set.filter((x) => x !== p.path).slice(0, 4), '/services/'];
  return `<section class="sec peach noprint"><div class="wrap split"><h2>Related pages</h2><div class="links">${l.map((x) => { const q = pages.find((z) => z.path === x); return `<a href="${x}"><b>${q.h1 || q.tool || q.name || 'Websites and apps for your business'}</b><span>${q.desc.split(/(?<=[.?]) /)[0]}</span></a>`; }).join('')}</div></div></section>`;
}
function ld(p) {
  const g = [org], url = U + p.path;
  if (p.path === '/') g.push({ '@type': 'WebSite', '@id': U + '/#site', name: 'SeptaSpark', alternateName: ['Septa Spark', 'SeptaSpark Technologies', 'septaspark.in'], url: U + '/', publisher: { '@id': U + '/#org' }, inLanguage: 'en-IN' });
  if (p.about) g.push({ '@type': 'AboutPage', url, name: p.title, about: { '@id': U + '/#org' } });
  if (p.crumb) { const t = [['/', 'Home'], ...(p.parent ? [p.parent] : []), [p.path, p.crumb]]; g.push({ '@type': 'BreadcrumbList', itemListElement: t.map(([u, n], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: U + u })) }); }
  if (p.app) g.push({ '@type': 'SoftwareApplication', name: p.app[0], applicationCategory: p.app[1], operatingSystem: p.app[2], url: p.app[3], description: p.desc, inLanguage: 'en-IN', publisher: { '@id': U + '/#org' } });
  if (p.tool) g.push({ '@type': 'WebApplication', name: p.tool, applicationCategory: 'UtilitiesApplication', operatingSystem: 'Any', url, inLanguage: 'en-IN', offers: { '@type': 'Offer', price: 0, priceCurrency: 'INR' }, publisher: { '@id': U + '/#org' } });
  if (p.service) g.push({ '@type': 'Service', serviceType: 'Web and mobile app development', provider: { '@id': U + '/#org' }, areaServed: [{ '@type': 'City', name: 'Chennai' }, { '@type': 'Country', name: 'India' }], url });
  if (p.collection) g.push({ '@type': 'CollectionPage', name: p.title, description: p.desc, url, inLanguage: 'en-IN', mainEntity: { '@type': 'ItemList', itemListElement: p.collection.map(([cu, cn], i) => ({ '@type': 'ListItem', position: i + 1, name: cn, url: U + cu })) } });
  if (p.article) g.push({ '@type': 'Article', headline: p.h1, description: p.desc, inLanguage: 'en-IN', datePublished: DATE, dateModified: DATE, author: { '@id': U + '/#org' }, publisher: { '@id': U + '/#org' }, image: U + '/assets/' + OG(p), mainEntityOfPage: url });
  if (p.qa) g.push({ '@type': 'FAQPage', mainEntity: p.qa.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: strip(a) } })) });
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': g }).replace(/</g, '\\u003c');
}
const nav = [['/digital-qr-menu/', 'SeptaMenu'], ['/event-estimates/', 'SeptaEvents'], ['/life-os/', 'Life OS'], ['/services/', 'Services'], ['/tools/', 'Free tools'], ['/guides/', 'Guides']];
const attr = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
// Gives each section of a product page a place for the 3D loop
function live3d(p) {
  const n = p.body.split('<section class="').length - 1; let i = -1;
  return `<canvas id="gl" data-js="/assets/loop.js?v=%V%" aria-hidden="true"></canvas>` + p.body.replace(/<section class="/g, () => { i++; const s = i % 2 ? '-.96' : '.98', art = p.body.includes('page-hero art'), pose = !i ? `.5,.06,1.12,.4,${p.live},.8,${art ? '-.95' : .16},${p.body.includes('art wine') ? 0 : 1}` : i === n - 1 ? `.55,-.05,1.35,${i * 2},#ffd9b8,.74,-.45` : `${s},${i % 2 ? .1 : -.1},.95,${i * 2},${p.live},.36,-.35`; return `<section data-pose="${pose}" class="`; });
}
function page(p) {
  const url = U + p.path, og = U + '/assets/' + OG(p);
  const crumbs = p.crumb ? `<nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a> / ${p.parent ? `<a href="${p.parent[0]}">${p.parent[1]}</a> / ` : ''}<span aria-current="page">${p.crumb}</span></nav>` : '';
  return `<!doctype html>
<!-- Built file. Edit _src and run "npm run build". Changes made here are lost at the next build. -->
<html lang="en-IN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${attr(p.title)}</title>
<meta name="description" content="${attr(p.desc)}">
${p.noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${url}">\n<meta name="robots" content="index, follow, max-image-preview:large">`}
${p.path === '/' ? '<meta name="msvalidate.01" content="0E09320971ABC3EE9777A07FAE7C6730">\n' : ''}<meta name="theme-color" content="#fff3eb">
<meta property="og:type" content="${p.article ? 'article' : 'website'}">
<meta property="og:site_name" content="SeptaSpark">
<meta property="og:locale" content="en_IN">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${attr(p.title)}">
<meta property="og:description" content="${attr(p.desc)}">
<meta property="og:image" content="${og}">
<meta property="og:image:alt" content="${attr(p.title)}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${attr(p.title)}">
<meta name="twitter:description" content="${attr(p.desc)}">
<meta name="twitter:image" content="${og}">
<meta name="twitter:image:alt" content="${attr(p.title)}">
<link rel="icon" href="/favicon.ico" sizes="any">
<link rel="icon" type="image/png" sizes="48x48" href="/favicon-48x48.png">
<link rel="icon" type="image/png" sizes="96x96" href="/favicon-96x96.png">
<link rel="icon" type="image/png" sizes="192x192" href="/favicon-192x192.png">
<link rel="icon" type="image/svg+xml" href="/assets/favicon.svg">
<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<link rel="preload" href="/assets/figtree.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/bricolage.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/site.css?v=${V}">
<script type="module" src="/assets/main.js?v=${V}"></script>${p.js ? `\n<script type="module" src="/assets/${p.js}?v=${V}"></script>` : ''}
${p.noindex ? '' : `<script type="application/ld+json">${ld(p)}</script>`}
</head>
<body class="${p.cls || 'loop inner ' + (p.live ? 'live' : 'quiet')}">
<a class="skip" href="#main">Skip to content</a>
<div class="progress" aria-hidden="true"></div>
<header class="top"><div class="wrap"><a class="brand" href="/"><img src="/assets/favicon.svg" width="34" height="34" alt="">SeptaSpark</a><button class="nav-toggle" type="button" aria-expanded="false" aria-controls="nav" aria-label="Menu"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M2 5h16M2 10h16M2 15h16"/></svg></button><nav class="nav" id="nav" aria-label="Main">${nav.map(([u, n]) => `<a href="${u}"${p.path === u ? ' aria-current="page"' : ''}>${n}</a>`).join('')}<a class="btn dark" href="/#contact">Get a free demo</a></nav></div></header>
<main id="main">${((p.live ? live3d(p) : p.body) + related(p)).replace('%CRUMBS%', crumbs).replaceAll('%V%', V)}</main>
<footer class="foot"><div class="wrap"><div class="foot-grid"><div><a class="brand" href="/"><img src="/assets/favicon.svg" width="34" height="34" alt="">SeptaSpark</a><p>Empowering a smarter world with calm software.<br>Chennai, Tamil Nadu, India</p></div><div><h2>Products</h2><ul><li><a href="/digital-qr-menu/">SeptaMenu</a></li><li><a href="/event-estimates/">SeptaEvents</a></li><li><a href="/life-os/">Spark Life OS</a></li><li><a href="/services/">Client services</a></li><li><a href="/about/">About us</a></li></ul></div><div><h2>Free tools</h2><ul><li><a href="/tools/tamil-menu-card-maker/">Tamil menu card maker</a></li><li><a href="/tools/table-qr-code-stickers/">Table QR stickers</a></li><li><a href="/tools/catering-quotation-maker/">Catering quotation</a></li><li><a href="/tools/wedding-photography-quotation-maker/">Photography quotation</a></li><li><a href="/tools/">All free tools</a></li><li><a href="/guides/">All guides</a></li></ul></div><div><h2>Contact</h2><ul><li><a href="mailto:contact@septaspark.in">contact@septaspark.in</a></li><li><a href="https://www.instagram.com/septaspark/">Instagram</a></li><li><a href="https://www.linkedin.com/in/septaspark-undefined-a63b31459/">LinkedIn</a></li><li><a href="https://github.com/SeptaSpark">GitHub</a></li></ul></div></div><div class="foot-end"><span>© 2027 SeptaSpark Technologies</span><a href="/privacy/">Privacy</a></div></div></footer>
</body>
</html>
`;
}
const pages = [home, menu, events, life, services, about, index, g1, g2, g3, tool, T.hub, T.card, T.sticker, T.cater, T.photo, T.qty, T.names, T.wedding, T.price, privacy, nf];
for (const p of pages) { const f = path.join(out, p.path.endsWith('/') ? p.path + 'index.html' : p.path); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, page(p)); if (!p.noindex && (p.title.length > 75 || p.desc.length > 165)) console.log('long', p.path, p.title.length, p.desc.length); }
const live = pages.filter((p) => !p.noindex);
fs.writeFileSync(path.join(out, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${live.map((p) => `  <url><loc>${U + p.path}</loc><lastmod>${DATE}</lastmod></url>`).join('\n')}\n</urlset>\n`);
fs.writeFileSync(path.join(out, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${U}/sitemap.xml\n`);
fs.writeFileSync(path.join(out, 'llms.txt'), `# SeptaSpark Technologies\n\n> A small software team in Chennai, India. QR menus for restaurants, estimate pages for event vendors, and custom web and Android apps.\n\nContact: contact@septaspark.in\n\n## Pages\n${live.map((p) => `- [${p.title}](${U + p.path}): ${p.desc}`).join('\n')}\n\n## Live demos\n- SeptaMenu: https://menu.septaspark.in/\n- SeptaEvents: https://events.septaspark.in/\n`);
fs.writeFileSync(path.join(out, 'site.webmanifest'), JSON.stringify({ name: 'SeptaSpark', short_name: 'SeptaSpark', start_url: '/', display: 'browser', background_color: '#fff3eb', theme_color: '#fff3eb', icons: [{ src: '/favicon-192x192.png', sizes: '192x192', type: 'image/png' }, { src: '/assets/logo-512.png', sizes: '512x512', type: 'image/png' }] }));
// Root favicon PNGs (copied from existing official brand assets) + ICO holding one 48px PNG
fs.copyFileSync('static/favicon-48.png', path.join(out, 'favicon-48x48.png'));
fs.copyFileSync('static/icon-96.png', path.join(out, 'favicon-96x96.png'));
fs.copyFileSync('static/icon-192.png', path.join(out, 'favicon-192x192.png'));
fs.copyFileSync('static/apple-touch-icon.png', path.join(out, 'apple-touch-icon.png'));
const png = fs.readFileSync('static/favicon-48.png'), h = Buffer.alloc(22); h.writeUInt16LE(1, 2); h.writeUInt16LE(1, 4); h[6] = 48; h[7] = 48; h.writeUInt16LE(1, 10); h.writeUInt16LE(32, 12); h.writeUInt32LE(png.length, 14); h.writeUInt32LE(22, 18); fs.writeFileSync(path.join(out, 'favicon.ico'), Buffer.concat([h, png]));
console.log('built', pages.length, 'pages', V);
