# Perkakasan yang disokong

> Papan, sistem pengendalian, pengawal penerbangan, kamera, modem LTE dan penerima RTK yang berfungsi dengan UAVcast-Pro v6: Raspberry Pi, Jetson dan papan arm64 lain, serta PC x86.

UAVcast-Pro v6 berjalan pada mana-mana komputer Linux 64-bit yang menjalankan Raspberry Pi OS, Debian atau Ubuntu, pada **arm64** atau **amd64** (papan arm64 selain Raspberry Pi daripada UAVcast-Pro 6.5.3). Jadual di bawah menyenaraikan apa yang dikesan dan diuji. Untuk bekalan kuasa, pendawaian dan nasihat pembelian, lihat [Keperluan perkakasan](https://docs.uavmatrix.com/ms/get-started/hardware-requirements/).

## Komputer pendamping

| Papan | Seni bina | Port bersiri untuk TELEM | Nota |
| --- | --- | --- | --- |
| Raspberry Pi 5 | arm64 | UART GPIO (`uart0`) | Prestasi video terbaik. Memerlukan penyejukan aktif untuk pengekodan berterusan. |
| Raspberry Pi 4 | arm64 | UART GPIO | Pilihan serba boleh yang disyorkan. |
| Raspberry Pi 3 | arm64 | UART GPIO | Sesuai untuk telemetri dan satu kamera pada tetapan sederhana. |
| Raspberry Pi Zero 2 W | arm64 | UART GPIO | Berfungsi, tetapi lambat dipasang dan terhad untuk video. Satu kamera, resolusi rendah. |
| Raspberry Pi Compute Module | arm64 | Bergantung pada papan pembawa | Sokongan pemasang diperbetulkan dalam v6.3.1. |
| NVIDIA Jetson (Nano, Orin Nano, Xavier NX, AGX, TX2) | arm64 | `ttyTHS*` pada header 40-pin | Kamera USB. Kamera CSI Jetson tidak dikendalikan oleh pelayan kamera; ia memerlukan **Pipeline tersuai** yang ditulis sendiri. |
| Orange Pi (Zero, Zero 2, 3, 4, 5, Plus) | arm64 | `ttyS*`, bergantung pada model | Kamera USB. UART mungkin perlu diaktifkan dalam device tree. |
| Banana Pi dan papan arm64 lain | arm64 | Bergantung pada model | Kamera USB. |
| PC mini x86, Intel NUC, komputer riba | amd64 | Penyesuai USB-bersiri | Kamera USB. |

> **Papan arm64 bukan Raspberry Pi**
>
> Jetson, Orange Pi, Banana Pi dan papan arm64 lain yang bukan Raspberry Pi memerlukan UAVcast-Pro 6.5.3 atau yang lebih baru. Pemasang lama akan berhenti pada papan ini dengan mesej *Device is not a Raspberry Pi*.

**Raspberry Pi sahaja:** Kamera CSI (rpicam/libcamera) memerlukan Raspberry Pi, dan pada Pi pemasang mendayakan UART, membuang konsol bersiri dan, pada Pi 3/4/Zero 2 W, menyahdayakan Bluetooth supaya UART penuh bebas.

## Sistem pengendalian

| OS | Status |
| --- | --- |
| Raspberry Pi OS (64-bit) | Disyorkan pada Raspberry Pi. Diperlukan untuk kamera CSI. |
| Debian (64-bit) | Disokong. |
| Ubuntu (64-bit), termasuk Ubuntu untuk Raspberry Pi | Disokong. Kamera CSI pada Pi tidak berfungsi pada Ubuntu, kerana timbunan kamera Raspberry Pi tidak dipakej; kamera USB berfungsi. |
| Mana-mana OS 32-bit | **Tidak disokong.** Pemasang berhenti dengan *No installation candidate*. |

## Pengawal penerbangan

UAVcast-Pro v6 berfungsi dengan mana-mana pengawal penerbangan MAVLink melalui USB atau port TELEM: ArduPilot (Copter, Plane, Rover, VTOL dan jenis kenderaan lain) dan PX4, pada papan keluarga Pixhawk dan Cube, Matek, Holybro, CUAV dan lain-lain. Nama mod penerbangan dan butang mod dalam peta penerbangan dan Fleet Manager mengikut ArduPilot; dengan PX4, tukar mod dari stesen darat anda.

## Kamera

| Jenis | Contoh | Nota |
| --- | --- | --- |
| Raspberry Pi CSI | Camera Module 2 dan 3, HQ Camera, sensor libcamera lain (imx219, imx708 …) | Raspberry Pi OS atau Debian. Dua kamera CSI pada papan dengan dua penyambung (Pi 5, Compute Module). |
| USB (UVC) | Logitech C920, C615 dan kebanyakan webcam UVC | Mana-mana OS. |
| Kamera rangkaian | Kamera IP dan gimbal dengan RTSP (H.264, H.265, MJPEG) | Tambah sebagai [kamera rangkaian](https://docs.uavmatrix.com/ms/uavcast-pro/camera/network-camera/). |
| Sumber lain | Tangkapan HDMI | Melalui **Pipeline tersuai**. |

Sehingga dua kamera, ditukar atau distrim serentak. Audio daripada mikrofon USB atau mikrofon terbina dalam kamera.

## Modem LTE / 4G

| Jenis | Cara ia berfungsi | Contoh |
| --- | --- | --- |
| **HiLink** | Modem ialah penghala kecil dan muncul sebagai penyesuai rangkaian (pemacu `cdc_ether`, `huawei_cdc_ncm`, `rndis_host`) | Huawei E3372h, E8372h |
| **Tradisional (PPP)** | Diurus oleh ModemManager; UAVcast-Pro menyambungkannya, memilih APN dan menyambung semula | Huawei E3372s, modul Quectel dan Sierra Wireless pada pembawa USB |

Modem Tradisional mesti disokong oleh ModemManager: lihat [senarai peranti yang disokong ModemManager](https://www.freedesktop.org/wiki/Software/ModemManager/SupportedDevices/). Pilih model yang jalur frekuensinya sepadan dengan pengendali anda.

## Penerima GPS RTK

Pembetulan NTRIP memerlukan penerima yang menyokong RTK (fasa pembawa) pada pengawal penerbangan, contohnya modul berasaskan u-blox ZED-F9P, CubePilot Here3+ atau Septentrio Mosaic. Modul navigasi standard seperti M8N, M9N atau M10 tidak boleh menggunakan pembetulan RTK.

Source: https://docs.uavmatrix.com/ms/reference/supported-hardware/
