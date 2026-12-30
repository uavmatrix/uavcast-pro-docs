# Güvenlik

> MavCraft GCS'de ArduPilot ya da PX4 aracınızın düşük batarya, kesilen radyo ya da yer istasyonu bağlantısında ne yapacağını ayarlayın; ayrıca dönüş irtifasını, iniş hızını ve coğrafi sınırı belirleyin.

Sağ kenardaki **Güvenlik** sekmesi, bir şey ters gittiğinde aracın kendi kendine ne yapacağını ayarlar. Bu ayarlar aracın üzerindeki parametrelerdir; bu yüzden MavCraft kapalıyken de çalışmaya devam ederler.

Bir değeri değiştirdiğinizde değer araca gönderilir. Yalnızca aracınızda bulunan bölümleri ve ayarları görürsünüz. Buradaki resimler bir ArduPilot kopterini gösterir. **Tüm parametreleri göster** seçeneği tam listeyi Params içinde açar.

> **Güvenmeden önce test edin**
>
> Bir değişiklikten sonra, pervaneler çıkarılmışken yerde kontrol edin ya da önce [simülatörde](https://docs.uavmatrix.com/tr/mavcraft/simulator/) uçurun.

## Batarya

![Batarya bölümü: düşük gerilim 14 V, eylem RTL; kritik gerilim 13.2 V, eylem İniş; düşük kapasite kapalı ve kapasite 5200 mAh](https://docs.uavmatrix.com/tr/img/mavcraft/settings/safety-battery.webp)

İki seviye vardır. **Düşük** seviye, eve dönmek için yeterli enerjiyi bırakmalıdır. **Kritik** seviye ise inmek için son fırsattır.

- **Düşük gerilim** ve **Düşük eylem:** genellikle **RTL**.
- **Kritik gerilim** ve **Kritik eylem:** genellikle **İniş**.
- **Düşük kapasite:** Kalan enerji bu kadar mAh'nin altına düşerse de düşük sayılır. 0, bunu kapatır.
- **Kapasite:** Bataryanın mAh cinsinden boyutu.

LiPo için yaygın bir başlangıç, hücre başına düşük seviye için 3.5 V ve kritik seviye için 3.3 V'tur. 4 hücre için bu, 14.0 V ve 13.2 V demektir. Bataryanızın veri sayfasını kontrol edin.

PX4'te seviyeler yüzde olarak girilir: **Düşük**, **Kritik** ve **Acil durum eşiği**.

## Radyo

![Radyo bölümü: Radyo eylemi RTL ve Radyo PWM 975 µs](https://docs.uavmatrix.com/tr/img/mavcraft/settings/safety-radio.webp)

Verici sinyali kaybolduğunda aracın ne yaptığı.

- **Radyo eylemi:** genellikle **RTL**.
- **Radyo PWM:** Gaz bu değerin altındayken sinyal kayıp sayılır. En düşük gaz konumunuzun en az 10 µs altına, ama alıcının vericiyi kaybettiğinde gönderdiği değerin üstüne ayarlayın.

PX4'te **Radyo kaybı zaman aşımı**, sinyalin ne kadar süre kesik kalması gerektiğini belirler.

## YKİ bağlantısı

![YKİ bağlantısı bölümü: YKİ eylemi RTL ve YKİ zaman aşımı 5 saniye](https://docs.uavmatrix.com/tr/img/mavcraft/settings/safety-gcs.webp)

Araç MavCraft'ı artık duymadığında ne yaptığı.

- **YKİ eylemi:** Ne yapılacağı. Verici olmadan, örneğin 4G üzerinden uçtuğunuzda bunu açın.
- **YKİ zaman aşımı:** Kaç saniye beklenir. Mobil ağlarda kısa kesintiler olabilir; bu yüzden 5 saniye ya da daha fazlası yanlış alarmları önler.

> **not**
>
> Bu açıkken, uçuş sırasında MavCraft'ı ya da bağlantısını kapatmak da eylemi tetikler.

## EKF

![EKF bölümü: EKF eylemi İniş ve EKF eşiği 0.8](https://docs.uavmatrix.com/tr/img/mavcraft/settings/safety-ekf.webp)

EKF, aracın nerede olduğunu hesaplar. Emin olmadığında, örneğin GPS kötüyse ya da pusula bozulduysa, bu eylem başlar. Neden değiştirdiğinizi bilmiyorsanız eşiği 0.8'de tutun.

## Dönüş

![Dönüş bölümü: dönüş irtifası 30 m, dönüş hızı 0, Ev üzerinde daire çiz 5 saniye ve iniş hızı 0.5 m/s](https://docs.uavmatrix.com/tr/img/mavcraft/settings/safety-return.webp)

- **Dönüş irtifası:** Araç eve uçmadan önce bu yüksekliğe çıkar. Etrafınızdaki her ağaçtan, direkten ve binadan daha yüksek ayarlayın.
- **Dönüş hızı:** 0, aracın normal hızını kullanır.
- **Ev üzerinde daire çiz:** İnmeden önce evin üzerinde ne kadar beklediği.
- **İniş hızı:** İnişin son kısmındaki hız.

## Coğrafi sınır

![Coğrafi sınır bölümü: Sınır açık, maks. irtifa 100 m, yarıçap 300 m ve sınır eylemi RTL ya da İniş](https://docs.uavmatrix.com/tr/img/mavcraft/settings/safety-fence.webp)

Aracın geri döndüğü bir sınır.

- **Sınır:** açık ya da kapalı.
- **Maks. irtifa** ve **Yarıçap:** Ev noktasından ölçülür.
- **Sınır eylemi:** sınıra ulaşıldığında ne olacağı.

İçeride kalınacak ve dışarıda kalınacak alanları haritada çizmek için [Planla](https://docs.uavmatrix.com/tr/mavcraft/plan/) bölümündeki **Sınır** sekmesini kullanın.

## Offboard (PX4)

![PX4 aracında Offboard bölümü: Offboard kayıp eylemi Konum modu](https://docs.uavmatrix.com/tr/img/mavcraft/settings/px4-offboard.webp)

Aracı Offboard modunda uçuran yardımcı bilgisayar sessizleştiğinde PX4 aracının ne yaptığı.

## Diğer otopilotlar

Bazı uçuş kontrolcüleri kendilerini ArduPilot ya da PX4 olarak tanıtır, ama kendi parametre adlarını kullanır. Bu durumda MavCraft güvenlikle ilgili görünen parametreleri listeler. Bunları değiştirmeden önce uçuş kontrolcünüzün kılavuzunu okuyun.

Source: https://docs.uavmatrix.com/tr/mavcraft/settings/safety/
