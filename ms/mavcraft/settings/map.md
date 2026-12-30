# Peta

> Pilih pembekal peta dalam MavCraft GCS, hidupkan rupa bumi 3D dan visi sintetik, muat turun peta untuk terbang luar talian, dan tambah kunci Mapbox, Esri, MapTiler atau Google.

Tab **Peta** di tepi kanan menetapkan peta yang anda lihat. Untuk apa yang dilukis di atasnya, lihat [Overlay peta](https://docs.uavmatrix.com/ms/mavcraft/settings/map-overlays/). Semua tetapan terpakai kepada setiap peta: Terbang, Rancang, 3D dan peta dalam tetingkapnya sendiri.

## Pembekal peta

![Bahagian Peta: pembekal OpenStreetMap, jenis Jalan, peta gelap dimatikan, ketinggian Terrain Tiles dan rupa bumi untuk kenderaan dihidupkan](https://docs.uavmatrix.com/ms/img/mavcraft/settings/map-base.webp)

- **Pembekal:** OpenStreetMap berfungsi serta-merta. Sesetengah yang lain memerlukan kunci. Lihat [Kunci API](https://docs.uavmatrix.com/ms/mavcraft/settings/map/#api-keys).
- **Jenis:** jalan, satelit, hibrid atau rupa bumi, bergantung pada pembekal.
- **Peta gelap:** lebih selesa untuk mata pada waktu malam.
- **Ketinggian:** dari mana ketinggian tanah datang. Ia digunakan untuk ketinggian di bawah kursor, profil rupa bumi dalam Rancang dan paparan 3D.
- **Rupa bumi untuk kenderaan:** menghantar ketinggian tanah kepada kenderaan apabila ia memintanya, supaya susulan rupa bumi berfungsi tanpa fail rupa bumi pada kad SD-nya.

| Pembekal | Liputan | Perlu kunci | Muat turun untuk kegunaan luar talian |
| --- | --- | --- | --- |
| OpenStreetMap, OpenTopoMap | Seluruh dunia | Tidak | Tidak |
| Kartverket | Norway | Tidak | Ya |
| USGS National Map | Amerika Syarikat | Tidak | Ya |
| Esri, Mapbox, MapTiler | Seluruh dunia | Ya | Tidak, tetapi jubin yang pernah anda lihat kekal dalam cache |
| VWorld | Korea Selatan | Ya | Tidak |
| Pelayan jubin tersuai | Pilihan anda | Bergantung pada pelayan | Jika pelayan anda membenarkannya |

## Paparan 3D

![Bahagian paparan 3D: rupa bumi dari AWS Terrain Tiles, pembesaran, bangunan Tiada, bangunan OSM atau Google Photorealistic 3D, dan medan untuk token Cesium ion dan kunci Google Maps Platform](https://docs.uavmatrix.com/ms/img/mavcraft/settings/map-3d.webp)

Tukar antara 2D dan 3D dengan butang di bar atas. Paparan 3D adalah percuma. Peta anda dihamparkan di atas tanah.

- **Rupa bumi:** AWS Terrain Tiles tidak memerlukan kunci dan berfungsi luar talian untuk kawasan yang telah anda muat turun.
- **Pembesaran:** melukis bukit lebih tinggi, supaya tanah lebih mudah dibaca. Nombor kekal tepat.
- **Bangunan dan permukaan 3D:** bangunan ringkas memerlukan token Cesium ion percuma. Google Photorealistic 3D memerlukan kunci Google Maps Platform anda sendiri, dan Google mengenakan bayaran untuk penggunaannya.
- **Bajet sesi Google bulanan saya:** MavCraft memberi amaran apabila anda telah menggunakan 80 % daripadanya.

Kunci disimpan dalam rantai kunci komputer ini.

Untuk mendapatkan token Cesium ion, buat akaun di [ion.cesium.com](https://ion.cesium.com/), buka **Access Tokens** dan salin token lalai.

## Visi sintetik

![Bahagian Visi sintetik: Rupa bumi di belakang HUD dihidupkan, Tunjukkan paparan rupa bumi, medan pandangan Sepadan HUD, kecondongan kamera Tetap, laluan misi dan kenderaan lain dihidupkan](https://docs.uavmatrix.com/ms/img/mavcraft/settings/map-synth.webp)

Memaparkan rupa bumi di hadapan seperti yang dilihat dari kenderaan.

- **Rupa bumi di belakang HUD:** digunakan apabila tiada video di bawah HUD.
- **Tunjukkan paparan rupa bumi:** membuka rupa bumi seolah-olah ia kamera.
- **Medan pandangan** dan **Kecondongan kamera:** tetapkannya seperti kamera sebenar anda, supaya kedua-dua gambar sepadan.
- **Laluan misi** dan **Kenderaan lain dan trafik:** lukiskannya dalam gambar rupa bumi.

Visi sintetik ialah bantuan, bukan penderia. Ia tidak menunjukkan pokok, kren atau talian kuasa.

## Peta luar talian

![Bahagian Peta luar talian: cache semakan, Lorek kawasan tanpa cache Luar talian, dan butang Tambah kawasan, Import dan Eksport](https://docs.uavmatrix.com/ms/img/mavcraft/settings/map-offline.webp)

Muat turun satu kawasan di rumah, kemudian terbang tanpa internet.

1. Pilih pembekal yang membenarkan muat turun, seperti Kartverket, USGS atau pelayan jubin anda sendiri.
2. Klik **Tambah kawasan** dan lukis kawasan itu pada peta.
3. Tetapkan **Tahap zum**. Nombor yang lebih tinggi memberi lebih banyak perincian dan muat turun yang lebih besar. Klik **Muat turun**.

**Lorek kawasan tanpa cache** melukis corak di atas bahagian peta yang akan kosong tanpa internet. **Import** membuka fail MBTiles atau pek jubin dari komputer lain. **Eksport** menyimpan satu.

## Kunci API

![Bahagian Kunci API dengan medan kosong untuk Mapbox, Esri, MapTiler dan VWorld](https://docs.uavmatrix.com/ms/img/mavcraft/settings/map-tokens.webp)

Tampal kunci untuk pembekal yang anda mahu guna, kemudian pilihnya di bawah **Pembekal**. Kunci kekal di komputer ini.

- **Mapbox:** [account.mapbox.com](https://account.mapbox.com/) › **Tokens**. Guna token awam yang bermula dengan `pk.`
- **Esri:** kunci API dari [ArcGIS Location Platform](https://location.arcgis.com/).
- **MapTiler:** [cloud.maptiler.com](https://cloud.maptiler.com/) › **API keys**.
- **VWorld:** [vworld.kr](https://www.vworld.kr/).

## Gaya Mapbox

![Bahagian gaya Mapbox dengan medan Akaun dan Gaya](https://docs.uavmatrix.com/ms/img/mavcraft/settings/map-mapbox.webp)

Guna peta yang anda buat dalam Mapbox Studio. Dalam Studio, buka menu **Kongsi** gaya dan lihat URL gaya. Ia mengandungi kedua-dua nilai:

```text
mapbox://styles/<account>/<style>
```

Kemudian pilih Mapbox sebagai pembekal dan **Tersuai** sebagai jenis.

## Pelayan jubin tersuai

![Bahagian Pelayan jubin tersuai dengan medan URL, medan atribusi dan butang Guna jubin tersuai](https://docs.uavmatrix.com/ms/img/mavcraft/settings/map-custom.webp)

Taip alamat pelayan jubin anda sendiri dan klik **Guna jubin tersuai**.

- `{z}`, `{x}` dan `{y}` ialah tahap zum, lajur dan baris.
- `{-y}` untuk pelayan yang mengira baris dari bawah (TMS).
- `{s}` untuk pelayan dengan subdomain a, b dan c.

```text
https://tiles.example.com/{z}/{x}/{y}.png
http://192.168.1.10:8080/styles/basic/{z}/{x}/{y}.png
https://{s}.tiles.example.com/{z}/{x}/{-y}.png
```

## Cache jubin

![Bahagian Cache jubin: Cache cakera maksimum 1024 MB dan Cache memori maksimum 128 MB](https://docs.uavmatrix.com/ms/img/mavcraft/settings/map-cache.webp)

Berapa banyak ruang yang boleh digunakan oleh jubin peta semasa anda menyemak imbas. Kawasan luar talian yang telah anda muat turun tidak dikira, dan tidak pernah dibuang oleh had ini.

Source: https://docs.uavmatrix.com/ms/mavcraft/settings/map/
