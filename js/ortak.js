/* Bütün modüllerin kullandığı küçük yardımcılar. Çerçeve ve dış bağımlılık yok. */
export const $ = (q, k = document) => k.querySelector(q);
export const $$ = (q, k = document) => [...k.querySelectorAll(q)];
export const TR = document.documentElement.lang === 'tr';
export const t = (tr, en) => (TR ? tr : en);
export const M = JSON.parse($('#metin').textContent);
export const sakin = matchMedia('(prefers-reduced-motion: reduce)');
export const dar = matchMedia('(max-width: 900px)');
export const uyku = ms => new Promise(r => setTimeout(r, ms));
export const bekle = ms => uyku(sakin.matches ? Math.min(ms, 40) : ms);
export const sec = d => d[Math.floor(Math.random() * d.length)];
export const arasi = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
export const sayi = n => n.toLocaleString(TR ? 'tr-TR' : 'en-GB');
export const iki = n => String(n).padStart(2, '0');

function kur(yeni) {
  return (ad, o = {}, ...c) => {
    const e = yeni(ad);
    for (const [k, v] of Object.entries(o)) {
      if (k === 'on') for (const [n, f] of Object.entries(v)) e.addEventListener(n, f);
      else if (typeof v === 'boolean' && k.startsWith('aria-')) e.setAttribute(k, String(v));
      else if (v === true) e.setAttribute(k, '');
      else if (v !== false && v != null) e.setAttribute(k, v);
    }
    e.append(...c.flat(3).filter(x => x != null && x !== false));
    return e;
  };
}
export const h = kur(ad => document.createElement(ad));
export const g = kur(ad => document.createElementNS('http://www.w3.org/2000/svg', ad));

/* Öğe ekrana yaklaşınca bir kez çalışır. */
export function yaklasinca(el, f, pay = '500px') {
  const io = new IntersectionObserver(L => { if (L.some(k => k.isIntersecting)) { io.disconnect(); f(el); } }, { rootMargin: pay });
  io.observe(el);
}
/* Öğe görünür olunca ve gözden çıkınca haber verir. */
export function gorunurluk(el, f, esik = .05) {
  const io = new IntersectionObserver(L => f(L.at(-1).intersectionRatio >= esik, L.at(-1).intersectionRatio), { threshold: [0, esik, .35, .65] });
  io.observe(el); return io;
}

/* Sekmeli örnek penceresi */
export function pencere(kok, ad, sayfalar) {
  const kimlik = kok.dataset.ornek;
  const govde = h('div', { class: 'govde', role: 'tabpanel', tabindex: '0', id: `${kimlik}-g` });
  const sekme = sayfalar.map((s, i) => h('button', {
    type: 'button', role: 'tab', id: `${kimlik}-s${i}`, 'aria-controls': `${kimlik}-g`,
    on: {
      click: () => ac(i),
      keydown: e => {
        const y = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!y) return;
        e.preventDefault(); const n = (i + y + sayfalar.length) % sayfalar.length; ac(n); sekme[n].focus();
      },
    },
  }, s.ad));
  let acik = -1, birak = null;
  function ac(i) {
    if (birak) { birak(); birak = null; }
    acik = i;
    sekme.forEach((b, n) => { b.setAttribute('aria-selected', n === i); b.tabIndex = n === i ? 0 : -1; });
    govde.setAttribute('aria-labelledby', sekme[i].id); govde.className = 'govde';
    govde.replaceChildren(); birak = sayfalar[i].ciz(govde) || null;
  }
  kok.replaceChildren(h('div', { class: 'cubuk' }, h('span', { class: 'uyg-ad' }, ad), h('div', { class: 'sekmeler', role: 'tablist', 'aria-label': ad }, sekme)), govde);
  ac(0);
  return { ac, acik: () => acik };
}
export const rozet = (tur, yazi) => h('span', { class: `rozet r-${tur}` }, yazi);
export const dugme = (yazi, f, sinif = '') => h('button', { type: 'button', class: `dgm ${sinif}`, on: { click: f } }, yazi);

/* Öğe görünürken her karede çalışan döngü. Durdurma işlevi döner. */
export function dongu(el, f) {
  let acik = false, no = 0, son = 0;
  const kare = an => { if (!acik) return; const d = Math.min(.05, Math.max(0, (an - son) / 1000 || 0)); son = an; f(d, an / 1000); no = requestAnimationFrame(kare); };
  const io = new IntersectionObserver(L => { const v = L.at(-1).isIntersecting; if (v && !acik) { acik = true; son = performance.now(); no = requestAnimationFrame(kare); } else if (!v) { acik = false; cancelAnimationFrame(no); } });
  io.observe(el);
  return () => { acik = false; cancelAnimationFrame(no); io.disconnect(); };
}
/* Çizim alanını ekran yoğunluğuna göre ayarlar, [bağlam, en, boy] verir. */
export function tuval(c) {
  const d = Math.min(devicePixelRatio || 1, 2), en = c.clientWidth, boy = c.clientHeight;
  if (c.width !== Math.round(en * d) || c.height !== Math.round(boy * d)) { c.width = Math.round(en * d); c.height = Math.round(boy * d); }
  const x = c.getContext('2d'); x.setTransform(d, 0, 0, d, 0, 0); return [x, en, boy];
}
