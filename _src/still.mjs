// Makes static/loop-still.webp from the 3D loop. Needs Chrome.
import sharp from 'sharp'; import { chromium } from 'playwright-core'; import { build } from 'esbuild';
const js = (await build({ entryPoints: ['js/loop.js'], bundle: true, write: false, format: 'iife', minify: true })).outputFiles[0].text;
const b = await chromium.launch({ channel: 'chrome', args: ['--use-angle=d3d11', '--ignore-gpu-blocklist'] }), p = await b.newPage({ viewport: { width: 1000, height: 1000 } });
await p.setContent('<body style="margin:0;background:transparent"><canvas id="gl" style="position:fixed;inset:0;width:100%;height:100%"></canvas><section style="height:1000px" data-pose="0,0,.86,0,#fb9a5c,.66,0,0"></section><section style="height:1000px" data-pose="0,0,.86,0,#fb9a5c,.66,0,0"></section>');
await p.evaluate('window.__still=1; window.__bare=1'); await p.addScriptTag({ content: js.replace('preserveDrawingBuffer:!1', 'preserveDrawingBuffer:!0') }); await p.waitForTimeout(900); await sharp(await p.screenshot({ omitBackground: true })).webp({ quality: 78 }).toFile('static/loop-still.webp'); await b.close();
