# Uygulama, Günlükler ve Yardım

> MavCraft GCS temasını, dilini ve birimlerini değiştirin; eklentileri ve güncellemeleri denetleyin, uçuş günlüklerini bulup tekrar oynatın ve tanılamayı destek ekibine gönderin.

Bu çekmeceler **sol şeritte** yer alır. MavCraft'ın kendisiyle ilgilidirler, tek bir aracla değil.

## Görünüm

![Görünüm bölümü: tema Koyu ya da Açık, arayüz boyutu 80 ile 150 arasında, dil ve Başlangıç ekranı açık](https://docs.uavmatrix.com/tr/img/mavcraft/settings/app-appearance.webp)

- **Tema:** Koyu, ya da parlak gün ışığı için açık.
- **Arayüz boyutu:** Her şeyi daha büyük ya da daha küçük yapar. **Ctrl +**, **Ctrl −** ve **Ctrl 0** de aynısını yapar.
- **Dil:** MavCraft 36 dil destekler. Değişiklik hemen uygulanır.
- **Başlangıç ekranı:** Hiçbir drone bağlı değilken Uç görünümünde gösterilir; drone'larınızı ve son üzerinde çalıştığınız şeyleri içerir.

## Birimler

![Birimler bölümü: Metrik, Emperyal ve Havacılık sistemleri ile mesafe, irtifa, hız, tırmanma hızı ve sıcaklık için bir seçim](https://docs.uavmatrix.com/tr/img/mavcraft/settings/app-units.webp)

Bir **Sistem** seçin ya da her birimi kendiniz ayarlayın. **Havacılık**, irtifada fit, hızda knot ve fit/dakika, mesafede metre kullanır.

Birimler yalnızca gördüklerinizi değiştirir. Aracın üzerindeki parametreler kendi birimlerini korur.

## Eklentiler

![Eklentiler bölümü: Tüm eklentiler kapalı, Kapalı olarak ayarlı ve Eklentiler'i aç düğmesi](https://docs.uavmatrix.com/tr/img/mavcraft/settings/app-plugins.webp)

**Tüm eklentiler kapalı** tüm eklentileri aynı anda durdurur. Bir eklentinin sorun çıkarıp çıkarmadığını anlamak için kullanın. **Eklentiler'i aç**, kurabileceğiniz eklentilerin listesini gösterir. Bkz. [Eklentiler](https://docs.uavmatrix.com/tr/mavcraft/plugins/).

### Uçuran eklentiler için sınırlar

![Uçuran eklentiler için sınırlar bölümü: en yüksek irtifa 120 m, evden en uzak 500 m, en yüksek hız 15 m/s, en düşük batarya %25, en büyük eğim 60° ve en uzun görev 30 dakika](https://docs.uavmatrix.com/tr/img/mavcraft/settings/app-limits.webp)

Bir drone'u uçuran hiçbir eklenti bu sınırların dışına çıkamaz; bu, yapay zekâ ajanları için de geçerlidir. Ayrıca her drone ve her eklenti için uçmasına hiç izin verilip verilmeyeceğini siz seçersiniz. Bkz. [Ajan denetimi](https://docs.uavmatrix.com/tr/mavcraft/plugins/agent-control/).

## Güncellemeler

- **Güncellemeleri denetle**, uygulama başladığında ve birkaç saatte bir yeni bir sürüm arar. Siz seçmedikçe hiçbir şey indirilmez ya da kurulmaz.
- **Kanal:** **Kararlı** herkes içindir. **Beta** yeni özellikleri daha erken alır.
- **Şimdi denetle** hemen arar.

Bir araç silahlıyken hiçbir güncelleme kurulmaz.

## Dosyaları aç

MavCraft, çift tıkladığınızda telemetri günlüklerini (`.tlog`), uçuş günlüklerini (`.bin`, `.ulg`) ve görevleri (`.plan`, `.waypoints`) açar. Varsayılan uygulama yapmak için:

**Windows**

Bir günlüğe sağ tıklayın ve **Birlikte aç › Başka bir uygulama seç** seçeneğini seçin. MavCraft GCS'i seçin ve **Her zaman** kutusunu işaretleyin.

**macOS**

Finder'da bir günlüğü seçin ve **⌘I** tuşlarına basın. **Birlikte aç** altında MavCraft GCS'i seçin, ardından **Tümünü değiştir** seçeneğine tıklayın.

**Linux**

Bir günlüğe sağ tıklayın ve **Birlikte Aç** seçeneğini seçin. MavCraft GCS'i seçip varsayılan olarak ayarlayın. Bu, `.deb` ya da `.rpm` paketini gerektirir.

## Günlükler

**Günlükler** çekmecesi her uçuşu kaydeder ve tekrar oynatır.

### Kayıt

![Kayıt bölümü: telemetri günlüğü Her zaman, klasör, her uçuştan sonra günlüğü kaydet açık, eski günlükleri sil Asla ve CSV günlüğünü kaydet kapalı](https://docs.uavmatrix.com/tr/img/mavcraft/settings/logs-recording.webp)

- **Telemetri günlüğü:** **Her zaman**, bağlandığınız andan itibaren her şeyi kaydeder. **Yalnızca silahlıyken**, yalnızca aracın silahlı olduğu oturumları tutar.
- **Klasör:** Günlüklerin kaydedildiği yer. Klasör simgesi onu açar.
- **Her uçuştan sonra günlüğü kaydet:** Her uçuş için bir dosya oluşturur.
- **Eski günlükleri sil:** Bundan daha eski telemetri günlüklerini kaldırır. Araçtan indirilen günlükler korunur.
- **CSV günlüğünü kaydet:** Ayrıca bir elektronik tabloda açabileceğiniz bir dosya da yazar.
- **Yer imi ekle:** Günlükte bu anı işaretler. Uçuş sırasında **B** tuşuna basın.

### Operatör günlüğü

![Operatör günlüğü bölümü, henüz boş: komutlar, mod değişiklikleri, parametre yazmaları ve yer imleri burada görünür](https://docs.uavmatrix.com/tr/img/mavcraft/settings/logs-operator.webp)

Yaptıklarınızın bir listesi: komutlar, mod değişiklikleri, değiştirilen parametreler ve yer imleri; zamanı ve aracın yanıtıyla birlikte.

### Günlük dosyaları

![Günlükler bölümü, tekrar oynatmak için Günlük aç düğmesiyle](https://docs.uavmatrix.com/tr/img/mavcraft/settings/logs-files.webp)

Günlükleriniz, en yenisi en üstte. **Tekrar oynat** uçuşu harita ve HUD üzerinde yeniden oynatır. **Dışa aktar** bunu CSV, Google Earth için KML ya da GPX olarak kaydeder.

## Yardım

**Yardım** çekmecesinde sürüm numarası, bağlantılar ve klavye kısayolları bulunur; bir sorun olduğunda size yardımcı olur.

### Tanılama

![Tanılama bölümü: Tanılamayı indir, Tanılamayı kopyala, Sorunlar sayfasını aç, ayrıntılı günlük kapalı ve Göster düğmeli uygulama günlüğü](https://docs.uavmatrix.com/tr/img/mavcraft/settings/help-diagnostics.webp)

Bir şey çalışmıyorsa:

1. **Ayrıntılı günlük** seçeneğini açın.
2. Sorunu yeniden yaşatın.
3. **Tanılamayı indir** seçeneğine tıklayın ve dosyayı destek ekibine gönderin ya da GitHub'daki bir soruna ekleyin.

Anahtarlar, belirteçler ve parolalar dosyadan çıkarılır. Hiçbir şey kendiliğinden gönderilmez. Nerede uçtuğunuzu paylaşmak istiyorsanız yalnızca **En yeni uçuş günlüğünü ekle** kutusunu işaretleyin.

Source: https://docs.uavmatrix.com/tr/mavcraft/settings/app/
