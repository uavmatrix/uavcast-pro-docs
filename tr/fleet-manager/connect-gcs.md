# Yer kontrol istasyonunu bağlayın

> Eşleştirmeden sonra Fleet Manager drone'unuzu VPN olmadan ve kurulum gerektirmeden gösterir. MavCraft ile drone'un doğrudan bağlantısı üzerinden, QGroundControl veya Mission Planner ile drone'un kendi VPN'i üzerinden uçurun.

Bir drone [eşleştirildikten](https://docs.uavmatrix.com/tr/fleet-manager/pair-uav/) sonra Fleet Manager onu zaten canlı haritada gösterir, telemetrisini aktarır ve kontrol etmenizi sağlar — VPN yok, kurulum yok. Bu bağlantı drone'un kendi şifreli bağlantısı üzerinden çalışır; bu yüzden çoğu ekip için **burada yapılacak başka bir şey yoktur**: Fleet Manager tarayıcıdaki yer kontrol istasyonunuzdur.

Bu sayfanın geri kalanına yalnızca drone'u kendi bilgisayarınızdaki ayrı yer kontrol yazılımından da uçurmak istiyorsanız ihtiyacınız olur.

> **Fleet Manager VPN'i kullanımdan kaldırıldı**
>
> Fleet Manager artık kuruluşunuz için özel bir VPN çalıştırmıyor. Drone'lar kendi şifreli bağlantılarıyla Fleet Manager'a ulaşır; bir yer kontrol istasyonu ise aşağıda anlatıldığı gibi drone'un doğrudan bağlantısı veya drone'un kendi VPN'i üzerinden bağlanır. UAVcast-Pro'da kurduğunuz drone'un kendi Tailscale veya ZeroTier ağı çalışmaya devam eder.

## MavCraft ile uçun

[MavCraft](https://docs.uavmatrix.com/tr/mavcraft/), UAVmatrix'in Windows, macOS ve Linux için yer kontrol uygulamasıdır. Drone'a doğrudan **doğrudan bağlantı (direct link)** üzerinden bağlanır — VPN yok, port yönlendirme yok, router'da açılacak bir şey yok.

1. **Drone'un Connect ID'sini kopyalayın.** Fleet Manager'da kenar çubuğundaki **Connect GCS** sayfasını açın. Drone'larınızın her biri, doğrudan bağlantısını tanımlayan kod olan bir **Connect ID** gösterir. Uçurmak istediğiniz drone'un Connect ID'sini kopyalayın.
2. **MavCraft'ta bağlantıyı ekleyin.** MavCraft'ta bir bağlantı ekleyin ve Connect ID'yi yapıştırın. (Fleet Manager'da bir drone'un **Open in MavCraft** kartını açmak Connect ID'yi sizin yerinize doldurur.)
3. **Yer kontrol istasyonunu drone üzerinde onaylayın.** UAVcast-Pro'yu açın, **Yer Kontrol İstasyonları** sayfasına gidin ve **Direct link** altında bekleyen yer kontrol istasyonu için **Allow** seçin. MavCraft'ın gösterdiği 6 haneli kodu onaylayın.

MavCraft artık video ve telemetriyi doğrudan bağlantı üzerinden alır. Her yer kontrol istasyonu drone bazında onaylanır; böylece hiçbir operatör başka bir operatörün drone'una ulaşamaz.

## QGroundControl veya Mission Planner ile uçun

QGroundControl ve Mission Planner, doğrudan bağlantı yerine özel bir ağ üzerinden drone'a ulaşır. Fleet Manager artık böyle bir ağ sağlamadığı için drone'un **kendi VPN'ini** kullanın:

1. **UAVcast-Pro'da bir VPN açın.** Drone'da UAVcast-Pro'yu açın ve **Sanal Özel Ağ** ayarlarında **Tailscale** veya **ZeroTier**'ı etkinleştirin. Bkz. [4G üzerinden VPN ile drone'unuza ulaşın](https://docs.uavmatrix.com/tr/uavcast-pro/connectivity/vpn/).

2. **Yer kontrol istasyonunu aynı ağa alın.** QGroundControl veya Mission Planner çalıştıran dizüstü bilgisayarı drone ile aynı Tailscale tailnet'ine veya ZeroTier ağına katın; böylece drone ile aynı özel ağ üzerinde olur.

3. **Yayınları oraya gönderin.** UAVcast-Pro'da **Yer Kontrol İstasyonları** sayfasını açın ve dizüstü bilgisayarın VPN adresini, telemetri ve video portlarıyla birlikte bir hedef olarak ekleyin. Bkz. [Yer kontrol istasyonlarına telemetri ve video gönderme](https://docs.uavmatrix.com/tr/uavcast-pro/ground-stations/).

4. **Yer kontrol yazılımını bağlayın.**

   - **QGroundControl:** UDP 14550 üzerindeki telemetri otomatik bağlanır. Video için **Application Settings → Video** bölümünü açın, **Source** değerini **UDP h.264 Video Stream** olarak ayarlayın ve UDP portunu UAVcast-Pro'da belirlediğiniz video portuna göre girin.
   - **Mission Planner:** bağlantı açılır listesinden **UDP** seçin, **Connect** seçin ve telemetri portunu girin.

Tek bir dizüstü bilgisayara birden fazla drone bağlamak ve port düzeni için bkz. [Birden çok yer kontrol istasyonuna yayın](https://docs.uavmatrix.com/tr/guides/multiple-ground-stations/).

Source: https://docs.uavmatrix.com/tr/fleet-manager/connect-gcs/
