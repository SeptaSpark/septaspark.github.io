const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const inr = (n) => '₹' + n.toLocaleString('en-IN');
const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

// Reading progress bar, as on the first site
const bar = $('.progress');
if (bar) { const f = () => { bar.style.transform = `scaleX(${Math.min(1, scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight))})`; }; addEventListener('scroll', f, { passive: true }); f(); }

// Phone menu
const nb = $('.nav-toggle'), nav = $('.nav');
if (nb) {
  const set = (o) => { nb.setAttribute('aria-expanded', o); nav.classList.toggle('open', o); };
  nb.onclick = () => set(nb.getAttribute('aria-expanded') !== 'true');
  nav.addEventListener('click', (e) => e.target.closest('a') && set(false));
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && nav.classList.contains('open')) { set(false); nb.focus(); } });
}

// 3D loop on the home page: after the page has settled, and not for people who asked for less motion or data
const loop = $('#gl');
if (loop && !matchMedia('(prefers-reduced-motion: reduce)').matches && !navigator.connection?.saveData) {
  const go = () => import(loop.dataset.js).catch(() => {});
  // Phones show a still picture until the first touch or scroll, so the page opens fast
  if (matchMedia('(pointer: coarse) and (max-width: 899px)').matches) { const on = ['scroll', 'touchstart', 'pointerdown', 'keydown'], first = () => { on.forEach((e) => removeEventListener(e, first)); go(); }; on.forEach((e) => addEventListener(e, first, { passive: true })); }
  else addEventListener('load', () => (window.requestIdleCallback || ((f) => setTimeout(f, 300)))(go, { timeout: 2500 }));
}

// Tabs (fit finder and demos)
$$('[role=tablist]').forEach((list) => {
  const tabs = $$('[role=tab]', list);
  const pick = (t, focus) => { tabs.forEach((x) => { const s = x === t; x.setAttribute('aria-selected', s); x.tabIndex = s ? 0 : -1; $('#' + x.getAttribute('aria-controls')).hidden = !s; }); if (focus) t.focus(); };
  tabs.forEach((t, i) => {
    t.onclick = () => pick(t);
    t.onkeydown = (e) => { const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (d) { e.preventDefault(); pick(tabs[(i + d + tabs.length) % tabs.length], true); } };
  });
  list.pick = pick;
});
$$('[data-demo]').forEach((a) => a.addEventListener('click', () => { const t = $('#tab-' + a.dataset.demo); if (t) t.closest('[role=tablist]').pick(t); }));
$$('[data-topic]').forEach((a) => a.addEventListener('click', () => { const s = $('#f-topic'); if (s) s.value = a.dataset.topic; }));

// Demo 1: menu
const md = $('#demo-menu');
if (md) {
  const items = JSON.parse($('#menu-data').textContent), qty = { dosa: 1, coffee: 2 }; let ta = false;
  const draw = () => {
    $('.dishes', md).innerHTML = items.map((d) => `<li><div><b${ta ? ' lang="ta"' : ''}>${ta ? d.ta : d.en}</b><span>${inr(d.p)}</span></div><div class="step"><button type="button" data-q="-1" data-id="${d.id}" aria-label="One less ${d.en}"${qty[d.id] ? '' : ' disabled'}>−</button><output>${qty[d.id] || 0}</output><button type="button" data-q="1" data-id="${d.id}" aria-label="One more ${d.en}">+</button></div></li>`).join('');
    const on = items.filter((d) => qty[d.id]), sum = on.reduce((t, d) => t + d.p * qty[d.id], 0);
    $('.bubble', md).lang = ta ? 'ta' : 'en'; $('.bubble', md).textContent = on.length ? (ta ? `வணக்கம், நான் ஆர்டர் கொடுக்க விரும்புகிறேன்.\n\nமேசை: T04\n\n${on.map((d, i) => `${i + 1}. ${d.ta} x ${qty[d.id]}: ${inr(d.p * qty[d.id])}`).join('\n')}\n\nமொத்தம்: ${inr(sum)}\n\nதயவுசெய்து இருப்பையும் இறுதித் தொகையையும் உறுதிப்படுத்தவும்.` : `Hello, I would like to place an order request.\n\nTable: T04\n\n${on.map((d, i) => `${i + 1}. ${d.en} x ${qty[d.id]}: ${inr(d.p * qty[d.id])}`).join('\n')}\n\nSubtotal: ${inr(sum)}\n\nPlease confirm availability and the final amount.`) : ta ? 'செய்தியைப் பார்க்க ஒரு உணவைச் சேர்க்கவும்.' : 'Add a dish to see the message.';
  };
  md.addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.lang) { ta = b.dataset.lang === 'ta'; $$('[data-lang]', md).forEach((x) => x.setAttribute('aria-pressed', x === b)); draw(); }
    if (b.dataset.q) { const { id, q } = b.dataset; qty[id] = Math.max(0, (qty[id] || 0) + +q); draw(); const again = $(`[data-id=${id}][data-q="${q}"]`, md); (again.disabled ? again.parentElement.lastElementChild : again).focus(); }
  });
  draw();
}

// Demo 2: event estimate
const ev = $('#demo-events form');
if (ev) {
  const draw = () => {
    const rows = $$('input:checked', ev).map((i) => [i.dataset.name, +i.value]);
    $('#est-rows').innerHTML = rows.map(([n, p]) => `<li><span>${n}</span><span>${inr(p)}</span></li>`).join('');
    $('#est-total').textContent = inr(rows.reduce((t, r) => t + r[1], 0));
  };
  ev.addEventListener('change', draw); draw();
}

// Demo 3: money log, kept in this browser only
const lf = $('#demo-life');
if (lf) {
  const KEY = 'septaspark-demo-life', start = [['Monthly salary', 'Salary', 48000], ['Groceries', 'Food', -2450], ['Gym', 'Fitness', -1500], ['Electricity', 'Bills', -1180]];
  let rows; try { rows = JSON.parse(localStorage.getItem(KEY)) } catch {} if (!Array.isArray(rows)) rows = start.slice();
  const draw = () => {
    const inc = rows.filter((r) => r[2] > 0).reduce((t, r) => t + r[2], 0), out = -rows.filter((r) => r[2] < 0).reduce((t, r) => t + r[2], 0);
    $('#l-bal').textContent = inr(inc - out).replace('₹-', '-₹'); $('#l-inc').textContent = inr(inc); $('#l-out').textContent = inr(out);
    $('.ledger', lf).innerHTML = rows.map((r, i) => `<li><span>${esc(String(r[0]))} <small>${esc(String(r[1]))}</small></span><b class="${r[2] > 0 ? 'in' : ''}">${r[2] > 0 ? '+' : '-'}${inr(Math.abs(r[2]))}</b><button type="button" data-del="${i}" aria-label="Remove ${esc(String(r[0]))}">×</button></li>`).join('');
    const cat = {}; rows.forEach((r) => { if (r[2] < 0) cat[r[1]] = (cat[r[1]] || 0) - r[2]; });
    $('.bars', lf).innerHTML = Object.entries(cat).sort((a, b) => b[1] - a[1]).map(([n, v]) => `<li><span>${esc(n)}</span><span>${inr(v)}</span><i style="--w:${Math.round((v / out) * 100)}%"></i></li>`).join('');
    try { localStorage.setItem(KEY, JSON.stringify(rows)) } catch {}
  };
  $('form', lf).addEventListener('submit', (e) => { e.preventDefault(); const d = new FormData(e.target), n = Math.round(+d.get('amount')); if (!n) return; rows.push([d.get('item').trim() || d.get('cat'), d.get('cat'), d.get('cat') === 'Salary' ? n : -n]); e.target.reset(); draw(); });
  lf.addEventListener('click', (e) => { const b = e.target.closest('[data-del],[data-reset]'); if (!b) return; b.dataset.reset !== undefined ? (rows = start.slice()) : rows.splice(+b.dataset.del, 1); draw(); });
  draw();
}

// Enquiry form: opens the visitor's own mail. Nothing is sent to a server.
const fm = $('#enquiry');
if (fm) {
  const TO = 'contact@septaspark.in', say = (t) => { $('#form-note').textContent = t; };
  const make = () => { const d = new FormData(fm), g = (k) => (d.get(k) || '').trim(); return { s: `${g('topic')}: enquiry from ${g('name')}`, b: `Name: ${g('name')}\nEmail: ${g('email')}\nBusiness or event: ${g('biz') || 'Not given'}\nAbout: ${g('topic')}\n\n${g('msg')}` }; };
  const ok = () => fm.reportValidity();
  fm.addEventListener('submit', (e) => { e.preventDefault(); const m = make(); location.href = `mailto:${TO}?subject=${encodeURIComponent(m.s)}&body=${encodeURIComponent(m.b)}`; say('Your mail app should open with the message ready. If it does not, use Gmail or Copy.'); });
  $('#by-gmail').onclick = () => { if (!ok()) return; const m = make(); open(`https://mail.google.com/mail/?view=cm&fs=1&to=${TO}&su=${encodeURIComponent(m.s)}&body=${encodeURIComponent(m.b)}`, '_blank', 'noopener'); say('Gmail opened in a new tab. Press Send there.'); };
  $('#by-copy').onclick = async () => { if (!ok()) return; const m = make(); try { await navigator.clipboard.writeText(`To: ${TO}\nSubject: ${m.s}\n\n${m.b}`); say('Copied. Paste it into any mail or chat.'); } catch { say('Copying was blocked. Please use Gmail or your mail app.'); } };
}
