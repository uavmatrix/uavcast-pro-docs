# Inspektur MAVLink

> Gunakan Inspektur MAVLink UAVcast-Pro untuk melihat setiap pesan dari flight controller beserta laju, System ID, dan Component ID, dan men-debug telemetri serta injector.

**Inspektur** mencantumkan setiap pesan MAVLink yang diterima UAVcast-Pro, dikelompokkan per kendaraan, beserta laju dan nilai field terbarunya. Gunakan untuk memastikan flight controller mengirim apa yang Anda harapkan, mencari nama field pesan yang tepat, atau memastikan bahwa [injector](https://docs.uavmatrix.com/id/uavcast-pro/flight-controller/injectors/) menghasilkan pesan `NAMED_VALUE_FLOAT`. Buka **Peta Penerbangan → Inspektur**.

![Inspektur MAVLink dengan status koneksi dan daftar pesan untuk sistem 1 yang menampilkan nama pesan, laju dalam Hz, dan jumlah](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-map--inspector.webp)

*Peta Penerbangan → Inspektur dengan pesan dari flight controller (sistem 1) dan ATTITUDE terbuka.*

## Yang Anda lihat

**Status Koneksi MAVLink** di bagian atas: **Koneksi**, **Kendaraan**, **Satelit GPS**, **Total Pesan**, dan **System ID**.

**Inspektur Pesan** di bawahnya: satu grup per kendaraan (*Kendaraan (System ID: 1)*), dan di dalamnya satu baris per pesan dengan:

- nama pesan,
- **COMP**: Component ID yang mengirimnya (1 = autopilot, 194 = bawaan untuk injector),
- laju dalam **Hz** dan jumlah pesan yang diterima.

Buka sebuah pesan untuk melihat field dan nilai terkininya.

## Pemeriksaan umum

| Pertanyaan | Yang dicari |
| --- | --- |
| Apakah GPS mengirim data? | `GPS_RAW_INT` pada 2 sampai 10 Hz, dan `GPS_RTK` jika Anda memakai [RTK](https://docs.uavmatrix.com/id/uavcast-pro/flight-controller/ntrip-rtk/). |
| Mengapa telemetri lambat di stasiun darat? | Laju rendah pada `ATTITUDE`, `VFR_HUD`, atau `GLOBAL_POSITION_INT`. Naikkan laju stream `SRx_` pada port MAVLink flight controller. |
| Apakah injector saya berfungsi? | `NAMED_VALUE_FLOAT` di bawah COMP 194 (atau compid yang Anda atur). |

Jika daftar menampilkan *Menunggu pesan...*, link ke flight controller belum tersambung. Lihat [Flight controller](https://docs.uavmatrix.com/id/uavcast-pro/flight-controller/).

Source: https://docs.uavmatrix.com/id/uavcast-pro/flight-map/inspector/
