# Sitenin bütün metinleri. Her çift: (Türkçe, İngilizce).
# Değiştirdikten sonra:  python src/build.py   (eksik ya da yanlış bir şey varsa nedenini yazıp durur)
#
# Yeni proje: canlı adresi olan WEB listesine, gerisi DIGER listesine eklenir. WEB projesinin uygulama/<id>/ klasörü varsa canlı site
# yerine o açılır (site başka sayfanın içinde açılmıyorsa ya da giriş istiyorsa). Bir kaydın alanları:
#   id        küçük harf, Türkçe harfsiz, tek sözcük. Dosya adları da bununla başlar.
#   ad, tarih, metin, maddeler, tekno, kareler   zorunlu
#   durum, url, kaynak (GitHub adresi)           isteğe bağlı
# DIGER projesinin sayfadaki hâli hangi dosyaların bulunduğuna göre seçilir:
#   js/<id>.js               sayfanın içinde çalışan örnek (restoran, forum gibi)
#   uygulama/<id>/index.html projenin kendi arayüzü, pencere içinde; kapak.webp ister, tur.json varsa tanıtım düğmesi çıkar
#   ikisi de yoksa           ilk kare büyük, diğerleri altında
# Sonra aynı id KISA_AD, YETKINLIK ve YIL listelerine yazılır.

SITE = "https://kutaysayin.github.io/portfolio/"
EPOSTA = "kutaysayin.business@gmail.com"
LINKEDIN = "https://www.linkedin.com/in/kutaysayin/"
GITHUB = "https://github.com/kutaysayin"
CV = ("assets/Kutay_Sayin_CV.pdf", "assets/Kutay_Sayin_CV_EN.pdf")

M = {
    # --- genel ---
    "baslik": ("Kutay Sayın | Yazılım Geliştirici", "Kutay Sayın | Software Developer"),
    "tanim": (
        "Python, React ve TypeScript ile web uygulamaları ve test otomasyonu geliştiren yazılım geliştirici. Airties’teki beş proje, ZekaTomi öğrenme platformu ve diğer çalışmalar.",
        "Software developer building web applications and test automation with Python, React and TypeScript. Five projects at Airties, the ZekaTomi learning platform and other work.",
    ),
    "atla": ("İçeriğe geç", "Skip to content"),
    "menu": ("Menü", "Menu"),
    "menu_airties": ("Airties", "Airties"),
    "menu_web": ("Web projeleri", "Web projects"),
    "menu_diger": ("Diğer projeler", "More projects"),
    "menu_yetkinlik": ("Yetkinlikler", "Skills"),
    "menu_yz": ("Yapay zekâ", "AI"),
    "menu_hakkimda": ("Hakkımda", "About"),
    "menu_iletisim": ("İletişim", "Contact"),
    "dil_etiket": ("English version", "Türkçe sürüm"),

    # --- giriş ---
    "unvan": ("Yazılım Geliştirici", "Software Developer"),
    "giris": (
        "Web uygulamaları ve test otomasyonu geliştiriyorum. Son sekiz ayda Airties’te, Wi-Fi cihazlarını izleyen ve test eden beş projede çalıştım. Bir yandan da ortağı olduğum öğrenme platformu ZekaTomi’yi geliştiriyorum.",
        "I build web applications and test automation. Over the last eight months at Airties, I worked on five projects that monitor and test Wi-Fi devices. I also develop ZekaTomi, a learning platform I am a partner in.",
    ),
    "cta_projeler": ("Projeleri gör", "See the projects"),
    "cta_cv": ("CV’mi indir", "Download my CV"),
    "durum": ("İzmir’deyim, yeni iş tekliflerine açığım.", "Based in İzmir, Türkiye. Open to new roles."),
    "foto_alt": ("Kutay Sayın’ın portresi", "Portrait of Kutay Sayın"),
    "ag_etiket": ("En çok kullandığım teknolojiler", "Technologies I use most"),

    # --- yıl çizelgesi ---
    "yil_baslik": ("On üç ayda on bir proje", "Eleven projects in thirteen months"),
    "yil_giris": (
        "Okul projelerinden canlıda kullanılan ürünlere. Çizelgenin üstünde gezinin, o ay neler yaptığım görünsün. Bir satıra tıklayınca projeye gidersiniz.",
        "From coursework to products used in production. Move over the chart to see what I was doing that month. Select a row to jump to the project.",
    ),
    "yil_ay": ("{ay}: {n} proje", "{ay}: {n} projects"),
    "yil_ay1": ("{ay}: 1 proje", "{ay}: 1 project"),
    "yil_ay0": ("{ay}: okul dönemi", "{ay}: university term"),
    "yil_airties": ("Airties", "Airties"),
    "yil_kendi": ("Diğer projelerim", "My other projects"),
    "yil_basladim": ("Airties’e başladım", "Started at Airties"),
    "yil_mezun": ("Mezun oldum", "Graduated"),

    # --- airties ---
    "airties_baslik": ("Airties’te sekiz ay, beş proje", "Eight months at Airties, five projects"),
    "airties_giris": (
        "Airties, 25’ten fazla ülkede internet operatörlerine ev içi Wi-Fi çözümleri sunan bir teknoloji şirketi. Nisan ve Aralık 2026 arasında Customer Assurance ekibinde çalıştım. Zorunlu stajımın ardından şirketin teklifiyle, yasal staj süresinin sonuna kadar devam ettim.",
        "Airties provides home Wi-Fi solutions to internet operators in more than 25 countries. I worked in the Customer Assurance team from April to December 2026. After my compulsory internship I stayed on at the company’s offer, until the end of the legal internship period.",
    ),
    "airties_not": (
        "İlk üç uygulama gerçek arayüzüyle burada, tıklayıp gezebilirsiniz. Tasarımları ve ön yüzleri tamamen bana ait. İçlerindeki bütün veriler uydurmadır. Gece testleri ile bulut çevirisinin kendi ekranı olmadığı için onları çalışan örneklerle anlattım.",
        "The first three applications are here with their real interface, so you can click through them. Their design and front end are entirely mine. All the data inside is made up. The nightly tests and the cloud conversion have no screen of their own, so working examples explain them.",
    ),
    "gez": ("Tıklayın ve gezin", "Click and explore"),
    "kendin": ("Kendiniz gezin", "Take over"),
    "yeni_sekme": ("Yeni sekmede aç", "Open in a new tab"),
    "uygulama_ac": ("Uygulamayı aç", "Open the application"),
    "site_ac": ("Siteyi burada aç", "Open the site here"),
    "masaustu": ("Masaüstü", "Desktop"),
    "telefon": ("Telefon", "Phone"),
    "gorunum": ("Görünüm", "View"),
    "yukleniyor": ("Yükleniyor", "Loading"),
    "gercek": ("Gerçek arayüz, uydurma veri", "Real interface, made-up data"),
    "canli_site": ("Canlı site", "Live site"),
    "ornek": ("Çalışan örnek", "Working example"),
    "tanitim": ("Tanıtımı izle", "Watch the tour"),
    "durdur": ("Durdur", "Stop"),

    # --- web ---
    "web_baslik": ("Web projeleri", "Web projects"),
    "web_giris": (
        "Üçü de yayında, hepsini sayfadan ayrılmadan burada gezebilirsiniz. Dernek platformu ve KadroNet canlı sitenin kendisidir, telefonda nasıl göründüklerine de bakabilirsiniz.",
        "All three are live, and you can explore them right here. The association platform and KadroNet are the live sites themselves, so you can also see how they look on a phone.",
    ),
    "web_not": (
        "ZekaTomi burada gerçek arayüzüyle ama uydurma hesaplarla açılır. Resimli ve sesli beş ders ile birkaç LGS testi açık, ötekiler görünür ama kilitli. Yapay zekâ demoda kapalı.",
        "ZekaTomi opens here with its real interface and made-up accounts. Five illustrated, narrated lessons and a few exam practice tests are open; the rest are visible but locked. The AI is turned off in the demo.",
    ),
    "ekranlar": ("Ekran görüntüleri", "Screenshots"),

    # --- diğer ---
    "diger_baslik": ("Masaüstü, veritabanı ve forum", "Desktop, database and forum"),
    "diger_giris": ("Okul döneminde geliştirdiğim üç proje. Üçü de burada çalışıyor, deneyebilirsiniz.", "Three projects from my time at university. All three work right here, so try them."),
    "asil_ekranlar": ("Projenin asıl ekranları", "Original screens of the project"),

    # --- yaratıcı ---
    "yaratici_baslik": ("Yazılımın dışında", "Outside of software"),
    "yaratici_giris": (
        "Bilgisayar programcılığına Radyo ve Televizyon bölümünden geçtim. Görsel ve ses tarafıyla uğraşmayı bırakmadım.",
        "I moved to computer programming from a Radio and Television degree, and I never stopped working with image and sound.",
    ),

    # --- yetkinlik ---
    "yetkinlik_baslik": ("Hangi teknolojiyi nerede kullandım", "Which technology I used where"),
    "yetkinlik_giris": (
        "Bir teknolojiyi seçin, kullandığım projeler işaretlensin.",
        "Select a technology to highlight the projects where I used it.",
    ),
    "yetkinlik_sec": ("Seçili", "Selected"),
    "yetkinlik_diger": ("Bunların dışında", "Also"),

    # --- yapay zekâ (modeller, ajan ekibi ve açıklamalar aşağıda YZ_ listelerinde) ---
    "yz_baslik": ("Yapay zekâ ile nasıl çalışıyorum", "How I work with AI"),
    "yz_giris": (
        "2022’den beri neredeyse her gün yapay zekâ kullanıyorum. Yeni bir model çıktığında hemen deniyor, hangi işte iyi olduğunu kullanarak öğreniyorum. Bugün tek bir modelle değil, yönettiğim bir ajan ekibiyle çalışıyorum.",
        "I have used AI almost every day since 2022. When a new model comes out, I try it right away and learn what it is good at by using it. Today I do not rely on a single model. I run a team of agents.",
    ),
    "yz_ajan": (
        "Ajan, kendisine verilen görevi adım adım yürüten yapay zekâdır. Her birinin işi ve sınırı bellidir.",
        "An agent is an AI that carries out a task step by step. Each one has its own job and its own limits.",
    ),
    "yz_model": ("Kullandığım modeller", "Models I use"),
    "yz_son": (
        "Aynı araçlar herkesin elinde. Farkı, işi nasıl böldüğüm ve sonucu nasıl denetlediğim yaratıyor: günler sürecek bir işi saatler içinde tamamlayabiliyorum.",
        "Everyone has the same tools. What makes the difference is how I split the work and check the result: I can finish in hours what would take days.",
    ),

    # --- hakkımda ---
    "hakkimda_baslik": ("Hakkımda", "About me"),
    "hakkimda_1": (
        "İzmir’de yaşıyorum. İzmir Ekonomi Üniversitesi Bilgisayar Programcılığı programından Temmuz 2026’da mezun oldum. İhtiyacı dinlemekten kodlamaya, testten sunucuya kurulum ve teslim belgesine kadar işin her adımında çalıştım.",
        "I live in İzmir. I graduated from the Computer Programming program at İzmir University of Economics in July 2026. I have worked on every step of the job, from listening to the need and writing the code to testing, deployment and handover documents.",
    ),
    "hakkimda_2": (
        "Radyo ve Televizyon bölümünden geldiğim için video düzenleme ve Photoshop da biliyorum. Bir ekranın nasıl göründüğü, benim için nasıl çalıştığı kadar önemli.",
        "Coming from Radio and Television, I also know video editing and Photoshop. How a screen looks matters to me as much as how it works.",
    ),
    "js_yok": ("Bu örnek JavaScript ile çalışır.", "This example needs JavaScript."),
    "egitim_baslik": ("Eğitim", "Education"),
    "egitim_1": ("İzmir Ekonomi Üniversitesi", "İzmir University of Economics"),
    "egitim_2": ("Bilgisayar Programcılığı, ön lisans", "Computer Programming, associate degree"),
    "egitim_3": ("Mezuniyet: Temmuz 2026. Radyo ve Televizyon’dan yatay geçiş.", "Graduated in July 2026. Transferred from Radio and Television."),
    "deneyim_baslik": ("Deneyim", "Experience"),
    "deneyim_1": ("Airties, İzmir", "Airties, İzmir"),
    "deneyim_2": ("Yazılım Geliştirme ve Test Otomasyonu Stajyeri", "Software Development and Test Automation Intern"),
    "deneyim_3": ("Nisan – Aralık 2026", "April – December 2026"),
    "dil_baslik": ("Diller", "Languages"),
    "dil_1": ("Türkçe, ana dil", "Turkish, native"),
    "dil_2": ("İngilizce, B2", "English, B2"),

    # --- iletişim ---
    "iletisim_baslik": ("Birlikte çalışmak isterseniz", "If you would like to work together"),
    "iletisim_giris": (
        "Yazılım geliştirme, full-stack ve test otomasyonu alanında yeni bir iş arıyorum. Freelance projelere de açığım.",
        "I am looking for a new role in software development, full-stack or test automation. I am also open to freelance projects.",
    ),
    "kopyala": ("Adresi kopyala", "Copy address"),
    "kopyalandi": ("Kopyalandı", "Copied"),
    "form_ad": ("Adınız", "Your name"),
    "form_mesaj": ("Mesajınız", "Your message"),
    "form_gonder": ("E-postayı hazırla", "Prepare the email"),
    "form_not": ("E-posta uygulamanız bu metinle açılır, göndermeden önce son hâlini görürsünüz.", "Your email app opens with this text, so you can check it before sending."),
    "form_konu": ("Portfolyo üzerinden mesaj", "Message from your portfolio"),
    "alt_not": ("Çerçeve kullanılmadan HTML, CSS ve JavaScript ile yapıldı.", "Built with plain HTML, CSS and JavaScript, no framework."),
    "alt_kaynak": ("Kaynak kodu", "Source code"),
    "dinle": ("Burada dinle", "Play it here"),
    "kapat": ("Kapat", "Close"),
    "onceki": ("Önceki", "Previous"),
    "sonraki": ("Sonraki", "Next"),
    "teknolojiler": ("Teknolojiler", "Technologies"),
    "buyut": ("Büyüt", "Enlarge"),
}

# Yapay zekâ bölümü. Ekipte ilk kutu yönetici, son kutu Kutay, aradakiler görevlerdir.
YZ_MODEL = ["Claude", "Gemini", "ChatGPT", ("Kendi modellerim", "My own models")]
YZ_EKIP = [
    (("Proje yöneticisi ajan", "Project manager agent"),
     ("İşi parçalara böler. Kimin hangi dosyada, hangi sırayla çalışacağını belirler; bu yüzden ajanlar çakışmaz.", "Splits the job into parts and decides who works on which files, and in what order. That is why the agents never clash.")),
    (("Okuma", "Reading"), ("Kodu ve belgeleri tarar, gerekeni özetler.", "Goes through the code and documents and sums up what matters.")),
    (("Yazma", "Writing"), ("Kendine ayrılan bölümün kodunu ve testini yazar.", "Writes the code and the tests for the part it was given.")),
    (("Denetim", "Review"), ("Yazılanı ayrı bir model baştan inceler.", "A separate model checks the work from scratch.")),
    (("Güvenlik", "Security"), ("Açıkları, sızıntıları ve yetki hatalarını ayrı bir model arar.", "A separate model looks for vulnerabilities, leaks and permission errors.")),
    (("Son karar bende", "The final call is mine"),
     ("Testten geçmeyen iş yöneticiye geri döner. Neyin teslim edileceğine ben karar veririm.", "Work that fails its tests goes back to the manager. I decide what is ready to deliver.")),
]
YZ_NASIL = [
    (("İşe göre model", "The right model for the job"),
     ("Claude, Gemini ve ChatGPT modellerini birlikte kullanıyorum. Okuma, yazma, denetim ve güvenlik farklı modellere gidiyor; bazı Gemini modelleri alt ajan olarak çalışıyor. Kendi geliştirdiğim modeller de var.",
      "I use Claude, Gemini and ChatGPT models together. Reading, writing, review and security go to different models, and some Gemini models work as sub-agents. I also use models I built myself.")),
    (("Projeye göre ekip", "A team for every project"),
     ("Her projenin kendi ajanları ve skill dosyaları var. Skill dosyası, ajana o projenin kurallarını öğreten yönergedir. ZekaTomi için 14 ajan ve 6 skill dosyası yazdım.",
      "Every project has its own agents and skill files. A skill file is a set of instructions that teaches an agent the rules of that project. For ZekaTomi I wrote 14 agents and 6 skill files.")),
    (("Denetimsiz teslim yok", "Nothing ships unchecked"),
     ("Riskli komutlar çalışmadan durdurulur. Kodu yazan model kendi işini denetlemez. Testten ve ikinci bir denetimden geçmeyen kodu teslim etmiyorum.",
      "Risky commands are stopped before they run. The model that writes the code never reviews it. I do not deliver code until it has passed its tests and a second review.")),
]

# Yıl çizelgesi: ilk ve son ay. Daha eski ya da daha yeni bir proje eklenirse buradan uzatılır.
CIZELGE = ("2025-12", "2026-12")
ISARET = [("yil_basladim", "2026-04-29"), ("yil_mezun", "2026-07-10")]
# (id, ad, ilk ay, son ay, Airties mi)
YIL = [
    ("restoran", ("Restoran sipariş sistemi", "Restaurant ordering system"), "2025-12", "2025-12", False),
    ("forum", ("Psikoloji destek forumu", "Psychology support forum"), "2025-12", "2025-12", False),
    ("kadronet", ("KadroNet sitesi", "KadroNet website"), "2025-12", "2026-01", False),
    ("sarki", ("The Hand of the Void", "The Hand of the Void"), "2026-01", "2026-01", False),
    ("zekatomi", ("ZekaTomi öğrenme platformu", "ZekaTomi learning platform"), "2026-02", "2026-12", False),
    ("dernek", ("Dernek platformu", "Association platform"), "2026-04", "2026-04", False),
    ("panel", ("Cihaz izleme paneli", "Device monitoring dashboard"), "2026-05", "2026-12", True),
    ("bulut", ("Orbit testleri, bulut verisiyle", "Orbit tests on cloud data"), "2026-07", "2026-11", True),
    ("gece", ("Wi-Fi 7 gece testleri", "Nightly Wi-Fi 7 tests"), "2026-09", "2026-12", True),
    ("oda", ("Wi-Fi test odası paneli", "Wi-Fi test chamber control"), "2026-09", "2026-10", True),
    ("nova", ("Nova test aracı", "Nova test tool"), "2026-12", "2026-12", True),
]

AIRTIES = [
    {
        "id": "panel",
        "ad": ("Cihaz izleme ve karşılaştırma paneli", "Device monitoring and comparison dashboard"),
        "tarih": ("Mayıs – Aralık 2026", "May – December 2026"),
        "durum": ("Canlıda, QA ekibi kullanıyor", "In production, used by the QA team"),
        "metin": (
            "Modem ve router’lar durumlarını TR-369 standardıyla buluta bildiriyor. Bir cihaz bulutta eksik ya da eski görünüyorsa, veriyi hiç göndermemiş de olabilir, veri yolda kaybolmuş da. Geliştirdiğim web paneli iki tarafı alan alan karşılaştırıyor ve farkı kendisi işaretliyor.",
            "Modems and routers report their state to the cloud over the TR-369 standard. When a device looks incomplete or outdated in the cloud, it may never have sent the data, or the data may have been lost on the way. The web dashboard I built compares both sides field by field and flags the difference by itself.",
        ),
        "maddeler": [
            ("20’den fazla cihaz tek yerden inceleniyor", "More than 20 devices inspected in one place"),
            ("Bulut analizi, API sağlığı ve yönetim sayfaları", "Cloud analysis, API health and admin pages"),
            ("2.000’den fazla otomatik test, tek komutla kurulum", "More than 2,000 automated tests, one-command deployment"),
        ],
        "tekno": ["Python", "Flask", "React", "TypeScript", "Tailwind CSS", "Avro", "pytest", "Vitest", "Playwright"],
        "kareler": [
            ("uygulama/panel/ekran-1.webp", ("Genel bakışta sorunlu cihazlar, sorunun adıyla birlikte en üstte durur.", "The overview lists devices with problems first, each labeled with its problem.")),
            ("uygulama/panel/ekran-2.webp", ("Uzun çubuk, cihazın 42 dakika boyunca veri göndermediğini gösterir.", "The tall bar shows that the device sent nothing for 42 minutes.")),
            ("uygulama/panel/ekran-3.webp", ("Karşılaştırma farkı alan alan gösterir: bulutta 80 MHz, cihazda 160 MHz.", "The comparison is field by field: 80 MHz in the cloud, 160 MHz on the device.")),
            ("uygulama/panel/ekran-4.webp", ("Bu grafik her Wi-Fi bandının ne kadar dolu olduğunu gösterir.", "This chart shows how busy each Wi-Fi band is.")),
        ],
    },
    {
        "id": "nova",
        "ad": ("Nova test aracı", "Nova test tool"),
        "tarih": ("Aralık 2026", "December 2026"),
        "durum": ("Tamamlandı", "Completed"),
        "metin": (
            "Airties Nova, internet operatörlerinin Wi-Fi cihazlarını test ettiği platform. Testleri sıraya alan, canlı gösteren ve sonuçlarını açıklayan bu aracı geliştirdim. Bir test kaldığında araç logları okuyor ve sorunun nereden geldiğini kanıtıyla gösteriyor.",
            "Airties Nova is the platform internet operators use to test their Wi-Fi devices. I built this tool, which queues the tests, shows them live and explains the results. When a test fails, it reads the logs and shows, with evidence, where the problem came from.",
        ),
        "maddeler": [
            ("Ürünü gerçek bir kullanıcı gibi gezen 50’den fazla Playwright testi", "More than 50 Playwright tests that use the product like a real user"),
            ("66 kurallı hata analizi: araç mı, test düzeneği mi, cihaz mı", "Failure analysis with 66 rules: the tool, the test setup or the device"),
            ("Koşuları sıraya alan ve canlı gösteren panel", "A dashboard that queues the runs and shows them live"),
        ],
        "tekno": ["Python", "Playwright", "pytest", "YAML", "JavaScript", "HTML", "CSS"],
        "kareler": [
            ("uygulama/nova/ekran-1.webp", ("Koşu başlamadan önce kurulum, cihazlar ve test listesi son kez gösterilir.", "Before a run starts, the setup, the devices and the test list are shown one last time.")),
            ("uygulama/nova/ekran-2.webp", ("Geçmiş ekranı çalışan ve planlanan koşuları adım adım izletir.", "The history screen follows running and scheduled runs step by step.")),
            ("uygulama/nova/ekran-3.webp", ("Arayüz testi, bozulan sayfayı videosu ve ekran görüntüsüyle bildirir.", "The UI test reports a broken page with a video and a screenshot.")),
            ("uygulama/nova/ekran-4.webp", ("Sonuç tablosu her hatanın nedenini ve kaynağını yanında yazar.", "The results table lists the reason and the source of every failure.")),
        ],
    },
    {
        "id": "oda",
        "ad": ("Wi-Fi test odası kontrol paneli", "Wi-Fi test chamber control panel"),
        "tarih": ("Eylül – Ekim 2026", "September – October 2026"),
        "durum": ("Teslim edildi", "Delivered"),
        "metin": (
            "Wi-Fi hızı, dış sinyallerden yalıtılmış bir odada ölçülür. Odadaki sinyal zayıflatıcıyı, döner tablayı ve Wi-Fi istemcisini tek web sayfasından yöneten uygulamayı sıfırdan geliştirdim.",
            "Wi-Fi speed is measured in a chamber shielded from outside signals. I built, from scratch, the application that controls the chamber’s signal attenuator, turntable and Wi-Fi client from a single web page.",
        ),
        "maddeler": [
            ("Test kuyruğu ve canlı hız ölçümü aynı ekranda", "Test queue and live speed measurement on one screen"),
            ("802.11a’dan Wi-Fi 7’ye kadar istemci bağlantısı", "Client connections from 802.11a to Wi-Fi 7"),
            ("Donanım olmadan da çalışan simülasyon modu, 1.300’den fazla test", "A simulation mode that works without hardware, more than 1,300 tests"),
        ],
        "tekno": ["Python", "FastAPI", "SQLite", "JavaScript", "iperf2", "Linux"],
        "kareler": [
            ("uygulama/oda/ekran-1.webp", ("Kuyruk ekranı: biten, çalışan ve sırasını bekleyen testler.", "Queue screen: finished, running and waiting tests.")),
            ("uygulama/oda/ekran-2.webp", ("İstemci ekranı cihazı seçilen Wi-Fi sürümüyle ağa bağlar.", "The client screen connects the device with the chosen Wi-Fi version.")),
            ("uygulama/oda/ekran-3.webp", ("Zayıflatıcılar sinyali kısar, cihaz uzaklaşmış gibi olur.", "The attenuators weaken the signal, as if the device had moved away.")),
            ("uygulama/oda/ekran-4.webp", ("Trafik ekranı hızı iki yönde ve canlı ölçer.", "The traffic screen measures speed live, in both directions.")),
        ],
    },
    {
        "id": "gece",
        "ad": ("Wi-Fi 7 gece testleri", "Nightly Wi-Fi 7 tests"),
        "tarih": ("Eylül – Aralık 2026", "September – December 2026"),
        "durum": ("Her gece otomatik koşuyor", "Runs automatically every night"),
        "metin": (
            "Yeni nesil Wi-Fi özelliklerini her gece kendiliğinden deneyen senaryolar yazdım: ağ haritası, cihaz ekranları, bulut verisi ve trafik altında çoklu bant bağlantısı (MLO). Sabah sonuçları inceleyip her hatanın nereden geldiğini ayırdım.",
            "I wrote scenarios that try next-generation Wi-Fi features by themselves every night: network map, device screens, cloud data and multi-link operation (MLO) under traffic. In the morning I went through the results and worked out where each failure came from.",
        ),
        "maddeler": [
            ("15 yeni Wi-Fi 7 senaryosu", "15 new Wi-Fi 7 scenarios"),
            ("Ekip olarak 27 senaryo ve %79 Wi-Fi 7 test kapsamı", "27 scenarios and 79% Wi-Fi 7 test coverage as a team"),
            ("Her hata ürün, test kodu ya da ortam diye ayrıldı", "Every failure sorted as product, test code or environment"),
        ],
        "tekno": ["Python", "browser-use", "REST API", "IxChariot", "Wi-Fi 7"],
    },
    {
        "id": "bulut",
        "ad": ("Orbit testlerini bulut verisiyle çalıştırma", "Running Orbit tests on cloud data"),
        "tarih": ("Temmuz – Kasım 2026", "July – November 2026"),
        "durum": ("Teslim edildi", "Delivered"),
        "metin": (
            "Airties’in test altyapısı Orbit, test ettiği cihaza doğrudan bağlanmak zorundaydı. Bu erişimi vermeyen cihazlar için, veriyi buluttan toplayıp altyapının beklediği biçime çeviren servisi yazdım. Aynı testler artık bu cihazlarda da çalışıyor.",
            "Orbit, the Airties test platform, had to connect directly to the device under test. For devices that do not allow that access, I wrote a service that collects the data from the cloud and converts it into the format the framework expects. The same tests now run on those devices too.",
        ),
        "maddeler": [
            ("38 test senaryosu uyarlandı: 2,4 GHz, 5 GHz ve platform", "38 test scenarios adapted: 2.4 GHz, 5 GHz and platform"),
            ("İkinci bir üreticinin cihazı uçtan uca eklendi", "A second manufacturer’s device added end to end"),
            ("Türkçe ve İngilizce teslim belgeleri", "Handover documents in Turkish and English"),
        ],
        "tekno": ["Python", "Linux", "systemd", "Docker Compose", "REST API", "Avro"],
    },
]

WEB = [
    {
        "id": "zekatomi",
        "ad": ("ZekaTomi öğrenme platformu", "ZekaTomi learning platform"),
        "tarih": ("Şubat 2026 – sürüyor", "February 2026 – present"),
        "durum": ("Canlıda", "Live"),
        "url": "https://zekatomi.com",
        "metin": (
            "İlkokul ve ortaokul öğrencilerinin ders çalıştığı, velilerin de gelişimi izlediği, yapay zekâ destekli öğrenme platformu. Lacivert Bilişim’e şubatta stajyer olarak girdim, nisanda proje ortağı oldum. Yazılımını ben başlattım ve kodun büyük bölümünü yazdım, temmuzdan beri ikinci bir geliştiriciyle sürdürüyoruz.",
            "A learning platform with AI support, where primary and middle school students study and parents follow their progress. I joined Lacivert Bilişim as an intern in February and became a partner in the project in April. I started its software and wrote most of the code; since July I have been working on it with a second developer. The interface is in Turkish.",
        ),
        "maddeler": [
            ("Hareketli ve seslendirilmiş konu anlatımı, yanlış yapılan bölümün yeniden anlatımı", "Animated lessons with narration, and a second explanation of the parts a student got wrong"),
            ("Cevabı söylemeden yol gösteren yapay zekâ öğretmeni, LGS soru bankası ve süreli denemeler", "An AI tutor that guides without giving the answer, a question bank and timed practice exams"),
            ("Altı rol için ayrı panel, 400 API ucu, 61 veritabanı tablosu, 800’den fazla otomatik test", "Separate panels for six roles, 400 API endpoints, 61 database tables, more than 800 automated tests"),
        ],
        "tekno": ["React", "TypeScript", "Node.js", "Express", "PostgreSQL", "Framer Motion", "OpenAI API", "Gemini API", "ElevenLabs", "Playwright", "Vitest"],
        "kareler": [
            ("uygulama/zekatomi/ekran-1.webp", ("Konu resimli ve sesli slaytlarla anlatılır, metin altında ilerler.", "Lessons use illustrated, narrated slides, and the text follows below.")),
            ("uygulama/zekatomi/ekran-2.webp", ("Yanlış cevapta doğru seçenek ve çözümü açılır.", "After a wrong answer, the right option and the solution appear.")),
            ("uygulama/zekatomi/ekran-3.webp", ("Öğrenci deneme netlerinin nasıl değiştiğini görür.", "Students see how their practice exam scores change.")),
            ("uygulama/zekatomi/ekran-4.webp", ("Veli, çocuğun hangi gün ne kadar çalıştığını izler.", "Parents follow how long the child studied each day.")),
        ],
    },
    {
        "id": "dernek",
        "ad": ("Dernek platformu", "Association platform"),
        "tarih": ("Nisan 2026, demo", "April 2026, demo"),
        "url": "https://cetin-gungor-site.vercel.app",
        "url_ad": "cetin-gungor-site.vercel.app",
        "metin": (
            "Bir sektör derneği için hazırladığım full-stack demo. Ziyaretçiye açık site, üyelerin girdiği portal ve yönetim paneli aynı uygulamanın içinde. Giriş sayfasındaki düğmelerle üye ya da yönetici olarak gezebilirsiniz.",
            "A full-stack demo I prepared for a trade association. The public website, the member portal and the admin panel live in one application. Buttons on the sign-in page let you look around as a member or an admin.",
        ),
        "maddeler": [
            ("45 sayfa, 30 API ucu ve 15 veri modeli", "45 pages, 30 API endpoints and 15 data models"),
            ("Rol bazlı giriş, etkinlik kaydı, aidat takibi ve demo ödeme akışı", "Role-based sign-in, event registration, membership fees and a demo payment flow"),
            ("Haberler için zengin metin editörü, KVKK metni ve çevrimdışı destek", "Rich text editor for news, privacy notice and offline support"),
        ],
        "tekno": ["Next.js", "React", "TypeScript", "Tailwind CSS", "Prisma", "PostgreSQL", "NextAuth", "Zod"],
        "tel": "dernek-tel.webp",
        "kareler": [
            ("dernek-1.webp", ("Açılış sayfası", "Home page")),
            ("dernek-2.webp", ("Üye dizini", "Member directory")),
            ("dernek-3.webp", ("Üye portalı", "Member portal")),
            ("dernek-4.webp", ("Yönetim paneli", "Admin panel")),
            ("dernek-5.webp", ("Haber yönetimi", "News management")),
        ],
    },
    {
        "id": "kadronet",
        "ad": ("KadroNet kurumsal sitesi", "KadroNet corporate website"),
        "tarih": ("Aralık 2025 – Ocak 2026, müşteri projesi", "December 2025 – January 2026, client project"),
        "url": "https://kadronet.com.tr",
        "url_ad": "kadronet.com.tr",
        "metin": (
            "Kurumsal danışmanlık veren bir şirketin web sitesi. Tasarımdan yayına bir haftada, tek başıma tamamladım.",
            "Website of a corporate consultancy. I completed it on my own, from design to launch, in one week.",
        ),
        "maddeler": [
            ("Mobil uyumlu arayüz, açık ve koyu tema", "Responsive interface with light and dark themes"),
            ("Teknik ve sayfa içi SEO", "Technical and on-page SEO"),
            ("Görsel optimizasyonu ve hızlı açılış", "Image optimization for faster loading"),
        ],
        "tekno": ["HTML", "CSS", "JavaScript", "SEO"],
        "tel": "kadronet-tel.webp",
        "kareler": [
            ("kadronet-1.webp", ("Açılış sayfası", "Home page")),
            ("kadronet-2.webp", ("Hizmetler", "Services")),
            ("kadronet-3.webp", ("Kurumsal", "About the company")),
        ],
    },
]

DIGER = [
    {
        "id": "restoran",
        "ad": ("Restoran sipariş ve rezervasyon sistemi", "Restaurant ordering and reservation system"),
        "tarih": ("Aralık 2025", "December 2025"),
        "metin": (
            "Müşteri, personel ve yönetici için ayrı ekranları olan masaüstü uygulaması. Müşteri sipariş verip masa ayırtıyor, personel siparişi hazırlayıp teslim ediyor, yönetici menüyü ve günlük ciroyu izliyor.",
            "A desktop application with separate screens for customers, staff and managers. Customers order and book a table, staff prepare and deliver orders, managers follow the menu and daily revenue.",
        ),
        "dene": ("Masaüstü uygulaması tarayıcıda çalışmadığı için aynı ekranları burada yeniden yazdım. Müşteri olarak sipariş verin, sonra personel ve yönetici girişinden aynı siparişe bakın.", "A desktop application cannot run in the browser, so I rebuilt the same screens here. Place an order as a customer, then look at it from the staff and manager sign-in."),
        "tekno": ["Python", "Tkinter", "SQLite"],
        "kapak": "restoran-5.webp",
        "kareler": [
            ("restoran-5.webp", ("Müşteri: menü ve sepet", "Customer: menu and basket")),
            ("restoran-9.webp", ("Yönetici: ürünler ve ciro", "Manager: products and revenue")),
            ("restoran-8.webp", ("Personel: sipariş ve rezervasyon", "Staff: orders and reservations")),
            ("restoran-7.webp", ("Müşteri: rezervasyon", "Customer: reservation")),
            ("restoran-6.webp", ("Müşteri: sipariş geçmişi", "Customer: order history")),
            ("restoran-1.webp", ("Giriş ekranı", "Start screen")),
            ("restoran-2.webp", ("Müşteri girişi", "Customer sign-in")),
            ("restoran-3.webp", ("Personel girişi", "Staff sign-in")),
            ("restoran-4.webp", ("Yönetici girişi", "Manager sign-in")),
        ],
    },
    {
        "id": "veritabani",
        "ad": ("Uzay istasyonu veritabanı", "Space station database"),
        "tarih": ("", ""),
        "metin": (
            "Bir uzay istasyonunun astronot, modül, deney, nöbet ve kargo kayıtları için tasarladığım ilişkisel veritabanı. 15 normalize tablo, tetikleyiciler ve saklı yordamlar içeriyor.",
            "A relational database I designed for a space station’s records of astronauts, modules, experiments, shifts and cargo. It has 15 normalized tables, triggers and stored procedures.",
        ),
        "dene": ("Bir tabloya tıklayın, sütunları ve bağlı olduğu tablolar görünsün. Sorgu bölümünde hazır sorulardan birini seçin ya da kendi SQL’inizi yazın: sorgunuz tarayıcınızda gerçekten çalışıyor. Şemayı MySQL için tasarladım, burada SQLite ile koşuyor.", "Select a table to see its columns and the tables it is linked to. In the query tab, pick a ready-made question or write your own SQL: it really runs, right in your browser. I designed the schema for MySQL; here it runs on SQLite."),
        "tekno": ["MySQL", "SQL"],
        "kapak": "uzay.webp",
        "kareler": [("uzay.webp", ("Varlık ilişki diyagramı", "Entity relationship diagram"))],
    },
    {
        "id": "forum",
        "ad": ("Psikoloji destek forumu", "Psychology support forum"),
        "tarih": ("Aralık 2025", "December 2025"),
        "metin": (
            "Kullanıcıların yaşadıklarını paylaşıp birbirine destek olabildiği web forumu. Hesap açma, paylaşım yazma ve yorumlaşma akışları var.",
            "A web forum where people can share what they have been through and support each other, with accounts, posts and comments.",
        ),
        "dene": ("Bir paylaşımı açın, yorum yazın ya da yeni bir paylaşım ekleyin. Yazdıklarınız yalnız bu sayfada kalır.", "Open a post, write a comment or add a new post. What you write stays on this page only."),
        "tekno": ["PHP", "SQL", "HTML", "CSS"],
        "kapak": "forum.webp",
        "kareler": [("forum.webp", ("Topluluk paylaşımları", "Community posts"))],
    },
]

YARATICI = [
    {
        "id": "sarki",
        "ad": ("The Hand of the Void", "The Hand of the Void"),
        "tarih": ("Ocak 2026, Spotify’da", "January 2026, on Spotify"),
        "metin": (
            "Yapay zekâ ile ürettiğim ilk şarkı, Notimportant adıyla yayında. Kapağını da ben tasarladım.",
            "The first song I produced with AI, released under the name Notimportant. I designed the cover as well.",
        ),
        "tekno": ["Photoshop", ("Yapay zekâ ile müzik", "AI music production")],
        "kare": ("hand-of-the-void.webp", ("The Hand of the Void şarkısının kapağı", "Cover of The Hand of the Void")),
        "spotify": "25MGcodXKwQ9jnWywePWIR",
    },
    {
        "id": "afis",
        "ad": ("Fight Club afişi", "Fight Club poster"),
        "tarih": ("", ""),
        "metin": (
            "Film için hazırladığım afiş çalışması. Mor ve turuncunun çatışması, iç içe geçen iki profil ve filmin simgesi sabun.",
            "A poster study for the film: purple against orange, two overlapping profiles and the film’s signature bar of soap.",
        ),
        "tekno": ["Photoshop"],
        "kare": ("fight-club.webp", ("Fight Club filmi için afiş tasarımı", "Poster design for the film Fight Club")),
    },
]

# Yetkinlikler: grup -> [(teknoloji, [kullanıldığı projeler])]
YETKINLIK = [
    (("Backend", "Backend"), [("Python", "panel nova gece oda bulut restoran"), ("Flask", "panel"), ("FastAPI", "oda"), ("REST API", "panel gece bulut dernek zekatomi"), ("Node.js ve Express", "zekatomi"), ("Next.js", "dernek"), ("PHP", "forum")]),
    (("Frontend", "Frontend"), [("React", "panel dernek zekatomi"), ("TypeScript", "panel dernek zekatomi"), ("JavaScript", "nova oda kadronet"), ("Tailwind CSS", "panel dernek"), ("HTML ve CSS", "nova kadronet forum zekatomi"), ("Framer Motion", "zekatomi")]),
    (("Test", "Testing"), [("Playwright", "panel nova zekatomi"), ("pytest", "panel nova oda"), ("Vitest", "panel zekatomi"), ("browser-use", "gece")]),
    (("Veri", "Data"), [("PostgreSQL", "dernek zekatomi"), ("MySQL", "veritabani"), ("SQLite", "oda restoran"), ("Avro", "panel bulut")]),
    (("Yapay zekâ", "AI"), [("OpenAI API", "zekatomi"), ("Gemini API", "zekatomi"), ("ElevenLabs", "zekatomi")]),
    (("Sistem", "Systems"), [("Linux", "oda bulut panel"), ("Docker Compose", "bulut"), ("systemd", "bulut")]),
    (("Ağ ve Wi-Fi", "Network and Wi-Fi"), [("TR-369 (USP)", "panel bulut"), ("EasyMesh", "bulut"), ("Wi-Fi 7 ve MLO", "gece oda"), ("iperf, IxChariot", "oda gece")]),
    (("Tasarım", "Design"), [("Photoshop", "sarki afis"), ("SEO", "kadronet dernek"), ("UI/UX", "panel oda dernek kadronet zekatomi")]),
]
YETKINLIK_EN = {"Node.js ve Express": "Node.js and Express", "HTML ve CSS": "HTML and CSS", "Wi-Fi 7 ve MLO": "Wi-Fi 7 and MLO"}
YETKINLIK_DIGER = (
    "C#, Java, Bootstrap, JSON, XML, Git, GitHub, Jira, VS Code, Visual Studio, IntelliJ IDEA, tasarım sistemleri, tipografi ve renk, sayfa hızı, video düzenleme.",
    "C#, Java, Bootstrap, JSON, XML, Git, GitHub, Jira, VS Code, Visual Studio, IntelliJ IDEA, design systems, typography and color, page speed, video editing.",
)
KISA_AD = {
    "panel": ("Cihaz paneli", "Device dashboard"), "nova": ("Nova test aracı", "Nova test tool"), "gece": ("Gece testleri", "Nightly tests"),
    "oda": ("Test odası", "Test chamber"), "bulut": ("Bulut verisi", "Cloud data"), "zekatomi": ("ZekaTomi", "ZekaTomi"), "dernek": ("Dernek platformu", "Association platform"),
    "kadronet": ("KadroNet", "KadroNet"), "restoran": ("Restoran", "Restaurant"), "veritabani": ("Veritabanı", "Database"),
    "forum": ("Forum", "Forum"), "sarki": ("Şarkı", "Song"), "afis": ("Afiş", "Poster"),
}

RAKAMLAR = [
    ("5", "5", ("proje, sekiz ayda", "projects in eight months")),
    ("53", "53", ("cihaz test senaryosu", "device test scenarios")),
    ("4.500+", "4,500+", ("otomatik yazılım testi", "automated software tests")),
    ("20+", "20+", ("cihaz tek panelde", "devices in one dashboard")),
]
# (teknoloji, açı°, uzaklık %, yalnız geniş ekranda mı). Uzaklıklar halkaların yarıçapına denk gelir: 33, 42, 51
DUGUMLER = [("Python", -60, 42, False), ("React", -24, 51, False), ("TypeScript", 9, 42, False), ("Playwright", 41, 51, False),
            ("FastAPI", 80, 42, True), ("SQL", 124, 51, False), ("Next.js", 158, 42, False), ("pytest", 207, 51, True)]
