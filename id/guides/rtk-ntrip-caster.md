# GPS RTK lewat 4G dengan caster NTRIP

> Alirkan koreksi RTCM3 dari caster NTRIP lewat LTE ke flight controller Anda dengan UAVcast-Pro untuk RTK Fixed, tanpa stasiun base di lokasi.

UAVcast-Pro bisa mengambil koreksi RTCM3 dari caster NTRIP lewat link internet drone sendiri dan meneruskannya ke flight controller. Anda mendapat posisi RTK Float atau RTK Fixed tanpa membawa stasiun base atau radio terpisah. Caster NTRIP v1 atau v2 standar mana pun bisa dipakai.

```text
NTRIP caster ──RTCM3 over TCP/TLS──► UAVcast-Pro ──MAVLink GPS_RTCM_DATA──► flight controller ──► RTK GPS
      ▲                                    │
      └──────── GGA position (VRS) ────────┘
```

**Yang Anda perlukan:**

- GPS yang mendukung RTK pada flight controller, seperti modul u-blox F9P, Here3+, atau Septentrio Mosaic. Modul navigasi M8N/M10 standar tidak bisa melakukan RTK.
- UAVcast-Pro dengan flight controller **Terhubung** dan internet di drone.
- Akun caster: jaringan CORS nasional, layanan komersial (Trimble, Hexagon, Topcon …), atau caster komunitas gratis rtk2go.com.

## 1. Masukkan caster

1. Buka **Flight controller → NTRIP / RTK**.
2. Masukkan **Host caster** dan **Port** (biasanya `2101`).
3. Aktifkan **Gunakan TLS (HTTPS)** hanya jika penyedia Anda memintanya. Caster komersial sering memintanya, caster publik jarang.
4. Masukkan **Nama pengguna** dan **Kata sandi**. Untuk rtk2go.com, gunakan alamat e-mail Anda sebagai nama pengguna dan kosongkan kata sandi.
5. Tekan **Uji koneksi**. Tunggu sampai muncul **Caster menerima kredensial.**

## 2. Pilih mountpoint

1. Tekan **Telusuri mountpoint**. UAVcast-Pro memuat daftar caster.
2. Pilih mountpoint yang paling dekat dengan lokasi terbang Anda. Daftar menampilkan **Format**, **GNSS**, **Negara**, **Lokasi**, dan apakah memerlukan posisi (**NMEA**: **Wajib**).
3. Tekan **Pilih**. Namanya masuk ke **Mountpoint**.

![Kartu caster dengan Aktifkan klien NTRIP, host caster, port 2101, kolom mountpoint, tombol Telusuri mountpoint, dan Gunakan TLS](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller--ntrip-caster.webp)

*Kartu Caster. Telusuri mountpoint, di sebelah kolom Mountpoint, membuka daftar mountpoint.*

## 3. Kirim posisi Anda (caster VRS dan mountpoint terdekat)

Caster VRS dan caster mountpoint terdekat membuat koreksi untuk lokasi Anda, jadi mereka memerlukan posisi Anda dalam kalimat NMEA GGA.

1. Biarkan **Kirim GGA ke upstream** aktif (bawaan) dengan **Interval kirim (detik)** 10.
2. Biarkan **Sumber posisi** pada **Posisi langsung dari flight controller**.
3. Masukkan juga **Lintang**, **Bujur**, dan **Ketinggian (m)** pada posisi manual. UAVcast-Pro memakainya sampai flight controller mendapat fix GPS.

Untuk satu base tetap, GGA tidak merugikan, tetapi Anda boleh mematikannya.

## 4. Mulai stream

Aktifkan **Aktifkan klien NTRIP**. Dalam hitungan detik, panel status seharusnya menampilkan:

1. **Status**: **Mengalirkan koreksi**, dengan **Respons caster** seperti `ICY 200 OK`.
2. **Pesan RTCM diteruskan** terus bertambah dan **Frame RTCM terakhir** menunjukkan *baru saja*.
3. **Jenis pesan terbaru** dengan konstelasi satelit Anda, misalnya 1005, 1077, 1087, 1097.
4. Lencana fix RTK berpindah dari **Fix 3D** ke **RTK float**, lalu **RTK fixed** di area terbuka.

![Tab NTRIP / RTK dengan panel status yang menampilkan Nonaktif dan penghitung nol, serta kartu Kualitas GPS yang menampilkan Tanpa fix](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller--ntrip.webp)

*Panel status dan kartu Kualitas GPS, ditampilkan sebelum caster diatur (Nonaktif, tanpa fix GPS). Setelah koreksi mengalir, inilah kolom yang perlu dipantau.*

Kartu **Kualitas GPS** menambahkan akurasi yang dilaporkan penerima dan **Kestabilan posisi (1σ)** yang diukur, yang tidak bergantung pada estimasi penerima itu sendiri. Dashboard menampilkan status di bawah **Koreksi RTK** dan jenis fix di bawah **GPS**.

## Preset

```text
Caster host   rtk2go.com
Port          2101
TLS           off
Username      you@example.com
Password      (kosong)
Mountpoint    yang terdekat dari Telusuri mountpoint
```

```text
Caster host   nama host penyedia
Port          2101 (kadang 2102 atau 443)
TLS           sesuai kata penyedia
Username      akun penyedia
Password      kata sandi penyedia
Mountpoint    mountpoint VRS penyedia
GGA upstream  aktif, 10 s, posisi langsung dari flight controller
```

## Yang perlu diketahui

- Koreksi berjalan lewat link MAVLink yang sama dengan telemetri, jadi link flight controller harus aktif.
- Setelah internet terputus sebentar, koreksi kembali berjalan dalam hitungan detik. Jika caster berhenti mengirim, UAVcast-Pro menyambung ulang sendiri.
- Akurasi turun seiring jarak dari stasiun base. Pilih mountpoint terdekat, atau gunakan layanan VRS.

## Pemecahan masalah

Macet di **Menghubungkan**, respons `401`, tidak ada data RTCM, atau tidak ada fix RTK: [Koreksi RTK tidak datang](https://docs.uavmatrix.com/id/troubleshooting/rtk-corrections-not-arriving/). Semua pengaturan di halaman ini dijelaskan di [NTRIP / RTK](https://docs.uavmatrix.com/id/uavcast-pro/flight-controller/ntrip-rtk/).

Source: https://docs.uavmatrix.com/id/guides/rtk-ntrip-caster/
