/* Bulut verisini testlerin beklediği biçime çeviren servis: veri yolu, gerçek dönüşüm ve senaryolar. Veriler uydurmadır. */
import { h, g, t, bekle, arasi, iki, pencere, rozet, dugme } from './ortak.js';

const SIMGE = {
  cihaz: 'M8 9h16a3 3 0 0 1 3 3v9a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3v-9a3 3 0 0 1 3-3zM10 19h.01M15 19h7M11 9V4M21 9V4',
  bulut: 'M10 24a6 6 0 0 1-.6-12A8 8 0 0 1 25 13.5a5.3 5.3 0 0 1-1 10.5z', servis: 'M6 12h18l-4-4M26 20H8l4 4', test: 'M6 9l3 3 5-5M6 21l3 3 5-5M18 10h9M18 22h9',
};
const AD = { cihaz: t('Cihaz', 'Device'), bulut: t('Bulut', 'Cloud'), servis: t('Çevirici', 'Converter'), test: t('Testler', 'Tests') };
const ORNEK = `{
  "device": "demo-router",
  "slots": [
    { "time": "14:00",
      "channel": 44, "clients": 7 },
    { "time": "14:05",
      "channel": 44, "clients": 8 },
    { "time": "14:10",
      "channel": 36, "clients": 8 }
  ]
}`;
const GRUP = [
  [t('2,4 GHz', '2.4 GHz'), [t('Kanal bilgisi', 'Channel info'), t('Bant genişliği', 'Bandwidth'), t('Güç seviyesi', 'Transmit power'), t('İstemci bağlanması', 'Client joins'), t('İstemci ayrılması', 'Client leaves'), t('Sinyal gücü', 'Signal level'), t('Kanal değişimi', 'Channel change'), t('Komşu ağlar', 'Neighbor networks'), t('Kanal doluluğu', 'Channel load'), t('Trafik sayaçları', 'Traffic counters'), t('Hız bilgisi', 'Link rate'), t('Yeniden başlatma', 'After a restart'), t('Uzun süre kararlılık', 'Long-run stability')]],
  ['5 GHz', [t('Kanal bilgisi', 'Channel info'), t('80 MHz genişlik', '80 MHz width'), t('160 MHz genişlik', '160 MHz width'), t('Güç seviyesi', 'Transmit power'), t('Radar kanalı', 'Radar channel'), t('İstemci bağlanması', 'Client joins'), t('İstemci ayrılması', 'Client leaves'), t('Sinyal gücü', 'Signal level'), t('Kanal değişimi', 'Channel change'), t('Komşu ağlar', 'Neighbor networks'), t('Kanal doluluğu', 'Channel load'), t('Trafik sayaçları', 'Traffic counters'), t('Hız bilgisi', 'Link rate'), t('Bant geçişi', 'Band steering'), t('Uzun süre kararlılık', 'Long-run stability')]],
  [t('Platform', 'Platform'), [t('Cihaz kimliği', 'Device identity'), t('Yazılım sürümü', 'Firmware version'), t('Çalışma süresi', 'Uptime'), t('Bellek kullanımı', 'Memory use'), t('İşlemci yükü', 'CPU load'), t('Sıcaklık', 'Temperature'), t('Kablolu bağlantı', 'Wired port'), t('Ağ haritası', 'Network map'), t('Saat doğruluğu', 'Clock accuracy'), t('Rapor aralığı', 'Report interval')]],
];

export default kok => {
  let acik = false, dakika = 14 * 60, sayac = [0, 0], metin = ORNEK, kosuyor = false, durum = {};

  /* ---------- veri yolu ---------- */
  const yolu = kutu => {
    const bilgi = h('p', { class: 'durum-satiri', 'aria-live': 'polite' }), gunluk = h('ol', { class: 'log' }), oP = h('b'), oD = h('b');
    const dugum = (k, ek) => h('div', { class: `dugum d-${k}` }, g('svg', { viewBox: '0 0 32 32', 'aria-hidden': 'true' }, g('path', { d: SIMGE[k] })), h('b', {}, AD[k]), ek);
    const yol = h('div', { class: 'yol', role: 'img', 'aria-label': t('Veri yolu: cihaz, bulut, çevirici servis ve testler', 'Data path: device, cloud, converter service and tests') },
      dugum('cihaz', h('small', {}, t('doğrudan erişim yok', 'no direct access'))), h('span', { class: 'hat h1' }), dugum('bulut'), h('span', { class: 'hat h2' }), dugum('servis'), h('span', { class: 'hat h3' }), dugum('test'));
    const satir = (m, sinif) => { const li = h('li', { class: sinif || '' }, h('time', {}, `${iki(Math.floor(dakika / 60) % 24)}:${iki(dakika % 60)}`), h('span', {}, m)); gunluk.prepend(li); while (gunluk.children.length > 4) gunluk.lastChild.remove(); };
    const anahtar = h('button', { type: 'button', role: 'switch', class: 'anahtar', id: 'bulut-anahtar', on: { click: () => { acik = !acik; ciz(); satir(acik ? t('servis başladı', 'service started') : t('servis durdu, testler bekliyor', 'service stopped, tests are waiting')); } } }, h('i'), t('Çevirici servis', 'Converter service'));
    const ciz = () => {
      kutu.classList.toggle('acik', acik); anahtar.setAttribute('aria-checked', acik); oP.textContent = sayac[0]; oD.textContent = sayac[1];
      bilgi.textContent = acik ? t('Veri buluttan geliyor, servis onu testlerin beklediği biçime çeviriyor.', 'The data comes from the cloud and the service converts it into the format the tests expect.') : t('Cihaza doğrudan bağlanılamıyor. Testlerin çalışması için servisi açın.', 'The device cannot be reached directly. Switch the service on so that the tests can run.');
    };
    kutu.append(h('div', { class: 'arac' }, anahtar, h('p', { class: 'sayaclar' }, h('span', {}, oP, t('paket geldi', 'packages in')), h('span', {}, oD, t('dosya yazıldı', 'files written')))), yol, gunluk, bilgi);
    ciz(); satir(t('buluta 3 zaman dilimi ulaştı', '3 time slots reached the cloud'));
    let adim = 0;
    const no = setInterval(() => {
      if (document.hidden) return; adim++;
      if (adim % 2) { dakika += 15; satir(t('buluta 3 zaman dilimi ulaştı', '3 time slots reached the cloud')); if (acik) { sayac[0]++; oP.textContent = sayac[0]; } } else if (acik) { sayac[1] += 3; oD.textContent = sayac[1]; satir(t('3 dosya yazıldı, testler okuyor', '3 files written, tests are reading'), 'iyi'); }
    }, 1300);
    return () => clearInterval(no);
  };

  /* ---------- dönüşüm: yazılan JSON gerçekten çevrilir ---------- */
  const donusum = kutu => {
    const alan = h('textarea', { id: 'bulut-json', spellcheck: 'false', rows: '11', 'aria-label': t('Buluttan gelen paket', 'Package from the cloud') }); alan.value = metin;
    const dosyalar = h('ul', { class: 'dosyalar' }), bak = h('pre', { class: 'onizleme' }), bilgi = h('p', { class: 'durum-satiri', 'aria-live': 'polite' });
    const cevir = () => {
      metin = alan.value; let v; dosyalar.replaceChildren(); bak.textContent = ''; bilgi.classList.remove('uyari');
      try { v = JSON.parse(metin); } catch (e) { const k = /position (\d+)/.exec(e.message), s = k ? metin.slice(0, +k[1]).split('\n').length : null; bilgi.textContent = s ? t(`JSON okunamadı, ${s}. satıra bakın.`, `The JSON could not be read, check line ${s}.`) : t('JSON okunamadı.', 'The JSON could not be read.'); bilgi.classList.add('uyari'); return; }
      const L = Array.isArray(v?.slots) ? v.slots : null; if (!L?.length) { bilgi.textContent = t('Pakette “slots” listesi yok.', 'There is no “slots” list in the package.'); bilgi.classList.add('uyari'); return; }
      const L2 = L.slice(0, 8), dugmeler = L2.map((s, i) => h('button', { type: 'button', class: `kova k${i % 3}`, 'aria-pressed': 'false', on: { click: () => goster(i) } }, `${t('rapor', 'report')}_${String(s.time ?? i + 1).replace(/[^\w]+/g, '-')}.json`));
      const goster = i => { dugmeler.forEach((b, n) => b.setAttribute('aria-pressed', n === i)); bak.textContent = JSON.stringify({ device: v.device ?? 'demo', ...L2[i] }, null, 2); };
      dosyalar.append(...dugmeler.map((b, i) => h('li', { style: `--g:${i * 90}ms` }, b))); goster(0);
      bilgi.textContent = t(`${L2.length} zaman dilimi, kendi saatini taşıyan ${L2.length} ayrı dosya oldu.`, `${L2.length} time slots became ${L2.length} separate files, each stamped with its own time.`);
    };
    kutu.append(h('div', { class: 'arac' }, dugme(t('Çevir', 'Convert'), cevir, 'dolu'), dugme(t('Örneği geri getir', 'Restore the example'), () => { alan.value = metin = ORNEK; dosyalar.replaceChildren(); bak.textContent = ''; bilgi.classList.remove('uyari'); bilgi.textContent = bas; })),
      h('div', { class: 'donusum' }, h('div', {}, h('p', { class: 'grafik-ad' }, t('Buluttan gelen tek paket, değiştirebilirsiniz', 'One package from the cloud, you can edit it')), alan), h('div', {}, h('p', { class: 'grafik-ad' }, t('Testlerin beklediği dosyalar', 'Files the tests expect')), dosyalar, bak)), bilgi);
    const bas = t('Birkaç zaman dilimi tek paketin içinde. Testler bunu okuyamıyor.', 'Several time slots sit inside one package. The tests cannot read this.'); bilgi.textContent = bas;
  };

  /* ---------- senaryolar ---------- */
  const TUM = GRUP.flatMap(([gr, L], i) => L.map((ad, n) => ({ id: `${i}-${n}`, gr, ad })));
  const senaryolar = kutu => {
    const kutular = new Map(), ozet = h('p', { class: 'durum-satiri', 'aria-live': 'polite' });
    const yaz = () => {
      kutular.forEach((e, id) => { e.className = durum[id] || ''; }); const n = v => Object.values(durum).filter(x => x === v).length, bit = n('gec') + n('kal');
      ozet.textContent = !bit ? t('38 senaryo hazır. Bulutla çalışacak şekilde uyarlandı.', '38 scenarios ready, adapted to work with cloud data.') : t(`${bit}/38 tamamlandı: ${n('gec')} geçti, ${n('kal')} kaldı.`, `${bit}/38 finished: ${n('gec')} passed, ${n('kal')} failed.`);
    };
    const b = dugme(t('Hepsini çalıştır', 'Run them all'), async () => {
      if (kosuyor) return; kosuyor = true; b.disabled = true; durum = {}; const kalan = new Set([arasi(3, 12), arasi(16, 26)]);
      for (const [i, s] of TUM.entries()) { durum[s.id] = 'kosar'; aktif?.(); await bekle(95); durum[s.id] = kalan.has(i) ? 'kal' : 'gec'; aktif?.(); }
      kosuyor = false; aktif?.(); if (b.isConnected) b.disabled = false;
    }, 'dolu'); b.disabled = kosuyor;
    kutu.append(h('div', { class: 'arac' }, b, acik ? null : h('span', { class: 'soluk' }, t('Servis kapalı olsa da burada denenebilir.', 'You can try this even while the service is off.'))),
      h('div', { class: 'senaryo-liste' }, GRUP.map(([gr, L], i) => h('div', {}, h('p', { class: 'grafik-ad' }, gr, ' ', rozet('bos', String(L.length))), h('ul', {}, L.map((ad, n) => { const li = h('li', {}, ad); kutular.set(`${i}-${n}`, li); return li; }))))), ozet);
    aktif = yaz; yaz(); return () => { aktif = null; };
  };
  let aktif = null;

  pencere(kok, t('Bulut köprüsü', 'Cloud bridge'), [{ ad: t('Veri yolu', 'Data path'), ciz: yolu }, { ad: t('Dönüşüm', 'Conversion'), ciz: donusum }, { ad: t('Senaryolar', 'Scenarios'), ciz: senaryolar }]);
};
