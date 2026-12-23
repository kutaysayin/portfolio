/* Vitrin: gerçek uygulamaları ve canlı siteleri sayfanın içinde açar.
   Uygulamalar 1440 piksel genişlikte çalışır, çerçeveye sığacak kadar küçültülür. Tanıtımda imleç uygulamayı kendisi gezer. */
import { $, $$, h, g, M, TR, dar, sakin, uyku, gorunurluk } from './ortak.js';

const ok = () => h('span', { class: 'imlec', 'aria-hidden': 'true' }, g('svg', { viewBox: '0 0 24 24' }, g('path', { d: 'M5 2.5v17l4.6-4.3 3 6.8 3.2-1.4-3-6.7h6.2z' })));

export function vitrin(kok) {
  const adres = kok.dataset.adres, site = kok.dataset.tur === 'site', cerceve = $('.cerceve', kok), gorus = $('.gorus', kok), gir = $('.gir', kok), girYazi = $('span', gir);
  const tan = $('.tanitim', kok), tanDugme = tan && $('button', tan), tanYazi = tan && $('p', tan), tanAdim = tan && $('.adimlar', tan);
  let cer = null, yuk = null, telefon = false, kullandi = false, no = 0, oynadi = false, tur = null, olcek = 1;

  const olc = () => {
    const en = telefon ? 390 : 1440; olcek = gorus.clientWidth / en;
    if (cer) { cer.style.width = `${en}px`; cer.style.height = `${gorus.clientHeight / olcek}px`; cer.style.transform = `scale(${olcek})`; }
  };
  new ResizeObserver(olc).observe(gorus);

  function yukle(yeniden) {
    if (cer && !yeniden) return yuk;
    if (!cer) { cer = h('iframe', { title: kok.dataset.ad, tabindex: '-1', loading: 'eager', allow: 'fullscreen' }); cer.inert = true; gorus.prepend(cer); olc(); }
    kok.classList.add('yukleniyor');
    yuk = new Promise(r => { cer.addEventListener('load', async () => { await uyku(site ? 250 : 500); kok.classList.remove('yukleniyor'); kok.classList.add('yuklu'); r(); }, { once: true }); });
    const y = site ? adres : `${adres}${TR ? '?dil=tr' : ''}`;
    if (yeniden && !site) cer.contentWindow.location.replace(new URL(y, location.href)); else cer.src = y;
    return yuk;
  }
  async function kullan() {
    if (!site && dar.matches) { window.open(`${adres}${TR ? '?dil=tr' : ''}`, '_blank', 'noopener'); return; }
    dur(); if (site && !cer) girYazi.textContent = M.yukleniyor;
    await yukle(); kullandi = true; kok.classList.add('canli'); cer.inert = false; cer.removeAttribute('tabindex'); cer.focus({ preventScroll: true });
  }
  const birak = () => { if (!kok.classList.contains('canli')) return; kok.classList.remove('canli'); cer.inert = true; cer.tabIndex = -1; girYazi.textContent = M.gez; };
  gir.addEventListener('click', kullan);

  /* --- site: masaüstü ve telefon görünümü --- */
  $$('.gorunum button', kok).forEach(b => b.addEventListener('click', () => {
    telefon = b.dataset.g === 'telefon'; $$('.gorunum button', kok).forEach(x => x.setAttribute('aria-pressed', x === b));
    cerceve.classList.toggle('telefonda', telefon); olc(); kullan();
  }));
  if (site && dar.matches && innerWidth < 640) { telefon = true; cerceve.classList.add('telefonda'); $$('.gorunum button', kok).forEach(x => x.setAttribute('aria-pressed', x.dataset.g === 'telefon')); olc(); }

  /* --- tanıtım --- */
  function dur() {
    no++; $('.imlec', gorus)?.remove(); kok.classList.remove('oynar'); if (cer && !site) cer.contentWindow.tanitimda = false;
    if (tan) { tanDugme.lastChild.textContent = M.tanitim; tanYazi.textContent = kok.dataset.dene; tanAdim.replaceChildren(); }
    if (cer && !kok.classList.contains('canli')) girYazi.textContent = kok.classList.contains('gezildi') ? M.kendin : M.gez;
  }
  async function oynat() {
    const ben = ++no, gecerli = () => ben === no;
    birak(); kok.classList.add('oynar'); tanDugme.lastChild.textContent = M.durdur; oynadi = true;
    await yukle(kullandi || kok.classList.contains('gezildi')); kullandi = false; kok.classList.add('gezildi'); if (!gecerli()) return;
    tur ??= await (await fetch(`${adres}tur.json`)).json(); if (!gecerli()) return;
    cer.contentWindow.tanitimda = true; // demo.js: tanıtımın gezdiği sayfalar Geri geçmişine eklenmez
    const im = ok(); gorus.append(im); tanAdim.replaceChildren(...tur.map(() => h('i')));
    const belge = () => cer.contentDocument, pen = () => cer.contentWindow;
    const bul = async q => { for (let i = 0; i < 24 && gecerli(); i++) { const e = [...belge().querySelectorAll(q)].find(x => x.getClientRects().length); if (e) return e; await uyku(120); } return null; };
    // Öğeyi yalnız uygulamanın içinde görünür yere getirir; scrollIntoView dıştaki sayfayı da kaydırırdı.
    const yaklastir = async e => {
      const w = pen(), d = belge(), davranis = sakin.matches ? 'auto' : 'smooth'; let k = e.parentElement;
      while (k && k !== d.body && k !== d.documentElement) {
        if (k.scrollHeight > k.clientHeight + 4 && /auto|scroll/.test(w.getComputedStyle(k).overflowY)) { const r = e.getBoundingClientRect(), c = k.getBoundingClientRect(); k.scrollBy({ top: r.top - c.top - Math.max(12, (c.height - r.height) / 2), behavior: davranis }); await uyku(420); }
        k = k.parentElement;
      }
      const r = e.getBoundingClientRect(); if (r.top < 70 || r.bottom > w.innerHeight - 20) { w.scrollBy({ top: r.top - Math.max(80, (w.innerHeight - r.height) / 2), behavior: davranis }); await uyku(560); }
    };
    // İmleç hedefe gerçekten varınca döner; yavaş bilgisayarda sabit süre yetmiyordu.
    const varinca = async () => { if (sakin.matches) return uyku(60); await Promise.race([Promise.allSettled(im.getAnimations().map(a => a.finished)), uyku(1800)]); return uyku(40); };
    // İmleci öğeye götürür. Öğe bu sırada yer değiştirirse peşinden gider, yeniden çizilirse yenisini bulup onu döndürür.
    const git = async (e, q) => {
      const r = e.getBoundingClientRect(); let once = '';
      if (r.top < 70 || r.bottom > pen().innerHeight - 20) await yaklastir(e);
      for (let i = 0; i < 4 && gecerli(); i++) {
        if (!e.isConnected) e = await bul(q) ?? e;
        const k = e.getBoundingClientRect(), yer = `${(k.left + Math.min(k.width / 2, 160)) * olcek}px ${(k.top + Math.min(k.height / 2, 60)) * olcek}px`;
        if (yer === once) break;
        im.style.translate = once = yer; await varinca();
      }
      return e;
    };
    const yazdir = (e, v) => { const P = e.tagName === 'SELECT' ? pen().HTMLSelectElement : e.tagName === 'TEXTAREA' ? pen().HTMLTextAreaElement : pen().HTMLInputElement; Object.getOwnPropertyDescriptor(P.prototype, 'value').set.call(e, v); for (const o of ['input', 'change']) e.dispatchEvent(new (pen().Event)(o, { bubbles: true })); };
    const YAP = {
      dur: ms => uyku(ms),
      kaydir: async q => { const e = await bul(q); if (e) { await yaklastir(e); await uyku(250); } },
      uzerine: async q => { let e = await bul(q); if (!e) return; e = await git(e, q); const r = e.getBoundingClientRect(); for (const o of ['pointerover', 'mouseover', 'mousemove', 'mouseenter']) e.dispatchEvent(new (pen().MouseEvent)(o, { bubbles: o !== 'mouseenter', clientX: r.left + r.width / 2, clientY: r.top + r.height / 2 })); },
      tik: async q => { let e = await bul(q); if (!e || !gecerli()) return; e = await git(e, q); if (!gecerli()) return; im.classList.add('bas'); await uyku(140); e.click(); im.classList.remove('bas'); await uyku(240); },
      yaz: async (q, m) => { let e = await bul(q); if (!e) return; e = await git(e, q); for (let i = 1; i <= m.length && gecerli(); i++) { yazdir(e, m.slice(0, i)); await uyku(55); } },
      sec: async (q, v) => { let e = await bul(q); if (!e) return; e = await git(e, q); yazdir(e, v); },
      sur: async (q, son) => { let e = await bul(q); if (!e) return; e = await git(e, q); const bas = +e.value; for (let i = 1; i <= 24 && gecerli(); i++) { yazdir(e, bas + (son - bas) * i / 24); await uyku(55); } },
    };
    for (const [i, a] of tur.entries()) {
      [...tanAdim.children].forEach((x, k) => { x.className = k < i ? 'bitti' : k === i ? 'simdi' : ''; });
      tanYazi.textContent = TR ? a.tr : a.en;
      if (!sakin.matches) tanYazi.animate([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: 320, easing: 'ease-out' });
      for (const [is, ...d] of a.yap) { try { await YAP[is]?.(...d); } catch { /* uygulama o an yeniden çizilmiş olabilir, tanıtım sürer */ } if (!gecerli()) return; }
    }
    dur();
  }
  if (tan) {
    tan.hidden = false;
    tanDugme.addEventListener('click', () => (kok.classList.contains('oynar') ? dur() : oynat()));
    gorunurluk(kok, (_, oran) => {
      if (dar.matches) return;
      if (oran > .02 && !cer) yukle();
      if (oran >= .64 && !oynadi && !kullandi && !sakin.matches) oynat();
      if (oran < .05) { if (kok.classList.contains('oynar')) dur(); birak(); }
    });
  } else gorunurluk(kok, (_, oran) => { if (oran < .05) birak(); });
}
