# Instalasi gagal

> Atasi galat installer UAVcast-Pro seperti No installation candidate found atau failed dependencies: periksa OS 64-bit, internet, disk, dan log installer.

Anda menjalankan `curl -fsSL https://install.uavmatrix.com | sudo bash` dan prosesnya berhenti dengan galat, macet, atau selesai tanpa antarmuka web yang berfungsi.

| Yang Anda lihat | Kemungkinan penyebab | Mulai di |
| --- | --- | --- |
| No installation candidate for … found! | OS 32-bit atau arsitektur yang tidak didukung | [Pemeriksaan 1](https://docs.uavmatrix.com/id/troubleshooting/installation-fails/#check-1) |
| Failed to update package lists, atau Failed to install dependencies | Tidak ada internet, atau pengaturan apt rusak | [Pemeriksaan 2](https://docs.uavmatrix.com/id/troubleshooting/installation-fails/#check-2) |
| Macet lama di Pi Zero 2 W | Memori rendah dan penyimpanan lambat | [Pemeriksaan 3](https://docs.uavmatrix.com/id/troubleshooting/installation-fails/#check-3) |
| Service failed to start | Sebuah komponen tidak bisa berjalan setelah instalasi | [Pemeriksaan 4](https://docs.uavmatrix.com/id/troubleshooting/installation-fails/#check-4) |

## Cek 1: Sistem operasi 64-bit

UAVcast-Pro v6 memerlukan OS 64-bit: arm64 atau amd64 (PC x86). Pada arm64, board selain Raspberry Pi (Jetson dan board ARM lainnya) memerlukan UAVcast-Pro 6.5.3 atau yang lebih baru; installer lama berhenti dengan *Device is not a Raspberry Pi*.

```bash
dpkg --print-architecture   # harus menampilkan arm64 atau amd64
uname -m                    # aarch64 atau x86_64
```

Jika Anda melihat `armhf`, `armv7l`, atau `i686`, Anda memakai OS 32-bit. Tulis image **Raspberry Pi OS (64-bit)** dengan Raspberry Pi Imager, lalu instal lagi. Sistem yang didukung adalah Raspberry Pi OS, Debian, dan Ubuntu; lihat [Perangkat keras yang didukung](https://docs.uavmatrix.com/id/reference/supported-hardware/).

## Cek 2: Internet dan apt

Installer mengunduh UAVcast-Pro dan paket sistem, serta memasang ZeroTier dan Tailscale.

1. Periksa akses internet: `curl -I https://install.uavmatrix.com`.
2. Jalankan `sudo apt update` secara manual dan perbaiki galat yang muncul, misalnya repositori pihak ketiga dengan kunci yang sudah kedaluwarsa.
3. Jalankan installer lagi. Aman untuk dijalankan lebih dari sekali.

## Cek 3: Board berdaya rendah

Pada Raspberry Pi Zero 2 W, instalasi jauh lebih lama daripada di Pi 4 atau 5, dan installer menampilkan perkiraan waktu. Biarkan selesai. Gunakan kartu SD yang cepat dan catu daya yang stabil: reset karena tegangan rendah saat instalasi meninggalkan instalasi yang belum selesai.

## Cek 4: Baca log installer

Installer menulis semuanya ke `/opt/uavcast-pro/installer.log`.

```bash
sudo tail -n 100 /opt/uavcast-pro/installer.log
```

Lihat baris galat terakhir. Jika installer gagal sebelum sempat membuat `/opt/uavcast-pro`, log ada di `/tmp/uavcast-installer.log`.

## Instal versi tertentu

Untuk melihat daftar versi yang tersedia untuk arsitektur Anda, atau untuk menginstal salah satunya:

```bash
curl -fsSL https://install.uavmatrix.com | bash -s -- -l          # daftar versi
curl -fsSL https://install.uavmatrix.com | sudo bash -s -- -b 6.5.2  # instal 6.5.2
```

## Masih gagal?

Kirim `/opt/uavcast-pro/installer.log`, output dari `cat /etc/os-release` dan `dpkg --print-architecture`, serta model board Anda ke **[support@uavmatrix.com](mailto:support@uavmatrix.com)**.

Terkait: [Instal UAVcast-Pro](https://docs.uavmatrix.com/id/get-started/installation/)

Source: https://docs.uavmatrix.com/id/troubleshooting/installation-fails/
