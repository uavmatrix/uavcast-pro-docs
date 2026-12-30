# Stesen kawalan darat

> Tambah destinasi stesen darat dalam UAVcast-Pro untuk menstrim telemetri MAVLink (UDP 14550) dan video H.264 (UDP 5600) ke Mission Planner, QGroundControl atau beberapa PC.

Destinasi memberitahu UAVcast-Pro ke mana hendak menghantar telemetri dan video. Setiap satu ialah alamat IP ditambah port telemetri dan port video. UAVcast-Pro menghantar ke setiap destinasi yang didayakan serentak melalui UDP, jadi Mission Planner pada satu komputer riba dan QGroundControl pada tablet boleh kedua-duanya menerima dron. Buka **Stesen Darat** di bar sisi.

![Halaman Stesen Darat dengan dua kad destinasi dan butang Tambah Destinasi](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/ground-control.webp)

*Dua kad destinasi: satu dilumpuhkan dan kosong, dan satu destinasi didayakan dengan telemetri dan video dihidupkan.*

## Tambah destinasi

1. Pilih **Tambah Destinasi**. Kad baharu muncul. (Pemasangan baharu sudah ada satu kad kosong.)
2. Masukkan **Nama**, contohnya `Pilot laptop`.
3. Masukkan alamat IPv4 komputer stesen darat dalam **IP atau Hos Destinasi** dan tekan Enter. Tanda hijau bermakna ia disimpan.
4. Semak **Port telemetri** (lalai `14550`) dan **Port Video** (lalai `5600`). Gunakan port yang didengari oleh stesen darat anda.
5. Hidupkan **Dayakan Telemetri** dan, jika anda mahu video, **Dayakan Video**.

Setiap medan disimpan apabila anda tekan Enter atau beralih daripadanya. Tiada butang Simpan. Penghalaan telemetri mengambil perubahan dalam beberapa saat.

> **Gunakan alamat IPv4, bukan nama hos**
>
> Walaupun labelnya **IP atau Hos Destinasi**, UAVcast-Pro hanya menerima alamat IPv4 seperti `192.168.1.20` atau alamat VPN seperti `10.147.17.5`. Nama hos ditolak dengan *Masukkan alamat IPv4 yang sah, contohnya 192.168.1.10.*

## IP mana yang patut digunakan

| Di mana stesen darat berada | Gunakan |
| --- | --- |
| Rangkaian Wi-Fi atau Ethernet yang sama dengan dron | Alamat LAN stesen darat, contohnya `192.168.1.20`. |
| Di mana-mana, melalui 4G/LTE | Alamat **VPN** stesen darat (rangkaian ZeroTier atau Tailscale anda sendiri). Lihat [VPN](https://docs.uavmatrix.com/ms/uavcast-pro/connectivity/vpn/). |
| Beberapa komputer | Satu destinasi untuk setiap komputer. |

## Tetapan destinasi

| Tetapan | Lalai | Nilai | Nota |
| --- | --- | --- | --- |
| **Dayakan Titik Akhir** | Hidup | Hidup, mati | Suis utama. Mati menghentikan telemetri, video dan audio ke destinasi ini tetapi mengekalkan tetapannya. |
| **Nama** | kosong | sehingga 49 aksara | Dipaparkan pada kad dan dalam papan pemuka. |
| **IP atau Hos Destinasi** | kosong | Alamat IPv4 | Diperlukan sebelum anda boleh menghidupkan telemetri atau video. |
| **Port telemetri** | `14550` | 1–65535 | Port UDP yang didengari oleh stesen darat untuk MAVLink. |
| **Port Video** | `5600` | 1–65535 | Port UDP untuk video RTP H.264 (kamera 1). |
| **Port Video (Kamera 2)** | kosong = Port Video + 1 | 1–65535 | Hanya dipaparkan apabila [strim berganda](https://docs.uavmatrix.com/ms/uavcast-pro/camera/multi-camera/) dihidupkan. |
| **Dayakan Video** | Mati | Hidup, mati | Menghantar strim kamera ke destinasi ini. |
| **Dayakan Telemetri** | Mati | Hidup, mati | Menghantar MAVLink ke destinasi ini dan menerima arahan balik daripadanya. |
| **Baca Sahaja** | Mati | Hidup, mati | Memerlukan **Dayakan Telemetri**. Stesen darat menerima telemetri tetapi tidak boleh mengubah apa-apa pada kenderaan: arahan, ARM, perubahan mod, tulisan parameter, tulisan misi, RC override dan kawalan manual daripadanya disekat. Ini terpakai dari UAVcast-Pro 6.5.3; pada versi terdahulu, Baca Sahaja tidak menyekat tulisan parameter. |

Audio, apabila anda menghidupkan **Hantar audio ke stesen darat** pada halaman Kamera, dihantar ke setiap destinasi yang menerima video, pada **Port Video + 2** (contohnya `5602`). Lihat [Audio](https://docs.uavmatrix.com/ms/uavcast-pro/camera/audio/).

Jadi setiap destinasi menduduki tiga port sisi video: **Port Video**, + 1 (kamera 2) dan + 2 (audio). Jika dua destinasi menunjuk ke komputer yang sama, jarakkan port video mereka sebanyak 3, contohnya `5600` dan `5603`. Lihat [Dua stesen pada satu komputer](https://docs.uavmatrix.com/ms/guides/multiple-ground-stations/#3-two-stations-on-one-computer).

## Sediakan bahagian penerima

Pilih program yang anda guna di darat. Setiap halaman mempunyai tetapan tepat, langkah tembok api dan pembetulan untuk ralat biasa.

| Stesen darat | Telemetri | Video | Halaman |
| --- | --- | --- | --- |
| Mission Planner (Windows) | UDP 14550 | Sumber GStreamer pada 5600 | [Mission Planner](https://docs.uavmatrix.com/ms/uavcast-pro/ground-stations/mission-planner/) |
| QGroundControl (Windows, macOS, Linux) | UDP 14550, bersambung sendiri | UDP h.264 pada 5600 | [QGroundControl](https://docs.uavmatrix.com/ms/uavcast-pro/ground-stations/qgroundcontrol/) |
| Tablet atau telefon Android | QGroundControl, UDP 14550 | UDP h.264 pada 5600 | [Android](https://docs.uavmatrix.com/ms/uavcast-pro/ground-stations/android/) |
| GStreamer pada Windows | – | `gst-launch-1.0` pada 5600 | [GStreamer pada Windows](https://docs.uavmatrix.com/ms/uavcast-pro/ground-stations/gstreamer-windows/) |
| GStreamer pada Linux | – | `gst-launch-1.0` pada 5600 | [GStreamer pada Linux](https://docs.uavmatrix.com/ms/uavcast-pro/ground-stations/gstreamer-linux/) |
| GStreamer pada macOS | – | `gst-launch-1.0` pada 5600 | [GStreamer pada macOS](https://docs.uavmatrix.com/ms/uavcast-pro/ground-stations/gstreamer-macos/) |
| VLC, atau menarik RTSP dari dron | – | Fail SDP, atau RTSP pada 8554 | [VLC dan RTSP](https://docs.uavmatrix.com/ms/uavcast-pro/ground-stations/vlc-and-rtsp/) |

### Apa yang dron hantar

| Strim | Format | Port pada stesen darat |
| --- | --- | --- |
| Telemetri | MAVLink melalui UDP | **Port telemetri** (lalai `14550`) |
| Video kamera 1 | H.264 dalam RTP, jenis muatan 96, melalui UDP | **Port Video** (lalai `5600`) |
| Video kamera 2 (strim berganda) | H.264 dalam RTP, jenis muatan 96, melalui UDP | **Port Video (Kamera 2)** (lalai Port Video + 1, `5601`) |
| Audio (pilihan) | Opus dalam RTP, jenis muatan 97, 48 kHz, melalui UDP. Dengan [AAC](https://docs.uavmatrix.com/ms/uavcast-pro/camera/audio/#aac): jenis muatan 98 | Port Video + 2 (`5602`) |

Dron menolak setiap strim ke destinasi. Tiada apa perlu menyambung ke dron, tetapi tembok api stesen darat mesti membenarkan paket UDP masuk.

## Beberapa stesen darat

Tambah satu destinasi untuk setiap komputer. Jika dua stesen darat berjalan pada komputer yang **sama** (contohnya QGroundControl dan alat log), berikan port telemetri yang berbeza, seperti `14550` dan `14551`, dan tetapkan setiap aplikasi kepada portnya.

Gunakan **Baca Sahaja** untuk pemerhati, operator muatan atau skrin kedua: mereka melihat segala-galanya tetapi tidak boleh mengarahkan kenderaan.

## Luluskan pautan terus dari Fleet Manager

Apabila dron dipasangkan dengan Fleet Manager, anda boleh membenarkan stesen darat MavCraft mencapai dron melalui pautan terus dron. Permintaan yang menunggu muncul pada halaman ini di bawah **Direct link**: pilih **Allow** dan sahkan kod 6 digit untuk meluluskannya. Lihat [Sambungkan stesen darat ke Fleet Manager](https://docs.uavmatrix.com/ms/fleet-manager/connect-gcs/).

## Semak data mengalir

- Baris **Stesen darat** pada [Papan pemuka](https://docs.uavmatrix.com/ms/uavcast-pro/dashboard/) memaparkan *Menghantar · 16 paket/s* atau *Menghantar ke 2 · … paket/s*.
- **Pengawal penerbangan → Sambungan → Semakan sambungan** menyenaraikan setiap destinasi dengan kadar paketnya.
- *1 disediakan · menunggu pengawal penerbangan* bermakna destinasi itu baik tetapi belum ada telemetri daripada pengawal penerbangan.

Pengguna baca sahaja melihat halaman ini tetapi tidak boleh mengubahnya.

## Penyelesaian masalah

- [Tiada telemetri dalam stesen darat](https://docs.uavmatrix.com/ms/troubleshooting/no-telemetry-in-gcs/)
- [Tiada video dalam QGroundControl atau Mission Planner](https://docs.uavmatrix.com/ms/troubleshooting/no-video-in-gcs/)

Source: https://docs.uavmatrix.com/ms/uavcast-pro/ground-stations/
