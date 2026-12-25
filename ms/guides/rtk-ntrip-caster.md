# GPS RTK melalui 4G dengan pengagih NTRIP

> Strim pembetulan RTCM3 dari pengagih NTRIP melalui LTE ke pengawal penerbangan anda dengan UAVcast-Pro untuk RTK Fixed, tanpa stesen asas di tapak.

UAVcast-Pro boleh menarik pembetulan RTCM3 dari pengagih NTRIP melalui pautan internet dron itu sendiri dan menghantarnya kepada pengawal penerbangan. Anda mendapat kedudukan RTK Float atau RTK Fixed tanpa membawa stesen asas atau radio berasingan. Mana-mana pengagih NTRIP v1 atau v2 piawai berfungsi.

```text
Pengagih NTRIP ──RTCM3 melalui TCP/TLS──► UAVcast-Pro ──MAVLink GPS_RTCM_DATA──► pengawal penerbangan ──► GPS RTK
          ▲                                     │
          └──────── kedudukan GGA (VRS) ────────┘
```

**Anda perlukan:**

- GPS yang menyokong RTK pada pengawal penerbangan, seperti modul u-blox F9P, Here3+ atau Septentrio Mosaic. Modul navigasi M8N/M10 standard tidak boleh melakukan RTK.
- UAVcast-Pro dengan pengawal penerbangan **Bersambung** dan internet pada dron.
- Akaun pengagih: rangkaian CORS kebangsaan, perkhidmatan komersial (Trimble, Hexagon, Topcon …) atau pengagih komuniti percuma rtk2go.com.

## 1. Masukkan pengagih

1. Buka **Pengawal penerbangan → NTRIP / RTK**.
2. Masukkan **Hos pelayan** dan **Port** (biasanya `2101`).
3. Hidupkan **Guna TLS (HTTPS)** hanya jika pembekal anda memerlukannya. Pengagih komersial selalunya memerlukannya, pengagih awam jarang.
4. Masukkan **Nama pengguna** dan **Kata laluan**. Untuk rtk2go.com, gunakan alamat e-mel anda sebagai nama pengguna dan biarkan kata laluan kosong.
5. Tekan **Uji sambungan**. Tunggu **Pelayan menerima bukti kelayakan.**

## 2. Pilih titik lekap

1. Tekan **Semak titik lekap**. UAVcast-Pro memuat senarai pengagih.
2. Pilih titik lekap yang paling dekat dengan tempat anda terbang. Senarai memaparkan **Format**, **GNSS**, **Negara**, **Lokasi** dan sama ada ia memerlukan kedudukan (**NMEA**: **Diperlukan**).
3. Tekan **Pilih**. Nama itu akan masuk ke dalam **Titik lekap**.

![Kad Pengagih dengan Dayakan klien NTRIP, hos pelayan, port 2101, medan titik lekap, butang Semak titik lekap dan Guna TLS](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller--ntrip-caster.webp)

*Kad Pengagih. Semak titik lekap, di sebelah medan Titik lekap, membuka senarai titik lekap.*

## 3. Hantar kedudukan anda (pengagih VRS dan titik lekap terdekat)

Pengagih VRS dan titik lekap terdekat membina pembetulan untuk lokasi anda, jadi mereka memerlukan kedudukan anda sebagai ayat NMEA GGA.

1. Biarkan **Hantar GGA ke hulu** hidup (lalai) dengan **Selang hantar (saat)** pada 10.
2. Kekalkan **Sumber kedudukan** pada **Kedudukan langsung daripada pengawal penerbangan**.
3. Masukkan **Latitud**, **Longitud** dan **Ketinggian (m)** di bawah kedudukan manual juga. UAVcast-Pro menggunakannya sehingga pengawal penerbangan mendapat kedudukan GPS.

Untuk satu stesen asas tetap, GGA tidak memudaratkan, tetapi anda boleh mematikannya.

## 4. Mulakan strim

Hidupkan **Dayakan klien NTRIP**. Dalam beberapa saat panel status sepatutnya memaparkan:

1. **Status**: **Menstrim pembetulan**, dengan **Respons pelayan** seperti `ICY 200 OK`.
2. **Mesej RTCM dimajukan** meningkat dan **Bingkai RTCM terakhir** pada *sebentar tadi*.
3. **Jenis mesej terkini** dengan konstelasi anda, contohnya 1005, 1077, 1087, 1097.
4. Lencana kedudukan RTK beralih dari **Kunci 3D** kepada **RTK float** dan kemudian **RTK tetap** di bawah langit terbuka.

![Tab NTRIP / RTK dengan panel status yang memaparkan Dilumpuhkan dan kaunter sifar, dan kad Kualiti GPS yang memaparkan Tiada kunci](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller--ntrip.webp)

*Panel status dan kad Kualiti GPS, ditunjukkan di sini sebelum pengagih disediakan (Dilumpuhkan, tiada kedudukan GPS). Apabila pembetulan mengalir, inilah medan yang perlu diperhatikan.*

Kad **Kualiti GPS** menambah ketepatan yang dilaporkan penerima dan **Kestabilan kedudukan (1σ)** yang diukur, yang tidak bergantung pada anggaran penerima itu sendiri. Papan pemuka memaparkan keadaan di bawah **Pembetulan RTK** dan jenis kedudukan di bawah **GPS**.

## Pratetapan

```text
Hos pelayan     rtk2go.com
Port            2101
TLS             off
Nama pengguna   you@example.com
Kata laluan     (kosong)
Titik lekap     titik terdekat daripada Semak titik lekap
```

```text
Hos pelayan     nama hos pembekal
Port            2101 (kadangkala 2102 atau 443)
TLS             mengikut kata pembekal
Nama pengguna   akaun pembekal
Kata laluan     kata laluan pembekal
Titik lekap     titik lekap VRS pembekal
GGA ke hulu     hidup, 10 s, kedudukan langsung daripada pengawal penerbangan
```

## Perkara yang perlu diketahui

- Pembetulan melalui pautan MAVLink yang sama dengan telemetri, jadi pautan pengawal penerbangan mesti berfungsi.
- Selepas putus internet seketika, pembetulan disambung semula dalam beberapa saat. Jika pengagih senyap, UAVcast-Pro menyambung semula dengan sendirinya.
- Ketepatan menurun dengan jarak dari stesen asas. Pilih titik lekap terdekat, atau gunakan perkhidmatan VRS.

## Penyelesaian masalah

Tersekat pada **Menyambung**, respons `401`, tiada data RTCM atau tiada kedudukan RTK: [Pembetulan RTK tidak sampai](https://docs.uavmatrix.com/ms/troubleshooting/rtk-corrections-not-arriving/). Semua tetapan pada halaman ini diterangkan dalam [NTRIP / RTK](https://docs.uavmatrix.com/ms/uavcast-pro/flight-controller/ntrip-rtk/).

Source: https://docs.uavmatrix.com/ms/guides/rtk-ntrip-caster/
