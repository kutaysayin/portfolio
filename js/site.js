/* Kutay Sayın portfolyo: sayfa davranışları. Örnekler ve vitrinler ekrana yaklaşınca yüklenir. */
import { $, $$, M, TR, sakin, g, h, yaklasinca, uyku } from './ortak.js';
import { alan } from './alan.js';
import { vitrin } from './vitrin.js';

document.documentElement.classList.add('js');

/* ---------- üst çubuk: menü ve kaydırdıkça dolan sinyal ---------- */
const ust = $('.ust'), menuDugme = $('#menu-dugme'), menu = $('#menu');
const menuyuAc = a => { menuDugme.setAttribute('aria-expanded', a); menu.classList.toggle('acik', a); };
menuDugme.addEventListener('click', () => menuyuAc(menuDugme.getAttribute('aria-expanded') !== 'true'));
menu.addEventListener('click', e => { if (e.target.closest('a')) menuyuAc(false); });
addEventListener('keydown', e => { if (e.key === 'Escape' && menu.classList.contains('acik')) { menuyuAc(false); menuDugme.focus(); } });

let bekliyor = false;
const kaydi = () => {
  bekliyor = false;
  const y = scrollY, tum = document.documentElement.scrollHeight - innerHeight;
  ust.classList.toggle('kaydi', y > 12);
  ust.dataset.guc = Math.min(4, 1 + Math.floor(4 * y / Math.max(1, tum) + .02));
};
addEventListener('scroll', () => { if (!bekliyor) { bekliyor = true; requestAnimationFrame(kaydi); } }, { passive: true });
kaydi();

const menuBag = new Map($$('#menu a[href^="#"]').map(a => [a.hash.slice(1), a]));
const bolumIo = new IntersectionObserver(L => L.forEach(k => {
  if (!k.isIntersecting) return;
  menuBag.forEach((a, id) => { if (id === k.target.id) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
}), { rootMargin: '-45% 0px -50% 0px' });
$$('main > section[id]').forEach(s => bolumIo.observe(s));

/* ---------- giriş ---------- */
alan($('.kahraman'));
if (!sakin.matches) $$('.rakamlar dd').forEach(dd => {
  const yazi = dd.textContent, n = +yazi.replace(/\D/g, ''), ek = yazi.replace(/[\d.,]/g, '');
  if (n < 10) return;
  const bas = performance.now(), bicim = v => v.toLocaleString(TR ? 'tr-TR' : 'en-GB') + ek;
  const say = an => {
    const k = Math.min(1, Math.max(0, (an - bas) / 1500)), y = 1 - (1 - k) ** 4;
    dd.textContent = k < 1 ? bicim(Math.round(n * y)) : yazi;
    if (k < 1) requestAnimationFrame(say);
  };
  say(bas);
});

/* ---------- bölümler ekrana girerken belirir ---------- */
if (sakin.matches) $$('.belir').forEach(e => e.classList.add('gor'));
else {
  const io = new IntersectionObserver(L => L.forEach(k => { if (k.isIntersecting) { k.target.classList.add('gor'); io.unobserve(k.target); } }), { rootMargin: '0px 0px -9% 0px', threshold: .08 });
  $$('.belir').forEach(e => io.observe(e));
}

/* ---------- yıl çizelgesi: imlecin durduğu ayda neler yapılıyordu ---------- */
const cizelge = $('.cizelge');
if (cizelge) {
  const satir = $$('li', cizelge), aylar = JSON.parse(cizelge.dataset.aylar);
  const cizgi = h('p', { class: 'ay-cizgi', 'aria-hidden': 'true' }, h('span'));
  cizelge.append(cizgi);
  const birak = () => { cizelge.classList.remove('geziyor'); satir.forEach(x => x.classList.remove('suan')); };
  cizelge.addEventListener('pointermove', e => {
    if (e.pointerType === 'touch') return;
    const s = $('.serit', cizelge).getBoundingClientRect(), k = (e.clientX - s.left) / s.width;
    if (k < 0 || k > 1) return birak();
    const ay = Math.min(aylar.length - 1, Math.floor(k * aylar.length));
    const L = satir.filter(x => ay + 1 >= +x.style.getPropertyValue('--b') && ay + 1 < +x.style.getPropertyValue('--s'));
    satir.forEach(x => x.classList.toggle('suan', L.includes(x)));
    cizelge.classList.add('geziyor');
    cizgi.style.left = `${e.clientX - cizelge.getBoundingClientRect().left}px`;
    cizgi.classList.toggle('solda', k > .8);
    cizgi.firstChild.textContent = M[L.length > 1 ? 'yil_ay' : L.length ? 'yil_ay1' : 'yil_ay0'].replace('{ay}', aylar[ay]).replace('{n}', L.length);
  });
  cizelge.addEventListener('pointerleave', birak);
}

/* ---------- görsel penceresi ---------- */
const isik = $('#isik'), isikImg = $('img', isik), isikYazi = $('figcaption', isik);
let kareler = [], sira = 0;
const goster = n => {
  sira = (n + kareler.length) % kareler.length;
  const k = kareler[sira];
  isikImg.src = k.href; isikImg.alt = k.dataset.yazi; isikImg.width = k.dataset.en; isikImg.height = k.dataset.boy;
  isikYazi.textContent = k.dataset.yazi + (kareler.length > 1 ? ` (${sira + 1}/${kareler.length})` : '');
};
document.addEventListener('click', e => {
  const a = e.target.closest('a[data-kare]');
  if (!a || e.metaKey || e.ctrlKey) return;
  e.preventDefault();
  kareler = $$(`a[data-kare="${a.dataset.kare}"]`);
  isik.classList.toggle('tek', kareler.length < 2);
  goster(kareler.indexOf(a)); isik.showModal();
});
$('#isik-geri').addEventListener('click', () => goster(sira - 1));
$('#isik-ileri').addEventListener('click', () => goster(sira + 1));
$('#isik-kapat').addEventListener('click', () => isik.close());
isik.addEventListener('click', e => { if (e.target === isik) isik.close(); });
isik.addEventListener('keydown', e => { const y = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (y && kareler.length > 1) goster(sira + y); });

/* ---------- yetkinlikler: seçilen teknolojiden projelere çizgi ---------- */
const yk = $('#yetkinlik-alani');
if (yk) {
  const sonuc = $('#yetkinlik-sonuc'), kutu = yk.parentNode, svg = g('svg', { class: 'baglar', 'aria-hidden': 'true' });
  kutu.append(svg);
  let secili = null;
  const bagla = canli => {
    svg.replaceChildren();
    if (!secili || getComputedStyle(svg).display === 'none') return;
    const k = kutu.getBoundingClientRect(), b = secili.getBoundingClientRect();
    svg.setAttribute('viewBox', `0 0 ${k.width} ${k.height}`);
    $$('.yanar', sonuc).forEach((a, i) => {
      const r = a.getBoundingClientRect(), x1 = b.right - k.left, y1 = b.top - k.top + b.height / 2, x2 = r.left - k.left - 7, y2 = r.top - k.top + r.height / 2, o = Math.max(60, (x2 - x1) * .5);
      const yol = g('path', { d: `M${x1} ${y1}C${x1 + o} ${y1} ${x2 - o} ${y2} ${x2} ${y2}`, pathLength: 1 });
      svg.append(yol);
      if (canli && !sakin.matches) yol.animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { duration: 520, delay: i * 70, easing: 'cubic-bezier(.3,.6,.3,1)', fill: 'backwards' });
    });
  };
  yk.addEventListener('click', e => {
    const b = e.target.closest('button[data-p]');
    if (!b) return;
    const kapat = b.getAttribute('aria-pressed') === 'true', p = kapat ? [] : b.dataset.p.split(' ');
    $$('button[data-p]', yk).forEach(x => x.setAttribute('aria-pressed', !kapat && x === b));
    secili = kapat ? null : b;
    $$('a[data-is]', sonuc).forEach(a => a.classList.toggle('yanar', p.includes(a.dataset.is)));
    sonuc.classList.toggle('secili', !kapat);
    bagla(true);
  });
  new ResizeObserver(() => bagla(false)).observe(kutu);
  yaklasinca(yk, () => { if (!secili) $('button[data-p]', yk).click(); }, '-30% 0px');
}

/* ---------- iletişim ---------- */
const kop = $('#kopyala'), form = $('#form'), kose = $('.iletisim .kose');
kop.addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(kop.dataset.eposta); }
  catch { const r = document.createRange(); r.selectNodeContents($('#eposta')); getSelection().removeAllRanges(); getSelection().addRange(r); return; }
  const eski = kop.textContent;
  kop.textContent = M.kopyalandi;
  kose.classList.remove('vur'); void kose.getBoundingClientRect(); kose.classList.add('vur');
  await uyku(1800); kop.textContent = eski;
});
form.addEventListener('submit', e => {
  e.preventDefault();
  const ad = form.ad.value.trim(), mesaj = form.mesaj.value.trim();
  location.href = `mailto:${kop.dataset.eposta}?subject=${encodeURIComponent(M.konu + (ad ? ', ' + ad : ''))}&body=${encodeURIComponent(mesaj + (ad ? '\n\n' + ad : ''))}`;
});

/* ---------- görseller imlece doğru eğilir ---------- */
if (!sakin.matches && matchMedia('(hover: hover)').matches) $$('[data-egil]').forEach(e => {
  const guc = +e.dataset.egil || 8;
  e.addEventListener('pointermove', o => {
    const r = e.getBoundingClientRect(), x = (o.clientX - r.left) / r.width - .5, y = (o.clientY - r.top) / r.height - .5;
    e.style.transform = `perspective(900px) rotateX(${(-y * guc).toFixed(2)}deg) rotateY(${(x * guc).toFixed(2)}deg)`;
    e.style.setProperty('--px', `${(x + .5) * 100}%`); e.style.setProperty('--py', `${(y + .5) * 100}%`);
  });
  e.addEventListener('pointerleave', () => { e.style.transform = ''; });
});

/* ---------- vitrinler ve örnekler ---------- */
$$('.vitrin').forEach(vitrin);
$$('[data-ornek]').forEach(k => yaklasinca(k, async () => { const m = await import(`./${k.dataset.ornek}.js`); m.default(k); }, '700px'));

/* ---------- Spotify yalnız istenince yüklenir ---------- */
$$('[data-spotify]').forEach(b => b.addEventListener('click', () => {
  b.parentNode.replaceWith(h('iframe', { src: `https://open.spotify.com/embed/track/${b.dataset.spotify}`, title: 'Spotify', width: '100%', height: '152', allow: 'encrypted-media', class: 'spotify' }));
}));
