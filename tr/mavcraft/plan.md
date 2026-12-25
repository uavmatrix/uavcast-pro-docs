# Plan görünümü

> MavCraft GCS Plan görünümünde bir görev oluşturun, aracına yazın, başlatın veya sürdürün, istatistiklerini kontrol edin, tarama desenleri ve sınırlar ekleyin ve haritasını çevrimdışı uçuş için önbelleğe alın.

Görev planlamayı yaptığınız yer Plan görünümüdür: aracın uçtuğu rota noktaları, kalkış, iniş ve eve dönüş öğeleri. Sol şeritteki **Plan** düğmesinden açın.

> **Alfa yazılım**
>
> MavCraft GCS alfa aşamasındadır. Yazmadan önce her görevi haritada ve listede kontrol edin ve önce simülatörde test edin.

## Genel bakış

![Plan görünümü: haritanın üst kısmında, Gürcistan'ın Mestia bölgesinin uydu görüntüsü üzerinde çizilmiş altı öğeli bir görev; altta görev listesi; araç çubuğunda Yaz düğmesi ile Görev, Sınır ve Rally sekmeleri](https://docs.uavmatrix.com/img/mavcraft/plan-overview.webp)

Harita ekranın üst kısmını kaplar. **Görev listesi** alt tarafta yer alır: her öğe için bir satır vardır. Satırda komut, parametreleri, konum, irtifa ve çerçeve, ayrıca bir önceki öğeden olan mesafe, eğim, yön ve tahmini süre yer alır. İlk satır **Ev**'dir ve her zaman oradadır.

Bir araç olmadan da planlama yapabilirsiniz. Hiçbir şey bağlı değilken rota noktaları ekleyebilir, taşıyabilir ve kaydedebilirsiniz. **Oku** ve **Yaz** için MavCraft'in görebildiği bir araç gerekir; bir araç bağlanana kadar bu düğmeler soluk görünür. Değiştirdiğiniz bir plan **Kaydedilmedi** işaretiyle gösterilir.

## Görev oluşturma

- **Rota noktası ekleyin:** haritaya tıklayın. Rota noktası görevin sonuna, araç çubuğunda ayarlanan varsayılan irtifa ve çerçeveyle eklenir.
- **Diğer öğeleri ekleyin:** araç çubuğundaki **+Kalkış**, **+Rota noktası**, **+İniş** veya **+RTL** düğmelerini kullanın ya da bir satırdaki **+** düğmesiyle o satırdan sonra bir öğe ekleyin.
- **Satırı düzenleyin:** komutunu listeden değiştirin ya da değerlerini satıra yazın.
- **Sırasını değiştirin:** bir satırı tutamacından tutup listede yeni bir yere sürükleyin. Ayrıca bir satır seçip **Yukarı taşı** ve **Aşağı taşı** oklarını da kullanabilirsiniz.
- **Silin:** bir satır seçip **Sil** tuşuna basın ya da satırdaki silme düğmesini kullanın.

**Ev** her zaman ilk sırada kalır. 0° 0° konumundaki bir rota noktasının konumu yoktur. MavCraft bunu böyle işaretler, çünkü ArduPilot onu "aracın şu an bulunduğu yer" olarak uçurur. Bu satırın işaretçisine tıklayın, sonra istediğiniz yere sürükleyin.

## Görevi araca yazma

![Görev listesi satırlarına yakından bakış; üstte Araç 1'e yazıldı rozeti ile Oku ve Yaz düğmeleri, altta Komut, P1'den P4'e, Enlem, Boylam ve İrtifa sütunları](https://docs.uavmatrix.com/img/mavcraft/plan-mission-list.webp)

Bağlı araca görevi göndermek için araç çubuğundaki **Yaz** düğmesine basın. **Oku** tam tersini yapar: aracın görevini haritaya yükler.

![Plan araç çubuğu: Görev, Sınır ve Rally sekmeleri, yeşil Araç 1'e yazıldı, 6 öğe, 19:16 rozeti ve Oku ve Yaz düğmeleri](https://docs.uavmatrix.com/img/mavcraft/plan-write-chip.webp)

Düğmelerin yanındaki rozet, aracın neye sahip olduğunu gösterir:

- **Araca yazılıyor, ilerleme çubuğuyla:** öğeler gönderiliyor. Rozet, gönderildikçe öğeleri sayar.
- **Araca yazıldı, öğe sayısı ve saatiyle:** araç bu plana sahip.
- **Henüz araçta değil:** ekrandaki plan, yazıldığından ya da okunduğundan beri değişti. Göndermek için **Yaz** düğmesine basın.
- **Başka bir plana sahip:** aracın planı başka bir yer kontrol istasyonundan ya da bir betikten değiştirildi. Aracın planını **Oku** ile yükleyin ya da bu planı **Yaz** ile gönderin.
- **Neden belirtilerek yazılamadı:** araç bir öğeyi reddetti. Neden, neyin yanlış olduğunu söyler; örneğin "geçersiz öğe" ya da "irtifa çerçevesi desteklenmiyor". Mesaja tıklayarak ilgili öğeyi seçin, değiştirin ve yeniden yazın.

## Görevi başlatma

Yazılmış görevi Uç görünümündeki **Araç** çekmecesinin **Eylemler** bölümünden başlatın. **Görevi başlat** çalışmadan önce onay ister. **Silahla ve görevi başlat**, araç silahlı değilse önce onu silahlar.

- **Görevi sürdür:** araç yolda durduysa, örneğin RTL ya da iniş sonrasında, Uç görünümündeki **Görevi sürdür** kartı seçtiğiniz bir rota noktasından devam etmeyi önerir. Rota noktasını oklarla ayarlayın, sonra devam edin. Henüz hiçbir rota noktasına ulaşılmadıysa kart görevin baştan başlayacağını yazar.
- **İnişi iptal et:** araç silahlıyken, AUTO modundayken ve bir iniş öğesi uçarken **İnişi iptal et** görünür. Aracı iniş iptal irtifasına çıkarır ve inişi yeniden uçurur. Yalnızca ArduPlane ve QuadPlane içindir.
- **Hızı değiştirin:** Uç görünümü, uçuş sırasında seyir hızını değiştirebilir. ArduPlane bunu AUTO, GUIDED veya AVOID_ADSB modunda kabul eder. Copter bunu AUTO, GUIDED, RTL, FOLLOW veya AVOID_ADSB modunda kabul eder. 5 m/s veya daha fazla bir yukarı artış için onay ister.
- **Buraya yörünge…:** haritada bir noktaya sağ tıklayın ve **Buraya yörünge…** seçeneğini seçerek yarıçapını, yönünü, hızını ve irtifasını ayarlayın. Yörünge çizebilen, uçan bir araç gerekir.

## Görev istatistikleri

Araç çubuğunun sonundaki öğe sayısı, görev istatistikleri panelini açar (ipucu metni: "Görev istatistiklerini göster"). Uçmadan önce görevin neleri gerektireceğini hesaplar.

![Uçuş süresi grubu: toplam 12:23, seyir 11:18, tırmanış 0:12, alçalma 0:53, bekleme ve gecikmeler 0:00 ve eve dönüş 0:00](https://docs.uavmatrix.com/img/mavcraft/plan-stats-flight-time.webp)

- **Uçuş süresi:** toplam süre ve bunun ne kadarının seyir, tırmanış, alçalma, bekleme ve gecikme ile eve dönüş olduğu.
- **Rota:** mesafe, bunun ne kadarının eve dönüş olarak uçulduğu, evden en uzak nokta ve evin üzerindeki ile yerin üzerindeki yükseklik.
- **Batarya:** harcanan şarj ve inişte kalan miktar. Bunun için **Kurulum › Batarya** bölümünde ayarlanmış batarya kapasitesi gerekir. Ortalama akım, bu aracın bir dakika veya daha uzun süren uçuşlarından gelir; ya da kendi değerinizi yazabilirsiniz.
- **Diğer:** fotoğraf öğesi sayısı, görevin nasıl bittiği ve tırmanış ile alçalma oranları.

Yerin üzerindeki yükseklikler için arazi yüksekliği gerekir; bu **Harita ayarları** altında ayarlanır. Bu olmadan MavCraft arazi yüksekliklerini evin üzerindeki yükseklik olarak sayar.

## Tarama, sınır ve rally

- **+Tarama:** bir tarama deseni ekler. **Izgara** bir alan üzerinde şerit şerit ileri geri uçar. **Koridor** bir yol, nehir veya enerji hattı boyunca şeritler uçar. **Yapı** bir bina ya da kule etrafında katman katman halkalar uçar. Tarama görevi uçamayan bir araç türü bu seçenekleri kullanılamaz olarak gösterir.
- **Sınır:** **Sınır** sekmesi, içeride kalma ve dışarıda kalma alanlarını ve dairelerini çizer. İçeride kalma alanları, aracın kalması gereken yerlerdir. Dışarıda kalma alanları, aracın girmemesi gereken yerlerdir. Aracın sınırda ne yapacağını **Güvenlik** çekmecesinde ayarlayın. Bkz. [Ayar çekmeceleri](https://docs.uavmatrix.com/tr/mavcraft/settings/).
- **Rally:** **Rally** sekmesi toplanma noktaları ekler. Her birini yerleştirmek için haritaya tıklayın.

![Plan araç çubuğunun Sınır sekmesi; Oku ve Yaz düğmeleri, dört düğme: İçeride kalma alanı, İçeride kalma dairesi, Dışarıda kalma alanı ve Dışarıda kalma dairesi; henüz bölge ayarlanmadığını belirten mesaj](https://docs.uavmatrix.com/img/mavcraft/plan-fence-tab.webp)

Sınır ve Rally sekmelerinin kendi **Oku**, **Yaz**, **Yükle** ve **Kaydet** düğmeleri vardır.

## Bu görevi çevrimdışı kullanım için önbelleğe al

**Bu görevi önbelleğe al** (araç çubuğundaki bulut simgesi), görevin çevresindeki harita karolarını ve araziyi indirir; böylece internet olmadan uçurabilirsiniz. Düğmedeki nokta, alanın önbelleğe alınıp alınmadığını gösterir: yeşil ise tamamı, sarı ise kısmen önbelleğe alınmış. **Plan › Bu görevi önbelleğe al** altındaki çevrimdışı uçuş öncesi öğesi, eksik olanları listeler.

Source: https://docs.uavmatrix.com/tr/mavcraft/plan/
