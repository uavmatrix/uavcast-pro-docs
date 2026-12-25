# Overlay peta

> Tampilkan ruang udara, bandara, radar hujan, angin, dan lalu lintas udara di peta MavCraft GCS, dapatkan kunci openAIP gratis, lalu atur label, garis arah, dan default perencanaan.

Bagian-bagian di tab **Peta** ini memilih apa yang digambar di atas peta. Untuk peta itu sendiri, lihat [Peta](https://docs.uavmatrix.com/id/mavcraft/settings/map/).

## Ruang udara dan bandara

![Bagian Ruang udara dan bandara: Ruang udara aktif, jenis Terlarang, Dibatasi, Bahaya, Terkendali, dan Lainnya, sembunyikan di atas 1500 m, isian, pemeriksaan misi, dan kolom untuk kunci openAIP](https://docs.uavmatrix.com/id/img/mavcraft/settings/map-airspace.webp)

Ruang udara memerlukan kunci gratis dari openAIP:

1. Buat akun di [openaip.net](https://www.openaip.net/) lalu masuk.
2. Buka profil Anda, lalu buka **API clients**.
3. Buat client lalu salin **API key**-nya.
4. Tempel di **Kunci openAIP** lalu klik **Simpan**.

Lalu pilih jenis yang ingin ditampilkan, dan sembunyikan ruang udara yang dimulai jauh di atas Anda dengan **Sembunyikan di atas**. **Pemeriksaan misi** memperingatkan di Rencana saat rute melintasi ruang udara atau mendekati bandara.

- **Ambil saat peta bergerak** memuat ruang udara untuk negara yang terlihat, dan menyimpannya untuk terbang luring.
- **File OpenAir** mengimpor file dari otoritas atau klub Anda. Tidak memerlukan kunci.
- **Bandara**, **Heliport**, dan **Lingkaran di sekitar bandara** tidak memerlukan kunci. Klik **Perbarui** sekali untuk mengunduh daftar bandara.

> **peringatan**
>
> Ini hanya untuk perencanaan. Selalu periksa peta resmi dan NOTAM sebelum terbang.

## Cuaca

![Bagian pertama Cuaca: radar hujan dengan sumber, opasitas, dan animasi, serta angin dengan ketinggian, gaya, kepadatan, bilah cuaca, dan prakiraan](https://docs.uavmatrix.com/id/img/mavcraft/settings/map-weather-radar.webp)

- **Tampilkan radar hujan:** hujan dua jam terakhir, yang bergerak. **Sumber radar** juga bisa diatur ke NEXRAD untuk Amerika Serikat, atau alamat Anda sendiri.
- **Tampilkan angin:** angin sebagai garis atau panah yang bergerak. **Ketinggian: Otomatis** mengikuti kendaraan Anda.
- **Bilah cuaca di peta:** penggeser untuk waktu dan ketinggian, langsung di peta.
- **Prakiraan:** angin hingga 12 jam ke depan.

![Bagian kedua Cuaca: lokasi untuk briefing lokasi peluncuran, Buka briefing, Tambah gadget cuaca, dan Batas saya untuk angin, hembusan, hujan, petir, suhu, dan indeks Kp](https://docs.uavmatrix.com/id/img/mavcraft/settings/map-weather-limits.webp)

**Buka briefing** menampilkan cuaca di lokasi peluncuran Anda per jam dan menyatakan **Go**, **Hati-hati**, atau **No-go** dengan membandingkannya dengan **Batas saya**. Atur batasnya dari manual drone Anda.

Peta angin gratis untuk penggunaan non-komersial. Pengguna komersial menambahkan kunci [Open-Meteo](https://open-meteo.com/en/pricing) miliknya sendiri di bagian bawah bagian ini.

## Lapisan plugin

Plugin bisa menambahkan lapisan peta sendiri, seperti NOTAM atau lalu lintas kapal. Setelah Anda memasang plugin, lapisan itu tercantum di sini dengan sakelar masing-masing. Lihat [Plugin](https://docs.uavmatrix.com/id/mavcraft/plugins/).

## Strip telemetri

![Bagian Strip telemetri: Tampilkan di tampilan Terbang aktif, ukuran teks Normal, dan kotak centang untuk setiap nilai](https://docs.uavmatrix.com/id/img/mavcraft/settings/map-tele-strip.webp)

Kartu kecil di tampilan Terbang yang berisi angka-angka terpenting. Pilih ukuran teks dan centang nilai yang Anda inginkan.

## Garis arah

![Bagian Garis arah: sakelar untuk garis heading, nav, waypoint, course, dan turn beserta warnanya, panjang garis, panah angin, detail saat kursor di atas, ikon kendaraan, dan ukuran ikon](https://docs.uavmatrix.com/id/img/mavcraft/settings/map-lines.webp)

Garis berwarna menunjukkan ke mana kendaraan menghadap dan ke mana ia pergi. **Legenda di peta** menampilkan nama garis di peta.

Bagian ini juga berisi **Panah angin**, rintangan dari sensor **proximitas**, detail yang terlihat saat Anda menggerakkan kursor di atas kendaraan, serta ukuran dan tampilan ikon kendaraan.

| Garis | Warna | Menunjukkan |
| --- | --- | --- |
| Heading | Merah | Ke mana hidung kendaraan menghadap |
| Nav | Hijau | Heading yang diinginkan autopilot |
| Waypoint | Oranye | Arah ke waypoint saat ini |
| Course | Hitam | Ke mana kendaraan benar-benar bergerak |
| Turn | Sian | Lengkung yang sedang dilalui sekarang |

## Label kendaraan

![Bagian Label kendaraan: Tampilkan diatur ke Armada, dengan Nama, Mode, Ketinggian, dan Baterai % dipilih](https://docs.uavmatrix.com/id/img/mavcraft/settings/map-vehicle-label.webp)

Label di atas setiap kendaraan. **Armada** menampilkan label saat ada lebih dari satu kendaraan. Klik nilai yang Anda inginkan di label. Nilai dari skrip Lua Anda sendiri juga muncul di sini:

```lua
gcs:send_named_float("TANK", 7.5)
```

## Lalu lintas ADS-B

![Bagian lalu lintas ADS-B: Tampilkan lalu lintas aktif, Tampilkan lalu lintas demo, callsign dan ketinggian, dan sumber lalu lintas Hanya kendaraan](https://docs.uavmatrix.com/id/img/mavcraft/settings/map-adsb.webp)

Menampilkan pesawat berawak di dekat Anda. **Sumber lalu lintas** adalah dari mana datanya berasal:

- **Hanya kendaraan:** penerima ADS-B di drone.
- **Penerima lokal (SBS):** dump1090, readsb, atau PiAware di jaringan Anda. Ketik alamat dan port-nya, biasanya `30003`.
- **Internet:** gratis, tetapi terlambat beberapa detik dan ada celahnya. Jangan pernah memakainya untuk menghindari tabrakan.

**Tampilkan lalu lintas demo** menampilkan pesawat rekaan, supaya Anda bisa melihat seperti apa tampilannya.

### Glider dan peringatan proximitas

![Glider (OGN) dengan Tampilkan glider dan paraglider mati, dan jarak peringatan proximitas: peringatan dalam 1000 m dan 150 m vertikal, saran dalam 3000 m dan 300 m vertikal](https://docs.uavmatrix.com/id/img/mavcraft/settings/map-ogn.webp)

- **Tampilkan glider dan paraglider:** menambahkan pelacak FLARM, FANET, dan OGN dari Open Glider Network, lewat internet.
- **Peringatan dalam** dan **Saran dalam:** seberapa dekat sebuah pesawat harus berada, ke samping dan dalam ketinggian, sebelum Anda diperingatkan. Anda juga mendapat peringatan saat jalurnya akan membawanya sedekat itu dalam 30 detik.

## Perencanaan

![Bagian Perencanaan: ketinggian default 30 m, ketinggian lepas landas 10 m, bingkai ketinggian Relatif, verifikasi tinggi mati, jenis waypoint Lurus, tahan posisi, radius penerimaan, dan kecepatan jelajah](https://docs.uavmatrix.com/id/img/mavcraft/settings/map-planning.webp)

Nilai awal untuk waypoint baru di [Rencana](https://docs.uavmatrix.com/id/mavcraft/plan/). Waypoint yang sudah ada tidak berubah.

- **Bingkai ketinggian:** ketinggian diukur dari apa: home, permukaan laut, atau tanah di bawahnya.
- **Verifikasi tinggi:** menjaga waypoint baru tetap pada ketinggian yang sama di atas tanah, juga di perbukitan.
- **Jenis waypoint:** **Lurus** terbang dari titik ke titik. **Spline** menerbangkan lengkung yang halus (ArduCopter dan Rover).
- **Radius penerimaan:** 0 memakai pengaturan kendaraan itu sendiri.
- **Kecepatan jelajah (untuk waktu):** hanya dipakai untuk menghitung waktu terbang.

## Info kursor

![Bagian Info kursor: kotak info kursor aktif, posisi Kursor dan koordinat Desimal](https://docs.uavmatrix.com/id/img/mavcraft/settings/map-cursor-info.webp)

Kotak kecil di peta Rencana yang berisi posisi dan ketinggian tanah di bawah mouse, serta jarak dari waypoint terakhir dan dari home. Kotak ini bisa mengikuti mouse atau tetap di sudut. **Koordinat** bisa berupa desimal, derajat-menit-detik, atau MGRS.

Source: https://docs.uavmatrix.com/id/mavcraft/settings/map-overlays/
