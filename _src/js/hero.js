// The SeptaSpark seven-point spark, in the glossy peach material of the first site.
import { Scene, PerspectiveCamera, WebGLRenderer, AmbientLight, DirectionalLight, PointLight, Group, Shape, Path, ExtrudeGeometry, MeshPhysicalMaterial, Mesh, SphereGeometry, BufferGeometry, BufferAttribute, PointsMaterial, Points, Clock, Color, PMREMGenerator } from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

function starShape() {
  // Outline with rounded tips and valleys, so the bevel puffs it up instead of cutting facets.
  const s = new Shape(), n = 14, R = 1.5, r = 0.72, v = [];
  for (let i = 0; i < n; i++) { const a = Math.PI / 2 + (i * Math.PI) / 7, q = i % 2 ? r : R; v.push([Math.cos(a) * q, Math.sin(a) * q]); }
  const mix = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
  for (let i = 0; i < n; i++) {
    const t = i % 2 ? 0.3 : 0.14, a = mix(v[i], v[(i + n - 1) % n], t), b = mix(v[i], v[(i + 1) % n], t);
    i ? s.lineTo(...a) : s.moveTo(...a); s.quadraticCurveTo(...v[i], ...b);
  }
  s.closePath();
  const h = new Path(), k = 0.5, c = 0.33;
  h.moveTo(0, k); h.quadraticCurveTo(-c * 0.55, c * 0.55, -k, 0); h.quadraticCurveTo(-c * 0.55, -c * 0.55, 0, -k); h.quadraticCurveTo(c * 0.55, -c * 0.55, k, 0); h.quadraticCurveTo(c * 0.55, c * 0.55, 0, k);
  s.holes.push(h);
  return s;
}

export function mount(el, { still = false } = {}) {
  const scene = new Scene();
  const cam = new PerspectiveCamera(38, 1, 0.1, 100);
  cam.position.set(0, 0, 7.4);
  const gl = new WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: still });
  gl.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  el.appendChild(gl.domElement);

  scene.add(new AmbientLight(0xfff7ed, 1.1));
  const key = new DirectionalLight(0xffffff, 2.4); key.position.set(3, 6, 6); scene.add(key);
  const warm = new PointLight(0xfb923c, 26, 18); warm.position.set(3, -2, 3.5); scene.add(warm);
  const rose = new PointLight(0xfda4af, 18, 18); rose.position.set(-3.4, 1.4, 3); scene.add(rose);

  const pm = new PMREMGenerator(gl); scene.environment = pm.fromScene(new RoomEnvironment(), 0.03).texture; scene.environmentIntensity = 0.55; pm.dispose();

  const g = new Group(); scene.add(g);
  const geo = new ExtrudeGeometry(starShape(), { depth: 0.06, bevelEnabled: true, bevelThickness: 0.3, bevelSize: 0.2, bevelOffset: -0.06, bevelSegments: 20, curveSegments: 14 });
  geo.center();
  const pos = geo.attributes.position, col = new Float32Array(pos.count * 3);
  const a = new Color(0xfb7a4a), b = new Color(0xfdb45c), c = new Color();
  for (let i = 0; i < pos.count; i++) { c.lerpColors(a, b, Math.min(1, Math.max(0, (pos.getX(i) + 1.6) / 3.2))); c.toArray(col, i * 3); }
  geo.setAttribute('color', new BufferAttribute(col, 3));
  const star = new Mesh(geo, new MeshPhysicalMaterial({ vertexColors: true, emissive: 0xfed7aa, emissiveIntensity: 0.12, roughness: 0.3, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.06 }));
  g.add(star);

  const balls = [[0.3, -1.95, 1.35, -0.5, 0xfdba74], [0.19, 1.9, -1.5, 0.5, 0xfb7185], [0.13, 1.75, 1.6, 0.2, 0xea580c]].map(([r, x, y, z, color]) => {
    const m = new Mesh(new SphereGeometry(r, 32, 32), new MeshPhysicalMaterial({ color, roughness: 0.2, clearcoat: 1 }));
    m.position.set(x, y, z); m.userData.y = y; g.add(m); return m;
  });
  const P = new Float32Array(50 * 3);
  for (let i = 0; i < 50; i++) { P[i * 3] = (Math.random() - 0.5) * 6; P[i * 3 + 1] = (Math.random() - 0.5) * 5; P[i * 3 + 2] = (Math.random() - 0.5) * 3 - 1; }
  const pg = new BufferGeometry(); pg.setAttribute('position', new BufferAttribute(P, 3));
  const dots = new Points(pg, new PointsMaterial({ color: 0xea580c, size: 0.045, transparent: true, opacity: 0.35 }));
  if (!still) scene.add(dots);

  const size = () => { const w = el.clientWidth, h = el.clientHeight; if (!w || !h) return; cam.aspect = w / h; cam.updateProjectionMatrix(); gl.setSize(w, h); };
  size(); new ResizeObserver(size).observe(el);

  let mx = 0, my = 0, tx = 0, ty = 0, on = true, raf = 0;
  addEventListener('pointermove', (e) => { tx = (e.clientX / innerWidth) * 2 - 1; ty = (e.clientY / innerHeight) * 2 - 1; }, { passive: true });
  const clock = new Clock();
  const draw = (t) => {
    mx += (tx - mx) * 0.05; my += (ty - my) * 0.05;
    star.rotation.set(0.16 + my * 0.22 + Math.sin(t * 0.5) * 0.06, -0.42 + mx * 0.4 + Math.sin(t * 0.38) * 0.2, 0.1 + Math.sin(t * 0.22) * 0.12);
    g.position.y = Math.sin(t * 0.7) * 0.07;
    balls.forEach((m, i) => { m.position.y = m.userData.y + Math.sin(t * 0.9 + i * 1.7) * 0.12; });
    dots.rotation.y = t * 0.03;
    gl.render(scene, cam);
  };
  if (still) { draw(0); return; }
  const loop = () => { raf = on ? requestAnimationFrame(loop) : 0; draw(clock.getElapsedTime()); };
  new IntersectionObserver(([e]) => { on = e.isIntersecting && !document.hidden; if (on && !raf) loop(); }).observe(el);
  document.addEventListener('visibilitychange', () => { on = !document.hidden; if (on && !raf) loop(); });
  loop();
}
if (window.__still) mount(document.getElementById('s'), { still: true });
