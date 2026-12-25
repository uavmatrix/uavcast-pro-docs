# Tidak ada video di QGroundControl atau Mission Planner

> Telemetri berfungsi, tetapi video tetap hitam di QGroundControl atau Mission Planner? Periksa kamera, Aktifkan Video, IP tujuan, UDP 5600, dan GCS.

Telemetri sampai dan drone muncul di peta, tetapi area video tetap hitam, atau jendela video QGroundControl menampilkan **WAITING FOR VIDEO**. Ikuti pengecekannya secara berurutan. Sebagian besar kasus teratasi di cek 2 atau 3.

![Tampilan Fly QGroundControl yang terhubung ke kendaraan ArduPilot: toolbar dengan Not Ready dan Stabilize, misi lima waypoint di peta dengan No GPS Lock for Vehicle, dan jendela video di pojok kiri bawah yang menampilkan WAITING FOR VIDEO](https://docs.uavmatrix.com/img/screenshots/gcs/qgroundcontrol--fly-view.webp)

*Gejalanya di QGroundControl: telemetri sampai (Not Ready dan Stabilize di toolbar; No GPS Lock karena pengujian di meja ini tidak punya GPS), tetapi jendela video di pojok kiri bawah menampilkan WAITING FOR VIDEO.*

| Yang Anda lihat | Kemungkinan penyebab | Mulai di |
| --- | --- | --- |
| Video hitam di GCS dan di pratinjau langsung UAVcast-Pro | Kamera tidak berjalan di drone | [Pemeriksaan 1](https://docs.uavmatrix.com/id/troubleshooting/no-video-in-gcs/#check-1) |
| Pratinjau langsung berfungsi, tetapi stasiun darat tetap hitam | Aktifkan Video mati untuk stasiun darat ini, atau IP salah | [Pemeriksaan 2](https://docs.uavmatrix.com/id/troubleshooting/no-video-in-gcs/#check-2) |
| Berfungsi di Wi-Fi rumah, hitam lewat 4G | Tujuan memakai IP lokal, bukan IP VPN | [Pemeriksaan 2](https://docs.uavmatrix.com/id/troubleshooting/no-video-in-gcs/#check-2) |
| Semuanya terlihat benar, tetap hitam di Windows | Firewall memblokir UDP masuk di port 5600 | [Pemeriksaan 3](https://docs.uavmatrix.com/id/troubleshooting/no-video-in-gcs/#check-3) |
| QGroundControl menampilkan video, Mission Planner tidak | Mission Planner belum memiliki sumber GStreamer | [Pemeriksaan 4](https://docs.uavmatrix.com/id/troubleshooting/no-video-in-gcs/#check-4) |

## Cek 1: Pastikan kamera mengirim stream di drone

Jika drone tidak menghasilkan video, tidak ada pengaturan stasiun darat yang bisa membantu.

1. Buka antarmuka web UAVcast-Pro dan buka **Kamera → Pengaturan kamera**.
2. Pastikan **Aktifkan kamera?** bernilai **Ya** dan kamera dipilih di **Pilih Kamera**.
3. Pastikan kamera berjalan: baris **Video** di dasbor seharusnya menampilkan **Berjalan**. Jika berhenti, tekan **Mulai** di halaman Kamera (tombolnya bertuliskan **Mulai ulang** saat kamera berjalan).
4. Nyalakan **Aktifkan pratinjau langsung?** dan lihat **Pratinjau langsung**. Jika Anda melihat gambar, kamera berfungsi dan Anda bisa lanjut ke cek 2.
5. Jika **Pilih Kamera** menampilkan **Tidak ada kamera yang tersedia**, buka [Kamera tidak terdeteksi](https://docs.uavmatrix.com/id/troubleshooting/camera-not-detected/).

![Halaman Pengaturan kamera UAVcast-Pro dengan KAM 1 aktif dan panel Pratinjau langsung yang menampilkan No Video Available](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera.webp)

*Kamera → Pengaturan kamera dengan KAM 1 aktif. Pratinjau langsung menampilkan No Video Available sampai Aktifkan pratinjau langsung? dicentang.*

> **Pratinjau langsung bukan stream ke stasiun darat**
>
> Pratinjau di browser melewati media server bawaan (WebRTC di port 8889). Stasiun darat menerima stream H.264 terpisah melalui UDP. Pratinjau yang berfungsi membuktikan kamera bekerja, bukan bahwa stream UDP sampai ke laptop Anda.

Jika **Log Aksi** di halaman Kamera menulis bahwa kamera *does not support* suatu resolusi, pilih nilai lain di **Resolusi**. UAVcast-Pro kembali ke ukuran terbesar yang didukung dan mencatat ukuran yang dipakai.

## Cek 2: Periksa tujuan stasiun darat

UAVcast-Pro hanya mengirim video ke tujuan yang videonya dinyalakan. Telemetri dan video memiliki sakelar terpisah, dan **keduanya mati pada tujuan baru**.

1. Buka **Stasiun Darat** dan cari kartu untuk komputer yang menjalankan stasiun darat Anda.
2. Pastikan **Aktifkan Endpoint** dan **Aktifkan Video** keduanya menyala.
3. Periksa **IP atau host tujuan**. Harus berupa alamat IPv4 komputer stasiun darat seperti dilihat dari drone. Nama host tidak diterima.
4. Periksa bahwa **Port video** bernilai `5600`, atau port tempat stasiun darat Anda mendengarkan.
5. Kolom tersimpan saat Anda keluar darinya atau menekan Enter. Tanda centang hijau menandakan penyimpanan berhasil.

![Port video 5600 dan sakelar Aktifkan Video dinyalakan](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/ground-control--video-enabled.webp)

*Ground Control Stations: tujuan dengan Aktifkan Video menyala dan Port video 5600.*

> **Terbang lewat 4G? Gunakan IP VPN**
>
> Melalui link seluler, drone tidak bisa menjangkau alamat lokal laptop Anda (seperti `192.168.1.20`). Gunakan alamat yang dimiliki laptop Anda di VPN (VPN Fleet Manager, Tailscale, atau ZeroTier). Di Windows, jalankan `ipconfig` dan cari adaptor Tailscale atau ZeroTier.

Memakai Fleet Manager? Tujuan dibuat otomatis saat Anda menambahkan binding stream, dan setiap drone tambahan di stasiun darat yang sama mendapat port sendiri. Periksa port video yang ditampilkan pada binding, bukan 5600. Lihat [Binding stream](https://docs.uavmatrix.com/id/fleet-manager/network/stream-bindings/).

## Cek 3: Izinkan UDP 5600 lewat firewall

Video datang sebagai lalu lintas UDP masuk. Di Windows, ini diblokir secara default, bahkan saat telemetri bisa lewat karena stasiun darat sudah meminta pengecualian.

**Windows**

Buka **PowerShell sebagai Administrator** dan jalankan:

```powershell
New-NetFirewallRule -DisplayName "UAV Video" -Direction Inbound -Protocol UDP -LocalPort 5600 -Action Allow
New-NetFirewallRule -DisplayName "MAVLink Telemetry" -Direction Inbound -Protocol UDP -LocalPort 14550 -Action Allow
```

Adaptor ZeroTier dan Tailscale sering dikelompokkan sebagai jaringan *Public*. Aturan yang dibuat dengan cara ini berlaku untuk semua profil.

**Linux**

```bash
sudo ufw allow 5600/udp comment 'UAV Video'
sudo ufw allow 14550/udp comment 'MAVLink Telemetry'
```

**macOS**

Firewall macOS mengizinkan UDP masuk untuk aplikasi yang Anda setujui. Jika Anda menekan *Tolak* saat QGroundControl pertama kali dijalankan, izinkan lagi di **System Settings → Network → Firewall → Options**.

## Cek 4: Atur video di stasiun darat Anda

**QGroundControl**

1. Klik ikon **Q**, lalu **Application Settings**.
2. Buka pengaturan video (**Video**, atau **General → Video** di versi lama).
3. Atur **Source** ke **UDP h.264 Video Stream**, dan pastikan alamat UDP memakai port `5600` (**UDP URL** `0.0.0.0:5600` di versi terbaru, **UDP Port** `5600` di versi lama).
4. Kembali ke tampilan Fly. Kotak video seharusnya menampilkan gambar dalam beberapa detik.

**Mission Planner**

Mission Planner menampilkan video di HUD. Jika tetap hitam, atur sumbernya secara manual:

1. Klik kanan HUD dan pilih **Video → Set GStreamer Source**.
2. Tempel pipeline ini dan konfirmasi:

```text
udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H264, payload=96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink
```

## Cek 5: Uji stream tanpa stasiun darat

Ini menyingkirkan perangkat lunak stasiun darat dari persoalan. Jika jendela dengan video terbuka, berarti drone, jaringan, dan firewall sudah benar, dan masalahnya ada di pengaturan GCS.

```bash
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

> **Windows: pilih instalasi Complete**
>
> Saat Anda memasang GStreamer (runtime MSVC 64-bit), pilih **Complete**. Instalasi Typical tidak menyertakan decoder H.264, dan perintahnya gagal dengan `no element "avdec_h264"`.

Tutup uji ini sebelum Anda membuka stasiun darat lagi: hanya satu program yang bisa mendengarkan port 5600 dalam satu waktu. Panduan penerima langkah demi langkah: [Mission Planner](https://docs.uavmatrix.com/id/uavcast-pro/ground-stations/mission-planner/), [QGroundControl](https://docs.uavmatrix.com/id/uavcast-pro/ground-stations/qgroundcontrol/), dan GStreamer di [Windows](https://docs.uavmatrix.com/id/uavcast-pro/ground-stations/gstreamer-windows/), [Linux](https://docs.uavmatrix.com/id/uavcast-pro/ground-stations/gstreamer-linux/), atau [macOS](https://docs.uavmatrix.com/id/uavcast-pro/ground-stations/gstreamer-macos/).

> **Video sudah ada, tetapi patah-patah lewat 4G?**
>
> Lihat [Video patah-patah atau tertunda](https://docs.uavmatrix.com/id/troubleshooting/choppy-or-delayed-video/).

## Masih tidak ada video?

[Unduh log](https://docs.uavmatrix.com/id/troubleshooting/collect-logs/) dengan **Server kamera** dipilih di daftar log, lalu kirim ke **[support@uavmatrix.com](mailto:support@uavmatrix.com)** beserta versi UAVcast-Pro Anda, model kamera, dan stasiun darat yang Anda pakai.

Terkait: [Pengaturan kamera](https://docs.uavmatrix.com/id/uavcast-pro/camera/) · [Stasiun darat](https://docs.uavmatrix.com/id/uavcast-pro/ground-stations/)

Source: https://docs.uavmatrix.com/id/troubleshooting/no-video-in-gcs/
