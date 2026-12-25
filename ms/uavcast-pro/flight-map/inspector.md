# Pemeriksa MAVLink

> Gunakan Pemeriksa MAVLink UAVcast-Pro untuk melihat setiap mesej daripada pengawal penerbangan dengan kadarnya, ID sistem dan ID komponen, dan nyahpepijat telemetri serta injektor.

Pemeriksa menyenaraikan setiap mesej MAVLink yang diterima UAVcast-Pro, dikumpulkan mengikut kenderaan, dengan kadar dan nilai medan terkininya. Gunakannya untuk menyemak bahawa pengawal penerbangan menghantar apa yang anda jangkakan, untuk mencari nama medan tepat sesuatu mesej, atau untuk mengesahkan bahawa [injektor](https://docs.uavmatrix.com/ms/uavcast-pro/flight-controller/injectors/) menghasilkan mesej `NAMED_VALUE_FLOAT`. Buka **Peta Penerbangan → Pemeriksa**.

![Pemeriksa MAVLink dengan status sambungan dan senarai mesej untuk sistem 1 yang memaparkan nama mesej, kadar dalam Hz dan kiraan](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-map--inspector.webp)

*Peta Penerbangan → Pemeriksa dengan mesej daripada pengawal penerbangan (sistem 1) dan ATTITUDE dikembangkan.*

## Apa yang anda lihat

**Status Sambungan MAVLink** di bahagian atas: **Sambungan**, **Kenderaan**, **Satelit GPS**, **Jumlah Mesej** dan **ID sistem**.

**Pemeriksa Mesej** di bawahnya: satu kumpulan untuk setiap kenderaan (*Kenderaan (ID sistem: 1)*), dan dalamnya satu baris untuk setiap mesej dengan:

- nama mesej,
- **COMP**: ID komponen yang menghantarnya (1 = autopilot, 194 = lalai untuk injektor),
- kadar dalam **Hz** dan bilangan mesej yang diterima.

Buka mesej untuk melihat medannya dan nilai semasa.

## Semakan biasa

| Soalan | Cari |
| --- | --- |
| Adakah GPS menghantar data? | `GPS_RAW_INT` pada 2 hingga 10 Hz, dan `GPS_RTK` jika anda menggunakan [RTK](https://docs.uavmatrix.com/ms/uavcast-pro/flight-controller/ntrip-rtk/). |
| Mengapa telemetri perlahan di stesen darat? | Kadar rendah pada `ATTITUDE`, `VFR_HUD` atau `GLOBAL_POSITION_INT`. Tingkatkan kadar strim `SRx_` pada port MAVLink pengawal penerbangan. |
| Adakah injektor saya berfungsi? | `NAMED_VALUE_FLOAT` di bawah COMP 194 (atau compid yang anda tetapkan). |

Jika senarai memaparkan *Menunggu mesej...*, sambungan pengawal penerbangan tidak bersambung. Lihat [Pengawal penerbangan](https://docs.uavmatrix.com/ms/uavcast-pro/flight-controller/).

Source: https://docs.uavmatrix.com/ms/uavcast-pro/flight-map/inspector/
