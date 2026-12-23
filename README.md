# Kutay Sayın | Portfolyo

Yayındaki adres: https://kutaysayin.github.io/portfolio/ (English: https://kutaysayin.github.io/portfolio/en/)

Projelerin çoğu sayfanın içinde çalışır. Ziyaretçi ekran görüntüsüne bakmak yerine uygulamayı açıp gezebilir.

| Proje | Sayfada ne var |
|---|---|
| Cihaz izleme paneli, Nova test aracı, Wi-Fi test odası paneli | Gerçek arayüz, uydurma veri |
| Wi-Fi 7 gece testleri, Orbit bulut çevirisi | Kendi ekranları olmadığı için çalışan örnekler |
| ZekaTomi öğrenme platformu | Gerçek arayüz, uydurma hesaplar; her dersten bir konu açık, yapay zekâ kapalı |
| Dernek platformu, KadroNet | Canlı sitenin kendisi, masaüstü ve telefon görünümüyle |
| Restoran sistemi, destek forumu | Aynı akışların tarayıcıda yeniden yazılmış hâli |
| Uzay istasyonu veritabanı | Tıklanabilir şema ve tarayıcıda gerçekten koşan SQL |

Demolardaki cihazlar, kişiler, adresler ve sonuçlar uydurmadır. Hiçbiri bir sunucuya bağlanmaz.

## Yapı

```
index.html, en/index.html   src/build.py tarafından üretilir, elle değiştirmeyin
src/icerik.py               sitenin bütün metinleri (Türkçe, İngilizce)
src/build.py                sayfaları üretir
css/style.css
js/                         her proje için bir modül
uygulama/                   sunucusuz çalışan uygulama demoları
assets/                     görseller, yazı tipi, CV, sql.js
```

Çerçeve ve izleme kodu yok: düz HTML, CSS ve JavaScript.

## Metin değiştirmek

```
python src/build.py
python -m http.server 8000
```

Metinler `src/icerik.py` içinde, her satırda önce Türkçesi sonra İngilizcesi durur. `build.py` yalnız Python'un kendi kitaplığını kullanır.

## Kullanılan açık kaynak

- [sql.js](https://github.com/sql-js/sql.js) 1.17.0, MIT. Lisans metni: `assets/sql/LICENSE.txt`
- [Figtree](https://github.com/erikdkennedy/figtree) yazı tipi, SIL Open Font License 1.1
- Uygulama demolarının kitaplıkları kendi klasörlerindeki lisans dosyalarında yazar
