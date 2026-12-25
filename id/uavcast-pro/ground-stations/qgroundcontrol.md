# QGroundControl

> Dapatkan telemetri UAVcast-Pro dan video H.264 langsung ke QGroundControl di Windows, macOS, atau Linux: koneksi otomatis UDP 14550, sumber video UDP h.264 di port 5600, mode latensi rendah, dan solusi.

QGroundControl mendengarkan MAVLink di port UDP 14550 secara bawaan, sehingga drone UAVcast-Pro muncul begitu telemetrinya tiba. Untuk video, atur sumber video ke **UDP h.264 Video Stream** di port 5600 sekali saja. QGroundControl sudah punya GStreamer di dalamnya, jadi tidak ada yang perlu dipasang lagi. Cara ini sama di Windows, macOS, dan Linux; untuk tablet lihat [Android](https://docs.uavmatrix.com/id/uavcast-pro/ground-stations/android/).

## Sebelum memulai

- Di drone, tujuan di [Stasiun Darat](https://docs.uavmatrix.com/id/uavcast-pro/ground-stations/) dengan alamat IP komputer ini (alamat VPN lewat 4G), **Aktifkan Telemetri** menyala, dan **Aktifkan Video** menyala untuk video.
- Kamera sedang streaming di **Kamera → Pengaturan kamera**.
- QGroundControl dari [qgroundcontrol.com](https://qgroundcontrol.com/).

## Telemetri

Jalankan QGroundControl. Dalam beberapa detik setelah paket pertama, kendaraan muncul dan toolbar menampilkan mode terbang serta baterainya.

![Tampilan Fly QGroundControl yang tersambung ke kendaraan ArduPilot: toolbar dengan Not Ready dan Stabilize, misi lima waypoint di peta dengan No GPS Lock for Vehicle, dan jendela video di pojok kiri bawah bertuliskan WAITING FOR VIDEO](https://docs.uavmatrix.com/img/screenshots/gcs/qgroundcontrol--fly-view.webp)

*Telemetri berfungsi: toolbar menampilkan status dan mode terbang kendaraan (Not Ready, Stabilize). Ini pengaturan unit uji tanpa GPS, sehingga muncul No GPS Lock for Vehicle. Jendela video (kiri bawah) bertuliskan WAITING FOR VIDEO sampai video diatur di bawah.*

Tidak ada yang muncul? Periksa apakah koneksi UDP otomatis aktif: ikon **Q** → **Application Settings**, lalu **AutoConnect to the following devices** → centang **UDP** (bawaan). Tergantung versi QGroundControl, daftar AutoConnect ada di halaman **Comm Links** atau halaman **General**. Jika Anda mengatur **Port telemetri** selain 14550 di drone, tambahkan link sebagai gantinya: **Application Settings** → **Comm Links** → **Add**, ketik **UDP**, port yang Anda pilih, lalu **Connect**.

## Video

1. Klik ikon **Q** (kiri atas) → **Application Settings**.
2. Buka halaman **Video**. Pada versi lama, video berupa bagian **Video** di halaman **General**.
3. Atur **Source** ke **UDP h.264 Video Stream**.
4. Periksa alamat UDP. Bawaan `0.0.0.0:5600` mendengarkan port 5600, yang sesuai dengan **Port video** bawaan drone. Jika Anda mengubah **Port video** di drone, gunakan port itu di sini. Versi terbaru menyebut kolom ini **UDP URL**; versi lama menampilkan angka **UDP Port**.
5. Kembali ke tampilan **Fly**. Video muncul di jendela kecil di pojok. Klik untuk menukar video dan peta.

*Ilustrasi Application Settings QGroundControl: halaman Video dengan Source diatur ke UDP h.264 Video Stream, alamat UDP 0.0.0.0:5600, dan Low Latency Mode.*

*Ilustrasi QGroundControl, disederhanakan. (1) Ikon Q → Application Settings, (2) Video, (3) Source UDP h.264 Video Stream, (4) UDP URL dengan port 5600.*

### Mode latensi rendah

Di pengaturan video yang sama, nyalakan **Low Latency Mode**. QGroundControl lalu membuang frame yang terlambat alih-alih menyimpannya di buffer, sehingga penundaan berkurang cukup banyak pada link yang bagus. Pada link 4G yang lemah, ini bisa membuat gambar tersendat; matikan lagi jika itu terjadi.

## Firewall

- **Windows**: izinkan QGroundControl di jaringan **Private** dan **Public** saat Windows memintanya. Adaptor VPN (ZeroTier, Tailscale) sering dikategorikan sebagai Public. Untuk membuka port secara manual, lihat [Mission Planner: firewall Windows](https://docs.uavmatrix.com/id/uavcast-pro/ground-stations/mission-planner/#allow-mission-planner-through-the-windows-firewall); aturannya sama.
- **macOS**: izinkan koneksi masuk untuk QGroundControl saat macOS memintanya.
- **Linux**: jika `ufw` aktif, jalankan `sudo ufw allow 14550/udp` dan `sudo ufw allow 5600:5602/udp`.

## Kamera kedua dan audio

QGroundControl memutar satu stream video. Saat [dual stream](https://docs.uavmatrix.com/id/uavcast-pro/camera/multi-camera/) aktif, kamera 2 dikirim ke port 5601: ubah UDP port ke `5601` untuk menontonnya, atau buka kamera 2 di jendela GStreamer ([Windows](https://docs.uavmatrix.com/id/uavcast-pro/ground-stations/gstreamer-windows/), [Linux](https://docs.uavmatrix.com/id/uavcast-pro/ground-stations/gstreamer-linux/), [macOS](https://docs.uavmatrix.com/id/uavcast-pro/ground-stations/gstreamer-macos/)) di samping QGroundControl.

QGroundControl mengabaikan audio. Putar dengan GStreamer di Port video + 2 (`5602`).

## Masalah umum

| Gejala | Penyebab dan solusi |
| --- | --- |
| *Waiting For Vehicle Connection* | Tidak ada telemetri yang sampai ke komputer ini. Periksa IP tujuan (IP VPN lewat 4G), **Aktifkan Telemetri**, dan firewall. |
| Telemetri berfungsi, jendela video bilang tidak ada video | **Aktifkan Video** nonaktif, kamera tidak berjalan, sumber bukan **UDP h.264 Video Stream**, atau UDP 5600 diblokir. |
| Video muncul, lalu membeku lewat 4G | Kehilangan paket. Turunkan bitrate di drone, atur **Stream Recovery Rate** ke 15–30 frame, dan matikan **Low Latency Mode**. |
| Kendaraan muncul dua kali | Dua tujuan mengarah ke komputer ini, atau link kedua menduplikasi koneksi otomatis. Hapus salah satunya. |
| Video berhenti saat Anda memulai tes GStreamer | Hanya satu program yang bisa mendengarkan satu port UDP. Tutup salah satunya. |

Pemeriksaan lainnya: [Tidak ada video di QGroundControl atau Mission Planner](https://docs.uavmatrix.com/id/troubleshooting/no-video-in-gcs/).

Source: https://docs.uavmatrix.com/id/uavcast-pro/ground-stations/qgroundcontrol/
