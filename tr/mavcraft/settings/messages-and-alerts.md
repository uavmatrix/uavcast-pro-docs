# Mesajlar ve uyarılar

> MavCraft GCS'de hangi mesajların açılır pencere olarak çıkacağını, ne kadar ekranda kalacağını ve neyin seslendirileceğini seçin. Batarya ve bağlantı uyarı seviyelerini ayarlayın, kendi uyarı kurallarınızı yazın.

Sağ kenardaki **Mesajlar ve uyarılar** sekmesi, sorunları nasıl duyacağınızı ayarlar. Bu ayarlar bu bilgisayar içindir; aracın yaptığı şeyleri değiştirmezler. Bunun için bkz. [Güvenlik](https://docs.uavmatrix.com/tr/mavcraft/settings/safety/).

## Açılır pencere mesajları

![Açılır pencere mesajları bölümü: bir konum seçici, metin boyutu, uygulama mesajları ve otopilot metinleri için açılır pencere çıkaran en düşük seviye, her seviyenin ne kadar kaldığı ve Test mesajı göster düğmesi](https://docs.uavmatrix.com/tr/img/mavcraft/settings/alerts-popups.webp)

- **Konum** ve **Metin boyutu:** Açılır pencerelerin nerede çıkacağı ve ne kadar büyük olacağı.
- **Uygulama mesajları şuradan açılır pencere çıkarır:** MavCraft'ın kendi mesajları için açılır pencere çıkaran en düşük seviye.
- **Otopilot metinleri şuradan açılır pencere çıkarır:** Aracın gönderdiği metinler için aynısı.
- **Kalma süresi:** Her seviyenin ekranda ne kadar kaldığı. **Kapatılana kadar** onu orada tutar.
- **Test mesajı göster** sonucu size gösterir.

Her şey her zaman Mesajlar panelinde listelenir; açılır pencere çıkmasa bile. Silahlı bir araçtan gelen güvenlik alarmları ise her zaman açılır pencere çıkarır.

## Mesajlar paneli

![Mesajlar paneli bölümü: Tekrarları grupla açık, 2 dakika içinde gelen tekrarı birleştir ve Şu an aktif sütunu açık](https://docs.uavmatrix.com/tr/img/mavcraft/settings/alerts-panel.webp)

- **Tekrarları grupla:** Aynı metin yeniden geldiğinde yeni bir satır yerine bir sayacı artırır.
- **Şu süre içinde gelen tekrarı birleştir:** Bir tekrarın yeni bir satır alması için ne kadar beklenmesi gerektiği.
- **Şu an aktif sütunu:** Hâlâ devam eden uyarıları ve hataları gösterir.

## Şimdilik sessize alınanlar

![Şimdilik sessize alınanlar bölümü: tek bir mesaj, GPS 1: parazit tespit edildi, 15 dakika kaldı ve Sesi aç düğmesi](https://docs.uavmatrix.com/tr/img/mavcraft/settings/alerts-silenced.webp)

Bir açılır pencereye ya da Mesajlar'daki bir satıra sağ tıklayarak onu 1 dakikadan 1 saate kadar ya da **bu uçuş** boyunca sessize alın. Mesaj hâlâ Mesajlar'da listelenir, ama açılır pencere çıkarmaz ve sesli okunmaz. Sessize alınmış mesajlar burada, geri getirmek için bir düğmeyle birlikte listelenir.

Araç silahlıyken bir güvenlik alarmı en fazla 5 dakika sessize alınabilir.

## Sessize alınmış metinler

![Sessize alınmış metinler bölümü: tek bir metin, EKF3 IMU0 GPS kullanıyor, Sesi aç düğmesi ve Mesaj ayarlarını sıfırla](https://docs.uavmatrix.com/tr/img/mavcraft/settings/alerts-muted.webp)

Sessize alınmış bir metin, siz sesini açana kadar sessiz kalır. Bir metni Mesajlar panelindeki satırından sessize alın. **Mesaj ayarlarını sıfırla** varsayılanları geri getirir.

## Ses

![Ses bölümü: Uyarıları seslendir açık, Ses Ava İngilizce, ses düzeyi, konuşma hızı, uyarı tonları ve Test düğmesi](https://docs.uavmatrix.com/tr/img/mavcraft/settings/alerts-voice.webp)

- **Uyarıları seslendir:** Sesi açar ya da kapatır.
- **Ses:** **Ava**, kayıtlı bir İngilizce ses. Ücretsiz bir eklenti olarak gelir. **Sistem varsayılanı** bilgisayarınızın sesini kullanır.
- **Yeni adları ve metinleri kaydet:** Ava ilk kez yeni bir ad ya da metne ihtiyaç duyduğunda, bu sözcükler kaydedilmek üzere bir kez UAVmatrix'e gönderilir ve kayıt bu bilgisayarda tutulur. Metin saklanmaz. Hiçbir şey göndermemek için kapatın.
- **Uyarı tonları:** Bir uyarı için tek ton, kritik bir uyarı için iki ton.
- **Test** bir örnek çalar.

## Sesli duyuru

![Sesli duyuru bölümü: mod değişiklikleri, kilidi açma, rota noktaları, batarya, bağlantı, GPS, otopilot mesajları ve trafik için açma kapama anahtarları ve irtifa bildirimleri](https://docs.uavmatrix.com/tr/img/mavcraft/settings/alerts-announce.webp)

Neyin seslendirileceğini seçin.

- **Şu seviyeden mesajları seslendir:** Otopilot mesajının okunabilmesi için ne kadar ciddi olması gerektiği.
- **İrtifa bildirimleri:** Her kaç metrede bir irtifayı söyler. 0, bunu kapatır.
- **Durum okuması:** Her kaç saniyede bir irtifayı, hızı ve bataryayı söyler. 0, bunu kapatır.

Kritik batarya her zaman duyurulur.

## Uyarı eşikleri

![Uyarı eşikleri bölümü: batarya düşük %30, batarya kritik %15, gerilimler, hücre farkı, radyo sinyali, paket kaybı, irtifa ve evden uzaklık](https://docs.uavmatrix.com/tr/img/mavcraft/settings/alerts-thresholds.webp)

MavCraft'ın HUD'da, üst çubukta ve sesli olarak sizi uyardığı seviyeler. 0, bir denetimi kapatır.

- Batarya yüzdesi kalibre edilmemişse iki **gerilim** seviyesini kullanın. Bunlar tüm batarya paketi için geçerlidir.
- **Hücre farkı uyarısı**, her hücreyi bildiren bir batarya gerektirir.
- **Evin üzerindeki irtifa** ve **Evden uzaklık** yalnızca uyarır. Aracı durdurmazlar. Bunun için [coğrafi sınırı](https://docs.uavmatrix.com/tr/mavcraft/settings/safety/#geofence) kullanın.

## Uyarı kuralları

Aracın gönderdiği herhangi bir değerde kendi uyarılarınızı oluşturun.

![Açık bir uyarı kuralı: değer Akım, 45 A üzerinde, en az 3 sn, Söyle metni Yüksek akım, Önem Uyarı, sonra Sesli söyle, Ton ve Mesaj, etkin araç için, 30 sn'de bir tekrarla](https://docs.uavmatrix.com/tr/img/mavcraft/settings/alerts-rule-open.webp)

1. **Kural ekle** seçeneğine tıklayın.
2. **Değer** seçin, örneğin **Akım**.
3. **Koşul** alanında üstünü ya da altını seçin ve sınırı yazın. **Şimdi**, bu andaki değeri gösterir.
4. **En az şu kadar sürerse**, değerin ne kadar sürmesi gerektiğidir. Birkaç saniye, yanlış alarmları önler.
5. **Söyle** alanına duymak ve görmek istediğinizi yazın.
6. **Önem** ile neyin olması gerektiğini seçin: **Sesli söyle**, **Ton** ya da **Mesaj**.
7. Denemek için **Test** seçeneğine tıklayın.

Bazı yararlı kurallar:

| Kural | Değer | Koşul | En az şu kadar sürerse |
| --- | --- | --- | --- |
| Yüksek akım | Akım | 45 A üzerinde | 3 sn |
| İrtifa sınırına yakın | İrtifa | 110 m üzerinde | 1 sn |
| Az uydu | Uydular | 8'in altında | 5 sn |

Source: https://docs.uavmatrix.com/tr/mavcraft/settings/messages-and-alerts/
