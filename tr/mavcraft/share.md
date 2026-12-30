# Paylaşım bağlantısı ve gizlilik

> MavCraft GCS paylaşım bağlantısının nasıl çalıştığı: bilgisayarınızda uçtan uca şifreleme, view.uavmatrix.com adresindeki UAVmatrix rölesinin verinizi okuyamaması, yalnızca izleme, bağlantının bitişi ve tam olarak neyin saklanıp saklanmadığı (GDPR).

**Paylaş** çekmecesi, haritanıza ve seçtiğiniz araçlara özel bir web bağlantısı oluşturur. Bağlantıyı gönderdiğiniz herkes, bir tarayıcıda, telefonda ya da bilgisayarda canlı olarak izleyebilir; hiçbir şey kurmadan. İzleyen kimse hiçbir şeyi kontrol edemez.

Bu sayfa bağlantının nasıl çalıştığını, ona hangi sunucunun aracılık ettiğini ve tam olarak neyin saklanıp saklanmadığını açıklar.

## Bağlantı oluşturma

Uç görünümünün sağ kenarındaki **Paylaş** sekmesini açın ve şunları seçin:

- **Başlık:** sayfanın üstünde gösterilir.
- **Araçlar:** tümü, sonradan bağlanan olanlar dahil, ya da yalnızca seçtikleriniz.
- **Ne paylaşılsın:** konum ve iz, irtifa ve hız, durum, görev ve sınır, video ve ev konumu. Ev varsayılan olarak kapalıdır. Kapalı bıraktığınız şey hiç gönderilmez.
- **Video kalitesi:** Otomatik, Düşük, Orta ya da Yüksek.
- **Bağlantı şu süre sonra biter:** 1, 4, 8 ya da 24 saat. Paylaşırken bir saat daha ekleyebilirsiniz; toplamda en fazla 24 saate kadar.
- **Aynı anda izleyen kişi:** varsayılan 25, en fazla 100.
- **MavCraft yeniden başladıktan sonra da paylaşmaya devam et:** bağlantı bilgisayarınızın anahtarlığında tutulur ve MavCraft yeniden başladığında geri gelir. Bu seçenek olmadan bağlantı, MavCraft kapandıktan yaklaşık 10 dakika sonra biter. Bu seçenekle yaklaşık 1 saat sonra biter.

**Paylaşmaya başla**'ya basın, sonra bağlantıyı kopyalayın ya da QR kodunu gösterin. **Paylaşımı durdur** bağlantıyı herkes için hemen sonlandırır.

## Nasıl çalışır

![MavCraft görünümü bilgisayarınızda şifreler ve kilitli veriyi view.uavmatrix.com adresindeki UAVmatrix rölesine gönderir. Röle, bağlantıyı açan tarayıcılara iletir. Anahtar yalnızca kendi gönderdiğiniz bağlantının içinde seyahat eder.](data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA4ODAgMzgwIiByb2xlPSJpbWciIGFyaWEtbGFiZWxsZWRieT0idCBkIiBmb250LWZhbWlseT0ic3lzdGVtLXVpLCAtYXBwbGUtc3lzdGVtLCBTZWdvZSBVSSwgUm9ib3RvLCBzYW5zLXNlcmlmIj4KICA8dGl0bGUgaWQ9InQiPkhvdyBhIE1hdkNyYWZ0IHNoYXJlIGxpbmsgd29ya3M8L3RpdGxlPgogIDxkZXNjIGlkPSJkIj5NYXZDcmFmdCBlbmNyeXB0cyB0aGUgdmlldyBvbiB5b3VyIGNvbXB1dGVyIGFuZCBzZW5kcyBvbmx5IGxvY2tlZCBkYXRhIHRvIHRoZSBVQVZtYXRyaXggcmVsYXkgYXQgdmlldy51YXZtYXRyaXguY29tLiBUaGUgcmVsYXkgcGFzc2VzIGl0IG9uIHRvIHRoZSBicm93c2VycyB0aGF0IG9wZW4gdGhlIGxpbmsuIFRoZSBrZXkgdHJhdmVscyBvbmx5IGluc2lkZSB0aGUgbGluayB5b3Ugc2VuZCB5b3Vyc2VsZiwgYWZ0ZXIgdGhlICMgc2lnbiwgYW5kIG5ldmVyIHJlYWNoZXMgdGhlIHJlbGF5LiBWaWV3ZXJzIGNhbiBvbmx5IHNlbmQgYSBrZWVwLWFsaXZlIHBpbmcgYmFjay48L2Rlc2M+CiAgPGRlZnM+CiAgICA8bWFya2VyIGlkPSJhIiB2aWV3Qm94PSIwIDAgMTAgMTAiIHJlZlg9IjkiIHJlZlk9IjUiIG1hcmtlcldpZHRoPSI3IiBtYXJrZXJIZWlnaHQ9IjciIG9yaWVudD0iYXV0by1zdGFydC1yZXZlcnNlIj48cGF0aCBkPSJNMCAwTDEwIDVMMCAxMHoiIGZpbGw9IiNmOTczMTYiLz48L21hcmtlcj4KICAgIDxtYXJrZXIgaWQ9ImciIHZpZXdCb3g9IjAgMCAxMCAxMCIgcmVmWD0iOSIgcmVmWT0iNSIgbWFya2VyV2lkdGg9IjciIG1hcmtlckhlaWdodD0iNyIgb3JpZW50PSJhdXRvLXN0YXJ0LXJldmVyc2UiPjxwYXRoIGQ9Ik0wIDBMMTAgNUwwIDEweiIgZmlsbD0iIzY0NzQ4YiIvPjwvbWFya2VyPgogICAgPG1hcmtlciBpZD0iayIgdmlld0JveD0iMCAwIDEwIDEwIiByZWZYPSI5IiByZWZZPSI1IiBtYXJrZXJXaWR0aD0iNyIgbWFya2VySGVpZ2h0PSI3IiBvcmllbnQ9ImF1dG8tc3RhcnQtcmV2ZXJzZSI+PHBhdGggZD0iTTAgMEwxMCA1TDAgMTB6IiBmaWxsPSIjMTZhMzRhIi8+PC9tYXJrZXI+CiAgPC9kZWZzPgogIDxyZWN0IHg9IjAiIHk9IjAiIHdpZHRoPSI4ODAiIGhlaWdodD0iMzgwIiByeD0iMTYiIGZpbGw9IiMwZjE3MmEiLz4KCiAgPCEtLSBNYXZDcmFmdCAtLT4KICA8cmVjdCB4PSIyNCIgeT0iOTYiIHdpZHRoPSIyMjAiIGhlaWdodD0iMTUwIiByeD0iMTIiIGZpbGw9IiMxZTI5M2IiIHN0cm9rZT0iI2Y5NzMxNiIgc3Ryb2tlLXdpZHRoPSIyIi8+CiAgPHRleHQgeD0iMTM0IiB5PSIxMjgiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNmOGZhZmMiIGZvbnQtc2l6ZT0iMTgiIGZvbnQtd2VpZ2h0PSI3MDAiPk1hdkNyYWZ0PC90ZXh0PgogIDx0ZXh0IHg9IjEzNCIgeT0iMTUwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LXNpemU9IjEzIj5vbiB5b3VyIGNvbXB1dGVyPC90ZXh0PgogIDx0ZXh0IHg9IjEzNCIgeT0iMTg2IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjZTJlOGYwIiBmb250LXNpemU9IjEzIj5NYWtlcyB0aGUgc2VjcmV0PC90ZXh0PgogIDx0ZXh0IHg9IjEzNCIgeT0iMjA2IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjZTJlOGYwIiBmb250LXNpemU9IjEzIj5FbmNyeXB0cyBldmVyeXRoaW5nIGhlcmU8L3RleHQ+CiAgPHRleHQgeD0iMTM0IiB5PSIyMjYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPihBRVMtMjU2LUdDTSk8L3RleHQ+CgogIDwhLS0gUmVsYXkgLS0+CiAgPHJlY3QgeD0iMzMwIiB5PSI5NiIgd2lkdGg9IjIyMCIgaGVpZ2h0PSIxNTAiIHJ4PSIxMiIgZmlsbD0iIzFlMjkzYiIgc3Ryb2tlPSIjNjQ3NDhiIiBzdHJva2Utd2lkdGg9IjIiLz4KICA8dGV4dCB4PSI0NDAiIHk9IjEyOCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2Y4ZmFmYyIgZm9udC1zaXplPSIxOCIgZm9udC13ZWlnaHQ9IjcwMCI+VUFWbWF0cml4IHJlbGF5PC90ZXh0PgogIDx0ZXh0IHg9IjQ0MCIgeT0iMTUwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LXNpemU9IjEzIj52aWV3LnVhdm1hdHJpeC5jb208L3RleHQ+CiAgPHRleHQgeD0iNDQwIiB5PSIxODYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPlBhc3NlcyBvbiBsb2NrZWQgZGF0YTwvdGV4dD4KICA8dGV4dCB4PSI0NDAiIHk9IjIwNiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2UyZThmMCIgZm9udC1zaXplPSIxMyI+SGFzIG5vIGtleSwgY2FuJ3QgcmVhZCBpdDwvdGV4dD4KICA8dGV4dCB4PSI0NDAiIHk9IjIyNiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2UyZThmMCIgZm9udC1zaXplPSIxMyI+RW5kcyB0aGUgbGluayBvbiB0aW1lPC90ZXh0PgoKICA8IS0tIFZpZXdlcnMgLS0+CiAgPHJlY3QgeD0iNjM2IiB5PSI5NiIgd2lkdGg9IjIyMCIgaGVpZ2h0PSIxNTAiIHJ4PSIxMiIgZmlsbD0iIzFlMjkzYiIgc3Ryb2tlPSIjMTZhMzRhIiBzdHJva2Utd2lkdGg9IjIiLz4KICA8dGV4dCB4PSI3NDYiIHk9IjEyOCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2Y4ZmFmYyIgZm9udC1zaXplPSIxOCIgZm9udC13ZWlnaHQ9IjcwMCI+UGVvcGxlIHdhdGNoaW5nPC90ZXh0PgogIDx0ZXh0IHg9Ijc0NiIgeT0iMTUwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LXNpemU9IjEzIj5hbnkgd2ViIGJyb3dzZXI8L3RleHQ+CiAgPHRleHQgeD0iNzQ2IiB5PSIxODYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPlVubG9jayB3aXRoIHRoZSBrZXk8L3RleHQ+CiAgPHRleHQgeD0iNzQ2IiB5PSIyMDYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPmZyb20gdGhlIGxpbms8L3RleHQ+CiAgPHRleHQgeD0iNzQ2IiB5PSIyMjYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPlZpZXcgb25seSwgbm8gY29udHJvbHM8L3RleHQ+CgogIDwhLS0gZGF0YSBhcnJvd3MgLS0+CiAgPGxpbmUgeDE9IjI0OCIgeTE9IjE1MCIgeDI9IjMyNCIgeTI9IjE1MCIgc3Ryb2tlPSIjZjk3MzE2IiBzdHJva2Utd2lkdGg9IjMiIG1hcmtlci1lbmQ9InVybCgjYSkiLz4KICA8dGV4dCB4PSIyODYiIHk9IjE0MCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2ZkYmE3NCIgZm9udC1zaXplPSIxMiI+bG9ja2VkPC90ZXh0PgogIDxsaW5lIHgxPSI1NTQiIHkxPSIxNTAiIHgyPSI2MzAiIHkyPSIxNTAiIHN0cm9rZT0iI2Y5NzMxNiIgc3Ryb2tlLXdpZHRoPSIzIiBtYXJrZXItZW5kPSJ1cmwoI2EpIi8+CiAgPHRleHQgeD0iNTkyIiB5PSIxNDAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNmZGJhNzQiIGZvbnQtc2l6ZT0iMTIiPmxvY2tlZDwvdGV4dD4KICA8bGluZSB4MT0iNjMwIiB5MT0iMjAwIiB4Mj0iNTU0IiB5Mj0iMjAwIiBzdHJva2U9IiM2NDc0OGIiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWRhc2hhcnJheT0iNSA0IiBtYXJrZXItZW5kPSJ1cmwoI2cpIi8+CiAgPHRleHQgeD0iNTkyIiB5PSIyMjAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiM5NGEzYjgiIGZvbnQtc2l6ZT0iMTIiPnBpbmcgb25seTwvdGV4dD4KCiAgPCEtLSBrZXkgcGF0aCAtLT4KICA8cGF0aCBkPSJNMTM0IDI1MCBWMzE2IEg3NDYgVjI1MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMTZhMzRhIiBzdHJva2Utd2lkdGg9IjIuNSIgc3Ryb2tlLWRhc2hhcnJheT0iNyA1IiBtYXJrZXItZW5kPSJ1cmwoI2spIi8+CiAgPHJlY3QgeD0iMjUwIiB5PSIzMDAiIHdpZHRoPSIzODAiIGhlaWdodD0iMzIiIHJ4PSIxNiIgZmlsbD0iIzA1MmUxNiIgc3Ryb2tlPSIjMTZhMzRhIi8+CiAgPHRleHQgeD0iNDQwIiB5PSIzMjEiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNiYmY3ZDAiIGZvbnQtc2l6ZT0iMTMiPllvdSBzZW5kIHRoZSBsaW5rIHlvdXJzZWxmOiB2aWV3LnVhdm1hdHJpeC5jb20vIzx0c3BhbiBmb250LXdlaWdodD0iNzAwIj5rZXk8L3RzcGFuPjwvdGV4dD4KICA8dGV4dCB4PSI0NDAiIHk9IjM1NiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iIzk0YTNiOCIgZm9udC1zaXplPSIxMiI+QnJvd3NlcnMgbmV2ZXIgc2VuZCB0aGUgcGFydCBhZnRlciAjIHRvIGEgc2VydmVyLCBzbyB0aGUga2V5IG5ldmVyIHJlYWNoZXMgdGhlIHJlbGF5LjwvdGV4dD4KCiAgPHRleHQgeD0iNDQwIiB5PSI0OCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2Y4ZmFmYyIgZm9udC1zaXplPSIyMCIgZm9udC13ZWlnaHQ9IjcwMCI+SG93IGEgc2hhcmUgbGluayB3b3JrczwvdGV4dD4KICA8dGV4dCB4PSI0NDAiIHk9IjcyIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LXNpemU9IjEzIj5DbG91ZGZsYXJlIHNpdHMgaW4gZnJvbnQgb2YgdGhlIHJlbGF5IGFuZCwgbGlrZSB0aGUgcmVsYXksIG9ubHkgZXZlciBzZWVzIGxvY2tlZCBkYXRhLjwvdGV4dD4KPC9zdmc+Cg==)

1. **MavCraft bilgisayarınızda bir sır üretir**: 22 rastgele karakter. Bundan MavCraft iki şey türetir: röleye bu bağlantının hangisi olduğunu söyleyen bir **kanal kimliği** ve veriyi kilitleyen bir **AES-256-GCM anahtarı**.
2. **MavCraft her şeyi bilgisayarınızda şifreler**: araçlar, görev, sınırlar ve video. Bunlardan hiçbiri bilgisayardan çıkmadan önce.
3. **Kilitli veri** `view.uavmatrix.com` adresindeki **UAVmatrix rölesine** gider; röle bunu o bağlantıyı izleyen herkese iletir. Röle yalnızca kanal kimliğine sahiptir. Anahtara asla sahip olmaz, bu yüzden konumları, adları, videoyu ya da paylaştığınız başka hiçbir şeyi okuyamaz.
4. **Bağlantıyı kendiniz gönderirsiniz**: sohbet, e-posta ya da QR kodu ile. `https://view.uavmatrix.com/#…` gibi görünür. Anahtar `#` işaretinden sonraki kısımdadır. Tarayıcılar bu kısmı hiçbir sunucuya göndermez; bu yüzden anahtar röleye, Cloudflare'e ya da aradaki hiç kimseye ulaşmaz.
5. **Tarayıcı, verinin kilidini bağlantıdaki anahtarla açar** ve haritayı, araçları ve videoyu gösterir.

### Yalnızca izleme

Bir izleyicinin tarayıcısı geri yalnızca bir şey gönderebilir: canlı kalma sinyali (keep-alive). Paylaşım bağlantısı üzerinden komut göndermenin, ayarları değiştirmenin ya da araca ulaşmanın bir yolu yoktur. MavCraft'ın kendisi yalnızca kaç kişinin izlediğini ve bağlantının ne zaman biteceğini bilir.

### Bağlantılar biter

Bir bağlantı, **Paylaşımı durdur**'a bastığınızda, süresi dolduğunda (en fazla 24 saat) ya da MavCraft 10 dakika boyunca kapalı kalırsa biter; **MavCraft yeniden başladıktan sonra da paylaşmaya devam et** seçeneğiyle bu süre 1 saattir. Sonra sayfa bağlantının bittiğini söyler. Biten bir bağlantı kimse tarafından yeniden açılamaz ya da geri getirilemez; bu yüzden yeniden paylaşmak istiyorsanız yeni bir bağlantı oluşturun.

### Röleyi kim işletir

Röleyi **UAVmatrix** işletir; UAVmatrix ise **Kodea Solutions Egeland ENK** tarafından yürütülür (Norveç, org. nr. 911 782 162). Röle, **Hetzner Online GmbH**'den kiralanmış bir sunucuda çalışır ve saldırılara karşı koruma için önünde **Cloudflare** bulunur. Cloudflare ve Hetzner, rölenin gördüğü gibi yalnızca şifreli paylaşım verisini görür.

Röle, UAVmatrix hizmetinin bir parçasıdır. MavCraft'ın kendisi ücretsiz ve açık kaynaklıdır; şifreleme kodu herkese açık [MavCraft deposunda](https://github.com/uavmatrix/mavcraft) (`crates/mavcraft-share`) bulunur.

## Gizlilik ve GDPR

Paylaşım bağlantısını, paylaştıklarınızı **göremeyeceğimiz** şekilde kurduk. Bağlantıyı paylaşan kişi ya da izleyenler hakkında kişisel veri tutmuyoruz. Hizmeti işletmek ve kötüye kullanıma karşı korumak için röle küçük miktarda teknik veri işler; bunlar burada eksiksiz listelenmiştir.

### Rölenin göremediği şeyler

- Araç konumları, izler, irtifalar, adlar, görevler, sınırlar, ev konumu ya da video. Bunlar, sahip olmadığımız bir anahtarla şifrelenmiştir.
- Bağlantının anahtarı ya da tam bağlantı.
- Paylaşımın başlığı.

### Bir bağlantı açıkken rölenin tuttukları

- Her açık bağlantının **kanal kimliği**; MavCraft'ın onu yönetmek için kullandığı gizli belirtecin özeti, ne zaman oluşturulduğu, ne zaman biteceği ve izleyici sınırı. Bu veri, röle yeniden başlarsa açık bağlantıların çalışmaya devam etmesi için yalnızca sunucunun diskinde (`shares.json`) saklanır. Anahtar ya da sizinle ilgili hiçbir şey içermez. Bağlantı bittiğinde silinir.
- Biten bir bağlantının **kimliği**, bitişinden sonra en fazla 25 saat boyunca tutulur; böylece kimse aynı kimlikle yeni bir bağlantı açamaz. Sonra silinir.
- Her türden **en yeni şifreli kare** (araçlar, görev, izler), yalnızca bellekte; bu sayede bağlantıyı açan biri haritayı hemen görür. Hâlâ şifrelidir ve bağlantı bittiğinde kaybolur.
- **IP adresleri, yalnızca bellekte;** bir adresin bir saatte kaç bağlantı oluşturabileceğini ve aynı anda açık tutabileceği görüntüleme sayısını sınırlamak için. Asla diske ya da günlüklere yazılmaz; görüntüleme kapandığında ya da bir saat sonra unutulur.

### Anonim kullanım sayıları

Röle, bir kişiyi, bağlantıyı ya da bir IP adresini tanımlayan hiçbir şey olmadan **günlük sayaçlar** tutar. Bunlar özelliğin kullanılıp kullanılmadığını ve iyi çalışıp çalışmadığını görmemize yardımcı olur:

- Oluşturulan bağlantılar, izlenen bağlantılar, bir bağlantının açılma sayısı, aynı anda en çok izleyen kişi ve bağlantıların ne kadar sürdüğü.
- Bağlantıların nasıl bittiği (durduruldu, süresi doldu ya da MavCraft kapandı).
- Gönderenin MavCraft sürümü ve işletim sistemi (örneğin `0.2.30`, `windows`).
- Gönderenin ve her izleyicinin **ülkesi**, iki harfle (örneğin `NO`). Cloudflare'in ülke başlığından gelir. IP adresi saklanmaz.
- İzleyicinin **cihaz türü** (telefon, tablet ya da masaüstü) ve **tarayıcısı** (Chrome, Edge, Safari, Firefox ya da diğer); tarayıcının User-Agent bilgisinden okunur. User-Agent'ın kendisi saklanmaz.
- Videonun paylaşılıp izlenip izlenmediği ve ne kadar şifreli verinin iletildiği.

Bu sayaçlar **400 gün** tutulur, sonra silinir. Yalnızca günlük toplamlar olduklarından, geriye dönük olarak sizinle ya da bir bağlantıyla ilişkilendirilemezler.

### Saklanmayan şeyler

- **Erişim günlüğü yok.** `view.uavmatrix.com` için web sunucusu erişim günlüğü kapalıdır.
- **Çerez ve izleme betiği yok** izleyici sayfasında. Yalnızca açık ya da koyu harita seçiminizi kendi tarayıcınızda (yerel depolama) hatırlar.
- **Hesap yok.** Paylaşmak ya da izlemek için oturum açmazsınız.

### Kullanılan diğer hizmetler

- **Cloudflare**, `view.uavmatrix.com` bağlantısını yönetir ve Cloudflare arkasındaki her web sitesinde olduğu gibi ziyaretçinin IP adresini görür. Yalnızca şifreli paylaşım verisini görür. Bkz. [Cloudflare'in gizlilik politikası](https://www.cloudflare.com/privacypolicy/).
- İzleyici sayfasındaki **harita kareleri**, doğrudan izleyicinin tarayıcısı tarafından [OpenFreeMap](https://openfreemap.org/) adresinden yüklenir. Herhangi bir harita hizmeti gibi, izleyicinin IP adresini ve gösterilen harita alanını görür.

### Haklarınız

Yukarıdaki teknik veriler için yasal dayanağımız, çalışan ve güvenli bir hizmeti işletme meşru menfaatimizdir (GDPR madde 6(1)(f)). Gönderenler ya da izleyiciler hakkında kişisel veri sakladığımız için, sizinle ilgili bakabileceğimiz, düzeltebileceğimiz ya da silebileceğimiz normalde bir şey yoktur. Sorularınız varsa [uavmatrix@uavmatrix.com](mailto:uavmatrix@uavmatrix.com) adresinden bize ulaşın ya da [UAVmatrix gizlilik politikasını](https://uavmatrix.com/privacy-policy) okuyun.

### Bağlantınızı gizli tutun

Bağlantıyı bilen herkes, bitene kadar izleyebilir; bu yüzden yalnızca güvendiğiniz kişilerle paylaşın. Bağlantı yanlış kişiye ulaşırsa, **Paylaşımı durdur**'a basın ve yeni bir bağlantı oluşturun.

Source: https://docs.uavmatrix.com/tr/mavcraft/share/
