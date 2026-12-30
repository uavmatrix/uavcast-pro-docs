# Gadget'lar

> MavCraft GCS Uç görünümüne gadget ekleyin, Hızlı değerleri kullanın, bir gadget'ın görünümünü değiştirin ve kendi eylem düğmelerinizle bir kumanda paneli oluşturun.

Gadget'lar, Uç görünümüne yerleştirdiğiniz aletlerdir: bir gösterge, bir sayı, bir çubuk, bir grafik, bir dizi Hızlı değer ya da kendi düğmelerinizle bir kumanda paneli. Herhangi bir gadget'ı taşıyabilir, boyutlandırabilir, kilitleyebilir ve ayrı bir pencerede açabilirsiniz.

## Gadget ekleme

![Gadget menüsü: Kumanda paneli ve Batarya gibi hazır paneller, Kayıtlı paneller ve Kokpitler, Önerilen değerlerin listesi ve türleriyle Özel form: Gösterge, Sayı, Çubuk ve Grafik](https://docs.uavmatrix.com/img/mavcraft/gadget-add.webp)

1. Uç görünümünün sağ üstündeki **Gadget**'a tıklayın.

2. Menüden seçin:

   - **Kumanda paneli**, **Uçuş kontrolleri**, **Yük kontrolü**, **Yakınlık** ve **Batarya** hazır panellerdir.
   - **Kayıtlı paneller** ve **Kokpitler**, daha önce kaydettiğiniz panelleri ve kartları tutar.
   - **Önerilen**, Hava hızı, Yer hızı, İrtifa, Tırmanma hızı ve Batarya gerilimi gibi yaygın değerleri listeler. Eklemek için birini seçin.
   - **Özel** herhangi bir değer ekler. Onu arayın, örneğin `servo3` ya da `ekf vel`, sonra türü seçin: **Gösterge**, **Sayı**, **Çubuk** veya **Grafik**. Ardından **Gadget ekle**'yi seçin.

Bir gadget'a sağ tıklayarak menüsünü açın:

- **Düzenle…** neyi gösterdiğini, aralığını ve uyarı seviyelerini değiştirir.
- **Stil** ve **Görünüm…** görünümünü değiştirir (aşağıya bakın).
- **Çoğalt**, **Konumu kilitle**, **Kendi penceresinde aç** ve **Kaldır**.

Bir gadget'ı taşımak için sürükleyin. Kilitli bir gadget, kilidi açana kadar taşınamaz.

## Hızlı değerler

**Hızlı değerler**, kendiniz seçtiğiniz, her satırda bir tane olmak üzere küçük bir değer listesidir. En önemli birkaç sayıyı izlemek için kullanın.

- **Değer ekle…** ile bir değer ekleyin ya da **Durum** çekmecesinde bir değeri yıldızlayın. Durum'da yıldızlanan bir değer burada görünür.
- **Değeri kaldır** ile bir değeri, **Gadget'ı kaldır** ile tüm gadget'ı kaldırın.
- Boş bir gadget *Bir değer ekleyin ya da Durum çekmecesinde birini yıldızlayın* yazar.

## Görünüm

Görünümünü değiştirmek için bir gadget'a sağ tıklayın ve **Görünüm…**'ü seçin. Panelin şu ayarları vardır:

![Gösterge gadget'ı için Görünüm paneli: Arka plan, Metin, Renk ve Ölçek ayarları; alttaki Sıfırla ve Tüm gadget'lara uygula düğmeleri](https://docs.uavmatrix.com/img/mavcraft/gadget-appearance.webp)

- **Arka plan:** opaklık, bulanıklık, kenarlık ve gölge.
- **Metin:** adı göster, metin dış hattı, ad parlaklığı, değer parlaklığı ve değer boyutu.
- **Renk:** vurgu rengi; paneldeki on renkten biri (turuncu tema rengidir).
- **Ölçek:** ölçek sayıları, eksen metni parlaklığı ve boyutu ile iz.

Standart görünüme dönmek için **Sıfırla**'ya tıklayın. Bu görünümü her gadget'a ve yeni eklenenlere vermek için **Tüm gadget'lara uygula**'ya tıklayın.

## Kumanda paneli

![Varsayılan düğmeleriyle kumanda paneli gadget'ı: Eve dönüş, İniş, Beklet, Görevi başlat, Kilidi aç ve Kilitle](https://docs.uavmatrix.com/img/mavcraft/gadget-control-panel.webp)

Kumanda paneli, araca komut gönderen bir düğme grubudur. Tekrar ettiğiniz eylemler için kullanın: eve dönüş, iniş, bekletme, görev başlatma, kilidi açma, mod değiştirme ya da bir çıkışı ayarlama.

### Düğme ekleme ve düzenleme

Paneli sağ tıklayın ve **Düğme ekle**'yi seçin. Bir düğmeyi düzenlemek, çoğaltmak, taşımak ya da kaldırmak için sağ tıklayın. Her düğmenin şunları vardır:

- **Eylem:** eve dönüş, iniş, bekletme, görev başlatma, kalkış, kilidi açma, kilitleme, uçuş modu, servo ayarla, röle, yardımcı işlev, fotoğraf çek ya da hızı değiştir.
- **Etiket, simge ve renk**, bir de panelin başlığı.
- **Onay:** düğmenin göndermeden önce nasıl onay isteyeceği. **Anında**, **İki kez tıkla** (tıklayın, sonra 3 saniye içinde bir kez daha tıklayın), **Basılı tut** (dolana kadar basılı tutun) ya da **Kaydır** (göndermek için kaydırın) seçin.

Bazı eylemler her zaman onay ister. Araç kilidi açıkken bir düğme daha fazlasını isteyebilir.

Her düğme, kullanılamadığında neden kapalı olduğunu gösterir; örneğin *Araç bağlı değil*, *Araç kilidi açık değil* ya da *Bu araçta böyle bir komut yok*.

### Düğmeler ve araç değişiklikleri

Bir düğme, yapıldığı araç için ayarlanmıştır. Başka bir araç türü seçerseniz, düğme **... için ayarlandı, bu ... değil** yazar ve bekler. Düğmeyi yeniden eşlemek için tıklayın, ayarları kontrol edin, sonra bu araçta kullanmak için **Tamam**'a basın.

Yaptığınız paneller **Kayıtlı paneller** altında tutulur; böylece kapattıktan sonra yeniden ekleyebilirsiniz.

## Uçuş kontrolleri

**Uçuş kontrolleri**, olağan uçuş düğmeleriyle hazır bir paneldir: Duraklat, İrtifa, Hız ve kendi düğmeleriniz. Kendi kumanda panelinizi kurmadan önce başlamak için iyi bir yerdir.

Source: https://docs.uavmatrix.com/tr/mavcraft/gadgets/
