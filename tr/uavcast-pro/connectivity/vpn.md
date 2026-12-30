# VPN

> Drone'unuzu ve yer kontrol istasyonunuzu kendi Tailscale veya ZeroTier ağınızla tek bir özel ağa alın; böylece telemetri ve video 4G/LTE üzerinden çalışır.

4G/LTE üzerinde drone'unuz, yer kontrol istasyonunuzun ulaşamayacağı bir adresi mobil operatörden alır. VPN bu sorunu çözer: drone ve yer kontrol istasyonu aynı özel ağa katılır ve nerede olurlarsa olsunlar, hangi ağı kullanırlarsa kullansınlar bu ağda sabit adresler alır. Kenar çubuğunda **Sanal Özel Ağ** bölümünü açın.

UAVcast-Pro drone'u kendi **Tailscale** tailnet'inize veya **ZeroTier** ağınıza katabilir. Zaten kullandığınızı veya ekibiniz için kurulumu en kolay olanı seçin.

![VPN etkin, Tailscale seçili ve VPN Bilgileri alanında Bağlı Değil yazan Sanal Özel Ağ sayfası](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/private-network.webp)

*Henüz giriş yapılmamış bir drone'da Tailscale seçiliyken Sanal Özel Ağ.*

> **Fleet Manager artık kendi VPN'ini çalıştırmıyor**
>
> Fleet Manager drone'larınızı canlı haritada gösterir ve onları her drone'un kendi şifreli bağlantısı üzerinden kontrol eder; kurulacak bir VPN yoktur. Bu sayfadaki VPN yalnızca telemetri ve videoyu QGroundControl veya Mission Planner gibi bir yer kontrol istasyonuna doğrudan göndermek içindir. Eşleştirilmiş bir drone'u bir yer kontrol istasyonundan uçurmak için bkz. [Yer kontrol istasyonunu Fleet Manager'a bağlayın](https://docs.uavmatrix.com/tr/fleet-manager/connect-gcs/).

## Hangisini kullanmalıyım?

|  | Tailscale | ZeroTier |
| --- | --- | --- |
| Hesap | Kendi Tailscale hesabınız | Kendi ZeroTier ağınız (kendi yönettiğiniz) |
| Drone'da kurulum | Tarayıcı bağlantısıyla giriş yapın veya bir kimlik doğrulama anahtarı kullanın | Bir ağ kimliği yapıştırın |
| Yer kontrol istasyonları | Tailnet'inize katılın | Ağınıza katılın |
| En uygun | Zaten Tailscale kullanan ekipler | Zaten ZeroTier kullanan ekipler |

Bu sayfa üzerinden bir drone aynı anda yalnızca bir VPN'e bağlı olabilir.

> **UAVnet kullanımdan kaldırılıyor**
>
> UAVmatrix'in barındırdığı ZeroTier denetleyicisi olan UAVnet (uavnet.uavmatrix.com) kullanımdan kaldırılıyor. Drone'larınız bir UAVnet ağı kullanıyorsa onları kendi Tailscale veya ZeroTier ağınıza taşıyın. Bu sayfadaki **UAVNet Denetleyicisini Aç** düğmesi UAVnet'i açar.

## Tailscale

UAVcast-Pro Tailscale'i kurar. Drone'un nasıl giriş yapacağını iki sekmeden birinde seçin.

**Web Girişi**

1. **VPN'i Etkinleştir** seçeneğini **Evet** olarak ayarlayın ve **Hizmetler** bölümünde **Tailscale** seçin.
2. **Web Login** sekmesinde **Giriş URL'si Oluştur**, ardından **Bu cihazı doğrula** seçeneğini seçin.
3. Açılan yeni sekmede Tailscale'e giriş yapın ve cihazı onaylayın.
4. UAVcast-Pro'ya dönün. Durum **Bağlı** olarak değişir ve **IPv4 Adresi**, **Sunucu Adı** ve **Tailnet** değerlerini gösterir.

**Doğrulama Anahtarı**

1. [Tailscale yönetici konsolunda](https://login.tailscale.com/admin/settings/keys) bir kimlik doğrulama anahtarı oluşturun. Anahtarı önceden onaylı yapın; birden fazla drone kuracaksanız yeniden kullanılabilir yapın.
2. UAVcast-Pro'da **Tailscale** seçin, **Doğrulama Anahtarı** bölümünü açın, anahtarı (`tskey-auth-…`) yapıştırın ve isterseniz **Sunucu Adı (İsteğe Bağlı)** alanını ayarlayın.
3. **Doğrulama Anahtarı ile Bağlan** seçeneğini seçin.

Tarayıcınızın yanınızda olmadığı drone'lar için veya birçok drone'u aynı şekilde kurmak için bunu kullanın.

Yer kontrol istasyonuna Tailscale'i kurun, aynı tailnet'e giriş yapın ve Yer Kontrol İstasyonları sayfasında hedef olarak onun Tailscale IP adresini (`100.x.y.z`) kullanın.

Bağlıyken **Arayüz Kapalı** Tailscale arayüzünü oturumu kapatmadan kapatır, **Arayüz Açık** onu yeniden açar, **Çıkış Yap** ise cihazı tailnet'ten çıkarır.

## ZeroTier

Kendi ZeroTier ağınızı çalıştırıyorsanız, örneğin ZeroTier Central üzerinde veya kendi denetleyicinizde, bunu kullanın.

### Drone'un ağa katılması

1. UAVcast-Pro'da **Sanal Özel Ağ** bölümüne gidin.
2. **VPN'i Etkinleştir** seçeneğini **Evet** olarak ayarlayın.
3. **Hizmetler** bölümünde **ZeroTier** seçin.
4. 16 karakterlik ağ kimliğinizi **Ağ Kimliği** alanına yapıştırın ve **Ağa Katıl** seçeneğini seçin.
5. Ağ özelse drone'u ZeroTier denetleyicinizde yetkilendirin. Bundan sonra **ZeroTier Ağı** paneli **Bağlı** durumunu ve **Cihaz IP** değerini gösterir.

**ACCESS_DENIED**, üyenin henüz yetkilendirilmediği anlamına gelir.

### Yer kontrol istasyonunun ağa katılması

1. Yer kontrol istasyonu bilgisayarına [ZeroTier One](https://www.zerotier.com/download/) kurun.
2. Aynı ağ kimliğine katılın: Windows ve macOS'te ZeroTier tepsi veya menü çubuğu simgesinden (**Join New Network**); Linux'ta `sudo zerotier-cli join <network-id>` komutuyla.
3. Denetleyicinizde yetkilendirin ve aldığı IP adresini not edin.

[Yer Kontrol İstasyonları](https://docs.uavmatrix.com/tr/uavcast-pro/ground-stations/) sayfasında **Hedef IP veya Sunucu** alanını yer kontrol istasyonunun **ZeroTier** IP adresine ayarlayın. Telemetri ve video artık VPN üzerinden gider.

> **Wi-Fi ve 4G arasında geçiş**
>
> ZeroTier ve Tailscale, mevcut en iyi ağı izler. Sahada Wi-Fi ile başlayabilirsiniz; Wi-Fi menzil dışına çıktığında bağlantı, hiçbir adres değişmeden modeme geçer.

## Ayar başvurusu

| Ayar | Varsayılan | Değerler | Notlar |
| --- | --- | --- | --- |
| **VPN'i Etkinleştir** | **Hayır** | **Evet**, **Hayır** |  |
| **Hizmetler** | **ZeroTier** | **ZeroTier**, **Tailscale** | VPN etkinleştirilene kadar devre dışıdır. |
| **Ağ Kimliği** (ZeroTier) | boş | 16 karakterlik ZeroTier ağ kimliği | Kendi ZeroTier denetleyicinizden alınır. |
| **Doğrulama Anahtarı** (Tailscale) | boş | `tskey-auth-…` |  |
| **Sunucu Adı (İsteğe Bağlı)** (Tailscale) | sistem ana bilgisayar adı | metin | Tailscale yönetici konsolunda gösterilen ad. |

## Sorun giderme

| Belirti | Kontrol edin |
| --- | --- |
| ZeroTier **ACCESS_DENIED** gösteriyor | Üyeyi ZeroTier denetleyicinizde yetkilendirin. |
| Bağlı, ancak yer kontrol istasyonunda telemetri yok | Hedef hâlâ LAN IP adresini kullanıyor. Yer kontrol istasyonunun VPN IP adresini kullanın ve güvenlik duvarında UDP 14550 ve 5600 portlarına izin verin. |
| *No VPN Information Available* | VPN devre dışı veya servis çalışmıyor. **VPN'i Etkinleştir** ayarını ve **İşlem Kayıtları** bölümünü kontrol edin. |
| Tailscale web girişi *No Authentication URL* gösteriyor | Bunun yerine **Doğrulama Anahtarı** sekmesini kullanın. |

Arayüzler, [Ağlar](https://docs.uavmatrix.com/tr/uavcast-pro/connectivity/networks/) sayfasında `zt…` (ZeroTier) veya `tailscale0` olarak görünür ve **VPN** olarak işaretlenir.

Hâlâ sorun mu yaşıyorsunuz? Bkz. [VPN bağlı ancak drone'a ulaşılamıyor](https://docs.uavmatrix.com/tr/troubleshooting/vpn-cant-reach-drone/).

Source: https://docs.uavmatrix.com/tr/uavcast-pro/connectivity/vpn/
