# Eklentiler

> MavCraft GCS eklentisinin ne olduğu ve nasıl kullanıldığı: kayıttan kurulum, Resmi, Topluluk, İncelendi ve Doğrulanmamış etiketleri, bir eklentinin neler ekleyebildiği (temalar, HUD düzenleri, harita katmanları, kontrol listeleri, Lua betikleri, komutlar, yerine geçen görünümler, cihaz sürücüleri), parametre ve görev önerileri, Dronu uçurur rozeti ve Uçuş erişimi, tam erişimli eklentiler, güvenlik şeridi, imzalama ve güvenli başlatma.

Eklentiler, MavCraft GCS'yi değiştirmeden ona gadget'lar, temalar, harita verileri, komutlar, cihaz sürücüleri ve başka özellikler ekler. Onları **Eklentiler** sayfasından kurarsınız. UAVmatrix'in kendi eklentileri, örneğin **Agent MCP** ([Ajan denetimi (MCP)](https://docs.uavmatrix.com/tr/mavcraft/plugins/agent-control/)), **UAVmatrix tarafından** bölümünde listelenir.

## Eklenti türleri

Eklentinin sayfası hangi türde olduğunu belirtir.

| Tür | Ne işe yarar | Ne çalışır |
| --- | --- | --- |
| **Yalnızca veri** (paket) | Dron için renk temaları, HUD düzenleri, harita katmanları, uçuş öncesi kontrol listeleri ve Lua betikleri. | Hiçbir şey. MavCraft veriyi doğrudan kullanır. |
| **Gadget'lar ve sayfalar** (UI eklentisi) | Küçük bir web sayfası: gadget'lar, komutlar, arka planda çalışan bir sayfa veya yerleşik bir görünümün yerini alan bir sayfa. | Kodu bir korumalı alanda (sandbox) çalışır. MavCraft'a yalnızca SDK üzerinden ulaşır. Bkz. [Korumalı alan](https://docs.uavmatrix.com/tr/mavcraft/plugins/#the-sandbox). |
| **Cihaz sürücüsü** | Sensör ya da gaz sensörü gibi bir cihazı, sizin seçtiğiniz tek bir bağlantı noktasından okur ve değerlerini gösterir. | MavCraft içinde, sınırlı CPU ve bellekle, korumalı alanda çalışır. Yalnızca o bağlantı noktasına erişir. Yalnızca masaüstü. |
| **Tam erişimli program** | Bir korumalı alanın yapamadığı işler için (bir satıcının kamera ya da radyo yazılımı gibi) bilgisayarınızda çalışan kendi programı. | Kullanıcı hesabınızın tam yetkileriyle çalışan ayrı bir program. Bkz. [Bu bilgisayara tam erişim](https://docs.uavmatrix.com/tr/mavcraft/plugins/#full-access-to-this-computer). Yalnızca masaüstü. |

## Eklenti kurma

1. Sol şeritten **Eklentiler**'i açın. Yalnızca **Paketler**, **İncelendi** eklentileri, **Güncellemeler** ya da **Bu dronla çalışan** eklentileri göstermek için çipleri kullanın.

2. Bir eklenti seçin. Panel, neye izin verildiğini en riskliden başlayarak listeler.

3. **Kur**'a tıklayın. Diyalog, eklentinin listelediği her izni kabul etmenizi ister.

   - Topluluk eklentileri bir risk kutusunu işaretlemenizi ister.
   - Dronu uçurabilen bir eklentinin kendi onay kutusu vardır. Bkz. [Dronu uçurur](https://docs.uavmatrix.com/tr/mavcraft/plugins/#flies-the-drone).
   - Tam erişimli bir eklenti, her kurulumda ve her güncellemede "Bu programın kullanıcı hesabımın yapabileceği her şeyi yapabileceğini anlıyorum" seçeneğini işaretlemenizi ister.

4. Eklentinin sayfasından ne eklediğini kullanın. Bkz. [Neler ekler](https://docs.uavmatrix.com/tr/mavcraft/plugins/#what-it-adds).

Kurulu eklentileri yönetmek için **Uygulama › Eklentiler**'i açın. Orada bir eklentiyi açıp kapatabilir, bir güncellemeyi geri alabilir, eklentiyi kaldırabilir ya da **Tüm eklentiler kapalı** seçeneğiyle hepsini bir kerede kapatabilirsiniz.

Hiçbir şey kendi kendine kurulmaz ya da güncellenmez. Yeni bir izin ekleyen güncelleme sizden yeniden onay ister. Güncellemeler, her dron kilitlenene kadar bekler.

## Neler ekler

Eklentinin sayfasında **Neler ekler** adlı bir liste vardır. Her öğenin onu kullanan bir düğmesi vardır; böylece uygulamada aramanız gerekmez. Düğmeler, eklenti açıkken çalışır.

| Öğe | Düğme | Ne olur |
| --- | --- | --- |
| Gadget | **Uç'a ekle** ya da **Göster** | Gadget'ı Uç görünümüne ekler ya da zaten oradaysa onu gösterir. |
| Renk teması | **Kullan** | Uygulamayı temaya geçirir. Bunu **Uygulama › Görünüm › Eklenti teması** bölümünden de seçebilirsiniz. |
| HUD düzeni | **HUD'da kullan** | Bu araç türü için HUD düzeninizi değiştirir. HUD düzenleyicisindeki **Sıfırla**, varsayılanı geri getirir. |
| Harita katmanı | **Göster** ya da **Gizle** | Katmanı her haritada gösterir. Eklenti katmanlarını **Harita › Eklenti katmanları** altında da bulursunuz. |
| Uçuş öncesi kontrol listesi | **Uçuş öncesine ekle** | Öğeleri uçuş öncesi kontrol listenize ekler. Bunlar artık sizin olur, bu yüzden eklentiyi kaldırsanız da kalırlar. |
| Lua betiği | **Dron'a kur** | Betiği uçuş kontrolcüsüne kopyalar (yalnızca ArduPilot). Yalnızca her dron kilitliyken ve onaydan sonra. |
| Komut | **Çalıştır** | Bir Ctrl+K komutunu çalıştırır. Bkz. [Komutlar](https://docs.uavmatrix.com/tr/mavcraft/plugins/#commands). |
| Görünümün yerini alır | **Uç yerine kullan** (ya da başka bir görünüm) | Bkz. [Eklentinin gösterdiği görünümler](https://docs.uavmatrix.com/tr/mavcraft/plugins/#views-shown-by-a-plugin). |
| Değer | (yok) | Bir cihaz sürücüsünden gelen değer. Bkz. [Cihaz sürücüleri](https://docs.uavmatrix.com/tr/mavcraft/plugins/#device-drivers). |

### Temalar

Bir eklenti teması renkleri değiştirir; ayrıca tüm uygulamada yazı tiplerini, boyutları ve şekilleri de değiştirebilir. Yalnızca eklentisi açıkken geçerlidir. Güvenli başlatmada, eklenti kapalıyken ve **Tüm eklentiler kapalı** seçeneğinden sonra uygulama sade görünümüne döner.

Bir eklenti teması açıkken pencerenin altında [güvenlik şeridi](https://docs.uavmatrix.com/tr/mavcraft/plugins/#the-safety-strip) görünür.

### Komutlar

Eklentiler komutları üç yere ekleyebilir:

- **Ctrl+K**, komut paleti;
- **her haritanın sağ tık menüsü**, tıkladığınız yerle birlikte;
- bir **aracın menüsü**, o araçla birlikte.

Her komut eklentinin adıyla görünür. Bir komut, eklentinin zaten yapabildiğinden fazlasını yapamaz: yaptığı her çağrı izinlerine göre denetlenir. Bir komut eklentinin gadget'ına ihtiyaç duyar ve hiçbiri gösterilmiyorsa MavCraft önce gadget'ı göstermenizi söyler.

Bazı eklentiler açıkken pencere olmadan bir sayfa çalıştırır; böylece komutları bir gadget olmadan da çalışır. Bu, **Arka planda çalış** iznidir.

### Öneriler

Bir eklenti parametre değişiklikleri ya da bir görev önerebilir. Bunları asla yazmaz. Önerinin ne olduğunu gösteren bir kart alırsınız:

1. **İncele**'ye basın. Değişiklikler **Parametreler**'e, görev ise **Plan**'a, eklentinin adıyla etiketlenmiş kaydedilmemiş düzenlemeler olarak girer.
2. Bunlara bakın. İsterseniz değiştirin ya da atın.
3. Drona yalnızca sizin **Yaz** düğmenize basmanızla bir şey gönderilir.

Öneriyi atmak için **Kapat**'a basın.

### Eklentinin gösterdiği görünümler

**Yerleşik görünümleri değiştir** iznine sahip bir eklenti, Uç, Plan, Kurulum, Parametreler veya Araçlar yerine kendi sayfasını gösterebilir. Eklentinin sayfasında **Uç yerine kullan** (ya da adı geçen görünüm) düğmesine basana kadar hiçbir şey değişmez.

Bu durumda görünüm üstte bir çubuk gösterir: **Gösteren** eklenti ve **Yerleşik görünümü kullan**. Tek tıklamayla geri dönersiniz; MavCraft o görünüm için seçiminizi hatırlar. [Güvenlik şeridi](https://docs.uavmatrix.com/tr/mavcraft/plugins/#the-safety-strip) altta kalır. Güvenli başlatmada ya da eklenti kapalıyken hiçbir şey değiştirilmez.

### Cihaz sürücüleri

Bir sürücü, bu bilgisayarın bir seri bağlantı noktasından, bir UDP soketinden ya da bir TCP bağlantısından cihazı okur. Eklentinin sayfasında, **Cihaz bağlantı noktası** altında:

1. Bağlantı noktasını seçin (seri bağlantı için hızını da) ya da cihazın adresini yazın.
2. **Başlat**'a basın.

Sayfa, sürücünün çalışıp çalışmadığını, saniyede kaç değer okuduğunu, değerlerini ve son hatasını gösterir. Sayısal değerler ayrıca **Eklenti değerleri** altındaki **Durum** bölümünde, gadget'ların değer seçicisinde (Hızlı değerler, göstergeler, çubuklar) ve uyarı kurallarında da görünür; "Mesafe (Çizgi sensörü)" gibi adlarla anılır.

Bir sürücü, bir dron bağlantısının kullandığı seri bağlantı noktasını alamaz. Hata verirse üç kez yeniden dener, sonra **Başlat**'a basana kadar durur. Sürücüler yalnızca masaüstü bilgisayarlarda çalışır.

## Etiketler

Her eklenti bu etiketlerden birini taşır.

| Etiket | Anlamı |
| --- | --- |
| **Resmi** | UAVmatrix tarafından yapılmış. |
| **Topluluk** | Başkası tarafından yapılmış ve bir çekme isteğiyle eklenti kaydına eklenmiş. UAVmatrix onu tam olarak test etmedi. Kurulum, bir risk kutusunu işaretlemenizi ister. Önce simülatörde deneyin. |
| **İncelendi** | Güncel sürümünü bir bakımcının okuduğu bir topluluk eklentisi. Bu, onunla uçmanın güvenli olduğu anlamına gelmez. |
| **Doğrulanmamış** | Eklenti kaydından değil, bilgisayarınızdaki bir klasörden yüklenmiş. Bkz. [Doğrulanmamış eklentiler](https://docs.uavmatrix.com/tr/mavcraft/plugins/#unverified-plugins). |

İki kırmızı etiket, bir eklentinin neler yapabileceği konusunda sizi uyarır:

- **Dronu uçurur**: uçuş komutları gönderebilir. Bkz. [Dronu uçurur](https://docs.uavmatrix.com/tr/mavcraft/plugins/#flies-the-drone).
- **Bu bilgisayara tam erişim**: kendi programını çalıştırır. Bkz. [Tam erişim](https://docs.uavmatrix.com/tr/mavcraft/plugins/#full-access-to-this-computer).

## İzinler

Kurulum diyaloğu, kabul etmeden önce her izni listeler. Yeni bir izin ekleyen güncelleme yeniden sorar.

| İzin | Diyalogda | Eklentiye ne izin verir | Risk |
| --- | --- | --- | --- |
| `telemetry.read` | Telemetri oku | Dronlarınızın konumunu, yüksekliğini, hızını, bataryasını ve modunu ile çalışan cihaz sürücülerinin değerlerini okur. | Düşük |
| `gadget` | Gadget ekle | Uç görünümüne gadget ekler ve bunların ayarlarını düzeninizle birlikte saklar. | Düşük |
| `notify` | Mesaj göster | Adıyla birlikte kısa açılır pencereler gösterir; dakikada en fazla 6 tane. | Düşük |
| `storage` | Kendi ayarlarını sakla | Bu bilgisayarda küçük bir depo tutar, en fazla 256 KB. | Düşük |
| `net` | İnternete eriş | Yalnızca listelediği ana bilgisayarlardaki https adreslerini getirir. Bir paket harita karoları için kullanır. | Orta |
| `service` | Arka planda çalış | Eklenti açıkken pencere olmayan bir sayfa çalıştırır. | Orta |
| `params.propose` | Parametre değişikliği öner | Dronun parametrelerini okur ve yeni değerler önerir. Siz Yaz'a basana kadar hiçbir şey yazılmaz. | Orta |
| `mission.propose` | Görev öner | Planı okur ve bir görev önerir. Siz Yaz'a basana kadar hiçbir şey gönderilmez. | Orta |
| `ui.replace` | Yerleşik görünümleri değiştir | Yerleşik bir görünüm yerine kendi sayfasını gösterir; yalnızca siz bunu açtıktan sonra. | Orta |
| `local.server` | Bu bilgisayarda dinle | 127.0.0.1 üzerinde dinler; yalnızca bu bilgisayardaki programlar için. Agent MCP bunu kullanır. | Orta |
| `device.port` | Cihaz bağlantı noktasını kullan | Sayfasında seçtiğiniz tek bağlantı noktasını okur ve yazar. Dron, dosya ya da internet erişimi yoktur. Yalnızca sürücüler. | Yüksek |
| `vehicle.scripts` | Drona Lua betikleri koy | Uçuş kontrolcüsüne kurabileceğiniz Lua betiklerini sunar; yalnızca her dron kilitliyken Kur'a bastığınızda. | Yüksek |
| `flight.command` | Dronu uçur | Uçuş komutlarını komut kapısından, yalnızca izin verdiğiniz dronlara gönderir. Kırmızı **Dronu uçurur** rozetiyle gösterilir. | Yüksek |
| `system.full` | Bu bilgisayara tam erişim | Kendi programını kullanıcı hesabınızın yetkileriyle çalıştırır. MavCraft yaptıklarını sınırlayamaz. | Tam (yüksek üstü) |

Hiçbir izin ham MAVLink mesajları, komut kapısının dışında kilit açma, sizin istemeden parametre yazma, bağlantılar ya da dosyalar için yoktur. Bir sürücünün bağlantı noktası sizin seçtiğiniz bir noktadır; hiçbir zaman bir dron bağlantısı değildir.

## Dronu uçurur

`flight.command` iznine sahip bir eklenti, listesinde, kurulum diyaloğunda ve eklentiler listesinde kırmızı bir **Dronu uçurur** rozeti taşır. Kurulum diyaloğu ekstra bir onay kutusu ister.

- **Yalnızca komut kapısı üzerinden.** Eklenti, kalkış, konuma gitme, yörünge, eve dönüş ya da iniş gibi tipli istekler gönderir. MavCraft her birini dronun türüne, durumuna ve sınırlarınıza göre denetler; denetçisi işi izler. Eklenti komutları dronun doğrudan kendisine asla göndermez.
- **Siz izin verene kadar hiçbir şey uçmaz.** Kurmak hiçbir izin vermez. Eklentinin sayfasında, **Uçuş erişimi** altında her dron için seçin: **Hayır (yalnızca görür)**, **Her işte sor** (her iş, üst çubukta sizin onaylamanızı bekler) ya da **Sormadan**. **Bu oturum** ya da **Her zaman** seçin.
- **İstediğiniz zaman durdurun.** **Geri al** (dron başına ya da **Tümünü geri al**) eklentinin işlerini hemen durdurur; dronlar konumunda bekler. Üst çubukta ya da güvenlik şeridinde **Durdur** de aynısını yapar. Eklentiyi kapatmak, kaldırmak, güncellemek ve **Tüm eklentiler kapalı** de işlerini durdurur.
- **Her zaman devralabilirsiniz.** Modu değiştirirseniz, kumandayı hareket ettirirseniz ya da Return tuşuna basarsanız, iş o dronu hemen bırakır.
- **Yalnızca simülatörler.** Bu sürümde her gerçek dron, ne izin verdiğinizden bağımsız olarak reddedilir. Doğrulanmamış bir eklenti yalnızca simülatörleri uçurabilir.

Bir eklentinin uyması gereken sınırlar, örneğin en yüksek irtifa ve en uzak mesafe, **Uygulama › Eklentiler › Uçuran eklentiler için sınırlar** altındadır. Bunlar her uçuran eklenti için geçerlidir; Agent MCP dahil. Her istek, ret ve komut `plugin-flight-audit.jsonl` dosyasına, günlük klasöründe yazılır.

Agent MCP için bkz. [Ajan denetimi (MCP)](https://docs.uavmatrix.com/tr/mavcraft/plugins/agent-control/).

## Bu bilgisayara tam erişim

Tam erişimli bir eklenti, bilgisayarınızda kendi programını kullanıcı hesabınızın yetkileriyle çalıştırır. Dosyalarınızı okuyabilir, değiştirebilir ve gönderebilir; ağı ve cihazları kullanabilir; sizin yapabildiğiniz her şeyi yapabilir. MavCraft bunu bir korumalı alana alamaz. Bu yüzden:

- kartında, sayfasında ve **Uygulama › Eklentiler** bölümünde en büyük kırmızı etiket olan **Bu bilgisayara tam erişim** bulunur;
- kurulum diyaloğu, her kurulumda ve her güncellemede "Bu programın kullanıcı hesabımın yapabileceği her şeyi yapabileceğini anlıyorum" seçeneğini işaretlemenizi ister;
- kayıtta **açık kaynaklı** olmak zorundadır, programı kayıt tarafından **kaynaktan derlenir** ve **her sürümü** bir bakımcı tarafından incelenir. İncelenmemiş bir eklentiyi MavCraft kurmaz;
- MavCraft, her başlatmadan önce programın kayıt tarafından imzalanan program olduğunu denetler. Değiştirilmişse başlamaz.

Uçuş komutları yine yalnızca komut kapısından, izin verdiğiniz dronlara gider.

Eklentinin sayfasında, **Program** altında, çalışıp çalışmadığını, bir kazadan sonra kaç kez yeniden başlatıldığını ve günlüğünü görürsünüz. **Durdur**, siz **Başlat**'a basana kadar onu bekletir. Üç kez üst üste çökerse **Başlat**'a basana kadar durur.

Güvenli başlatmada hiç çalışmaz. **Tüm eklentiler kapalı**, kapatma, kaldırma, güncelleme ya da geri alma, kayıttan bir engelleme ve MavCraft'ın kapatılması onu ve başlattığı her şeyi durdurur. Tam erişimli eklentiler yalnızca masaüstü bilgisayarlarda çalışır.

Yalnızca yazarına güvendiğinizde ve ihtiyacınız olan iş için kurun.

## Güvenlik şeridi

Bir eklenti teması açıkken, bir görünüm bir eklenti tarafından gösterilirken ya da bir eklenti uçarken MavCraft pencerenin altında ince bir şerit tutar. Hiçbir eklenti onu örtemez ya da yeniden biçimlendiremez. Şeritte şunlar görünür:

- kaç dronun kilidinin açık olduğu;
- en yeni kritik alarm ya da failsafe;
- hangi eklentinin uçtuğu, yanında **Durdur** ile;
- bir eklenti bir görünüm gösterdiğinde **Yerleşik görünümü kullan**;
- **Tüm eklentiler kapalı**, şeridin kendisinde onay ister.

## İmzalama ve denetimler

Kayıttaki eklentiler kurulmadan önce denetlenir.

- **İmzalı liste.** Kayıt, eklenti listesini (`index.json`) bir Ed25519 imzasıyla yayımlar. MavCraft, kaydın ortak anahtarlarını birlikte getirir. Bu anahtarlardan hiçbiriyle doğrulanamayan bir liste reddedilir; önbellekteki bir kopya da dahil.
- **Paket denetimi.** İndirilen bir paket, imzalı listenin adlandırdığı boyut ve SHA-256 özetiyle eşleşmelidir. Eşleşmezse MavCraft onu açmaz.
- **Dosya denetimi.** İmzalı liste, paketteki her dosyanın SHA-256 özetini de içerir. Açıldıktan sonra hiçbir dosya eksik, değiştirilmiş ya da fazla olamaz. Tam erişimli bir eklenti bu liste olmadan kurulamaz.
- **Manifest denetimi.** Paketteki `plugin.toml`, izinleri, erişebileceği ana bilgisayarlar ve gadget'ları dahil olmak üzere imzalı kayıt girdisiyle tam olarak eşleşmelidir.
- **Güvenli açma.** Dosyalar yeni bir klasöre açılır. Bu klasörün dışına çıkacak yollar ve bağlantılar reddedilir.
- **Engel listesi.** Kayıt bir eklentiyi engelleyebilir. MavCraft bunu kapatır: uçabilen bir eklenti hemen durdurulur, diğerleri bir sonraki kilitlemede kapanır. Engellenen bir eklenti yeniden açılamaz.

Klasörden yüklenen eklentiler kayıt tarafından imzalanmaz; bu yüzden her zaman **Doğrulanmamış** etiketi taşırlar.

## Doğrulanmamış eklentiler

Bilgisayarınızdaki bir klasörden yüklenen bir eklenti yalnızca bir simülatörle, demoyla ya da günlük tekrarıyla çalışır. Gerçek dronlarla çalıştırmak için **Uygulama › Eklentiler** bölümünde **Gerçek dronlarda doğrulanmamış eklentiler**'i açın. İhtiyacınız kalmayınca yeniden kapatın.

Bu anahtarla iki şey hiçbir zaman değişmez:

- Doğrulanmamış bir eklenti yalnızca simülatörleri uçurabilir.
- Doğrulanmamış tam erişimli bir eklentinin programı, yalnızca **Uygulama › Eklentiler** bölümünde **Doğrulanmamış tam erişimli eklentileri çalıştır** seçeneğini açtığınızda başlar ve gerçek bir dron bağlıyken hiçbir zaman başlamaz. Bu anahtar eklenti geliştiricileri içindir.

## Korumalı alan

Eklenti kodu MavCraft'ın ana penceresinde çalışmaz.

- Bir UI eklentisinin sayfası korumalı bir çerçevede gösterilir. Çerezi, yerel depolaması, uygulamanın iç yapısına erişimi ve MavCraft penceresine erişimi yoktur.
- Yalnızca kendi dosyalarını yükleyebilir. Kendi başına ağ bağlantısı ya da çerçeve açamaz.
- MavCraft'a yapılan her çağrı, kabul ettiğiniz izinlere göre denetleyen bir aracıdan geçer. Kapalı bir eklenti hiçbir şey alamaz.
- Ağ erişimi yalnızca MavCraft üzerinden, yalnızca eklentinin listelediği ana bilgisayarlara, https ile gider.
- Bir cihaz sürücüsü, MavCraft içinde CPU ve bellek sınırları olan bir yorumlayıcıda çalışır. Yalnızca kendi bağlantı noktasına erişir.

## Güvenli başlatma

MavCraft'ı tüm eklentiler kapalı olarak çalıştırmak için `--no-plugins` seçeneğiyle başlatın. MavCraft çalışırken **Uygulama › Eklentiler › Tüm eklentiler kapalı** seçeneğine de basabilirsiniz. Eklentileri yeniden açana kadar hiçbir şey çalışmaz: gadget yok, tema yok, değiştirilmiş görünüm yok, sürücü yok, program yok, uçuş işi yok. MavCraft güvenli modda başlatıldıysa Eklentiler sayfası bir uyarı gösterir.

## İyi alışkanlıklar

- Yalnızca ihtiyacınız olanı kurun ve kabul etmeden önce izinleri okuyun.
- Seçenek varsa bir paketi ya da incelenmiş bir eklentiyi tercih edin.
- Topluluk ya da doğrulanmamış bir eklentiyi önce simülatörde ya da demoda test edin.
- **Gerçek dronlarda doğrulanmamış eklentiler** ve **Doğrulanmamış tam erişimli eklentileri çalıştır** seçeneklerini, bir nedeniniz olmadıkça kapalı tutun.
- Zararlı bir eklentiyi [eklenti kaydına](https://github.com/uavmatrix/mavcraft-plugins/issues/new?template=report_plugin.yml) bildirin.

## Örnek eklentiler

[Eklenti kaydında](https://github.com/uavmatrix/mavcraft-plugins/tree/main/examples) her türden bir örnek vardır. Ne yaptığını görmek için **Eklentiler › Klasörden yükle…** ile birini yükleyin.

| Örnek | Gösterdiği |
| --- | --- |
| Yağmur izleme | Yağış tahminli ve uyarılı bir gadget. Bkz. [Yağmur izleme](https://docs.uavmatrix.com/tr/mavcraft/plugins/rain-watch/). |
| Saha paketi | Bir tema, bir HUD düzeni, harita katmanları, bir kontrol listesi ve bir Lua betiği. |
| Hızlı komutlar | Ctrl+K'da ve harita ile araç menülerinde komutlar; parametre ve görev önerileriyle. |
| Basit kokpit | Uç görünümü yerine kullanabileceğiniz, büyük rakamlı bir kokpit. |
| Buraya yörünge | Uçan bir eklenti: bir simülatörü bulunduğu yerin etrafında yörüngede döndürür. |
| Çizgi sensörü | Seri bir mesafe sensörü için cihaz sürücüsü. |
| Merhaba (tam erişim) | Bir dron 10 m'yi geçtiğinde açılır pencere gösteren tam erişimli bir program. |

## Bu bölümdeki sayfalar

- [Ajan denetimi (MCP)](https://docs.uavmatrix.com/tr/mavcraft/plugins/agent-control/): Agent MCP eklentisi; AI ajanlarının simülatörleri uçurmasını sağlar.
- [Yağmur izleme](https://docs.uavmatrix.com/tr/mavcraft/plugins/rain-watch/): resmi örnek eklenti.
- [Eklenti oluşturun](https://docs.uavmatrix.com/tr/mavcraft/plugins/developers/): her türden eklentinin nasıl yazılacağı, test edileceği ve kayda nasıl ekleneceği.

Source: https://docs.uavmatrix.com/tr/mavcraft/plugins/
