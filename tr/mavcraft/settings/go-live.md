# Yayına geç

> YouTube yayın anahtarınızı nerede bulacağınız, MavCraft GCS'de nereye yapıştıracağınız ve HUD'lu videoyla nasıl yayına geçeceğiniz. Twitch, Facebook, her RTMP sunucusu ve SRT de anlatılıyor.

**Yayına geç**, drone'un videosunu üzerinde HUD ile birlikte doğrudan MavCraft'tan YouTube, Twitch, Facebook, kendi sunucunuza ya da bir yayın alıcısına gönderir. OBS ya da başka bir programa ihtiyacınız yok.

Sağ kenardaki **Video** sekmesini açın ve **Yayına geç** bölümünü açın.

## YouTube'a yayın yapın

YouTube'dan tek bir şeye ihtiyacınız var: **yayın anahtarınız**. Bu anahtar, videonun hangi kanala ait olduğunu YouTube'a söyler.

### 1. Yayın anahtarını kopyalayın

*YouTube Studio çizimi: 1 sağ üstte Create düğmesi ve menüsünde Go live, 2 soldaki menüde Stream, 3 yanında Copy düğmesi olan Stream key alanı.*

*Çizim YouTube Studio'da yayın anahtarının yeri.*

1. MavCraft'ta, Yayına geç bölümündeki **YouTube Studio'yu aç** seçeneğine tıklayın ve kanalınızda oturum açın.
2. Sağ üstteki **Oluştur** seçeneğine, ardından **Canlı yayın** seçeneğine tıklayın.
3. Soldaki menüde **Yayın** seçeneğine tıklayın. İlk kez yapıyorsanız **Yayın oluştur** seçeneğine tıklayıp bir başlık verin.
4. **Yayın anahtarı** yanındaki **Kopyala** seçeneğine tıklayın.

Bu sayfada yayın URL'sine ihtiyacınız yok. MavCraft, YouTube'un adresini zaten bilir ve videoyu şifreli olarak gönderir.

> **Bu kanalda ilk kez mi yayın yapıyorsunuz?**
>
> YouTube'un canlı yayını açması **24 saate kadar** sürebilir ve kanalın doğrulanmış olması gerekir. Bunu, ihtiyacınız olacak günden bir gün önce yapın. Ayrıntılar için YouTube Yardım'daki [Canlı yayına başlama](https://support.google.com/youtube/answer/2474026) sayfasına bakın.

### 2. MavCraft'a yapıştırın ve yayına geçin

![Yayına geç bölümünde beş numaralı işaret: Yayın hedefi YouTube olarak ayarlı, Yayın anahtarı alanı noktalarla dolu, Gönder Video + HUD olarak ayarlı, bit hızı ve turuncu Yayına geç düğmesi](https://docs.uavmatrix.com/tr/img/mavcraft/settings/golive-youtube.webp)

1. **Yayın hedefi** seçeneğini **YouTube** olarak ayarlayın.
2. Anahtarı **Yayın anahtarı** alanına yapıştırın ve **Enter** tuşuna basın. Anahtar bu bilgisayarın anahtar zincirine kaydedilir, bu yüzden bunu yalnızca bir kez yapmanız gerekir.
3. **Gönder** seçeneğinde ne gönderileceğini seçin. Genellikle **Video + HUD** seçilir.
4. İlk denemede boyutu ve bit hızını olduğu gibi bırakın. Bkz. [Görüntü kalitesi](https://docs.uavmatrix.com/tr/mavcraft/settings/go-live/#quality).
5. **Yayına geç** seçeneğine tıklayın.

### 3. Yayında olduğunuzu kontrol edin

![Yayın sırasında Yayına geç bölümünün alt kısmı: Yayını durdur düğmesi ve kırmızı nokta, Canlı, 1280×720, 30 fps, 4.1 Mbit/s, GPU kodlayıcı, ses açık satırı](https://docs.uavmatrix.com/tr/img/mavcraft/settings/golive-live.webp)

Düğmenin altındaki satırda, YouTube videoyu kabul ettiğinde **Canlı** yazar. Bu birkaç saniye sürer.

Hangi sayfada olursanız olun üst çubukta, yayında geçen süreyle birlikte kırmızı bir **CANLI** etiketi kalır. Böylece yayının açık olduğunu asla unutmazsınız. Bu ayarlara dönmek için etikete tıklayın.

![Üst çubukta yayında geçen süreyle birlikte CANLI etiketi](data:image/webp;base64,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)

YouTube Studio görüntüyü birkaç saniye sonra gösterir. Yayınınız için **Otomatik başlat** kapalıysa, YouTube Studio'da da **Yayını başlat** düğmesine basın.

İşiniz bittiğinde MavCraft'ta **Yayını durdur** seçeneğine tıklayın.

> **Önce özel olarak deneyin**
>
> Bir testten önce YouTube Studio'da yayını **Özel** ya da **Liste dışı** olarak ayarlayın. İzleyiciler HUD'un gösterdiği her şeyi görür.

> **Yayın anahtarını gizli tutun**
>
> Anahtarınıza sahip olan herkes kanalınıza yayın yapabilir. MavCraft kayıtlı bir anahtarı hiçbir zaman göstermez ve anahtar ayar dosyalarına ya da günlüklere asla yazılmaz. Anahtar sızdıysa, örneğin bir ekran görüntüsünde, YouTube Studio'da yanındaki **Sıfırla** seçeneğine tıklayın ve yeni anahtarı MavCraft'a yapıştırın.

## Twitch, Facebook ve diğer RTMP sunucuları

![Yayına geç bölümünde Yayın hedefi RTMP olarak ayarlı, rtmps://live.example.com/app ile başlayan bir sunucu adresi ve noktalarla gösterilen bir yayın anahtarı](https://docs.uavmatrix.com/tr/img/mavcraft/settings/golive-rtmp.webp)

1. **Yayın hedefi** seçeneğini **RTMP** olarak ayarlayın.
2. Aşağıdaki tablodan **Sunucu** adresini yazın.
3. **Yayın anahtarı** alanına anahtarı yapıştırın ve **Enter** tuşuna basın.
4. **Yayına geç** seçeneğine tıklayın.

Size sonunda anahtarı bulunan tek ve uzun bir adres verildiyse, tamamını **Sunucu** alanına yapıştırın. MavCraft anahtarı kendi alanına taşır.

| Hizmet | Sunucu | Anahtarı nerede bulursunuz |
| --- | --- | --- |
| Twitch | `rtmp://live.twitch.tv/app` | Creator Dashboard › Settings › Stream, **Primary Stream key** |
| Facebook | Anahtarın yanında gösterilen **Server URL** | Live Producer › Streaming software |
| Vimeo, Wowza ve diğerleri | Etkinliğin ayarlarındaki RTMP veya RTMPS adresi | Aynı sayfa |
| Kendi MediaMTX veya nginx-rtmp sunucunuz | `rtmp://192.168.1.10/live` | İstediğiniz bir ad, örneğin `drone` |

Hizmet seçeneği sunuyorsa `rtmps://` ile başlayan bir adres seçin. Bu durumda video iletim sırasında şifrelenir.

## SRT, komuta merkezi veya yayıncı için

SRT, kayıp videoyu yeniden gönderir; bu nedenle zayıf bir ağda RTMP'ye göre daha iyi dayanır. Alıcı bunu istediğinde kullanın.

![Yayına geç bölümünde Yayın hedefi SRT olarak ayarlı, sunucu 203.0.113.5:9000, yayın kimliği ve parola noktalarla gösterilir, gecikme 200 ms](https://docs.uavmatrix.com/tr/img/mavcraft/settings/golive-srt.webp)

1. **Yayın hedefi** seçeneğini **SRT** olarak ayarlayın.
2. **Sunucu** alanına alıcının ana makine adını ve bağlantı noktasını yazın, örneğin `203.0.113.5:9000`.
3. Size verildiyse **Yayın kimliği** ve **Parola** alanlarını doldurun. Parola 10 ila 79 karakter uzunluğundadır ve yayını şifreler.
4. **Gecikme** değerini ayarlayın. Alıcıya olan gidiş-dönüş süresinin yaklaşık dört katını kullanın; ağ zayıfsa bu değeri artırın. İyi bir başlangıç 200 ms'dir.
5. **Yayına geç** seçeneğine tıklayın.

**Sunucu** alanına tüm bir SRT adresini de yapıştırabilirsiniz. MavCraft diğer alanları bu adresten doldurur:

```text
srt://203.0.113.5:9000?streamid=drone1&passphrase=your-passphrase&latency=200
```

Kendi ağınızdaki [MediaMTX](https://mediamtx.org/) ile test etmek için sunucuyu `192.168.1.10:8890`, yayın kimliğini `publish:drone` olarak kullanın. İzlemek için bir tarayıcıda `http://192.168.1.10:8888/drone` adresini açın.

## Görüntü kalitesi

| İnternet bağlantınız | Boyut | Kare hızı | Bit hızı |
| --- | --- | --- | --- |
| Zayıf 4G, yükleme yaklaşık 3 Mbit/s | 480p | 25 | 1500 kbit/s |
| Normal 4G veya 5G, yükleme 6 Mbit/s veya daha fazla | 720p | 30 | 4000 kbit/s (varsayılan) |
| Hızlı, yükleme 12 Mbit/s veya daha fazla | 1080p | 30 | 8000 kbit/s |

Bunlar iyi başlangıç değerleridir. Yükleme hızınız bit hızının yaklaşık bir buçuk katı olmalıdır, çünkü bağlantı hiçbir zaman sabit değildir. YouTube'un kendi [önerilen bit hızları](https://support.google.com/youtube/answer/2853702) listesi vardır.

- **Gönder:** **Video + HUD** cihazları videonun üzerine çizer. **Yalnızca HUD** cihazları kamera görüntüsü olmadan gönderir. **Yalnızca video**, kameranın kendi yayınını olduğu gibi iletir; bu neredeyse hiç işlemci gücü kullanmaz.
- **HUD:** Yayında **Tam** ya da **Asgari** cihazlar. Bu, kendi ekranınızı değiştirmez.
- **Ses:** Ana videonun sesini gönderir; kendi hoparlörleriniz kapalı olsa bile. Yayındayken değiştirebilirsiniz.

Yayında olduğunuz sürece diğer ayarlar kilitlidir. Değiştirmek için yayını durdurun.

## Çalışmazsa

| Mesaj | Ne yapmalı |
| --- | --- |
| **Video bekleniyor** | Ana video henüz oynamıyor. [Video › Kaynak](https://docs.uavmatrix.com/tr/mavcraft/settings/video/#source) bölümünden başlatın. |
| **Sunucu yayını reddetti. Yayın anahtarını kontrol edin** | Anahtarı yeniden kopyalayın. Bunun bu kanalın anahtarı olduğundan ve sıfırlanmadığından emin olun. |
| **Sunucu bağlantıyı sürekli kapatıyor** | Anahtar yanlış ya da bu kanal için canlı yayın henüz açık değil. |
| **Sunucunun adı bulunamadı** veya **Sunucuya ulaşılamıyor** | Sunucu adresini ve bu bilgisayarın internet bağlantısını kontrol edin. Bazı şirket ağları 1935 numaralı bağlantı noktasını (RTMP) engeller. Bir `rtmps://` adresi deneyin. |
| **İnternet bağlantısı yetişemiyor** | Önce **Bit hızını**, sonra **Boyutu** düşürün. |
| **Bu bilgisayar yayını yeterince hızlı çizemiyor** | **Boyutu** ya da **Kare hızını** düşürün veya **Yalnızca video** seçeneğini kullanın. |
| **Alıcı yanıt vermiyor** (SRT) | Adresi kontrol edin; alıcının çalıştığını ve o UDP bağlantı noktasını dinlediğini doğrulayın. |
| **Yanlış parola ya da yalnızca bir taraf parola kullanıyor** (SRT) | Her iki tarafa aynı parolayı yazın veya her iki tarafta da boş bırakın. |
| **Yeniden bağlanılıyor** | Bağlantı koptu. MavCraft kendi kendine denemeye devam eder. |

[Demo](https://docs.uavmatrix.com/tr/mavcraft/connections/#demo) yayını yaptığınızda HUD üzerinde **DEMO** yazar; böylece kimse bunu gerçek bir uçuş sanmaz.

Videonun bunun yerine kendi ağınızdaki bir programa gönderilmesi için bkz. [HUD çıkışı](https://docs.uavmatrix.com/tr/mavcraft/settings/hud-output/).

Source: https://docs.uavmatrix.com/tr/mavcraft/settings/go-live/
