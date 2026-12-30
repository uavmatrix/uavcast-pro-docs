# Simülatör

> MavCraft GCS'ten kendi bilgisayarınızda gerçek ArduPilot veya PX4 otopilotunu bir simüle edilmiş kopter, uçak, VTOL, kara aracı veya denizaltı ile başlatın; uçmadan önce görevleri test edin.

**Simülatör** çekmecesi, bilgisayarınızda simüle edilmiş bir aracla gerçek ArduPilot ya da PX4 kodunu çalıştırır. Öğrenmek için ve uçmadan önce bir görevi ya da bir güvenlik ayarını test etmek için kullanın.

Hiçbir araç bağlı değilken üst çubuktaki **Simülatör**'e tıklayın ya da Uç haritasına sağ tıklayıp **Burada simüle et**'i seçin.

## Simüle edilmiş bir araç başlatma

![Simülatör çekmecesi: ev konumu, ArduPilot ya da PX4, araç türleri, model, yazılım, yön, simülasyon hızı, araç sayısı ve Başlat ve bağlan düğmesi](https://docs.uavmatrix.com/tr/img/mavcraft/settings/sim-drawer.webp)

1. **Ev:** harita üzerindeki turuncu iğneyi aracın başlayacağı yere sürükleyin.
2. **ArduPilot** ya da **PX4**, aracın türünü ve **Model**'i seçin.
3. **Yazılım** sürümünü seçin. Genellikle **Kararlı** olanı tercih edilir.
4. **Başlat ve bağlan**'a tıklayın.

Simülatör ilk seferinde indirilir; birkaç MB. Sonrasında çevrimdışı çalışır. Araç artık gerçek bir araç gibi davranır: kilidini açın, modunu değiştirin, bir görev yükleyin.

- **Simülasyon hızı** zamanı hızlandırır; örneğin uzun bir görevi test etmek için.
- **Araçlar** bir sürü başlatır. Her aracın kendi kimliği olur ve 5 m aralıklıdır.
- **Parametreleri sil**, son kullanılan ayarlar yerine varsayılan ayarlardan başlatır.
- **Çalışıyor** araçları listeler; **Yeniden başlat** ve **Durdur** ile.

Bir planı test etmek için [Plan](https://docs.uavmatrix.com/tr/mavcraft/plan/) sayfasını açın ve **Simülatörde uç**'u seçin. Plan sizin için yüklenir.

> **Windows ve PX4**
>
> Windows'ta PX4, WSL içinde çalışır. WSL'niz yoksa, PowerShell'i yönetici olarak bir kez çalıştırın ve Windows'u yeniden başlatın:
>
> ```powershell
> wsl --install
> ```

## Gelişmiş

![Gelişmiş bölümü: ek komut satırı için bir alan, örnek olarak --rate 400 ve Kendi SITL derlememi kullan](https://docs.uavmatrix.com/tr/img/mavcraft/settings/sim-advanced.webp)

- **Ek komut satırı:** simülatöre iletilen seçenekler. PX4 için parametreleri `NAME=VALUE` biçiminde yazın.
- **Kendi SITL derlememi kullan:** kendi derlediğiniz bir programı çalıştırır. macOS'te ya da değiştirdiğiniz bir yazılım için buna ihtiyacınız vardır.

```bash
git clone --recurse-submodules https://github.com/ArduPilot/ardupilot
cd ardupilot
./waf configure --board sitl
./waf copter
# sonra build/sitl/bin/arducopter dosyasını seçin
```

Kurulum gerektirmeyen hızlı bir bakış için bunun yerine [demoyu](https://docs.uavmatrix.com/tr/mavcraft/connections/#demo) kullanın.

Source: https://docs.uavmatrix.com/tr/mavcraft/simulator/
