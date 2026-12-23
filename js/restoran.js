/* Restoran otomasyonu: Tkinter ile yazılan masaüstü uygulamasının ekranları, tarayıcıda yeniden. Üç rol aynı veriyi görür. */
import { h, g, t, TR, sayi, iki, sakin } from './ortak.js';

const gun = n => { const d = new Date(); d.setDate(d.getDate() + n); return `${d.getFullYear()}-${iki(d.getMonth() + 1)}-${iki(d.getDate())}`; };
const saat = () => { const d = new Date(); return `${iki(d.getHours())}:${iki(d.getMinutes())}`; };
const TL = n => `${sayi(n)} TL`;
const kucuk = s => s.toLocaleLowerCase(TR ? 'tr' : 'en');
const KAT = [t('Yemek', 'Food'), t('İçecek', 'Drinks'), t('Tatlı', 'Desserts')];
const DURUM = [t('Hazırlanıyor', 'Being prepared'), t('Hazır', 'Ready'), t('Teslim edildi', 'Delivered'), t('İptal', 'Cancelled')];
const REZ = [t('Onay bekliyor', 'Waiting for approval'), t('Onaylandı', 'Approved'), t('Reddedildi', 'Rejected')];
const ROL = {
  musteri: { ad: t('Müşteri', 'Customer'), giris: t('MÜŞTERİ GİRİŞİ', 'CUSTOMER SIGN-IN'), renk: 'mavi', kisi: 'ahmet' },
  personel: { ad: t('Personel', 'Staff'), giris: t('PERSONEL GİRİŞİ', 'STAFF SIGN-IN'), renk: 'turuncu', kisi: t('personel', 'staff') },
  admin: { ad: t('Yönetici', 'Manager'), giris: t('ADMİN GİRİŞİ', 'ADMIN SIGN-IN'), renk: 'kirmizi', kisi: 'admin' },
};
const tuy = () => g('svg', { viewBox: '0 0 24 24', class: 'tuy', 'aria-hidden': 'true' }, g('path', { d: 'M20.500 2.500C13 3 8 7.500 7.200 14.200L4 21l1.400.5 2.700-5.600c6.300-.3 11.600-5.200 12.400-13.400z' }));

export default kok => {
  const urunler = [[t('Köfte', 'Meatballs'), 200, 0], [t('Tavuk Sote', 'Chicken Sauté'), 180, 0], [t('Kola', 'Cola'), 40, 1], [t('Su', 'Water'), 10, 1], [t('Sütlaç', 'Rice Pudding'), 90, 2]].map(([ad, fiyat, kat], i) => ({ id: i + 1, ad, fiyat, kat, aktif: true }));
  const siparisler = [{ no: 2, masa: 4, durum: 0, kalem: [[2, 2], [4, 2]], tutar: 380, saat: '19:40', not: '' }, { no: 1, masa: 1, durum: 2, kalem: [[1, 1], [3, 1]], tutar: 240, saat: '18:55', not: '', kim: 'ahmet' }];
  const rezler = [{ no: 1, gun: gun(1), saat: '19:00', kisi: 2, durum: 0, not: t('Pencere kenarı', 'By the window'), kim: 'ahmet' }];
  const sepet = new Map(), oturum = {}, uyeler = ['ahmet'], yeni = { musteri: 0, personel: 0, admin: 0 };
  const bul = id => urunler.find(u => u.id === id), kalemYaz = L => L.map(([id, n]) => `${bul(id).ad} x${n}`).join(', ');

  const pen = h('div', { class: 'tk', tabindex: '-1' }), masa = h('div', { class: 'masa' });
  const simge = h('button', { type: 'button', class: 'masa-simge', hidden: true, on: { click: () => giris() } }, tuy(), t('Restoran Otomasyonu', 'Restaurant App'));
  const rolD = Object.entries(ROL).map(([k, r]) => [k, h('button', { type: 'button', on: { click: () => git(k) } }, r.ad, h('b'))]);
  masa.append(simge, pen, h('div', { class: 'gorev', role: 'group', 'aria-label': t('Görev çubuğu', 'Taskbar') }, h('button', { type: 'button', 'aria-label': t('Giriş ekranı', 'Start screen'), on: { click: () => giris() } }, tuy()), rolD.map(x => x[1])));
  kok.replaceChildren(masa);

  let acikRol = '';
  const gorev = rol => { if (rol !== undefined) { acikRol = rol; if (rol) yeni[rol] = 0; } rolD.forEach(([k, b]) => { b.classList.toggle('acik', k === acikRol); b.lastChild.textContent = yeni[k] || ''; }); };
  const haber = rol => { if (acikRol === rol) return; yeni[rol]++; gorev(); const b = rolD.find(x => x[0] === rol)[1].lastChild; if (!sakin.matches) b.animate([{ transform: 'scale(.2)' }, { transform: 'scale(1.5)' }, { transform: 'scale(1)' }], { duration: 420, easing: 'ease-out' }); };
  const git = k => (oturum[k] ? PANEL[k]() : girisYap(k));
  const dgm = (yazi, renk, f, ek = {}) => h('button', { type: 'button', class: `tk-d ${renk}`, on: { click: f }, ...ek }, yazi);

  let ilk = true;
  function pencereAc(baslik, sinif, rol, kapa, ...ic) {
    pen.className = `tk ${sinif}`; pen.hidden = false; simge.hidden = true; gorev(rol);
    pen.replaceChildren(h('div', { class: 'tk-cubuk' }, tuy(), h('span', {}, baslik), h('button', { type: 'button', 'aria-label': t('Pencereyi kapat', 'Close the window'), on: { click: kapa } }, '×')), ...ic);
    if (ilk) { ilk = false; return; }
    if (!sakin.matches) pen.animate([{ opacity: 0, transform: 'translateY(12px) scale(.97)' }, { opacity: 1, transform: 'none' }], { duration: 220, easing: 'ease-out' });
    pen.focus({ preventScroll: true });
  }
  const kucult = () => {
    const bitir = () => { pen.hidden = true; simge.hidden = false; gorev(''); simge.focus({ preventScroll: true }); };
    if (sakin.matches) return bitir();
    pen.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(60%) scale(.3)' }], { duration: 240, easing: 'ease-in' }).finished.then(bitir);
  };
  /* Uygulamanın kendi mesaj kutusu */
  function kutu(baslik, ic, dugmeler = [[t('Tamam', 'OK'), 'acik-d', null]]) {
    const onceki = document.activeElement, perde = h('div', { class: 'tk-perde' }), kapa = f => { perde.remove(); onceki?.focus?.({ preventScroll: true }); f?.(); };
    perde.append(h('form', { class: 'tk-kutu', role: 'dialog', 'aria-label': baslik, on: { submit: e => { e.preventDefault(); kapa(dugmeler[0][2]); }, keydown: e => { if (e.key === 'Escape') { e.stopPropagation(); kapa(); } } } },
      h('p', { class: 'tk-kutu-ad' }, baslik), h('div', { class: 'tk-kutu-ic' }, ic), h('p', { class: 'tk-dz' }, dugmeler.map(([yazi, renk, f], i) => h('button', { type: i ? 'button' : 'submit', class: `tk-d ${renk}`, on: i ? { click: () => kapa(f) } : {} }, yazi)))));
    pen.append(perde); (perde.querySelector('input,select') || perde.querySelector('.tk-d')).focus({ preventScroll: true });
  }
  /* Tkinter Listbox karşılığı: tıkla, ok tuşlarıyla gez, çift tıkla ya da Enter ile uygula */
  let no = 0;
  function liste(ad, satirlar, { bos = '', secince, uygula, sinif = '' } = {}) {
    const kim = `rl${++no}`; let sec = null;
    const ul = h('ul', { class: `tk-liste ${sinif}`, role: 'listbox', tabindex: '0', 'aria-label': ad, on: { keydown: e => {
      const L = satirlar(), i = L.findIndex(x => x.id === sec), y = { ArrowDown: 1, ArrowUp: -1 }[e.key];
      if (y && L.length) { e.preventDefault(); isaretle(L[Math.max(0, Math.min(L.length - 1, i + y))].id); } else if (e.key === 'Enter' && uygula) { e.preventDefault(); uygula(); }
    } } });
    const isaretle = id => { sec = id; ciz(); secince?.(id); };
    const ciz = () => {
      const L = satirlar(); if (!L.some(x => x.id === sec)) sec = null;
      ul.replaceChildren(...(L.length ? L.map(x => h('li', { role: 'option', id: `${kim}-${x.id}`, 'aria-selected': x.id === sec, class: x.sinif || '', on: { click: () => isaretle(x.id), dblclick: () => uygula?.() } }, x.yazi)) : [h('li', { role: 'option', 'aria-disabled': 'true', class: 'bos' }, bos)]));
      if (sec == null) ul.removeAttribute('aria-activedescendant'); else ul.setAttribute('aria-activedescendant', `${kim}-${sec}`);
    };
    ciz(); return { ul, ciz, sec: () => sec, isaretle };
  }
  const durumSatiri = () => { const p = h('p', { class: 'tk-durum', 'aria-live': 'polite' }); return [p, m => { p.textContent = m; }]; };
  const alanlar = (...L) => L.map(([yazi, el]) => h('label', { class: 'tk-alan' }, h('span', {}, yazi), el));
  const secim = (L, v = 0) => { const s = h('select', {}, L.map((x, i) => h('option', { value: i }, x))); s.value = v; return s; };

  /* ---------- giriş ekranları ---------- */
  function giris() {
    pencereAc(t('Ana Giriş Ekranı', 'Main Sign-in'), 'tk-giris', '', kucult, h('div', { class: 'tk-ic' }, h('p', { class: 'tk-ad' }, t('RESTORAN OTOMASYONU', 'RESTAURANT APP')), h('p', { class: 'tk-alt' }, t('Sipariş • Menü • Rezervasyon', 'Orders • Menu • Reservations')),
      Object.entries(ROL).map(([k, r]) => dgm(r.giris, `${r.renk} buyuk-d`, () => git(k))), dgm(t('ÇIKIŞ', 'EXIT'), 'gri', kucult)));
  }
  function girisYap(rol, kayit) {
    const r = ROL[rol], ad = h('input', { value: kayit ? '' : r.kisi, autocomplete: 'off', maxlength: '18', spellcheck: 'false' }), sifre = h('input', { value: kayit ? '' : 'demo', class: 'gizli-yazi', autocomplete: 'off', maxlength: '18', spellcheck: 'false' }), [durum, yaz] = durumSatiri();
    pencereAc(kayit ? t('Kayıt Ol', 'Create Account') : t('Giriş Yap', 'Sign In'), 'tk-form', '', giris, h('form', { class: 'tk-ic', novalidate: true, on: { submit: e => {
      e.preventDefault(); const v = ad.value.trim(); if (!v || !sifre.value) return yaz(t('Kullanıcı adı ve şifre gerekli.', 'A user name and password are required.'));
      if (kayit && !uyeler.includes(v)) uyeler.push(v); oturum[rol] = v; PANEL[rol]();
    } } }, h('p', { class: 'tk-ad' }, kayit ? t('KAYIT OL', 'CREATE ACCOUNT') : r.giris), alanlar([t('Kullanıcı Adı / Email:', 'User name / Email:'), ad], [t('Şifre:', 'Password:'), sifre]),
      h('button', { type: 'submit', class: 'tk-d yesil orta-d' }, kayit ? t('KAYDI TAMAMLA', 'FINISH') : t('GİRİŞ YAP', 'SIGN IN')), rol === 'musteri' && !kayit && dgm(t('KAYIT OL', 'CREATE ACCOUNT'), 'mavi orta-d', () => girisYap(rol, true)), h('p', { class: 'tk-soluk' }, kayit ? t('Bu bir örnek, yazdığınız hiçbir yere gönderilmez.', 'This is a demo, nothing you type is sent anywhere.') : t('Alanlar örnek hesapla dolu, doğrudan giriş yapabilirsiniz.', 'The fields hold a sample account, you can sign in right away.'))), durum);
  }

  /* ---------- müşteri ---------- */
  function musteri(sayfa = 'menu') {
    const [durum, yaz] = durumSatiri(), ic = h('div', { class: `tk-ic m-${sayfa}` });
    const ust = [['menu', t('MENÜ & SİPARİŞ', 'MENU & ORDER'), 'sari'], ['gecmis', t('SİPARİŞLERİM', 'MY ORDERS'), 'turuncu'], ['rez', t('REZERVASYON', 'RESERVATION'), 'mor']].map(([k, ad, renk]) => dgm(ad, renk, () => musteri(k), { 'aria-current': k === sayfa ? 'page' : null }));
    if (sayfa === 'menu') {
      let kat = null, ara = '';
      const secili = h('p', { class: 'tk-secili' }), toplam = h('p', { class: 'tk-toplam' });
      const seciliYaz = () => { const u = bul(uL.sec()); secili.textContent = `${t('Seçili ürün', 'Selected item')}: ${u ? `${u.ad} (${TL(u.fiyat)})` : '-'}`; };
      const tutar = () => [...sepet].reduce((a, [id, n]) => a + bul(id).fiyat * n, 0), topla = () => { toplam.textContent = `${t('TOPLAM', 'TOTAL')}: ${TL(tutar())}`; };
      const ekle = () => {
        const u = bul(uL.sec()); if (!u) return yaz(t('Önce listeden bir ürün seçin.', 'Pick an item from the list first.'));
        sepet.set(u.id, (sepet.get(u.id) || 0) + 1); ucur(uL.ul.querySelector('[aria-selected=true]'), sL.ul, u.ad); sL.ciz(); topla(); yaz(t(`${u.ad} sepete eklendi.`, `${u.ad} added to the basket.`));
      };
      const cikar = () => { const id = sL.sec() ?? [...sepet.keys()].at(-1); if (id == null) return yaz(t('Sepet zaten boş.', 'The basket is already empty.')); const n = sepet.get(id) - 1; if (n) sepet.set(id, n); else sepet.delete(id); sL.ciz(); topla(); yaz(t(`${bul(id).ad} sepetten çıkarıldı.`, `${bul(id).ad} removed from the basket.`)); };
      const kL = liste(t('Kategoriler', 'Categories'), () => KAT.map((ad, i) => ({ id: i, yazi: ad })), { sinif: 'kat', secince: id => { kat = id; ara = arama.value = ''; uL.ciz(); seciliYaz(); yaz(t(`${KAT[id]} listelendi.`, `${KAT[id]} listed.`)); } });
      const uL = liste(t('Ürünler', 'Items'), () => urunler.filter(u => u.aktif && (kat == null || u.kat === kat) && kucuk(u.ad).includes(ara)).map(u => ({ id: u.id, yazi: `${u.ad} - ${TL(u.fiyat)}` })), { bos: t('Bu aramada ürün yok.', 'No item matches.'), secince: seciliYaz, uygula: ekle });
      const sL = liste(t('Sepetim', 'My basket'), () => [...sepet].map(([id, n]) => ({ id, yazi: `${bul(id).ad} x${n}` })), { bos: t('Sepet boş', 'The basket is empty'), sinif: 'sepet-l' });
      const arama = h('input', { 'aria-label': t('Ürün ara', 'Search items'), autocomplete: 'off' });
      const araYap = () => { ara = kucuk(arama.value.trim()); kat = null; uL.ciz(); seciliYaz(); yaz(t('Ürün araması yapıldı.', 'Search finished.')); };
      const onayla = () => {
        if (!sepet.size) return yaz(t('Önce sepete ürün ekleyin.', 'Add something to the basket first.'));
        const s = { no: siparisler[0].no + 1, masa: 2, durum: 0, kalem: [...sepet], tutar: tutar(), saat: saat(), not: '', kim: oturum.musteri };
        siparisler.unshift(s); sepet.clear(); sL.ciz(); topla(); haber('personel'); yaz(t(`Sipariş ${s.no} mutfağa iletildi.`, `Order ${s.no} sent to the kitchen.`));
        kutu(t('Sipariş alındı', 'Order received'), h('p', {}, t(`Sipariş ${s.no}, ${TL(s.tutar)}. Personel ekranında da göründü.`, `Order ${s.no}, ${TL(s.tutar)}. It is now on the staff screen too.`)), [[t('Personele geç', 'Go to staff'), 'turuncu', () => { oturum.personel ??= ROL.personel.kisi; personel(); }], [t('Tamam', 'OK'), 'acik-d', null]]);
      };
      ic.append(h('div', { class: 'tk-kat' }, h('p', { class: 'tk-bas' }, t('KATEGORİLER', 'CATEGORIES')), kL.ul), h('div', { class: 'tk-urun' },
        h('form', { class: 'tk-ara', on: { submit: e => { e.preventDefault(); araYap(); } } }, h('span', {}, t('Ürün Ara:', 'Search:')), arama, h('button', { type: 'submit', class: 'tk-d mavi' }, t('BUL', 'FIND')), dgm(t('TEMİZLE', 'CLEAR'), 'acik-d', () => { arama.value = ''; araYap(); })),
        h('p', { class: 'tk-bas sola' }, t('Ürünler', 'Items')), uL.ul, secili, h('p', { class: 'tk-dz' }, dgm(t('SEPETE EKLE (+)', 'ADD TO BASKET (+)'), 'yesil2', ekle), dgm(t('SEPETTEN ÇIKAR (-)', 'REMOVE (-)'), 'kirmizi', cikar)),
        h('div', { class: 'tk-sepet' }, h('p', { class: 'tk-bas sola' }, t('SEPETİM', 'MY BASKET')), sL.ul, toplam, h('p', { class: 'tk-dz' }, dgm(t('Sepeti Temizle', 'Empty the basket'), 'gri', () => { sepet.clear(); sL.ciz(); topla(); yaz(t('Sepet temizlendi.', 'Basket emptied.')); }), dgm(t('SİPARİŞİ ONAYLA', 'PLACE THE ORDER'), 'yesil', onayla)))));
      seciliYaz(); topla(); yaz(t('Menü hazır.', 'Menu ready.'));
    } else if (sayfa === 'gecmis') {
      const L = liste(t('Geçmiş siparişler', 'Past orders'), () => siparisler.filter(s => s.kim).map(s => ({ id: s.no, sinif: `s${s.durum}`, yazi: `${t('Sipariş No', 'Order no')}: ${s.no} | ${t('Masa', 'Table')} ${s.masa} | ${DURUM[s.durum]} | ${TL(s.tutar)} | ${s.saat}${s.not ? ` | ${t('Not', 'Note')}: ${s.not}` : ''}` })), { sinif: 'uzun' });
      ic.append(h('p', { class: 'tk-bas' }, t('GEÇMİŞ SİPARİŞLERİM', 'MY PAST ORDERS')), L.ul, h('p', { class: 'tk-dz' }, dgm(t('YENİLE', 'REFRESH'), 'acik-d', () => { L.ciz(); yaz(t('Siparişler listelendi.', 'Orders listed.')); }))); yaz(t('Siparişler listelendi.', 'Orders listed.'));
    } else {
      const gunler = Array.from({ length: 7 }, (_, i) => gun(i + 1)), saatler = ['18:00', '18:30', '19:00', '19:30', '20:00', '20:30', '21:00'], sG = secim(gunler), sS = secim(saatler, 2), kisi = h('input', { type: 'number', min: '1', max: '12', value: '2', inputmode: 'numeric' }), nt = h('textarea', { rows: '2', maxlength: '60' });
      const L = liste(t('Rezervasyonlarım', 'My reservations'), () => rezler.filter(r => r.kim).map(r => ({ id: r.no, sinif: `r${r.durum}`, yazi: `${r.gun} - ${r.saat} (${r.kisi} ${t('kişi', 'people')}) | ${REZ[r.durum]}${r.not ? ` | ${t('Not', 'Note')}: ${r.not}` : ''}` })), { sinif: 'uzun' });
      ic.append(h('p', { class: 'tk-bas' }, t('REZERVASYON YAP', 'BOOK A TABLE')), h('div', { class: 'tk-rez' }, alanlar([t('Tarih:', 'Date:'), sG], [t('Saat:', 'Time:'), sS], [t('Kişi Sayısı:', 'People:'), kisi], [t('Özel İstek / Not:', 'Request / Note:'), nt]), dgm(t('OLUŞTUR', 'CREATE'), 'mor', () => {
        const k = +kisi.value; if (!(k >= 1 && k <= 12)) return yaz(t('Kişi sayısı 1 ile 12 arasında olmalı.', 'The number of people must be between 1 and 12.'));
        rezler.unshift({ no: rezler[0].no + 1, gun: gunler[sG.value], saat: saatler[sS.value], kisi: k, durum: 0, not: nt.value.trim(), kim: oturum.musteri }); nt.value = ''; L.ciz(); haber('personel'); yaz(t('Rezervasyon talebi personele iletildi.', 'The request was sent to the staff.'));
      })), L.ul);
    }
    pencereAc(t('Müşteri Paneli', 'Customer Panel'), 'tk-musteri', 'musteri', giris, h('div', { class: 'tk-ust' }, ust, h('b', {}, `${t('Hoş geldin', 'Welcome')}, ${oturum.musteri}`)), ic, durum);
  }
  /* eklenen ürün listeden sepete uçar */
  function ucur(a, b, yazi) {
    if (sakin.matches || !a) return;
    const k = pen.getBoundingClientRect(), r = a.getBoundingClientRect(), s = b.getBoundingClientRect(), e = h('span', { class: 'ucan', 'aria-hidden': 'true' }, yazi), x1 = r.left - k.left + 10, y1 = r.top - k.top, x2 = s.left - k.left + 10, y2 = s.top - k.top + 6;
    pen.append(e); e.animate([{ transform: `translate(${x1}px,${y1}px)` }, { transform: `translate(${(x1 + x2) / 2 + 90}px,${(y1 + y2) / 2 - 30}px) scale(1.12)`, offset: .5 }, { transform: `translate(${x2}px,${y2}px) scale(.85)`, opacity: .4 }], { duration: 520, easing: 'cubic-bezier(.4,0,.3,1)' }).finished.then(() => e.remove());
  }

  /* ---------- personel ---------- */
  function personel() {
    const [durum, yaz] = durumSatiri();
    const sL = liste(t('Siparişler', 'Orders'), () => siparisler.map(s => ({ id: s.no, sinif: `s${s.durum}`, yazi: `${t('SİP NO', 'ORDER')}: ${s.no} | ${t('Masa', 'Table')} ${s.masa} | ${DURUM[s.durum]} | ${TL(s.tutar)} | ${s.saat}${s.not ? ` | ${t('Not', 'Note')}: ${s.not}` : ''}` })), { uygula: () => detay() });
    const rL = liste(t('Rezervasyonlar', 'Reservations'), () => rezler.map(r => ({ id: r.no, sinif: `r${r.durum}`, yazi: `${t('REZ NO', 'RES')}: ${r.no} | ${r.gun} ${r.saat} (${r.kisi} ${t('kişi', 'people')}) | ${REZ[r.durum]}${r.not ? ` | ${t('Not', 'Note')}: ${r.not}` : ''}` })), { sinif: 'kisa' });
    const secS = f => () => { const s = siparisler.find(x => x.no === sL.sec()); if (s) f(s); else yaz(t('Önce bir sipariş seçin.', 'Select an order first.')); };
    const gec = (d, m) => secS(s => {
      if (s.durum > 1) return yaz(t('Bu sipariş kapanmış.', 'This order is already closed.')); s.durum = d; sL.ciz(); if (s.kim) haber('musteri'); if (d === 2) haber('admin'); yaz(m(s));
    });
    const detay = secS(s => kutu(t(`Sipariş ${s.no}`, `Order ${s.no}`), [h('p', {}, kalemYaz(s.kalem)), h('p', {}, h('b', {}, TL(s.tutar)))]));
    const iptal = secS(s => { if (s.durum > 1) return yaz(t('Bu sipariş kapanmış.', 'This order is already closed.')); const n = h('input', { value: t('Kalmadı', 'Sold out'), maxlength: '40' }); kutu(t(`Sipariş ${s.no} iptal`, `Cancel order ${s.no}`), alanlar([t('Müşteriye not:', 'Note to the customer:'), n]), [[t('İptal et', 'Cancel the order'), 'kirmizi', () => { s.not = n.value.trim(); s.durum = 3; sL.ciz(); if (s.kim) haber('musteri'); yaz(t(`Sipariş ${s.no} iptal edildi, not müşteriye iletildi.`, `Order ${s.no} cancelled, the note was sent to the customer.`)); }], [t('Vazgeç', 'Keep it'), 'acik-d', null]]); });
    const rezYap = d => () => { const r = rezler.find(x => x.no === rL.sec()); if (!r) return yaz(t('Önce bir rezervasyon seçin.', 'Select a reservation first.')); r.durum = d; rL.ciz(); if (r.kim) haber('musteri'); yaz(t(`Rezervasyon ${r.no}: ${REZ[d]}.`, `Reservation ${r.no}: ${REZ[d]}.`)); };
    pencereAc(t('Personel Paneli', 'Staff Panel'), 'tk-personel', 'personel', giris, h('div', { class: 'tk-ic' }, h('p', { class: 'tk-bas' }, t('SİPARİŞ YÖNETİMİ', 'ORDERS')), sL.ul, h('p', { class: 'tk-dz' }, dgm(t('YENİLE', 'REFRESH'), 'acik-d', () => { sL.ciz(); rL.ciz(); yaz(t('Listeler yenilendi.', 'Lists refreshed.')); }), dgm(t('DETAY', 'DETAILS'), 'lacivert', detay),
      dgm(t('HAZIR OLDU', 'READY'), 'sari2', gec(1, s => t(`Sipariş ${s.no} hazır, müşteri görebiliyor.`, `Order ${s.no} is ready, the customer can see it.`))), dgm(t('TESLİM EDİLDİ', 'DELIVERED'), 'yesil3', gec(2, s => t(`Sipariş ${s.no} teslim edildi, ${TL(s.tutar)} ciroya eklendi.`, `Order ${s.no} delivered, ${TL(s.tutar)} added to revenue.`))), dgm(t('İPTAL', 'CANCEL'), 'kirmizi2', iptal)),
    h('p', { class: 'tk-bas' }, t('REZERVASYON ONAYLA', 'RESERVATIONS')), rL.ul, h('p', { class: 'tk-dz' }, dgm(t('SEÇİLENİ ONAYLA', 'APPROVE'), 'yesil', rezYap(1)), dgm(t('SEÇİLENİ REDDET', 'REJECT'), 'kirmizi', rezYap(2)))), durum);
    if (siparisler[0].durum === 0) sL.isaretle(siparisler[0].no); yaz(t('Bir sipariş seçip durumunu değiştirin.', 'Select an order and change its status.'));
  }

  /* ---------- yönetici ---------- */
  const GECEN = [3120, 2480, 2960, 3310, 4420, 5180];
  function admin() {
    const [durum, yaz] = durumSatiri(), ciro = h('p', { class: 'tk-ciro', 'aria-live': 'polite' });
    const bugun = () => siparisler.filter(s => s.durum === 2).reduce((a, s) => a + s.tutar, 0);
    const ciroYaz = () => ciro.replaceChildren(h('b', {}, `${t('TOPLAM CİRO', 'TOTAL REVENUE')}: ${TL(GECEN.reduce((a, b) => a + b) + bugun())}`), h('b', {}, `${t('BUGÜN CİRO', 'TODAY')}: ${TL(bugun())}`));
    const L = liste(t('Ürün listesi', 'Product list'), () => [...urunler].reverse().map(u => ({ id: u.id, sinif: u.aktif ? '' : 'pasif', yazi: `ID:${u.id} | ${u.ad} | ${TL(u.fiyat)} | ${KAT[u.kat]} | ${u.aktif ? t('Aktif', 'Active') : t('Pasif', 'Inactive')}` })), { uygula: () => guncelle() });
    const secU = f => () => { const u = bul(L.sec()); if (u) f(u); else yaz(t('Önce bir ürün seçin.', 'Select a product first.')); };
    const aktiflik = v => secU(u => { u.aktif = v; L.ciz(); yaz(v ? t(`${u.ad} menüde.`, `${u.ad} is on the menu.`) : t(`${u.ad} müşteri menüsünden kalktı.`, `${u.ad} is off the customer menu.`)); });
    const guncelle = secU(u => { const f = h('input', { type: 'number', min: '1', value: u.fiyat }), k = secim(KAT, u.kat); kutu(u.ad, alanlar([t('Fiyat (TL):', 'Price (TL):'), f], [t('Kategori:', 'Category:'), k]), [[t('Güncelle', 'Update'), 'mor', () => { if (+f.value > 0) u.fiyat = +f.value; u.kat = +k.value; L.ciz(); yaz(t(`${u.ad} güncellendi.`, `${u.ad} updated.`)); }], [t('Vazgeç', 'Cancel'), 'acik-d', null]]); });
    const cubuklar = (D, bicim) => { const en = Math.max(1, ...D.map(x => x[1])); return h('ul', { class: 'tk-cubuklar' }, D.map(([ad, n]) => h('li', {}, h('span', {}, ad), h('i', { style: `--w:${(n / en * 100).toFixed(1)}%` }), h('b', {}, bicim(n))))); };
    const satan = () => { const S = {}; siparisler.filter(s => s.durum !== 3).forEach(s => s.kalem.forEach(([id, n]) => { S[id] = (S[id] || 0) + n; })); return Object.entries(S).map(([id, n]) => [bul(+id).ad, n]).sort((a, b) => b[1] - a[1]); };
    const ad = h('input', { maxlength: '24', autocomplete: 'off' }), fiyat = h('input', { type: 'number', min: '1', inputmode: 'numeric' }), kat = secim(KAT), akt = secim([t('Aktif', 'Active'), t('Pasif', 'Inactive')]), acik = h('textarea', { rows: '2', maxlength: '80' });
    const temizle = () => { ad.value = fiyat.value = acik.value = ''; };
    const kaydet = () => { const a = ad.value.trim(), f = +fiyat.value; if (!a || !(f > 0)) return yaz(t('Ürün adı ve fiyat gerekli.', 'A name and a price are required.')); urunler.push({ id: urunler.length + 1, ad: a, fiyat: f, kat: +kat.value, aktif: akt.value === '0' }); temizle(); L.ciz(); yaz(t(`${a} eklendi, müşteri menüsünde de var.`, `${a} added, it is on the customer menu too.`)); };
    pencereAc(t('Yönetici Paneli', 'Manager Panel'), 'tk-admin', 'admin', giris, h('p', { class: 'tk-ad' }, t('YÖNETİCİ İŞLEMLERİ', 'MANAGEMENT')), h('div', { class: 'tk-ic' }, h('div', { class: 'tk-ekle' }, h('p', { class: 'tk-bas' }, t('Ürün Ekleme', 'Add a Product')), alanlar([t('Ürün Adı:', 'Name:'), ad], [t('Fiyat (TL):', 'Price (TL):'), fiyat], [t('Kategori:', 'Category:'), kat], [t('Durum:', 'Status:'), akt], [t('Açıklama:', 'Description:'), acik]), dgm(t('KAYDET', 'SAVE'), 'yesil', kaydet), dgm(t('TEMİZLE', 'CLEAR'), 'gri', temizle)),
      h('div', { class: 'tk-urunler' }, h('p', { class: 'tk-bas sola' }, t('Ürün Listesi', 'Products')), L.ul, h('p', { class: 'tk-dz sola' }, dgm(t('YENİLE', 'REFRESH'), 'acik-d', () => { L.ciz(); ciroYaz(); yaz(t('Liste yenilendi.', 'List refreshed.')); }), dgm(t('AKTİF YAP', 'ACTIVATE'), 'mavi', aktiflik(true)), dgm(t('PASİF YAP', 'DEACTIVATE'), 'turuncu', aktiflik(false)), dgm(t('FİYAT/KAT GÜNCELLE', 'EDIT PRICE'), 'mor', guncelle),
        dgm(t('GÜNLÜK CİRO', 'DAILY REVENUE'), 'camgobegi', () => kutu(t('Son yedi günün cirosu', 'Revenue, last seven days'), cubuklar([...GECEN, bugun()].map((n, i) => [i === 6 ? t('Bugün', 'Today') : gun(i - 6).slice(5), n]), TL))), dgm(t('EN ÇOK SATAN', 'BEST SELLERS'), 'lacivert', () => kutu(t('En çok satanlar', 'Best sellers'), cubuklar(satan(), n => t(`${n} adet`, `${n} sold`)))),
        dgm(t('KULLANICI YÖNETİMİ', 'USERS'), 'lacivert', () => kutu(t('Kullanıcılar', 'Users'), h('ul', { class: 'tk-uye' }, uyeler.map(u => h('li', {}, u, h('span', {}, ROL.musteri.ad))), h('li', {}, ROL.personel.kisi, h('span', {}, ROL.personel.ad)), h('li', {}, 'admin', h('span', {}, ROL.admin.ad)))))), ciro)), durum);
    ciroYaz(); yaz(t('Teslim edilen her sipariş ciroya eklenir.', 'Every delivered order adds to the revenue.'));
  }
  const PANEL = { musteri: () => musteri(), personel, admin };
  giris();
};
