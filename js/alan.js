/* Girişteki sinyal alanı: portreden yayılan dalga ile imlecin dalgası noktaların üstünde birbirine karışır.
   Tıklanan yerden yeni bir dalga çıkar. */
import { $, sakin } from './ortak.js';

export function alan(kahraman) {
  const c = $('.alan', kahraman), orta = $('.ag img', kahraman), x = c.getContext('2d');
  let ara = 26, W = 0, H = 0, N = new Float32Array(0), mx = 0, my = 0, acik = false, no = 0, sure = 0, kareNo = 0;
  const fare = { x: 0, y: 0, g: 0, hedef: 0 }, vurus = [];

  function boyut() {
    const r = kahraman.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 1.75), m = orta.getBoundingClientRect();
    W = r.width; H = r.height; c.width = W * d; c.height = H * d; x.setTransform(d, 0, 0, d, 0, 0);
    mx = m.left - r.left + m.width / 2; my = m.top - r.top + m.height / 2;
    const L = [];
    for (let j = 0, y = 8; y < H; y += ara * .866, j++) for (let i = j % 2 ? 0 : ara / 2; i < W; i += ara) L.push(i, y);
    N = Float32Array.from(L);
  }
  function ciz(z) {
    x.clearRect(0, 0, W, H);
    const kova = [[], [], [], [], [], [], []];
    for (let i = 0; i < N.length; i += 2) {
      const X = N[i], Y = N[i + 1], r1 = Math.hypot(X - mx, Y - my);
      let a = Math.sin(r1 * .05 - z * 2.4) / (1 + r1 / 460);
      if (fare.g > .01) { const r2 = Math.hypot(X - fare.x, Y - fare.y); if (r2 < 620) a += Math.sin(r2 * .072 - z * 4.4) * fare.g * 1.15 * Math.exp(-r2 / 190); }
      for (const v of vurus) { const yas = z - v.z, q = Math.hypot(X - v.x, Y - v.y) - yas * 460; if (q > -170 && q < 120) a += Math.exp(-q * q / 2300) * 1.7 * Math.max(0, 1 - yas / 2.4); }
      const k = Math.max(0, Math.min(.999, .5 + a * .5));
      kova[k * 7 | 0].push(X, Y, .55 + k * k * 2.6);
    }
    for (let i = 0; i < 7; i++) {
      const k = kova[i]; x.fillStyle = `rgba(159,227,214,${(.06 + i * .115).toFixed(3)})`; x.beginPath();
      for (let n = 0; n < k.length; n += 3) { x.moveTo(k[n] + k[n + 2], k[n + 1]); x.arc(k[n], k[n + 1], k[n + 2], 0, 6.283); }
      x.fill();
    }
  }
  function kare(an) {
    if (!acik) return;
    const bas = performance.now(), z = an / 1000;
    fare.g += (fare.hedef - fare.g) * .07;
    while (vurus.length && z - vurus[0].z > 2.4) vurus.shift();
    ciz(z);
    // yavaş bilgisayarda noktaları seyrelt
    sure += performance.now() - bas; if (++kareNo === 40) { if (sure / 40 > 9 && ara < 44) { ara *= 1.3; boyut(); } sure = kareNo = 0; }
    no = requestAnimationFrame(kare);
  }
  boyut();
  if (sakin.matches) { ciz(1.2); addEventListener('resize', () => { boyut(); ciz(1.2); }); return; }
  let gec; new ResizeObserver(() => { clearTimeout(gec); gec = setTimeout(boyut, 80); }).observe(kahraman);
  const ayar = v => { if (v === acik) return; acik = v; cancelAnimationFrame(no); if (v) no = requestAnimationFrame(kare); };
  let gorunur = true;
  new IntersectionObserver(L => { gorunur = L.at(-1).isIntersecting; ayar(gorunur && !document.hidden); }).observe(kahraman);
  document.addEventListener('visibilitychange', () => ayar(gorunur && !document.hidden));
  const yer = e => { const r = c.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  kahraman.addEventListener('pointermove', e => { if (e.pointerType === 'touch') return;[fare.x, fare.y] = yer(e); fare.hedef = 1; });
  kahraman.addEventListener('pointerleave', () => { fare.hedef = 0; });
  kahraman.addEventListener('click', e => { if (e.target.closest('a,button')) return; const [X, Y] = yer(e); vurus.push({ x: X, y: Y, z: performance.now() / 1000 }); if (vurus.length > 5) vurus.shift(); });
}
