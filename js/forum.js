/* Psikoloji destek forumu: PHP ile yazılan forumun sayfaları, tarayıcıda yeniden. Bütün paylaşımlar uydurmadır, yazılanlar sayfada kalır. */
import { h, g, t, sakin, bekle, iki } from './ortak.js';

const an = dk => { const d = new Date(Date.now() - dk * 6e4); return `${d.getFullYear()}-${iki(d.getMonth() + 1)}-${iki(d.getDate())} ${iki(d.getHours())}:${iki(d.getMinutes())}`; };
const PAYLASIM = [
  [t('ayse', 'ayse'), 1510, 12, t('Üniversiteye giderken yaşadığım küçük bir trafik kazasından sonra uzun süre otobüse binemedim. Son haftalarda her gün bir durak fazla gitmeyi deniyorum. Dün ilk kez okula kadar gidebildim.', 'After a small traffic accident on my way to university, I could not take the bus for a long time. These last few weeks I have tried to go one stop further each day. Yesterday I made it all the way to campus for the first time.'), [[t('mavi_deniz', 'blue_sea'), 1420, t('Bir durak fazla gitme fikri çok güzel. Tebrikler, bu büyük bir adım.', 'Going one stop further is a lovely idea. Congratulations, that is a big step.')], ['mehmet', 1290, t('Ben de asansörde aynı yolu izlemiştim. Acele etmemek işe yarıyor.', 'I did the same thing with lifts. Not rushing really helps.')]]],
  ['mehmet', 980, 8, t('Sınav haftalarında uykum tamamen bozuluyor. Akşam telefonu başka odaya bırakmaya başladım, bir de yatmadan önce ertesi günü kâğıda yazıyorum. Sizde işe yarayan başka bir şey var mı?', 'My sleep falls apart during exam weeks. I started leaving my phone in another room, and before bed I write down the next day on paper. Has anything else worked for you?'), [['elif_k', 900, t('Nefes egzersizi bana iyi geldi. Dört say al, altı say ver.', 'A breathing exercise helped me. In for four, out for six.')]]],
  ['fatma', 610, 15, t('Yeni bir işe başladım ama en küçük hatada her şeyin biteceğini düşünüyorum. Yöneticim iyi biri, yine de aklımdan çıkmıyor. Bugün ilk kez bir hatamı kendim söyledim ve hiçbir şey olmadı.', 'I started a new job, but at the smallest mistake I feel everything will end. My manager is kind, still I cannot shake it off. Today, for the first time, I pointed out my own mistake and nothing bad happened.'), []],
  ['zeynep', 240, 5, t('Başka bir şehre taşındım ve hafta sonları çok sessiz geçiyor. Mahalledeki yürüyüş grubuna yazıldım, ilk buluşma cumartesi. Biraz heyecanlıyım.', 'I moved to a new city and weekends are very quiet. I signed up for the walking group in my neighbourhood, and the first meeting is on Saturday. I am a little nervous.'), [['ayse', 200, t('Nasıl geçtiğini yazmayı unutma.', 'Do not forget to tell us how it goes.')]]],
];
const YANIT = [t('Paylaştığın için teşekkürler. Yalnız değilsin.', 'Thank you for sharing. You are not alone.'), t('Bunu okumak bana da iyi geldi.', 'Reading this did me good too.'), t('Küçük adımlar da adımdır. Kendine zaman tanı.', 'Small steps are still steps. Give yourself time.')];

export default kok => {
  const L = PAYLASIM.map(([kim, dk, n, metin, yorum], i) => ({ no: i + 1, kim, an: an(dk), destek: n, verdim: false, metin, yorum: yorum.map(([k, d, m]) => ({ kim: k, an: an(d), metin: m })) }));
  let ben = '', donus = null, yanitNo = 0;
  const sayfa = h('div', { class: 'fr-sayfa', tabindex: '-1' }), sag = h('div', { class: 'fr-menu' }), adres = h('span', { class: 'fr-adres' });
  const kalp = () => g('svg', { viewBox: '0 0 24 24', 'aria-hidden': 'true' }, g('path', { d: 'M12 20.500C5 15.500 2.500 12 2.500 8.300 2.500 5.500 4.700 3.500 7.300 3.500c1.900 0 3.700 1 4.700 2.800 1-1.800 2.800-2.800 4.700-2.800 2.600 0 4.800 2 4.800 4.800 0 3.700-2.500 7.200-9.500 12.200z' }));
  const hap = (yazi, f, sinif = '') => h('button', { type: 'button', class: `fr-hap ${sinif}`, on: { click: f } }, yazi);
  let ilk = true;
  const ciz = (yol, ...ic) => {
    adres.textContent = `localhost/forum/${yol}`; sag.replaceChildren(...(ben ? [hap(t('Paylaşımlar', 'Posts'), liste), hap(t('Yeni paylaşım', 'New post'), yeni), h('span', { class: 'fr-ben' }, ben)] : [hap(t('Paylaşımlar', 'Posts'), liste), hap(t('Hesap oluştur', 'Create account'), () => hesap(liste))]));
    sayfa.replaceChildren(...ic.flat()); sayfa.scrollTop = 0; if (ilk) { ilk = false; return; }
    if (!sakin.matches) sayfa.animate([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], { duration: 240, easing: 'ease-out' });
    sayfa.focus({ preventScroll: true });
  };
  const destekD = p => {
    const n = h('b', {}, String(p.destek)), b = h('button', { type: 'button', class: 'fr-destek', 'aria-pressed': p.verdim, 'aria-label': t('Destek ol', 'Send support'), on: { click: () => {
      p.verdim = !p.verdim; p.destek += p.verdim ? 1 : -1; n.textContent = p.destek; b.setAttribute('aria-pressed', p.verdim); if (!p.verdim || sakin.matches) return;
      b.firstChild.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.55) rotate(-8deg)' }, { transform: 'scale(1)' }], { duration: 380, easing: 'ease-out' });
      for (let i = 0; i < 6; i++) { const k = kalp(), a = (-90 + (i - 2.5) * 26) * Math.PI / 180; k.classList.add('fr-ucan'); b.append(k); k.animate([{ transform: 'translate(0,0) scale(.5)', opacity: 1 }, { transform: `translate(${Math.cos(a) * 46}px,${Math.sin(a) * 46}px) scale(.35)`, opacity: 0 }], { duration: 620 + i * 40, easing: 'cubic-bezier(.2,.7,.4,1)' }).finished.then(() => k.remove()); }
    } } }, kalp(), n); return b;
  };
  const kunye = p => h('p', { class: 'fr-kunye' }, `${t('Paylaşan', 'Posted by')}: ${p.kim} • ${p.an}`);

  function liste() {
    donus = null;
    ciz('index.php', h('p', { class: 'fr-bas' }, t('Topluluk paylaşımları', 'Community posts')), h('p', { class: 'fr-kart fr-uyari' }, t('Bu platform deneyim paylaşımı içindir. Buradaki içerikler profesyonel terapi veya tıbbi destek yerine geçmez.', 'This platform is for sharing experiences. Its content does not replace professional therapy or medical support.')),
      [...L].reverse().map(p => h('article', { class: 'fr-kart' }, h('h4', {}, t(`Paylaşım #${p.no}`, `Post #${p.no}`)), kunye(p), h('p', {}, p.metin.length > 130 ? `${p.metin.slice(0, 130).replace(/\s\S*$/, '')}...` : p.metin), h('p', { class: 'fr-alt' }, h('button', { type: 'button', class: 'fr-d', on: { click: () => ac(p) } }, t('Paylaşımı görüntüle', 'View post')), destekD(p), h('span', {}, t(`${p.yorum.length} yorum`, `${p.yorum.length} comment${p.yorum.length === 1 ? '' : 's'}`))))));
  }
  function ac(p) {
    const yorumlar = h('div', { class: 'fr-yorumlar', 'aria-live': 'polite' }), yorumEl = y => h('div', { class: `fr-yorum${y.kim === ben ? ' benim' : ''}` }, h('p', { class: 'fr-kunye' }, `${y.kim} • ${y.an}`), h('p', {}, y.metin));
    yorumlar.append(...(p.yorum.length ? p.yorum.map(yorumEl) : [h('p', { class: 'fr-bos' }, t('İlk yorumu siz yazın.', 'Write the first comment.'))]));
    const m = h('textarea', { rows: '2', maxlength: '240', placeholder: t('Destek olacak bir yorum yazın', 'Write a supportive comment'), 'aria-label': t('Yorumunuz', 'Your comment') });
    const gonder = async e => {
      e?.preventDefault(); const v = m.value.trim(); if (!v) return m.focus(); if (!ben) return hesap(() => { ac(p); sayfa.querySelector('textarea').value = v; });
      yorumlar.querySelector('.fr-bos')?.remove(); const y = { kim: ben, an: an(0), metin: v }; p.yorum.push(y); const el = yorumEl(y); yorumlar.append(el); m.value = ''; giris(el);
      await bekle(900); const yaziyor = h('p', { class: 'fr-yaziyor' }, t('mavi_deniz yazıyor', 'blue_sea is typing'), h('i'), h('i'), h('i')); yorumlar.append(yaziyor); giris(yaziyor);
      await bekle(1900); const c = { kim: t('mavi_deniz', 'blue_sea'), an: an(0), metin: YANIT[yanitNo++ % YANIT.length] }; p.yorum.push(c); const ce = yorumEl(c); yaziyor.replaceWith(ce); giris(ce);
    };
    ciz(`paylasim.php?id=${p.no}`, h('p', {}, hap(t('Bütün paylaşımlar', 'All posts'), liste, 'geri')), h('article', { class: 'fr-kart' }, h('h4', {}, t(`Paylaşım #${p.no}`, `Post #${p.no}`)), kunye(p), h('p', {}, p.metin), h('p', { class: 'fr-alt' }, destekD(p))), yorumlar, h('form', { class: 'fr-kart fr-form', on: { submit: gonder } }, m, h('button', { type: 'submit', class: 'fr-d' }, t('Yorumu gönder', 'Post comment'))));
  }
  const giris = e => { if (!sakin.matches) e.animate([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], { duration: 260, easing: 'ease-out' }); sayfa.scrollTo({ top: sayfa.scrollHeight, behavior: sakin.matches ? 'auto' : 'smooth' }); };
  function hesap(sonra) {
    donus = sonra; const ad = h('input', { maxlength: '16', autocomplete: 'off', spellcheck: 'false', id: 'fr-rumuz' }), hata = h('p', { class: 'fr-hata', 'aria-live': 'polite' });
    ciz('kayit.php', h('form', { class: 'fr-kart fr-form', on: { submit: e => { e.preventDefault(); const v = ad.value.trim().replace(/\s+/g, '_'); if (v.length < 2) { hata.textContent = t('En az iki harfli bir rumuz yazın.', 'Choose a nickname with at least two letters.'); return ad.focus(); } ben = v; donus(); } } }, h('h4', {}, t('Hesap oluştur', 'Create an account')), h('label', { for: 'fr-rumuz' }, t('Rumuzunuz', 'Your nickname')), ad, hata, h('button', { type: 'submit', class: 'fr-d' }, t('Hesabı aç', 'Create account')), h('p', { class: 'fr-kunye' }, t('Bu bir örnek. Yazdıklarınız yalnız bu sayfada kalır, bir yere gönderilmez.', 'This is a demo. What you write stays on this page and is not sent anywhere.'))));
    ad.focus({ preventScroll: true });
  }
  function yeni() {
    const m = h('textarea', { rows: '6', maxlength: '500', 'aria-label': t('Paylaşımınız', 'Your post'), placeholder: t('Ne yaşadınız, size ne iyi geldi?', 'What happened, and what helped you?') });
    ciz('yeni.php', h('form', { class: 'fr-kart fr-form', on: { submit: e => { e.preventDefault(); const v = m.value.trim(); if (!v) return m.focus(); const p = { no: L.length + 1, kim: ben, an: an(0), destek: 0, verdim: false, metin: v, yorum: [] }; L.push(p); liste(); } } }, h('h4', {}, t('Yeni paylaşım', 'New post')), m, h('button', { type: 'submit', class: 'fr-d' }, t('Paylaş', 'Publish')))); m.focus({ preventScroll: true });
  }
  kok.replaceChildren(h('div', { class: 'fr-tarayici' }, h('i'), h('i'), h('i'), adres), h('div', { class: 'fr' }, h('div', { class: 'fr-ust' }, h('p', { class: 'fr-logo' }, h('b', {}, t('Travma ve Psikoloji Forumu', 'Trauma and Psychology Forum')), t('Güvenli bir ortamda deneyim paylaşımı ve karşılıklı destek', 'Sharing experiences and supporting each other in a safe place')), sag), sayfa));
  liste();
};
