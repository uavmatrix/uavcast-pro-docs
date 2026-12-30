# Hardware yang didukung

> Board, sistem operasi, flight controller, kamera, modem LTE, dan penerima RTK yang bekerja dengan UAVcast-Pro v6: Raspberry Pi, Jetson dan board arm64 lain, serta PC x86.

UAVcast-Pro v6 berjalan di komputer Linux 64-bit apa pun yang menjalankan Raspberry Pi OS, Debian, atau Ubuntu, pada **arm64** atau **amd64** (board arm64 selain Raspberry Pi sejak UAVcast-Pro 6.5.3). Tabel di bawah mencantumkan apa yang terdeteksi dan sudah diuji. Untuk catu daya, pengkabelan, dan saran pembelian, lihat [Persyaratan hardware](https://docs.uavmatrix.com/id/get-started/hardware-requirements/).

## Komputer pendamping

| Board | Arsitektur | Port serial untuk TELEM | Keterangan |
| --- | --- | --- | --- |
| Raspberry Pi 5 | arm64 | GPIO UART (`uart0`) | Performa video terbaik. Perlu pendingin aktif untuk encoding terus-menerus. |
| Raspberry Pi 4 | arm64 | GPIO UART | Pilihan serba bisa yang direkomendasikan. |
| Raspberry Pi 3 | arm64 | GPIO UART | Cukup untuk telemetri dan satu kamera dengan pengaturan sedang. |
| Raspberry Pi Zero 2 W | arm64 | GPIO UART | Bisa dipakai, tetapi lambat saat instalasi dan terbatas untuk video. Satu kamera, resolusi rendah. |
| Raspberry Pi Compute Module | arm64 | Bergantung pada carrier board | Dukungan installer diperbaiki di v6.3.1. |
| NVIDIA Jetson (Nano, Orin Nano, Xavier NX, AGX, TX2) | arm64 | `ttyTHS*` pada header 40-pin | Kamera USB. Kamera CSI Jetson tidak ditangani server kamera; perlu **Pipeline kustom** yang ditulis sendiri. |
| Orange Pi (Zero, Zero 2, 3, 4, 5, Plus) | arm64 | `ttyS*`, bergantung model | Kamera USB. UART mungkin perlu diaktifkan di device tree. |
| Banana Pi dan board arm64 lainnya | arm64 | Bergantung model | Kamera USB. |
| Mini PC x86, Intel NUC, laptop | amd64 | Adaptor serial USB | Kamera USB. |

> **Board arm64 selain Raspberry Pi**
>
> Jetson, Orange Pi, Banana Pi, dan board arm64 lain yang bukan Raspberry Pi memerlukan UAVcast-Pro 6.5.3 atau yang lebih baru. Installer lama berhenti di board tersebut dengan pesan *Device is not a Raspberry Pi*.

**Khusus Raspberry Pi:** kamera CSI (rpicam/libcamera) hanya bisa dipakai di Raspberry Pi. Di Pi, installer mengaktifkan UART, menghapus konsol serial, dan pada Pi 3/4/Zero 2 W menonaktifkan Bluetooth agar UART penuh tersedia.

## Sistem operasi

| OS | Status |
| --- | --- |
| Raspberry Pi OS (64-bit) | Direkomendasikan di Raspberry Pi. Diperlukan untuk kamera CSI. |
| Debian (64-bit) | Didukung. |
| Ubuntu (64-bit), termasuk Ubuntu untuk Raspberry Pi | Didukung. Kamera CSI di Pi tidak berfungsi di Ubuntu, karena tumpukan kamera Raspberry Pi tidak tersedia dalam paket; kamera USB berfungsi. |
| Sistem operasi 32-bit apa pun | **Tidak didukung.** Installer berhenti dengan *No installation candidate*. |

## Flight controller

UAVcast-Pro v6 bekerja dengan flight controller MAVLink apa pun lewat USB atau port TELEM: ArduPilot (Copter, Plane, Rover, VTOL, dan jenis kendaraan lain) dan PX4, pada board keluarga Pixhawk dan Cube, Matek, Holybro, CUAV, dan lainnya. Nama mode terbang dan tombol mode di Peta penerbangan dan Fleet Manager mengikuti ArduPilot; dengan PX4, ubah mode dari stasiun darat Anda.

## Kamera

| Jenis | Contoh | Keterangan |
| --- | --- | --- |
| Raspberry Pi CSI | Camera Module 2 dan 3, HQ Camera, sensor libcamera lainnya (imx219, imx708 …) | Raspberry Pi OS atau Debian. Dua kamera CSI pada board dengan dua konektor (Pi 5, Compute Module). |
| USB (UVC) | Logitech C920, C615, dan sebagian besar webcam UVC | Sistem operasi apa pun. |
| Kamera jaringan | Kamera IP dan gimbal dengan RTSP (H.264, H.265, MJPEG) | Tambahkan sebagai [kamera jaringan](https://docs.uavmatrix.com/id/uavcast-pro/camera/network-camera/). |
| Sumber lain | Capture HDMI | Lewat **Pipeline kustom**. |

Hingga dua kamera, dipindah atau di-stream secara bersamaan. Audio dari mikrofon USB atau mikrofon bawaan kamera.

## Modem LTE / 4G

| Jenis | Cara kerja | Contoh |
| --- | --- | --- |
| **HiLink** | Modem ini adalah router kecil dan muncul sebagai adaptor jaringan (driver `cdc_ether`, `huawei_cdc_ncm`, `rndis_host`) | Huawei E3372h, E8372h |
| **Tradisional (PPP)** | Dikelola oleh ModemManager; UAVcast-Pro menyambungkannya, memilih APN, dan menyambung ulang | Huawei E3372s, modul Quectel dan Sierra Wireless pada adaptor USB |

Modem Tradisional harus didukung oleh ModemManager: lihat [daftar perangkat yang didukung ModemManager](https://www.freedesktop.org/wiki/Software/ModemManager/SupportedDevices/). Pilih model yang pita frekuensinya cocok dengan operator Anda.

## Penerima GPS RTK

Koreksi NTRIP memerlukan penerima yang mendukung RTK (fase pembawa) pada flight controller, misalnya modul berbasis u-blox ZED-F9P, CubePilot Here3+, atau Septentrio Mosaic. Modul navigasi standar seperti M8N, M9N, atau M10 tidak bisa memakai koreksi RTK.

Source: https://docs.uavmatrix.com/id/reference/supported-hardware/
