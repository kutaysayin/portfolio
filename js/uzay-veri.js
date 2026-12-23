/* Uzay istasyonu veritabanı: ER diyagramındaki 15 tablo, 17 ilişki ve uydurma kayıtlar.
   Sütunlarda ilk ad birincil anahtardır, "*" yabancı anahtarı gösterir. Harita konumları diyagramdaki yerleridir. */
import { t } from './ortak.js';

export const TABLO = {
  SistemAlarmlari: { x: 1067, y: 75, ac: t('Modüllerden gelen alarmlar', 'Alarms raised by the modules'), s: 'alarm_id modul_id* alarm_zamani hata_kodu mesaj seviye cozuldu_mu mudahele_eden_id otomatik_aksiyon' },
  Envanter: { x: 1277, y: 186, ac: t('Depolardaki tıbbi malzeme', 'Medical supplies in storage'), s: 'urun_id kategori_id* bulundugu_modul_id* stok_miktari birim son_kullanma_tarihi barkod_no tedarikci_firma eklenme_tarihi kategori_ref' },
  Ekipmanlar: { x: 622, y: 206, ac: t('İstasyondaki cihazlar', 'Equipment on the station'), s: 'ekipman_id konum_modul_id* ekipman_adi seri_no model_yili agirlik_kg calisma_durumu son_bakim_tarihi bakim_periyodu_gun guc_tuketimi_watt' },
  Moduller: { x: 1072, y: 330, ac: t('İstasyonu oluşturan modüller', 'Modules that make up the station'), s: 'modul_id ureten_ulke_id* modul_adi modul_tipi firlatma_tarihi hacim_m3 kapasite_kisi anlik_basinc_psi anlik_sicaklik_c durum' },
  Gorevler: { x: 460, y: 383, ac: t('Uçuş görevleri', 'Missions'), s: 'gorev_id gorev_kodu gorev_adi baslangic_tarihi bitis_tarihi butce durum gorev_amaci' },
  KargoSevkiyatlari: { x: 779, y: 395, ac: t('Dünya’dan gelen kargo', 'Cargo arriving from Earth'), s: 'sevkiyat_id teslim_alan_astronot_id* gonderen_ulke_id* arac_adi kalkis_tarihi varis_tarihi toplam_yuk_kg onay_kodu durum kenetlenme_portu' },
  TibbiKategoriler: { x: 1414, y: 425, ac: t('Malzeme türleri ve stok sınırları', 'Supply types and stock limits'), s: 'kategori_id kategori_adi saklama_kosulu max_stok_limiti min_kritik_stok tehlike_sinifi sorumlu_doktor aciklama olusturma_tarihi' },
  Astronotlar: { x: 655, y: 550, ac: t('Mürettebat', 'The crew'), s: 'astronot_id aktif_gorev_id* ulke_id* ad soyad dogum_tarihi cinsiyet kan_grubu rutbe' },
  Ulkeler: { x: 1076, y: 552, ac: t('Ortak ülkeler ve ajansları', 'Partner countries and agencies'), s: 'ulke_id ulke_adi ajans_kodu iletisim_email anlasma_tarihi butce_katkisi temsilci_adi aktiflik_durumu son_guncelleme' },
  Bakimkayitleri: { x: 160, y: 618, ac: t('Kim, neyin bakımını yaptı', 'Who serviced what'), s: 'bakim_id astronot_id* ekipman_id* bakim_tarihi islem_suresi_saat yapilan_islem degisen_parcalar sonuc teknik_notlar' },
  SaglikKayitlari: { x: 329, y: 742, ac: t('Mürettebatın sağlık ölçümleri', 'Health checks of the crew'), s: 'kayit_id astronot_id* kontrol_tarihi nabiz tansiyon_sys tansiyon_dia vucut_sicakligi radyasyon_mazuriyeti uyku_suresi_saat doktor_yorumu' },
  Deneyler: { x: 655, y: 825, ac: t('Yürütülen deneyler', 'Experiments in progress'), s: 'deney_id sorumlu_astronot_id* gerceklestigi_modul_id* deney_adi durum sonuc_ozeti veri_boyutu_gb baslangic_tarihi bitis_tarihi arastirma_alani' },
  NobetCizelgesi: { x: 1018, y: 775, ac: t('Kim, nerede, ne zaman nöbetçi', 'Who is on duty, where and when'), s: 'nobet_id bolge_modul_id* astronot_id* tarih baslangic_saati bitis_saati gorev_tanimi oncelik' },
  IletisimLoglari: { x: 329, y: 997, ac: t('Yer istasyonuyla görüşmeler', 'Calls with ground control'), s: 'log_id operator_astronot_id* gonderen ozet_icerik baglanti_kalitesi_yuzde dosya_boyutu_mb sifreleme_protokolu mesaj_turu frekans_mhz zaman_damgasi' },
  yedek_arsiv: { x: 1452, y: 697, ac: t('Silinen kayıtlar, tetikleyici buraya yazar', 'Deleted records, written here by a trigger'), s: 'arsiv_id tablo_adi silinen_veri_adi silinen_veri_id silinme_tarihi silme_nedeni' },
};
/* n tarafı, 1 tarafı, bağlayan sütun, ilişkinin adı, varsa eğrinin geçeceği nokta ve yazının çizgideki yeri */
export const ILISKI = [
  ['Bakimkayitleri', 'Ekipmanlar', 'ekipman_id', t('yapılır', 'is done on'), [205, 225]], ['Ekipmanlar', 'Moduller', 'konum_modul_id', t('barındırır', 'is housed in')], ['SistemAlarmlari', 'Moduller', 'modul_id', t('kaynaklanır', 'comes from')],
  ['Envanter', 'Moduller', 'bulundugu_modul_id', t('depolanır', 'is stored in')], ['Envanter', 'TibbiKategoriler', 'kategori_id', t('sınıflandırılır', 'is classified as')], ['Astronotlar', 'Gorevler', 'aktif_gorev_id', t('atanır', 'is assigned to')],
  ['KargoSevkiyatlari', 'Astronotlar', 'teslim_alan_astronot_id', t('teslim alır', 'is received by')], ['KargoSevkiyatlari', 'Ulkeler', 'gonderen_ulke_id', t('gönderir', 'is sent by')], ['Moduller', 'Ulkeler', 'ureten_ulke_id', t('üretir', 'is built by')],
  ['Astronotlar', 'Ulkeler', 'ulke_id', t('vatandaşıdır', 'is a citizen of')], ['Bakimkayitleri', 'Astronotlar', 'astronot_id', t('yapar', 'is done by')], ['SaglikKayitlari', 'Astronotlar', 'astronot_id', t('aittir', 'belongs to')],
  ['Deneyler', 'Astronotlar', 'sorumlu_astronot_id', t('yönetir', 'is led by')], ['NobetCizelgesi', 'Astronotlar', 'astronot_id', t('tutar', 'is kept by')], ['NobetCizelgesi', 'Moduller', 'bolge_modul_id', t('yeridir', 'takes place in'), [1262, 590]],
  ['Deneyler', 'Moduller', 'gerceklestigi_modul_id', t('gerçekleşir', 'runs in'), [905, 640]], ['IletisimLoglari', 'Astronotlar', 'operator_astronot_id', t('kaydeder', 'is logged by'), null, .3],
];

const g = n => `date('now','localtime','${n} days')`, gs = (n, s) => `date('now','localtime','${n} days')||' ${s}'`;
const V = x => (typeof x === 'number' ? x : x == null ? 'NULL' : /^date\(/.test(x) ? x : `'${String(x).replace(/'/g, "''")}'`);
const KAYIT = {
  Ulkeler: [[1, t('Türkiye', 'Türkiye'), 'TUA', 'irtibat@tua.example', '2021-02-09', 12.5, 'Selin Yalçın'], [2, t('İtalya', 'Italy'), 'ASI', 'desk@asi.example', '1998-01-29', 14.0, 'Paolo Ferri'], [3, t('Japonya', 'Japan'), 'JAXA', 'desk@jaxa.example', '1998-01-29', 21.5, 'Yui Tanaka'], [4, t('Fransa', 'France'), 'CNES', 'desk@cnes.example', '1998-01-29', 17.0, 'Claire Morel'], [5, t('Kanada', 'Canada'), 'CSA', 'desk@csa.example', '1998-01-29', 9.5, 'Noah Clarke'], [6, t('Almanya', 'Germany'), 'DLR', 'desk@dlr.example', '1998-01-29', 25.5, 'Lena Vogt']].map(r => [...r, 1, g(-r[0] * 9)]),
  Gorevler: [[1, 'ANKA-7', t('Uzun süreli kalış', 'Long-duration stay'), g(-96), g(84), 410, t('Sürüyor', 'Active'), t('Kapalı ortamda bitki yetiştirme', 'Growing plants in a closed habitat')], [2, 'LODOS-2', t('Bakım ve onarım', 'Maintenance and repair'), g(-41), g(49), 185, t('Sürüyor', 'Active'), t('Soğutma hattını yenilemek', 'Renewing the cooling loop')], [3, 'POYRAZ-1', t('Gözlem', 'Observation'), g(20), g(140), 260, t('Planlandı', 'Planned'), t('Okyanus sıcaklığı haritası', 'Mapping ocean temperature')]],
  Astronotlar: [[1, 1, 1, 'Deniz', 'Aksoy', '1987-03-14', null, 'A+', t('Komutan', 'Commander')], [2, 1, 3, 'Kenji', 'Morita', '1984-11-02', null, '0+', t('Uçuş mühendisi', 'Flight engineer')], [3, 2, 2, 'Sofia', 'Rinaldi', '1990-06-21', null, 'B+', t('Uçuş mühendisi', 'Flight engineer')], [4, 2, 6, 'Jonas', 'Weber', '1982-01-30', null, 'A-', t('Bakım uzmanı', 'Maintenance specialist')], [5, 1, 5, 'Maya', 'Clarke', '1991-09-08', null, 'AB+', t('Görev uzmanı', 'Mission specialist')], [6, 1, 4, 'Lucas', 'Petit', '1986-12-17', null, '0-', t('Doktor', 'Doctor')], [7, 2, 1, 'Elif', 'Karan', '1992-05-05', null, 'A+', t('Görev uzmanı', 'Mission specialist')]],
  Moduller: [[1, 1, 'Anadolu', t('Laboratuvar', 'Laboratory'), '2024-04-12', 128, 4, 14.7, 21.8, t('Çalışıyor', 'Operational')], [2, 3, 'Sakura', t('Sera', 'Greenhouse'), '2023-08-30', 96, 2, 14.6, 24.1, t('Çalışıyor', 'Operational')], [3, 6, 'Rhein', t('Yaşam alanı', 'Living quarters'), '2022-02-18', 154, 6, 14.7, 22.3, t('Çalışıyor', 'Operational')], [4, 2, 'Adriatico', t('Depo', 'Storage'), '2022-10-05', 82, 2, 14.5, 17.9, t('Çalışıyor', 'Operational')], [5, 4, 'Mistral', t('Kenetlenme', 'Docking'), '2023-03-22', 61, 3, 14.4, 19.2, t('Bakımda', 'In maintenance')]],
  Ekipmanlar: [[1, 3, t('Oksijen üreteci', 'Oxygen generator'), 'OX-2041', 2021, 142, g(-118), 90, 1450], [2, 1, t('Santrifüj', 'Centrifuge'), 'CF-0308', 2023, 64, g(-22), 60, 820], [3, 2, t('Bitki ışığı paneli', 'Plant light panel'), 'PL-7719', 2023, 18, g(-71), 45, 610], [4, 4, t('Hava filtresi', 'Air filter'), 'AF-1180', 2022, 27, g(-34), 30, 95], [5, 5, t('Kenetlenme sensörü', 'Docking sensor'), 'DS-0056', 2022, 9, g(-12), 120, 40], [6, 3, t('Su geri kazanım ünitesi', 'Water recovery unit'), 'WR-3302', 2021, 198, g(-49), 60, 980], [7, 1, t('Soğuk saklama dolabı', 'Cold storage unit'), 'CS-4415', 2024, 73, g(-15), 90, 360]].map(([a, b, c, d, e, f, s, p, w]) => [a, b, c, d, e, f, t('Çalışıyor', 'Working'), s, p, w]),
  TibbiKategoriler: [[1, t('Ağrı kesici', 'Pain relief'), t('Oda sıcaklığı', 'Room temperature'), 400, 120], [2, t('Yara bakımı', 'Wound care'), t('Kuru', 'Dry'), 300, 80], [3, t('Antibiyotik', 'Antibiotics'), '2-8 °C', 200, 60], [4, t('Göz damlası', 'Eye drops'), '2-8 °C', 90, 30], [5, t('Serum', 'IV fluid'), t('Oda sıcaklığı', 'Room temperature'), 120, 40]].map(r => [...r, t('Düşük', 'Low'), 'Lucas Petit', '', g(-300)]),
  Envanter: [[1, 1, 3, 90, t('tablet', 'tablet'), 210], [2, 1, 4, 140, t('tablet', 'tablet'), 340], [3, 2, 4, 52, t('paket', 'pack'), 720], [4, 3, 1, 34, t('kutu', 'box'), 95], [5, 3, 4, 18, t('kutu', 'box'), 60], [6, 4, 3, 41, t('şişe', 'bottle'), 120], [7, 5, 4, 26, t('torba', 'bag'), 400]].map(([a, b, c, d, e, f]) => [a, b, c, d, e, g(f), `86900000${1000 + a * 37}`, 'Medika Demo', g(-60 - a), b]),
  KargoSevkiyatlari: [[1, 4, 6, 'Kargo-11', g(-64), g(-62), 2480, 'KX-118', t('Teslim alındı', 'Received'), 'A1'], [2, 1, 1, 'Kargo-12', g(-19), g(-17), 1965, 'KX-131', t('Teslim alındı', 'Received'), 'B2'], [3, 5, 3, 'Kargo-13', g(-1), g(1), 2310, 'KX-140', t('Yolda', 'In transit'), 'A1']],
  Bakimkayitleri: [[1, 4, 1, g(-118), 5.5, t('Filtre değişimi', 'Filter replacement'), t('2 filtre', '2 filters')], [2, 7, 2, g(-22), 2, t('Denge ayarı', 'Balancing'), null], [3, 4, 6, g(-49), 6, t('Pompa bakımı', 'Pump service'), t('conta', 'gasket')], [4, 3, 5, g(-12), 1.5, t('Kalibrasyon', 'Calibration'), null], [5, 7, 4, g(-34), 1, t('Temizlik', 'Cleaning'), null]].map(r => [...r, t('Tamamlandı', 'Completed'), '']),
  SaglikKayitlari: [[1, 1, 62, 118, 76, 36.6, 0.42, 7.2], [2, 2, 58, 121, 79, 36.5, 0.44, 6.4], [3, 3, 66, 115, 74, 36.7, 0.39, 7.0], [4, 4, 71, 128, 82, 36.6, 0.47, 5.6], [5, 5, 60, 112, 71, 36.4, 0.38, 7.5], [6, 6, 64, 119, 77, 36.6, 0.41, 6.9], [7, 7, 63, 116, 75, 36.5, 0.37, 7.1]].map(([a, b, ...r]) => [a, b, g(-a), ...r, r[5] < 6 ? t('Dinlenme önerildi', 'Rest advised') : t('Normal', 'Normal')]),
  Deneyler: [[1, 5, 2, t('Marul büyümesi', 'Lettuce growth'), t('Sürüyor', 'Active'), null, 18.4, g(-58), null, t('Biyoloji', 'Biology')], [2, 2, 1, t('Protein kristali', 'Protein crystals'), t('Sürüyor', 'Active'), null, 42.1, g(-31), null, t('Kimya', 'Chemistry')], [3, 1, 1, t('Alev davranışı', 'Flame behaviour'), t('Tamamlandı', 'Completed'), t('Alev küre biçimini koruyor', 'The flame keeps its spherical shape'), 63.7, g(-90), g(-47), t('Fizik', 'Physics')], [4, 6, 3, t('Uyku düzeni', 'Sleep pattern'), t('Sürüyor', 'Active'), null, 6.9, g(-74), null, t('Tıp', 'Medicine')]],
  NobetCizelgesi: [[1, 3, 1, 0, '00:00', '08:00'], [2, 1, 2, 0, '08:00', '16:00'], [3, 3, 7, 0, '16:00', '24:00'], [4, 5, 4, 0, '00:00', '12:00'], [5, 5, 3, 0, '12:00', '24:00'], [6, 2, 5, 0, '06:00', '18:00'], [7, 2, 6, 0, '18:00', '24:00'], [8, 1, 7, 1, '08:00', '16:00'], [9, 3, 1, 1, '00:00', '08:00']].map(([a, b, c, d, e, f]) => [a, b, c, g(d), e, f, t('Sistem takibi', 'System watch'), b === 5 ? t('Yüksek', 'High') : 'Normal']),
  SistemAlarmlari: [[1, 5, gs(-2, '03:12'), 'E-204', t('Kenetlenme basıncı düşük', 'Docking pressure low'), 3, 1, 4], [2, 2, gs(-1, '11:47'), 'W-081', t('Nem yüksek', 'Humidity high'), 1, 1, 5], [3, 3, gs(0, '05:20'), 'W-117', t('Oksijen üreteci bakım istiyor', 'Oxygen generator needs service'), 2, 0, null], [4, 4, gs(-6, '22:05'), 'W-032', t('Sıcaklık düşük', 'Temperature low'), 1, 1, 7]].map(r => [...r, t('Mürettebata bildirildi', 'Crew notified')]),
  IletisimLoglari: [[1, 1, t('Yer istasyonu', 'Ground control'), t('Günlük plan', 'Daily plan'), 98, 1.2, t('Ses', 'Voice'), gs(0, '07:00')], [2, 3, t('Yer istasyonu', 'Ground control'), t('Kargo zamanı', 'Cargo schedule'), 91, 4.8, t('Belge', 'Document'), gs(-1, '14:30')], [3, 5, t('Okul bağlantısı', 'School call'), t('Öğrenci soruları', 'Questions from pupils'), 87, 310, t('Görüntü', 'Video'), gs(-3, '10:15')]].map(([a, b, c, d, e, f, m, z]) => [a, b, c, d, e, f, 'AES-256', m, 2216.5, z]),
  yedek_arsiv: [],
};
const TUR = s => (/(_id|_mu|_yili|_kisi|_gun|_watt|_mb|_gb|_kg|_m3|_psi|_c|_saat|_yuzde|_mhz|_sys|_dia|nabiz|seviye|butce|butce_katkisi|vucut_sicakligi|radyasyon_mazuriyeti|stok_miktari|_limiti|_stok|kategori_ref|aktiflik_durumu)$/.test(s) ? 'NUMERIC' : 'TEXT');

/* Şema, tetikleyici ve kayıtlar tek SQL metni olarak */
export function kurulum() {
  const L = ['PRAGMA foreign_keys=OFF;'];
  for (const [ad, T] of Object.entries(TABLO)) {
    const S = T.s.split(' '), pk = S[0];
    L.push(`CREATE TABLE ${ad} (${S.map(s => { const n = s.replace('*', ''), r = s.endsWith('*') && ILISKI.find(i => i[0] === ad && i[2] === n); return `${n} ${n === pk ? 'INTEGER PRIMARY KEY' : TUR(n)}${r ? ` REFERENCES ${r[1]}` : ''}`; }).join(', ')});`);
  }
  for (const [ad, sutun] of [['Envanter', "'ürün '||OLD.urun_id"], ['Ekipmanlar', 'OLD.ekipman_adi'], ['Deneyler', 'OLD.deney_adi'], ['Astronotlar', "OLD.ad||' '||OLD.soyad"]])
    L.push(`CREATE TRIGGER trg_${ad}_sil AFTER DELETE ON ${ad} BEGIN INSERT INTO yedek_arsiv (tablo_adi, silinen_veri_adi, silinen_veri_id, silinme_tarihi, silme_nedeni) VALUES ('${ad}', ${sutun}, OLD.${TABLO[ad].s.split(' ')[0]}, datetime('now','localtime'), '${t('Kullanıcı sildi', 'Deleted by the user')}'); END;`);
  for (const [ad, R] of Object.entries(KAYIT)) if (R.length) L.push(`INSERT INTO ${ad} VALUES ${R.map(r => `(${r.map(V).join(',')})`).join(',')};`);
  return L.join('\n');
}

export const SORU = [
  [t('Şu an hangi modülde kim nöbetçi?', 'Who is on duty right now, and where?'), `SELECT m.modul_adi, a.ad, a.soyad, n.bitis_saati
FROM NobetCizelgesi n
JOIN Astronotlar a ON a.astronot_id = n.astronot_id
JOIN Moduller m ON m.modul_id = n.bolge_modul_id
WHERE n.tarih = date('now','localtime')
  AND strftime('%H:%M','now','localtime') >= n.baslangic_saati
  AND strftime('%H:%M','now','localtime') < n.bitis_saati`],
  [t('Hangi ekipmanın bakımı gecikti?', 'Which equipment is overdue for maintenance?'), `SELECT e.ekipman_adi, m.modul_adi,
  CAST(julianday('now') - julianday(e.son_bakim_tarihi) AS INT)
    - e.bakim_periyodu_gun AS geciken_gun
FROM Ekipmanlar e
JOIN Moduller m ON m.modul_id = e.konum_modul_id
WHERE geciken_gun > 0
ORDER BY geciken_gun DESC`],
  [t('Hangi malzeme kritik sınırın altında?', 'Which supplies are below the critical level?'), `SELECT k.kategori_adi, SUM(v.stok_miktari) AS stok,
  k.min_kritik_stok AS sinir
FROM Envanter v
JOIN TibbiKategoriler k ON k.kategori_id = v.kategori_id
GROUP BY k.kategori_id
HAVING stok < sinir`],
  [t('Bir kaydı sil, tetikleyici arşivlesin', 'Delete a record and let the trigger archive it'), `DELETE FROM Deneyler WHERE deney_id = 3;

SELECT tablo_adi, silinen_veri_adi, silinme_tarihi
FROM yedek_arsiv
ORDER BY arsiv_id DESC`],
];
