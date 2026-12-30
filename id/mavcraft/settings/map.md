# Peta

> Pilih penyedia peta di MavCraft GCS, nyalakan medan 3D dan penglihatan sintetis, unduh peta untuk terbang luring, dan tambahkan kunci Mapbox, Esri, MapTiler, atau Google.

Tab **Peta** di tepi kanan mengatur peta yang Anda lihat. Untuk apa yang digambar di atasnya, lihat [Overlay peta](https://docs.uavmatrix.com/id/mavcraft/settings/map-overlays/). Semua pengaturan berlaku untuk setiap peta: Terbang, Rencana, 3D, dan peta di jendelanya sendiri.

## Penyedia peta

![Bagian Peta: penyedia OpenStreetMap, jenis Jalan, peta gelap mati, elevasi Terrain Tiles, dan terrain untuk kendaraan aktif](https://docs.uavmatrix.com/id/img/mavcraft/settings/map-base.webp)

- **Penyedia:** OpenStreetMap langsung bisa dipakai. Beberapa lainnya memerlukan kunci. Lihat [Kunci API](https://docs.uavmatrix.com/id/mavcraft/settings/map/#api-keys).
- **Jenis:** jalan, satelit, hibrida, atau terrain, tergantung pada penyedianya.
- **Peta gelap:** lebih nyaman untuk mata di malam hari.
- **Elevasi:** dari mana ketinggian tanah berasal. Nilai ini dipakai untuk ketinggian di bawah kursor, profil medan di Rencana, dan tampilan 3D.
- **Terrain untuk kendaraan:** mengirim ketinggian tanah ke kendaraan saat diminta, sehingga pengikutan terrain (terrain following) bisa bekerja tanpa file terrain di kartu SD-nya.

| Penyedia | Cakupan | Perlu kunci | Unduh untuk pemakaian luring |
| --- | --- | --- | --- |
| OpenStreetMap, OpenTopoMap | Dunia | Tidak | Tidak |
| Kartverket | Norwegia | Tidak | Ya |
| USGS National Map | Amerika Serikat | Tidak | Ya |
| Esri, Mapbox, MapTiler | Dunia | Ya | Tidak, tetapi tile yang sudah Anda lihat tetap tersimpan di cache |
| VWorld | Korea Selatan | Ya | Tidak |
| Server tile kustom | Pilihan Anda | Tergantung server | Jika server Anda mengizinkan |

## Tampilan 3D

![Bagian tampilan 3D: medan dari AWS Terrain Tiles, pembesaran, bangunan Tidak ada, OSM buildings atau Google Photorealistic 3D, dan kolom untuk token Cesium ion serta kunci Google Maps Platform](https://docs.uavmatrix.com/id/img/mavcraft/settings/map-3d.webp)

Beralih antara 2D dan 3D dengan tombol di bilah atas. Tampilan 3D itu sendiri gratis. Peta Anda dihamparkan di atas tanah.

- **Terrain:** AWS Terrain Tiles tidak memerlukan kunci dan bisa dipakai luring untuk area yang sudah Anda unduh.
- **Pembesaran:** menggambar bukit lebih tinggi supaya tanah lebih mudah dibaca. Angkanya tetap benar.
- **Bangunan dan permukaan 3D:** bangunan sederhana memerlukan token Cesium ion gratis. Google Photorealistic 3D memerlukan kunci Google Maps Platform milik Anda sendiri, dan Google menagih Anda atas pemakaiannya.
- **Anggaran sesi Google bulanan saya:** MavCraft memperingatkan Anda saat Anda sudah memakai 80 % darinya.

Kunci disimpan di keychain komputer ini.

Untuk mendapatkan token Cesium ion, buat akun di [ion.cesium.com](https://ion.cesium.com/), buka **Access Tokens**, lalu salin token default.

## Penglihatan sintetis

![Bagian Penglihatan sintetis: Medan di balik HUD aktif, Tampilkan tampilan medan, sudut pandang Sesuai HUD, kemiringan kamera Tetap, jalur misi dan kendaraan lain aktif](https://docs.uavmatrix.com/id/img/mavcraft/settings/map-synth.webp)

Menampilkan medan di depan seperti dilihat dari kendaraan.

- **Medan di balik HUD:** dipakai saat tidak ada video di bawah HUD.
- **Tampilkan tampilan medan:** membuka medan seolah-olah itu kamera.
- **Sudut pandang** dan **Kemiringan kamera:** atur sesuai kamera asli Anda, supaya kedua gambar cocok.
- **Jalur misi** dan **Kendaraan lain dan lalu lintas:** menggambarnya di gambar medan.

Penglihatan sintetis adalah alat bantu, bukan sensor. Ia tidak menampilkan pohon, crane, atau kabel listrik.

## Peta luring

![Bagian Peta luring: cache penelusuran, Beri arsir area yang belum tersimpan Luring, dan tombol Tambah area, Impor, dan Ekspor](https://docs.uavmatrix.com/id/img/mavcraft/settings/map-offline.webp)

Unduh area di rumah, lalu terbang tanpa internet.

1. Pilih penyedia yang mengizinkan unduhan, misalnya Kartverket, USGS, atau server tile Anda sendiri.
2. Klik **Tambah area** lalu gambar area di peta.
3. Atur **Tingkat zoom**. Angka yang lebih tinggi memberi detail lebih banyak dan unduhan lebih besar. Klik **Unduh**.

**Beri arsir area yang belum tersimpan** menggambar pola di bagian peta yang akan kosong tanpa internet. **Impor** membuka file MBTiles atau paket tile dari komputer lain. **Ekspor** menyimpannya.

## Kunci API

![Bagian Kunci API dengan kolom kosong untuk Mapbox, Esri, MapTiler, dan VWorld](https://docs.uavmatrix.com/id/img/mavcraft/settings/map-tokens.webp)

Tempel kunci untuk penyedia yang ingin Anda pakai, lalu pilih di bawah **Penyedia**. Kunci tetap berada di komputer ini.

- **Mapbox:** [account.mapbox.com](https://account.mapbox.com/) › **Tokens**. Pakai token publik yang dimulai dengan `pk.`
- **Esri:** kunci API dari [ArcGIS Location Platform](https://location.arcgis.com/).
- **MapTiler:** [cloud.maptiler.com](https://cloud.maptiler.com/) › **API keys**.
- **VWorld:** [vworld.kr](https://www.vworld.kr/).

## Gaya Mapbox

![Bagian gaya Mapbox dengan kolom Account dan Style](https://docs.uavmatrix.com/id/img/mavcraft/settings/map-mapbox.webp)

Pakai peta yang sudah Anda buat di Mapbox Studio. Di Studio, buka menu **Share** pada gaya itu dan lihat URL gayanya. URL itu berisi kedua nilai:

```text
mapbox://styles/<account>/<style>
```

Lalu pilih Mapbox sebagai penyedia dan **Kustom** sebagai jenisnya.

## Server tile kustom

![Bagian Server tile kustom dengan kolom URL, kolom atribusi, dan tombol Pakai tile kustom](https://docs.uavmatrix.com/id/img/mavcraft/settings/map-custom.webp)

Ketik alamat server tile Anda sendiri lalu klik **Pakai tile kustom**.

- `{z}`, `{x}`, dan `{y}` adalah tingkat zoom, kolom, dan baris.
- `{-y}` untuk server yang menghitung baris dari bawah (TMS).
- `{s}` untuk server dengan subdomain a, b, dan c.

```text
https://tiles.example.com/{z}/{x}/{y}.png
http://192.168.1.10:8080/styles/basic/{z}/{x}/{y}.png
https://{s}.tiles.example.com/{z}/{x}/{-y}.png
```

## Cache tile

![Bagian Cache tile: Cache disk maks 1024 MB dan Cache memori maks 128 MB](https://docs.uavmatrix.com/id/img/mavcraft/settings/map-cache.webp)

Berapa banyak ruang yang boleh dipakai tile peta saat Anda menjelajah. Area luring yang sudah Anda unduh tidak dihitung, dan tidak pernah dihapus oleh batas ini.

Source: https://docs.uavmatrix.com/id/mavcraft/settings/map/
