# Service, file, dan opsi installer

> Service systemd yang diinstal UAVcast-Pro, lokasi basis data, log, dan rekaman, opsi installer untuk versi, serta perintah SSH yang berguna.

Untuk saat Anda bekerja di perangkat lewat SSH: service apa saja yang membentuk UAVcast-Pro, di mana file-filenya disimpan, dan cara memasang versi tertentu.

## Service

UAVcast-Pro berjalan sebagai sekumpulan service systemd. Setiap service memulai ulang sendiri jika gagal.

| Service | Fungsi |
| --- | --- |
| `uavcast-web` | Antarmuka web (Node.js). Mendengarkan di port 80 kecuali Anda mengubah **Port server**. |
| `uavcast-factory` | API latar belakang: lisensi, modem, VPN, jaringan, log, penyimpanan rekaman, dan koneksi ke Fleet Manager. |
| `mavlink-manager` | Link flight controller dan router telemetri ke stasiun darat. Dimulai tanpa menunggu internet. |
| `uavcast-camera` | Penangkapan kamera, encoding H.264, dan stream video UDP. Dimulai tanpa menunggu internet. |
| `mediamtx` | Media server untuk pratinjau di browser, RTSP, dan rekaman. |
| `uavcast-ntrip` | Klien NTRIP untuk koreksi RTK. |
| `uavcast-dns` | Pembaru DNS dinamis. |
| `redis-server` | Bus pesan internal yang dibutuhkan service lain. |
| `zerotier-one`, `tailscaled` | Klien VPN, dipasang oleh installer UAVcast-Pro. |

Perintah yang berguna:

```bash
sudo systemctl status uavcast-web            # apakah sedang berjalan?
sudo systemctl restart uavcast-camera        # mulai ulang satu service
journalctl -u mavlink-manager -f             # ikuti log service secara langsung
journalctl -u uavcast-web --since yesterday  # baca riwayat terbaru
```

## File dan folder

Semua tersimpan di bawah `/opt/uavcast-pro`.

| Path | Isi |
| --- | --- |
| `/opt/uavcast-pro/uavcast.db` | Basis data pengaturan (SQLite). Cadangkan dari **Aplikasi → Basis data → Cadangkan basis data**. |
| `/opt/uavcast-pro/logs/` | Log service, dirotasi otomatis. Unduh dari **Aplikasi → Pencatatan**. |
| `/opt/uavcast-pro/recordings/` | Rekaman kamera dan log telemetri di penyimpanan internal (kecuali **Lokasi penyimpanan** diarahkan ke flash drive USB atau folder lain). |
| `/opt/uavcast-pro/missions/` | Misi yang disimpan. |
| `/opt/uavcast-pro/installer.log` | Log instalasi terakhir. |
| `/etc/systemd/system/uavcast-web.service` | Service antarmuka web, termasuk `SERVER_PORT`. |

## Opsi installer

Installer adalah satu perintah. Jalankan lagi kapan saja untuk memperbaiki atau memperbarui instalasi.

```bash
# Instal atau perbarui ke versi terbaru
curl -fsSL https://install.uavmatrix.com | sudo bash

# Tampilkan versi yang tersedia untuk arsitektur perangkat ini
curl -fsSL https://install.uavmatrix.com | bash -s -- -l

# Instal versi tertentu
curl -fsSL https://install.uavmatrix.com | sudo bash -s -- -b 6.5.2
```

| Opsi | Arti |
| --- | --- |
| `-l` | Tampilkan versi yang tersedia untuk arsitektur ini (arm64 atau amd64). |
| `-b <version>` | Instal versi tersebut, bukan yang terbaru. |

Installer mendeteksi arsitektur dan OS, menginstal paket sistem, ZeroTier, Tailscale, dan paket kamera, mengatur UART Raspberry Pi, menyiapkan service, lalu menjalankan antarmuka web. Log-nya ada di `/opt/uavcast-pro/installer.log`.

Anda juga bisa memperbarui dari antarmuka web: **Aplikasi → Perbarui aplikasi**, pilih versi di **Pilih versi untuk diperbarui**, lalu pilih **Perbarui sekarang**.

## Titik integrasi

UAVcast-Pro tidak memiliki REST API publik. Untuk mengintegrasikannya, gunakan:

- **MAVLink lewat UDP** ke setiap tujuan stasiun darat (port 14550 secara bawaan), untuk perangkat lunak apa pun yang mendukung MAVLink.
- **Video** lewat RTP/UDP (port 5600) atau RTSP dari drone (port 8554). Lihat [VLC dan RTSP](https://docs.uavmatrix.com/id/uavcast-pro/ground-stations/vlc-and-rtsp/).
- **Injektor** untuk memasukkan nilai sensor Anda sendiri ke stream MAVLink lewat HTTP, UDP, atau serial. Lihat [Injektor](https://docs.uavmatrix.com/id/uavcast-pro/flight-controller/injectors/).

Source: https://docs.uavmatrix.com/id/reference/services-and-files/
