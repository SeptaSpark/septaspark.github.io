import qrcode from 'qrcode-generator';
const $ = (s) => document.querySelector(s), f = $('#st-form'), esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]); qrcode.stringToBytes = (s) => [...new TextEncoder().encode(s)];
const svg = (t) => { const q = qrcode(0, 'M'); q.addData(t, 'Byte'); q.make(); const n = q.getModuleCount(); let p = ''; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (q.isDark(y, x)) p += `M${x + 4} ${y + 4}h1v1h-1z`; return `<svg viewBox="0 0 ${n + 8} ${n + 8}" shape-rendering="crispEdges" role="img" aria-label="QR code"><path fill="#fff" d="M0 0h${n + 8}v${n + 8}H0z"/><path fill="#1f1d1b" d="${p}"/></svg>`; };
function draw() {
  let u = f.url.value.trim(); if (u && !/^https?:\/\//i.test(u)) u = 'https://' + u; let good; try { good = new URL(u).hostname.includes('.'); } catch {} if (!good) { u = 'https://menu.septaspark.in/m/marina-spice'; }
  $('#st-note').textContent = good ? '' : 'Showing a sample. Enter your own menu address before you print.'; $('#print').disabled = !good;
  const n = Math.min(60, Math.max(1, Math.round(+f.n.value) || 1)), add = f.tab.checked;
  $('#paper').className = 'paper stk ' + f.look.value; $('#paper').innerHTML = Array.from({ length: n }, (_, i) => { let t = u; if (add) { const x = new URL(u); x.searchParams.set('table', 'T' + String(i + 1).padStart(2, '0')); t = x.href; } return `<div><h3>${esc(f.shop.value || 'Your restaurant')}</h3>${svg(t)}<p><b lang="ta">மெனுவுக்கு ஸ்கேன் செய்யவும்</b>Scan for menu</p>${n > 1 || add ? `<span>Table ${i + 1}</span>` : ''}</div>`; }).join('');
}
f.addEventListener('input', draw); f.addEventListener('submit', (e) => e.preventDefault()); $('#print').onclick = () => print(); draw();
