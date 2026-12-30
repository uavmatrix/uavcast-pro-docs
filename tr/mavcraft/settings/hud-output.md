# HUD çıkışı

> MavCraft GCS'de HUD çıkışını kullanarak videoyu HUD ile birlikte RTSP veya RTP/UDP üzerinden paylaşın ya da kaydedin. OBS, VLC, ffplay ve QGroundControl için kopyala-yapıştır örnekleri.

**HUD çıkışı**, videoyu HUD ile birlikte bu bilgisayardaki ya da ağınızdaki başka programlara gönderir ve kaydedebilir. YouTube ya da internetteki başka bir hizmete yayın yapmak için bunun yerine [Yayına geç](https://docs.uavmatrix.com/tr/mavcraft/settings/go-live/) bölümünü kullanın.

Sağ kenardaki **Video** sekmesini açın ve **HUD çıkışı** bölümünü açın.

## Başlatın

![HUD çıkışı bölümü: Gönder Video + HUD, RTSP sunucusu açık, bağlantı noktası 8554, İzleyebilecek kişi Bu bilgisayar, kopyalama düğmeli rtsp://127.0.0.1:8554/hud bağlantısı, RTP/UDP kapalı, Kayıt kapalı, boyut, kare hızı, bit hızı, HUD stili ve HUD çıkışını başlat düğmesi](https://docs.uavmatrix.com/tr/img/mavcraft/settings/video-hud-out.webp)

1. **Gönder** seçeneğinde ne gönderileceğini seçin: **Video + HUD**, **Yalnızca HUD** ya da **Yalnızca video**.

2. Bir ya da daha fazla çıkış yolunu açın:

   - **RTSP sunucusu:** Diğer programlar bir bağlantı açar. En kolay yol budur.
   - **RTP/UDP:** MavCraft videoyu tek bir adrese ve bağlantı noktasına gönderir.
   - **Kayıt:** Videos klasörünüze bir dosya kaydeder.

3. **HUD çıkışını başlat** seçeneğine tıklayın.

4. Yanındaki düğmeyle bağlantıyı kopyalayın ve diğer programa yapıştırın.

> **Kimler izleyebilir**
>
> **Bu bilgisayar** bağlantıyı yalnızca bu bilgisayardaki programlara özel tutar. **Diğer bilgisayarlar** ise bu bilgisayarın ağ adreslerini içeren bağlantıları da gösterir. Yayının bir parolası yoktur; bu nedenle bu bilgisayara erişebilen herkes izleyebilir.

## Başka bir programda açın

**OBS Studio**

1. **Kaynaklar** bölümünde **+** seçeneğine tıklayın ve **Medya Kaynağı** seçeneğini seçin.
2. **Yerel dosya** seçeneğinin işaretini kaldırın.
3. Bağlantıyı **Giriş** alanına yapıştırın.

```text
rtsp://127.0.0.1:8554/hud
```

**VLC**

**Ortam › Ağ akışı aç** seçeneğini seçin ve bağlantıyı yapıştırın. Ya da kısa bir gecikmeyle VLC'yi bir terminalden başlatın:

```bash
vlc --network-caching=200 rtsp://127.0.0.1:8554/hud
```

**ffplay**

```bash
ffplay -fflags nobuffer -flags low_delay -rtsp_transport tcp rtsp://127.0.0.1:8554/hud
```

**QGroundControl**

MavCraft'ta **RTP/UDP** seçeneğini açın ve **Hedef** değerini diğer bilgisayarın adresi ile 5600 bağlantı noktası olarak ayarlayın, örneğin `192.168.1.30:5600`. QGroundControl'de **Application Settings › Video** bölümünü açın, **Source** değerini **UDP h.264 Video Stream** olarak ayarlayın ve 5600 bağlantı noktasını kullanın.

Diğer bilgisayarda `127.0.0.1` yerine, **Diğer bilgisayarlar** seçiliyken çıkışı başlattıktan sonra MavCraft'ın gösterdiği adresi yazın.

## RTP/UDP ayrıntıları

Yayın, yük türü 96 ile RTP üzerinden H.264 biçimindedir. VLC bu yayını yalnızca adresinden açamaz. MavCraft gönderirken **VLC için SDP'yi kopyala** seçeneğine tıklayın, metni `hud.sdp` olarak kaydedin ve bu dosyayı VLC'de açın.

Alıcı taraf için GStreamer örneği:

```bash
gst-launch-1.0 udpsrc port=5700 caps="application/x-rtp,media=video,encoding-name=H264,payload=96" ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

## Bilmeniz iyi olacaklar

- **Yalnızca video**, kamera yayınını yeniden kodlamadan iletir. Ana görünümde bir RTSP ya da RTP/UDP yayını olmasını gerektirir.
- HUD çıkışı ve [Yayına geç](https://docs.uavmatrix.com/tr/mavcraft/settings/go-live/) aynı anda çalışabilir.
- Ana videodaki bir **ÇIKIŞ** rozeti, çıkışın açık olduğunu gösterir.
- Kayıtlar, [Video › Yerel video depolama](https://docs.uavmatrix.com/tr/mavcraft/settings/video/#storage) bölümündeki biçimi ve boyut sınırını kullanır.

Source: https://docs.uavmatrix.com/tr/mavcraft/settings/hud-output/
