# Pengaturan kamera

> Siapkan kamera Raspberry Pi atau webcam USB di UAVcast-Pro dan stream video H.264 latensi rendah lewat UDP ke QGroundControl atau Mission Planner. Resolusi, FPS, dan bitrate.

UAVcast-Pro menangkap video dari kamera CSI Raspberry Pi atau webcam USB, mengodekannya sebagai H.264, lalu mengirimkannya sebagai RTP lewat UDP ke setiap stasiun darat yang **Aktifkan Video**-nya aktif. Mission Planner dan QGroundControl memutarnya langsung dari port 5600. Salinan stream juga mengisi pratinjau langsung di antarmuka web dan perekam di drone. Buka **Kamera → Pengaturan kamera**.

![Panel kontrol kamera dengan KAM 1 diatur ke kamera Raspberry Pi, pengaturan kamera untuk resolusi, FPS, bitrate, dan pemulihan stream, serta panel Pratinjau langsung](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera.webp)

*Kamera → Pengaturan kamera dengan kamera Raspberry Pi sebagai KAM 1 pada 1536×864 dan 30 FPS, bitrate Auto. Pratinjau langsung dimatikan di sini.*

## Atur kamera

1. Pasang kamera, lalu buka **Kamera → Pengaturan kamera**.
2. Atur **Aktifkan kamera?** ke **Ya**.
3. Klik slot **KAM 1** dan pilih kameranya. Kamera CSI tampil sebagai *Raspberry Pi Camera - imx708 (CSI)* atau serupa; kamera USB tampil dengan namanya.
4. Di bawah **Pengaturan kamera**, pilih **Resolusi** yang didukung kamera Anda. Ukuran yang tidak didukung ditandai.
5. Biarkan **Pilih FPS** pada **Auto** dan **Bitrate** pada `0` (auto) untuk memulai.
6. Di bawah **Pengaturan stream**, centang **Aktifkan pratinjau langsung?**, lalu pilih **Mulai**.
7. Di [Stasiun kontrol darat](https://docs.uavmatrix.com/id/uavcast-pro/ground-stations/), aktifkan **Aktifkan Video** untuk setiap stasiun darat yang harus menerima video.

Jika tidak ada kamera yang muncul di daftar, lihat **Log Aksi** di bagian bawah halaman. Di sana tampil setiap perangkat yang diperiksa detektor kamera dan alasan perangkat itu dilewati.

## Referensi pengaturan

| Pengaturan | Bawaan | Nilai | Catatan |
| --- | --- | --- | --- |
| **Aktifkan kamera?** | **Ya** | **Ya**, **Tidak** | **Tidak** menghentikan video sepenuhnya. |
| **KAM 1** | Kamera Raspberry Pi | Kamera yang terdeteksi, **Kamera jaringan (RTSP)…**, **Masukkan pipeline kustom** | Pilih **Kamera jaringan (RTSP)…** untuk kamera IP atau gimbal. Lihat [Kamera jaringan (IP)](https://docs.uavmatrix.com/id/uavcast-pro/camera/network-camera/). Pilih **Masukkan pipeline kustom** untuk menulis pipeline GStreamer Anda sendiri. Lihat [Pipeline kustom](https://docs.uavmatrix.com/id/uavcast-pro/camera/custom-pipeline/). |
| **Resolusi** | `640x480` | Ukuran yang dilaporkan kamera | Jika kamera tidak bisa menghasilkan ukuran tersebut, UAVcast-Pro kembali ke ukuran terbesar yang didukung dan mencatat ukuran yang dipakai. |
| **Pilih FPS** | **Auto** | **Auto** atau rate yang didukung kamera pada resolusi ini | **Auto** membiarkan kamera yang memilih. |
| **Bitrate** | `0` (**Auto**) | 0–10000 kbps, dalam kelipatan 100 | Atur nilai tetap untuk link seluler. |
| **Kecepatan Pemulihan Stream** | **Auto** | **Auto** (0), 1, 5, 10, 15, 30, 60, 90, 120 frame | Interval keyframe. Nilai lebih rendah memulihkan stream lebih cepat setelah packet loss dan mengatasi gambar yang buram dan abu-abu lewat VPN, dengan konsekuensi lebih banyak bandwidth. |
| **Pengaturan Balik** | Nonaktif | **Balik Vertikal**, **Balik Horizontal** | Kamera CSI. |
| **Rotasi** | `0°` | 0°, 90°, 180°, 270° | Kamera USB dan kamera non-CSI lainnya. |
| **Aktifkan pratinjau langsung?** | Aktif | Aktif, nonaktif | Pratinjau di halaman ini dan di Peta Penerbangan. Perekaman juga memakai salinan stream ini. |

Pengaturan tersimpan saat Anda mengubahnya. Jika stream yang sedang berjalan tidak menerapkan perubahan, pilih **Mulai ulang** di bawah **Pengaturan stream**.

## Pilih pengaturan untuk link Anda

Tidak ada satu pengaturan yang tepat untuk semua: bitrate harus muat di bagian link yang paling lambat dan menyisakan ruang untuk telemetri. Titik awal untuk satu kamera:

| Link | Resolusi | FPS | Bitrate | Kecepatan Pemulihan Stream |
| --- | --- | --- | --- | --- |
| Wi-Fi lokal atau Ethernet | 1920x1080 | 30 | 4000–6000 kbps | Auto |
| 4G/LTE yang bagus | 1280x720 | 30 | 1500–2500 kbps | 30 frame |
| 4G lemah atau jarak jauh | 1280x720 atau 854x480 | 15–20 | 800–1200 kbps | 15 frame |

Jika gambar membeku atau menjadi buram dan abu-abu setelah packet loss, turunkan bitrate dulu, lalu turunkan **Kecepatan Pemulihan Stream** agar keyframe datang lebih sering.

### Beban CPU

Indikator **Beban sistem** menunjukkan seberapa berat kerja encoder. Pada Raspberry Pi 5, setiap stream dikodekan secara perangkat lunak (Pi 5 tidak punya encoder H.264), jadi resolusi tinggi atau dua stream bisa membuat CPU penuh. Jika muncul peringatan *CPU hampir mencapai batasnya. Turunkan resolusi atau bitrate.*, lakukan itu sebelum terbang.

## Pratinjau langsung

**Pratinjau langsung** memutar stream di browser melalui server media bawaan (WebRTC di port **8889**). Tampilannya tertinggal beberapa ratus milidetik dari stream UDP yang diterima stasiun darat Anda, tergantung jaringan. Gunakan tombol buka di tab baru untuk menontonnya layar penuh. Browser memulai pratinjau dalam keadaan senyap; aktifkan suara di pemutar jika Anda memakai [audio](https://docs.uavmatrix.com/id/uavcast-pro/camera/audio/).

Pratinjau memerlukan browser yang bisa langsung menjangkau port 8889 di drone. Pratinjau berfungsi di LAN dan lewat VPN, tetapi tidak lewat **Open via Proxy** Fleet Manager, yang hanya membawa antarmuka web. Lewat internet, jangkau drone di alamat VPN-nya sendiri (Tailscale atau ZeroTier) untuk melihat pratinjau.

## Cara stream dikirim

| Stream | Transportasi | Port di stasiun darat |
| --- | --- | --- |
| Video kamera 1 | H.264, RTP melalui UDP | **Port video** (bawaan `5600`) |
| Video kamera 2 (dual stream) | H.264, RTP melalui UDP | **Port video (Kamera 2)**, bawaan Port video + 1 (`5601`) |
| Audio (opsional) | Opus atau [AAC](https://docs.uavmatrix.com/id/uavcast-pro/camera/audio/#aac), RTP melalui UDP | Port video + 2 (`5602`) |
| Pratinjau | WebRTC | Dari browser ke drone, port 8889 |

Drone mengirim stream ke stasiun darat. Stasiun darat tidak perlu memintanya, dan tidak ada yang di drone menunggu koneksi video yang masuk.

## Terkait

- [Kamera jaringan (IP)](https://docs.uavmatrix.com/id/uavcast-pro/camera/network-camera/)
- [Dua kamera: pergantian RC dan dual stream](https://docs.uavmatrix.com/id/uavcast-pro/camera/multi-camera/)
- [Audio](https://docs.uavmatrix.com/id/uavcast-pro/camera/audio/)
- [Rekaman dan tinjauan penerbangan](https://docs.uavmatrix.com/id/uavcast-pro/camera/recordings/)
- [Pipeline GStreamer kustom](https://docs.uavmatrix.com/id/uavcast-pro/camera/custom-pipeline/)
- [Pemecahan masalah: kamera tidak terdeteksi](https://docs.uavmatrix.com/id/troubleshooting/camera-not-detected/)
- [Pemecahan masalah: video patah-patah atau terlambat](https://docs.uavmatrix.com/id/troubleshooting/choppy-or-delayed-video/)

Source: https://docs.uavmatrix.com/id/uavcast-pro/camera/
