# Uçuş kontrolleri

> MavCraft GCS Uç görünümündeki Uçuş kontrolleri gadget'ını kullanarak bir aracı duraklatın ya da devam ettirin, irtifasını veya hızını değiştirin, bir inişi iptal edin ve durmuş bir görevi sürdürün.

MavCraft GCS alfa aşamasındadır. Hatalarla karşılaşabilirsiniz; uçuş sırasındaki komutlara güvenmeden önce dikkatle test edin.

**Uçuş kontrolleri** gadget'ı, Uç görünümünde küçük bir uçuş sırası düğmeleri satırıdır. [Filo](https://docs.uavmatrix.com/tr/mavcraft/fleet/) panelinde seçtiğiniz araçlara etki eder; hiçbiri seçili değilse etkin araca.

## Uçuş kontrolleri gadget'ı

![Uçuş kontrolleri satırı: turuncu bir Duraklat düğmesi, 42 m gösteren ve yukarı aşağı oku olan bir irtifa düğmesi, 6,5 m/s gösteren ve bir gösterge simgesi olan bir hız düğmesi. Satırın koyu yuvarlak bir arka planı var](https://docs.uavmatrix.com/img/mavcraft/flight-controls-row.webp)

Satır, Uç görünümünde bir gadget'tır. Sağ üst köşede, **+ Gadget**'ın hemen solunda durur ve Uç görünümü onunla bir kez başlar. Düğmeleri canlı değerleri gösterir: kontrol ettiğiniz aracın irtifası ve hızı.

- Diğer gadget'lar gibi kaldırın. Geri eklemek için **Gadget**'ı, sonra **Uçuş kontrolleri**'ni seçin. Uç görünümü başına bir satır vardır.
- Diğer gadget'lar gibi taşıyın, biçimlendirin ya da kilitleyin. Satır genişliğini düğmelerinden alır ve yeniden boyutlandırılamaz.
- Satıra sağ tıklayıp **Uçuş kontrollerini düzenle**'yi seçerek düğme ekleyin, kaldırın ya da sürükleyin. Kendi eylem düğmelerinizi de ekleyebilirsiniz; bunlar bir kumanda paneliyle aynı onayla basılır.
- Her araç türünün kendi listesi vardır: kopterler, uçaklar, VTOL uçaklar, kara araçları ve tekneler, denizaltılar ve diğer araçlar. **... için sıfırla** bir listeyi varsayılanlara döndürür.

Satır, aşağıdaki yerleşik kontrolleri gösterir. Bir kontrol yalnızca seçili araçlar onu kullanabiliyorsa görünür.

| Kontrol | Şu durumda görünür | Şu durumda çalışır |
| --- | --- | --- |
| Duraklat, sonra Devam | Aracın bir Hold modu varsa | Duraklat: kilidi açık ve duraklatılmamış. Devam: duraklatılmış |
| İrtifa | Araç irtifasını değiştirebiliyorsa | Kilidi açık ve uçuyorsa |
| Hız | Araç hızını değiştirebiliyorsa | Kilidi açıksa |
| Yarıçap | Araç bir uçaksa | Her zaman |
| İnişi iptal et | Etkin araç bir görevde iniş uçuyorsa | Her zaman |

## Duraklat ve devam

![Uçuş kontrolleri satırı, bir araç duraklatılmışken: Duraklat düğmesi turuncu bir oynat simgeli Devam düğmesine dönüşmüş; ardından 42 m gösteren irtifa düğmesi ve 6,5 m/s gösteren hız düğmesi](https://docs.uavmatrix.com/img/mavcraft/flight-controls-paused.webp)

**Duraklat**, seçili araçları oldukları yerde durdurur. Bir görevde **Devam**, görevi yeniden başlatır. Bir araç duraklatılmışken Duraklat düğmesi **Devam** olur ve düğme vurgulu kalır.

Aracın uçuş modu yerinde durabiliyorsa, Duraklat onu o modda tutar. Diğer modlarda Duraklat, aracı Hold moduna geçirir. Devam, diğer araç komutları gibi bir önizleme ve kaydırma ister.

Duraklat varsayılan olarak ikinci bir tıklama ister. Bunu **Uçuş kontrollerini düzenle** içinde değiştirebilirsiniz.

## İrtifayı değiştirme

![İrtifayı değiştir paneli: Şu an 42 m okuması, bir eksi düğmesi, 42 ve m birimi olan bir alan, bir artı düğmesi, Evin üzerinde satırı ve 42 m'ye git yazan turuncu bir düğme](https://docs.uavmatrix.com/img/mavcraft/flight-controls-altitude.webp)

İrtifa düğmesine tıklayarak **İrtifayı değiştir** panelini açın. Panel mevcut irtifayı **Şu an** olarak, evin üzerindeki hedefi de kullandığınız birimde gösterir. **−** ve **+** düğmeleriyle ayarlayın ya da yazın, sonra yeni yüksekliğe gitmek için düğmeye basın. Hedef mevcut irtifa olduğunda panel bunu söyler ve düğme kapanır.

Birden fazla araç seçiliyken panel en yüksek aracın irtifasından başlar. Komut, diğer filo komutlarıyla aynı önizlemeden geçer; böylece göndermek için kaydırmadan önce her aracı kontrol edebilirsiniz.

İrtifa, her tıklamada sabit bir miktar değişecek şekilde de ayarlanabilir; paneli açmak yerine. Bunun için **Uçuş kontrollerini düzenle** içinde **Adımlar**'ı seçin.

## Hızı değiştirme

![Yer hızı paneli: Şu an 6,5 m/s okuması, bir eksi düğmesi, 7 ve m/s birimi olan bir alan, bir artı düğmesi ve 7 m/s'ye ayarla yazan turuncu bir düğme](https://docs.uavmatrix.com/img/mavcraft/flight-controls-speed.webp)

Hız düğmesine tıklayarak hız panelini açın. Çoğu araç için başlığı **Yer hızı**'dır; uçaklar için **Hava hızı**'dır. Mevcut değeri **Şu an** olarak gösterir. Hedefi **−** ve **+** ile ya da yazarak ayarlayın, sonra yeni hızla **Ayarla**'ya basın.

Hız değişikliği yalnızca Auto ya da Guided modunda uygulanır. Diğer modlarda önizleme, *... modunda uygulanmaz* uyarısı verir; bu yüzden önce modu değiştirin.

## Yarıçap (uçaklar)

**Yarıçap** düğmesi yalnızca uçaklar için görünür. Uçaklar, Loiter, Guided ve Return modlarında ve görevlerdeki loiter'larda daire çizerken kullanılan daire yarıçapını ayarlar. Kalkıştan önce de ayarlayın.

## Buraya yörünge

**Buraya yörünge…** satırda değildir. Haritada bir noktaya sağ tıklayın ve **Buraya yörünge…**'yi seçin. Bir kart yarıçapı, yönü, hızı ve irtifayı sorar; haritadaki bir daire yörüngeyi gösterir ve boyutunu değiştirmek için sürükleyebilirsiniz.

Yalnızca bir noktanın etrafında dönebilen araçlar bunu sunar. Bunlar PX4 kullanan kopterler, uçaklar ve VTOL'lar ile ArduPilot kullanan uçaklar ve QuadPlane'lerdir. ArduPilot kullanan kopterlerin ve helikopterlerin yörünge komutu yoktur, bu yüzden bunu sunmazlar.

## İnişi iptal et

**İnişi iptal et** yalnızca etkin araç bir görevde iniş kısmını uçarken görünür. Bu bir pas geçmedir: araç iniş iptal irtifasına tırmanır ve inişi yeniden uçar. Varsayılan olarak ikinci bir tıklama ister.

Düğme, ArduPlane ve QuadPlane gibi pas geçebilen araçlarda görünür.

## Görevi sürdür

**Görevi sürdür**, Uç görünümünde bir karttır. Bir görev durduktan sonra görünür; örneğin Eve dönüş, İniş ya da kilitlenmeden sonra. Aracın nerede durduğunu izler:

- Araç hâlâ silahlıyken kart, **WP'den görevi sürdür** ve bir rota noktası numarası sunar.
- Araç kilitlendiğinde, **Buradan sürdür** ile bir rota noktası seçersiniz; artır-azalt düğmesini kullanın. Kart ayrıca **WP'den görevi yükle** düğmesini gösterebilir ve *Aracın kilidini açın, sonra görevi başlatın* yazabilir.
- Araç son rota noktasından sonra indiğinde kart *Son rota noktasından sonra indi* der ve görevi araçtan kaldırıp kaldırmayacağınızı sorar. **Sakla** görevi orada bırakır.

Sürdürme, zaten uçulmuş rota noktalarını atlar ve planın kalkış, hız ve kamera ayarlarını korur.

Source: https://docs.uavmatrix.com/tr/mavcraft/flight-controls/
