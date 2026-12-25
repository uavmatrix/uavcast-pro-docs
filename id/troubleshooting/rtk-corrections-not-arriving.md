# Koreksi RTK tidak sampai

> NTRIP macet di Menghubungkan, tidak ada RTCM yang diteruskan, atau tidak ada RTK Fixed? Periksa host caster, port, mountpoint, kredensial, GGA upstream, dan receiver GPS.

Di **Flight controller → NTRIP / RTK**, statusnya tidak mencapai **Mengalirkan koreksi**, **Pesan RTCM diteruskan** tetap di nol, atau koreksi mengalir tetapi flight controller tidak pernah melewati **Fix 3D** atau **RTK float**.

Rantai ini punya empat tahap: internet → caster → UAVcast-Pro → flight controller → receiver GPS. Cari tahap pertama yang rusak.

![Tab NTRIP / RTK dengan panel status, penghitung, dan baris respons caster, serta kartu Kualitas GPS](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller--ntrip.webp)

*Flight controller → NTRIP / RTK pada unit tanpa caster yang dikonfigurasi: status Dinonaktifkan, penghitung nol, dan Respons caster kosong. Kondisi sehat adalah Mengalirkan koreksi, respons caster 200, dan penghitung yang terus naik.*

| Yang Anda lihat | Kemungkinan penyebab | Mulai di |
| --- | --- | --- |
| Status Menghubungkan atau Galat, tanpa respons caster | Host atau port salah, ketidaksesuaian TLS, atau tidak ada internet | [Pemeriksaan 1](https://docs.uavmatrix.com/id/troubleshooting/rtk-corrections-not-arriving/#check-1) |
| Respons caster 401 Unauthorized | Nama pengguna, kata sandi, atau mountpoint salah | [Pemeriksaan 2](https://docs.uavmatrix.com/id/troubleshooting/rtk-corrections-not-arriving/#check-2) |
| Log menyebut caster returned sourcetable | Nama mountpoint salah | [Pemeriksaan 2](https://docs.uavmatrix.com/id/troubleshooting/rtk-corrections-not-arriving/#check-2) |
| Terhubung, tetapi tidak ada data RTCM, dan menyambung ulang setiap beberapa detik | Caster memerlukan posisi GGA terlebih dahulu | [Pemeriksaan 3](https://docs.uavmatrix.com/id/troubleshooting/rtk-corrections-not-arriving/#check-3) |
| RTCM diteruskan, fix tetap di Fix 3D | Link flight controller putus, atau receiver tidak mendukung RTK | [Pemeriksaan 4](https://docs.uavmatrix.com/id/troubleshooting/rtk-corrections-not-arriving/#check-4) |
| RTK float, tidak pernah RTK fixed | Pandangan ke langit, jarak ke base, atau waktu | [Pemeriksaan 5](https://docs.uavmatrix.com/id/troubleshooting/rtk-corrections-not-arriving/#check-5) |

## Cek 1: Menjangkau caster

1. Periksa **Host caster** dan **Port**. Sebagian besar caster publik menggunakan TCP biasa di port `2101`.
2. **Gunakan TLS (HTTPS)** harus sesuai dengan caster. Caster komersial (Trimble, Hexagon, Topcon, dan lainnya) sering memerlukan TLS, biasanya tetap di port 2101, kadang 2102 atau 443. Caster publik umumnya tidak memakai TLS.
3. Pastikan drone punya internet. **Dashboard → Seluler** seharusnya terhubung. Jika tidak, lihat [Modem terhubung, tidak ada internet](https://docs.uavmatrix.com/id/troubleshooting/modem-no-internet/).
4. Sebagian paket seluler memblokir port keluar yang tidak biasa. Jika caster menawarkan port 443, coba port itu.

## Cek 2: Kredensial dan mountpoint

1. Tekan **Uji koneksi**. **Caster menerima kredensial.** berarti nama pengguna dan kata sandi sudah benar.
2. Untuk rtk2go.com, gunakan alamat email sungguhan sebagai **Nama pengguna** dan biarkan **Kata sandi** kosong.
3. Tekan **Telusuri mountpoint** dan pilih mountpoint dari daftar, jangan mengetik namanya. Utamakan yang dekat dengan lokasi terbang Anda.

Jika caster menjawab dengan sourcetable-nya, bukan data, log NTRIP menulis *caster returned sourcetable — check mountpoint*. Nama mountpoint salah atau sudah tidak ada.

## Cek 3: Kirim GGA upstream

Caster VRS dan caster mountpoint terdekat hanya mengirim koreksi setelah tahu di mana Anda berada. Kolom **NMEA** di penjelajah mountpoint menulis **Wajib** untuk mountpoint tersebut.

1. Nyalakan **Kirim GGA ke upstream** (aktif secara bawaan). **Interval kirim (detik)** bawaannya 10.
2. **Sumber posisi**: **Posisi langsung dari flight controller** sudah tepat saat terbang. Sampai flight controller melaporkan fix GPS, UAVcast-Pro memakai **Posisi manual tetap**, jadi masukkan lintang dan bujur di dekat Anda untuk uji di bangku.
3. Perhatikan **GGA terakhir dikirim** yang terus diperbarui.

UAVcast-Pro menyambung ulang sendiri saat caster diam, dan log menampilkan *no data from caster for …s — reconnecting*. Setelah putus internet sebentar, koreksi kembali dalam hitungan detik.

## Cek 4: Dari UAVcast-Pro ke receiver

Koreksi sampai ke GPS melalui link flight controller, sebagai pesan MAVLink `GPS_RTCM_DATA`.

1. Flight controller harus **Terhubung** di **Flight controller → Koneksi**. Jika belum, lihat [Tidak ada heartbeat MAVLink](https://docs.uavmatrix.com/id/troubleshooting/no-mavlink-heartbeat/).
2. Lihat kartu **Kualitas GPS**. **Tidak ada status RTK dari receiver** berarti flight controller belum pernah melaporkan status RTK. GPS yang terpasang biasanya tidak mendukung RTK: RTK memerlukan receiver RTK fase-pembawa seperti u-blox F9P, Here3+, atau Septentrio Mosaic. Modul navigasi M8N atau M10 standar tidak bisa melakukan RTK.
3. **Jenis pesan terbaru** seharusnya mencakup konstelasi yang digunakan receiver Anda (misalnya 1077 GPS, 1087 GLONASS, 1097 Galileo, 1127 BeiDou) dan pesan posisi base (1005 atau 1006).

## Cek 5: Float, tetapi tidak pernah Fixed

- Beri antena pandangan langit terbuka. Pepohonan, bangunan, dan elektronik drone sendiri menyebabkan multipath dan noise.
- Tunggu. Start dingin bisa memakan waktu satu atau dua menit, bahkan dalam kondisi bagus.
- Pilih base yang lebih dekat. Akurasi dan peluang fix turun seiring bertambahnya jarak dari stasiun base.
- **Koreksi terakhir** di **Kualitas GPS** seharusnya tetap beberapa detik. Jika bertambah, koreksi hilang di tengah jalan.

## Masih belum berfungsi?

[Unduh log](https://docs.uavmatrix.com/id/troubleshooting/collect-logs/) dengan **Klien NTRIP** dipilih dan kirim, beserta penyedia caster dan model GPS Anda, ke **[support@uavmatrix.com](mailto:support@uavmatrix.com)**. Pengaturan lengkapnya ada di [Atur RTK dengan caster NTRIP](https://docs.uavmatrix.com/id/guides/rtk-ntrip-caster/).

Terkait: [Pengaturan NTRIP / RTK](https://docs.uavmatrix.com/id/uavcast-pro/flight-controller/ntrip-rtk/)

Source: https://docs.uavmatrix.com/id/troubleshooting/rtk-corrections-not-arriving/
