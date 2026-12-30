# Tab Perencanaan misi

> Rencanakan misi waypoint di tab Perencanaan misi UAVcast-Pro, atur bingkai ketinggian dan radius, simpan sebagai file .waypoints, lalu unggah ke flight controller ArduPilot.

Tab **Perencanaan misi** memungkinkan Anda merencanakan misi waypoint sederhana di browser dan mengunggahnya ke flight controller melalui UAVcast-Pro, dari mana saja antarmuka web bisa dijangkau. Misi disimpan dalam format `.waypoints` yang sama (QGC WPL 110) yang dipakai Mission Planner dan QGroundControl, sehingga Anda bisa memindahkannya antar alat. Buka **Peta Penerbangan → Perencanaan misi**.

![Tab Perencanaan misi dengan peta satelit, tabel waypoint kosong, dan tombol Simpan, Muat, Unggah, Baca, dan Hapus](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-map--mission-planner.webp)

*Peta Penerbangan → Perencanaan misi sebelum ada waypoint. Klik peta untuk menambahkan satu.*

## Rencanakan misi

1. Klik peta di tempat waypoint pertama seharusnya berada. Pertama kali, **Atur Nilai Default** meminta **Ketinggian Default (meter)**, **Radius Waypoint (meter)**, dan **Bingkai ketinggian**. Pilih **Lanjutkan**.
2. Terus klik untuk menambahkan waypoint. Seret penanda untuk memindahkannya.
3. Sesuaikan setiap waypoint di tabel: **Alt (m)**, **Frame**, dan **Radius (m)**. Hapus waypoint di kolom **Aksi**.
4. Periksa **Waypoint** dan **Jarak** untuk total rute.

| Default | Nilai | Opsi |
| --- | --- | --- |
| **Ketinggian Default (meter)** | `100` | bebas |
| **Radius Waypoint (meter)** | `30` | bebas |
| **Bingkai ketinggian** | **Relatif** | **Relatif** (di atas home), **Absolut** (di atas permukaan laut rata-rata), **Terrain** (di atas tanah, memerlukan data terrain di flight controller) |

Di tabel, bingkai disingkat menjadi **Rel**, **Abs**, dan **Ter**. Waypoint dikirim sebagai `MAV_CMD_NAV_WAYPOINT`.

## Unggah ke flight controller

1. Di bawah **Flight controller**, pilih **Unggah**.
2. Konfirmasi **Unggah Misi**. Dialog memperingatkan bahwa ini menggantikan misi di flight controller.
3. Anda akan melihat *Misi diunggah ke flight controller*.

- **Baca** mengunduh misi yang ada di flight controller ke perencana.
- **Hapus** menghapus waypoint dari perencana.

Untuk menerbangkan misi, gunakan **Mulai** di tab **Aksi** Peta Penerbangan, atau beralih ke AUTO dari transmitter atau stasiun darat Anda.

## Simpan dan muat file

Di bawah **File**:

- **Simpan** mengunduh misi sebagai `mission.waypoints`.
- **Muat** membuka file `.waypoints` atau `.txt` dalam format QGC WPL, misalnya yang disimpan dari Mission Planner.

## Batasan

Perencana ini hanya menangani waypoint biasa. **Muat** tetap menyimpan posisi, ketinggian, bingkai, dan radius setiap baris, tetapi mengubah setiap baris menjadi waypoint biasa: perintah takeoff, land, loiter, dan DO (pemicu kamera, servo) tidak disimpan, dan perintah tanpa posisi menjadi waypoint di 0, 0. Untuk perintah takeoff dan land, perintah DO, grid survei, geofence, dan titik rally, rencanakan dan unggah langsung dari Mission Planner atau QGroundControl.

Source: https://docs.uavmatrix.com/id/uavcast-pro/flight-map/mission-planner/
