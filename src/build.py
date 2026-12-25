#!/usr/bin/env python3
"""Siteyi üretir: index.html (Türkçe), en/index.html (İngilizce), 404.html, sitemap.xml, robots.txt.

Metinler src/icerik.py içindedir. Ek paket gerekmez:  python src/build.py
"""
import calendar
import hashlib
import json
import math
import re
import sys
from datetime import date
from html import escape as e
from pathlib import Path

sys.dont_write_bytecode = True  # src/ siteyle birlikte yayınlanır, içinde ara dosya kalmasın
import icerik as I  # noqa: E402

KOK = Path(__file__).resolve().parent.parent
AY = [("Ocak", "January"), ("Şubat", "February"), ("Mart", "March"), ("Nisan", "April"), ("Mayıs", "May"), ("Haziran", "June"),
      ("Temmuz", "July"), ("Ağustos", "August"), ("Eylül", "September"), ("Ekim", "October"), ("Kasım", "November"), ("Aralık", "December")]
OYNAT = '<svg viewBox="0 0 20 20" aria-hidden="true"><path class="oynat" d="M6 3.500v13l10.500-6.500z"/><path class="kes" d="M5 4h3.500v12H5zM11.500 4H15v12h-3.500z"/></svg>'
SINYAL = ('<svg class="sinyal" viewBox="0 0 24 22" aria-hidden="true"><circle cx="12" cy="18.500" r="2.200"/><path d="M8.200 14.200a5.400 5.400 0 0 1 7.600 0"/>'
          '<path d="M4.900 10.300a10 10 0 0 1 14.200 0"/><path d="M1.700 6.400a14.600 14.600 0 0 1 20.600 0"/></svg>')


def coz(x, d):
    """İç içe yapıda (Türkçe, İngilizce) çiftlerini seçili dile indirger."""
    if isinstance(x, tuple) and len(x) == 2 and all(isinstance(a, str) for a in x):
        return x[d]
    if isinstance(x, dict):
        return {k: coz(v, d) for k, v in x.items()}
    if isinstance(x, (list, tuple)):
        return [coz(v, d) for v in x]
    return x


def bolunmez(html):
    """"Wi-Fi 7" satır sonunda ikiye bölünmesin. Etiketlere ve script içine dokunmaz."""
    parca, atla = re.split(r"(<[^>]*>)", html), False
    for i, x in enumerate(parca):
        if x.startswith("<"):
            if re.match(r"<(script|style|textarea|option)\b", x): atla = True
            elif re.match(r"</(script|style|textarea|option)", x): atla = False
        elif not atla:
            parca[i] = re.sub(r"Wi-Fi(?: \d)?", r'<bdi class="bb">\g<0></bdi>', x)
    return "".join(parca)


def ay_no(tarih):
    """Çizelgedeki yer: "2026-04" -> 4, "2026-04-29" -> 4.97."""
    (b_yil, b_ay), (yil, ay, *gun) = (map(int, x.split("-")) for x in (I.CIZELGE[0], tarih))
    return (yil - b_yil) * 12 + ay - b_ay + (gun[0] / calendar.monthrange(yil, ay)[1] if gun else 0)


def aylar():
    """Çizelgedeki aylar: [(ay sırası, yıl), ...]"""
    yil, ay = map(int, I.CIZELGE[0].split("-"))
    return [((ay - 1 + i) % 12, yil + (ay - 1 + i) // 12) for i in range(ay_no(I.CIZELGE[1]) + 1)]


def yol_bul(ad):
    return ad if "/" in ad else "assets/img/" + ad


def olcu(ad):
    """WebP dosyasının (en, boy) değeri."""
    b = (KOK / yol_bul(ad)).read_bytes()
    if b[:4] != b"RIFF" or b[8:12] != b"WEBP" or len(b) < int.from_bytes(b[4:8], "little") + 8:
        raise ValueError("WebP değil ya da yarım")
    if b[12:16] == b"VP8X":
        return int.from_bytes(b[24:27], "little") + 1, int.from_bytes(b[27:30], "little") + 1
    if b[12:16] == b"VP8L":
        n = int.from_bytes(b[21:25], "little")
        return (n & 0x3FFF) + 1, (n >> 14 & 0x3FFF) + 1
    return int.from_bytes(b[26:28], "little") & 0x3FFF, int.from_bytes(b[28:30], "little") & 0x3FFF


def uygulama_mi(k):
    return (KOK / "uygulama" / k / "index.html").exists()


def surum(yol):
    """Dosya değişince adresi de değişsin, tarayıcı eskisini kullanmasın."""
    return hashlib.sha256((KOK / yol).read_bytes()).hexdigest()[:8]


class Sayfa:
    def __init__(s, d):
        s.d, s.on, s.M = d, ("", "../")[d], coz(I.M, d)
        s.url = I.SITE + ("", "en/")[d]

    def t(s, k):
        return e(s.M[k])

    def x(s, cift):
        return e(cift if isinstance(cift, str) else cift[s.d])

    # ---- küçük parçalar ----
    def tekno(s, liste):
        return f'<p class="tekno"><span class="gorunmez">{s.t("teknolojiler")}: </span>' + "".join(f"<span>{s.x(a)}</span>" for a in liste) + "</p>"

    def maddeler(s, liste):
        return "<ul>" + "".join(f"<li>{s.x(a)}</li>" for a in liste) + "</ul>"

    def tarih(s, p):
        if not p["tarih"][0]:
            return ""
        return f'<p class="tarih">{s.x(p["tarih"])}' + (f"<span>{s.x(p['durum'])}</span>" if p.get("durum") else "") + "</p>"

    def bas_yazi(s, p):
        return f"<h3>{s.x(p['ad'])}</h3>\n{s.tarih(p)}\n<p>{s.x(p['metin'])}</p>"

    def kare(s, grup, k, sinif="", tembel=True, yazi=True, ek=""):
        ad, aciklama = k
        yol, (en, boy) = s.on + yol_bul(ad), olcu(ad)
        yukle = ' loading="lazy" decoding="async"' if tembel else ""
        return (f'<a class="kare {sinif}" href="{yol}" data-kare="{grup}" data-yazi="{s.x(aciklama)}" data-en="{en}" data-boy="{boy}"{ek}>'
                f'<img src="{yol}" alt="{"" if yazi else s.x(aciklama)}" width="{en}" height="{boy}"{yukle}>'
                + (f"<span>{s.x(aciklama)}</span>" if yazi else "") + "</a>")

    def bolum(s, baslik, *yazi):
        return f'<div class="bolum-bas belir"><h2>{s.t(baslik)}</h2><div>' + "".join(f"<p{' class=not' if i else ''}>{s.t(y)}</p>" for i, y in enumerate(yazi)) + "</div></div>"

    def iki_sutun(s, p, ek=""):
        return (f'<div class="is-ust belir"><div class="is-yazi">{s.bas_yazi(p)}</div>'
                f'<div class="is-yazi">{s.maddeler(p["maddeler"])}{s.tekno(p["tekno"])}{ek}</div></div>')

    def bag(s, p):
        """Projenin canlı adresi ve kaynak kodu, varsa."""
        b = "".join(f'<a class="btn" href="{p[k]}" target="_blank" rel="noopener">{s.t(m)}</a>' for k, m in (("url", "canli_site"), ("kaynak", "alt_kaynak")) if p.get(k))
        return f'<p class="dugmeler">{b}</p>' if b else ""

    def uygulama(s, p):
        """Projenin kendi arayüzü (uygulama/<id>/) ve altında ekran görüntüleri."""
        k, adres = p["id"], f"{s.on}uygulama/{p['id']}/"
        tan = ""
        if (KOK / "uygulama" / k / "tur.json").exists():
            tan = f"""<div class="tanitim" hidden><button type="button" class="btn">{OYNAT}{s.t('tanitim')}</button><p aria-live="polite">{s.t('gercek')}</p><div class="adimlar" aria-hidden="true"></div></div>
"""
        return f"""<div class="vitrin belir" data-tur="uygulama" data-adres="{adres}" data-ad="{s.x(p['ad'])}" data-dene="{s.t('gercek')}">
{s.cerceve(adres + ('?dil=tr', '')[s.d], s.x(p['ad']), s.x(p['ad']), adres + 'kapak.webp', s.t('yeni_sekme'), s.t('gez'))}
{tan}</div>
<div class="serit-kare dortlu belir">{"".join(s.kare(k, x) for x in p.get("kareler", ()))}</div>"""

    def ornek(s, p, sinif=""):
        """Sayfanın içinde çalışan örnek (js/<id>.js)."""
        return f'<div class="ornek belir"><div class="uyg{sinif} u-{p["id"]}" data-ornek="{p["id"]}" role="group" aria-label="{s.t("ornek")}: {s.x(p["ad"])}"><p class="js-yok">{s.t("js_yok")}</p></div></div>'

    def ekranlar(s, p):
        """Yalnız ekran görüntüsü: yatay ekranlarda ilki büyük, diğerleri altında; telefon ekranları yan yana."""
        (en, boy), kalan, buyuk = olcu(p["kareler"][0][0]), p["kareler"], ""
        if en >= boy:
            buyuk, kalan = s.kare(p["id"], kalan[0], "buyuk belir") + "\n", kalan[1:]
        serit = "".join(s.kare(p["id"], k) for k in kalan)
        return buyuk + (f'<div class="serit-kare {"dortlu" if buyuk else "dik"} belir">{serit}</div>' if serit else "")

    def cerceve(s, adres, ad, baslik, kapak, ac, dugme, en=1440, boy=900, tel=""):
        """Gerçek uygulamanın ya da sitenin içinde açıldığı pencere."""
        return (f'<div class="cerceve"><div class="cerceve-bas"><i></i><i></i><i></i><span>{baslik}</span>'
                f'<a href="{adres}" target="_blank" rel="noopener">{ac}</a></div>'
                f'<div class="gorus"><img class="kapak" src="{kapak}" alt="{ad}" width="{en}" height="{boy}" loading="lazy" decoding="async">{tel}'
                f'<button type="button" class="gir"><span>{dugme}</span></button><b class="bekleme" aria-hidden="true"></b></div></div>')

    # ---- bölümler ----
    def bas(s):
        kisi = {
            "@context": "https://schema.org", "@type": "Person", "name": "Kutay Sayın", "jobTitle": s.M["unvan"], "url": I.SITE,
            "image": I.SITE + "assets/img/kutay.webp", "email": "mailto:" + I.EPOSTA,
            "address": {"@type": "PostalAddress", "addressLocality": "İzmir", "addressCountry": "TR"},
            "alumniOf": {"@type": "CollegeOrUniversity", "name": s.M["egitim_1"]},
            "knowsAbout": ["Python", "React", "TypeScript", "Next.js", "Playwright", "pytest", "FastAPI", "Flask", "SQL", "Wi-Fi 7", "TR-369"],
            "sameAs": [I.LINKEDIN, I.GITHUB],
        }
        diger = ("en", "tr")[s.d]
        menu = "".join(f'<a href="#{k}">{s.t("menu_" + ad)}</a>' for k, ad in (("airties", "airties"), ("web", "web"), ("diger", "diger"), ("yetkinlikler", "yetkinlik"), ("yapay-zeka", "yz"), ("hakkimda", "hakkimda"), ("iletisim", "iletisim")))
        return f"""<!doctype html>
<html lang="{('tr', 'en')[s.d]}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{s.t('baslik')}</title>
<meta name="description" content="{s.t('tanim')}">
<link rel="canonical" href="{s.url}">
<link rel="alternate" hreflang="tr" href="{I.SITE}">
<link rel="alternate" hreflang="en" href="{I.SITE}en/">
<link rel="alternate" hreflang="x-default" href="{I.SITE}">
<meta property="og:type" content="profile">
<meta property="og:title" content="{s.t('baslik')}">
<meta property="og:description" content="{s.t('tanim')}">
<meta property="og:url" content="{s.url}">
<meta property="og:image" content="{I.SITE}assets/og-{('tr', 'en')[s.d]}.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:locale" content="{('tr_TR', 'en_US')[s.d]}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#0d3a43">
<link rel="icon" href="{s.on}assets/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="{s.on}assets/apple-touch-icon.png">
<link rel="preload" href="{s.on}assets/fonts/figtree-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="{s.on}css/style.css?{surum('css/style.css')}">
<script type="application/ld+json">{json.dumps(kisi, ensure_ascii=False)}</script>
<link rel="modulepreload" href="{s.on}js/ortak.js">
<link rel="modulepreload" href="{s.on}js/alan.js">
<link rel="modulepreload" href="{s.on}js/vitrin.js">
<script type="module" src="{s.on}js/site.js"></script>
</head>
<body>
<a class="atla" href="#icerik">{s.t('atla')}</a>
<header class="ust" data-guc="1">
<div class="sar">
<a class="marka" href="#giris">{SINYAL}Kutay Sayın</a>
<button type="button" id="menu-dugme" aria-expanded="false" aria-controls="menu">{s.t('menu')}</button>
<nav id="menu" aria-label="{s.t('menu')}">
{menu}
<a class="dil" href="{('en/', '../')[s.d]}" lang="{diger}" hreflang="{diger}" aria-label="{s.t('dil_etiket')}">{diger.upper()}</a>
</nav>
</div>
</header>
<main id="icerik">
"""

    def giris(s):
        halka = "".join(f'<circle cx="300" cy="300" r="{r}" opacity="{o}"/>' for r, o in ((144, .95), (198, .6), (252, .46), (306, .34)))
        dalga = "".join(f'<circle class="dalga-{i}" cx="300" cy="300" r="144"/>' for i in range(3))
        dugum = "".join(f'<li class="{"genis" if gen else ""}" style="--x:{50 + r * math.cos(math.radians(a)):.2f}%;--y:{50 + r * math.sin(math.radians(a)):.2f}%"><span>{e(ad)}</span></li>' for ad, a, r, gen in I.DUGUMLER)
        rakam = "".join(f"<div><dt>{s.x(ac)}</dt><dd>{e((tr, en)[s.d])}</dd></div>" for tr, en, ac in I.RAKAMLAR)
        n, ad = 0, ""
        for kelime in ("Kutay", "Sayın"):
            harf = ""
            for h in kelime:
                harf, n = harf + f'<i style="--g:{n}">{h}</i>', n + 1
            ad += (" " if ad else "") + f"<span>{harf}</span>"
        return f"""<section class="kahraman" id="giris">
<canvas class="alan" aria-hidden="true"></canvas>
<div class="sar">
<div class="kahraman-yazi">
<h1 aria-label="Kutay Sayın">{ad}</h1>
<p class="unvan">{s.t('unvan')}</p>
<p class="giris">{s.t('giris')}</p>
<p class="dugmeler"><a class="btn dolu" href="#airties">{s.t('cta_projeler')}</a><a class="btn" href="{s.on}{I.CV[s.d]}" download>{s.t('cta_cv')}</a></p>
<p class="durum">{s.t('durum')}</p>
</div>
<div class="ag">
<svg viewBox="0 0 600 600" aria-hidden="true">{halka}{dalga}</svg>
<img src="{s.on}assets/img/kutay.webp" alt="{s.t('foto_alt')}" width="760" height="760" fetchpriority="high">
<ul aria-label="{s.t('ag_etiket')}">{dugum}</ul>
</div>
<dl class="rakamlar">{rakam}</dl>
</div>
</section>
"""

    def yil(s):
        uzun = [f"{AY[a][s.d]} {y}" for a, y in aylar()]
        ay = "".join(f"<span>{AY[a][s.d][:3]}</span>" for a, _ in aylar())
        isaret = "\n".join(f'<p class="isaret" style="--x:{ay_no(g):.2f}"><span>{s.t(m)}</span></p>' for m, g in I.ISARET)
        satir = ""
        for n, (kimlik, ad, ilk, son, air) in enumerate(I.YIL):
            b, so = ay_no(ilk), ay_no(son)
            sure = uzun[b] + ("" if b == so else " – " + uzun[so])
            satir += (f'<li class="{"air" if air else "ken"}" style="--b:{b + 1};--s:{so + 2};--g:{n * 70}ms"><a href="#{kimlik}"><b>{s.x(ad)}</b>'
                      f'<span class="serit"><i></i></span><span class="gorunmez">, {sure}</span></a></li>')
        return f"""<section class="yil" id="yil">
<div class="sar">
<div class="bolum-bas belir"><h2>{s.t('yil_baslik')}</h2><div><p>{s.t('yil_giris')}</p></div></div>
<div class="cizelge belir" style="--n:{len(uzun)}" data-aylar="{e(json.dumps(uzun, ensure_ascii=False))}">
<div class="aylar{' sik' if len(uzun) > 14 else ''}" aria-hidden="true">{ay}</div>
{isaret}
<ol>{satir}</ol>
</div>
<p class="anahtar-yazi"><span class="air">{s.t('yil_airties')}</span><span class="ken">{s.t('yil_kendi')}</span></p>
</div>
</section>
"""

    def airties(s):
        isler = ""
        for p in I.AIRTIES:
            k = p["id"]
            if uygulama_mi(k):
                isler += f"""<article class="is genis" id="{k}">
{s.iki_sutun(p)}
{s.uygulama(p)}
</article>
"""
            else:
                isler += f"""<article class="is yan" id="{k}">
<div class="is-yazi belir">{s.bas_yazi(p)}{s.maddeler(p['maddeler'])}{s.tekno(p['tekno'])}</div>
{s.ornek(p, ' koyu' if k == 'gece' else '')}
</article>
"""
        return f"""<section class="airties" id="airties">
<div class="sar">
{s.bolum('airties_baslik', 'airties_giris', 'airties_not')}
{isler}</div>
</section>
"""

    def web(s):
        isler = ""
        for p in I.WEB:
            if uygulama_mi(p["id"]):
                isler += f"""<article class="is genis" id="{p['id']}">
{s.iki_sutun(p, s.bag(p))}
{s.uygulama(p)}
</article>
"""
                continue
            ilk = p["kareler"][0]
            tel = f'<img class="kapak kapak-tel" src="{s.on}assets/img/{p["tel"]}" alt="" width="560" height="1212" loading="lazy" decoding="async">'
            isler += f"""<article class="is genis" id="{p['id']}">
{s.iki_sutun(p, s.bag({'kaynak': p.get('kaynak')}))}
<div class="vitrin belir" data-tur="site" data-adres="{p['url']}" data-ad="{s.x(p['ad'])}">
<div class="gorunum" role="group" aria-label="{s.t('gorunum')}"><button type="button" data-g="masaustu" aria-pressed="true">{s.t('masaustu')}</button><button type="button" data-g="telefon" aria-pressed="false">{s.t('telefon')}</button></div>
{s.cerceve(p['url'], s.x(ilk[1]), e(p['url_ad']), f"{s.on}assets/img/{ilk[0]}", s.t('yeni_sekme'), s.t('site_ac'), *olcu(ilk[0]), tel)}
</div>
<div class="serit-kare belir">{"".join(s.kare(p['id'], k) for k in p['kareler'])}</div>
</article>
"""
        return f"""<section class="web" id="web">
<div class="sar">
{s.bolum('web_baslik', 'web_giris', 'web_not')}
{isler}</div>
</section>
"""

    def diger(s):
        isler = ""
        for p in I.DIGER:
            k, tek = p["id"], len(p["kareler"]) == 1
            if not (KOK / "js" / f"{k}.js").exists():
                isler += f"""<article class="is genis" id="{k}">
{s.iki_sutun(p, s.bag(p))}
{s.uygulama(p) if uygulama_mi(k) else s.ekranlar(p)}
</article>
"""
                continue
            ornek = s.ornek(p)
            asil = f'<div class="asil"><p>{s.t("asil_ekranlar")}</p><div class="serit-kare kucuk{" tek" if tek else ""}">{"".join(s.kare(k, x, yazi=False) for x in p["kareler"])}</div></div>'
            if k == "veritabani":
                isler += f"""<article class="is genis" id="{k}">
<div class="is-ust belir"><div class="is-yazi">{s.bas_yazi(p)}{s.tekno(p['tekno'])}</div><div class="is-yazi"><p class="dene">{s.x(p['dene'])}</p>{asil}</div></div>
{ornek}
</article>
"""
            else:
                isler += f"""<article class="is yan{' ters' if k == 'forum' else ''}" id="{k}">
<div class="is-yazi belir">{s.bas_yazi(p)}<p class="dene">{s.x(p['dene'])}</p>{s.tekno(p['tekno'])}{asil}</div>
{ornek}
</article>
"""
        return f"""<section class="diger" id="diger">
<div class="sar">
{s.bolum('diger_baslik', 'diger_giris')}
{isler}</div>
</section>
"""

    def yaratici(s):
        isler = ""
        for p in I.YARATICI:
            dinle = ""
            if p.get("spotify"):
                dinle = (f'<p class="dugmeler"><button type="button" class="btn" data-spotify="{p["spotify"]}">{s.t("dinle")}</button>'
                         f'<a class="btn" href="https://open.spotify.com/track/{p["spotify"]}" target="_blank" rel="noopener">Spotify</a></p>')
            isler += f"""<article class="eser belir" id="{p['id']}">
{s.kare(p['id'], p['kare'], yazi=False, ek=' data-egil="9"')}
<div>{s.bas_yazi(p)}
{s.tekno(p['tekno'])}
{dinle}</div>
</article>
"""
        return f"""<section class="yaratici" id="yaratici">
<div class="sar">
{s.bolum('yaratici_baslik', 'yaratici_giris')}
<div class="ikili">{isler}</div>
</div>
</section>
"""

    def yetkinlik(s):
        grup = ""
        for ad, liste in I.YETKINLIK:
            dugme = "".join(f'<button type="button" aria-pressed="false" data-p="{p}">{e(I.YETKINLIK_EN.get(t, t) if s.d else t)}<span class="gorunmez">: {", ".join(s.x(I.KISA_AD[k]) for k in p.split())}</span></button>' for t, p in liste)
            grup += f"<div><h3>{s.x(ad)}</h3><p>{dugme}</p></div>"
        isler = "".join(f'<li><a data-is="{k}" href="#{k}">{s.x(v)}</a></li>' for k, v in I.KISA_AD.items())
        return f"""<section class="yetkinlik" id="yetkinlikler">
<div class="sar">
{s.bolum('yetkinlik_baslik', 'yetkinlik_giris')}
<div class="esleme">
<div id="yetkinlik-alani">{grup}</div>
<ul id="yetkinlik-sonuc">{isler}</ul>
</div>
<p class="not"><b>{s.t('yetkinlik_diger')}:</b> {s.x(I.YETKINLIK_DIGER)}</p>
</div>
</section>
"""

    def yapay_zeka(s):
        kutu = lambda k: f'<div class="kutu"><b>{s.x(k[0])}</b><span>{s.x(k[1])}</span></div>'
        hat = lambda yol: '<svg class="hatlar" viewBox="0 0 800 100" preserveAspectRatio="none" aria-hidden="true">' + "".join(f'<path d="{yol(x)}"/>' for x in (100, 300, 500, 700)) + "</svg>"
        yonetici, *gorev, ben = I.YZ_EKIP
        modeller = f'<span class="gorunmez">{s.t("yz_model")}: </span>' + "".join(f"<span>{s.x(a)}</span>" for a in I.YZ_MODEL)
        return f"""<section class="yz" id="yapay-zeka">
<div class="sar">
<div class="bolum-bas belir"><h2>{s.t('yz_baslik')}</h2><div><p>{s.t('yz_giris')}</p><p class="not">{s.t('yz_ajan')}</p><p class="tekno">{modeller}</p></div></div>
<ol class="ekip belir">
<li class="yonetici">{kutu(yonetici)}{hat(lambda x: f"M400 0C400 58 {x} 42 {x} 100")}</li>
<li><ul class="gorevler">{"".join(f"<li>{kutu(k)}</li>" for k in gorev)}</ul></li>
<li class="ben">{hat(lambda x: f"M{x} 0C{x} 58 400 42 400 100")}{kutu(ben)}</li>
</ol>
<div class="nasil belir">{"".join(f"<div><h3>{s.x(a)}</h3><p>{s.x(b)}</p></div>" for a, b in I.YZ_NASIL)}</div>
<p class="yz-son belir">{s.t('yz_son')}</p>
</div>
</section>
"""

    def hakkimda(s):
        return f"""<section class="hakkimda" id="hakkimda">
<div class="sar">
<div class="belir"><h2>{s.t('hakkimda_baslik')}</h2>
<p class="buyuk">{s.t('hakkimda_1')}</p>
<p>{s.t('hakkimda_2')}</p></div>
<dl class="belir">
<div><dt>{s.t('deneyim_baslik')}</dt><dd><b>{s.t('deneyim_1')}</b>{s.t('deneyim_2')}<br>{s.t('deneyim_3')}</dd></div>
<div><dt>{s.t('egitim_baslik')}</dt><dd><b>{s.t('egitim_1')}</b>{s.t('egitim_2')}<br>{s.t('egitim_3')}</dd></div>
<div><dt>{s.t('dil_baslik')}</dt><dd>{s.t('dil_1')}<br>{s.t('dil_2')}</dd></div>
</dl>
</div>
</section>
"""

    def son(s):
        halka = "".join(f'<circle cx="300" cy="300" r="{r}" opacity="{o}" style="--g:{i * 90}ms"/>' for i, (r, o) in enumerate(((60, .6), (120, .5), (180, .4), (240, .3), (300, .2))))
        metin = {k: s.M[k] for k in ("kopyalandi", "tanitim", "durdur", "gez", "kendin", "yukleniyor", "yil_ay", "yil_ay1", "yil_ay0")} | {"konu": s.M["form_konu"]}
        veri = json.dumps(metin, ensure_ascii=False).replace("</", "<\\/")
        return f"""<section class="iletisim" id="iletisim">
<svg class="kose" viewBox="0 0 600 600" aria-hidden="true">{halka}</svg>
<div class="sar">
<div class="belir"><h2>{s.t('iletisim_baslik')}</h2>
<p class="buyuk">{s.t('iletisim_giris')}</p>
<p class="eposta"><a id="eposta" href="mailto:{I.EPOSTA}">{I.EPOSTA}</a></p>
<p class="dugmeler"><button type="button" class="btn dolu" id="kopyala" data-eposta="{I.EPOSTA}">{s.t('kopyala')}</button><a class="btn" href="{I.LINKEDIN}" target="_blank" rel="noopener">LinkedIn</a><a class="btn" href="{I.GITHUB}" target="_blank" rel="noopener">GitHub</a><a class="btn" href="{s.on}{I.CV[s.d]}" download>{s.t('cta_cv')}</a></p></div>
<form id="form" class="belir" novalidate>
<label for="ad">{s.t('form_ad')}</label><input id="ad" name="ad" autocomplete="name">
<label for="mesaj">{s.t('form_mesaj')}</label><textarea id="mesaj" name="mesaj" rows="5"></textarea>
<button type="submit" class="btn dolu">{s.t('form_gonder')}</button>
<p>{s.t('form_not')}</p>
</form>
</div>
</section>
</main>
<footer><div class="sar"><p>© {date.today().year} Kutay Sayın</p><p>{s.t('alt_not')} <a href="{I.GITHUB}/portfolio">{s.t('alt_kaynak')}</a></p></div></footer>
<dialog id="isik" aria-label="{s.t('ekranlar')}">
<figure><img src="data:," alt=""><figcaption></figcaption></figure>
<button type="button" id="isik-geri">{s.t('onceki')}</button><button type="button" id="isik-ileri">{s.t('sonraki')}</button><button type="button" id="isik-kapat">{s.t('kapat')}</button>
</dialog>
<script type="application/json" id="metin">{veri}</script>
</body>
</html>
"""

    def uret(s):
        return s.bas() + bolunmez(s.giris() + s.yil() + s.airties() + s.web() + s.diger() + s.yaratici() + s.yetkinlik() + s.yapay_zeka() + s.hakkimda() + s.son())


def kontrol():
    """icerik.py kendi içinde ve dosyalarla uyuşuyor mu? Sorunların listesini döndürür."""
    sorun, proje = [], I.AIRTIES + I.WEB + I.DIGER + I.YARATICI
    kimlik = [p.get("id") for p in proje]
    cift = lambda v: isinstance(v, tuple) and len(v) == 2 and all(isinstance(a, str) for a in v)
    for p in proje:
        k = p.get("id") or "?"
        if not re.fullmatch(r"[a-z][a-z0-9]*", k):
            sorun.append(f"{k}: id küçük harf ve tek sözcük olmalı, Türkçe harf içermemeli")
        if kimlik.count(k) > 1:
            sorun.append(f"{k}: aynı id iki projede var")
        sorun += [f"{k}: {a} alanı eksik ya da (Türkçe, İngilizce) çifti değil" for a in ("ad", "tarih", "metin") if not cift(p.get(a))]
        ornek = p in I.DIGER and (KOK / "js" / f"{k}.js").exists()
        if p not in I.YARATICI and not ornek and not p.get("maddeler"):
            sorun.append(f"{k}: maddeler alanı yok")
        if ornek and not cift(p.get("dene")):
            sorun.append(f"{k}: çalışan örnek var ama dene alanı yok")
        if p in I.WEB:
            sorun += [f"{k}: {a} alanı yok" for a in (("url",) if uygulama_mi(k) else ("url", "url_ad", "tel")) if not p.get(a)]
        if p not in I.AIRTIES + I.YARATICI and not p.get("kareler"):
            sorun.append(f"{k}: kareler boş, en az bir ekran görüntüsü gerekir")
        gorsel = [x[0] for x in p.get("kareler", [])] + [p[a] for a in ("tel", "kapak") if p.get(a)] + ([p["kare"][0]] if "kare" in p else [])
        if uygulama_mi(k):
            gorsel.append(f"uygulama/{k}/kapak.webp")
        for g in gorsel:
            try:
                olcu(g)
            except FileNotFoundError:
                sorun.append(f"{k}: {yol_bul(g)} dosyası yok")
            except ValueError as h:
                sorun.append(f"{k}: {yol_bul(g)} {h}")
        if k not in I.KISA_AD:
            sorun.append(f"{k}: KISA_AD listesinde yok")
    for ad, liste in (("KISA_AD", I.KISA_AD), ("YIL", [y[0] for y in I.YIL]), ("YETKINLIK", {k for _, L in I.YETKINLIK for _, p in L for k in p.split()})):
        sorun += [f"{ad}: {k} diye bir proje yok" for k in liste if k not in kimlik]
    son = ay_no(I.CIZELGE[1])
    for k, _, a, b, _ in I.YIL:
        if not 0 <= ay_no(a) <= ay_no(b) <= son:
            sorun.append(f"YIL: {k} ({a} – {b}) çizelgenin dışında ya da ters; gerekirse CIZELGE uzatılır")
    return sorun


def main():
    for akis in (sys.stdout, sys.stderr):
        akis.reconfigure(encoding="utf-8")
    sorun = kontrol()
    if sorun:
        sys.exit("Sayfa üretilmedi:\n  " + "\n  ".join(sorun))
    (KOK / "en").mkdir(exist_ok=True)
    for d, yol in enumerate(("index.html", "en/index.html")):
        (KOK / yol).write_text(Sayfa(d).uret(), encoding="utf-8", newline="\n")
    bugun = date.today().isoformat()
    (KOK / "sitemap.xml").write_text(
        '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
        + "".join(f"<url><loc>{I.SITE}{y}</loc><lastmod>{bugun}</lastmod></url>\n" for y in ("", "en/")) + "</urlset>\n", encoding="utf-8", newline="\n")
    (KOK / "robots.txt").write_text(f"User-agent: *\nAllow: /\nSitemap: {I.SITE}sitemap.xml\n", encoding="utf-8", newline="\n")
    (KOK / "404.html").write_text(
        '<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">'
        '<title>Sayfa bulunamadı | Kutay Sayın</title><meta name="robots" content="noindex"><link rel="stylesheet" href="/portfolio/css/style.css"></head>'
        '<body class="yok"><main><h1>Bu sayfa yok</h1><p>Adres değişmiş olabilir. This page does not exist.</p>'
        '<p><a class="btn dolu" href="/portfolio/">Ana sayfa</a></p></main></body></html>\n', encoding="utf-8", newline="\n")
    print("tamam:", ", ".join(("index.html", "en/index.html", "404.html", "sitemap.xml", "robots.txt")))


if __name__ == "__main__":
    main()
