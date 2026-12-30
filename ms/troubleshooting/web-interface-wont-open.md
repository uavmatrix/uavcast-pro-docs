# Antara muka web tidak dibuka

> Tidak dapat membuka UAVcast-Pro di http://ip-peranti selepas pemasangan? Cari alamat yang betul, semak perkhidmatan uavcast-web, port pelayan dan port 80.

Pemasang selesai, tetapi `http://<device-ip>/` tamat masa, menolak sambungan atau memaparkan halaman program lain.

| Apa yang anda lihat | Punca yang mungkin | Mula di |
| --- | --- | --- |
| Tamat masa, atau halaman tidak pernah dimuatkan | Alamat salah, atau komputer anda berada pada rangkaian lain | [Semakan 1](https://docs.uavmatrix.com/ms/troubleshooting/web-interface-wont-open/#check-1) |
| Connection refused | Perkhidmatan web tidak berjalan | [Semakan 2](https://docs.uavmatrix.com/ms/troubleshooting/web-interface-wont-open/#check-2) |
| Halaman web lain, contohnya nginx atau Apache | Sesuatu yang lain menggunakan port 80 | [Semakan 3](https://docs.uavmatrix.com/ms/troubleshooting/web-interface-wont-open/#check-3) |
| Berfungsi sebelum ini, berhenti selepas perubahan tetapan | Port pelayan telah ditukar | [Semakan 4](https://docs.uavmatrix.com/ms/troubleshooting/web-interface-wont-open/#check-4) |
| Dimuat, tetapi setiap halaman pergi ke Aplikasi | Belum ada lesen aktif | [Semakan 5](https://docs.uavmatrix.com/ms/troubleshooting/web-interface-wont-open/#check-5) |

## Semakan 1: Gunakan alamat yang betul

Antara muka web berjalan pada **port 80** secara lalai, jadi alamatnya ialah `http://<device-ip>/`.

1. Cari IP peranti. Pemasang memaparkannya pada akhir. Pada peranti, anda juga boleh jalankan `hostname -I`.
2. Pada Raspberry Pi dengan nama hos lalai, cuba `http://raspberrypi.local/`.
3. Gunakan `http://`, bukan `https://`. Antara muka web tidak menyediakan HTTPS.
4. Pastikan komputer anda berada pada rangkaian yang sama dengan peranti, atau pada VPN yang sama. Melalui 4G anda mesti menggunakan alamat VPN drone.

## Semakan 2: Adakah perkhidmatan web berjalan?

Pada peranti, jalankan:

```bash
sudo systemctl status uavcast-web
```

Ia sepatutnya memaparkan **active (running)**. Jika tidak, mulakannya dan baca sebab ia berhenti:

```bash
sudo systemctl restart uavcast-web
journalctl -u uavcast-web --since "1 hour ago"
```

Antara muka web juga memerlukan perkhidmatan latar belakang. Semak dengan cara yang sama: `uavcast-factory`, `mavlink-manager`, `uavcast-camera` dan `redis-server`. Senarai lengkap ada dalam [Perkhidmatan dan fail](https://docs.uavmatrix.com/ms/reference/services-and-files/).

## Semakan 3: Port 80 sudah digunakan

Jika pelayan web lain dipasang pada peranti, ia mungkin memegang port 80. Cari siapa yang sedang mendengar:

```bash
sudo ss -ltnp | grep ':80 '
```

Hentikan dan nyahdayakan pelayan lain (contohnya `sudo systemctl disable --now nginx`), kemudian mulakan semula `uavcast-web`.

## Semakan 4: Port pelayan telah ditukar

**Aplikasi → Tetapan → Port pelayan** memindahkan antara muka web ke port lain, dan alamatnya menjadi `http://<device-ip>:<port>/`. Jika anda tidak ingat port itu, baca pada peranti:

```bash
grep SERVER_PORT /etc/systemd/system/uavcast-web.service
```

## Semakan 5: Setiap halaman pergi ke Aplikasi

Itu dijangka sehingga lesen aktif pada peranti. Aktifkannya di bawah **Aplikasi → Pengurus Lesen**. Jika itu gagal, lihat [Lesen tidak akan diaktifkan](https://docs.uavmatrix.com/ms/troubleshooting/license-activation-failed/).

## Semakan 6: Pemasang tidak selesai

Jika `uavcast-web` tidak wujud (`Unit uavcast-web.service could not be found`), pemasangan berhenti awal. Lihat [Pemasangan gagal](https://docs.uavmatrix.com/ms/troubleshooting/installation-fails/).

## Masih belum berjaya?

Hantar output `systemctl status uavcast-web` dan `journalctl -u uavcast-web --since yesterday`, serta `/opt/uavcast-pro/installer.log`, kepada **[support@uavmatrix.com](mailto:support@uavmatrix.com)**.

Berkaitan: [Pasang UAVcast-Pro](https://docs.uavmatrix.com/ms/get-started/installation/) · [Tetapan aplikasi](https://docs.uavmatrix.com/ms/uavcast-pro/application-settings/)

Source: https://docs.uavmatrix.com/ms/troubleshooting/web-interface-wont-open/
