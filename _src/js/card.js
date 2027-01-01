import { CATS, PRESETS } from '../dishes.mjs';
const $ = (s) => document.querySelector(s), esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const KEY = 'septaspark-menu-card', pick = $('#pick'), paper = $('#paper'), f = $('#card-form');
let on = {}, extra = [];
const preset = (k) => { on = {}; const p = PRESETS.find((x) => x[0] === k)[2]; CATS.forEach(([c, , , l]) => l.slice(0, p[c] || 0).forEach((d, i) => (on[c + i] = d[2]))); };
try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && s.on) { on = s.on; extra = s.extra || []; f.shop.value = s.shop || ''; f.line.value = s.line || ''; } else preset('tiffin'); } catch { preset('tiffin'); }
function list() { pick.innerHTML = CATS.map(([c, ta, en, l]) => `<details${l.some((_, i) => c + i in on) ? ' open' : ''}><summary>${en} <span lang="ta">${ta}</span></summary>${l.map((d, i) => `<div class="pk"><label><input type="checkbox" data-id="${c + i}"${c + i in on ? ' checked' : ''}>${d[1]} <span lang="ta">${d[0]}</span></label><input type="number" min="0" inputmode="numeric" data-p="${c + i}" value="${on[c + i] ?? d[2]}" aria-label="Price of ${d[1]}"></div>`).join('')}</details>`).join(''); }
function draw() {
  const L = f.lang.value, name = (ta, en) => (L === 'ta' ? `<b lang="ta">${esc(ta || en)}</b>` : L === 'en' ? `<b>${esc(en || ta)}</b>` : `<b lang="ta">${esc(ta || en)}</b>${ta && en ? `<small>${esc(en)}</small>` : ''}`);
  const row = (ta, en, p, nv) => `<li><i class="${nv ? 'nv' : 'vg'}" title="${nv ? 'Non-veg' : 'Veg'}"></i><span>${name(ta, en)}</span><em>${p === '' ? '' : '₹' + esc(p)}</em></li>`;
  const secs = CATS.map(([c, ta, en, l]) => { const r = l.map((d, i) => (c + i in on ? row(d[0], d[1], on[c + i], d[3]) : '')).join(''); return r && `<section><h3>${name(ta, en)}</h3><ul>${r}</ul></section>`; }).join('') + (extra.length ? `<section><h3>${name('சிறப்பு', 'Specials')}</h3><ul>${extra.map((x) => row(x[0], x[1], x[2], x[3])).join('')}</ul></section>` : '');
  paper.className = 'paper mcard ' + f.look.value; paper.innerHTML = `<header><h2>${esc(f.shop.value || 'உங்கள் ஹோட்டல் பெயர்')}</h2>${f.line.value ? `<p>${esc(f.line.value)}</p>` : ''}</header><div class="cols">${secs || '<p>Tick a few dishes.</p>'}</div>`;
  $('#xs').innerHTML = extra.map((x, i) => `<li>${esc(x[0] || x[1])} <button type="button" class="textbtn" data-x="${i}">Remove</button></li>`).join('');
  try { localStorage.setItem(KEY, JSON.stringify({ on, extra, shop: f.shop.value, line: f.line.value })); } catch {}
}
pick.addEventListener('input', (e) => { const t = e.target, id = t.dataset.id || t.dataset.p, p = pick.querySelector(`[data-p="${id}"]`), c = pick.querySelector(`[data-id="${id}"]`); if (t.dataset.p) c.checked = true; c.checked ? (on[id] = p.value) : delete on[id]; draw(); });
f.addEventListener('input', (e) => { if (!pick.contains(e.target)) draw(); }); f.addEventListener('submit', (e) => e.preventDefault());
document.querySelectorAll('[data-set]').forEach((b) => (b.onclick = () => { preset(b.dataset.set); list(); draw(); }));
$('#addx').onclick = () => { const t = f.xta.value.trim(), e = f.xen.value.trim(); if (!t && !e) return f.xta.focus(); extra.push([t, e, f.xp.value, f.xnv.checked ? 1 : 0]); f.xta.value = f.xen.value = f.xp.value = ''; draw(); };
$('#xs').onclick = (e) => { if (e.target.dataset.x) { extra.splice(+e.target.dataset.x, 1); draw(); } };
$('#print').onclick = () => print();
const q = new URLSearchParams(location.search).get('shop'); if (PRESETS.some((p) => p[0] === q)) preset(q);
list(); draw();
