# Mission Planner

> Hubungkan Mission Planner ke drone UAVcast-Pro: MAVLink lewat UDP 14550, video H.264 langsung di HUD dengan sumber GStreamer yang tepat, firewall Windows, kamera kedua, dan error umum.

Mission Planner menerima telemetri UAVcast-Pro lewat port UDP 14550 dan menampilkan video langsung di HUD-nya melalui sumber GStreamer pada port 5600. Telemetri cukup satu klik; video memerlukan pipeline yang ditempel sekali, yang kemudian diingat Mission Planner.

## Sebelum memulai

- Di drone, tujuan di [Stasiun Darat](https://docs.uavmatrix.com/id/uavcast-pro/ground-stations/) dengan alamat IP PC ini (alamat VPN lewat 4G), **Aktifkan Telemetri** menyala, dan **Aktifkan Video** menyala untuk video.
- Kamera sedang streaming di **Kamera → Pengaturan kamera**.
- Mission Planner versi terbaru di Windows. Cari IP PC ini dengan `ipconfig` di Command Prompt.

## Sambungkan telemetri

1. Di pojok kanan atas Mission Planner, pilih **UDP** di daftar koneksi. Baud rate diabaikan.
2. Pilih **Connect**.
3. Saat diminta port pendengar, biarkan `14550` (atau **Port telemetri** yang Anda atur di drone) dan pilih **OK**.
4. Mission Planner mengunduh parameter, dan drone muncul di peta.

![Tampilan Flight Data Mission Planner yang tersambung lewat UDP: kotak koneksi di kanan atas menampilkan UDP, link UDP14550-1-QUADRO, dan tombol DISCONNECT; HUD menampilkan DISARMED, Unhealthy AHRS dan GPS: No Fix](https://docs.uavmatrix.com/img/screenshots/gcs/mission-planner--connected.webp)

*Tersambung. Kotak di kanan atas menampilkan UDP dan link UDP14550-1-QUADRO, dan tombolnya kini bertuliskan DISCONNECT. Ini pengaturan unit uji tanpa GPS, sehingga HUD menampilkan DISARMED, Unhealthy AHRS dan GPS: No Fix.*

## Tampilkan video di HUD

1. Klik kanan HUD (horizon buatan) dan pilih **Video → Set GStreamer Source**.

2. Tempel pipeline ini lalu pilih **OK**:

   ```text
   udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H264, payload=96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink
   ```

3. Video menggantikan latar HUD dalam beberapa detik. Data penerbangan tetap di atasnya.

*Ilustrasi Mission Planner: menu klik kanan di HUD dengan Video disorot dan item submenunya Set GStreamer Source.*

*Ilustrasi Mission Planner, disederhanakan. (1) Klik kanan HUD, (2) Video, (3) Set GStreamer Source, lalu tempel pipeline.*

Mission Planner memakai salinannya sendiri dari GStreamer untuk HUD, jadi Anda tidak perlu memasang terpisah dari [GStreamer di Windows](https://docs.uavmatrix.com/id/uavcast-pro/ground-stations/gstreamer-windows/) untuk ini. Jika Mission Planner menawarkan untuk mengunduh GStreamer, izinkan.

Pertahankan bagian akhir pipeline persis seperti yang ditampilkan: Mission Planner membutuhkan `video/x-raw,format=BGRA ! appsink name=outsink` untuk menggambar gambar. Ubah hanya port-nya.

### Latensi lebih rendah

`rtpjitterbuffer` memperhalus paket yang tiba terlambat, dengan biaya penundaan sekitar 200 ms. Pada link yang bagus, Anda bisa memangkasnya:

```text
udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H264, payload=96" ! rtpjitterbuffer latency=0 ! rtph264depay ! avdec_h264 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink sync=false
```

Pada link 4G yang lemah, pertahankan jitter buffer bawaan; gambar tidak terlalu putus-putus.

## Izinkan Mission Planner lewat firewall Windows

Windows bertanya saat pertama kali Mission Planner mendengarkan jaringan. Izinkan di jaringan **Private** dan **Public**. Adaptor ZeroTier atau Tailscale sering dikategorikan sebagai **Public**, sehingga jika hanya Private yang dicentang, VPN akan terblokir.

Jika Anda menutup pemberitahuan itu, buka port di PowerShell sebagai administrator:

```powershell
New-NetFirewallRule -DisplayName "UAVcast-Pro telemetry" -Direction Inbound -Protocol UDP -LocalPort 14550 -Action Allow
New-NetFirewallRule -DisplayName "UAVcast-Pro video" -Direction Inbound -Protocol UDP -LocalPort 5600-5602 -Action Allow
```

## Kamera kedua (dual stream)

Saat [dual stream](https://docs.uavmatrix.com/id/uavcast-pro/camera/multi-camera/) aktif, kamera 2 dikirim ke **Port video (Kamera 2)**, secara default `5601`. HUD Mission Planner hanya menampilkan satu sumber. Ganti sumber HUD ke port 5601 saat Anda membutuhkan kamera 2, atau tonton kamera 2 di jendela GStreamer terpisah: lihat [GStreamer di Windows](https://docs.uavmatrix.com/id/uavcast-pro/ground-stations/gstreamer-windows/).

Audio (Port video + 2) diabaikan oleh Mission Planner. Putar dengan GStreamer.

## Masalah umum

| Gejala | Penyebab dan solusi |
| --- | --- |
| Tersambung lewat Wi-Fi, tidak ada apa-apa lewat 4G | Tujuan memakai IP LAN. Gunakan IP VPN PC ini. |
| *No heartbeat packets received* | Drone tidak mengirim ke PC ini: IP salah, **Aktifkan Telemetri** nonaktif, atau firewall memblokir UDP 14550. |
| Telemetri berfungsi, HUD tetap hitam | **Aktifkan Video** nonaktif untuk tujuan ini, kamera tidak berjalan, atau UDP 5600 diblokir. Uji dengan [GStreamer di Windows](https://docs.uavmatrix.com/id/uavcast-pro/ground-stations/gstreamer-windows/). |
| Video membeku atau bergaris abu-abu | Kehilangan paket. Turunkan bitrate di drone dan atur **Stream Recovery Rate** ke 15–30 frame. |
| Video berhenti saat program lain dibuka | Hanya satu program yang bisa mendengarkan satu port UDP. Tutup jendela GStreamer atau QGroundControl yang juga memakai 5600. |

Pemeriksaan lainnya: [Tidak ada video di QGroundControl atau Mission Planner](https://docs.uavmatrix.com/id/troubleshooting/no-video-in-gcs/) dan [Tidak ada telemetri di stasiun darat](https://docs.uavmatrix.com/id/troubleshooting/no-telemetry-in-gcs/).

Source: https://docs.uavmatrix.com/id/uavcast-pro/ground-stations/mission-planner/
