# Harita katmanları

> MavCraft GCS haritasında hava sahasını, havalimanlarını, yağış radarını, rüzgârı ve hava trafiğini gösterin; ücretsiz openAIP anahtarınızı alın ve etiketleri, yön çizgilerini ve planlama varsayılanlarını seçin.

**Harita** sekmesinin bu bölümleri, haritanın üstüne neyin çizileceğini seçer. Haritanın kendisi için bkz. [Harita](https://docs.uavmatrix.com/tr/mavcraft/settings/map/).

## Hava sahası ve havalimanları

![Hava sahası ve havalimanları bölümü: Hava sahası açık, türler Yasak, Kısıtlı, Tehlike, Kontrollü ve Diğer, 1500 m üzerinde gizle, dolgu, görev kontrolü ve openAIP anahtarı için bir alan](https://docs.uavmatrix.com/tr/img/mavcraft/settings/map-airspace.webp)

Hava sahası için openAIP'den ücretsiz bir anahtar gerekir:

1. [openaip.net](https://www.openaip.net/) adresinde bir hesap açın ve oturum açın.
2. Profilinizi açın ve **API clients** bölümüne gidin.
3. Bir istemci oluşturun ve **API key** değerini kopyalayın.
4. **openAIP anahtarı** alanına yapıştırın ve **Kaydet** seçeneğine tıklayın.

Sonra hangi türleri göstereceğinizi seçin ve **Şunun üstünde gizle** ile çok üstünüzde başlayan hava sahasını gizleyin. **Görev kontrolü**, Planla'da rota bir hava sahasını kesiyorsa ya da bir havalimanının yakınından geçiyorsa uyarır.

- **Harita hareket ettikçe al** görünümdeki ülkelerin hava sahasını yükler ve çevrimdışı uçuş için saklar.
- **OpenAir dosyaları**, yetkiliniz ya da kulübünüzden gelen bir dosyayı içe aktarır. Anahtar gerektirmez.
- **Havalimanları**, **Helikopter alanları** ve **Havalimanlarının çevresindeki halka** anahtar gerektirmez. Havalimanı listesini indirmek için bir kez **Güncelle** seçeneğine tıklayın.

> **uyarı**
>
> Bu yalnızca planlama içindir. Uçmadan önce her zaman resmi haritalara ve NOTAM'lara bakın.

## Hava durumu

![Hava durumu bölümünün ilk kısmı: kaynağıyla yağış radarı, opaklık ve animasyon; rüzgâr için yükseklik, stil, yoğunluk, harita üzerinde hava durumu çubuğu ve tahmin](https://docs.uavmatrix.com/tr/img/mavcraft/settings/map-weather-radar.webp)

- **Yağış radarını göster:** Son iki saatin yağışı, hareket halinde. **Radar kaynağı**, ABD için NEXRAD ya da kendi adresiniz olabilir.
- **Rüzgârı göster:** Rüzgârı hareketli çizgiler ya da ok olarak gösterir. **Yükseklik: Otomatik** aracınızı takip eder.
- **Haritada hava durumu çubuğu:** Zaman ve yükseklik için kaydırıcılar, doğrudan haritanın üstünde.
- **Tahmin:** 12 saat ilerisine kadar rüzgâr.

![Hava durumu bölümünün ikinci kısmı: kalkış alanı brifingi için saha, Brifingi aç, Hava durumu gadget'ı ekle ve rüzgâr, ani rüzgâr, yağış, gök gürültüsü, sıcaklık ve Kp indeksi için Sınırlarım](https://docs.uavmatrix.com/tr/img/mavcraft/settings/map-weather-limits.webp)

**Brifingi aç**, kalkış alanınızdaki hava durumunu saat saat gösterir ve **Sınırlarım** ile karşılaştırarak **Uygun**, **Dikkat** ya da **Uygun değil** der. Sınırları drone'unuzun kılavuzundan ayarlayın.

Rüzgâr haritaları ticari olmayan kullanım için ücretsizdir. Ticari kullanıcılar bölümün altına kendi [Open-Meteo](https://open-meteo.com/en/pricing) anahtarını ekler.

## Eklenti katmanları

Eklentiler NOTAM'lar ya da gemi trafiği gibi kendi harita katmanlarını ekleyebilir. Bir eklenti kurduğunuzda bunlar burada, her biri bir anahtarla birlikte listelenir. Bkz. [Eklentiler](https://docs.uavmatrix.com/tr/mavcraft/plugins/).

## Telemetri şeridi

![Telemetri şeridi bölümü: Uç görünümünde göster açık, metin boyutu Normal ve her değer için bir onay kutusu](https://docs.uavmatrix.com/tr/img/mavcraft/settings/map-tele-strip.webp)

Uç görünümünde en önemli sayıları gösteren küçük bir kart. Metin boyutunu seçin ve istediğiniz değerleri işaretleyin.

## Yön çizgileri

![Yön çizgileri bölümü: baş, nav, rota noktası, rota ve dönüş çizgileri için renkleriyle anahtarlar, çizgi uzunluğu, rüzgâr oku, üzerine gelindiğinde ayrıntılar, araç simgesi ve simge boyutu](https://docs.uavmatrix.com/tr/img/mavcraft/settings/map-lines.webp)

Renkli çizgiler aracın nereye baktığını ve nereye gittiğini gösterir. **Haritada açıklama**, çizgilerin adlarını haritaya koyar.

Bu bölümde ayrıca **Rüzgâr oku**, **Yakınlık** sensörlerinden gelen engeller, bir aracın üzerine geldiğinizde görülen ayrıntılar ve araç simgesinin boyutu ve görünümü de vardır.

| Çizgi | Renk | Gösterdiği |
| --- | --- | --- |
| Baş | Kırmızı | Burnunun baktığı yön |
| Nav | Yeşil | Otopilotun istediği baş |
| Rota noktası | Turuncu | Mevcut rota noktasına yön |
| Rota | Siyah | Aracın gerçekten ilerlediği yön |
| Dönüş | Turkuaz | Şu an uçtuğu eğri |

## Araç etiketleri

![Araç etiketleri bölümü: Göster Filo olarak ayarlı, Ad, Mod, İrtifa ve Batarya % seçili](https://docs.uavmatrix.com/tr/img/mavcraft/settings/map-vehicle-label.webp)

Her aracın üstünde bir etiket. **Filo**, birden fazla araç olduğunda etiketleri gösterir. Etiketteki istediğiniz değerlere tıklayın. Kendi Lua betiklerinizden gelen değerler de burada görünür:

```lua
gcs:send_named_float("TANK", 7.5)
```

## ADS-B trafiği

![ADS-B trafiği bölümü: Trafiği göster açık, demo trafiğini göster, çağrı işareti ve irtifa, trafik kaynağı yalnızca araç](https://docs.uavmatrix.com/tr/img/mavcraft/settings/map-adsb.webp)

Yakınınızdaki insanlı uçakları gösterir. **Trafik kaynağı**, bunların nereden geldiğidir:

- **Yalnızca araç:** Drone üzerindeki bir ADS-B alıcısı.
- **Yerel alıcı (SBS):** Ağınızdaki dump1090, readsb ya da PiAware. Adresini ve bağlantı noktasını yazın; genellikle `30003`.
- **İnternet:** Ücretsiz, ama birkaç saniye geç gelir ve boşluklar olabilir. Bir çarpışmadan kaçınmak için asla kullanmayın.

**Demo trafiğini göster**, uydurma uçakları gösterir; böylece nasıl göründüğünü görebilirsiniz.

### Planörler ve yakınlık uyarıları

![Planörler (OGN): Planörleri ve yamaç paraşütlerini göster kapalı, ve yakınlık uyarısı mesafeleri: 1000 m ve dikey 150 m içinde uyarı, 3000 m ve dikey 300 m içinde bilgilendirme](https://docs.uavmatrix.com/tr/img/mavcraft/settings/map-ogn.webp)

- **Planörleri ve yamaç paraşütlerini göster:** Açık Planör Ağı'ndan (Open Glider Network) FLARM, FANET ve OGN izleyicilerini internet üzerinden ekler.
- **Şu mesafede uyar** ve **Şu mesafede bilgilendir:** Sizi uyarmadan önce bir uçağın yanınızda, yan ve yükseklik olarak ne kadar yakın olması gerektiği. Ayrıca rotası 30 saniye içinde bu kadar yaklaşacaksa da uyarı alırsınız.

## Planlama

![Planlama bölümü: varsayılan irtifa 30 m, kalkış irtifası 10 m, irtifa çerçevesi Göreli, yüksekliği doğrula kapalı, rota noktası türü Düz, bekleme, kabul yarıçapı ve seyir hızı](https://docs.uavmatrix.com/tr/img/mavcraft/settings/map-planning.webp)

[Planla](https://docs.uavmatrix.com/tr/mavcraft/plan/) bölümündeki yeni rota noktaları için başlangıç değerleri. Zaten var olan rota noktaları değişmez.

- **İrtifa çerçevesi:** İrtifanın neyden ölçüldüğü: ev, deniz seviyesi ya da altındaki zemin.
- **Yüksekliği doğrula:** Yeni rota noktalarını, tepelerde bile, zeminin üstünde aynı yükseklikte tutar.
- **Rota noktası türü:** **Düz** noktadan noktaya gider. **Spline** düzgün bir eğri uçar (ArduCopter ve Rover).
- **Kabul yarıçapı:** 0, aracın kendi ayarını kullanır.
- **Seyir hızı (süreler için):** Yalnızca uçuş süresini hesaplamak için kullanılır.

## İmleç bilgisi

![İmleç bilgisi bölümü: İmleç bilgi kutusu açık, konum İmleç ve koordinatlar Ondalık](https://docs.uavmatrix.com/tr/img/mavcraft/settings/map-cursor-info.webp)

Planla haritasında farenin altındaki konumu ve yer yüksekliğini, ayrıca son rota noktasına ve evine olan mesafeyi gösteren küçük bir kutu. Kutu fareyi takip edebilir ya da bir köşede kalabilir. **Koordinatlar** ondalık, derece-dakika-saniye ya da MGRS olabilir.

Source: https://docs.uavmatrix.com/tr/mavcraft/settings/map-overlays/
