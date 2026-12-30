# Tab Perancangan misi

> Rancang misi titik laluan dalam tab Perancangan misi UAVcast-Pro, tetapkan bingkai ketinggian dan jejari, simpannya sebagai fail .waypoints dan muat naikkannya ke pengawal penerbangan ArduPilot.

Tab Perancangan misi membolehkan anda merancang misi titik laluan ringkas dalam pelayar dan memuat naikkannya ke pengawal penerbangan melalui UAVcast-Pro, dari mana-mana sahaja antara muka web boleh dicapai. Misi disimpan dalam format `.waypoints` yang sama (QGC WPL 110) yang digunakan oleh Mission Planner dan QGroundControl, jadi anda boleh memindahkannya antara alat. Buka **Peta Penerbangan → Perancangan misi**.

![Tab Perancangan misi dengan peta satelit, jadual titik laluan kosong dan butang Simpan, Muat, Muat naik, Baca dan Kosongkan](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-map--mission-planner.webp)

*Peta Penerbangan → Perancangan misi sebelum sebarang titik laluan ditambah. Klik peta untuk menambah satu.*

## Rancang misi

1. Klik peta di tempat titik laluan pertama patut berada. Kali pertama, **Tetapkan Nilai Lalai** meminta **Ketinggian Lalai (meter)**, **Jejari Titik Laluan (meter)** dan **Bingkai ketinggian**. Pilih **Teruskan**.
2. Teruskan klik untuk menambah titik laluan. Seret penanda untuk mengalihkannya.
3. Laraskan setiap titik laluan dalam jadual: **Alt (m)**, **Bingkai** dan **Jejari (m)**. Keluarkan titik laluan dalam lajur **Tindakan**.
4. Semak **Titik laluan** dan **Jarak** untuk jumlah laluan.

| Lalai | Nilai | Pilihan |
| --- | --- | --- |
| **Ketinggian Lalai (meter)** | `100` | apa-apa |
| **Jejari Titik Laluan (meter)** | `30` | apa-apa |
| **Bingkai ketinggian** | **Relatif** | **Relatif** (di atas kedudukan titik asal), **Mutlak** (di atas paras laut purata), **Rupa bumi** (di atas tanah, memerlukan data rupa bumi pada pengawal penerbangan) |

Dalam jadual, bingkai dipendekkan kepada **Rel**, **Mut** dan **Rup**. Titik laluan dihantar sebagai `MAV_CMD_NAV_WAYPOINT`.

## Muat naik ke pengawal penerbangan

1. Di bawah **Pengawal penerbangan**, pilih **Muat naik**.
2. Sahkan **Muat Naik Misi**. Dialog itu memberi amaran bahawa ia menggantikan misi pada pengawal penerbangan.
3. Anda melihat *Misi dimuat naik ke pengawal penerbangan*.

- **Baca** memuat turun misi yang ada pada pengawal penerbangan ke dalam perancang.
- **Kosongkan** mengeluarkan titik laluan daripada perancang.

Untuk menerbangkan misi, gunakan **Mula** dalam tab **Tindakan** Peta Penerbangan, atau tukar ke AUTO dari pemancar atau stesen darat anda.

## Simpan dan muat fail

Di bawah **Fail**:

- **Simpan** memuat turun misi sebagai `mission.waypoints`.
- **Muat** membuka fail `.waypoints` atau `.txt` dalam format QGC WPL, contohnya yang disimpan daripada Mission Planner.

## Had

Perancang ini hanya mengendalikan titik laluan biasa. **Muat** mengekalkan kedudukan, ketinggian, bingkai dan jejari setiap baris, tetapi menukar setiap baris kepada titik laluan biasa: arahan berlepas, mendarat, berlegar dan DO (pencetus kamera, servo) tidak dikekalkan, dan arahan tanpa kedudukan menjadi titik laluan di 0, 0. Untuk arahan berlepas dan mendarat, arahan DO, grid tinjauan, pagar geo dan titik rally, rancang dan muat naik terus dari Mission Planner atau QGroundControl.

Source: https://docs.uavmatrix.com/ms/uavcast-pro/flight-map/mission-planner/
