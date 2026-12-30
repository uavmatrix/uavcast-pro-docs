# Harita

> MavCraft GCS'de bir harita sağlayıcısı seçin, 3B arazi ve sentetik görüşü açın, uçuş için çevrimdışı haritalar indirin ve Mapbox, Esri, MapTiler ya da Google anahtarları ekleyin.

Sağ kenardaki **Harita** sekmesi, hangi haritayı göreceğinizi belirler. Haritanın üstünde çizilenler için bkz. [Harita katmanları](https://docs.uavmatrix.com/tr/mavcraft/settings/map-overlays/). Tüm ayarlar her haritada geçerlidir: Uç, Planla, 3B ve kendi penceresinde açılan haritalar.

## Harita sağlayıcısı

![Harita bölümü: sağlayıcı OpenStreetMap, tür Sokak, koyu harita kapalı, yükseklik Arazi kareleri ve araç için arazi açık](https://docs.uavmatrix.com/tr/img/mavcraft/settings/map-base.webp)

- **Sağlayıcı:** OpenStreetMap hemen çalışır. Bazıları anahtar ister. Bkz. [API anahtarları](https://docs.uavmatrix.com/tr/mavcraft/settings/map/#api-keys).
- **Tür:** Sağlayıcıya göre sokak, uydu, hibrit ya da arazi.
- **Koyu harita:** Geceleri gözleri daha az yorar.
- **Yükseklik:** Yer yüksekliklerinin nereden geldiği. İmlecin altındaki yükseklik, Planla'daki arazi profili ve 3B görünüm bu verileri kullanır.
- **Araç için arazi:** Araç istediğinde yer yüksekliklerini ona gönderir; böylece aracın SD kartında arazi dosyası olmadan arazi takibi çalışır.

| Sağlayıcı | Kapsadığı alan | Anahtar gerektirir mi | Çevrimdışı kullanım için indirme |
| --- | --- | --- | --- |
| OpenStreetMap, OpenTopoMap | Dünya | Hayır | Hayır |
| Kartverket | Norveç | Hayır | Evet |
| USGS National Map | Amerika Birleşik Devletleri | Hayır | Evet |
| Esri, Mapbox, MapTiler | Dünya | Evet | Hayır, ama görüntülediğiniz kareler önbellekte kalır |
| VWorld | Güney Kore | Evet | Hayır |
| Özel kare sunucusu | Sizin seçiminiz | Sunucuya bağlı | Sunucunuz izin veriyorsa |

## 3B görünüm

![3B görünüm bölümü: AWS Terrain Tiles'tan arazi, abartma, binalar Hiçbiri, OSM binaları ya da Google Photorealistic 3D, ve bir Cesium ion belirteci ile Google Maps Platform anahtarı için alanlar](https://docs.uavmatrix.com/tr/img/mavcraft/settings/map-3d.webp)

Üst çubuktaki düğmeyle 2B ve 3B arasında geçiş yapın. 3B görünüm ücretsizdir. Haritanız arazinin üzerine yerleştirilir.

- **Arazi:** AWS Terrain Tiles anahtar gerektirmez ve indirdiğiniz alanlarda çevrimdışı çalışır.
- **Abartma:** Tepeleri daha yüksek çizer; böylece zemin daha kolay okunur. Sayılar gerçek kalır.
- **Binalar ve 3B yüzey:** Basit binalar ücretsiz bir Cesium ion belirteci gerektirir. Google Photorealistic 3D kendi Google Maps Platform anahtarınızı gerektirir ve Google bunun kullanımı için sizden ücret alır.
- **Aylık Google oturum bütçem:** Bütçenin %80'ini kullandığınızda MavCraft sizi uyarır.

Anahtarlar bu bilgisayarın anahtar zincirinde tutulur.

Cesium ion belirteci almak için [ion.cesium.com](https://ion.cesium.com/) adresinde bir hesap açın, **Access Tokens** bölümünü açın ve varsayılan belirteci kopyalayın.

## Sentetik görüş

![Sentetik görüş bölümü: HUD'un arkasındaki arazi açık, Arazi görünümünü göster, görüş alanı HUD ile eşleşir, kamera eğimi Sabit, görev yolu ve diğer araçlar açık](https://docs.uavmatrix.com/tr/img/mavcraft/settings/map-synth.webp)

Aracın bakış açısından önündeki araziyi gösterir.

- **HUD'un arkasında arazi:** HUD'un altında video olmadığında kullanılır.
- **Arazi görünümünü göster:** Araziyi bir kameraymış gibi açar.
- **Görüş alanı** ve **Kamera eğimi:** Gerçek kameranıza göre ayarlayın; böylece iki görüntü eşleşir.
- **Görev yolu** ve **Diğer araçlar ve trafik:** Bunları arazi görüntüsünde çizer.

Sentetik görüş bir yardımcıdır, bir sensör değildir. Ağaçları, vinçleri ya da elektrik hatlarını göstermez.

## Çevrimdışı haritalar

![Çevrimdışı haritalar bölümü: göz atma önbelleği, Önbelleğe alınmamış alanları gölgele Çevrimdışı, ve Alan ekle, İçe aktar ve Dışa aktar düğmeleri](https://docs.uavmatrix.com/tr/img/mavcraft/settings/map-offline.webp)

Evde bir alanı indirin, sonra internet olmadan uçun.

1. İndirmeye izin veren bir sağlayıcı seçin: Kartverket, USGS ya da kendi kare sunucunuz gibi.
2. **Alan ekle** seçeneğine tıklayın ve alanı haritada çizin.
3. **Yakınlaştırma düzeylerini** ayarlayın. Daha yüksek bir sayı daha fazla ayrıntı ve daha büyük bir indirme demektir. **İndir** seçeneğine tıklayın.

**Önbelleğe alınmamış alanları gölgele**, internet olmadan boş kalacak harita parçalarının üzerine bir desen çizer. **İçe aktar**, başka bir bilgisayardan bir MBTiles dosyası ya da kare paketi açar. **Dışa aktar** birini kaydeder.

## API anahtarları

![API anahtarları bölümü: Mapbox, Esri, MapTiler ve VWorld için boş alanlar](https://docs.uavmatrix.com/tr/img/mavcraft/settings/map-tokens.webp)

İstediğiniz sağlayıcının anahtarını yapıştırın, sonra **Sağlayıcı** altından onu seçin. Anahtarlar bu bilgisayarda kalır.

- **Mapbox:** [account.mapbox.com](https://account.mapbox.com/) › **Tokens**. `pk.` ile başlayan genel belirteci kullanın.
- **Esri:** [ArcGIS Location Platform](https://location.arcgis.com/) adresinden bir API anahtarı.
- **MapTiler:** [cloud.maptiler.com](https://cloud.maptiler.com/) › **API keys**.
- **VWorld:** [vworld.kr](https://www.vworld.kr/).

## Mapbox stili

![Mapbox stili bölümü: Hesap ve Stil alanları](https://docs.uavmatrix.com/tr/img/mavcraft/settings/map-mapbox.webp)

Mapbox Studio'da yaptığınız bir haritayı kullanın. Studio'da stilin **Share** menüsünü açın ve stil URL'sine bakın. İki değer de orada yer alır:

```text
mapbox://styles/<account>/<style>
```

Sonra sağlayıcı olarak Mapbox'ı, tür olarak **Özel**'i seçin.

## Özel kare sunucusu

![Özel kare sunucusu bölümü: bir URL alanı, bir atıf alanı ve Özel kareleri kullan düğmesi](https://docs.uavmatrix.com/tr/img/mavcraft/settings/map-custom.webp)

Kendi kare sunucunuzun adresini yazın ve **Özel kareleri kullan** seçeneğine tıklayın.

- `{z}`, `{x}` ve `{y}` yakınlaştırma düzeyi, sütun ve satırdır.
- `{-y}`, satırları alttan sayan sunucular (TMS) içindir.
- `{s}`, a, b ve c alt alan adlarına sahip sunucular içindir.

```text
https://tiles.example.com/{z}/{x}/{y}.png
http://192.168.1.10:8080/styles/basic/{z}/{x}/{y}.png
https://{s}.tiles.example.com/{z}/{x}/{-y}.png
```

## Kare önbelleği

![Kare önbelleği bölümü: En büyük disk önbelleği 1024 MB ve en büyük bellek önbelleği 128 MB](https://docs.uavmatrix.com/tr/img/mavcraft/settings/map-cache.webp)

Gezerken harita karelerinin ne kadar yer kullanabileceği. İndirdiğiniz çevrimdışı alanlar bu sınıra dahil edilmez ve bu sınır nedeniyle asla silinmezler.

Source: https://docs.uavmatrix.com/tr/mavcraft/settings/map/
