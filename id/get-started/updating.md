# Perbarui UAVcast-Pro

> Perbarui UAVcast-Pro dari antarmuka web atau baris perintah, instal versi lama, dan pelajari apa yang terjadi pada pengaturan, port server, dan rekaman Anda.

Perbarui UAVcast-Pro dari **Aplikasi → Perbarui aplikasi** di antarmuka web, atau dengan menjalankan installer lagi lewat SSH. Keduanya mempertahankan pengaturan, pengguna, lisensi, dan rekaman Anda. Drone memerlukan akses internet, dan Anda harus memulai ulang setelah pembaruan selesai.

> **Jangan pernah memperbarui sebelum terbang**
>
> Pembaruan menghentikan semua service UAVcast-Pro, termasuk telemetri dan video, dan memerlukan mulai ulang. Lakukan pembaruan di darat dengan pesawat dalam keadaan disarmed.

## Perbarui dari antarmuka web

1. Buka **Aplikasi**. Kartu **Perbarui aplikasi** menampilkan **Versi saat ini** dan **Versi terbaru**. Banner hijau *Versi baru … tersedia* muncul jika ada rilis yang lebih baru.
2. Biarkan **Pilih versi untuk diperbarui** di versi terbaru, atau pilih versi lain.
3. Pilih **Perbarui ke …** (atau **Perbarui sekarang**). **Progres** menampilkan langkah unduhan dan instalasi. Ini memakan waktu beberapa menit, lebih lama di Pi Zero 2 W atau Pi 3.
4. Saat banner **Menunggu Mulai Ulang** muncul, pilih **Mulai ulang sekarang**. Perangkat akan dimulai ulang.
5. Buka antarmuka web lagi dan periksa **Versi saat ini**.

![Kartu Perbarui aplikasi dengan versi saat ini dan versi terbaru, banner Versi baru tersedia, dan tombol Perbarui](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/application--update-available.webp)

*Aplikasi → Perbarui aplikasi saat ada versi yang lebih baru.*

## Perbarui dari baris perintah

Jalankan installer lagi. Installer akan mengganti file program dan tetap menyimpan basis data:

```bash
curl -fsSL https://install.uavmatrix.com | sudo bash
sudo reboot
```

Untuk memasang versi tertentu, tampilkan daftar versinya (tidak perlu root), lalu instal salah satunya dengan `-b`:

```bash
# Tampilkan versi yang tersedia untuk perangkat ini
curl -fsSL https://install.uavmatrix.com | bash -s -- -l

# Instal versi tertentu
curl -fsSL https://install.uavmatrix.com | sudo bash -s -- -b 6.5.1
```

## Kembali ke versi lama

Pilih versi lama di **Pilih versi untuk diperbarui** lalu perbarui seperti biasa, atau gunakan `-b` di baris perintah. Pengaturan yang dibuat di versi yang lebih baru mungkin tidak ada di versi lama.

## Yang dipertahankan dan yang diganti

| Dipertahankan | Diganti |
| --- | --- |
| Basis data pengaturan (`/opt/uavcast-pro/uavcast.db`): stasiun darat, kamera, modem, VPN, pengguna, lisensi | File program di `/opt/uavcast-pro` (`build`, `dist`, `factory`, `install`) |
| Rekaman dan log telemetri | File service systemd |
| Keanggotaan ZeroTier dan Tailscale | Paket sistem yang dibutuhkan UAVcast-Pro (diperbarui oleh apt) |

Sejak UAVcast-Pro 6.5.3, **Port server** kustom yang diatur di halaman Aplikasi dipertahankan saat Anda memperbarui. Versi sebelumnya mengatur ulang port ke 80: setelah memperbarui dari salah satu versi itu, buka antarmuka web di port 80 lalu simpan lagi port Anda.

## Lihat apa yang berubah

Setiap rilis dicantumkan beserta perubahannya di [log perubahan](https://docs.uavmatrix.com/id/reference/changelog/). Baca dulu sebelum memperbarui drone yang dipakai untuk terbang operasional.

Source: https://docs.uavmatrix.com/id/get-started/updating/
