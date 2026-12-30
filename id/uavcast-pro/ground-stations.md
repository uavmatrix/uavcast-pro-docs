# Stasiun darat

> Tambahkan tujuan stasiun darat di UAVcast-Pro untuk mengirim telemetri MAVLink (UDP 14550) dan video H.264 (UDP 5600) ke Mission Planner, QGroundControl, atau beberapa PC.

Tujuan memberi tahu UAVcast-Pro ke mana harus mengirim telemetri dan video. Setiap tujuan berisi alamat IP plus port telemetri dan port video. UAVcast-Pro mengirim ke setiap tujuan yang aktif sekaligus lewat UDP, sehingga Mission Planner di satu laptop dan QGroundControl di tablet bisa sama-sama menerima data drone. Buka **Stasiun Darat** di bilah samping.

![Halaman Stasiun Darat dengan dua kartu tujuan dan tombol Tambah tujuan](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/ground-control.webp)

*Dua kartu tujuan: satu nonaktif dan kosong, satu aktif dengan telemetri dan video menyala.*

## Tambah tujuan

1. Pilih **Tambah tujuan**. Kartu baru muncul. (Instalasi baru sudah memiliki satu kartu kosong.)
2. Masukkan **Nama**, misalnya `Pilot laptop`.
3. Masukkan alamat IPv4 komputer stasiun darat di **IP atau host tujuan** lalu tekan Enter. Tanda centang hijau berarti tersimpan.
4. Periksa **Port telemetri** (bawaan `14550`) dan **Port video** (bawaan `5600`). Gunakan port yang didengarkan stasiun darat Anda.
5. Nyalakan **Aktifkan Telemetri** dan, jika Anda ingin video, **Aktifkan Video**.

Setiap kolom tersimpan saat Anda menekan Enter atau meninggalkannya. Tidak ada tombol **Simpan**. Perutean telemetri menerapkan perubahan dalam beberapa detik.

> **Gunakan alamat IPv4, bukan nama host**
>
> Meskipun labelnya **IP atau host tujuan**, UAVcast-Pro hanya menerima alamat IPv4 seperti `192.168.1.20` atau alamat VPN seperti `10.147.17.5`. Nama host ditolak dengan pesan *Masukkan alamat IPv4 yang valid, misalnya 192.168.1.10.*

## IP mana yang dipakai

| Lokasi stasiun darat | Gunakan |
| --- | --- |
| Wi-Fi atau Ethernet yang sama dengan drone | Alamat LAN stasiun darat, misalnya `192.168.1.20`. |
| Di mana saja, lewat 4G/LTE | Alamat **VPN** stasiun darat (ZeroTier atau Tailscale Anda sendiri). Lihat [VPN](https://docs.uavmatrix.com/id/uavcast-pro/connectivity/vpn/). |
| Beberapa komputer | Satu tujuan untuk setiap komputer. |

## Pengaturan tujuan

| Pengaturan | Default | Nilai | Catatan |
| --- | --- | --- | --- |
| **Aktifkan Endpoint** | Aktif | Aktif, nonaktif | Sakelar utama. Jika nonaktif, telemetri, video, dan audio ke tujuan ini berhenti, tetapi pengaturannya tetap disimpan. |
| **Nama** | kosong | hingga 49 karakter | Ditampilkan di kartu dan di dasbor. |
| **IP atau host tujuan** | kosong | alamat IPv4 | Wajib diisi sebelum Anda bisa menyalakan telemetri atau video. |
| **Port telemetri** | `14550` | 1–65535 | Port UDP tempat stasiun darat mendengarkan MAVLink. |
| **Port video** | `5600` | 1–65535 | Port UDP untuk video RTP H.264 (kamera 1). |
| **Port video (Kamera 2)** | kosong = Port video + 1 | 1–65535 | Hanya muncul saat [dual stream](https://docs.uavmatrix.com/id/uavcast-pro/camera/multi-camera/) aktif. |
| **Aktifkan Video** | Nonaktif | Aktif, nonaktif | Mengirim stream kamera ke tujuan ini. |
| **Aktifkan Telemetri** | Nonaktif | Aktif, nonaktif | Mengirim MAVLink ke tujuan ini dan menerima perintah balik darinya. |
| **Hanya baca** | Nonaktif | Aktif, nonaktif | Memerlukan **Aktifkan Telemetri**. Stasiun darat menerima telemetri tetapi tidak bisa mengubah apa pun pada kendaraan: perintah, arming, perubahan mode, penulisan parameter, penulisan misi, RC override, dan kontrol manual dari sana diblokir. Ini berlaku mulai UAVcast-Pro 6.5.3; pada versi sebelumnya, Hanya baca tidak memblokir penulisan parameter. |

Audio, saat Anda menyalakan **Kirim audio ke stasiun darat** di halaman Kamera, dikirim ke setiap tujuan yang menerima video, di **Port video + 2** (misalnya `5602`). Lihat [Audio](https://docs.uavmatrix.com/id/uavcast-pro/camera/audio/).

Jadi setiap tujuan memakai tiga port sisi video: **Port video**, + 1 (kamera 2), dan + 2 (audio). Jika dua tujuan mengarah ke komputer yang sama, beri jarak 3 antar port video mereka, misalnya `5600` dan `5603`. Lihat [Dua stasiun di satu komputer](https://docs.uavmatrix.com/id/guides/multiple-ground-stations/#3-two-stations-on-one-computer).

## Atur sisi penerima

Pilih program yang Anda pakai di darat. Setiap halaman memuat pengaturan persis, langkah firewall, dan solusi untuk kesalahan umum.

| Stasiun darat | Telemetri | Video | Halaman |
| --- | --- | --- | --- |
| Mission Planner (Windows) | UDP 14550 | sumber GStreamer di 5600 | [Mission Planner](https://docs.uavmatrix.com/id/uavcast-pro/ground-stations/mission-planner/) |
| QGroundControl (Windows, macOS, Linux) | UDP 14550, tersambung otomatis | UDP h.264 di 5600 | [QGroundControl](https://docs.uavmatrix.com/id/uavcast-pro/ground-stations/qgroundcontrol/) |
| Tablet atau ponsel Android | QGroundControl, UDP 14550 | UDP h.264 di 5600 | [Android](https://docs.uavmatrix.com/id/uavcast-pro/ground-stations/android/) |
| GStreamer di Windows | – | `gst-launch-1.0` di 5600 | [GStreamer di Windows](https://docs.uavmatrix.com/id/uavcast-pro/ground-stations/gstreamer-windows/) |
| GStreamer di Linux | – | `gst-launch-1.0` di 5600 | [GStreamer di Linux](https://docs.uavmatrix.com/id/uavcast-pro/ground-stations/gstreamer-linux/) |
| GStreamer di macOS | – | `gst-launch-1.0` di 5600 | [GStreamer di macOS](https://docs.uavmatrix.com/id/uavcast-pro/ground-stations/gstreamer-macos/) |
| VLC, atau menarik RTSP dari drone | – | file SDP, atau RTSP di 8554 | [VLC dan RTSP](https://docs.uavmatrix.com/id/uavcast-pro/ground-stations/vlc-and-rtsp/) |

### Yang dikirim drone

| Stream | Format | Port di stasiun darat |
| --- | --- | --- |
| Telemetri | MAVLink lewat UDP | **Port telemetri** (bawaan `14550`) |
| Video kamera 1 | H.264 dalam RTP, payload type 96, lewat UDP | **Port video** (bawaan `5600`) |
| Video kamera 2 (dual stream) | H.264 dalam RTP, payload type 96, lewat UDP | **Port video (Kamera 2)** (bawaan Port video + 1, `5601`) |
| Audio (opsional) | Opus dalam RTP, payload type 97, 48 kHz, lewat UDP. Dengan [AAC](https://docs.uavmatrix.com/id/uavcast-pro/camera/audio/#aac): payload type 98 | Port video + 2 (`5602`) |

Drone mengirim setiap stream ke tujuan. Tidak ada yang perlu tersambung ke drone, tetapi firewall stasiun darat harus mengizinkan paket UDP masuk.

## Beberapa stasiun darat

Tambahkan satu tujuan untuk setiap komputer. Jika dua stasiun darat berjalan di komputer yang **sama** (misalnya QGroundControl dan alat pencatat), beri mereka port telemetri yang berbeda, misalnya `14550` dan `14551`, lalu atur setiap aplikasi ke port-nya.

Gunakan **Hanya baca** untuk pengamat, operator muatan, atau layar kedua: mereka melihat semuanya tetapi tidak bisa memberi perintah pada kendaraan.

## Setujui tautan langsung dari Fleet Manager

Saat drone dipasangkan dengan Fleet Manager, Anda bisa membiarkan stasiun darat MavCraft menjangkau drone lewat tautan langsung drone. Permintaan yang menunggu muncul di halaman ini di bawah **Direct link**: pilih **Allow** dan konfirmasi kode 6 digit untuk menyetujuinya. Lihat [Hubungkan stasiun darat ke Fleet Manager](https://docs.uavmatrix.com/id/fleet-manager/connect-gcs/).

## Periksa bahwa data mengalir

- Baris **Stasiun darat** di [Dasbor](https://docs.uavmatrix.com/id/uavcast-pro/dashboard/) menampilkan *Sending · 16 packets/s* atau *Sending to 2 · … packets/s*.
- **Flight controller → Koneksi → Pemeriksaan koneksi** mencantumkan setiap tujuan beserta laju paketnya.
- *1 set up · waiting for flight controller* berarti tujuannya sudah benar tetapi belum ada telemetri dari flight controller.

Pengguna hanya-lihat dapat melihat halaman ini tetapi tidak bisa mengubahnya.

## Pemecahan masalah

- [Tidak ada telemetri di stasiun darat](https://docs.uavmatrix.com/id/troubleshooting/no-telemetry-in-gcs/)
- [Tidak ada video di QGroundControl atau Mission Planner](https://docs.uavmatrix.com/id/troubleshooting/no-video-in-gcs/)

Source: https://docs.uavmatrix.com/id/uavcast-pro/ground-stations/
