# Persyaratan hardware

> Raspberry Pi atau komputer Linux, flight controller, kamera, dan modem 4G/LTE yang bisa dipakai dengan UAVcast-Pro, serta persyaratan kabel, daya, dan penyimpanan.

UAVcast-Pro berjalan di komputer pendamping Linux 64-bit yang terhubung ke flight controller MAVLink apa pun (ArduPilot atau PX4). Tambahkan kamera untuk video dan modem 4G/LTE untuk terbang di luar jangkauan Wi-Fi. Kombinasi yang paling umum adalah Raspberry Pi 4 atau 5 dengan kamera Pi dan modem USB.

## Komputer pendamping

UAVcast-Pro bisa diinstal di board atau PC Linux **64-bit** apa pun dengan CPU **arm64** atau **amd64 (x86-64)** yang menjalankan Raspberry Pi OS, Debian, atau Ubuntu. Sistem 32-bit (`armv7l`, `i686`) tidak didukung.

| Board | Status | Keterangan |
| --- | --- | --- |
| Raspberry Pi 5 | Didukung | Tidak ada encoder H.264 perangkat keras. Video di-encode dengan perangkat lunak, jadi perhatikan indikator **Beban sistem** di halaman Kamera saat memakai resolusi tinggi atau dua stream. |
| Raspberry Pi 4 | Didukung, direkomendasikan | Keseimbangan yang baik antara CPU, konsumsi daya, dan harga. RAM 2 GB atau lebih. |
| Raspberry Pi 3 / 3B+ | Didukung | Cukup untuk telemetri dan satu stream 720p. Instalasi memakan waktu sekitar 30 menit. |
| Raspberry Pi Zero 2 W | Didukung | Paling kecil dan paling ringan. Instalasi memakan waktu sekitar 30 menit; jaga video tetap sederhana. |
| Raspberry Pi Compute Module 3+/4 | Didukung | Sama dengan model Pi yang sesuai. |
| NVIDIA Jetson, Orange Pi, Banana Pi, dan board arm64 lainnya | Didukung | Gunakan image Ubuntu atau Debian 64-bit dari vendor. UAVcast-Pro mengenali board ini dan menyarankan port serial-nya untuk flight controller. Gunakan kamera USB, karena kamera CSI Raspberry Pi hanya berfungsi di Pi. |
| PC x86-64 (Intel NUC, mini PC, laptop) | Didukung | Memakai build amd64. Adaptor serial USB muncul sebagai `/dev/ttyUSB*` atau `/dev/ttyACM*`. |

Jalankan `uname -m` di board untuk memeriksa arsitekturnya. Hasilnya harus `aarch64` atau `x86_64`.

> **Board arm64 selain Raspberry Pi**
>
> Jetson, Orange Pi, Banana Pi, dan board arm64 lain yang bukan Raspberry Pi memerlukan UAVcast-Pro 6.5.3 atau yang lebih baru. Installer lama akan berhenti di board tersebut dengan pesan *Device is not a Raspberry Pi*.

### Penyimpanan

- Minimum **500 MB ruang kosong** di disk root, jika tidak, installer akan berhenti. Kartu 8 GB atau lebih besar adalah batas minimum yang praktis; gunakan 32 GB atau lebih jika Anda merekam video di drone.
- Gunakan kartu microSD berkualitas baik dengan peringkat A1 atau A2, atau boot dari SSD. Rekaman juga bisa disimpan ke flash drive USB atau SSD (lihat [Rekaman](https://docs.uavmatrix.com/id/uavcast-pro/camera/recordings/)).

> **Lisensi terikat pada perangkat penyimpanan**
>
> UAVcast-Pro mengenali perangkat dari nomor seri CPU-nya ditambah nomor seri disk boot (kartu SD atau SSD). Memindahkan ke kartu SD baru dihitung sebagai perangkat baru. Lepaskan dulu pendaftaran perangkat lama. Lihat [Pindah ke hardware baru](https://docs.uavmatrix.com/id/get-started/license-activation/#move-to-new-hardware).

### Daya

Raspberry Pi membutuhkan catu daya **5,1 V** yang stabil dan mampu menyuplai Pi beserta semua perangkat di port USB-nya. Modem 4G bisa menarik arus jauh di atas 500 mA saat mengirim data, dan kamera USB menambah beban lagi.

- Beri daya Pi dari BEC 5 V atau regulator khusus yang kapasitasnya cukup untuk seluruh beban. Port TELEM atau USB flight controller tidak dapat memberi daya ke Pi.
- Jika modem membuat tegangan Pi turun, beri daya dari hub USB yang punya catu daya sendiri atau dari catu daya 5 V terpisah.
- Periksa baris **Catu daya** di [Dasbor](https://docs.uavmatrix.com/id/uavcast-pro/dashboard/). *Tegangan terlalu rendah - gunakan catu daya yang lebih kuat* berarti tegangan Pi sedang rendah saat ini. *Diperlambat (panas atau daya)* berarti CPU sedang dibatasi kecepatannya.

## Flight controller

UAVcast-Pro bekerja dengan **flight controller MAVLink apa pun**: ArduPilot (Copter, Plane, Rover, Sub) dan PX4, pada keluarga Pixhawk dan Cube, Matek, Holybro, CUAV, mRo, dan sebagian besar board lainnya. MAVLink 2 direkomendasikan.

Nama mode terbang dan tombol mode (di Peta penerbangan dan di Fleet Manager) memakai mode ArduPilot untuk Copter, Plane, Rover, dan Sub. Pada flight controller PX4, telemetri, video, penerusan ke stasiun darat, peta, dan HUD bekerja dengan cara yang sama. Gunakan stasiun darat Anda untuk mengubah mode terbang PX4.

Hubungkan dengan salah satu dari dua cara:

| Jenis | Pengkabelan | Kapan digunakan |
| --- | --- | --- |
| **USB** | Kabel USB dari port USB flight controller ke komputer pendamping. | Paling mudah. Tidak ada baud rate yang perlu diatur. Gunakan kabel data yang pendek dan berkualitas baik. |
| **UART / Serial** | Port TELEM TX ke RX computer, RX ke TX computer, GND ke GND. Atau kabel USB-serial (FTDI). | Saat port USB dipakai untuk keperluan lain, atau agar instalasi lebih rapi. Aktifkan MAVLink pada port itu: `SERIALx_PROTOCOL = 2` (MAVLink2) di ArduPilot, `MAV_x_CONFIG` di PX4. |

**Khusus Raspberry Pi:** UART GPIO adalah `/dev/serial0` (GPIO 14 TX, GPIO 15 RX). Installer membebaskannya untuk flight controller: installer menonaktifkan konsol login serial dan, pada Pi 3, 4, dan Zero 2 W, memindahkan Bluetooth dari UART. Jangan pernah menghubungkan pin 5 V flight controller ke Pi jika keduanya memiliki catu daya sendiri.

Pada board lain, gunakan UART board (misalnya `ttyTHS*` pada Jetson, `ttyS*` pada Orange Pi) atau adaptor USB-serial.

| Port TELEM flight controller | Header GPIO Raspberry Pi |
| --- | --- |
| TX | GPIO 15 (RXD), pin 10 |
| RX | GPIO 14 (TXD), pin 8 |
| GND | GND, misalnya pin 6 |

TX selalu ke RX. Biarkan pin 5 V pada port TELEM tidak terhubung.

UAVcast-Pro mencari port dan baud rate secara otomatis. Lihat [Hubungkan flight controller](https://docs.uavmatrix.com/id/uavcast-pro/flight-controller/).

## Kamera

| Kamera | Keterangan |
| --- | --- |
| Modul kamera Raspberry Pi (v1, v2, v3, HQ, Global Shutter) dan kamera CSI libcamera lainnya | Latensi paling rendah. Raspberry Pi 5 dan Compute Module bisa menjalankan dua kamera CSI. |
| Webcam USB (UVC) seperti Logitech C920 atau C615 | Tinggal colok dan pakai. Terdeteksi sebagai `/dev/video*`. |
| Sumber HDMI (GoPro, gimbal kamera) | Lewat bridge HDMI-ke-CSI (terdeteksi sebagai kamera CSI) atau stik capture HDMI USB (terdeteksi sebagai kamera USB). |
| Kamera IP dan gimbal dengan RTSP | Tambahkan sebagai [kamera jaringan](https://docs.uavmatrix.com/id/uavcast-pro/camera/network-camera/). |
| Sumber lain yang bisa dibaca GStreamer | Lewat [pipeline kustom](https://docs.uavmatrix.com/id/uavcast-pro/camera/custom-pipeline/). |

Dua kamera bisa berjalan bersamaan, baik dipindah dengan channel RC maupun di-stream bersamaan. Lihat [Dua kamera dan pergantian RC](https://docs.uavmatrix.com/id/uavcast-pro/camera/multi-camera/). Untuk audio, mikrofon USB apa pun atau webcam dengan mikrofon bawaan bisa dipakai. Lihat [Audio](https://docs.uavmatrix.com/id/uavcast-pro/camera/audio/).

## Modem 4G/LTE

UAVcast-Pro mendukung dua jenis modem USB:

| Jenis | Cara kerja | Contoh |
| --- | --- | --- |
| **HiLink** | Modem ini adalah router kecil. Modem muncul sebagai kartu jaringan (biasanya `eth1` atau `usb0`) dan terhubung sendiri. Tidak ada yang perlu diatur di UAVcast-Pro. | Huawei E3372**h** (firmware HiLink), E8372, dan kebanyakan “dongle LTE USB dengan web UI” |
| **Tradisional (PPP)** | Dikelola oleh ModemManager dan NetworkManager. UAVcast-Pro menyambungkannya, mencari APN, dan menyambung ulang setelah koneksi putus. | Huawei E3372**s** (firmware stik), Quectel EC25 / EG25 / EM06, dan modul Sierra Wireless dalam adaptor USB |

Modem apa pun yang ada di [daftar perangkat yang didukung ModemManager](https://www.freedesktop.org/wiki/Software/ModemManager/SupportedDevices/) seharusnya bisa dipakai sebagai modem Tradisional. Gunakan kartu SIM dengan paket data untuk wilayah Anda, dan periksa apakah operator memblokir trafik masuk (VPN bisa mengatasinya). Lihat [Modem seluler](https://docs.uavmatrix.com/id/uavcast-pro/connectivity/cellular-modem/).

## Komputer stasiun darat

Komputer apa pun yang menjalankan Mission Planner, QGroundControl, atau stasiun darat MAVLink lainnya. Secara bawaan, komputer ini menerima telemetri di UDP 14550 dan video di UDP 5600. Untuk video di Mission Planner, Anda perlu memasang GStreamer. QGroundControl sudah memilikinya bawaan.

Source: https://docs.uavmatrix.com/id/get-started/hardware-requirements/
