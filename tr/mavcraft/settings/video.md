# Video

> MavCraft GCS'de drone videosunu ayarlayın: bir kamera bulun ya da bir RTSP, UDP veya MJPEG adresi yazın, HUD'u videonun üzerine koyun, kod çözücüyü seçin ve diske kaydedin.

Sağ kenardaki **Video** sekmesi, videonun nereden geldiğini ve nasıl gösterildiğini ve kaydedildiğini ayarlar. Videoyu izleyicilere göndermek için bkz. [Yayına geç](https://docs.uavmatrix.com/tr/mavcraft/settings/go-live/) ve [HUD çıkışı](https://docs.uavmatrix.com/tr/mavcraft/settings/hud-output/).

## Kaynak

![Kaynak bölümü: udp://0.0.0.0:5600 yazılı bir adres alanı, Göster ve Durdur düğmeleri ve Durum: Video kapalı](https://docs.uavmatrix.com/tr/img/mavcraft/settings/video-source.webp)

Yayınınızın adresini yazın ya da yapıştırın ve **Göster** seçeneğine tıklayın. **Durum**, neler olduğunu size söyler.

Adresi bilmiyorsanız bir sonraki bölümdeki **Video kaynaklarını bul** seçeneğini kullanın.

```text
udp://0.0.0.0:5600                        H.264 veya H.265, RTP üzerinden bu bilgisayarın 5600 numaralı bağlantı noktasına gönderilir
udp://239.255.0.1:5600                    aynısı, bir çoklu yayın grubundan
rtsp://192.168.1.20:8554/main             bir RTSP kamerası ya da sunucusu
rtsp://user:password@192.168.1.20/stream  girişi olan bir RTSP kamerası
http://192.168.1.20:8080/video            bir web sayfasında MJPEG
```

UAVcast-Pro yüklü bir drone [doğrudan bağlantıyla](https://docs.uavmatrix.com/tr/mavcraft/connections/#connect-to-a-uavcast-drone-4g5g) çalışıyorsa adrese gerek yoktur. Videosu kendiliğinden başlar.

## Kaynaklar

![Kaynaklar bölümü: Henüz video kaynağı bulunamadı, Video kaynaklarını bul düğmesi, USB yakalama cihazları düğmesi ve Videoyu otomatik başlat açık](https://docs.uavmatrix.com/tr/img/mavcraft/settings/video-sources.webp)

- **Video kaynaklarını bul** ağdaki yayınları arar ve listeler. Birine tıklayarak gösterin ya da başka bir yayın olarak ekleyin.
- **USB yakalama cihazları**, bu bilgisayardaki web kameralarını ve HDMI yakalama çubuklarını listeler; örneğin analog ya da dijital gözlük alıcısı.
- **Videoyu otomatik başlat**, bulduğu ilk yayını gösterir: UDP 5600 ila 5602 üzerinde, araçtaki RTSP üzerinden ya da aracın kamerasının duyurduğu yayın.

## Görüntü

![Görüntü bölümü: HUD katmanı Tam, Etkin aracı takip et açık, Aynı anda en fazla akış 6, Ana görünüm Harita, En-boy oranı Otomatik ve video ses düzeyi](https://docs.uavmatrix.com/tr/img/mavcraft/settings/video-display.webp)

- **HUD katmanı:** Videonun üzerindeki cihazlar. **Tam**, **Asgari** ya da **Kapalı** seçin.
- **Etkin aracı takip et:** Başka bir araca geçtiğinizde video, o aracın kamerasına geçer.
- **Aynı anda en fazla akış:** Aynı anda kaç video kartının oynayabileceği. Yavaş bir bilgisayarda bu sayıyı düşürün.
- **Ana görünüm:** Haritanın mı yoksa videonun mu pencereyi kaplayacağı. Küçük olanı çift tıklayarak yerlerini değiştirin.
- **En-boy oranı:** Görüntü gerilmiş görünmüyorsa **Otomatik** olarak bırakın.
- **Video ses düzeyi:** Tek bir videonun sesini, o videodaki hoparlör düğmesiyle açın.

## Kod çözme

![Kod çözme bölümü: Video çözücü Otomatik, Düşük gecikme modu açık](https://docs.uavmatrix.com/tr/img/mavcraft/settings/video-decoding.webp)

- **Video çözücü:** **Otomatik**, uygun olduğunda grafik kartını, değilse yazılımı kullanır. Yalnızca görüntü bozuksa ya da donuyorsa başka birini seçin.
- **Düşük gecikme modu:** En kısa gecikme için geç kalan kareleri atlar. Yalnızca izliyor ya da kaydediyorsanız, biraz daha fazla gecikmeyle daha akıcı bir görüntü için bunu kapatın.

## Yerel video depolama

![Yerel video depolama bölümü: Kayıt dosya biçimi MP4, Kaydedilmiş kayıtları otomatik sil kapalı ve Maks. depolama kullanımı 20 GB](https://docs.uavmatrix.com/tr/img/mavcraft/settings/video-storage.webp)

- **Kayıt dosya biçimi:** MP4 her yerde oynar ve uçuş günlükleriyle birlikte tekrar oynatılabilir. MKV, uygulama ya da bilgisayar bir kaydın ortasında durursa kaydedilenleri korur. H.265 yayınları her zaman MKV olarak kaydedilir.
- **Kaydedilmiş kayıtları otomatik sil:** Açıksa, klasör **Maks. depolama kullanımı** değerinden büyük olduğunda yeni bir kayıt en eski kayıtları siler.

Bir kaydı, videonun sağ tık menüsünden başlatın.

Video, siz başlatana kadar kapalıdır. [Demo](https://docs.uavmatrix.com/tr/mavcraft/connections/#demo) simüle edilmiş bir kamera gösterir.

Source: https://docs.uavmatrix.com/tr/mavcraft/settings/video/
