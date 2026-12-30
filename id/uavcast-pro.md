# UAVcast-Pro

> Referensi antarmuka web UAVcast-Pro: dasbor, flight controller, peta penerbangan, stasiun darat, kamera, modem, VPN, pemasangan Fleet Manager, pengguna, dan pengaturan.

Bagian ini menjelaskan setiap halaman antarmuka web UAVcast-Pro, sesuai urutan bilah samping aplikasi. Setiap halaman menjelaskan fungsi layar, cara mengaturnya, dan mencantumkan setiap pengaturan beserta nilai bawaannya. Baru mengenal UAVcast-Pro? Mulai dari [Panduan cepat](https://docs.uavmatrix.com/id/get-started/quick-start/).

## Operasi

[DashboardKondisi flight controller, GPS, link, video, dan daya sekilas.](https://docs.uavmatrix.com/id/uavcast-pro/dashboard/)[Aliran dataDasbor langsung kustom untuk nilai MAVLink atau sensor apa pun.](https://docs.uavmatrix.com/id/uavcast-pro/data-streams/)[Flight controllerLink USB atau UART dengan deteksi port dan baud rate otomatis, NTRIP/RTK, dan injektor.](https://docs.uavmatrix.com/id/uavcast-pro/flight-controller/)[Peta PenerbanganPeta langsung, HUD kokpit, arm/disarm, mode, misi, radio, inspektor, dan analisis log.](https://docs.uavmatrix.com/id/uavcast-pro/flight-map/)[Stasiun darat dan videoTujuan, plus panduan langkah demi langkah untuk pengaturan Mission Planner, QGroundControl, GStreamer, Android, dan VLC.](https://docs.uavmatrix.com/id/uavcast-pro/ground-stations/)

## Konektivitas

[ModemModem 4G/LTE HiLink dan tradisional dengan APN otomatis.](https://docs.uavmatrix.com/id/uavcast-pro/connectivity/cellular-modem/)[Jaringan privat virtualJaringan Tailscale atau ZeroTier Anda sendiri, agar telemetri dan video bekerja lewat 4G.](https://docs.uavmatrix.com/id/uavcast-pro/connectivity/vpn/)[DNS dinamisJaga agar nama host tetap mengarah ke IP publik drone.](https://docs.uavmatrix.com/id/uavcast-pro/connectivity/dynamic-dns/)[JaringanAntarmuka dan prioritas Wi-Fi atau modem.](https://docs.uavmatrix.com/id/uavcast-pro/connectivity/networks/)

## Media

[Pengaturan kameraKamera CSI dan USB, resolusi, bitrate, H.264 latensi rendah lewat UDP.](https://docs.uavmatrix.com/id/uavcast-pro/camera/)[Dua kameraPergantian channel RC atau dual stream.](https://docs.uavmatrix.com/id/uavcast-pro/camera/multi-camera/)[AudioAudio mikrofon di pratinjau dan ke stasiun darat.](https://docs.uavmatrix.com/id/uavcast-pro/camera/audio/)[RekamanPerekaman video dan telemetri di drone dengan tinjauan penerbangan.](https://docs.uavmatrix.com/id/uavcast-pro/camera/recordings/)

## Manajemen

[Manajemen FleetPasangkan drone dengan UAVmatrix Fleet Manager.](https://docs.uavmatrix.com/id/uavcast-pro/fleet-pairing/)[PenggunaLogin admin dan pengguna hanya-baca.](https://docs.uavmatrix.com/id/uavcast-pro/users/)[AplikasiPort, bahasa, log untuk dukungan, serta cadangan dan pemulihan basis data.](https://docs.uavmatrix.com/id/uavcast-pro/application-settings/)

## Port sekilas

| Port | Arah | Digunakan untuk |
| --- | --- | --- |
| TCP 80 | Browser → drone | Antarmuka web (dapat diatur) dan injektor HTTP |
| UDP 14550 | Drone → stasiun darat | Telemetri MAVLink (per tujuan, dapat diatur) |
| UDP 5600 | Drone → stasiun darat | Video, kamera 1 (per tujuan, dapat diatur) |
| UDP 5601 | Drone → stasiun darat | Video, kamera 2 dengan dual stream (Port video + 1 secara bawaan) |
| UDP 5602 | Drone → stasiun darat | Audio (Port video + 2) |
| TCP 8889, UDP 8189 | Browser → drone | Pratinjau langsung (sinyal dan media WebRTC) |
| TCP 8883 | Drone → Fleet Manager | Koneksi Fleet Manager (MQTT melalui TLS) |
| TCP 2101 | Drone → caster NTRIP | Koreksi RTK (port caster) |
| UDP 14600 | Sensor → drone | Injektor UDP (bawaan, dapat diatur) |

Source: https://docs.uavmatrix.com/id/uavcast-pro/
