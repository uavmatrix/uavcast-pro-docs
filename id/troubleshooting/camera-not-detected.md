# Kamera tidak terdeteksi

> UAVcast-Pro menampilkan Tidak ada kamera yang tersedia? Periksa kabel pita CSI, rpicam-hello, dukungan kamera di Ubuntu, dan v4l2-ctl untuk kamera USB.

**Kamera → Pengaturan kamera** menampilkan **Tidak ada kamera yang tersedia** di **Pilih Kamera**, kamera yang Anda inginkan tidak ada di daftar, atau **Log Aksi** menampilkan *No camera detected*.

| Yang Anda lihat | Kemungkinan penyebab | Mulai di |
| --- | --- | --- |
| Kamera CSI Raspberry Pi (kabel pita) tidak ada | Kabel, konektor, atau tumpukan kamera | [Pemeriksaan 1](https://docs.uavmatrix.com/id/troubleshooting/camera-not-detected/#check-1) |
| Kamera CSI di Ubuntu | Ubuntu tidak memiliki tumpukan kamera Raspberry Pi bawaan | [Pemeriksaan 2](https://docs.uavmatrix.com/id/troubleshooting/camera-not-detected/#check-2) |
| Kamera USB tidak ada | Tidak terbaca oleh Linux, atau bukan perangkat penangkap video | [Pemeriksaan 3](https://docs.uavmatrix.com/id/troubleshooting/camera-not-detected/#check-3) |
| Kamera terdaftar tetapi video tidak pernah mulai | Resolusi tidak didukung, atau program lain memakai kamera | [Pemeriksaan 4](https://docs.uavmatrix.com/id/troubleshooting/camera-not-detected/#check-4) |

## Cek 1: Kamera CSI Raspberry Pi

1. Matikan Pi. Pasang ulang kabel pita di kedua ujungnya dengan kontak menghadap arah yang benar, lalu tutup kait konektor. Pi 5 dan Pi Zero 2 W memerlukan kabel 22-pin yang lebih sempit.

2. Nyalakan Pi dan jalankan perintah ini di Pi:

   ```bash
   rpicam-hello --list-cameras
   ```

   Pada image Raspberry Pi OS yang lebih lama, perintahnya adalah `libcamera-hello --list-cameras`.

3. Jika kamera tidak tercantum di sini, Linux tidak bisa melihatnya. Coba kabel atau kamera lain sebelum mengubah apa pun di UAVcast-Pro.

4. Jika tercantum, mulai ulang kamera dari halaman Kamera (**Mulai ulang**, atau **Berhenti** lalu **Mulai**), lalu buka **Pilih Kamera** lagi. Setiap kamera CSI muncul sebagai entri sendiri, misalnya *CSI Camera 0 - imx708 (libcamera)*.

> **Dua kamera CSI**
>
> Untuk dua kamera, driver kamera memerlukan lebih banyak memori. Sejak v6.2.2, installer menaikkan memori CMA di `config.txt` secara otomatis untuk pengaturan multi-kamera. Mulai ulang perangkat setelah instalasi jika Anda menambahkan kamera kedua nanti.

## Cek 2: Kamera CSI di Ubuntu atau Debian

UAVcast-Pro memakai `rpicam-vid` untuk kamera CSI. Installer memasang `rpicam-apps` (atau `rpicam-apps-core`) di Raspberry Pi OS dan Debian. Di Ubuntu, tumpukan kamera Raspberry Pi tidak tersedia dalam bentuk paket, dan log menulis *CSI camera not available: Ubuntu requires building libcamera from source. USB cameras are supported.*

Gunakan Raspberry Pi OS 64-bit jika Anda memerlukan kamera CSI, atau gunakan kamera USB di Ubuntu.

## Cek 3: Kamera USB

1. Colokkan kamera langsung ke komputer pendamping, jangan lewat hub tanpa daya.

2. Jalankan:

   ```bash
   v4l2-ctl --list-devices
   ```

3. Jika kamera tidak ada, Linux tidak melihatnya. Periksa `lsusb` dan coba port dan kabel lain.

4. Jika tercantum, mulai ulang kamera dengan **Mulai ulang** di halaman Kamera, lalu buka **Pilih Kamera** lagi.

Sebagian besar webcam UVC berfungsi, misalnya Logitech C920 dan C615. Kamera yang hanya mengeluarkan format yang tidak bisa diterima encoder, atau perangkat yang bukan perangkat penangkap video (sebagian capture card), tidak akan tercantum.

## Cek 4: Terdaftar, tetapi video tidak mulai

- Jika log menulis *Camera … does not support …x… - streaming at …x… instead*, pilih resolusi yang didukung kamera di **Resolusi**.
- Tutup program lain yang memakai kamera. Hanya satu program yang bisa membukanya dalam satu waktu.
- Jika **Aktifkan kamera?** menampilkan *Insufficient permissions*, perbarui ke v6.5.2 atau yang lebih baru, yang sudah memperbaikinya.

## Masih belum terdeteksi?

[Unduh log](https://docs.uavmatrix.com/id/troubleshooting/collect-logs/) dengan **Semua log** dipilih, tambahkan output dari `rpicam-hello --list-cameras` atau `v4l2-ctl --list-devices`, lalu kirim semuanya ke **[support@uavmatrix.com](mailto:support@uavmatrix.com)**.

Terkait: [Pengaturan kamera](https://docs.uavmatrix.com/id/uavcast-pro/camera/) · [Perangkat keras yang didukung](https://docs.uavmatrix.com/id/reference/supported-hardware/)

Source: https://docs.uavmatrix.com/id/troubleshooting/camera-not-detected/
