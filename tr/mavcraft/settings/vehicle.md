# Araç, Çıkışlar ve Uçuş öncesi

> MavCraft GCS'de kilidi açın, kalkış yapın, uçuş modunu değiştirin ve aracın sağlığını kontrol edin. Servo ve röleleri hareket ettirin, RC yardımcı işlevlerini çalıştırın ve uçuş öncesi kontrol listesini ayarlayın.

Sağ kenardaki bu üç sekme, karşınızdaki araçla ilgilidir.

## Eylemler

![Araç çekmecesinin Eylemler bölümü: Kilidi açmak için kaydırın, Kilidi aç ve 10 m kalk, Silahla ve görevi başlat, RTL, İniş, Kalkış irtifası 10 m ve Yer hızı ile Ayarla düğmesi](https://docs.uavmatrix.com/tr/img/mavcraft/settings/vehicle-actions.webp)

- **Kilidi açmak için kaydırın:** Tutamacı sonuna kadar sürükleyin. Kilitlemek için yeniden kaydırın.
- **Kilidi aç ve kalk:** Kilidi açar ve düğmelerin altında ayarladığınız **Kalkış irtifası** değerine kadar yükselir.
- **Silahla ve görevi başlat:** Araçtaki görevi uçurur.
- **RTL** aracı eve geri döndürür. **İniş** aracı bulunduğu yere indirir.
- **Yer hızı:** Uçuş sırasındaki hızı değiştirir.

> **tehlike**
>
> Kilidi açıldığında motorlar hemen çalışabilir. İnsanları pervanelerden uzak tutun ve tezgâh üstünde test ederken pervaneleri çıkarın.

## Uçuş modları

![Uçuş modları bölümü: her mod için bir düğme, örneğin Stabilize, Guided, Loiter ve RTL](https://docs.uavmatrix.com/tr/img/mavcraft/settings/vehicle-modes.webp)

Geçmek istediğiniz moda tıklayın. Liste, bu aracın sahip olduğu modları gösterir. Araç silahlıyken, pilotun kumandasını gerektiren bir moda geçmeden önce MavCraft sizden onay ister.

## Sağlık

![Sağlık bölümü: RC Tamam, EKF varyansı 0.10, titreşim, işlemci yükü ve bağlantı kalitesi; iyi değerler yeşil](https://docs.uavmatrix.com/tr/img/mavcraft/settings/vehicle-health.webp)

- **EKF varyansı:** Otopilotun konumundan ne kadar emin olduğu. Yeşil iyidir. ArduPilot 0.8 değerinde uyarır.
- **Titreşim:** Üç eksende, m/s² cinsinden. 30'un altında tutun.
- Uçuş kontrolcüsünün **işlemci yükü**.
- **Bağlantı:** Saniyedeki mesaj sayısı ve kaç tanesinin kaybolduğu.

## Kurulum ve kalibrasyon

![Kurulum ve kalibrasyon bölümü: her kurulum sayfası için düğmeler ve Aracı yeniden başlat](https://docs.uavmatrix.com/tr/img/mavcraft/settings/vehicle-setup.webp)

Her düğme **Kurulum** içindeki bir sayfayı açar; örneğin çerçeve, pusula, radyo ve motor testi. **Aracı yeniden başlat** uçuş kontrolcüsünü yeniden başlatır. Yalnızca araç kilitliyken çalışır.

## Çıkışlar

**Çıkışlar** sekmesi, bir tutucu, bir ışık ya da bir kamera tetikleyicisi için servoları elle hareket ettirir ve röleleri elle açıp kapatır.

> **uyarı**
>
> Motorları ya da kontrol yüzeylerini süren çıkışlar aracı hareket ettirebilir. MavCraft bunları **+4 motor çıkışı** düğmesine tıklayana kadar gizler ve araç silahlıyken ya da bunlara bir şey göndermeden önce sorar. Test etmeden önce pervaneleri çıkarın.

### Servo çıkışları

![Servo çıkışları bölümü: her çıkış için bir satır, Düşük, Orta, Yüksek ve Değiştir düğmeleri. Çıkış 9 Tutucu, çıkış 10 Işıklar olarak adlandırılmış](https://docs.uavmatrix.com/tr/img/mavcraft/settings/outputs-servos.webp)

- **Düşük**, **Orta** ve **Yüksek** o PWM değerini gönderir. **Değiştir**, şu an daha uzakta olan değere, yani Düşük ya da Yüksek'e geçer.
- **Çıkışa ad vermek** için kaleme tıklayın ve Düşük ile Yüksek değerlerini ayarlayın. Başlangıçta 1100 ve 1900 µs'dir ve bu araç için kaydedilir.
- ArduPilot yalnızca atanmamış, RC geçişi, tutucu ya da püskürtücü olan çıkışları hareket ettirmenize izin verir. Diğerleri **kullanımda** olarak işaretlenir.

### Röleler

![Röleler bölümü: Spot ışığı adlı bir röle ve Kapalı, Açık ve Değiştir düğmeleri](https://docs.uavmatrix.com/tr/img/mavcraft/settings/outputs-relays.webp)

Araçta ayarlı her röle için bir satır. Adlarını değiştirmek için kaleme tıklayın.

Listede röle yok mu? Bir rölenin işlevini ve pinini Params'ta ayarlayın, örneğin:

```text
RELAY1_FUNCTION  1
RELAY1_PIN       54
```

### Yardımcı işlevler

![Yardımcı işlevler bölümü: Kamera tetikleyici, Tutucu, Sınır etkinleştirme ve Röle2 Aç/Kapat satırları, her biri için Düşük, Orta ve Yüksek](https://docs.uavmatrix.com/tr/img/mavcraft/settings/outputs-aux.webp)

Verici üzerinde bir anahtar olmadan ArduPilot'un RC yardımcı işlevlerinden birini çalıştırır. Listeden bir işlev seçin, ardından anahtarı hareket ettirmiş gibi **Düşük**, **Orta** ya da **Yüksek** seçeneğine tıklayın. Yeni satır eklemek için **+** seçeneğine tıklayın. Satırlar bu araç için kaydedilir.

### PX4 çıkışları

![PX4 aracında Offboard eyleyicileri bölümü: Eyleyici 1, MAIN 5 üzerinde ve Eyleyici 2, MAIN 6 üzerinde; Düşük, Orta ve Yüksek ile](https://docs.uavmatrix.com/tr/img/mavcraft/settings/px4-actuators.webp)

PX4'te **Offboard Actuator Set 1** ile **6** arasında ayarlanmış çıkışları hareket ettirebilirsiniz. Bu işlevi önce **Kurulum › Eyleyiciler** altında ayarlayın. **Canlı çıkışlar**, her çıkıştaki değeri o anda gösterir.

## Uçuş öncesi

**Uçuş öncesi** sekmesi kontrol listenizi gösterir. Kopterler, uçaklar, VTOL'lar ve roverler için ayrı listeler vardır. MavCraft, bağlı araca uygun listeyi seçer. Üstteki sayaç, kaç maddenin geçtiğini gösterir.

### Otopilot kontrolleri

![Otopilot kontrolleri bölümü: Kilidi açılamıyor; kırmızı Pusula kalibre edilmedi ve bir Düzelt bağlantısı](https://docs.uavmatrix.com/tr/img/mavcraft/settings/preflight-autopilot.webp)

Otopilotun kilit açma hakkında kendi söyledikleri. Kilidi açılamıyorsa her neden burada listelenir ve **Düzelt**, sorunu çözebileceğiniz sayfayı açar.

### Otomatik kontroller

![Otomatik bölümü: GPS kilidi, uydular, batarya, EKF ve diğer kontroller; yeşil, sarı ya da kırmızı nokta, şimdiki değer ve sınır](https://docs.uavmatrix.com/tr/img/mavcraft/settings/preflight-automatic.webp)

MavCraft bunları aracın kendisinden okur. Yeşil geçti, kırmızı geçmedi, sarı ise henüz bilgi yok demektir. Sağdaki gri sayı sınırdır. Sınırları değiştirmek ya da kontrol eklemek veya kaldırmak için çekmecenin üstündeki kaleme tıklayın.

### Elle kontroller

![Elle bölümü: onay kutularından oluşan bir liste, örneğin Pervaneler sabit ve hasarsız, ve Batarya bağlı](https://docs.uavmatrix.com/tr/img/mavcraft/settings/preflight-manual.webp)

Yalnızca sizin görebileceğiniz şeyler. Aracın etrafında dolaşırken onay kutularını işaretleyin. İşaretler her uçuştan sonra temizlenir. Kendi maddelerinizi yazmak için kaleme tıklayın.

### Seçenekler

![Seçenekler bölümü: Kilit açarken uyar açık](https://docs.uavmatrix.com/tr/img/mavcraft/settings/preflight-options.webp)

Açık maddeleriniz varken kilidi açmak için kaydırdığınızda **Kilit açarken uyar** önce sorar. Hiçbir zaman kilidi açmayı engellemez.

Source: https://docs.uavmatrix.com/tr/mavcraft/settings/vehicle/
