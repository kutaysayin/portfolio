/* Uzay istasyonu veritabanı: tıklanabilir ER haritası ve tarayıcıda gerçekten çalışan SQL penceresi (sql.js). */
import { h, g, t, sakin, dar } from './ortak.js';
import { TABLO, ILISKI, SORU, kurulum } from './uzay-veri.js';

const KOK = new URL('../assets/sql/', import.meta.url);
let motor = null;
/* SQL motoru ancak ilk sorguda iner; her sıfırlamada aynı kayıtlarla yeniden kurulur. */
const motorAl = () => (motor ??= new Promise((r, x) => { const s = h('script', { src: new URL('sql-wasm.js', KOK) }); s.onload = r; s.onerror = () => { motor = null; x(new Error('sql.js')); }; document.head.append(s); }).then(() => window.initSqlJs({ locateFile: f => new URL(f, KOK).href })));

const YUK = 62, GEN = ad => Math.max(150, ad.length * 16.5 + 44);
const RESERVE = /\b(SELECT|FROM|JOIN|LEFT|ON|WHERE|AND|OR|NOT|GROUP BY|ORDER BY|HAVING|AS|DESC|ASC|LIMIT|DELETE|INSERT INTO|VALUES|UPDATE|SET|SUM|COUNT|AVG|MIN|MAX|CAST|INT|DISTINCT|LIKE|IN|IS|NULL|BETWEEN)\b/g;

export default kok => {
  /* ---------- harita ---------- */
  const kenar = (x, y, ad, hx, hy) => { const a = hx - x, b = hy - y, gx = GEN(ad) / 2 + 6, gy = YUK / 2 + 6, k = Math.min(gx / Math.max(1e-6, Math.abs(a)), gy / Math.max(1e-6, Math.abs(b))); return [x + a * k, y + b * k]; };
  const cizgiler = ILISKI.map(([n, b, , ad, ara, yer = .5]) => {
    const A = TABLO[n], B = TABLO[b], [x1, y1] = kenar(A.x, A.y, n, ...(ara || [B.x, B.y])), [x2, y2] = kenar(B.x, B.y, b, ...(ara || [A.x, A.y])), d = ara ? `M${x1} ${y1}Q${ara[0]} ${ara[1]} ${x2} ${y2}` : `M${x1} ${y1}L${x2} ${y2}`;
    const ox = ara ? (x1 + 2 * ara[0] + x2) / 4 : x1 + (x2 - x1) * yer, oy = ara ? (y1 + 2 * ara[1] + y2) / 4 : y1 + (y2 - y1) * yer, w = ad.length * 13.5 + 26;
    return { n, b, el: g('g', { class: 'iliski' }, g('path', { d, class: 'yol-a' }), g('path', { d, class: 'yol-b' }), g('circle', { cx: x2, cy: y2, r: 7 }), g('g', { class: 'iliski-ad' }, g('rect', { x: ox - w / 2, y: oy - 19, width: w, height: 38, rx: 19 }), g('text', { x: ox, y: oy + 9 }, ad))) };
  });
  const dugum = Object.fromEntries(Object.entries(TABLO).map(([ad, T]) => {
    const w = GEN(ad), e = g('g', { class: 'tablo-d', role: 'button', tabindex: '0', 'aria-label': `${ad}: ${T.ac}`, transform: `translate(${T.x} ${T.y})`, on: { click: () => sec(ad), keydown: o => { if (o.key === 'Enter' || o.key === ' ') { o.preventDefault(); sec(ad); } } } }, g('rect', { x: -w / 2, y: -YUK / 2, width: w, height: YUK, rx: 14 }), g('text', { y: 10 }, ad));
    return [ad, e];
  }));
  const harita = g('svg', { viewBox: '0 20 1600 1030', class: 'er', role: 'group', 'aria-label': t('Tabloların haritası', 'Map of the tables') }, cizgiler.map(c => c.el), Object.values(dugum));
  const kaydirak = h('div', { class: 'er-kutu', tabindex: '-1' }, harita);
  const isaretle = (adlar, bag) => {
    harita.classList.toggle('secili', adlar.length > 0);
    for (const [ad, e] of Object.entries(dugum)) { const v = adlar.includes(ad); e.setAttribute('class', `tablo-d${v ? ' acik' : bag?.includes(ad) ? ' komsu' : ''}`); }
    cizgiler.forEach(c => c.el.setAttribute('class', `iliski${(bag ? adlar.includes(c.n) || adlar.includes(c.b) : adlar.includes(c.n) && adlar.includes(c.b)) ? ' acik' : ''}`));
  };
  const ortala = ad => { const o = kaydirak.scrollWidth / 1600; if (kaydirak.scrollWidth > kaydirak.clientWidth + 4) kaydirak.scrollTo({ left: TABLO[ad].x * o - kaydirak.clientWidth / 2, top: (TABLO[ad].y - 20) * o - kaydirak.clientHeight / 2, behavior: sakin.matches ? 'auto' : 'smooth' }); };

  /* ---------- sağ taraf: tablo ya da sorgu ---------- */
  const yan = h('div', { class: 'vt-yan' }), sekme = ['tablo', 'sorgu'].map((k, i) => h('button', { type: 'button', role: 'tab', 'aria-selected': !i, on: { click: () => goster(k) } }, i ? t('Sorgu', 'Query') : t('Tablo', 'Table')));
  let acik = 'tablo', secili = 'Astronotlar', db = null, metin = SORU[0][1];
  const goster = k => { acik = k; sekme.forEach((b, i) => b.setAttribute('aria-selected', (k === 'tablo') === !i)); yan.replaceChildren(); (k === 'tablo' ? tablo : sorgu)(); };
  const sec = ad => { secili = ad; goster('tablo'); ortala(ad); };

  function tablo() {
    const T = TABLO[secili], bag = ILISKI.filter(i => i[0] === secili || i[1] === secili);
    isaretle([secili], bag.map(i => (i[0] === secili ? i[1] : i[0])));
    yan.append(h('h4', {}, secili), h('p', { class: 'soluk' }, T.ac),
      h('ul', { class: 'sutunlar' }, T.s.split(' ').map((s, i) => h('li', { class: i ? (s.endsWith('*') ? 'fk' : '') : 'pk', style: `--g:${i * 22}ms` }, s.replace('*', ''), i ? s.endsWith('*') && h('small', {}, t('bağ', 'link')) : h('small', {}, t('anahtar', 'key'))))),
      bag.length ? h('div', {}, h('p', { class: 'grafik-ad' }, t(`${bag.length} bağlantı`, `${bag.length} link${bag.length > 1 ? 's' : ''}`)), h('p', { class: 'vt-bag' }, bag.map(i => { const o = i[0] === secili ? i[1] : i[0]; return h('button', { type: 'button', class: 'cip', on: { click: () => sec(o) } }, o); })))
        : h('p', {}, t('Hiçbir tabloya bağlı değil. Bir kayıt silinince tetikleyici onu buraya yazar.', 'Not linked to any table. When a record is deleted, a trigger writes it here.')),
      h('button', { type: 'button', class: 'dgm', on: { click: () => { metin = `SELECT *\nFROM ${secili}\nLIMIT 20`; goster('sorgu'); calistir(); } } }, t('Kayıtlarını göster', 'Show its records')));
  }

  let alan, renkli, sonuc, durum;
  function sorgu() {
    renkli = h('pre', { class: 'sql-renk', 'aria-hidden': 'true' }); alan = h('textarea', { id: 'sql-alani', rows: '8', spellcheck: 'false', autocapitalize: 'off', autocomplete: 'off', 'aria-label': t('SQL sorgusu', 'SQL query'), on: { input: () => { metin = alan.value; boya(); }, scroll: () => { renkli.scrollTop = alan.scrollTop; renkli.scrollLeft = alan.scrollLeft; }, keydown: e => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); calistir(); } } } });
    sonuc = h('div', { class: 'sql-sonuc', tabindex: '0', role: 'region', 'aria-label': t('Sonuç', 'Result') }); durum = h('p', { class: 'durum-satiri', 'aria-live': 'polite' }, t('Hazır bir soru seçin ya da kendi sorgunuzu yazın.', 'Pick a ready question or write your own query.'));
    yan.append(h('p', { class: 'vt-soru' }, SORU.map(([ad, q]) => h('button', { type: 'button', class: 'cip', on: { click: () => { metin = q; alan.value = q; boya(); calistir(); } } }, ad))), h('div', { class: 'sql-kutu' }, renkli, alan),
      h('div', { class: 'arac' }, h('button', { type: 'button', class: 'dgm dolu', on: { click: () => calistir() } }, t('Çalıştır', 'Run')), h('button', { type: 'button', class: 'dgm', on: { click: () => { db?.close(); db = null; sonuc.replaceChildren(); durum.className = 'durum-satiri'; durum.textContent = t('Bütün kayıtlar ilk hâline döndü.', 'All records are back to their first state.'); } } }, t('Sıfırla', 'Reset'))), sonuc, durum);
    alan.value = metin; boya();
  }
  const kullanilan = () => Object.keys(TABLO).filter(ad => new RegExp(`\\b${ad}\\b`, 'i').test(metin));
  function boya() {
    const p = []; let son = 0; const kural = new RegExp(`('[^']*')|(--[^\\n]*)|(${RESERVE.source})|(\\b(?:${Object.keys(TABLO).join('|')})\\b)`, 'gi');
    for (const m of metin.matchAll(kural)) { p.push(metin.slice(son, m.index), h('span', { class: m[1] ? 'q-m' : m[2] ? 'q-y' : m[3] ? 'q-k' : 'q-t' }, m[0])); son = m.index + m[0].length; }
    renkli.replaceChildren(...p, metin.slice(son), '\n'); isaretle(kullanilan());
  }
  async function calistir() {
    durum.className = 'durum-satiri'; durum.textContent = t('Çalışıyor.', 'Running.'); sonuc.classList.add('bekler');
    try {
      const S = await motorAl(); if (!db) { db = new S.Database(); db.run(kurulum()); }
      const bas = performance.now(), R = db.exec(metin).at(-1), sure = Math.max(.1, performance.now() - bas), degisen = db.getRowsModified(), dil = t('tr-TR', 'en-GB');
      sonuc.replaceChildren(); if (R) sonuc.append(h('table', { class: 'tablo' }, h('thead', {}, h('tr', {}, R.columns.map(c => h('th', {}, c)))), h('tbody', {}, R.values.slice(0, 50).map((r, i) => h('tr', { style: `--g:${Math.min(i, 12) * 35}ms` }, r.map(v => h('td', {}, v == null ? h('i', { class: 'soluk' }, 'NULL') : String(v))))))));
      const ms = sure.toLocaleString(dil, { maximumFractionDigits: 1 });
      durum.textContent = R ? t(`${R.values.length} satır, ${ms} ms.`, `${R.values.length} row${R.values.length === 1 ? '' : 's'}, ${ms} ms.`) : /^\s*select/i.test(metin) ? t(`Sonuç boş, ${ms} ms.`, `No rows, ${ms} ms.`) : t(`Tamam, ${degisen} satır değişti.`, `Done, ${degisen} row${degisen === 1 ? '' : 's'} changed.`);
    } catch (e) { sonuc.replaceChildren(); durum.classList.add('uyari'); durum.textContent = e.message === 'sql.js' ? t('SQL motoru yüklenemedi, bağlantıyı kontrol edip yeniden deneyin.', 'The SQL engine could not be loaded. Check the connection and try again.') : `${t('Sorgu hatası', 'Query error')}: ${e.message}`; }
    sonuc.classList.remove('bekler');
  }

  kok.replaceChildren(h('div', { class: 'cubuk' }, h('span', { class: 'uyg-ad' }, 'uzay_istasyonu'), h('div', { class: 'sekmeler', role: 'tablist', 'aria-label': t('Tablo ya da sorgu', 'Table or query') }, sekme)), h('div', { class: 'vt' }, kaydirak, yan));
  goster('tablo'); if (dar.matches) requestAnimationFrame(() => { const e = sakin.matches; if (!e) kaydirak.style.scrollBehavior = 'auto'; ortala(secili); });
};
