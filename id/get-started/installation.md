# Instal UAVcast-Pro

> Instal UAVcast-Pro dengan satu perintah di Raspberry Pi OS, Debian, atau Ubuntu 64-bit (arm64 atau amd64), lalu buka antarmuka web dan buat pengguna admin.

Instal dengan satu perintah

```bash
curl -fsSL https://install.uavmatrix.com | sudo bash
```

Jalankan di komputer pendamping (Raspberry Pi OS 64-bit, Debian, atau Ubuntu, dengan internet). Langkah di bawah menjelaskan apa yang dilakukannya dan cara menyiapkan perangkat.

> Anda memerlukan lisensi UAVcast-Pro untuk mengaktifkan drone. Belilah satu di toko UAVmatrix.
>
> [Beli UAVcast-Pro](https://uavmatrix.com/id/checkout) · [Lihat paket dan harga](https://uavmatrix.com/id/products)

UAVcast-Pro diinstal dengan satu perintah di sistem Linux 64-bit berbasis Debian apa pun: Raspberry Pi OS, Debian, atau Ubuntu, di arm64 atau amd64. Installer mengunduh rilis terbaru, menginstal dependensi dan service-nya, lalu menampilkan alamat antarmuka web setelah selesai. Prosesnya memakan waktu sekitar 10 menit, atau sekitar 30 menit pada Raspberry Pi Zero 2 W, 2, atau 3.

## Sebelum memulai

- Sistem operasi 64-bit di komputer pendamping. Periksa dengan `uname -m`: hasilnya harus `aarch64` atau `x86_64`.
- Minimum 500 MB ruang kosong di disk root (`df -h /`).
- Akses internet di perangkat selama instalasi.
- SSH atau keyboard dan layar di perangkat, dan pengguna dengan hak `sudo`.

## Langkah 1: Tulis sistem operasi

**Raspberry Pi**

1. Buka [Raspberry Pi Imager](https://www.raspberrypi.com/software/) dan pilih model Pi Anda.
2. Pilih **Raspberry Pi OS (64-bit)**. Versi **Lite** sudah cukup dan menyisakan lebih banyak CPU untuk video.
3. Buka pengaturan kustomisasi OS. Atur hostname, nama pengguna dan kata sandi, jaringan Wi-Fi dan negara, lalu aktifkan SSH.
4. Tulis image ke kartu, pasang kartu di Pi, lalu nyalakan.

Ubuntu Server 64-bit untuk Raspberry Pi juga bisa dipakai.

**Board arm64 lain**

Tulis image Ubuntu atau Debian 64-bit dari vendor (misalnya Ubuntu JetPack pada NVIDIA Jetson), selesaikan pengaturan saat pertama kali dinyalakan, lalu aktifkan SSH.

Board arm64 selain Raspberry Pi memerlukan UAVcast-Pro 6.5.3 atau yang lebih baru; installer lama akan berhenti dengan *Device is not a Raspberry Pi*.

**PC x86-64**

Instal Debian atau Ubuntu 64-bit (Server atau Desktop). Installer tidak memeriksa versi rilisnya, jadi gunakan rilis yang terbaru dan masih didukung, misalnya Ubuntu 22.04 LTS atau yang lebih baru.

Lalu masuk lewat SSH dan perbarui sistem:

```bash
sudo apt update && sudo apt full-upgrade -y
```

## Langkah 2: Jalankan installer

Di drone:

```bash
curl -fsSL https://install.uavmatrix.com | sudo bash
```

Installer akan:

1. Mendeteksi arsitektur dan mengunduh rilis yang sesuai ke `/opt/uavcast-pro`.
2. Menginstal paket sistem yang dibutuhkan: NetworkManager, ModemManager, GStreamer, v4l-utils, Redis, Python, dan lainnya.
3. Di Raspberry Pi, membebaskan UART GPIO untuk flight controller (menghapus konsol serial dari `cmdline.txt`, memindahkan Bluetooth dari UART) dan menambah alokasi memori kamera untuk pengaturan dua kamera. `config.txt` dan `cmdline.txt` asli Anda dicadangkan lebih dulu.
4. Menginstal ZeroTier, Tailscale, mavlink-router, dan MediaMTX.
5. Menginstal dan menjalankan service UAVcast-Pro.
6. Memeriksa bahwa alat utama tersedia, lalu menampilkan alamat web.

Saat selesai, Anda akan melihat:

```text
✅ Installation completed successfully!

Please reboot your device to complete the installation.

To access the UAVcast-Pro web interface, open your browser and navigate to:
http://192.168.1.50
```

Mulai ulang agar perubahan UART dan kamera berlaku:

```bash
sudo reboot
```

> **Biarkan board yang lambat selesai**
>
> Pada Pi Zero 2 W, bilah progres bisa diam selama beberapa menit saat apt bekerja. Jangan memulai instalasi kedua: installer menolak dijalankan dua kali, dan salinan kedua hanya memperlambat yang pertama. Log lengkapnya ada di `/opt/uavcast-pro/installer.log`.

### Instal versi tertentu

Tampilkan daftar versi yang tersedia untuk arsitektur Anda:

```bash
curl -fsSL https://install.uavmatrix.com | bash -s -- -l
```

Instal salah satunya dengan `-b`:

```bash
curl -fsSL https://install.uavmatrix.com | sudo bash -s -- -b 6.5.2
```

Anda juga bisa berganti versi nanti dari antarmuka web. Lihat [Perbarui UAVcast-Pro](https://docs.uavmatrix.com/id/get-started/updating/).

## Langkah 3: Buka antarmuka web

Di komputer pada jaringan yang sama, buka browser dan kunjungi alamat yang ditampilkan installer, misalnya `http://192.168.1.50`. Antarmuka web berjalan di port **80**.

Jika Anda tidak tahu alamatnya:

- Coba hostname yang Anda atur di Raspberry Pi Imager, misalnya `http://raspberrypi.local`. Cara ini memerlukan mDNS, yang berfungsi di sebagian besar jaringan rumah dan di macOS, Linux, serta Windows 10 atau yang lebih baru.
- Cari perangkat di daftar klien yang terhubung di router Anda.
- Di perangkat, jalankan `hostname -I`.

Halaman pertama yang Anda lihat adalah **Aplikasi**, karena UAVcast-Pro belum memiliki lisensi. Bilah samping tetap abu-abu (*Fitur memerlukan lisensi*) sampai perangkat dilisensikan.

## Langkah 4: Aktifkan lisensi

Di **Aplikasi → Manajer lisensi**, tempel kunci Anda di **Masukkan kunci lisensi**, lalu pilih **Validasi**. Perangkat memerlukan akses internet untuk langkah ini. Alur lengkapnya, slot perangkat, dan cara memindahkan lisensi dijelaskan di [Lisensi dan aktivasi](https://docs.uavmatrix.com/id/get-started/license-activation/).

## Langkah 5: Buat pengguna admin

Instalasi baru tidak punya **pengguna dan login**: siapa pun yang bisa mengakses antarmuka web memiliki akses admin penuh. Buat akun admin sebelum drone tersambung ke jaringan bersama atau internet.

1. Buka **Pengguna** di bilah samping (di bawah **Manajemen**).
2. Pilih **Tambah pengguna**.
3. Masukkan **Nama pengguna** (minimal 3 karakter) dan **Kata sandi** (minimal 6 karakter). Pengguna pertama selalu **Admin**.
4. Pilih **Buat pengguna**.

Mulai sekarang antarmuka web meminta login. Sesi berlaku selama 7 hari. Lihat [Pengguna dan akses](https://docs.uavmatrix.com/id/uavcast-pro/users/) untuk akun hanya-baca.

## Yang diinstal

| Item | Lokasi |
| --- | --- |
| Aplikasi, binary, basis data (`uavcast.db`), log | `/opt/uavcast-pro` |
| Log installer | `/opt/uavcast-pro/installer.log` |
| Service systemd | `uavcast-web`, `uavcast-factory`, `mavlink-manager`, `uavcast-camera`, `uavcast-ntrip`, `uavcast-dns`, `mediamtx`, `internet-check` |
| Konfigurasi MAVLink router | `/etc/mavlink-router/main.conf` (dibuat oleh UAVcast-Pro, jangan diubah) |

Pastikan service web sedang berjalan:

```bash
sudo systemctl status uavcast-web
```

## Uninstal

Binary installer memiliki mode uninstal. Mode ini menghentikan dan menghapus semua service UAVcast-Pro, basis data pengaturan, dan file program di `/opt/uavcast-pro`, serta menghapus ZeroTier, Tailscale, dan Redis jika UAVcast-Pro yang menginstalnya. Paket umum seperti NetworkManager, ModemManager, dan GStreamer tetap ada.

```bash
sudo /opt/uavcast-pro/factory/ApplicationInstaller --uninstall
```

Sejak UAVcast-Pro 6.5.3, rekaman penerbangan di `/opt/uavcast-pro/recordings` tetap disimpan. Tambahkan `--delete-recordings` untuk menghapusnya juga, atau `--purge-deps` untuk juga menghapus ZeroTier, Tailscale, dan Redis yang terpasang sebelum UAVcast-Pro. Pada versi yang lebih lama, uninstal menghapus seluruh folder `/opt/uavcast-pro`, termasuk rekaman, jadi salin dulu rekaman yang ingin Anda simpan.

> **Lepaskan pendaftaran lisensi lebih dulu**
>
> Uninstal tidak membebaskan slot lisensi. Batalkan pendaftaran perangkat di **Aplikasi → Manajer lisensi** sebelum Anda menghapus datanya; kalau tidak, Anda tidak bisa membebaskan slot tanpa perangkat lain. Lihat [Lisensi dan aktivasi](https://docs.uavmatrix.com/id/get-started/license-activation/#unregister-a-device).

## Upgrade dari UAVcast-Pro 4.x atau 5.x

Versi 6 adalah penulisan ulang total dan tidak dapat mengimpor pengaturan dari 4.x atau 5.x. Catat pengaturan stasiun darat, kamera, dan modem Anda, tulis ulang kartu dengan OS 64-bit yang baru, lalu instal versi 6.

Jika installer melaporkan *An older version of UAVcast-Pro has been detected at /opt/UAVcast-Pro*, hapus dulu versi itu. Tindakan ini menghapus pengaturan lama:

```bash
sudo rm -rf /opt/UAVcast-Pro
```

## Jika instalasi gagal

| Pesan atau gejala | Solusi |
| --- | --- |
| *No installation candidate for … found!* | OS-nya 32-bit atau arsitekturnya tidak didukung. Periksa `uname -m` lalu tulis ulang kartu dengan image 64-bit. |
| *Not enough free space. … need 500MB* | Kosongkan ruang atau gunakan kartu yang lebih besar. |
| *Another process is currently using the system package manager* | Pembaruan otomatis sedang berjalan. Tunggu beberapa menit lalu jalankan installer lagi. |
| *Another installer is already running* | Biarkan installer pertama selesai. |
| *Installation completed with errors* dengan tanda ✗ merah | Jalankan installer lagi. Jika masih berulang, kirim `/opt/uavcast-pro/installer.log` ke [support@uavmatrix.com](mailto:support@uavmatrix.com). |
| Halaman web tidak terbuka | Periksa `sudo systemctl status uavcast-web`, coba IP alih-alih hostname, dan pastikan tidak ada program lain yang memakai port 80. |

Solusi lainnya: [Instalasi gagal](https://docs.uavmatrix.com/id/troubleshooting/installation-fails/) dan [Antarmuka web tidak terbuka](https://docs.uavmatrix.com/id/troubleshooting/web-interface-wont-open/).

Source: https://docs.uavmatrix.com/id/get-started/installation/
