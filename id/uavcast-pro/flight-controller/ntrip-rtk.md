# Koreksi NTRIP / RTK

> Alirkan koreksi RTCM3 dari caster NTRIP lewat 4G/LTE ke flight controller untuk posisi RTK Fixed. Pengaturan caster, mountpoint, VRS, dan GGA.

UAVcast-Pro punya klien NTRIP bawaan. Klien ini terhubung ke caster NTRIP v1 atau v2 lewat link internet drone, menerima koreksi RTCM3, dan meneruskannya ke flight controller sebagai MAVLink `GPS_RTCM_DATA`, sama seperti fitur "Inject GPS" di Mission Planner, tetapi langsung dari drone. Anda tidak memerlukan stasiun darat atau stasiun base di lokasi. Buka di **Flight controller → NTRIP / RTK**.

## Sebelum mulai

- GPS yang mendukung RTK pada flight controller: receiver multi-frekuensi dengan carrier-phase, misalnya u-blox F9P, Holybro H-RTK, CUAV C-RTK, Here3+, atau Septentrio Mosaic. GPS M8/M10 standar mengabaikan koreksi.
- Akun di caster NTRIP: jaringan CORS nasional, layanan komersial (Trimble, Hexagon, Topcon, dan lainnya), atau [RTK2go](http://rtk2go.com/). Anda memerlukan host, port, mountpoint, dan biasanya nama pengguna serta kata sandi.
- Internet di drone dan flight controller yang terhubung.

## Atur klien NTRIP

1. Buka **Flight controller → NTRIP / RTK**.
2. Di bawah **Caster**, masukkan **Host caster** (misalnya `ntrip.example.com`) dan **Port** (`2101` untuk sebagian besar caster).
3. Masukkan **Nama pengguna** dan **Kata sandi** di bawah **Autentikasi**. Pilih **Uji koneksi** untuk memeriksanya: *Caster menerima kredensial.*
4. Pilih **Telusuri mountpoint**, pilih mountpoint terdekat dalam daftar, lalu pilih **Pilih**. Atau ketik di **Mountpoint**.
5. Jika mountpoint adalah stream VRS atau “stasiun base terdekat” (kolom **NMEA** bertuliskan **Wajib**), biarkan **Kirim GGA ke upstream** aktif.
6. Aktifkan **Aktifkan klien NTRIP**.

Kartu **Status** berubah menjadi **Mengalirkan koreksi** dan menampilkan **Total diterima**, **Throughput**, **Frame RTCM terakhir**, dan **Jenis pesan terbaru**. Dengan langit yang cerah, **Fix RTK flight controller** berganti dari **Fix 3D** ke **RTK float**, lalu **RTK fixed**, biasanya dalam satu atau dua menit.

![Tab NTRIP / RTK dengan panel status Nonaktif dan penghitung nol, serta kartu kualitas GPS](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller--ntrip.webp)

*Flight controller → NTRIP / RTK sebelum caster diatur: status Nonaktif, penghitung nol, dan tanpa fix GPS.*

## Referensi pengaturan

| Pengaturan | Bawaan | Nilai | Catatan |
| --- | --- | --- | --- |
| **Aktifkan klien NTRIP** | Nonaktif | Aktif, nonaktif |  |
| **Host caster** | kosong | nama host atau IP | Wajib. |
| **Port** | `2101` | 1–65535 | Beberapa caster TLS memakai 2102 atau 443. |
| **Mountpoint** | kosong | nama mountpoint caster | Wajib. Gunakan **Telusuri mountpoint** untuk membaca sourcetable caster. |
| **Gunakan TLS (HTTPS)** | Nonaktif | Aktif, nonaktif | Untuk caster yang memerlukan TLS. Sebagian besar caster publik memakai TCP biasa. |
| **Nama pengguna** / **Kata sandi** | kosong |  | Kosongkan untuk caster anonim. RTK2go menginginkan alamat email asli sebagai nama pengguna dan tanpa kata sandi. |
| **Kirim GGA ke upstream** | Aktif | Aktif, nonaktif | Mengirim posisi Anda sebagai NMEA `$GPGGA` agar caster VRS dan caster mountpoint terdekat bisa membuat koreksi untuk lokasi Anda. |
| **Interval kirim (detik)** | `10` | detik | Seberapa sering GGA dikirim. |
| **Sumber posisi** | **Posisi langsung dari flight controller** | **Posisi langsung dari flight controller**, **Posisi manual tetap** |  |
| **Lintang** / **Bujur** / **Ketinggian (m)** | `0` |  | Posisi manual. Juga dipakai sebagai cadangan sampai flight controller mendapat fix GPS. |

## Baca kartu kualitas GPS

**Kualitas GPS** menampilkan fix langsung dari flight controller ditambah pengukuran yang tidak bergantung pada estimasi receiver sendiri:

- **Jenis fix** dan **Satelit**.
- **Akurasi horizontal** dan **Akurasi vertikal**: estimasi dari receiver itu sendiri.
- **Kestabilan posisi (1σ)**: seberapa jauh posisi benar-benar bergeser saat drone diam, diukur dalam jendela waktu singkat. Saat terbang, nilainya menampilkan **Bergerak**.
- **Koreksi terakhir**: waktu sejak frame RTCM terakhir diteruskan. Jika angka ini terus bertambah, koreksi sudah berhenti.

Jika Anda melihat **Tidak ada status RTK dari receiver**, flight controller belum pernah melaporkan status RTK. Biasanya GPS tidak mendukung RTK. Koreksi tetap diteruskan.

## Lewat link seluler

Koreksi berukuran kecil (biasanya 1 sampai 5 kbit/s), sehingga mudah muat bersama telemetri dan video. Setelah internet terputus sebentar, klien menyambung ulang dalam hitungan detik. Koneksi caster yang diam terdeteksi dalam 15 detik dan dibuka kembali.

[Dasbor](https://docs.uavmatrix.com/id/uavcast-pro/dashboard/) menampilkan status klien di baris **Koreksi RTK**.

## Pemecahan masalah

| Gejala | Periksa |
| --- | --- |
| Status **Galat**, **Respons caster** menampilkan `401` | Nama pengguna atau kata sandi salah, atau akun tidak diizinkan di mountpoint ini. |
| **Terhubung**, tetapi tidak ada frame RTCM | Mountpoint memerlukan GGA. Aktifkan **Kirim GGA ke upstream** dan pastikan flight controller punya fix 3D, atau atur posisi manual. |
| RTCM masuk, fix tetap di **Fix 3D** | GPS tidak mendukung RTK, atau sistem GNSS mountpoint tidak cocok dengan receiver Anda. Periksa kolom **GNSS** di sourcetable. |
| **RTK float**, tidak pernah **RTK fixed** | Base terlalu jauh (usahakan kurang dari 20 sampai 30 km), pandangan langit terbatas, atau multipath. Coba mountpoint yang lebih dekat. |

**Log layanan NTRIP** di bagian bawah halaman menampilkan setiap koneksi, sambung ulang, dan balasan caster.

Pemeriksaan lain: [Koreksi RTK tidak datang](https://docs.uavmatrix.com/id/troubleshooting/rtk-corrections-not-arriving/).

Source: https://docs.uavmatrix.com/id/uavcast-pro/flight-controller/ntrip-rtk/
