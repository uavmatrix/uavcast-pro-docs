# Keperluan perkakasan

> Raspberry Pi atau komputer Linux, pengawal penerbangan, kamera dan modem 4G/LTE yang berfungsi dengan UAVcast-Pro, serta keperluan pendawaian, kuasa dan storan.

UAVcast-Pro berjalan pada komputer pendamping Linux 64-bit yang disambungkan ke mana-mana pengawal penerbangan MAVLink (ArduPilot atau PX4). Tambahkan kamera untuk video dan modem 4G/LTE untuk penerbangan di luar jarak Wi-Fi. Raspberry Pi 4 atau 5 dengan kamera Pi dan modem USB ialah susunan yang paling biasa.

## Komputer pendamping

UAVcast-Pro boleh dipasang pada mana-mana papan atau PC Linux **64-bit** dengan CPU **arm64** atau **amd64 (x86-64)** yang menjalankan Raspberry Pi OS, Debian atau Ubuntu. Sistem 32-bit (`armv7l`, `i686`) tidak disokong.

| Papan | Status | Nota |
| --- | --- | --- |
| Raspberry Pi 5 | Disokong | Tiada pengekod H.264 perkakasan. Video dikodkan secara perisian, jadi perhatikan penunjuk **Beban sistem** pada halaman Kamera apabila menggunakan resolusi tinggi atau dua strim. |
| Raspberry Pi 4 | Disokong, disyorkan | Keseimbangan yang baik antara CPU, penggunaan kuasa dan harga. RAM 2 GB atau lebih. |
| Raspberry Pi 3 / 3B+ | Disokong | Sesuai untuk telemetri dan satu strim 720p. Pemasangan mengambil masa kira-kira 30 minit. |
| Raspberry Pi Zero 2 W | Disokong | Paling kecil dan paling ringan. Pemasangan mengambil masa kira-kira 30 minit; gunakan video pada tetapan yang sederhana. |
| Raspberry Pi Compute Module 3+/4 | Disokong | Sama seperti model Pi yang sepadan. |
| NVIDIA Jetson, Orange Pi, Banana Pi dan papan arm64 lain | Disokong | Gunakan imej 64-bit Ubuntu atau Debian daripada pembekal. UAVcast-Pro mengenali papan ini dan mencadangkan port bersiri untuk pengawal penerbangan. Gunakan kamera USB (kamera CSI Raspberry Pi hanya berfungsi pada Pi). |
| PC x86-64 (Intel NUC, mini PC, komputer riba) | Disokong | Menggunakan versi amd64. Penyesuai bersiri USB muncul sebagai `/dev/ttyUSB*` atau `/dev/ttyACM*`. |

Jalankan `uname -m` pada papan untuk menyemak seni bina. Nilai yang diperlukan ialah `aarch64` atau `x86_64`.

> **Papan arm64 bukan Raspberry Pi**
>
> Jetson, Orange Pi, Banana Pi dan papan arm64 lain yang bukan Raspberry Pi memerlukan UAVcast-Pro 6.5.3 atau yang lebih baru. Pemasang lama akan berhenti pada papan ini dengan mesej *Device is not a Raspberry Pi*.

### Storan

- **Sekurang-kurangnya 500 MB ruang kosong** pada cakera akar, jika tidak pemasang akan berhenti. Kad 8 GB atau lebih besar ialah saiz minimum yang praktikal; gunakan 32 GB atau lebih jika merakam video pada drone.
- Gunakan kad microSD berkadar A1/A2 yang baik, atau but daripada SSD. Rakaman juga boleh disimpan pada pemacu USB atau SSD (lihat [Rakaman](https://docs.uavmatrix.com/ms/uavcast-pro/camera/recordings/)).

> **Lesen terikat pada peranti storan**
>
> UAVcast-Pro mengenal pasti peranti melalui nombor siri CPU serta nombor siri cakera but (kad SD atau SSD). Menukar kepada kad SD baharu dikira sebagai peranti baharu. Nyahdaftar peranti lama dahulu. Lihat [Pindahkan ke perkakasan baharu](https://docs.uavmatrix.com/ms/get-started/license-activation/#move-to-new-hardware).

### Kuasa

Raspberry Pi memerlukan bekalan **5.1 V** yang stabil dan mampu membekalkan Pi serta semua yang disambungkan pada port USBnya. Modem 4G boleh menarik jauh melebihi 500 mA semasa menghantar, dan kamera USB menambah lagi beban.

- Bekalkan kuasa kepada Pi daripada BEC atau pengatur 5 V khas yang saiznya sesuai untuk keseluruhan beban. Port TELEM atau USB pengawal penerbangan tidak boleh membekalkan kuasa kepada Pi.
- Jika modem menyebabkan Pi kekurangan voltan, bekalkan kuasa melalui hab USB berkuasa atau bekalan 5 V yang berasingan.
- Semak baris **Bekalan kuasa** pada [Papan pemuka](https://docs.uavmatrix.com/ms/uavcast-pro/dashboard/). *Voltan terlalu rendah - gunakan bekalan kuasa yang lebih kuat* bermaksud Pi sedang kekurangan voltan. *Diperlahankan (haba atau kuasa)* bermaksud CPU sedang diperlahankan.

## Pengawal penerbangan

UAVcast-Pro berfungsi dengan **mana-mana pengawal penerbangan MAVLink**: ArduPilot (Copter, Plane, Rover, Sub) dan PX4, pada keluarga Pixhawk dan Cube, Matek, Holybro, CUAV, mRo serta kebanyakan papan lain. MAVLink 2 disyorkan.

Nama mod penerbangan dan butang mod (dalam peta penerbangan dan dalam Fleet Manager) menggunakan mod ArduPilot untuk Copter, Plane, Rover dan Sub. Pada pengawal penerbangan PX4, telemetri, video, penghalaan ke stesen darat, peta dan HUD berfungsi dengan cara yang sama; gunakan stesen darat anda untuk menukar mod penerbangan PX4.

Sambungkannya dengan salah satu daripada dua cara berikut:

| Pautan | Pendawaian | Bila digunakan |
| --- | --- | --- |
| **USB** | Kabel USB dari port USB pengawal penerbangan ke komputer pendamping. | Paling mudah. Tiada kadar baud untuk ditetapkan. Gunakan kabel data yang pendek dan berkualiti baik. |
| **UART / Bersiri** | Port TELEM TX ke RX komputer, RX ke TX komputer, GND ke GND. Atau kabel USB-bersiri (FTDI). | Apabila port USB digunakan untuk tujuan lain, atau untuk pemasangan yang lebih kemas. Dayakan MAVLink pada port itu: `SERIALx_PROTOCOL = 2` (MAVLink2) pada ArduPilot, `MAV_x_CONFIG` pada PX4. |

**Raspberry Pi sahaja:** UART GPIO ialah `/dev/serial0` (GPIO 14 TX, GPIO 15 RX). Pemasang membebaskannya untuk pengawal penerbangan: ia melumpuhkan konsol log masuk bersiri dan, pada Pi 3, 4 dan Zero 2 W, mengalihkan Bluetooth keluar daripada UART. Jangan sekali-kali sambungkan pin 5 V pengawal penerbangan ke Pi apabila kedua-duanya mempunyai bekalan kuasa sendiri.

Pada papan lain, gunakan UART papan (contohnya `ttyTHS*` pada Jetson, `ttyS*` pada Orange Pi) atau penyesuai USB-bersiri.

| Port TELEM pengawal penerbangan | Header GPIO Raspberry Pi |
| --- | --- |
| TX | GPIO 15 (RXD), pin 10 |
| RX | GPIO 14 (TXD), pin 8 |
| GND | GND, contohnya pin 6 |

TX sentiasa ke RX. Biarkan pin 5 V port TELEM tidak bersambung.

UAVcast-Pro mengesan port dan kadar baud secara automatik. Lihat [Sambungkan pengawal penerbangan](https://docs.uavmatrix.com/ms/uavcast-pro/flight-controller/).

## Kamera

| Kamera | Nota |
| --- | --- |
| Modul kamera Raspberry Pi (v1, v2, v3, HQ, Global Shutter) dan kamera CSI libcamera lain | Kependaman terbaik. Raspberry Pi 5 dan Compute Module boleh menjalankan dua kamera CSI. |
| Webcam USB (UVC) seperti Logitech C920 atau C615 | Pasang dan guna. Dikesan sebagai `/dev/video*`. |
| Sumber HDMI (GoPro, gimbal kamera) | Melalui jambatan HDMI-ke-CSI (muncul sebagai kamera CSI) atau kad tangkapan HDMI USB (muncul sebagai kamera USB). |
| Kamera IP dan gimbal dengan RTSP | Tambah sebagai [kamera rangkaian](https://docs.uavmatrix.com/ms/uavcast-pro/camera/network-camera/). |
| Apa-apa sahaja lain yang boleh dibaca oleh GStreamer | Melalui [pipeline tersuai](https://docs.uavmatrix.com/ms/uavcast-pro/camera/custom-pipeline/). |

Dua kamera boleh berjalan serentak, sama ada ditukar melalui saluran RC atau distrim bersama. Lihat [Dua kamera dan pertukaran RC](https://docs.uavmatrix.com/ms/uavcast-pro/camera/multi-camera/). Untuk audio, mana-mana mikrofon USB atau webcam dengan mikrofon terbina dalam boleh digunakan. Lihat [Audio](https://docs.uavmatrix.com/ms/uavcast-pro/camera/audio/).

## Modem 4G/LTE

UAVcast-Pro menyokong dua jenis modem USB:

| Jenis | Cara ia berfungsi | Contoh |
| --- | --- | --- |
| **HiLink** | Modem ialah penghala kecil. Ia muncul sebagai kad rangkaian (biasanya `eth1` atau `usb0`) dan bersambung sendiri. Tiada apa-apa yang perlu ditetapkan dalam UAVcast-Pro. | Huawei E3372**h** (perisian tegar HiLink), E8372, kebanyakan dongle LTE USB yang ada antara muka web |
| **Tradisional (PPP)** | Diurus oleh ModemManager dan NetworkManager. UAVcast-Pro menyambungkannya, mencari APN dan menyambung semula apabila sambungan terputus. | Huawei E3372**s** (perisian tegar dongle), Quectel EC25 / EG25 / EM06 dan modul Sierra Wireless dalam penyesuai USB |

Mana-mana modem dalam [senarai peranti yang disokong ModemManager](https://www.freedesktop.org/wiki/Software/ModemManager/SupportedDevices/) patut berfungsi sebagai modem Tradisional. Gunakan kad SIM dengan pelan data untuk wilayah anda, dan semak sama ada pengendali anda menyekat trafik masuk (VPN boleh mengatasinya). Lihat [Modem selular](https://docs.uavmatrix.com/ms/uavcast-pro/connectivity/cellular-modem/).

## Komputer stesen darat

Mana-mana komputer yang menjalankan Mission Planner, QGroundControl atau stesen darat MAVLink yang lain. Ia menerima telemetri pada UDP 14550 dan video pada UDP 5600 secara lalai. Untuk video dalam Mission Planner, anda perlu memasang GStreamer; QGroundControl telah menyertakannya.

Source: https://docs.uavmatrix.com/ms/get-started/hardware-requirements/
