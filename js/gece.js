/* Wi-Fi 7 gece testleri: gece koşusu, çoklu bant (MLO) deneyi ve sabah raporu. Bütün sonuçlar uydurmadır. */
import { h, g, t, sakin, bekle, arasi, sayi, iki, pencere, rozet, dugme, dongu, tuval } from './ortak.js';

const SENARYO = [
  t('Ağ haritası açılıyor', 'Network map opens'), t('Cihaz adı doğru', 'Device name is right'), t('Bant bilgisi doğru', 'Band info is right'), t('Çoklu bant bağlantısı kuruluyor', 'Multi-link connects'),
  t('Trafik altında bağlantı sürüyor', 'Link holds under traffic'), t('Bir bant kapanınca geçiş', 'Falls back when a band drops'), t('320 MHz görünüyor', '320 MHz is shown'), t('Bulut verisi güncel', 'Cloud data is current'),
  t('Bulut ve ekran aynı', 'Cloud and screen agree'), t('Yeni istemci listeleniyor', 'New client is listed'), t('Ayrılan istemci düşüyor', 'Departed client is removed'), t('Yeniden başlatma sonrası', 'After a restart'),
  t('Kanal değişimi', 'Channel change'), t('Sinyal gücü tutarlı', 'Signal level is consistent'), t('Hız eşiği', 'Speed threshold')];
const KAYNAK = [t('Ürün', 'Product'), t('Test kodu', 'Test code'), t('Ortam', 'Environment')];
const NEDEN = [
  t('Ekrandaki değer ile cihazın bildirdiği değer farklı.', 'The value on screen differs from what the device reported.'),
  t('Ekran değişmiş, test eski düğmeyi arıyor.', 'The screen changed and the test looks for the old button.'),
  t('Test sırasında istemcinin bağlantısı kesilmiş.', 'The client lost its connection during the test.')];

// on beş yıldız bir Wi-Fi işareti çizer: ortadaki nokta ve üç yay
const YAY = [[0, [0]], [46, [-140, -90, -40]], [92, [-143, -116.5, -90, -63.5, -37]], [138, [-145, -123, -101, -79, -57, -35]]];
const YILDIZ = YAY.flatMap(([r, L]) => L.map(a => [320 + r * Math.cos(a * Math.PI / 180), 204 + r * Math.sin(a * Math.PI / 180)]));
YILDIZ[0] = [320, 204];
const HAT = [[1, 2], [2, 3], [4, 5], [5, 6], [6, 7], [7, 8], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14]];
const yildiz = (x, y, r) => `M${x} ${y - r}Q${x + r * .16} ${y - r * .16} ${x + r} ${y}Q${x + r * .16} ${y + r * .16} ${x} ${y + r}Q${x - r * .16} ${y + r * .16} ${x - r} ${y}Q${x - r * .16} ${y - r * .16} ${x} ${y - r}Z`;

export default kok => {
  let durum = Array(15).fill(''), kosuyor = false, sonuc = null, sahne = null;

  /* ---------- gece ---------- */
  const gece = kutu => {
    const yl = YILDIZ.map(([x, y]) => g('path', { d: yildiz(x, y, 12), class: 'yildiz' }));
    const hat = HAT.map(([a, b]) => g('line', { x1: YILDIZ[a][0], y1: YILDIZ[a][1], x2: YILDIZ[b][0], y2: YILDIZ[b][1], class: 'baglanti-hat' }));
    let tohum = 7; const rast = () => (tohum = (tohum * 16807) % 2147483647) / 2147483647;
    const toz = Array.from({ length: 74 }, () => g('circle', { cx: rast() * 640, cy: rast() * 214, r: .6 + rast() * .9, class: 'toz', style: `animation-delay:${(-rast() * 5).toFixed(2)}s` }));
    const ay = g('path', { class: 'ay', d: 'M1 -17A17 17 0 1 0 14.7 8.6A14.5 14.5 0 1 1 1 -17Z' }), saat = g('text', { x: 24, y: 292, class: 'saat' }, '01:00');
    const pencereIsik = g('rect', { x: 549, y: 240, width: 14, height: 22, class: 'pencere' });
    const resim = g('svg', { viewBox: '0 0 640 312', role: 'img', 'aria-label': t('Gece gökyüzünde Wi-Fi işareti biçiminde dizilmiş 15 yıldız, her biri bir test', 'Fifteen stars in the shape of a Wi-Fi symbol, each one a test'), class: 'gokyuzu' },
      toz, ay, hat, yl,
      g('path', { d: 'M0 240C90 206 170 226 250 236S430 204 520 224 610 236 640 226V312H0Z', class: 'tepe1' }), g('path', { d: 'M0 272C120 242 210 266 330 262S540 238 640 258V312H0Z', class: 'tepe2' }),
      g('g', { class: 'ev' }, g('path', { d: 'M530 262V232L556 212L582 232V262Z' }), pencereIsik), saat);
    const bilgi = h('p', { class: 'durum-satiri', 'aria-live': 'polite' }), kutular = h('div', { class: 'ayrim' });
    const s = {
      yer(k) {
        const a = Math.PI * (1 - k), d = 60 + Math.round(k * 280);
        ay.setAttribute('transform', `translate(${320 + 276 * Math.cos(a)} ${236 - 204 * Math.sin(a)})`); saat.textContent = `${iki(Math.floor(d / 60))}:${iki(d % 60)}`;
        resim.style.setProperty('--safak', Math.max(0, (k - .72) / .28));
      },
      boya() {
        yl.forEach((e, i) => e.setAttribute('class', `yildiz ${durum[i]}`));
        const bit = i => durum[i] === 'gec' || durum[i] === 'kal';
        hat.forEach((e, i) => { const [a, b] = HAT[i]; e.setAttribute('class', `baglanti-hat${bit(a) && bit(b) ? (durum[a] === 'gec' && durum[b] === 'gec' ? ' gec' : ' kal') : ''}`); });
      },
      ozet() {
        kutular.replaceChildren(...KAYNAK.map((ad, i) => h('div', {}, h('b', {}, sonuc && !kosuyor ? String(sonuc.filter(x => x.tur === i).length) : '–'), ad)));
        bilgi.textContent = sonuc && !kosuyor ? t(`${15 - sonuc.length} geçti, ${sonuc.length} kaldı. Hataların kaynağı:`, `${15 - sonuc.length} passed, ${sonuc.length} failed. Where the failures came from:`) : t('15 senaryo sırada. Her yıldız bir test.', '15 scenarios in the queue. Each star is a test.');
      },
      yaz(m) { bilgi.textContent = m; },
    };
    const b = dugme(sonuc ? t('Yeni bir gece', 'Another night') : t('Geceyi başlat', 'Start the night'), baslat, 'dolu');
    b.disabled = kosuyor; s.b = b; sahne = s;
    kutu.append(resim, h('div', { class: 'arac' }, b, bilgi), kutular);
    s.boya(); s.ozet(); s.yer(sonuc ? 1 : 0);
    return () => { if (sahne === s) sahne = null; };
  };
  async function baslat() {
    if (kosuyor) return;
    kosuyor = true; durum = Array(15).fill(''); sahne.b.disabled = true; sahne.boya(); sahne.ozet();
    const kalan = new Set(); while (kalan.size < 3) kalan.add(arasi(1, 14));
    for (let i = 0; i < 15; i++) {
      durum[i] = 'kosar'; sahne?.boya(); sahne?.yer(i / 14); sahne?.yaz(`${i + 1}/15  ${SENARYO[i]}`);
      await bekle(sakin.matches ? 20 : 330); durum[i] = kalan.has(i) ? 'kal' : 'gec'; sahne?.boya();
    }
    const tur = [0, 1, 2].sort(() => Math.random() - .5); if (Math.random() < .5) tur[2] = tur[1];
    sonuc = [...kalan].sort((a, c) => a - c).map((i, k) => ({ i, tur: tur[k] })); kosuyor = false;
    if (sahne) p.ac(0);
  }

  /* ---------- çoklu bant bağlantısı ---------- */
  const BANT = [
    { ad: t('2,4 GHz', '2.4 GHz'), hiz: 300, renk: '#ffd88a', acik: true }, { ad: '5 GHz', hiz: 1400, renk: '#9fe3d6', acik: true }, { ad: '6 GHz', hiz: 2700, renk: '#8ec5ff', acik: true }];
  let mlo = true, etkin = 2, kopuk = 0, anlik = 0, gecmis = Array(150).fill(0), birik = 0;
  const coklu = kutu => {
    const c = h('canvas', { class: 'mlo', role: 'img', 'aria-label': t('Router ile telefon arasında üç banttan akan veri', 'Data flowing over three bands between router and phone') }), hiz = h('b', { class: 'rakam' }), yazi = h('span', {}), c2 = h('canvas', { class: 'mlo-grafik', 'aria-hidden': 'true' });
    const paket = BANT.map(() => []), sayac = [0, 0, 0];
    const tus = BANT.map((b, i) => h('button', { type: 'button', class: 'bant', style: `--r:${b.renk}`, 'aria-pressed': b.acik, on: { click: () => { b.acik = !b.acik; tus[i].setAttribute('aria-pressed', b.acik); if (!mlo && i === etkin && !b.acik) { kopuk = 2.6; } secimYap(); } } }, b.ad));
    const secimYap = () => { if (!mlo && kopuk <= 0 && !(BANT[etkin].acik)) kopuk = 2.6; };
    const kip = [true, false].map(v => h('button', { type: 'button', class: 'cip', 'aria-pressed': mlo === v, on: { click: () => { mlo = v; kopuk = 0; etkin = [2, 1, 0].find(i => BANT[i].acik) ?? 2; kip.forEach((x, i) => x.setAttribute('aria-pressed', (i === 0) === v)); } } }, v ? t('Wi-Fi 7, üç bant birden', 'Wi-Fi 7, all bands at once') : t('Eskisi gibi, tek bant', 'The old way, one band')));
    kutu.append(h('div', { class: 'arac cipler' }, kip), c, h('div', { class: 'mlo-alt' }, h('p', { class: 'mlo-hiz' }, hiz, yazi), c2), h('div', { class: 'arac bantlar' }, h('span', { class: 'soluk' }, t('Bir bandı kapatın:', 'Switch a band off:')), tus));
    const yol = (i, W, H, k) => { const x1 = 92, x2 = W - 86, y = H / 2, s = (i - 1) * H * .54, u = 1 - k; return [x1 * u * u * u + 3 * (x1 + (x2 - x1) * .3) * u * u * k + 3 * (x1 + (x2 - x1) * .7) * u * k * k + x2 * k * k * k, y * u * u * u + 3 * (y + s) * u * u * k + 3 * (y + s) * u * k * k + y * k * k * k]; };
    const calisan = i => BANT[i].acik && (mlo || (i === etkin && kopuk <= 0));
    return dongu(c, d => {
      if (!mlo) { if (kopuk > 0) { kopuk -= d; if (kopuk <= 0) etkin = [2, 1, 0].find(i => BANT[i].acik) ?? etkin; } }
      const hedef = BANT.reduce((a, b, i) => a + (calisan(i) ? b.hiz * .84 : 0), 0); anlik += (hedef - anlik) * Math.min(1, d * (hedef < anlik ? 9 : 3.2));
      const goster = Math.max(0, anlik + (hedef ? Math.sin(performance.now() / 210) * hedef * .018 : 0));
      hiz.textContent = `${sayi(Math.round(goster / 10) * 10)} Mb/s`; const yok = !BANT.some(b => b.acik), kop = !mlo && kopuk > 0;
      yazi.textContent = yok ? t('Bütün bantlar kapalı.', 'All bands are off.') : kop ? t('Bağlantı koptu, yeniden kuruluyor.', 'Connection lost, reconnecting.') : mlo ? t('Bir bant gitse de bağlantı sürüyor.', 'The link survives when a band drops.') : t(`Yalnız ${BANT[etkin].ad} kullanılıyor.`, `Only ${BANT[etkin].ad} is in use.`);
      yazi.classList.toggle('kotu', yok || kop);
      const [x, W, H] = tuval(c); x.clearRect(0, 0, W, H);
      BANT.forEach((b, i) => {
        const v = calisan(i); x.strokeStyle = b.renk; x.globalAlpha = v ? .42 : .13; x.lineWidth = v ? 2.5 : 1.5; x.setLineDash(v ? [] : [4, 7]); x.beginPath(); for (let k = 0; k <= 1.001; k += .05) { const [a, y] = yol(i, W, H, k); k ? x.lineTo(a, y) : x.moveTo(a, y); } x.stroke(); x.setLineDash([]);
        sayac[i] += d * (v ? 3 + b.hiz / 190 : 0); while (sayac[i] > 1) { sayac[i]--; paket[i].push({ k: 0, h: .42 + Math.random() * .16, s: Math.random() * 6 - 3 }); }
        x.globalAlpha = 1; x.fillStyle = b.renk; paket[i] = paket[i].filter(p => { p.k += d * p.h; if (!v) p.k += d * .5; if (p.k >= 1) return false; const [a, y] = yol(i, W, H, p.k); x.globalAlpha = v ? 1 : .25; x.beginPath(); x.arc(a, y + p.s, 3.1, 0, 7); x.fill(); return true; });
        const [ax, ay] = yol(i, W, H, .5); x.globalAlpha = v ? 1 : .5; x.font = '600 14px Figtree,sans-serif'; x.textAlign = 'center'; const gen = x.measureText(b.ad).width + 20; x.fillStyle = '#061f27'; x.fillRect(ax - gen / 2, ay - 13, gen, 26); x.fillStyle = b.renk; x.fillText(b.ad, ax, ay + 5);
      });
      x.globalAlpha = 1; x.strokeStyle = '#eaf6f3'; x.fillStyle = '#eaf6f3'; x.lineWidth = 2.5; x.lineCap = 'round'; const y = H / 2;
      x.beginPath(); x.roundRect(32, y - 18, 58, 36, 9); x.stroke(); for (const a of [44, 61, 78]) { x.beginPath(); x.moveTo(a, y - 19); x.lineTo(a, y - 38); x.stroke(); } x.beginPath(); x.arc(46, y, 3, 0, 7); x.fill();
      x.beginPath(); x.roundRect(W - 82, y - 40, 44, 80, 9); x.stroke(); x.beginPath(); x.moveTo(W - 66, y + 31); x.lineTo(W - 54, y + 31); x.stroke();
      birik += d; while (birik > .08) { birik -= .08; gecmis.push(goster); gecmis.shift(); }
      const [z, w2, h2] = tuval(c2); z.clearRect(0, 0, w2, h2); z.beginPath(); gecmis.forEach((v, i) => { const a = i / 149 * w2, b = h2 - 3 - v / 3900 * (h2 - 8); i ? z.lineTo(a, b) : z.moveTo(a, b); });
      z.strokeStyle = kop || yok ? '#ff7a5c' : '#9fe3d6'; z.lineWidth = 2; z.stroke(); z.lineTo(w2, h2); z.lineTo(0, h2); z.closePath(); z.fillStyle = kop || yok ? 'rgba(255,122,92,.18)' : 'rgba(159,227,214,.16)'; z.fill();
    });
  };

  /* ---------- sabah raporu ---------- */
  const rapor = kutu => {
    if (!sonuc) { kutu.append(h('p', { class: 'bosluk' }, t('Rapor için önce geceyi başlatın.', 'Start the night first to get a report.')), dugme(t('Geceye git', 'Go to the night'), () => p.ac(0), 'dolu')); return; }
    const sirali = SENARYO.map((ad, i) => ({ ad, k: sonuc.find(x => x.i === i) })).sort((a, b) => !!b.k - !!a.k);
    kutu.append(h('table', { class: 'tablo' }, h('thead', {}, h('tr', {}, [t('Senaryo', 'Scenario'), t('Sonuç', 'Result'), t('Kaynak', 'Source')].map(x => h('th', {}, x)))),
      h('tbody', {}, sirali.map(({ ad, k }) => h('tr', { class: k ? 'fark' : '' }, h('td', {}, ad, k && h('small', {}, NEDEN[k.tur])), h('td', {}, rozet(k ? 'kotu' : 'iyi', k ? t('Kaldı', 'Failed') : t('Geçti', 'Passed'))), h('td', {}, k ? h('b', {}, KAYNAK[k.tur]) : ''))))));
  };

  const p = pencere(kok, t('Gece testleri', 'Nightly tests'), [{ ad: t('Gece', 'Night'), ciz: gece }, { ad: t('Çoklu bant', 'Multi-link'), ciz: coklu }, { ad: t('Sabah raporu', 'Morning report'), ciz: rapor }]);
};
