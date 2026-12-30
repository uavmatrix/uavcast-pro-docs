# Kumpul log untuk sokongan

> Muat turun arkib log UAVcast-Pro dengan diagnostics.txt daripada Aplikasi, Pengelogan atau melalui SSH, dan hantar kepada sokongan UAVmatrix dengan butiran yang betul.

Satu muat turun log menjawab kebanyakan soalan yang akan ditanya oleh sokongan. Setiap arkib mengandungi log perkhidmatan yang anda pilih serta gambar keadaan `diagnostics.txt`: versi, OS dan papan, tetapan, konfigurasi penghala telemetri yang dijana, peranti bersiri dan siapa yang memegangnya, serta peristiwa kuasa dan USB daripada kernel. Kata laluan, kunci dan token tidak pernah disertakan.

## Muat turun dari antara muka web

1. Pergi ke **Aplikasi** dan skrol ke **Pengelogan**.
2. Dalam senarai pertama, kekalkan **Semua Log**, atau pilih perkhidmatan yang sepadan dengan masalah (lihat jadual).
3. Dalam senarai kedua, pilih julat masa yang meliputi masalah itu. Lalainya ialah **2 jam terakhir**.
4. Tekan **Muat turun**. Pelayar anda menyimpan fail `.zip`.

![Kad Pengelogan pada halaman Aplikasi dengan senarai log ditetapkan kepada Semua Log, julat masa kepada 2 jam terakhir dan butang Muat turun](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/application--logging.webp)

*Aplikasi → Pengelogan dengan Semua Log dan 2 jam terakhir dipilih.*

| Masalah | Pilih dalam senarai log |
| --- | --- |
| Pautan pengawal penerbangan, tiada heartbeat, tiada telemetri | **Pengurus Mavlink** |
| Kamera, video, pratonton | **Pelayan Kamera** |
| Modem, selular | **Pengurus Modem** |
| ZeroTier, Tailscale | **Pengurus VPN** |
| RTK, NTRIP | **Klien NTRIP** |
| Lesen | **Pengurus Lesen** |
| DNS dinamik | **Pengurus DNS** |
| Pemasangan | **Pemasang Aplikasi** |
| Tidak pasti | **Semua Log** |

Hanya pentadbir boleh memuat turun log. **Buang Semua Log** memadam setiap fail log dan tidak boleh dibatalkan, jadi muat turun dahulu.

## Dari baris arahan

Jika antara muka web tidak dibuka, kumpulkan log melalui SSH:

```bash
sudo tar czf ~/uavcast-logs.tar.gz /opt/uavcast-pro/logs /opt/uavcast-pro/installer.log
journalctl -u uavcast-web -u uavcast-factory -u mavlink-manager -u uavcast-camera --since "2 hours ago" > ~/uavcast-journal.txt
```

Salin kedua-dua fail ke komputer anda, contohnya dengan `scp`.

## Hantar kepada sokongan

E-mel **[support@uavmatrix.com](mailto:support@uavmatrix.com)** dan sertakan:

- arkib log,
- versi UAVcast-Pro anda (dipaparkan di bahagian bawah bar sisi),
- papan, OS, pengawal penerbangan, kamera dan modem yang anda gunakan,
- apa yang anda jangkakan, apa yang berlaku, dan apa yang telah anda cuba daripada halaman ini.

Anda juga boleh bertanya dalam [Discord UAVmatrix](https://discord.gg/xwqMTXh). Jangan siarkan fail log secara terbuka: ia mengandungi alamat IP dan nama peranti.

Berkaitan: [Tetapan aplikasi](https://docs.uavmatrix.com/ms/uavcast-pro/application-settings/)

Source: https://docs.uavmatrix.com/ms/troubleshooting/collect-logs/
