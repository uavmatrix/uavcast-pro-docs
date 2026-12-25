# Kumpulkan log untuk dukungan

> Unduh arsip log UAVcast-Pro dengan diagnostics.txt dari Aplikasi, Pencatatan, atau lewat SSH, lalu kirim ke dukungan UAVmatrix dengan detail yang tepat.

Satu unduhan log menjawab sebagian besar pertanyaan yang biasanya ditanyakan tim dukungan. Setiap arsip berisi log layanan yang Anda pilih, ditambah snapshot `diagnostics.txt`: versi, OS dan board, pengaturan, konfigurasi telemetry router yang dihasilkan, perangkat serial beserta pemakainya, serta peristiwa daya dan USB dari kernel. Kata sandi, kunci, dan token tidak pernah disertakan.

## Unduh dari antarmuka web

1. Buka **Aplikasi** dan gulir ke **Pencatatan**.
2. Di daftar pertama, biarkan **Semua log** atau pilih layanan yang sesuai dengan masalahnya (lihat tabel).
3. Di daftar kedua, pilih rentang waktu yang mencakup masalahnya. Nilai bawaannya adalah **2 jam terakhir**.
4. Tekan **Unduh**. Browser Anda menyimpan file `.zip`.

![Kartu Pencatatan di halaman Aplikasi dengan daftar log diatur ke Semua log, rentang waktu diatur ke 2 jam terakhir, dan tombol Unduh](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/application--logging.webp)

*Aplikasi → Pencatatan dengan Semua log dan 2 jam terakhir dipilih.*

| Masalah | Pilih di daftar log |
| --- | --- |
| Link flight controller, tidak ada heartbeat, tidak ada telemetri | **Manajer Mavlink** |
| Kamera, video, pratinjau | **Server kamera** |
| Modem, seluler | **Manajer modem** |
| ZeroTier, Tailscale | **Manajer VPN** |
| RTK, NTRIP | **Klien NTRIP** |
| Lisensi | **Manajer lisensi** |
| Dynamic DNS | **Manajer DNS** |
| Instalasi | **Installer aplikasi** |
| Tidak yakin | **Semua log** |

Hanya admin yang bisa mengunduh log. **Hapus Semua Log** menghapus setiap file log dan tidak bisa dibatalkan, jadi unduh dulu.

## Unduh dari baris perintah

Jika antarmuka web tidak bisa dibuka, kumpulkan log lewat SSH:

```bash
sudo tar czf ~/uavcast-logs.tar.gz /opt/uavcast-pro/logs /opt/uavcast-pro/installer.log
journalctl -u uavcast-web -u uavcast-factory -u mavlink-manager -u uavcast-camera --since "2 hours ago" > ~/uavcast-journal.txt
```

Salin kedua file ke komputer Anda, misalnya dengan `scp`.

## Kirim ke dukungan

Kirim email ke **[support@uavmatrix.com](mailto:support@uavmatrix.com)** dan sertakan:

- arsip log,
- versi UAVcast-Pro Anda (ditampilkan di bagian bawah bilah samping),
- board, OS, flight controller, kamera, dan modem yang Anda pakai,
- apa yang Anda harapkan, apa yang terjadi, dan apa yang sudah Anda coba dari halaman-halaman ini.

Anda juga bisa bertanya di [Discord UAVmatrix](https://discord.gg/xwqMTXh). Jangan bagikan file log ke publik: file itu berisi alamat IP dan nama perangkat.

Terkait: [Pengaturan aplikasi](https://docs.uavmatrix.com/id/uavcast-pro/application-settings/)

Source: https://docs.uavmatrix.com/id/troubleshooting/collect-logs/
