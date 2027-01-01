// Makes the images in _src/static. Needs Chrome. Run only when the art or screenshots change.
import fs from 'fs'; import sharp from 'sharp'; import { chromium } from 'playwright-core'; import { build } from 'esbuild';
const S = 'static/', shots = process.argv[2];
const pts = (R, r, c) => Array.from({ length: 14 }, (_, i) => { const a = -Math.PI / 2 + (i * Math.PI) / 7, q = i % 2 ? r : R; return `${(c + Math.cos(a) * q).toFixed(1)},${(c + Math.sin(a) * q).toFixed(1)}`; }).join(' ');
const mark = (bg) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs><linearGradient id="g"><stop offset=".15" stop-color="#00dcff"/><stop offset=".5" stop-color="#7cc08a"/><stop offset=".85" stop-color="#ffb000"/></linearGradient></defs>${bg ? '<rect width="64" height="64" rx="15" fill="#070b14"/>' : ''}<polygon fill="url(#g)" points="${pts(bg ? 25 : 31, bg ? 10 : 12.5, 32)}"/><path fill="${bg ? '#070b14' : '#fff'}" d="M32 25l3 4 5 3-5 3-3 4-3-4-5-3 5-3z"/></svg>`;
fs.writeFileSync(S + 'favicon.svg', mark(true)); fs.writeFileSync(S + 'spark.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><polygon fill="#ea580c" points="${pts(31, 12.5, 32)}"/></svg>`);
await sharp(Buffer.from(mark(true)), { density: 600 }).resize(180).png().toFile(S + 'apple-touch-icon.png');
await sharp(Buffer.from(mark(true)), { density: 600 }).resize(48).png().toFile(S + 'favicon-48.png');
for (const n of [96, 192]) await sharp(Buffer.from(mark(true)), { density: 900 }).resize(n).png().toFile(S + `icon-${n}.png`);
await sharp(Buffer.from(mark(true)), { density: 900 }).resize(512).png().toFile(S + 'logo-512.png');
const hero = (await build({ entryPoints: ['js/hero.js'], bundle: true, write: false, format: 'iife', minify: true })).outputFiles[0].text;
const b = await chromium.launch({ channel: 'chrome', args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const p = await b.newPage({ viewport: { width: 640, height: 640 }, deviceScaleFactor: 2 });
await p.setContent('<body style="margin:0;background:transparent"><div id="s" style="width:640px;height:640px"></div>'); await p.evaluate('window.__still=1'); await p.addScriptTag({ content: hero }); await p.waitForTimeout(1500);
const star = await p.screenshot({ omitBackground: true }); await sharp(star).resize(960).webp({ quality: 82 }).toFile(S + 'spark-hero.webp'); await sharp(star).resize(480).webp({ quality: 80 }).toFile(S + 'spark-hero-480.webp');
const font = fs.readFileSync('node_modules/@fontsource-variable/figtree/files/figtree-latin-wght-normal.woff2').toString('base64'), img = 'data:image/png;base64,' + star.toString('base64');
const og = async (name, title, sub, bg = '#fff3eb', fg = '#1f1d1b', pic = img) => { const q = await b.newPage({ viewport: { width: 1200, height: 630 } }); await q.setContent(`<style>@font-face{font-family:F;src:url(data:font/woff2;base64,${font});font-weight:300 900}body{margin:0;width:1200px;height:630px;background:${bg};color:${fg};font-family:F;position:relative;overflow:hidden}h1{font:900 76px/1.02 F;letter-spacing:-.035em;margin:0;width:690px}p{font:500 30px/1.35 F;width:620px;margin:26px 0 0;opacity:.85}.l{position:absolute;left:72px;bottom:60px;font:800 30px F;display:flex;gap:14px;align-items:center}.l svg{width:46px}.c{position:absolute;left:72px;top:72px}.i{position:absolute;${pic === img ? 'right:-50px;top:20px;width:590px' : 'right:90px;top:70px;width:300px;border:9px solid #17110f;border-radius:42px'}}</style><img class=i src="${pic}"><div class=c><h1>${title}</h1><p>${sub}</p></div><div class=l>${mark(true)}septaspark.in</div>`); await q.waitForTimeout(400); await sharp(await q.screenshot()).png({ palette: true, quality: 85 }).toFile(S + name); await q.close(); };
const d = async (f) => 'data:image/png;base64,' + (await sharp(`${shots}/${f}.png`).resize(600).png().toBuffer()).toString('base64');
await Promise.all([og('og.png', 'Calm software for a smarter world', 'QR menus, event estimates and custom apps. Made in Chennai.'),
  og('og-menu.png', 'QR menu in English and Tamil', 'Orders reach the restaurant on WhatsApp.', '#3a0b16', '#f3d79b', await d('menu-list')),
  og('og-events.png', 'Event estimates in three steps', 'For photographers, decorators and caterers.', '#faf3e1', '#1f1d1b', await d('events-vendor'))]);
await b.close();
for (const f of ['menu-list', 'menu-list2', 'menu-ta', 'menu-catering', 'events-vendor', 'events-estimate', 'events-planner']) await sharp(`${shots}/${f}.png`).resize(500).webp({ quality: 78 }).toFile(`${S}${f}.webp`);
