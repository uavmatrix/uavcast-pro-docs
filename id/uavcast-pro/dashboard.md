# Dasbor

> Baca dasbor UAVcast-Pro untuk memeriksa flight controller, GPS, baterai, link stasiun darat, seluler, VPN, RTK, video, serta daya, suhu, dan throttling Raspberry Pi.

Dasbor adalah daftar periksa sebelum terbang untuk komputer pendamping. Satu kartu status memberi tahu Anda apakah flight controller, GPS, baterai, link stasiun darat, modem, VPN, RTK, video, dan catu daya dalam kondisi baik, dengan ringkasan seperti *Semua sistem normal* atau *2 masalah*. Di bawahnya ada informasi sistem, lalu lintas jaringan, memori, dan penyimpanan. Buka **Dashboard** di bilah samping.

![Dasbor UAVcast-Pro dengan kartu status yang menampilkan 2 masalah, informasi sistem dengan suhu, dan grafik lalu lintas jaringan](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/dashboard.webp)

*Dasbor pada unit uji: dua masalah (tanpa fix GPS, VPN tidak terhubung), informasi sistem, dan lalu lintas jaringan.*

## Kartu status

Kartu ini memiliki tiga kelompok. Setiap baris memiliki titik berwarna: hijau berarti baik, kuning berarti peringatan, merah berarti masalah.

| Baris | Contoh nilai | Yang harus dilakukan jika tidak hijau |
| --- | --- | --- |
| **Flight controller** | *Armed*, *Disarmed*, *Tautan berhenti*, *Menghubungkan...* | Lihat [Flight controller](https://docs.uavmatrix.com/id/uavcast-pro/flight-controller/). |
| **GPS** | *Fix 3D · 14 satelit*, *RTK fixed*, *Tanpa fix*, *Tanpa GPS* | Tunggu fix di area terbuka, atau periksa pengkabelan GPS. |
| **Baterai** | tegangan dan persentase | Isi daya atau periksa pengaturan battery monitor flight controller. |
| **Stasiun darat** | *Mengirim ke 2 · 16 paket/s*, *Tidak mengirim*, *1 diatur · menunggu flight controller*, *Belum diatur* | Lihat [Stasiun kontrol darat](https://docs.uavmatrix.com/id/uavcast-pro/ground-stations/). |
| **Seluler** | operator dan sinyal, *Modem tidak terdeteksi* | Lihat [Modem seluler](https://docs.uavmatrix.com/id/uavcast-pro/connectivity/cellular-modem/). |
| **VPN** | *Terhubung*, *Tidak terhubung*, *Dimatikan* | Lihat [VPN](https://docs.uavmatrix.com/id/uavcast-pro/connectivity/vpn/). |
| **Koreksi RTK** | *Menghubungkan...*, *Galat - periksa pengaturan*, *Dimatikan* | Lihat [NTRIP / RTK](https://docs.uavmatrix.com/id/uavcast-pro/flight-controller/ntrip-rtk/). |
| **Video** | *Berjalan*, *Berhenti*, *Dimatikan* | Lihat [Kamera](https://docs.uavmatrix.com/id/uavcast-pro/camera/). |
| **DNS Dinamis** | *Berjalan*, *Dimatikan* | Lihat [DNS dinamis](https://docs.uavmatrix.com/id/uavcast-pro/connectivity/dynamic-dns/). |
| **Catu daya** | *Stabil*, *Tegangan terlalu rendah - gunakan catu daya yang lebih kuat*, *Diperlambat (panas atau daya)*, *Tegangan turun sejak dinyalakan* | Lihat [Daya](https://docs.uavmatrix.com/id/uavcast-pro/dashboard/#power-and-temperature). |

*Layanan gagal - memulai ulang* pada baris mana pun berarti layanan mengalami crash dan sedang dimulai ulang secara otomatis. Jika pesan ini terus muncul, unduh log dari **Aplikasi → Perekaman**.

## Daya dan suhu

Di Raspberry Pi, **Informasi sistem** menampilkan **Daya**, **throttling CPU**, dan **Suhu**:

- **Tegangan terlalu rendah - gunakan catu daya yang lebih kuat**: Pi saat ini kekurangan tegangan. Hal ini menyebabkan reset USB, sehingga modem atau flight controller bisa terputus. Perbaiki catu daya sebelum terbang.
- **Tegangan turun sejak dinyalakan**: kejadian ini pernah terjadi sejak perangkat dinyalakan. Sering disebabkan oleh lonjakan transmisi modem.
- **Diperlambat (panas atau daya)**: CPU di-throttle. Encoding video yang paling terdampak lebih dulu. Pasang heatsink atau aliran udara, atau perbaiki catu daya.

Bilah suhu berubah merah saat Pi mendekati titik throttling-nya.

## Kartu lainnya

| Kartu | Menampilkan |
| --- | --- |
| **Informasi sistem** | **Sistem operasi**, **Perangkat keras** (CPU dan core), **Waktu aktif**, daya, dan **Suhu**. |
| **Lalu lintas jaringan** | Total dan laju data yang diterima serta dikirim per antarmuka. Pilih jumlah sampel dari **50 terakhir** sampai **1000 terakhir**. Berguna untuk memeriksa seberapa besar video memakai modem. |
| **Penggunaan memori** | **Total**, **Terpakai**, dan **Bebas**. Data dikumpulkan setiap 10 detik. |
| **Penyimpanan** | **Total**, **Terpakai**, dan **Bebas** per partisi. |

Grafik membutuhkan beberapa menit data setelah boot sebelum menampilkan apa pun.

## Tur panduan

Saat pertama kali membuka antarmuka web, tur akan menawarkan untuk memandu Anda melalui halaman-halaman utama. Anda bisa memilih **Lewati tur** atau **Jangan tampilkan lagi**. Mulai lagi dari **Aplikasi → Pengaturan → Ikuti tur**.

Masalah daya secara rinci: [Tegangan rendah dan throttling](https://docs.uavmatrix.com/id/troubleshooting/undervoltage-and-throttling/).

Source: https://docs.uavmatrix.com/id/uavcast-pro/dashboard/
