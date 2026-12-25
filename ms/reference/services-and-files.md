# Perkhidmatan, fail dan pilihan pemasang

> Perkhidmatan systemd yang dipasang oleh UAVcast-Pro, tempat ia menyimpan pangkalan data, log dan rakaman, pilihan pemasang untuk versi, dan arahan SSH yang berguna.

Untuk apabila anda bekerja pada peranti melalui SSH: perkhidmatan yang membentuk UAVcast-Pro, di mana fail-failnya disimpan, dan cara memasang versi tertentu.

## Perkhidmatan

UAVcast-Pro berjalan sebagai satu set perkhidmatan systemd. Setiap satu dimulakan semula sendiri jika gagal.

| Perkhidmatan | Fungsi |
| --- | --- |
| `uavcast-web` | Antara muka web (Node.js). Mendengar pada port 80 melainkan anda menukar **Port pelayan**. |
| `uavcast-factory` | API latar belakang: lesen, modem, VPN, rangkaian, log, storan rakaman dan sambungan Fleet Manager. |
| `mavlink-manager` | Pautan pengawal penerbangan dan penghala telemetri ke stesen darat. Dimulakan tanpa menunggu internet. |
| `uavcast-camera` | Penangkapan kamera, pengekodan H.264 dan strim video UDP. Dimulakan tanpa menunggu internet. |
| `mediamtx` | Pelayan media untuk pratonton dalam pelayar, RTSP dan rakaman. |
| `uavcast-ntrip` | Klien NTRIP untuk pembetulan RTK. |
| `uavcast-dns` | Pengemas kini DNS dinamik. |
| `redis-server` | Bas mesej dalaman yang perkhidmatan lain bergantung kepadanya. |
| `zerotier-one`, `tailscaled` | Klien VPN, dipasang oleh pemasang UAVcast-Pro. |

Arahan yang berguna:

```bash
sudo systemctl status uavcast-web            # sedang berjalan?
sudo systemctl restart uavcast-camera        # mulakan semula satu perkhidmatan
journalctl -u mavlink-manager -f             # ikuti log perkhidmatan secara langsung
journalctl -u uavcast-web --since yesterday  # baca sejarah terkini
```

## Fail dan folder

Semuanya disimpan di bawah `/opt/uavcast-pro`.

| Laluan | Kandungan |
| --- | --- |
| `/opt/uavcast-pro/uavcast.db` | Pangkalan data tetapan (SQLite). Buat sandaran daripadanya dalam **Aplikasi → Pangkalan data → Sandarkan Pangkalan Data**. |
| `/opt/uavcast-pro/logs/` | Log perkhidmatan, dirotasi secara automatik. Muat turunnya dari **Aplikasi → Pengelogan**. |
| `/opt/uavcast-pro/recordings/` | Rakaman kamera dan log telemetri pada storan dalaman (melainkan **Lokasi storan** menunjuk ke pemacu USB atau folder lain). |
| `/opt/uavcast-pro/missions/` | Misi yang disimpan. |
| `/opt/uavcast-pro/installer.log` | Log pemasangan terakhir. |
| `/etc/systemd/system/uavcast-web.service` | Perkhidmatan antara muka web, termasuk `SERVER_PORT`. |

## Pilihan pemasang

Pemasang ialah satu arahan. Jalankannya semula pada bila-bila masa untuk membaiki atau mengemas kini pemasangan.

```bash
# Pasang atau kemas kini ke versi terkini
curl -fsSL https://install.uavmatrix.com | sudo bash

# Senaraikan versi yang tersedia untuk seni bina peranti ini
curl -fsSL https://install.uavmatrix.com | bash -s -- -l

# Pasang versi tertentu
curl -fsSL https://install.uavmatrix.com | sudo bash -s -- -b 6.5.2
```

| Pilihan | Maksud |
| --- | --- |
| `-l` | Senaraikan versi yang tersedia untuk seni bina ini (arm64 atau amd64). |
| `-b <version>` | Pasang versi itu dan bukannya yang terkini. |

Pemasang mengesan seni bina dan OS, memasang pakej sistem, ZeroTier, Tailscale dan pakej kamera, mengkonfigurasi UART Raspberry Pi, menyediakan perkhidmatan dan memulakan antara muka web. Lognya ialah `/opt/uavcast-pro/installer.log`.

Anda juga boleh mengemas kini dari antara muka web: **Aplikasi → Kemas Kini Aplikasi**, pilih versi dalam **Pilih versi untuk dikemas kini**, kemudian **Kemas kini sekarang**.

## Titik integrasi

UAVcast-Pro tidak mempunyai API REST awam. Untuk berintegrasi dengannya, gunakan:

- **MAVLink melalui UDP** ke setiap destinasi stesen darat (port 14550 secara lalai), untuk mana-mana perisian yang menyokong MAVLink.
- **Video** melalui RTP/UDP (port 5600) atau RTSP dari drone (port 8554). Lihat [VLC dan RTSP](https://docs.uavmatrix.com/ms/uavcast-pro/ground-stations/vlc-and-rtsp/).
- **Penyuntik** untuk menolak nilai sensor anda sendiri ke dalam strim MAVLink melalui HTTP, UDP atau bersiri. Lihat [Penyuntik](https://docs.uavmatrix.com/ms/uavcast-pro/flight-controller/injectors/).

Source: https://docs.uavmatrix.com/ms/reference/services-and-files/
