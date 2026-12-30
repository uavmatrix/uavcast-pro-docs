# Kamera tidak dikesan

> UAVcast-Pro memaparkan Tiada kamera tersedia? Semak kabel pita CSI, rpicam-hello, sokongan kamera pada Ubuntu dan v4l2-ctl untuk kamera USB.

**Kamera → Tetapan kamera** memaparkan **Tiada kamera tersedia** dalam **Pilih Kamera**, kamera yang anda mahu tiada dalam senarai, atau **Log Tindakan** menyebut *No camera detected*.

| Apa yang anda lihat | Punca yang mungkin | Mula di |
| --- | --- | --- |
| Kamera CSI Raspberry Pi (kabel pita) tiada | Kabel, penyambung atau tindanan kamera | [Semakan 1](https://docs.uavmatrix.com/ms/troubleshooting/camera-not-detected/#check-1) |
| Kamera CSI pada Ubuntu | Ubuntu tidak mempunyai tindanan kamera Raspberry Pi secara lalai | [Semakan 2](https://docs.uavmatrix.com/ms/troubleshooting/camera-not-detected/#check-2) |
| Kamera USB tiada | Tidak dikesan oleh Linux, atau bukan peranti tangkapan video | [Semakan 3](https://docs.uavmatrix.com/ms/troubleshooting/camera-not-detected/#check-3) |
| Kamera tersenarai tetapi video tidak pernah bermula | Resolusi tidak disokong atau program lain sedang menggunakannya | [Semakan 4](https://docs.uavmatrix.com/ms/troubleshooting/camera-not-detected/#check-4) |

## Semakan 1: Kamera CSI Raspberry Pi

1. Matikan kuasa Pi. Pasang semula kabel pita di kedua-dua hujung dengan sentuhan menghadap arah yang betul, dan tutup pengapit penyambung. Pi 5 dan Pi Zero 2 W memerlukan kabel 22-pin yang lebih nipis.

2. Hidupkan Pi dan jalankan arahan ini pada Pi:

   ```bash
   rpicam-hello --list-cameras
   ```

   Pada imej Raspberry Pi OS yang lebih lama, arahannya ialah `libcamera-hello --list-cameras`.

3. Jika kamera tidak tersenarai di sini, Linux tidak dapat mengesannya. Cuba kabel atau kamera lain sebelum menukar apa-apa dalam UAVcast-Pro.

4. Jika ia tersenarai, mulakan semula kamera dari halaman Kamera (**Mulakan semula**, atau **Henti** kemudian **Mula**) dan buka **Pilih Kamera** sekali lagi. Setiap kamera CSI muncul sebagai entri tersendiri, contohnya *CSI Camera 0 - imx708 (libcamera)*.

> **Dua kamera CSI**
>
> Untuk dua kamera, pemacu kamera memerlukan lebih memori. Sejak v6.2.2, pemasang menaikkan memori CMA dalam `config.txt` secara automatik untuk persediaan berbilang kamera. Boot semula selepas memasang jika anda menambah kamera kedua kemudian.

## Semakan 2: Kamera CSI pada Ubuntu atau Debian

UAVcast-Pro menggunakan `rpicam-vid` untuk kamera CSI. Pemasang memasang `rpicam-apps` (atau `rpicam-apps-core`) pada Raspberry Pi OS dan Debian. Pada Ubuntu, tindanan kamera Raspberry Pi tidak dipakej, dan log menyebut *CSI camera not available: Ubuntu requires building libcamera from source. USB cameras are supported.*

Gunakan Raspberry Pi OS 64-bit jika anda memerlukan kamera CSI, atau gunakan kamera USB pada Ubuntu.

## Semakan 3: Kamera USB

1. Palamkan kamera terus ke komputer pendamping, bukan melalui hab tanpa kuasa.

2. Jalankan:

   ```bash
   v4l2-ctl --list-devices
   ```

3. Jika kamera tiada, Linux tidak mengesannya. Semak `lsusb` dan cuba port dan kabel lain.

4. Jika ia tersenarai, mulakan semula kamera dengan **Mulakan semula** pada halaman Kamera dan buka **Pilih Kamera** sekali lagi.

Kebanyakan kamera web UVC berfungsi, contohnya Logitech C920 dan C615. Kamera yang hanya mengeluarkan format yang tidak boleh diterima pengekod, atau peranti yang bukan peranti tangkapan video (sesetengah kad tangkapan), tidak tersenarai.

## Semakan 4: Tersenarai, tetapi video tidak bermula

- Jika log menyebut *Camera … does not support …x… - streaming at …x… instead*, pilih resolusi yang disokong kamera dalam **Resolusi**.
- Tutup mana-mana program lain yang menggunakan kamera. Hanya satu program boleh membukanya pada satu-satu masa.
- Jika **Dayakan Kamera?** memaparkan *Kebenaran tidak mencukupi*, kemas kini ke v6.5.2 atau yang lebih baru, yang telah membetulkannya.

## Masih tidak dikesan?

[Muat turun log](https://docs.uavmatrix.com/ms/troubleshooting/collect-logs/) dengan **Semua Log** dipilih, tambah output `rpicam-hello --list-cameras` atau `v4l2-ctl --list-devices`, dan hantar semuanya kepada **[support@uavmatrix.com](mailto:support@uavmatrix.com)**.

Berkaitan: [Tetapan kamera](https://docs.uavmatrix.com/ms/uavcast-pro/camera/) · [Perkakasan yang disokong](https://docs.uavmatrix.com/ms/reference/supported-hardware/)

Source: https://docs.uavmatrix.com/ms/troubleshooting/camera-not-detected/
