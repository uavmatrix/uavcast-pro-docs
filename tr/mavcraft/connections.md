# Bağlantılar

> MavCraft GCS'yi USB, UDP veya TCP üzerinden ya da Connect ID'si ile 4G veya 5G üzerinden bir UAVcast dronuna bağlayın. Araç ekleyin, filoları kaydedin ve demoyu deneyin.

Üst çubuktaki bağlantı çipine tıklayarak **Bağlantılar** çekmecesini açın. Neye bağlı olduğunuzu gösterir; bağlanmak, araç eklemek ve demoyu denemek için de burayı kullanırsınız.

![UDP bağlantısına bağlı Bağlantılar çekmecesi](https://docs.uavmatrix.com/tr/assets/images/drawer-link-01990e5146102dbd78e867cfed374fa8.webp)

## Bağlanmanın iki yolu

**Bağlan** bölümünde iki sekme vardır:

- **Yerel:** yakınınızdaki bir araç; USB, telemetri radyosu, Wi-Fi veya bu bilgisayardaki bir ağ bağlantı noktası üzerinden.
- **UAVcast 4G/5G:** internette bir yerde UAVcast-Pro çalıştıran bir drone; 4G veya 5G üzerinden, port yönlendirme ya da VPN olmadan.

## Yerel bir bağlantı kurma

![Yerel sekmesindeki Bağlan paneli: bir Araç bul düğmesi, Açılışta bağlan kutucuğu ve Elle bağlantı seçenekleri Seri, UDP ve TCP; UDP ve TCP için dinleme bağlantı noktası ile bir Bağlan düğmesi](https://docs.uavmatrix.com/img/mavcraft/connections-local.webp)

1. **Bağlantılar**'ı açın ve **Yerel** sekmesinde kalın.

2. **Araç bul** düğmesine tıklayın. MavCraft, UDP 14550'de, TCP 5760'ta ve USB otopilotlarında ya da telemetri radyolarında bir araç arar. Uygulama her açıldığında bunun olmasını istiyorsanız **Açılışta bağlan** seçeneğini açın.

3. Ya da **Son kullanılanlar** altından bir bağlantı seçin ya da **Elle bağlantı**'yı açıp türü seçin:

   - **Seri:** bağlantı noktasını ve baud hızını seçin (9600 ile 921600 arası).
   - **UDP:** dinleme bağlantı noktası (yaygın olan 14550'dir).
   - **TCP:** sunucu ve bağlantı noktası. Simülatör TCP 5760'ta dinler.

## UAVcast 4G/5G dronuna bağlanma

Önce drone'da:

![UAVcast-Pro Yer Kontrol İstasyonları sayfası: Doğrudan bağlantı anahtarı açık, Connect ID kutusunda bir Kopyala düğmesi](https://docs.uavmatrix.com/img/uavcast-pro/uavcast-pro-direct-link.webp)

1. UAVcast-Pro'da **Yer Kontrol İstasyonları**'nı açın.
2. **Doğrudan bağlantı**'yı açın ve dronun **Connect ID**'sini kopyalayın. 64 karakterlidir; 0'dan 9'a kadar rakamları ve a'dan f'ye kadar harfleri kullanır.

Sonra MavCraft'ta:

![Bağlantı değiştir paneli, UAVcast 4G/5G sekmesi seçili: bir Connect ID kutusu, bir Ad alanı, devre dışı bir Araç ekle düğmesi ve bağlantının Bu bilgisayarın Connect ID'sini göster bağlantısı](https://docs.uavmatrix.com/img/mavcraft/connections-uavcast.webp)

1. **Bağlantılar**'ı açın ve **UAVcast 4G/5G** sekmesini seçin.
2. Connect ID'yi yapıştırın. İsterseniz drone'a bir ad verin ve **Bağlan**'ı seçin.
3. MavCraft **Onay bekleniyor** ve bir onay kodu gösterir. UAVcast-Pro'da **Yer Kontrol İstasyonları › Doğrudan bağlantı** altında, istekteki yere bu kodu yazın ve izin verin.

![UAVcast-Pro onay istemi: bir MavCraft isteği bağlanmak istiyor; 6 haneli kod için altı kutu ve Reddet, Yalnızca görüntülemeye izin ver ve İzin ver düğmeleri](https://docs.uavmatrix.com/img/uavcast-pro/uavcast-pro-approve.webp)

İzin verdikten sonra telemetri ve video kendiliğinden başlar. Çip, yolun **Doğrudan** mı yoksa **Röle** mi olduğunu gösterir. Röle yalnızca doğrudan yol engellendiğinde kullanılır ve bağlantı her iki durumda da şifrelidir.

Bir koda ihtiyacınız olursa, **Bu bilgisayarın Connect ID'sini göster** ile bu bilgisayarın kendi Connect ID'sini de kopyalayabilirsiniz. Yalnızca beklediğiniz kodu gösteren bir isteğe izin verin, çünkü adlar sahte olabilir.

> **not**
>
> Drone'da Doğrudan bağlantıyı açmak için UAVcast-Pro'da yönetici hesabı gerekir. Yönetici hesabı olmayan bir drone'da bağlantı kapalı kalır.

## Araç ekleme

Birden fazla aracı aynı anda uçurmak için **Araç ekle**'ye tıklayın. Zaten bağlı olan araçlar bağlı kalır. Yeni araç, kendi bağlantısı üzerinden filoya kendiliğinden katılır: UAVcast sekmesinde bir Connect ID ya da Yerel sekmesinde bir UDP bağlantı noktası, TCP adresi veya USB bağlantı noktası.

Her aracın kendi bağlantısı olmalıdır. İki aracın sistem kimliği aynıysa MavCraft, bunlardan birine yeni bir kimlik vermeyi önerir; bu, o dronun otopilotunu yeniden başlatır. Önce drone'un kilitli olması gerekir.

## Durum kartı

![Bağlıyken durum kartı: Bağlandı etiketi ve Bağlantıyı kes düğmesi, bir kaydet düğmesi ve Araç ekle, ile bir UDP bağlantı satırı ve ⋯ menüsü](https://docs.uavmatrix.com/img/mavcraft/connections-status.webp)

Üstteki durum kartı, kaç bağlantının açık olduğunu ve kaç aracın sorunsuz, beklemede veya kayıp olduğunu gösterir. Her bağlantı bir satırdır:

- **Araçları filtrele** bir aracı adına ya da bağlantısına göre bulur.
- Bir satırdaki **⋯** menüsü, o bağlantının eylemlerini içerir; örneğin Connect ID'yi kopyalamak ya da bağlantıyı kapatmak gibi.
- Bir adı yeniden adlandırmak için **çift tıklayın**.
- **Tümünün bağlantısını kes** her bağlantıyı kapatır.

## Kayıtlı filolar

![Kayıtlı filolar bölümü: Tarama ekibi adlı bir filo, üç bağlantı ve filoyu dosyaya kaydetme, silme ve açma düğmeleri ile Filo dosyasını aç](https://docs.uavmatrix.com/tr/img/mavcraft/settings/link-fleets.webp)

**Kayıtlı filolar**, bir bağlantı kümesini tek bir adla tutar; böylece birden fazla aracı birlikte açabilirsiniz. Dronlarınıza bağlanın, sonra **Araç ekle**'nin yanındaki kaydet düğmesine basın. Hepsine yeniden bağlanmak için **Aç**'a tıklayın ya da filoyu bir dosyaya kaydedip başka bir bilgisayarda açın.

## Konumunuz

![Konumunuz bölümü: kaynak Seri/USB GPS, seri bağlantı noktası, baud 9600, Henüz konum yok ve Konum kaybı süresi 3 saniye](https://docs.uavmatrix.com/tr/img/mavcraft/settings/link-position.webp)

MavCraft'a **sizin** nerede olduğunuzu söyler. Beni takip et ve anten izleyicileri bunu gerektirir. Bir **Kaynak** seçin:

- **Seri/USB GPS:** bu bilgisayara takılı bir GPS alıcısı.
- **TCP üzerinden NMEA** ya da **UDP:** GPS'ini Wi-Fi üzerinden paylaşan bir telefon uygulaması.
- **Bu bilgisayarın konumu:** kolay, ama genellikle yalnızca onlarca metre doğrudur.

**Konum kaybı süresi**, Beni takip et özelliğinin araç durup beklemeye geçmeden önce yeni bir konum için ne kadar bekleyeceğidir.

## Demo

![Bağlantılar çekmecesinin Demo bölümü: bir Demo modunu başlat düğmesi ve daha fazla simülatör açan bir düğme, kısa bir açıklamayla](https://docs.uavmatrix.com/img/mavcraft/connections-demo.webp)

**Demo**, bir görevi kendi kendine uçan dört simüle dronu başlatır; video, uyarılar ve simüle edilmiş hava trafiği ile birlikte. Burada gerçek donanıma hiçbir şey dokunmaz. İstediğiniz zaman devralın: modu değiştirin, kilidini açın ya da bir görev yükleyin. Gerçek bir araç bağlarsanız demo sona erer.

- **Demo modunu başlat** dört dronluk demoyu başlatır.
- **Diğer simülatörler** altında tek bir ArduCopter ya da PX4 simülatörü, 2 ila 20 kopterlik bir sürü ya da bir balon veya roket uçuşu başlatabilirsiniz.
- Bir sürü için kopter sayısını, yer düzenini (çizgi, ızgara veya daire) ve aralarındaki mesafeyi seçin; 3 ile 50 m arası.

Demo çalıştığı her yerde kendini belli eder. Onu aynı yerden durdurun.

## Gelişmiş

**Gelişmiş**, çoğu kişinin hiç değiştirmediği ayarları tutar.

### Yer kontrol istasyonu

![Yer kontrol istasyonu ayarları: MAVLink sistem kimliği 255, Heartbeat gönder açık, Bu cihazda yalnızca görüntüleme kapalı](https://docs.uavmatrix.com/tr/img/mavcraft/settings/link-ground-station.webp)

- **MAVLink sistem kimliği:** bu uygulamanın gönderdiği kimlik, 1 ile 255 arası. 255 yaygın olan yer kontrol istasyonu kimliğidir. İki yer kontrol istasyonu aynı aracı yönetiyorsa başka bir kimlik kullanın.
- **Heartbeat gönder:** aracın bir yer kontrol istasyonunun orada olduğunu bilmesini sağlar. [YKİ failsafe'i](https://docs.uavmatrix.com/tr/mavcraft/settings/safety/#gcs-link) bunu gerektirir.
- **Bu cihazda yalnızca görüntüleme:** bu uygulamanın aracı değiştiren hiçbir şey göndermesini engeller. Düz bir UDP ya da TCP bağlantısında bunu yalnızca MavCraft uygular, araç uygulamaz.

### MAVLink yönlendirme

![MAVLink yönlendirme ayarları: Etkin kapalı ve sunucu adı localhost:14445](https://docs.uavmatrix.com/tr/img/mavcraft/settings/link-forwarding.webp)

Aracın gönderdiği her şeyi başka bir programa iletir; örneğin QGroundControl ya da kendi betiğiniz. Programın adresini ve bağlantı noktasını **Sunucu adı** alanına yazın.

```python
from pymavlink import mavutil

link = mavutil.mavlink_connection("udpin:0.0.0.0:14445")
link.wait_heartbeat()
print("Vehicle", link.target_system)
```

### Cursor-on-Target (TAK)

![Cursor-on-Target ayarları: Araçları gönder kapalı, adres 239.2.3.1:6969, çağrı adı UAV ve Dost olarak göster](https://docs.uavmatrix.com/tr/img/mavcraft/settings/link-cot.webp)

Araçlarınızı ATAK, WinTAK ve iTAK'ta haritada gösterir.

1. **Araçları gönder**'i açın.
2. TAK cihazları aynı ağdaysa `239.2.3.1:6969` adresini bırakın. Aksi halde bir TAK cihazının ya da bir TAK sunucusunun UDP girişinin adresini yazın.
3. **Çağrı adı**'nı seçin. Aracın kimliği ona eklenir; örneğin UAV-1.

### Telemetri hızları

![Telemetri hızları ayarları: Hızlar Otomatik, araçtan yaklaşık 3,7 kB/s](https://docs.uavmatrix.com/tr/img/mavcraft/settings/link-rates.webp)

Aracın verisini ne sıklıkta gönderdiği. Çoğu bağlantı için **Otomatik** uygundur. Yavaş bir radyo için **Özel** seçin ve tahmin sığana kadar hızları düşürün. 57600 baud'daki bir radyo yaklaşık 5 kB/s taşır. **Araç**, hızları aracın sahip olduğu gibi bırakır.

### Mesaj imzalama

![Mesaj imzalama ayarları: bir Parola alanı, Anahtar oluştur ve Rastgele anahtar düğmeleri, anahtar, Anahtarı araca gönder, Anahtarı araçtan kaldır, Bağlantılarımı imzala ve İmzasız mesajları kabul et](https://docs.uavmatrix.com/tr/img/mavcraft/settings/link-signing.webp)

İmzalama açıkken, yalnızca aynı anahtara sahip bir yer kontrol istasyonu aracı komutlayabilir.

1. Güvendiğiniz bir bağlantı üzerinden bağlanın, örneğin USB.
2. Bir **Parola** yazın ve **Anahtar oluştur**'a tıklayın ya da **Rastgele anahtar**'a tıklayın.
3. **Anahtarı araca gönder**'e tıklayın.
4. **Bağlantılarımı imzala**'yı açın ve yeniden bağlanın.

Aynı parola Mission Planner'da da aynı anahtarı verir. Bir kopyasını saklayın. Anahtarı kaybederseniz, ArduPilot aracına USB üzerinden bağlanın; bu anahtarsız çalışır ve anahtarı orada kaldırın.

Source: https://docs.uavmatrix.com/tr/mavcraft/connections/
