# Ağ kameraları (IP)

> SIYI, ViewPro, Hikvision, Dahua veya Axis gibi bir RTSP IP kamera ya da gimbal'i UAVcast-Pro'ya ekleyin ve H.264 veya H.265 videosunu yeniden kodlamadan yer kontrol istasyonlarınıza gönderin.

Ağ kamerası, videosunu RTSP üzerinden Ethernet ile gönderen bir IP kamera veya gimbal'dir: SIYI ve ViewPro gimbal'leri, termal kameralar ve Hikvision, Dahua, Axis gibi üreticilerin güvenlik kameraları. UAVcast-Pro bu videoyu alır ve diğer kameralar gibi iletir: yer kontrol istasyonu listenize, doğrudan bağlantıya, canlı önizlemeye ve kaydediciye. Tek başına, [RC geçişi ve çift akış](https://docs.uavmatrix.com/tr/uavcast-pro/camera/multi-camera/) ile birlikte ve bir USB veya CSI kameranın yanında çalışır.

H.264 ve H.265 video olduğu gibi iletilir. Drone videoyu çözmez ve yeniden kodlamaz; bu yüzden neredeyse hiç gecikme eklemez ve CPU yükü de neredeyse olmaz.

Ağ kameraları, UAVcast-Pro'nun v6.6.7 veya daha yeni bir sürümünü gerektirir.

## Kamerayı bağlama

Kamerayı drone'un Ethernet portuna ya da drone'un da bağlı olduğu bir switch'e takın. Drone ile kameranın adresleri aynı aralıkta olmalı. Sabit adresi olan bir kamera, örneğin `192.168.144.25` adresindeki bir SIYI gimbal, drone'un Ethernet portuna bu aralıkta bir adres gerektirir, örneğin `192.168.144.20`.

NetworkManager kullanan bir kartta (Raspberry Pi OS ve çoğu diğer sistem), bunu SSH ile bir kez ayarlayın:

```bash
nmcli -t -f NAME,DEVICE connection show
sudo nmcli connection modify "Wired connection 1" ipv4.method manual ipv4.addresses 192.168.144.20/24 ipv4.gateway ""
sudo nmcli connection up "Wired connection 1"
```

İlk komut bağlantı adlarını listeler. Diğer iki komutta, `eth0` veya `end0`'a karşılık gelen adı kullanın.

> **Yalnızca kamera için kullanılan bir Ethernet portu için**
>
> Bu komutlar Ethernet portuna ağ geçidi olmayan sabit bir adres verir. Drone'a ya da internete bugün bu port üzerinden bağlanıyorsanız, o bağlantıyı kaybedersiniz. İnternet için 4G modem veya Wi-Fi kullanıyorsanız başka bir şey değişmez.

Drone'un kameraya ulaştığını `ping 192.168.144.25` komutuyla kontrol edin.

## Kamerayı ekleme

1. **Kamera → Kamera ayarları** sayfasına gidin.
2. **CAM 1** yuvasına tıklayın, ikinci kamera için **Kamera Ekle** seçeneğini seçin ve **Ağ kamerası (RTSP)…** seçeneğini seçin.
3. **Kamera modeli** altından kameranızı seçin. Bu, **Kamera adresi** alanını doldurur. IP kamera için `CAMERA-IP` yerine kameranın IP adresini yazın. Kameranız listede yoksa, kılavuzundaki RTSP adresini yazın.
4. Kamera oturum açma istiyorsa **Kullanıcı adı** ve **Parola** alanlarını doldurun.
5. **Bağlantıyı test et** seçeneğini seçin. Birkaç saniye sonra biçimi, boyutu ve kare hızıyla birlikte **Kamera yanıt veriyor** mesajını görürsünüz; ya da neyin yanlış olduğunu ve neyi kontrol etmeniz gerektiğini görürsünüz.
6. **Kamera ekle** seçeneğini seçin.

![Kameranın adresi, kullanıcı adı, kayıtlı bir parola ve H.264, 1280×720 ve 30 fps gösteren başarılı bağlantı testi içeren ağ kamerası penceresi](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--network-dialog.webp)

*Başarılı test, kameranın ne gönderdiğini gösterir. Bu kameranın H.264 videosu olduğu gibi iletilir.*

Akış kendiliğinden başlar. Her ağ kamerasının, kamera yuvalarının altında kendi satırı vardır; adresi, durumu ve ne gönderdiği görünür. **Düzenle** ayarları yeniden açar.

![Gimbal ve Thermal adlı, ikisi de Canlı olan iki ağ kamerası; adresleri, biçimleri, boyutları ve kare hızları ile](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--network-status.webp)

*Çift akışta iki ağ kamerası. Yeşil nokta ve Canlı, kameranın gönderdiğini belirtir.*

### Kamera adresleri

**Kamera modeli**, bu adresleri bilir. Birçok kameranın tam boyutlu bir ana akışı ve daha küçük bir alt yayını vardır. 4G üzerinden alt yayın çoğu zaman daha iyi bir seçimdir.

| Kamera | Adres |
| --- | --- |
| SIYI A8 mini, ZR10 ve diğerleri | `rtsp://192.168.144.25:8554/main.264` |
| SIYI ZT6 | `rtsp://192.168.144.25:8554/video1` (termal), `/video2` (gündüz) |
| ViewPro (T serisi) | `rtsp://192.168.2.119:554` |
| ViewPro Z10N | `rtsp://192.168.1.160:554` |
| ViewPro Z5S, Z40K | `rtsp://192.168.1.100/stream0` |
| ViewPro Z-Fusion Pro | `rtsp://192.168.1.100:554/majorAV` |
| Hikvision | `rtsp://CAMERA-IP:554/Streaming/channels/101` (alt yayın: `102`) |
| Dahua, Amcrest | `rtsp://CAMERA-IP:554/cam/realmonitor?channel=1&subtype=0` (alt yayın: `subtype=1`) |
| Axis | `rtsp://CAMERA-IP:554/axis-media/media.amp` |
| Reolink | `rtsp://CAMERA-IP:554/Preview_01_main` (alt yayın: `Preview_01_sub`) |
| Uniview | `rtsp://CAMERA-IP:554/media/video1` |
| TP-Link Tapo | `rtsp://CAMERA-IP:554/stream1` |
| Bosch | `rtsp://CAMERA-IP:554/?inst=1` |
| Vivotek | `rtsp://CAMERA-IP:554/live.sdp` |
| Foscam | `rtsp://CAMERA-IP:554/videoMain` |

Bunlar üreticilerin varsayılan adresleridir. Ayarları değiştirilmiş ya da başka bir yazılım sürümü çalıştıran bir kamera farklı bir adres kullanabilir: adres, kameranın kılavuzunda veya kendi ayar sayfasında bulunur.

## Olduğu gibi iletme veya yeniden kodlama

**Video** altında, drone'un kamera videosuyla ne yapacağını seçersiniz:

| Seçenek | Ne olur | Ne zaman kullanılır |
| --- | --- | --- |
| **Olduğu gibi ilet** (varsayılan) | Video, kameranın gönderdiği haliyle yer kontrol istasyonlarına gider. En düşük gecikme ve neredeyse hiç CPU yükü. | Neredeyse her zaman. Boyutu, kare hızını ve bit hızını kameranın kendisinde ayarlayın. |
| **Drone'da yeniden kodla** | Drone videoyu çözer ve Kamera sayfasında seçtiğiniz **Çözünürlük**, **FPS Seç** ve **Bit hızı** ile H.264'e yeniden kodlar. Görüntüyü ters çevirebilir ya da döndürebilirsiniz. CPU kullanır ve biraz gecikme ekler. | Kameranın bit hızı bağlantınız için çok yüksekse ve kamerada düşüremiyorsanız ya da yer kontrol istasyonu H.265 oynatamıyorsa. |

Bir kamera olduğu gibi iletilirken, Kamera sayfasında **Çözünürlük**, **FPS Seç**, **Bit hızı** ve çevirme ile döndürme ayarları gizlenir, çünkü drone görüntüyü değiştirmez. **Drone'da yeniden kodla** seçtiğinizde bunlar geri gelir.

Video iki durumda her zaman yeniden kodlanır:

- Kamera MJPEG gönderir. Drone bunu H.264'e kodlar. Kamera H.264 ya da H.265 gönderebiliyorsa, CPU'dan tasarruf için kameradan bunu seçin.
- İki kamera ile [RC geçişi](https://docs.uavmatrix.com/tr/uavcast-pro/camera/multi-camera/). Geçiş için ortak bir görüntü gerekir. Çift akışta her kamera olduğu gibi iletilir.

### H.265 kameralar

H.265, H.265 olarak iletilir; bu yüzden alıcının bunu bekliyor olması gerekir:

- **MavCraft GCS**, H.264 ve H.265'i aynı portta oynatır. Bir şey değiştirmeniz gerekmez.
- **QGroundControl**: **Source** alanını **UDP h.264 Video Stream** yerine **UDP h.265 Video Stream** olarak ayarlayın. Bkz. [QGroundControl](https://docs.uavmatrix.com/tr/uavcast-pro/ground-stations/qgroundcontrol/).
- **Mission Planner**: HUD'a sağ tıklayın, **Video → Set GStreamer Source** seçin ve bu pipeline'ı girin. Bkz. [Mission Planner](https://docs.uavmatrix.com/tr/uavcast-pro/ground-stations/mission-planner/).

```text
udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H265, payload=96" ! rtpjitterbuffer ! rtph265depay ! avdec_h265 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink
```

Bazı tarayıcılar H.265 oynatamaz. Bu durumda canlı önizleme siyah kalır ve Kamera sayfası bunu belirtir. Yer kontrol istasyonlarınız yine de videoyu alır. H.265 kameranın kayıtları H.265 dosyalarıdır: tarayıcınız oynatamazsa VLC ile oynatın.

## Daha fazla ayar

| Ayar | Varsayılan | Değerler | Notlar |
| --- | --- | --- | --- |
| **Ad** | Boş | Serbest metin | Kamera yuvasında ve önizlemede görünür, örneğin *Gimbal*. |
| **Bağlantı** | **Otomatik (UDP, sonra TCP)** | Otomatik, **UDP (en düşük gecikme)**, **TCP (kayıp paket yok)** | Drone'un videoyu kameradan nasıl aldığı. Kamera ile drone arasında görüntü bozuluyorsa TCP seçin. |
| **Tampon** | **Yok (en düşük gecikme)** | Yok, 100 ms, 300 ms, 1000 ms | Takılan kamera görüntüsünü yumuşatır. Bu kadar gecikme ekler. |

## Kamera yanıt vermediğinde

Drone durmak yerine ağ kamerasını bekler. Açılışta, kamera yanıt verir vermez akışı başlatır; uçuş sırasında gönderimi durursa kendiliğinden yeniden bağlanır. Çift akışta ve RC geçişinde diğer kamera bu sırada yayın yapmaya devam eder. Kameranın satırı nedeni gösterir:

| Mesaj | Kontrol edilecekler |
| --- | --- |
| Kameranın adresi **yanıt vermiyor** | Kablo, kameranın gücü ve drone'un kamerayla aynı aralıkta bir adresi olması. Bkz. [Kamerayı bağlama](https://docs.uavmatrix.com/tr/uavcast-pro/camera/network-camera/#connect-the-camera). |
| **Kamera girişi reddetti** | Kullanıcı adı ve parola. |
| **Kamera yanıt veriyor, ama bu adreste video yok** | IP adresinden sonraki adres kısmı. Kamera modeline göre değişir. |
| **Kamera yanıt verdi, ama zamanında video gelmedi** | Yeniden deneyin. Sorun tekrarlarsa **Bağlantı** seçeneğini TCP yapın. |
| **Kamera, kullanılamayan bir video biçimi gönderiyor** | Kameranın kendi ayarlarından H.264 veya H.265'e alın. |
| **Kamera göndermeyi durdurdu** | Kablo ve kameranın gücü. |

## Parola

Kameranın parolası yalnızca drone'da saklanır. Asla tarayıcıya geri gönderilmez ve günlüklere yazılmaz; bu yüzden web arayüzünden sonradan okunamaz. Değiştirmek için **Düzenle** seçeneğini açın ve yenisini yazın. Boş alan kayıtlı parolayı korur, **Kaldır** ise parolayı siler.

## Sınırlamalar

- Ağ kamerasının sesi iletilmez. Ses için drone'a bir mikrofon ekleyin: bkz. [Ses](https://docs.uavmatrix.com/tr/uavcast-pro/camera/audio/).
- Kameralar otomatik bulunmaz. Adresi girersiniz ya da kamera modelini seçersiniz.
- Yalnızca RTSP kameralar. Başka bir şey gönderen kamera için [özel pipeline](https://docs.uavmatrix.com/tr/uavcast-pro/camera/custom-pipeline/) kullanın.

## İlgili

- [Kamera ayarları](https://docs.uavmatrix.com/tr/uavcast-pro/camera/)
- [İki kamera: RC geçişi ve çift akış](https://docs.uavmatrix.com/tr/uavcast-pro/camera/multi-camera/)
- [Kayıtlar ve uçuş incelemesi](https://docs.uavmatrix.com/tr/uavcast-pro/camera/recordings/)
- [Sorun giderme: yer kontrol istasyonunda video yok](https://docs.uavmatrix.com/tr/troubleshooting/no-video-in-gcs/)

Source: https://docs.uavmatrix.com/tr/uavcast-pro/camera/network-camera/
