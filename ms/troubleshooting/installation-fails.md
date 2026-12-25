# Pemasangan gagal

> Betulkan ralat pemasang UAVcast-Pro seperti No installation candidate found atau failed dependencies: semak OS 64-bit, internet, cakera dan log pemasang.

Anda menjalankan `curl -fsSL https://install.uavmatrix.com | sudo bash` dan ia berhenti dengan ralat, tergantung, atau selesai tanpa antara muka web yang berfungsi.

| Apa yang anda lihat | Punca yang mungkin | Mula di |
| --- | --- | --- |
| No installation candidate for … found! | OS 32-bit atau seni bina yang tidak disokong | [Semakan 1](https://docs.uavmatrix.com/ms/troubleshooting/installation-fails/#check-1) |
| Failed to update package lists, or Failed to install dependencies | Tiada internet, atau persediaan apt yang rosak | [Semakan 2](https://docs.uavmatrix.com/ms/troubleshooting/installation-fails/#check-2) |
| Tergantung untuk tempoh yang lama pada Pi Zero 2 W | Memori rendah dan storan yang perlahan | [Semakan 3](https://docs.uavmatrix.com/ms/troubleshooting/installation-fails/#check-3) |
| Service failed to start | Satu komponen tidak dapat dimulakan selepas pemasangan | [Semakan 4](https://docs.uavmatrix.com/ms/troubleshooting/installation-fails/#check-4) |

## Semakan 1: Sistem operasi 64-bit

UAVcast-Pro v6 memerlukan OS 64-bit: arm64 atau amd64 (PC x86). Pada arm64, papan selain Raspberry Pi (Jetson dan papan ARM lain) memerlukan UAVcast-Pro 6.5.3 atau yang lebih baru; pemasang yang lebih lama berhenti dengan *Device is not a Raspberry Pi*.

```bash
dpkg --print-architecture   # mesti memaparkan arm64 atau amd64
uname -m                    # aarch64 atau x86_64
```

Jika anda nampak `armhf`, `armv7l` atau `i686`, anda berada pada OS 32-bit. Tulis **Raspberry Pi OS (64-bit)** ke kad dengan Raspberry Pi Imager, kemudian pasang UAVcast-Pro semula. OS yang disokong ialah Raspberry Pi OS, Debian dan Ubuntu; lihat [Perkakasan yang disokong](https://docs.uavmatrix.com/ms/reference/supported-hardware/).

## Semakan 2: Internet dan apt

Pemasang memuat turun UAVcast-Pro dan pakej sistem, dan memasang ZeroTier serta Tailscale.

1. Semak akses internet: `curl -I https://install.uavmatrix.com`.
2. Jalankan `sudo apt update` secara manual dan betulkan sebarang ralat yang ditunjukkannya, contohnya repositori pihak ketiga dengan kunci yang telah tamat tempoh.
3. Jalankan pemasang sekali lagi. Selamat untuk dijalankan lebih daripada sekali.

## Semakan 3: Papan berkuasa rendah

Pada Raspberry Pi Zero 2 W pemasangan mengambil masa jauh lebih lama daripada Pi 4 atau 5, dan pemasang memaparkan anggaran masa. Biarkan ia selesai. Gunakan kad SD yang pantas dan bekalan kuasa yang stabil: tetapan semula semasa pemasangan kerana voltan rendah meninggalkan pemasangan yang separuh siap.

## Semakan 4: Baca log pemasang

Pemasang menulis segalanya ke `/opt/uavcast-pro/installer.log`.

```bash
sudo tail -n 100 /opt/uavcast-pro/installer.log
```

Lihat baris ralat terakhir. Jika pemasang gagal sebelum ia dapat mencipta `/opt/uavcast-pro`, log berada di `/tmp/uavcast-installer.log`.

## Pasang versi tertentu

Untuk menyenaraikan versi yang tersedia untuk seni bina anda, atau untuk memasang salah satu daripadanya:

```bash
curl -fsSL https://install.uavmatrix.com | bash -s -- -l          # senarai versi
curl -fsSL https://install.uavmatrix.com | sudo bash -s -- -b 6.5.2  # pasang 6.5.2
```

## Masih gagal?

Hantar `/opt/uavcast-pro/installer.log`, output `cat /etc/os-release` dan `dpkg --print-architecture`, serta model papan anda kepada **[support@uavmatrix.com](mailto:support@uavmatrix.com)**.

Berkaitan: [Pasang UAVcast-Pro](https://docs.uavmatrix.com/ms/get-started/installation/)

Source: https://docs.uavmatrix.com/ms/troubleshooting/installation-fails/
