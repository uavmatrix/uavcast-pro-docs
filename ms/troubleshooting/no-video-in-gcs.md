# Tiada video dalam QGroundControl atau Mission Planner

> Telemetri berfungsi tetapi video kekal hitam dalam QGroundControl atau Mission Planner? Semak kamera, Dayakan Video, IP destinasi, UDP 5600 dan stesen darat.

Telemetri sampai dan drone muncul pada peta, tetapi kawasan video kekal hitam, atau tetingkap video QGroundControl memaparkan WAITING FOR VIDEO. Ikut semakan mengikut urutan. Kebanyakan kes diselesaikan oleh semakan 2 atau 3.

![Paparan Fly QGroundControl disambungkan kepada kenderaan ArduPilot: bar alat dengan Not Ready dan Stabilize, misi lima titik laluan pada peta dengan No GPS Lock for Vehicle, dan tetingkap video di penjuru kiri bawah memaparkan WAITING FOR VIDEO](https://docs.uavmatrix.com/img/screenshots/gcs/qgroundcontrol--fly-view.webp)

*Simptomnya dalam QGroundControl: telemetri sampai (Not Ready, Stabilize pada bar alat; No GPS Lock kerana persediaan bangku ini tiada GPS), tetapi tetingkap video di penjuru kiri bawah berkata WAITING FOR VIDEO.*

| Apa yang anda lihat | Punca yang mungkin | Mula di |
| --- | --- | --- |
| Video hitam dalam GCS dan dalam pratonton langsung UAVcast-Pro | Kamera tidak berjalan pada drone | [Semakan 1](https://docs.uavmatrix.com/ms/troubleshooting/no-video-in-gcs/#check-1) |
| Pratonton langsung berfungsi, stesen darat kekal hitam | Dayakan Video dimatikan untuk stesen darat ini, atau IP salah | [Semakan 2](https://docs.uavmatrix.com/ms/troubleshooting/no-video-in-gcs/#check-2) |
| Berfungsi di Wi-Fi di rumah, hitam melalui 4G | Destinasi menggunakan IP tempatan dan bukan IP VPN | [Semakan 2](https://docs.uavmatrix.com/ms/troubleshooting/no-video-in-gcs/#check-2) |
| Semuanya kelihatan betul, masih hitam pada Windows | Tembok api menyekat UDP masuk pada port 5600 | [Semakan 3](https://docs.uavmatrix.com/ms/troubleshooting/no-video-in-gcs/#check-3) |
| QGroundControl menunjukkan video, Mission Planner tidak | Mission Planner tiada sumber GStreamer ditetapkan | [Semakan 4](https://docs.uavmatrix.com/ms/troubleshooting/no-video-in-gcs/#check-4) |

## Semakan 1: Sahkan kamera sedang strim pada drone

Jika drone tidak menghasilkan video, tiada tetapan stesen darat akan membantu.

1. Buka antara muka web UAVcast-Pro dan pergi ke **Kamera → Tetapan kamera**.
2. Semak bahawa **Dayakan Kamera?** ialah **Ya** dan kamera dipilih dalam **Pilih Kamera**.
3. Semak bahawa kamera berjalan: baris **Video** pada papan pemuka sepatutnya berbunyi **Sedang berjalan**. Jika ia berhenti, tekan **Mula** pada halaman Kamera (butang itu berbunyi **Mulakan semula** semasa kamera berjalan).
4. Hidupkan **Dayakan Pratonton Langsung?** dan lihat **Pratonton langsung**. Jika anda nampak gambar, kamera berfungsi dan anda boleh pergi ke semakan 2.
5. Jika **Pilih Kamera** memaparkan **Tiada kamera tersedia**, pergi ke [Kamera tidak dikesan](https://docs.uavmatrix.com/ms/troubleshooting/camera-not-detected/).

![Halaman Tetapan Kamera UAVcast-Pro dengan CAM 1 didayakan dan panel Pratonton Langsung memaparkan Tiada video tersedia](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera.webp)

*Kamera → Tetapan kamera dengan CAM 1 didayakan. Pratonton langsung memaparkan Tiada video tersedia sehingga Dayakan Pratonton Langsung? ditandakan.*

> **Pratonton bukan strim stesen darat**
>
> Pratonton pelayar melalui pelayan media terbina dalam (WebRTC pada port 8889). Stesen darat menerima strim H.264 berasingan melalui UDP. Pratonton yang berfungsi membuktikan kamera berfungsi, bukan bahawa strim UDP sampai ke komputer riba anda.

Jika **Log Tindakan** pada halaman Kamera menyebut kamera *does not support* satu resolusi, pilih nilai lain dalam **Resolusi**. UAVcast-Pro kembali kepada saiz terbesar yang disokong dan mencatat saiz yang digunakannya.

## Semakan 2: Semak destinasi stesen darat

UAVcast-Pro hanya menghantar video ke destinasi yang video dihidupkan. Telemetri dan video mempunyai suis berasingan, dan **kedua-duanya dimatikan pada destinasi baharu**.

1. Pergi ke **Stesen Darat** dan cari kad bagi komputer yang menjalankan stesen darat anda.
2. Pastikan **Dayakan Titik Akhir** dan **Dayakan Video** kedua-duanya dihidupkan.
3. Semak **IP atau Hos Destinasi**. Ia mesti alamat IPv4 komputer stesen darat seperti yang dilihat dari drone. Nama hos tidak diterima.
4. Semak bahawa **Port video** ialah `5600`, atau port yang didengari stesen darat anda.
5. Medan disimpan apabila anda keluar daripadanya atau menekan Enter. Tanda hijau mengesahkan simpanan.

![Port video 5600 dan suis Dayakan Video dihidupkan](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/ground-control--video-enabled.webp)

*Stesen Darat: destinasi dengan Dayakan Video dihidupkan dan Port video 5600.*

> **Terbang melalui 4G? Gunakan IP VPN**
>
> Melalui sambungan selular drone tidak dapat mencapai alamat tempatan komputer riba anda (seperti `192.168.1.20`). Gunakan alamat yang komputer riba anda ada pada VPN (VPN Fleet Manager, Tailscale atau ZeroTier). Pada Windows, jalankan `ipconfig` dan cari penyesuai Tailscale atau ZeroTier.

Menggunakan Fleet Manager? Destinasi dicipta untuk anda apabila anda menambah pengikatan strim, dan setiap drone tambahan pada stesen darat yang sama mendapat port sendiri. Semak port video yang ditunjukkan pada pengikatan itu, bukan 5600. Lihat [Pengikatan strim](https://docs.uavmatrix.com/ms/fleet-manager/network/stream-bindings/).

## Semakan 3: Benarkan UDP 5600 melalui tembok api

Video sampai sebagai trafik UDP masuk. Pada Windows ini disekat secara lalai, walaupun telemetri berjaya kerana stesen darat meminta pengecualian.

**Windows**

Buka **PowerShell sebagai Pentadbir** dan jalankan:

```powershell
New-NetFirewallRule -DisplayName "UAV Video" -Direction Inbound -Protocol UDP -LocalPort 5600 -Action Allow
New-NetFirewallRule -DisplayName "MAVLink Telemetry" -Direction Inbound -Protocol UDP -LocalPort 14550 -Action Allow
```

Adapter ZeroTier dan Tailscale selalunya dikelaskan sebagai rangkaian *Awam*. Peraturan yang dicipta dengan cara ini terpakai untuk semua profil.

**Linux**

```bash
sudo ufw allow 5600/udp comment 'UAV Video'
sudo ufw allow 14550/udp comment 'MAVLink Telemetry'
```

**macOS**

Tembok api macOS membenarkan UDP masuk untuk aplikasi yang anda luluskan. Jika anda menekan *Tolak* apabila QGroundControl mula-mula dilancarkan, benarkannya semula dalam **Tetapan Sistem → Rangkaian → Tembok api → Pilihan**.

## Semakan 4: Sediakan video dalam stesen darat anda

**QGroundControl**

1. Klik ikon **Q**, kemudian **Application Settings**.
2. Buka tetapan video (**Video**, atau **General → Video** dalam versi lama).
3. Tetapkan **Source** kepada **UDP h.264 Video Stream**, dan semak bahawa alamat UDP menggunakan port `5600` (**UDP URL** `0.0.0.0:5600` dalam versi semasa, **UDP Port** `5600` dalam versi lama).
4. Kembali ke paparan Fly. Tile video sepatutnya memaparkan gambar dalam beberapa saat.

**Mission Planner**

Mission Planner memaparkan video dalam HUD. Jika ia kekal hitam, tetapkan sumber secara manual:

1. Klik kanan HUD dan pilih **Video → Set GStreamer Source**.
2. Tampal saluran paip ini dan sahkan:

```text
udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H264, payload=96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink
```

## Semakan 5: Uji strim tanpa stesen darat

Ini mengeluarkan perisian stesen darat daripada persamaan. Jika tetingkap dengan video dibuka, drone, rangkaian dan tembok api baik-baik sahaja dan masalahnya terletak pada tetapan GCS.

```bash
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

> **Windows: pilih pemasangan Complete**
>
> Apabila anda memasang GStreamer (MSVC 64-bit runtime), pilih **Complete**. Pemasangan Typical tidak menyertakan penyahkod H.264 dan arahan itu gagal dengan `no element "avdec_h264"`.

Tutup ujian sebelum anda membuka semula stesen darat anda: hanya satu program boleh mendengar pada port 5600 pada satu-satu masa. Panduan persediaan penerima langkah demi langkah: [Mission Planner](https://docs.uavmatrix.com/ms/uavcast-pro/ground-stations/mission-planner/), [QGroundControl](https://docs.uavmatrix.com/ms/uavcast-pro/ground-stations/qgroundcontrol/), dan GStreamer pada [Windows](https://docs.uavmatrix.com/ms/uavcast-pro/ground-stations/gstreamer-windows/), [Linux](https://docs.uavmatrix.com/ms/uavcast-pro/ground-stations/gstreamer-linux/) atau [macOS](https://docs.uavmatrix.com/ms/uavcast-pro/ground-stations/gstreamer-macos/).

> **Video sudah ada, tetapi tersekat melalui 4G?**
>
> Lihat [Video tersekat atau lewat](https://docs.uavmatrix.com/ms/troubleshooting/choppy-or-delayed-video/).

## Masih tiada video?

[Muat turun log](https://docs.uavmatrix.com/ms/troubleshooting/collect-logs/) dengan **Pelayan Kamera** dipilih dalam senarai log, dan hantar kepada **[support@uavmatrix.com](mailto:support@uavmatrix.com)** bersama versi UAVcast-Pro anda, model kamera dan stesen darat yang anda guna.

Berkaitan: [Tetapan kamera](https://docs.uavmatrix.com/ms/uavcast-pro/camera/) · [Stesen darat](https://docs.uavmatrix.com/ms/uavcast-pro/ground-stations/)

Source: https://docs.uavmatrix.com/ms/troubleshooting/no-video-in-gcs/
