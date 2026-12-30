# YZ asistanı

> İsteğe bağlı MavCraft GCS YZ asistanının nasıl çalıştığı: ilgili sayfaya bağlantılı kullanım yanıtları, uçuş günlüklerinden kilit açma ve kaza sorunlarının teşhisi, parametreler, uçuş modları ve görev taslakları, kendi API anahtarınız ve asistanın neden uçuş kontrolcüsüne hiçbir şey göndermediği.

YZ asistanı, MavCraft GCS ve aracınız hakkındaki soruları sade bir dille yanıtlar. "Joystick düğmesi uçuş modunu nasıl değiştirir?", "serial0 baud hızını 57600 yap", "neden kilidi açılmıyor?", "son uçuşta neden düştü?" ya da "haritadaki tarlayı 60 m yükseklikte tara" gibi sorular sorabilirsiniz. Asistan yanıtı arar, aracın sağlığını ve uçuş günlüklerini okur, sizi bir düğmeyle doğru sayfaya yönlendirir, değişikliği önerir ya da bir görev taslağı hazırlar.

Asistan **varsayılan olarak kapalıdır**. Onu siz açarsınız, YZ sağlayıcısını seçersiniz ve kendi API anahtarınızı girersiniz. Kapalıyken hiçbir şey bir sağlayıcıya gönderilmez.

> **Uçuş kontrolcüsüne hiçbir komut göndermez**
>
> Asistan yalnızca okuyabilir ve öneride bulunabilir. Önerilen bir parametre değişikliği, Parametreler sayfasında kaydedilmemiş bir düzenleme olarak görünür ve yalnızca **siz** orada **Yaz** düğmesine bastığınızda araca ulaşır. Aynı şekilde taslak bir görev, Plan görünümünde kaydedilmemiş düzenlemeler olarak görünür ve yalnızca **siz** orada **Yaz** düğmesine bastığınızda araca ulaşır. Asistan dronun kilidini açamaz, kilitleyemez, uçuş modunu değiştiremez, parametre yazamaz, görev yükleyemez ya da başka bir komut gönderemez.

![Uç görünümünde yeni bir SERIAL0_BAUD değeri öneren YZ asistanı çekmecesi](https://docs.uavmatrix.com/tr/assets/images/ai-assistant-drawer-ff3f7c36daa9ba36780b28b68bcec4ac.webp)

## Asistanı açın

1. **Asistan** çekmecesini açın: Uç görünümünün sağ kenarının altındaki parıltı simgeli sekme. Bir anahtar kaydedilene kadar çekmece **Ayarlar** sekmesinde açılır. (**Uygulama** › **YZ asistanı** bölümündeki bir düğme de sizi oraya götürür.)

2. Bir **Sağlayıcı** seçin:

   - Claude modelleri için **Anthropic**. Anahtarınızı [console.anthropic.com](https://console.anthropic.com/) adresinde oluşturun.
   - GPT modelleri için **OpenAI**. Anahtarınızı [platform.openai.com](https://platform.openai.com/api-keys) adresinde oluşturun.
   - Bilgisayarınızda ya da ağınızda çalışan Ollama, LM Studio veya vLLM gibi her OpenAI uyumlu sunucu için **Kendi sunucusu**.

3. **Model** alanını kontrol edin. MavCraft her sağlayıcı için varsayılan bir model doldurur. **Bağlantıyı test et**, anahtarınızın kullanabildiği modelleri yükler; böylece listeden başka bir model seçebilirsiniz.

4. **API anahtarı** alanına anahtarınızı yapıştırın ve **Anahtarı kaydet** düğmesine basın. Anahtarı kaydetmek **Asistan** özelliğini açar. Yerel bir sunucu genellikle anahtar gerektirmez: **Asistan** ayarını kendiniz **Açık** yapın.

5. **Kendi sunucusu** seçtiyseniz **Sunucu adresi** alanını girin; örneğin Ollama için `http://localhost:11434/v1`.

6. Anahtarın ve adresin çalıştığını doğrulamak için **Bağlantıyı test et** düğmesine basın.

Anahtar kaydedildikten sonra çekmece **Sohbet** sekmesine geçer ve soru sormaya başlayabilirsiniz. Çekmecenin üst kısmındaki **Sohbet** ve **Ayarlar** sekmeleri arasında istediğiniz zaman geçiş yapabilirsiniz. Her yerden açmak için **Ctrl+K** tuşlarına (macOS'te **Cmd+K**) basın ve "asistan" ya da "API anahtarı" yazın.

![Üstünde güvenlik notu bulunan, asistan çekmecesinin Ayarlar sekmesi](https://docs.uavmatrix.com/tr/assets/images/ai-assistant-settings-2266a1433a4cf04d5695abb0d529c971.webp)

### API anahtarınız

Anahtar size aittir ve sağlayıcı, sorduklarınız için size ücret keser. MavCraft anahtarı sistem anahtarlığınızda saklar: Windows Credential Manager, macOS Keychain veya Linux Secret Service. Hiçbir anahtarlık yoksa anahtar yalnızca MavCraft'ı kapatana kadar tutulur ve ayarlar bunu belirtir. Anahtarı silmek için **Anahtarı kaldır** (yanındaki **×**) düğmesine basın.

Anahtar yalnızca seçtiğiniz sağlayıcıya ve yalnızca bir soru sorduğunuzda gönderilir.

## Bir soru sorun

Çekmecenin altındaki kutuya yazın ve **Enter** tuşuna basın. **Shift+Enter** yeni satır ekler. Boş bir sohbetin altındaki örnekler iyi bir başlangıçtır.

Asistan çalışırken MavCraft içinde arama yapar: her sayfayı, çekmeceyi, gadget'ı ve Plan aracını ve her birinin nasıl kullanıldığını, aracınızın kendi uçuş modlarını, parametre adlarını ve belgelerini, seri bağlantı noktalarını, araçtan gelen son mesajları ve her ayarın nerede olduğunu. Her yanıtın altındaki **Bakılan** bölümü neyi kontrol ettiğini listeler. İptal etmek için **Durdur**'a, baştan başlamak için **Yeni sohbet**'e basın.

Asistan, yazdığınız dilde yanıt verir. ArduPilot ve PX4 parametre adlarını bilir; ArduPilot 4.7'de yeniden adlandırılanlar dahil. MavCraft'ın ACFLY uçuş kontrolcülerinde tanıdığı parametreleri de bilir.

### Nasıl yaparım?

Bir şeyin nerede olduğunu ya da nasıl yapıldığını sorduğunuzda yanıt yolu ve adımları verir; örneğin **Kurulum › Radyo › Joystick** ve bir düğmeye **Mod** eyleminin nasıl verileceği. Yanıtın altındaki **Kurulum › Radyo › Joystick'i aç** gibi bir düğme sizi oraya götürür.

### Uçuş modları

Modlar otopilota göre değişir: ArduPilot'ta **Daire çiz** (uçaklarda ayrıca **Seyir**) vardır; PX4 ve ACFLY'da ise **Konum** vardır. Asistan aracınızın kendi mod listesini okur. Aracınızda olmayan bir mod isterseniz, örneğin çok rotorlu bir dronda Seyir, bunu söyler ve kendi modlarından en yakın olanını adlandırır.

## Önerilen değişiklikler

Yanıt bir değişiklikse asistan, **Önerilen değişiklik · gönderilmedi** etiketli bir kart gösterir:

- parametre, mevcut değeri ve önerilen değer, her değerin anlamıyla birlikte
- birim ve yalnızca yeni değer aracın yeniden başlatılmasından sonra kullanılıyorsa **Yeniden başlatma gerekli**
- değişikliği neden önerdiği
- önemli olduğunda uyarılar: araç kilidi açıksa, değer bir kalibrasyon sonucuysa, bağlantı noktası USB portuysa veya değişiklik, bağlı olduğunuz bağlantı noktasında MAVLink'i kapatacaksa

MavCraft her öneriyi kartı göstermeden önce denetler. Parametre aracınızda bulunmalı, salt okunur olmamalı ve değer aralığın içinde ve izin verilen seçeneklerden biri olmalıdır. Örneğin ArduPilot 57000 baud hızını desteklemez; bu yüzden asistan 57600'ü önerir (`57` olarak saklanır) ve nedenini açıklar.

### İncele ve yaz

Kartta **Parametrelerde gözden geçir** düğmesine basın. MavCraft, Parametreler sayfasını o parametreye filtreleyerek açar; önerilen değer, **asistandan** etiketiyle kaydedilmemiş bir düzenleme olarak görünür.

![Önerilen değerin asistandan etiketiyle kaydedilmemiş bir düzenleme olarak hazırlandığı ve Yaz düğmesinin bulunduğu Parametreler sayfası](https://docs.uavmatrix.com/tr/assets/images/ai-assistant-params-c478de8f8dfcbf8df8f326aaf24f4c80.webp)

Değeri kontrol edin, ardından aracınıza göndermek için **Yaz**'a basın. Değeri atmak istiyorsanız değerdeki **×** işaretine basın. **Yaz**'a basmadan hiçbir şey yazılmaz. Kartta **Kapat**'a basmak öneriyi yok sayar.

### MavCraft ayarları

Bazı istekler araçla değil MavCraft'ın kendisiyle ilgilidir: "uyarıları pencerenin en üstüne taşı", "irtifayı feet olarak göster", "uydu haritası", "yazıyı büyüt". Asistan MavCraft'ın kendi ayarlarını, mevcut değerlerini ve her seçeneği uygulamanın gösterdiği adla bilir ve bu bilgisayarda sizin için değiştirir:

- Günlük ayarlar (açılır pencere konumu ve metin boyutu, birimler, tema, dil, arayüz boyutu, harita, video, planlama varsayılanları vb.) hemen değişir. Kartta **Değiştirildi** yazar; değişikliği geri almak için **Geri al**, ayarın bulunduğu çekmeceyi açmak için **Göster** vardır.
- Bir uyarıyı görüp görmediğinizi ya da duyup duymadığınızı belirleyen ayarlar (sesli uyarılar, uyarı tonları, hangi açılır pencerelerin görüneceği, pil ve bağlantı uyarı seviyeleri) sizi bekler: kartta **Uygula** yazar ve siz ona basana kadar hiçbir şey değişmez. **Geri al** burada da çalışır.

Asistanın değiştiremediği ayarlar, örneğin harita anahtarları veya bağlantı adresleri, ayarın bulunduğu çekmeceyi açan ve ayarı gösteren bir düğme alır. Bu ayarların hiçbiri uçuş kontrolcüsüne ulaşmaz.

## Sorunları teşhis edin

Asistana neyin ters gittiğini sorun, örneğin:

- "Neden kilidi açılmıyor?"
- "Son uçuşta neden düştü?"
- "Neden RTL'ye geçti?"
- "Son uçuşumdaki titreşim çok mu yüksekti?"
- "Daire çiz modunda sürekli dönüyor, neyi kontrol etmeliyim?"

Asistan tahmin yerine kanıta dayanarak yanıt verir. Bulduğu zamanları, değerleri ve mesajları adlandırır, bunların ne anlama geldiğini açıklar ve bir sonraki adımı, doğru sayfaya giden bir düğmeyle birlikte önerir. Kanıt yetersizse bunu söyler ve neyi kontrol etmeniz gerektiğini anlatır.

### Neye bakar

- **Araç sağlığı:** Uçuş öncesi listesi ve üst çubuktaki kilit açma ve sensör denetimleriyle aynıdır; bağlı her araç için en son PreArm mesajlarını da içerir.
- **Uçuş günlükleri:** **Günlükler** sayfasındaki `.bin` ve `.ulg` günlükleri ile **Kayıt incelemesi**'nde açık olan günlük. Önce uçuşun bir özetini okur (modlar, hatalar, failsafe'ler, olaylar, titreşim, batarya, GPS, EKF, motor çıkışları ve uçuşun nasıl bittiği); sonra önemli ana, örneğin bir kazadan önceki saniyelere daha yakından bakar. Bir `.tlog` telemetri günlüğünde yalnızca bağlantı üzerinden gönderilen veriler bulunur, bu yüzden daha az şey söyleyebilir.
- **Uygulama günlüğü:** Bağlantı, video ve bağlantı sorunları için MavCraft'ın kendi son günlüğü.
- **Değiştirilmiş parametreler:** Varsayılanlarından farklı olan parametreler; kalibrasyon değerleri ayrı tutulur.
- **Bir sorun giderme kılavuzu:** Yaygın sorunlar için (kilit açma, pusula, GPS, EKF, titreşim, düşmeler, failsafe'ler, batarya, güç, motorlar, ayarlama, radyo, bağlantı, video, görevler), bunları çözen parametreler ve sayfalarla birlikte.

Uçmakta olan bir uçuşun günlüğünün asistan tarafından okunmasını istiyorsanız önce o günlüğü indirin: **Günlükler** sayfasını açın, **Araçta** bölümüne geçin ve uçuşu indirin. Asistan günlükleri yalnızca bu bilgisayarda okur.

Günlüklerdeki konumlar (enlem ve boylam) sağlayıcıya hiçbir zaman gönderilmez. Sağlayıcı yalnızca olayları, hataları ve yükseklik, hız, yönelim, titreşim ve batarya gibi okumaları alır.

## Bir görev taslağı hazırlayın

Rota noktaları ya da bir tarama isteyin, örneğin:

- "Haritadaki tarlayı 60 m yükseklikte tara"
- "Ev noktasının etrafında 40 m yarıçaplı bir çemberde 6 rota noktası ekle"
- "Bu yol boyunca 50 m genişliğinde bir koridorda uç"

Asistan haritayı göremez. Görevi Plan haritasının ortasına (ya da ev noktasının etrafına, ya da verdiğiniz koordinatlara) yerleştirir ve taramaları Plan görünümündeki tarama aracıyla oluşturur. **Görev taslağı · gönderilmedi** etiketli kart; satır sayısını, mesafeyi, uçuş süresini, yüksekliği ve fotoğrafları gösterir. Rotanın girdiği hava sahasını ya da yakındaki havalimanlarını da, Plan araç çubuğundaki denetimle aynı kontrolü kullanarak uyarır.

**Plana koy**'a basın. Satırlar Plan görünümünde kaydedilmemiş düzenlemeler olarak görünür. Tarama düzenlenebilir kalır: köşelerini gerçek tarlaya sürükleyin ve tarama panelindeki **Güncelle**'ye basın. Görevi kontrol edin, ardından aracınıza göndermek için **Yaz**'a basın.

## Neleri okuyabilir

Asistanın **Ayarlar** sekmesindeki **Okuyabileceği bilgiler** bölümünde, MavCraft'ın sağlayıcıyla neyi paylaşabileceğini seçersiniz:

| Öğe | Varsayılan | Paylaşılan bilgi |
| --- | --- | --- |
| Araç türü, yazılım ve parametreler | Açık | Parametre adları, değerleri ve belgeleri, seri bağlantı noktaları |
| MavCraft GCS ayarları | Açık | Harita, video, birimler, açılır pencereler, uyarılar ve diğer uygulama ayarları; mevcut değerleriyle ve her birinin bulunduğu çekmeceyle birlikte. Kapalıyken asistan bunları değiştiremez de |
| Araç mesajları, PreArm nedenleri ve sağlık | Açık | Son durum metinleri ve kilit açma ile sensör denetimleri; böylece bir PreArm hatasını açıklayabilir |
| Uçuş günlükleri ve uygulama günlüğü | Açık | Bu bilgisayardaki uçuş günlüklerinden olaylar, hatalar ve okumalar (konumlar hiçbir zaman) ve MavCraft'ın son uygulama günlüğü |
| Düzenlenmekte olan görev ve harita alanı | Açık | Rota noktaları, ev noktası ve haritanın merkezi; böylece görev taslağı hazırlayabilir |
| Canlı telemetri ve konum | Kapalı | Mod, yönelim, hızlar, irtifa, konum, GPS, batarya ve bağlantı kalitesi |

Asistan yalnızca işaretli olanları görür. Siz sorduğunuzda değerlerin bir kopyasını alır; araca canlı bir bağlantısı yoktur. Sorularınız ve paylaşılan değerler, seçtiğiniz sağlayıcıya o sağlayıcının gizlilik koşulları altında gönderilir. **Kendi sunucusu** ile hiçbir şey ağınızdan çıkmaz.

## MavCraft sizin dronunuzu uçurmasını nasıl engeller

Asistanın uçuş kontrolcüsüne hiçbir şey göndermemesi kuralı, YZ modeline bırakılmadan doğrudan MavCraft'a yerleştirilmiştir:

- Asistanın iki tür aracı vardır: MavCraft'ın durumunun bir kopyasını **okuyan** araçlar ve bir değişikliği kart olarak **öneren** araçlar. Kendi başına değiştirebildiği tek şey, bu bilgisayardaki MavCraft ayarlarıdır; her biri tek tek listelenir ve her birinin Geri al seçeneği vardır. Parametre yazan, görev yükleyen ya da komut gönderen hiçbir araç yoktur.
- MavCraft'ın YZ sağlayıcısıyla konuşan kısmının araç bağlantısına erişimi yoktur.
- Önerilen bir parametre, yalnızca **Parametrelerde gözden geçir** düğmesine bastığınızda Parametreler sayfasında kaydedilmemiş bir düzenleme olur. Yazmak için yine **Yaz**'a basmanız gerekir ve bu, diğer parametre değişikliklerindeki aynı denetimlerden geçer. Taslak görev de Plan görünümünde aynı şekilde çalışır.
- Otomatik testler her sürümde, asistanın kodunun hiçbirinin MavCraft'ın araca gönderen bölümlerine ulaşamadığını doğrular.

Yine de YZ yanıtları yanlış olabilir. Yazmadan önce her öneriyi okuyun; özellikle failsafe'ler, seri bağlantı noktaları ve kalibrasyon değerleri için. Değişiklikleri yerde test edin.

## Sorun giderme

- **Kayıtlı anahtar yok:** Anahtarınızı asistanın **Ayarlar** sekmesine yapıştırın ve **Anahtarı kaydet**'e basın.
- **Anahtar reddedildi:** Anahtarın tamamını kopyaladığınızı ve seçtiğiniz sağlayıcıya ait olduğunu kontrol edin.
- **Model bulunamadı:** **Bağlantıyı test et**'e basın ve listeden bir model seçin.
- **İstek sınırına ulaşıldı ya da krediniz bitti:** Biraz bekleyin ya da sağlayıcınızın fatura sayfasını kontrol edin.
- **Günlüğümü bulamıyor:** Uçuşu **Günlükler** › **Araçta** bölümünden indirin ya da **Kayıt incelemesi**'nde açın, sonra yeniden sorun.
- **Kendi sunucusu yanıt vermiyor:** Sunucu adresini kontrol edin; sonundaki `/v1` dahil olmak üzere. Sunucunun çalıştığını ve bu bilgisayardan erişilebilir olduğunu doğrulayın.

Source: https://docs.uavmatrix.com/tr/mavcraft/ai-assistant/
