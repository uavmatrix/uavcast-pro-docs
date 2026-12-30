# Uç görünümü

> MavCraft GCS Uç görünümünü kullanın: HUD ve seçenekleri, HUD düzen düzenleyicisi, haritadaki sağ tık menüleri, HUD ve araçlar ile haritanın yön çizgileri, etiketleri ve hava sahası katmanları.

Uç görünümü, aracı izleyip kontrol ettiğiniz yerdir. Harita ekranı kaplar. HUD sol üstteki bir panelde durur ve mesaj şeridi alt kenar boyunca uzanır. Üst çubukta aracın adı, yazılımı, kilit durumu, uçuş modu, GPS durumu, batarya ve bağlantı görünür.

![Bir kopter bağlıyken Uç görünümü: sol üstte HUD, harita, sol altta telemetri şeridi ve sağda çekmece sekmeleri](https://docs.uavmatrix.com/img/mavcraft/fly-main.webp)

- **Sol şerit:** Uç, Plan, Kurulum, Parametreler ve Araçlar arasında geçiş yapın. Günlükler, Uygulama ve Yardım altta durur.
- **Sağ şerit:** araç ayar çekmecelerini açar. Bkz. [Ayar çekmeceleri](https://docs.uavmatrix.com/tr/mavcraft/settings/).
- **Telemetri şeridi:** irtifa, yer hızı, tırmanma, yön, eve uzaklık, rota noktası, gaz ve akım. Haritayı daha net görmek için **Harita › Telemetri şeridi** altında kapatın.
- **Uçuş kontrolleri** ve **Gadget** (sağ üstte) kendi aletlerinizi ekler. Bkz. [Gadget'lar](https://docs.uavmatrix.com/tr/mavcraft/gadgets/).
- **Ana görünümde harita ya da video:** HUD ya da video panelini ana görünümle yer değiştirmek için çift tıklayın.

## HUD

HUD, kokpit ekranıdır: yapay ufuk, eğim merdiveni, yön şeridi, hız ve irtifa şeritleri ile durum öğeleri. Taşımak için sürükleyin, boyutunu değiştirmek için bir köşesinden sürükleyin. Menüsü için sağ tıklayın.

**HUD'u bu araçta tut**'u (aracın sağ tık menüsünde) seçerek HUD'u bir araca sabitleyin; böylece başka bir araç seçmek HUD'u taşımaz.

### HUD seçenekleri

HUD'a (ya da videoya) sağ tıklayarak menüsünü açın:

| Seçenek | Ne yapar |
| --- | --- |
| **HUD katmanı: Tam, Asgari, Kapalı** | Videonun üzerine çizilen HUD'un ne kadarının görüneceği. |
| **Ana görünüm: Harita veya Video** | Hangi görünümün ekranı kaplayacağı. |
| **HUD düzenini düzenle…** | Her öğeyi taşıyın, boyutlandırın, gizleyin veya yeniden biçimlendirin. Aşağıya bakın. |
| **Kullanıcı öğeleri** | HUD'a ek telemetri değerleri ekleyin. |
| **Gökyüzü ve yer rengi** | Ufkun iki rengini değiştirin ya da sıfırlayın. |
| **Batarya hücre voltajı** | Hücre başına voltu gösterin: kapalı, voltajdan otomatik ya da belirli bir hücre sayısı. |
| **Sentetik görüş** | Arkada kalan araziyi, harita üzerine yerleştirilmiş olarak gösterin. |
| **Simgeleri göster** | Bağlantı çubuklarını ve ev ile rota noktası işaretçilerini gösterin ya da gizleyin. |
| **Hız ve irtifa şeritleri** | Yer ya da hava hızı; evin üzerinden ya da deniz seviyesinden irtifa. |
| **HUD öğeleri** | Her öğeyi gösterin ya da gizleyin: yön, hız, irtifa, bağlantı, çapraz rota hatası, yuvarlanma ve yunuslama, GPS, batarya, batarya 2, EKF, titreşim, uçuş öncesi durum, hücum açısı, rüzgar, saat ve otopilot mesajları. |
| **Harita ve videoyu değiştir** | Görünümleri değiştirin (**V** tuşuna basın). |
| **Tam ekran** | Pencereyi HUD ya da videoyla doldurun. |

Menüde ayrıca **Video** (bir akış seçin, kaydedin ya da kendi penceresinde açın), **Yayın istatistikleri** ve **Gimbal'ı dokunarak yönlendir** de vardır. Bunlar [Ayar çekmeceleri](https://docs.uavmatrix.com/tr/mavcraft/settings/#video) içinde Video sekmesinde anlatılır.

### HUD düzen düzenleyicisi

HUD'u değiştirmek için **HUD düzenini düzenle…**'yi seçin. Her araç türünün kendi düzeni vardır: çok kopterli, helikopter, uçak, VTOL uçak, kara aracı, tekne, denizaltı ve diğer. İlk değişikliğiniz o türe kendi düzenini verir. Bağlı araç yoksa düzenleyici örnek değerler gösterir.

- Bir öğeyi sürükleyerek **taşıyın**. Bir köşesinden tutarak boyutunu değiştirin. Izgaraya yapışmadan yerleştirmek için **Alt** tuşunu basılı tutun.
- Bir öğeyi **Del** ya da **Öğeler** listesindeki göz simgesiyle gizleyin.
- **Geri al** ve **Yinele** için **Ctrl+Z** ve **Ctrl+Shift+Z**.
- Her öğe için rengini, opaklığını, arka planını, boyutunu, çizgi kalınlığını, dış çizgisini ve metin boyutu ile kalınlığını ayarlayabilirsiniz. Eğim merdiveninin aralık, menzil, yuvarlanma yayı ve çentik ayarları vardır.
- **Kopyala…** bu düzeni diğer araç türlerine verir. **Dışa aktar** düzeni bir dosyaya kaydeder; **İçe aktar** bir düzen yükler.
- **Varsayılana sıfırla** o araç türü için her öğeyi geri koyar.
- **Değer ekle**, HUD'a herhangi bir telemetri değeri koyar.

Düzenleyiciden çıkmak için **Tamam**'a basın.

![Çok kopterli araç için HUD düzen düzenleyicisi; sağda Öğeler listesi](https://docs.uavmatrix.com/tr/assets/images/hud-editor-59a3ebfb04838abf185f135ee482b21d.webp)

![HUD sağ tık menüsü](https://docs.uavmatrix.com/tr/assets/images/hud-menu-3b5f5cbbaaa982d950c8984bd23869b6.webp)

## Haritaya sağ tıklama

Haritada herhangi bir yere sağ tıklayın. Menünün üstünde koordinatlar ile aracın yüksekliği ve yönü görünür. Uçan bir araç gerektiren öğeler, bir araç bağlanana kadar soluk görünür.

| Seçenek | Ne yapar |
| --- | --- |
| **Buraya uç** | Aracı bu noktaya gönderir ve irtifasını korur. Önce önizleme. |
| **İrtifada buraya uç…** | Aynısı, sizin seçtiğiniz bir irtifada. |
| **Koordinatlara uç…** | Gidilecek bir konumu yazın. |
| **Buraya yörünge…** | Bu noktanın etrafında daire çizin: yarıçap, yön, hız ve irtifa. Yarıçapı değiştirmek için haritadaki tutamacı sürükleyin. |
| **Kalk…** | Kalkış yapın ve irtifayı seçin. Önce önizleme. |
| **Kamerayı buraya yönlendir** | Aracı ve gimbali bu noktaya yönlendirin. **Kamerayı koordinatlara yönlendir…** yazılı bir konum için aynısını yapar. |
| **Şimdi fotoğraf çek** ve **Gimbal** | Kamerayı tetikleyin ya da tam aşağı veya ileriye bakın. **Yönlendirmeyi durdur** hedefi temizler. |
| **Kamera izi** | Kameranın gördüğünü çizin ve örtüşmeyi kontrol etmek için her fotoğraf için bir iz. |
| **Evi ayarla** | Evi buraya ayarlayın ya da GPS olmadan uçmak için EKF başlangıç noktasını ayarlayın. |
| **Görev öğesine atla** | Görevi öğelerinden birinden sürdürün. |
| **İlgi noktaları** | Buraya bir nokta ekleyin, noktaları silin ya da bir dosya olarak kaydedip yükleyin. |
| **Buradan mesafe ölç** | Bitiş noktasını ayarlamak için tıklayın. Temizlemek için yeniden tıklayın ya da **Esc** tuşuna basın. |
| **Koordinatları kopyala** | Konumu ondalık derece ya da derece, dakika ve saniye olarak kopyalayın. |
| **Sınır mesafesi** | Ev etrafında sınır yarıçapında bir halka çizin. |
| **Burada simüle et** | Evi bu noktaya alarak bir ArduPilot simülatörü başlatın. |

![Bağlı araç yokken harita sağ tık menüsü](https://docs.uavmatrix.com/tr/assets/images/map-menu-46186684e4bb565df32594d26fe7e636.webp)

## Bir araca sağ tıklama

Filo listesindeki bir araca sağ tıklayıp menüsünü açın. Öğeleri arasında **Haritada göster**, **Etkinleştir**, **HUD'u sabitle**, **Kurulum**, **Parametreler**, **Video**, **Ad ve renk**, simge stili ve boyutu, **Araç etiketleri** ve gruplama bulunur.

## Harita katmanları

Sağ kenardaki **Harita** sekmesi, haritada neyin çizileceğini denetler. Tam liste için bkz. [Ayar çekmeceleri › Harita](https://docs.uavmatrix.com/tr/mavcraft/settings/#map). En çok kullanılan katmanlar şunlardır:

- **Yön çizgileri:** her çizginin kendi rengi vardır ve yalnızca işe yaradığında görünür.

  - **Yön** (kırmızı): burnun işaret ettiği yön.
  - **Navigasyon** (yeşil, kilidi açıkken): otopilotun istediği yön.
  - **Rota noktası** (turuncu, kilidi açıkken): mevcut rota noktasına olan yön.
  - **Rota** (siyah, 1 m/s'nin üzerinde): aracın gerçekten hareket ettiği yön.
  - **Dönüş** (camgöbeği): aracın mevcut hızında ve yatışında uçtuğu yay.

- **Lejant:** her çizgi rengini adlandıran küçük bir anahtar. Çizgileri gizlemeden onu gizleyin.

- **Rüzgar oku:** aracın yanında, kendi rüzgar tahmininden gelen rüzgar yönü ve hızı.

- **Diğer araçlar:** filonun diğer araçlarında da çizgi çizer: kapalı, seçili ya da tümü.

- **Araç etiketleri:** her aracın üstünde adını, modunu, irtifasını, hızını, pilini ya da bağlantısını gösteren bir etiket. **Kapalı**, **Filo** ya da **Her zaman** seçin.

- **Hava sahası ve havalimanları:** havalimanlarını ve çevrelerindeki halkaları gösterir ve görevleri bunlara karşı kontrol eder. Hava sahası verileri bir **openAIP anahtarı** gerektirir; havalimanı listesi ilk kullanımda indirilir.

- **Temel harita:** sağlayıcıyı, sokak ya da uydu tipini ve sağlayıcının sunduğu koyu bir stili seçin.

> **Harita kareleri**
>
> Temel harita, seçtiğiniz sağlayıcıdan kareleri yükler. İnternet bağlantınız yoksa, dışarı çıkmadan önce **Harita › Çevrimdışı haritalar** altında çevrimdışı bir alan indirin ya da kendi sahip olduğunuz bir kare sunucusunu kullanın.

Source: https://docs.uavmatrix.com/tr/mavcraft/fly/
