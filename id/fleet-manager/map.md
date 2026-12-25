# Peta langsung

> Pantau setiap drone di armada Anda di satu peta langsung dengan cincin status, garis heading, jejak 5 menit, mode ikuti, dan lapisan ruang udara OpenAIP.

**Peta armada** (bilah samping **Ringkasan → Peta armada**) menampilkan setiap drone di organisasi yang dipilih dalam satu peta, diperbarui langsung saat telemetri masuk. Peta ini dibuat untuk ruang kontrol: biarkan terbuka dan Anda bisa melihat sekilas pesawat mana yang sedang di udara, ke arah mana mereka menuju, dan mana yang perlu perhatian.

![Peta armada dengan banyak penanda drone berwarna, garis heading, dan jejak penerbangan di atas suatu wilayah](https://docs.uavmatrix.com/img/screenshots/fleet-manager/map.webp)

*Peta armada dengan gaya Dark di atas Port of Rotterdam: setiap drone dengan warnanya sendiri, garis heading dan jejak, serta penanda abu-abu luring yang diberi label berapa lama lalu terakhir terlihat.*

## Membaca penanda

Setiap drone digambar dengan warnanya sendiri, dengan ikon sesuai jenis kendaraannya: quadcopter, heksakopter, pesawat, VTOL, rover, kapal, atau kapal selam. Cincin dan lencana di sekitar penanda menandai masalah:

| Pada penanda | Arti |
| --- | --- |
| Warna drone, tanpa cincin | Daring dan sehat. |
| Penanda abu-abu, cincin putus-putus abu-abu dan lencana jam | **LURING**: tidak ada data yang diterima selama 20 detik. |
| Cincin oranye dengan lencana **!** | **TANPA MAVLINK**: UAVcast-Pro daring tetapi tidak menerima telemetri dari flight controller selama 10 detik. Periksa koneksi flight controller. |
| Cincin merah putus-putus | **GPS hilang**: tidak ada satelit atau tidak ada fix. |
| Cincin kuning putus-putus | **GPS LEMAH**: kurang dari 6 satelit atau hanya fix 2D. |
| Penanda **H** | Posisi home drone, diatur saat drone di-arm. Arahkan kursor untuk melihat ketinggiannya (AMSL). |

Status armed atau disarmed tidak ditampilkan oleh penanda itu sendiri. Buka popup, atau gunakan [panel kontrol](https://docs.uavmatrix.com/id/fleet-manager/fleet/remote-control/), untuk melihat **Armed**.

Label di samping penanda berbunyi `Name • FLIGHTMODE`, dengan **TANPA MAVLINK**, **TANPA GPS** atau **GPS LEMAH** ditambahkan saat berlaku, atau `Name • OFFLINE • 5 mins ago` untuk drone luring.

### Garis heading dan jejak

- **Garis heading** adalah garis putus-putus dengan warna drone yang menunjuk ke arah hidung drone. Garis ini disembunyikan saat drone luring.
- **Jejak penerbangan** menampilkan **5 menit** terakhir jalurnya, sebagai garis putus-putus dengan warna drone (abu-abu saat luring). Titik baru ditambahkan sekitar setiap 11 m pergerakan.

## Popup drone

Pilih penanda untuk membuka popup-nya: nama, organisasi dan status, lalu **Baterai**, **Ketinggian**, **Mode**, **Armed**, **GPS** (satelit dan jenis fix: No Fix, 2D, 3D, DGPS atau RTK), **Sinyal** dan, saat luring, **Terakhir terlihat**. Pesan status terbaru dari flight controller juga muncul, dan ini sering menjadi cara tercepat untuk membaca kegagalan pra-arm.

**Sinyal** adalah waktu pulang-pergi antara Fleet Manager dan drone, diukur setiap 10 detik: sangat baik di bawah 100 md, baik di bawah 300 md, cukup di bawah 600 md, buruk di atas itu atau setelah tiga ping yang tidak terjawab.

![Popup drone di peta dengan baris baterai, ketinggian, mode, armed, GPS dan sinyal serta tombol Ikuti, Riwayat dan Kontrol](https://docs.uavmatrix.com/img/screenshots/fleet-manager/map--popup.webp)

*Popup untuk drone survei yang sudah di-arm dalam AUTO: Baterai 71%, Ketinggian 85,5 m, GPS 20 satelit (3D), Sinyal 61 md (Sangat baik), dengan Ikuti, Riwayat dan Kontrol.*

Tiga tombol:

- **Ikuti** menjaga drone tetap terlihat. Lihat di bawah.
- **Riwayat** membuka [riwayat penerbangan](https://docs.uavmatrix.com/id/fleet-manager/map/flight-history/) untuk drone ini.
- **Kontrol** membuka [Panel Kontrol UAV](https://docs.uavmatrix.com/id/fleet-manager/fleet/remote-control/).

## Ikuti drone

Pilih **Ikuti** di popup. Peta akan memperbesar (minimal ke tingkat zoom 14) dan memusatkan pandangan pada drone, lalu menggeser peta hanya saat drone mendekati tepi layar, sehingga peta tidak bergetar. Banner **Mengikuti *nama*** muncul; pilih **X**-nya, atau **Berhenti mengikuti**, untuk menghentikan. Membuka **Riwayat** juga menghentikan pengikutan.

![Peta yang mengikuti satu drone dengan banner Mengikuti di bagian atas](https://docs.uavmatrix.com/img/screenshots/fleet-manager/map--follow.webp)

*Mode ikuti pada pesawat sayap tetap yang memetakan koridor, dengan banner Mengikuti dan jejaknya di belakang.*

## Drone tanpa GPS

Drone yang daring tetapi belum memiliki posisi tercantum dalam kotak **drone tanpa GPS** di peta. Pilih salah satu untuk membuka panel kontrolnya. Penghitung **n drone di peta** memberi tahu berapa banyak yang sudah diplot.

## Pengaturan peta

Pilih tombol roda gigi di kanan atas untuk membuka **Pengaturan peta**. Pilihan Anda disimpan di browser ini.

| Bagian | Opsi | Bawaan |
| --- | --- | --- |
| **Overlay** | **Lapisan ruang udara**: ruang udara terbatas, bandara, heliport | Mati |
| **Filter drone** | **Semua drone**, **Hanya daring** atau **Hanya luring** | Semua drone |
| **Opsi penanda** | **Garis heading** | Aktif |
|  | **Tooltip penanda**: label nama pada penanda | Aktif |
|  | **Selalu terlihat**: tampilkan label terus-menerus, bukan saat kursor diarahkan | Aktif |
|  | **Jejak penerbangan**: jalur penerbangan terbaru (5 menit terakhir) | Aktif |
| **Gaya peta** | **Satelit**, **Terang** atau **Gelap** | Gelap |

![Panel Pengaturan peta dengan overlay, filter drone, opsi penanda, dan gaya peta](https://docs.uavmatrix.com/img/screenshots/fleet-manager/map--settings.webp)

*Panel Pengaturan peta dengan Lapisan ruang udara aktif, Filter drone diatur ke Hanya daring, dan Gaya peta Satelit.*

> **Untuk peta yang ramai**
>
> Jika ada 20 drone lebih di satu area, matikan **Selalu terlihat** agar label hanya muncul saat kursor diarahkan, dan gunakan **Hanya daring** untuk menyembunyikan pesawat yang sedang parkir.

## Lapisan ruang udara

**Lapisan ruang udara** menggambar ruang udara terbatas, bandara, dan heliport dari OpenAIP di atas peta. Lapisan ini muncul mulai dari tingkat zoom 7 atau lebih dekat. Ini adalah satu lapisan gabungan; Anda tidak dapat mengaktifkan kategori secara terpisah.

> **Bukan pengganti pemeriksaan ruang udara resmi**
>
> Lapisan ruang udara hanya untuk gambaran situasi. Periksa NOTAM dan peta drone nasional Anda atau layanan UTM sebelum setiap penerbangan.

Source: https://docs.uavmatrix.com/id/fleet-manager/map/
