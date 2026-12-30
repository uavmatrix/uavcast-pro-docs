# Filo

> Birden fazla dronu seçmek, komutlamak ve uçurmak için MavCraft GCS Uç görünümündeki Filo panelini kullanın; bir formasyona öncülük edin ve bir filoya tek bir plan gönderin.

MavCraft GCS alfa aşamasındadır. Hatalarla karşılaşabilirsiniz; yeni bir iş akışına güvenmeden önce dikkatle test edin.

**Filo** paneli, MavCraft GCS ile eşleştirdiğiniz her aracı listeler. İçinden bir ya da birkaç araç seçin; sonra onlara komut gönderin, formasyonda uçurun ya da aynı planı verin.

## Filo paneli

![Uç görünümündeki Filo paneli, dört araçla: Copter 1 etkin ve kilidi açık, 42 m'de, pil yüzde 76; Copter 2 de kilidi açık ve seçili; Copter 3 Loiter modunda, kilitli, pil uyarısıyla; Copter 4 kilidi açık, bayat bir bağlantıyla. Komut çubuğu panelin altında](https://docs.uavmatrix.com/img/mavcraft/fleet-panel.webp)

Her satır bir aracı gösterir:

- Adı; etkin araçta **Aktif** yazısı ve bir taç simgesiyle.
- Uçuş modu, evin üzerindeki irtifa ve eve uzaklık ya da *Pil yüzde 31'de* gibi bir uyarı.
- **Kilidi açık** ya da **Kilitli**, pil seviyesi ve bağlantı için bir nokta: veri güncelse yeşil, bayatsa sarı, bağlantı kaybolduysa kırmızı.

Panel başlığı, toplam içinden kaç aracın seçili olduğunu gösterir.

## Bir aracı seçme ve etkinleştirme

- Seçmek için bir satıra tıklayın. Shift ya da Ctrl ile tıklamak, seçime bir araç ekler.
- Bir satıra çift tıklayın ya da üzerindeyken Enter'a basarak o aracı **etkin** yapın. HUD, Kurulum ve Parametreler etkin aracı izler; yalnızca **HUD'u bu araçta tut** ile HUD'u bir araçta tutmazsanız.
- **Tümünü seç** her aracı seçer. **Temizle** seçimi boşaltır.
- İki ya da daha fazla araç seçiliyken **Grup olarak kaydet** seçimi adlandırır. Kayıtlı gruplar satırların üstünde çip olarak görünür: bir çipe tıklayarak üyelerini seçin; grubu silmek için çipin silme düğmesini kullanın.
- Bir aracın menüsünü açmak için satıra sağ tıklayın.

![Filo panelinde Copter 2 için sağ tık menüsü: Haritada göster, Etkinleştir, Bu araçta HUD'u tut, Beni takip et, Bir formasyona öncülük et, Kurulum, Parametreler, Video, Ad ve renk, Araç simgesi, Araç etiketleri, Gruplar, Mod, Eve dönüş, İniş, Durdur ve beklet, Bağlantıyı kes ve Eşleştirmeyi kaldır](https://docs.uavmatrix.com/img/mavcraft/fleet-menu.webp)

Menüde tek bir araç için şu eylemler bulunur:

- **Haritada göster** haritayı ona ortalar ve onu izler.
- **Etkinleştir**, **Bu araçta HUD'u tut**, **Kurulum**, **Parametreler** ve **Video**.
- **Beni takip et…** ve **Bir formasyona öncülük et**.
- **Ad ve renk**, **Araç simgesi**, **Araç etiketleri** ve **Gruplar**.
- **Mod**, **Eve dönüş**, **İniş** ve **Durdur ve beklet**; yalnızca bu aracı etkiler.
- **Bağlantıyı kes** aracı dinlemeyi bırakır ama eşleşmeyi tutar. **Eşleştirmeyi kaldır** aracı filodan çıkarır.

## Seçimi komutlama

Panelin altındaki komut çubuğu seçili araçlara komut gönderir. Hiçbir şey seçili değilken tüm filoya gönderir ve etiket bunu söyler (*Komut, tüm 4 araç*).

![İki seçili araç için Filo komut çubuğu: Kilidi aç, Kalkış, Görev, Mod, RTL, İniş ve Kilitle düğmeleri bir sırada; altlarında bir Formasyon düğmesi ve kırmızı Hepsini durdurmak için basılı tutun çubuğu](https://docs.uavmatrix.com/img/mavcraft/fleet-command-bar.webp)

Komut çubuğundaki düğmeler **Kilidi aç**, **Kalkış**, **Görev**, **Mod**, **RTL**, **İniş** ve **Kilitle**'dir. **Mod**, hedeflerin hepsinin ortak olan uçuş modlarını, ardından yalnızca bazılarında bulunanları listeler.

Her komut, bir şey gönderilmeden önce bir önizleme açar. Önizleme her araçta ne olacağını söyler, örneğin *Buraya 40 m'den iner*; atlanan her aracı ve nedenini listeler, örneğin *Zaten kilitli*. İrtifaları kademeli ayarlayabilirsiniz; böylece her araç bir öncekinden bir adım daha yükseğe çıkar. Ayrıca saniye cinsinden bir başlatma aralığı belirleyebilirsiniz; böylece araçlar birer birer başlar. Göndermek için kaydırın.

**Hepsini durdurmak için basılı tutun** her silahlı aracı bulunduğu yerde durdurur. Bir saniye basılı tutun.

## Formasyon uçuşu

Bir formasyonda bir lider ve kanatadamlar vardır. Lider her zamanki gibi uçar; kanatadamlar etrafındaki yerlerini korur.

![Formasyonda uç iletişim kutusu: Lider olarak Copter 1, V şekli seçili, aralık 15 m ve yükseklik katmanları 5 m. Copter 2 bir kanatadam olarak 1. katmanda ve 5 m yukarıda işaretli; Copter 3 işaretli ama uçmuyor; Copter 4 işaretsiz. Alttaki kaydırıcı 1 kanatadamla başlatmak için kaydırın yazıyor](https://docs.uavmatrix.com/img/mavcraft/fleet-formation.webp)

Bir formasyon başlatmak için:

1. Araçları seçin; iki ya da daha fazlası, ve komut çubuğunda **Formasyon**'u seçin. Ya da bir aracın üzerine sağ tıklayıp **Bir formasyona öncülük et**'i seçin.
2. **Lider**'i seçin. Etkin araç önce seçilir.
3. Bir şekil seçin: V, Yan yana çizgi, Sütun, Sağa eşelon, Sola eşelon, Elmas, Kutu veya Daire.
4. **Aralık**'ı, komşu yerler arasında 5 ila 200 m olacak şekilde, ve **Yükseklik katmanları**'nı, 0 ila 20 m olacak şekilde ayarlayın; böylece hiçbir iki kanatadam aynı yükseklikte uçmaz.
5. Kanatadamları işaretleyin. Bir kanatadamın katılması için kilidi açık ve uçuyor olması ve bir konumu olması gerekir. Hazır olmayan bir araç nedenini söyler, örneğin *Uçmuyor*.
6. Başlatmak için kaydırın.

Bundan sonra kanatadamlar Guided moduna geçer ve liderin konumunu ve yönünü izler. Buraya uç, Görev, Beklet, irtifa ve hız komutları gruba gönderildiğinde liderlere gider ve kanatadamlar onu izler. Eve dönüş, İniş ve mod değişiklikleri her araca gider. Bir kanatadam kendi modunu değiştirdiğinde ya da ona kendi komutunu gönderdiğinizde formasyondan ayrılır. Uçaklar, yerlerinin biraz önünde bir noktaya uçar ve onu tutmak için hızlanır ya da yavaşlar.

**Durdur**, Filo panelindeki formasyon çubuğunda, formasyonu sonlandırır ve kanatadamlar siz onlara bir komut verene kadar olduğu yerde bekler. Lider kaybolursa ya da kilitlenirse her kanatadam bekler.

## Bir filoya tek plan gönderme

Plan görünümünde, araç çubuğundaki **Filoya** düğmesi tek bir planı, her biri kendi rotasında olmak üzere birkaç araca gönderir. İki ya da daha fazla araç gerekir.

![Plan görünümü araç çubuğu: Görev, Sınır ve Rally sekmeleri, Oku ve Yaz düğmeleri, grup simgeli Filoya düğmesi ve kısmen görünen bir Uç düğmesi](https://docs.uavmatrix.com/img/mavcraft/fleet-to-fleet.webp)

Her araç planın kendi kopyasını alır. Rotaların nasıl paylaşılacağını siz seçersiniz:

- **Yan yana** her araca tüm planı verir; her biri bir sonrakinden yanlara kaydırılmış olur ve rotalar arasında bir boşluk bulunur.
- **Hatları böl** rota noktalarını paylaştırır; böylece her araç kendi tarama hatları dizisini uçar.

Ayrıca araçlar arasındaki yükseklik adımını, saniye cinsinden başlatma aralığını ve rotaların birbirinden uzak tutulacağı mesafeyi ayarlayabilirsiniz. Bir şey gönderilmeden önce MavCraft rotaları zamana göre birbirine karşı denetler ve iki aracın, uzak tutulması gereken mesafeden daha fazla yaklaşacağı durumda uyarır.

## Dron ekleme

![Filo panelinin üst kısmı: Filo başlığı, 4 araçtan 2'sinin seçili olduğunu gösteren sayı, Temizle ve Tümünü seç bağlantıları, bir + Ekle düğmesi ve küçültme ile ayrı pencerede açma simgeleri](https://docs.uavmatrix.com/img/mavcraft/fleet-add.webp)

Zaten bağlı olanların yanına bir araç daha bağlamak için Filo panelinin başlığındaki **+ Ekle**'ye tıklayın. Connect ID, UDP bağlantı noktası, TCP adresi ya da USB bağlantı noktasını girin. Aynı form, Bağlantılar çekmecesindeki **Araç ekle** ile de açılır.

MavCraft'ın bir bağlantı üzerinde duyduğu ama filoda olmayan araçlar **Yeni araç görüldü** altında görünür. Yalnızca eklediğiniz araçlar komut alır. Sistem kimliğini başka bir aracla paylaşan bir araç, sizden yeni bir kimlik vermenizi ister.

## Küçültme ve ayrı pencereye alma

Filo paneli başlığında iki düğme daha vardır:

- **Küçült** filoyu gezinme alanına taşır.
- **Filoyu kendi penceresinde aç** paneli ayrı bir pencerede gösterir. Seçim ve takip ayarları, ana pencere ile Filo penceresi arasında uyumlu kalır.

Seçili araçları etkileyen uçuş sırası kontroller için bkz. [Uçuş kontrolleri](https://docs.uavmatrix.com/tr/mavcraft/flight-controls/).

Source: https://docs.uavmatrix.com/tr/mavcraft/fleet/
