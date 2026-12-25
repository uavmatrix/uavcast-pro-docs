# Apa itu UAVcast-Pro?

> UAVcast-Pro mengubah Raspberry Pi atau komputer Linux di drone menjadi link data 4G/LTE untuk telemetri MAVLink dan video H.264. Lihat cara kerjanya bersama Fleet Manager.

UAVcast-Pro adalah perangkat lunak untuk komputer pendamping di drone Anda, biasanya Raspberry Pi. Perangkat lunak ini membaca MAVLink dari flight controller MAVLink apa pun (ArduPilot atau PX4), mengalirkan video H.264 dari satu atau dua kamera, dan mengirim keduanya ke stasiun kontrol darat (GCS) Anda lewat Wi-Fi, Ethernet, atau modem 4G/LTE. Anda mengatur dan memantau perangkat ini dari antarmuka web yang berjalan di drone.

UAVmatrix Fleet Manager adalah dasbor berbasis cloud yang melengkapinya. Pasangkan drone yang menjalankan UAVcast-Pro dengan Fleet Manager, dan Anda bisa melihat seluruh armada dalam satu peta, membuka terminal jarak jauh, merencanakan misi, serta meneruskan video dan telemetri ke stasiun darat tanpa port forwarding. Fleet Manager disertakan dalam setiap lisensi UAVcast-Pro.

## Cara komponennya terhubung

```text
 Flight controller ──USB/UART──►  Komputer pendamping running UAVcast-Pro
 (ArduPilot, PX4)                  │  MAVLink router, camera server, modem,
 Camera(s) ──CSI/USB────────────►  │  VPN, NTRIP client, recorder, web UI
                                   │
                                   ├── UDP 14550 (telemetry) ─┐
                                   ├── UDP 5600  (video)    ──┼─► Mission Planner / QGroundControl
                                   │                          │   over LAN, VPN or 4G
                                   └── MQTT/TLS 8883 ─────────┴─► Fleet Manager (optional)
```

- **Di drone**: UAVcast-Pro mengendalikan port serial flight controller dan meneruskan MAVLink ke setiap stasiun darat yang Anda tambahkan. Server kamera meng-encode H.264 dan mengirim RTP lewat UDP ke stasiun darat yang sama. Tidak ada yang mendengarkan koneksi telemetri masuk kecuali Anda menambahkannya.
- **Antara drone dan darat**: di jaringan lokal, IP stasiun darat saja sudah cukup. Lewat 4G drone tidak punya alamat publik, jadi kedua ujungnya harus berada di VPN. [VPN Fleet Manager](https://docs.uavmatrix.com/id/uavcast-pro/connectivity/vpn/), yang disertakan dalam setiap lisensi, melakukan ini untuk Anda. UAVcast-Pro juga bisa bergabung ke jaringan Tailscale atau ZeroTier milik Anda sendiri.
- **Di cloud**: setelah dipasangkan, drone menjaga koneksi MQTT keluar yang diautentikasi dengan sertifikat ke Fleet Manager. Lihat [Pasangkan drone dengan Fleet Manager](https://docs.uavmatrix.com/id/uavcast-pro/fleet-pairing/).

## Yang bisa Anda lakukan

| Area | Fungsi | Halaman |
| --- | --- | --- |
| Telemetri | Mendeteksi otomatis port dan baud rate flight controller, meneruskan MAVLink ke stasiun darat dalam jumlah berapa pun, serta tujuan hanya-baca yang opsional | [Flight controller](https://docs.uavmatrix.com/id/uavcast-pro/flight-controller/), [Stasiun darat](https://docs.uavmatrix.com/id/uavcast-pro/ground-stations/) |
| Video | Kamera CSI Raspberry Pi dan kamera USB, dua kamera dengan pergantian RC atau dual stream, audio, pipeline GStreamer kustom | [Kamera dan video](https://docs.uavmatrix.com/id/uavcast-pro/camera/) |
| Perekaman | Merekam video dan telemetri setiap penerbangan di drone, dengan pemutar tinjauan penerbangan | [Rekaman](https://docs.uavmatrix.com/id/uavcast-pro/camera/recordings/) |
| Peta penerbangan | Peta langsung, HUD kokpit, arm/disarm, RTL dan loiter, perencana misi, inspektur MAVLink, analisis log | [Peta penerbangan](https://docs.uavmatrix.com/id/uavcast-pro/flight-map/) |
| Konektivitas | Modem 4G/LTE dengan APN otomatis, VPN Fleet Manager atau jaringan Tailscale atau ZeroTier milik Anda, DNS dinamis, prioritas Wi-Fi atau modem | [Konektivitas](https://docs.uavmatrix.com/id/uavcast-pro/connectivity/) |
| RTK | Klien NTRIP yang mengirim koreksi RTCM3 ke flight controller | [NTRIP / RTK](https://docs.uavmatrix.com/id/uavcast-pro/flight-controller/ntrip-rtk/) |
| Data kustom | Menghubungkan sensor dan skrip ke MAVLink, lalu membuat grafiknya | [Injektor](https://docs.uavmatrix.com/id/uavcast-pro/flight-controller/injectors/), [Aliran data](https://docs.uavmatrix.com/id/uavcast-pro/data-streams/) |

## Yang Anda perlukan

- Komputer pendamping Linux 64-bit (arm64 atau amd64). Raspberry Pi 3, 4, 5, dan Zero 2 W adalah pilihan yang umum. Mini PC x86 juga bisa dipakai, begitu pula NVIDIA Jetson, Orange Pi, dan board arm64 lain mulai UAVcast-Pro 6.5.3. Lihat [Persyaratan hardware](https://docs.uavmatrix.com/id/get-started/hardware-requirements/).
- Flight controller MAVLink: ArduPilot atau PX4. Tombol mode terbang mengikuti nama mode ArduPilot.
- Lisensi UAVcast-Pro dari [toko UAVmatrix](https://uavmatrix.com/products/). Lihat [Lisensi dan aktivasi](https://docs.uavmatrix.com/id/get-started/license-activation/).
- Untuk penerbangan di luar jangkauan Wi-Fi: modem 4G/LTE dan kartu SIM data.

## Langkah berikutnya

[Panduan cepatDari Raspberry Pi baru sampai telemetri dan video di Mission Planner atau QGroundControl.](https://docs.uavmatrix.com/id/get-started/quick-start/)[Instal UAVcast-ProSatu perintah di Raspberry Pi OS, Debian, atau Ubuntu (arm64 dan amd64).](https://docs.uavmatrix.com/id/get-started/installation/)[Aktifkan lisensiAktifkan di perangkat, periksa slot perangkat, dan pindahkan lisensi ke hardware baru.](https://docs.uavmatrix.com/id/get-started/license-activation/)

Source: https://docs.uavmatrix.com/id/get-started/overview/
