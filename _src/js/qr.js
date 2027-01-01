import qrcode from 'qrcode-generator';
const $ = (s) => document.querySelector(s), f = $('#qr-form'), out = $('#qr-out'), note = $('#qr-note');
qrcode.stringToBytes = (s) => [...new TextEncoder().encode(s)];
let qr = null, url = '';
function link() {
  const d = new FormData(f), type = d.get('type');
  if (type === 'link') { let u = (d.get('url') || '').trim(); if (u && !/^https?:\/\//i.test(u)) u = 'https://' + u; try { const p = new URL(u); return p.hostname.includes('.') ? p.href : ''; } catch { return ''; } }
  let n = (d.get('phone') || '').replace(/\D/g, '').replace(/^0+/, ''); if (n.length === 10) n = '91' + n; if (n.length < 11 || n.length > 15) return '';
  const m = (d.get('msg') || '').trim(); return `https://wa.me/${n}` + (m ? `?text=${encodeURIComponent(m)}` : '');
}
function svg() { const n = qr.getModuleCount(), q = 4; let p = ''; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (qr.isDark(y, x)) p += `M${x + q} ${y + q}h1v1h-1z`; const s = n + q * 2; return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${s} ${s}" shape-rendering="crispEdges" role="img" aria-label="QR code"><path fill="#fff" d="M0 0h${s}v${s}H0z"/><path fill="#1f1d1b" d="${p}"/></svg>`; }
function draw() {
  $('#row-wa').hidden = f.type.value !== 'wa'; $('#row-link').hidden = f.type.value !== 'link';
  url = link(); const b = document.querySelectorAll('#qr-actions button');
  if (!url) { qr = null; out.innerHTML = '<p>Your QR code appears here.</p>'; $('#qr-link').textContent = ''; b.forEach((x) => (x.disabled = true)); return; }
  try { qr = qrcode(0, 'M'); qr.addData(url, 'Byte'); qr.make(); out.innerHTML = svg(); $('#qr-link').textContent = url; b.forEach((x) => (x.disabled = false)); note.textContent = ''; } catch { qr = null; note.textContent = 'That text is too long for a QR code. Make the message shorter.'; }
}
const save = (blob, name) => { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); };
f.addEventListener('input', draw); f.addEventListener('submit', (e) => e.preventDefault());
$('#qr-svg').onclick = () => save(new Blob([svg()], { type: 'image/svg+xml' }), 'qr-code.svg');
$('#qr-png').onclick = () => { const n = qr.getModuleCount() + 8, k = Math.ceil(1200 / n), c = document.createElement('canvas'); c.width = c.height = n * k; const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.width); x.fillStyle = '#1f1d1b'; for (let r = 0; r < n - 8; r++) for (let q = 0; q < n - 8; q++) if (qr.isDark(r, q)) x.fillRect((q + 4) * k, (r + 4) * k, k, k); c.toBlob((b) => save(b, 'qr-code.png')); };
$('#qr-copy').onclick = async () => { try { await navigator.clipboard.writeText(url); note.textContent = 'Link copied.'; } catch { note.textContent = 'Copying was blocked. Select the link and copy it.'; } };
draw();
