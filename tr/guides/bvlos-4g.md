# 4G üzerinden görüş mesafesi ötesinde uçuş

> UAVcast-Pro, hücresel modem ve kendi Tailscale veya ZeroTier VPN'inizle drone'unuzu 4G/LTE üzerinden uçurun; telemetri ve canlı video QGroundControl veya Mission Planner'da görünür.

Bu kılavuz bir drone'u tezgâh başındaki hazırlıktan hücresel ağ üzerinden yapılan bir uçuşa kadar götürür: iki uçta da kapsama alanı olduğu sürece telemetri ve canlı video QGroundControl veya Mission Planner'da görüntülenir. 4G üzerinde drone'un dizüstü bilgisayarınızın erişebileceği bir adresi yoktur; bu nedenle drone ile dizüstü bilgisayar aynı VPN'e katılır — kendi Tailscale tailnet'iniz veya ZeroTier ağınız. Böylece iki tarafın da genel IP adresine veya port yönlendirmeye ihtiyacı olmaz.

[Fleet Manager](https://docs.uavmatrix.com/tr/fleet-manager/) drone'u VPN olmadan zaten gösterir ve kontrol eder; bu kılavuz, üstüne kendi yer kontrol istasyonunuzu da eklemek istediğinizde işinize yarar.

**Süre:** yaklaşık bir saat. **Gerekenler:**

- UAVcast-Pro [kurulu](https://docs.uavmatrix.com/tr/get-started/installation/) ve [lisansı etkinleştirilmiş](https://docs.uavmatrix.com/tr/get-started/license-activation/) bir eşlik eden bilgisayar (Raspberry Pi 4 veya 5 ya da başka bir [desteklenen kart](https://docs.uavmatrix.com/tr/reference/supported-hardware/)).
- Bir MAVLink uçuş kontrolcüsü (ArduPilot veya PX4), bir USB veri kablosu ya da TELEM bağlantısı.
- Bir USB 4G/LTE modem ve bir veri SIM kartı. Sorun yaşamamak için önce SIM PIN kodunu bir telefonda devre dışı bırakın.
- Video istiyorsanız bir kamera.
- QGroundControl veya Mission Planner yüklü bir dizüstü bilgisayar ve [Tailscale istemcisi](https://tailscale.com/download) veya ZeroTier.
- Kendi Tailscale tailnet'iniz veya ZeroTier ağınız; bu hesaba giriş yapabiliyor ve cihaz ekleyebiliyor olmanız gerekir.

> **Görüş mesafesi dışı uçuş kuralları**
>
> Görüş hattının dışında uçuş (BVLOS) çoğu ülkede yetki gerektirir. UAVcast-Pro size bağlantıyı sağlar; operasyonel onay, risk değerlendirmesi ve güvenlik önlemleri ise sizin sorumluluğunuzdadır.

## Bileşenler nasıl bir araya gelir

```text
Flight controller ──USB/UART── UAVcast-Pro ──4G──► internet ──► laptop
                                    │                               │
                                    └──── your VPN (Tailscale/ZeroTier) ────┘
                           telemetry and video to the laptop's VPN address
```

Drone, MAVLink ve H.264 videoyu dizüstü bilgisayarınızın VPN adresine gönderir. VPN, dizüstü bilgisayara 4G üzerinden, ikisi de aynı yerel ağdaymış gibi erişilebilir olmasını sağlar.

## 1. Uçuş kontrolcüsünü bağlayın

1. Uçuş kontrolcüsünü USB ile eşlik eden bilgisayara takın ya da bir TELEM portunu bağlayın (TX→RX, RX→TX, GND→GND) ve bu portta MAVLink'i etkinleştirin (ArduPilot'ta `SERIALx_PROTOCOL = 2`, PX4'te `MAV_x_CONFIG`).
2. UAVcast-Pro'da **Uçuş Kontrolcüsü → Bağlantı** bölümünü açın. **Link type** altında **USB** veya **UART / Serial** seçin; **Port** ve **Baud rate** alanlarını **Automatic** olarak bırakın.
3. **Bağlı** durumunu ve **Vehicle** alanında bir aracın göründüğünü bekleyin. Durum **No heartbeat** olarak kalırsa [MAVLink heartbeat yok](https://docs.uavmatrix.com/tr/troubleshooting/no-mavlink-heartbeat/) sayfasına bakın.

## 2. Modemi ayarlayın

1. Modemi takın ve **Modem** bölümünü açın.
2. **Hücresel Modem etkinleştirilsin mi?** ayarını **Evet** yapın ve **Modem tipi** seçin: USB ağ adaptörü gibi çalışan modemler için **HiLink** (örneğin Huawei E3372h), diğerleri için **Geleneksel (PPP)**.
3. Geleneksel bir modem için **Erişim Noktası Adı (İsteğe bağlı)** alanını boş bırakın. UAVcast-Pro SIM kartınız için APN'yi bulur ve hatırlar.
4. **Modem Bilgileri** altında bir **Operatör** ve bir IPv4 adresi görünene kadar bekleyin.
5. **Ağlar** bölümüne gidin ve **Modem Önceliği (Dış Mekan Modu)** seçeneğini seçin; böylece Wi-Fi olsa bile trafik modem üzerinden çıkar.

Ayrıntılar: [Hücresel modem](https://docs.uavmatrix.com/tr/uavcast-pro/connectivity/cellular-modem/). Modem bağlanıyor ama hiçbir şey yüklenmiyorsa: [Modem bağlı, internet yok](https://docs.uavmatrix.com/tr/troubleshooting/modem-no-internet/).

## 3. Drone'u bir VPN'e alın

1. UAVcast-Pro'da **VPN** ayarlarını açın ve **VPN'i Etkinleştir** seçeneğini **Evet** yapın.
2. **Tailscale** veya **ZeroTier** seçin ve drone'u giriş yaptırın: Tailscale için **Web Login → Giriş URL'si Oluştur** seçeneğini kullanın ya da bir **Doğrulama Anahtarı** girin; ZeroTier için **Ağ Kimliği** alanına ağ kimliğinizi yazın ve drone'u ZeroTier denetleyicinizde yetkilendirin.
3. **VPN Bilgileri** alanında **Bağlı** durumunu ve bir `100.x.y.z` (Tailscale) veya `10.x` (ZeroTier) adresinin göründüğünü bekleyin.

Ayrıntılar: [4G üzerinden VPN ile drone'unuza ulaşın](https://docs.uavmatrix.com/tr/uavcast-pro/connectivity/vpn/) ve [Tailscale ile uzaktan erişim](https://docs.uavmatrix.com/tr/guides/remote-access-tailscale/).

## 4. Dizüstü bilgisayarı aynı VPN'e alın

1. Dizüstü bilgisayara Tailscale veya ZeroTier istemcisini kurun ve drone ile aynı tailnet'e veya ağa katılın.
2. VPN adresini not edin: `tailscale ip` komutuyla (ya da Tailscale uygulamasından) veya ZeroTier bağdaştırıcısının adresi.
3. Test edin: dizüstü bilgisayardan `ping <drone VPN IP>` komutunu çalıştırın. Artık drone'un web arayüzünü `http://<drone VPN IP>/` adresinde açabilirsiniz.

## 5. Telemetri ve videoyu dizüstü bilgisayara gönderin

1. UAVcast-Pro'da **Yer Kontrol İstasyonları** bölümünü açın ve **Hedef Ekle** seçin.
2. **Hedef IP veya Sunucu** alanına Wi-Fi adresini değil, dizüstü bilgisayarın **VPN** adresini girin.
3. Telemetri ve video portlarını ayarlayın. Varsayılanlar `14550` ve `5600`'dür. **Telemetri** ve **Video** anahtarlarını açın.
4. Dizüstü bilgisayarda güvenlik duvarında bu portlar için gelen UDP trafiğine izin verin ([Video yok, kontrol 3](https://docs.uavmatrix.com/tr/troubleshooting/no-video-in-gcs/#check-3) bölümündeki komutlar).

## 6. Kamerayı başlatın

1. **Kamera → Kamera ayarları** bölümünü açın, **Kamera Etkinleştirilsin mi?** ayarını **Evet** yapın ve **Kamera Seç** alanında kamerayı seçin.
2. LTE için **Çözünürlük** 1280×720, **FPS Seç** 15–20 ve **Bit Hızı:** yaklaşık 1000–1500 kbps olacak şekilde başlayın.
3. Ayarlar değiştirdikçe kaydedilir. Kamera henüz çalışmıyorsa **Başlat** düğmesine basın.

## 7. Yer kontrol istasyonunu açın

- **QGroundControl** UDP 14550'ye kendiliğinden bağlanır. Video için, video ayarlarında **Source** değerini hedefin video portunda **UDP h.264 Video Stream** olarak ayarlayın.
- **Mission Planner**: **UDP** seçin, **Connect** düğmesine basın ve hedefin telemetri portunu girin. Video için, [Mission Planner](https://docs.uavmatrix.com/tr/uavcast-pro/ground-stations/mission-planner/) sayfasında anlatıldığı gibi GStreamer kaynağını ayarlayın.

## 8. Uçmadan önce 4G üzerinde test edin

1. Eşlik eden bilgisayarın Wi-Fi'sini kapatın veya drone'u Wi-Fi kapsama alanının dışına çıkarın; böylece tek yol modem olur.
2. Kontrol Paneli'ni kontrol edin: **Cellular** bağlı, **VPN** bağlı, **Ground station** *Sending*, **Video** çalışıyor.
3. Bağlantıyı yerde 10 dakika izleyin; mümkünse kalkış noktasında. Video donmalarına ve telemetri kesintilerine dikkat edin.
4. **Uçuş Kontrolcüsü → Bağlantı** bölümünde **YKİ Güvenli Mod Bilgisi** değerini kontrol edin. **Warning - Failsafe Disabled** görünüyorsa uçuş kontrolcüsünde GCS failsafe'i etkinleştirin (ArduPilot: Plane'de `FS_GCS_ENABL`, Copter'da `FS_GCS_ENABLE`; PX4: `NAV_DLL_ACT`) ve eylemini seçin; böylece bağlantı koptuğunda drone kendi kendine karar verir.

> **Her uçuşu kaydedin**
>
> **Kamera → Kayıtlar → Ayarlar** altında **Arm edildiğinde otomatik kaydet** seçeneğini açın. Böylece her uçuşun videosunu ve telemetri günlüğünü daha sonra incelemek üzere elde edersiniz: [Uçuşları kaydedin ve inceleyin](https://docs.uavmatrix.com/tr/guides/recording-flight-review/).

> **UAVnet kullanımdan kaldırılıyor**
>
> UAVmatrix'in barındırdığı ZeroTier denetleyicisi UAVnet kullanımdan kaldırılıyor. Drone'larınız bugün bir UAVnet ağı kullanıyorsa, bunları yukarıda anlatıldığı gibi kendi Tailscale veya ZeroTier ağınıza taşıyın.

## Sonraki adımlar

- [Birden çok yer kontrol istasyonuna akış](https://docs.uavmatrix.com/tr/guides/multiple-ground-stations/)
- [NTRIP caster'dan RTK düzeltmeleri ekleyin](https://docs.uavmatrix.com/tr/guides/rtk-ntrip-caster/)
- Birden fazla drone mu yönetiyorsunuz? [Fleet Manager ile bir filoyu sisteme alın](https://docs.uavmatrix.com/tr/guides/fleet-onboarding/)

Source: https://docs.uavmatrix.com/tr/guides/bvlos-4g/
